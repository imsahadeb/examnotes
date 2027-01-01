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
  length: z.enum(["short", "medium", "detailed"]).default("short"),
  langMode: z.enum(["en-only", "single", "both", "auto"]).default("en-only"),
  customPrompt: z.string().trim().max(300).optional(),
  fresh: z.boolean().optional(),
});

export interface ExplainMcqPayload {
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
}

export interface ExplainBundlePayload {
  overview: string;
  mnemonic: string;
  mcq: ExplainMcqPayload | null;
  altEn?: {
    overview: string;
    mnemonic: string;
    mcq: ExplainMcqPayload | null;
  } | null;
  altBn?: {
    overview: string;
    mnemonic: string;
    mcq: ExplainMcqPayload | null;
  } | null;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 25;
const CACHE_TTL_MS = 60 * 60_000;
const MAX_CACHE = 300;
const COOLDOWN_RATE_MS = 60_000;
const COOLDOWN_OVERLOAD_MS = 120_000;
const COOLDOWN_MISSING_MS = 5 * 60_000;
const PER_MODEL_TIMEOUT_MS = 16_000;
const TOTAL_DEADLINE_MS = 32_000;
const MODEL_ID_RE = /^[a-zA-Z0-9._-]+$/;

interface CacheEntry {
  bundle: ExplainBundlePayload;
  at: number;
}

const globalExplain = globalThis as unknown as {
  __examNotesExplainRate?: Map<string, number[]>;
  __examNotesExplainCacheV8?: Map<string, CacheEntry>;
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
  const map = globalExplain.__examNotesExplainCacheV8;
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
  if (!globalExplain.__examNotesExplainCacheV8) {
    globalExplain.__examNotesExplainCacheV8 = new Map();
  }
  const map = globalExplain.__examNotesExplainCacheV8;
  if (map.size >= MAX_CACHE) {
    const oldest = map.keys().next().value;
    if (oldest) map.delete(oldest);
  }
  map.set(key, entry);
}

function buildGenerationConfig(
  model: string,
  isBilingual: boolean,
  length: "short" | "medium" | "detailed"
) {
  const m = model.toLowerCase();
  const baseTokens =
    length === "detailed" ? 1600 : length === "medium" ? 1300 : 1100;
  const maxOutputTokens = isBilingual
    ? length === "detailed"
      ? 2600
      : length === "medium"
      ? 2100
      : 1800
    : baseTokens;
  const config: Record<string, unknown> = {
    temperature: 0.25,
    maxOutputTokens,
    responseMimeType: "application/json",
  };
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

function normalizeMcq(raw: unknown): ExplainMcqPayload | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as {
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
}

function parseSingleBundle(obj: Record<string, unknown>): {
  overview: string;
  mnemonic: string;
  mcq: ExplainMcqPayload | null;
} | null {
  const overview =
    typeof obj.overview === "string" ? obj.overview.trim() : "";
  if (!overview) return null;
  const mnemonic =
    typeof obj.mnemonic === "string" ? obj.mnemonic.trim() : "";
  const mcq = normalizeMcq(obj.mcq);
  return { overview, mnemonic, mcq };
}

function parseBundleJson(
  raw: string,
  expectBilingual: boolean,
  primaryLang: "en" | "bn"
): ExplainBundlePayload | null {
  const stripped = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const start = stripped.indexOf("{");
  const end = stripped.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;

  try {
    const obj = JSON.parse(stripped.slice(start, end + 1)) as Record<
      string,
      unknown
    >;

    if (expectBilingual) {
      if (obj.bn && typeof obj.bn === "object" && obj.en && typeof obj.en === "object") {
        const bn = parseSingleBundle(obj.bn as Record<string, unknown>);
        const en = parseSingleBundle(obj.en as Record<string, unknown>);
        if (bn && en) {
          return primaryLang === "bn"
            ? { ...bn, altEn: en, altBn: null }
            : { ...en, altEn: null, altBn: bn };
        }
      }
      console.warn(
        "[api/learn/explain] Bilingual response missing 'bn' or 'en' block",
        Object.keys(obj)
      );
      return null;
    }

    const single = parseSingleBundle(obj);
    return single ? { ...single, altEn: null, altBn: null } : null;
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

  const { text, context, lang, length, langMode, customPrompt, fresh } = parsed.data;
  const isBilingual =
    langMode === "both"
      ? true
      : langMode === "auto"
      ? lang === "bn"
      : false;
  const effectiveLang: "en" | "bn" =
    langMode === "en-only" ? "en" : lang;
  const customKey = (customPrompt || "").trim().toLowerCase().slice(0, 80);
  const cacheKey = `v8::${isBilingual ? `both-${effectiveLang}` : effectiveLang}::${length}::${customKey}::${text.toLowerCase()}::${(
    context || ""
  )
    .slice(0, 60)
    .toLowerCase()}`;
  const cached = fresh ? null : readCache(cacheKey);
  if (cached) {
    return NextResponse.json(
      { ...cached.bundle, cached: true },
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

  const lenSpec =
    length === "detailed"
      ? {
          meaning: "2-3 crisp sentences with background and significance",
          facts: "5-6 detailed bullet points with exact year, place, founder/leader, act/treaty, cause & outcome",
          tip: "2 crisp lines on MCQ traps or chronology",
          words: "200–260 words",
          mnWords: "110–135 words",
          hl: "4–7",
        }
      : length === "medium"
      ? {
          meaning: "2 crisp sentences",
          facts: "4-5 clear bullet points with exact year/place/person",
          tip: "1-2 short lines",
          words: "145–185 words",
          mnWords: "90–110 words",
          hl: "3–6",
        }
      : {
          meaning: "1-2 crisp sentences",
          facts: "3-4 short bullet points with exact year/place/person",
          tip: "1 short line",
          words: "100–130 words",
          mnWords: "under 85 words",
          hl: "3–5",
        };

  const extraRule = customPrompt
    ? `User preference instruction (follow carefully while keeping the exact JSON format): ${customPrompt}`
    : "";

  const prompt = isBilingual
    ? [
        "You are an expert tutor for Indian government exams (UPSC, SSC, Railways, Banking, State PSC).",
        "Provide a structured revision note in BOTH Bengali (বাংলা, natural wording keeping standard English exam terms/dates/names in brackets where helpful) AND English in a single JSON response.",
        "Return ONLY valid JSON with this exact structure (no markdown code fences around the JSON):",
        `{"bn": {"overview": "অর্থ: (${lenSpec.meaning})\\nমূল তথ্য:\\n• (${lenSpec.facts})\\nপরীক্ষার টিপ: (${lenSpec.tip})", "mnemonic": "মনে রাখার কৌশল: (1 short trick)\\nদ্রুত সূত্র:\\n• (2 short cues)\\nসতর্কতা: (1 short line)", "mcq": {"question": "...", "options": ["...", "...", "...", "..."], "answerIndex": 0, "explanation": "(1-2 short sentences)"}}, "en": {"overview": "Meaning: (${lenSpec.meaning})\\nKey Exam Facts:\\n• (${lenSpec.facts})\\nExam Tip / Trap: (${lenSpec.tip})", "mnemonic": "Memory Trick: (1 short trick)\\nQuick Cue:\\n• (2 short cues)\\nAvoid Confusion: (1 short line)", "mcq": {"question": "...", "options": ["...", "...", "...", "..."], "answerIndex": 0, "explanation": "(1-2 short sentences)"}}}`,
        `Highlighting rule: Inside overview and mnemonic (BOTH bn and en), wrap only the ${lenSpec.hl} most important exam terms (do NOT highlight every noun or headings) in double asterisks **like this**.`,
        `Target length: about ${lenSpec.words} per overview, and ${lenSpec.mnWords} per mnemonic. answerIndex must be 0, 1, 2, or 3.`,
        extraRule,
        context ? `Surrounding context: ${context}` : "",
        `Selected text: "${text}"`,
      ]
        .filter(Boolean)
        .join("\n")
    : [
        "You are an expert tutor for Indian government exams (UPSC, SSC, Railways, Banking, State PSC).",
        effectiveLang === "bn"
          ? "Write a structured revision note in clear, natural Bengali (বাংলা, keeping standard English exam terms/dates/names in brackets where helpful)."
          : "Write a structured revision note in clear English.",
        "Return ONLY valid JSON with this exact structure (no markdown code fences around the JSON):",
        effectiveLang === "bn"
          ? `{"overview": "অর্থ: (${lenSpec.meaning})\\nমূল তথ্য:\\n• (${lenSpec.facts})\\nপরীক্ষার টিপ: (${lenSpec.tip})", "mnemonic": "মনে রাখার কৌশল: (1 short trick)\\nদ্রুত সূত্র:\\n• (2 short cues)\\nসতর্কতা: (1 short line)", "mcq": {"question": "...", "options": ["...", "...", "...", "..."], "answerIndex": 0, "explanation": "(1-2 short sentences)"}}`
          : `{"overview": "Meaning: (${lenSpec.meaning})\\nKey Exam Facts:\\n• (${lenSpec.facts})\\nExam Tip / Trap: (${lenSpec.tip})", "mnemonic": "Memory Trick: (1 short trick)\\nQuick Cue:\\n• (2 short cues)\\nAvoid Confusion: (1 short line)", "mcq": {"question": "...", "options": ["...", "...", "...", "..."], "answerIndex": 0, "explanation": "(1-2 short sentences)"}}`,
        `Highlighting rule: Inside overview and mnemonic, wrap only the ${lenSpec.hl} most important exam terms (do NOT highlight every noun or headings) in double asterisks **like this**.`,
        `Target length: about ${lenSpec.words} for overview, and ${lenSpec.mnWords} for mnemonic. answerIndex must be 0, 1, 2, or 3.`,
        extraRule,
        context ? `Surrounding context: ${context}` : "",
        `Selected text: "${text}"`,
      ]
        .filter(Boolean)
        .join("\n");

  let lastStatus = 502;
  let allRateLimited = true;
  const deadlineAt = Date.now() + TOTAL_DEADLINE_MS;

  for (const model of candidateModels) {
    const remainingMs = deadlineAt - Date.now();
    if (remainingMs < 1500) break;

    const controller = new AbortController();
    const timeoutMs = Math.min(PER_MODEL_TIMEOUT_MS, remainingMs);
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const gemRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: buildGenerationConfig(model, isBilingual, length),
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
          setModelCooldown(
            model,
            gemRes.status === 503 ? COOLDOWN_OVERLOAD_MS : COOLDOWN_RATE_MS
          );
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

      const bundle = parseBundleJson(rawText, isBilingual, effectiveLang);
      if (!bundle) {
        allRateLimited = false;
        void recordGeminiModelUsage({
          model,
          inputTokens,
          outputTokens,
          thoughtTokens,
          ok: false,
        });
        console.warn(
          `[api/learn/explain] Invalid bundle JSON from ${model}, trying next`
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

      writeCache(cacheKey, { bundle, at: Date.now() });
      return NextResponse.json(
        { ...bundle, cached: false },
        { headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      const isAbort = err instanceof Error && err.name === "AbortError";
      if (isAbort) {
        lastStatus = 503;
        setModelCooldown(model, COOLDOWN_OVERLOAD_MS);
        console.warn(
          `[api/learn/explain] Timed out after ${timeoutMs}ms (${model}), trying next`
        );
      } else {
        allRateLimited = false;
        console.error(`[api/learn/explain POST] (${model})`, err);
      }
      void recordGeminiModelUsage({ model, ok: false });
    } finally {
      clearTimeout(timer);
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
