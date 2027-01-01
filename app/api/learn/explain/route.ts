import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import {
  getAuthSettingsResolved,
  recordGeminiModelUsage,
} from "@/lib/learn-progress-db";

const bodySchema = z.object({
  text: z.string().trim().min(2).max(400),
  context: z.string().trim().max(400).optional(),
  lang: z.enum(["en", "bn"]).default("en"),
  mode: z.enum(["summary", "mnemonic", "mcq"]).default("summary"),
});

export interface ExplainMcqPayload {
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 25;
const CACHE_TTL_MS = 60 * 60_000;
const MAX_CACHE = 300;
const COOLDOWN_RATE_MS = 60_000;
const COOLDOWN_MISSING_MS = 5 * 60_000;
const MODEL_ID_RE = /^[a-zA-Z0-9._-]+$/;

type CacheEntry =
  | { kind: "text"; answer: string; at: number }
  | { kind: "mcq"; mcq: ExplainMcqPayload; at: number };

const globalExplain = globalThis as unknown as {
  __examNotesExplainRate?: Map<string, number[]>;
  __examNotesExplainCacheV3?: Map<string, CacheEntry>;
  __examNotesModelCursor?: number;
  __examNotesModelCooldown?: Map<string, number>;
};

function parseGeminiModels(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[\s,;]+/)) {
    const cleaned = part.trim().replace(/^models\//i, "");
    if (!cleaned || !MODEL_ID_RE.test(cleaned)) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
  }
  return out.length > 0 ? out : ["gemini-2.5-flash"];
}

function getRoundRobinModels(models: string[]): string[] {
  if (!globalExplain.__examNotesModelCooldown) {
    globalExplain.__examNotesModelCooldown = new Map();
  }
  const cooldown = globalExplain.__examNotesModelCooldown;
  const now = Date.now();
  const len = models.length;
  const start = (globalExplain.__examNotesModelCursor ?? 0) % len;
  globalExplain.__examNotesModelCursor = (start + 1) % len;

  const ready: string[] = [];
  for (let i = 0; i < len; i++) {
    const model = models[(start + i) % len];
    const until = cooldown.get(model) ?? 0;
    if (until <= now) {
      if (until > 0) cooldown.delete(model);
      ready.push(model);
    }
  }
  return ready;
}

function setModelCooldown(model: string, durationMs: number) {
  if (!globalExplain.__examNotesModelCooldown) {
    globalExplain.__examNotesModelCooldown = new Map();
  }
  globalExplain.__examNotesModelCooldown.set(model, Date.now() + durationMs);
}

function checkRateLimit(userId: string): boolean {
  if (!globalExplain.__examNotesExplainRate) {
    globalExplain.__examNotesExplainRate = new Map();
  }
  const now = Date.now();
  const prev = (globalExplain.__examNotesExplainRate.get(userId) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (prev.length >= RATE_MAX) {
    globalExplain.__examNotesExplainRate.set(userId, prev);
    return false;
  }
  prev.push(now);
  globalExplain.__examNotesExplainRate.set(userId, prev);
  return true;
}

function readCache(key: string): CacheEntry | null {
  const map = globalExplain.__examNotesExplainCacheV3;
  if (!map) return null;
  const hit = map.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > CACHE_TTL_MS) {
    map.delete(key);
    return null;
  }
  return hit;
}

function writeCache(key: string, entry: CacheEntry) {
  if (!globalExplain.__examNotesExplainCacheV3) {
    globalExplain.__examNotesExplainCacheV3 = new Map();
  }
  const map = globalExplain.__examNotesExplainCacheV3;
  if (map.size >= MAX_CACHE) {
    const oldest = map.keys().next().value;
    if (oldest) map.delete(oldest);
  }
  map.set(key, entry);
}

function buildGenerationConfig(model: string, isJson: boolean) {
  const m = model.toLowerCase();
  const config: Record<string, unknown> = {
    temperature: isJson ? 0.3 : 0.25,
    maxOutputTokens: 1200,
  };
  if (isJson) {
    config.responseMimeType = "application/json";
  }
  if (
    m.startsWith("gemma-4") ||
    m.startsWith("gemini-3") ||
    m.startsWith("gemini-4")
  ) {
    config.thinkingConfig = {
      thinkingLevel: "MINIMAL",
      includeThoughts: false,
    };
  } else if (m.startsWith("gemini-2.5")) {
    config.thinkingConfig = {
      thinkingBudget: 0,
      includeThoughts: false,
    };
  }
  return config;
}

function parseMcqJson(raw: string): ExplainMcqPayload | null {
  const stripped = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const start = stripped.indexOf("{");
  const end = stripped.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;

  try {
    const obj = JSON.parse(stripped.slice(start, end + 1)) as {
      question?: unknown;
      options?: unknown;
      answerIndex?: unknown;
      explanation?: unknown;
    };
    if (typeof obj.question !== "string" || !obj.question.trim()) return null;
    if (!Array.isArray(obj.options) || obj.options.length !== 4) return null;
    const opts = obj.options.map((o) => String(o ?? "").trim());
    if (opts.some((o) => !o)) return null;
    const idx = Number(obj.answerIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx > 3) return null;
    return {
      question: obj.question.trim(),
      options: [opts[0], opts[1], opts[2], opts[3]],
      answerIndex: idx,
      explanation:
        typeof obj.explanation === "string" ? obj.explanation.trim() : "",
    };
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to explain selected notes." },
      { status: 401 }
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please select a short phrase (2–400 characters)." },
      { status: 400 }
    );
  }

  const { text, context, lang, mode } = parsed.data;
  const cacheKey = `v3::${mode}::${lang}::${text.toLowerCase()}::${(context || "")
    .slice(0, 60)
    .toLowerCase()}`;
  const cached = readCache(cacheKey);
  if (cached) {
    return NextResponse.json(
      cached.kind === "mcq"
        ? { mode: "mcq", mcq: cached.mcq, cached: true }
        : { mode, explanation: cached.answer, cached: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!checkRateLimit(userId)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  const settings = await getAuthSettingsResolved();
  const apiKey = (settings.gemini_api_key || "").trim();
  const models = parseGeminiModels(settings.gemini_model || "");

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Study explanation is not configured yet. Add GEMINI_API_KEY in Admin → Keys & Secrets.",
      },
      { status: 503 }
    );
  }

  const candidateModels = getRoundRobinModels(models);
  if (candidateModels.length === 0) {
    return NextResponse.json(
      {
        error:
          "All configured Gemini models are temporarily rate-limited. Please try again in a minute.",
      },
      { status: 429 }
    );
  }

  const langRule =
    lang === "bn"
      ? "Write in clear, natural Bengali (বাংলা) while keeping standard English exam terms/dates/names in brackets where helpful."
      : "Write in clear, concise English.";

  const prompt =
    mode === "mcq"
      ? [
          "You are an Indian government exam question setter (UPSC, SSC, Railways, State PSC).",
          langRule,
          'Return ONLY valid JSON with this exact shape: {"question": "...", "options": ["A", "B", "C", "D"], "answerIndex": 0, "explanation": "..."}',
          "Make 1 crisp factual exam MCQ based on the selected term. answerIndex must be 0, 1, 2, or 3. No markdown, no extra text.",
          context ? `Surrounding context: ${context}` : "",
          `Selected text: "${text}"`,
        ]
          .filter(Boolean)
          .join("\n")
      : mode === "mnemonic"
      ? [
          "You are an expert tutor for Indian government exams (UPSC, SSC, Railways, State PSC).",
          langRule,
          "Give a memorable exam revision trick (max 110 words) using ONLY plain lines with these 3 exact headings (no markdown ** or # symbols):",
          lang === "bn"
            ? "মনে রাখার কৌশল: (1 short crisp mnemonic/story/acronym)"
            : "Memory Trick: (1 short crisp mnemonic/story/acronym)",
          lang === "bn"
            ? "দ্রুত সূত্র: (1–2 bullet points starting with • for exact year/order/person)"
            : "Quick Cue: (1–2 bullet points starting with • for exact year/order/person)",
          lang === "bn"
            ? "সতর্কতা: (1 line on common exam confusion to avoid)"
            : "Avoid Confusion: (1 line on common exam confusion to avoid)",
          context ? `Surrounding context: ${context}` : "",
          `Selected text: "${text}"`,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          "You are an expert tutor for Indian government exams (UPSC, SSC, Railways, Banking, State PSC).",
          langRule,
          "Explain the selected study-note term or line clearly and concisely (max 150 words) using ONLY plain lines with these 3 short headings (no markdown ** or # symbols):",
          lang === "bn"
            ? "অর্থ: (1–2 crisp sentences)"
            : "Meaning: (1–2 crisp sentences)",
          lang === "bn"
            ? "মূল তথ্য: (2–3 short bullet points starting with •, include exact year/name/place)"
            : "Key Exam Facts: (2–3 short bullet points starting with •, include exact year/name/place)",
          lang === "bn"
            ? "পরীক্ষার টিপ: (1 short line)"
            : "Exam Tip / Trap: (1 short line)",
          context ? `Surrounding context: ${context}` : "",
          `Selected text: "${text}"`,
        ]
          .filter(Boolean)
          .join("\n");

  let lastStatus = 502;
  let allRateLimited = true;

  for (const model of candidateModels) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const gemRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: buildGenerationConfig(model, mode === "mcq"),
        }),
      });

      if (!gemRes.ok) {
        const errBody = await gemRes.text().catch(() => "");
        lastStatus = gemRes.status;
        console.error(
          `[api/learn/explain] Gemini error (${model})`,
          gemRes.status,
          errBody.slice(0, 300)
        );

        if (gemRes.status === 429 || gemRes.status === 503) {
          void recordGeminiModelUsage({
            model,
            ok: false,
            rateLimited: gemRes.status === 429,
          });
          setModelCooldown(model, COOLDOWN_RATE_MS);
          continue;
        }
        allRateLimited = false;
        void recordGeminiModelUsage({ model, ok: false });
        if (gemRes.status === 404) {
          setModelCooldown(model, COOLDOWN_MISSING_MS);
          continue;
        }
        if (/API_KEY_INVALID|API key not valid/i.test(errBody)) {
          return NextResponse.json(
            {
              error:
                "Invalid Gemini API key. Please check Admin → Keys & Secrets.",
            },
            { status: 502 }
          );
        }
        continue;
      }

      const data = (await gemRes.json()) as {
        candidates?: Array<{
          finishReason?: string;
          content?: {
            parts?: Array<{ text?: string; thought?: boolean }>;
          };
        }>;
        usageMetadata?: {
          promptTokenCount?: number;
          candidatesTokenCount?: number;
          thoughtsTokenCount?: number;
          totalTokenCount?: number;
        };
      };

      const inputTokens = Number(data.usageMetadata?.promptTokenCount ?? 0) || 0;
      const outputTokens =
        Number(data.usageMetadata?.candidatesTokenCount ?? 0) || 0;
      const thoughtTokens =
        Number(data.usageMetadata?.thoughtsTokenCount ?? 0) || 0;
      const candidate = data.candidates?.[0];
      const parts = candidate?.content?.parts ?? [];

      const rawText = parts
        .filter((p) => p.thought !== true && typeof p.text === "string")
        .map((p) => p.text || "")
        .join("\n")
        .trim();

      if (!rawText) {
        allRateLimited = false;
        void recordGeminiModelUsage({
          model,
          inputTokens,
          outputTokens,
          thoughtTokens,
          ok: false,
        });
        console.warn(
          `[api/learn/explain] Empty visible response from ${model}`,
          {
            finishReason: candidate?.finishReason,
            partsCount: parts.length,
            thoughtTokens,
          }
        );
        continue;
      }

      if (mode === "mcq") {
        const mcq = parseMcqJson(rawText);
        if (!mcq) {
          allRateLimited = false;
          void recordGeminiModelUsage({
            model,
            inputTokens,
            outputTokens,
            thoughtTokens,
            ok: false,
          });
          console.warn(
            `[api/learn/explain] Invalid MCQ JSON from ${model}, trying next`
          );
          continue;
        }
        void recordGeminiModelUsage({
          model,
          inputTokens,
          outputTokens,
          thoughtTokens,
          ok: true,
        });
        writeCache(cacheKey, { kind: "mcq", mcq, at: Date.now() });
        return NextResponse.json(
          { mode: "mcq", mcq, cached: false },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      const answer = rawText.replace(/\*\*/g, "").trim();
      void recordGeminiModelUsage({
        model,
        inputTokens,
        outputTokens,
        thoughtTokens,
        ok: true,
      });

      writeCache(cacheKey, { kind: "text", answer, at: Date.now() });
      return NextResponse.json(
        { mode, explanation: answer, cached: false },
        { headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      allRateLimited = false;
      void recordGeminiModelUsage({ model, ok: false });
      console.error(`[api/learn/explain POST] (${model})`, err);
    }
  }

  if (allRateLimited && lastStatus === 429) {
    return NextResponse.json(
      {
        error:
          "Rate limit reached across all configured models. Please try again in a minute.",
      },
      { status: 429 }
    );
  }

  if (allRateLimited && lastStatus === 503) {
    return NextResponse.json(
      {
        error:
          "High demand on the model right now. Please try again in a moment.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      error:
        "Could not fetch explanation right now. Please check the API key or model list.",
    },
    { status: 502 }
  );
}
