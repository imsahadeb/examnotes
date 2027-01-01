import crypto from "node:crypto";
import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { computeExamTiming } from "@/lib/exam-presets";
import {
  countRecentPyqGenerations,
  getAuthSettingsResolved,
  getUserPyqAccess,
  listGeneratedPyqTests,
  recordGeminiModelUsage,
  saveGeneratedPyqTest,
  type StoredPyqQuestion,
} from "@/lib/learn-progress-db";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";

const bodySchema = z.object({
  moduleId: z.string().min(1).max(160),
  testKind: z.enum(["pyq", "practice"]).default("pyq"),
  scope: z.enum(["subject", "chapter", "exam"]).default("subject"),
  chapterId: z.string().max(160).optional(),
  count: z.number().int().min(5).max(100).default(15),
  durationMinutes: z.number().int().min(5).max(360).optional(),
  positiveMark: z.number().min(0.25).max(10).optional(),
  negativeMark: z.number().min(0).max(5).optional(),
  examTag: z.string().trim().max(80).optional(),
  examName: z.string().trim().max(80).optional(),
  includeBn: z.boolean().default(false),
});

function exactKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, " ")
    .trim();
}

const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "were", "was", "are",
  "which", "who", "what", "when", "where", "how", "why", "into", "about",
  "following", "consider", "statements", "statement", "correct", "incorrect",
  "select", "answer", "code", "given", "below", "india", "indian", "not", "all",
  "none", "both", "one", "two", "only", "during", "under", "between", "among",
]);

function normalizeTokens(text: string): Set<string> {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff\s]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  return new Set(cleaned);
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const tok of a) {
    if (b.has(tok)) inter += 1;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

function isNearDuplicate(candidate: string, existingSets: Set<string>[]): boolean {
  const candSet = normalizeTokens(candidate);
  if (candSet.size < 3) return false;
  for (const ex of existingSets) {
    if (jaccardSimilarity(candSet, ex) >= 0.45) return true;
  }
  return false;
}

function parseConfiguredModels(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[\s,;]+/)) {
    const cleaned = part.trim().replace(/^models\//i, "");
    if (!cleaned || !/^[a-zA-Z0-9._-]+$/.test(cleaned)) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
  }
  out.sort((a, b) => {
    const aPref = a.toLowerCase() === "gemini-3.5-flash-lite" ? 0 : 1;
    const bPref = b.toLowerCase() === "gemini-3.5-flash-lite" ? 0 : 1;
    return aPref - bPref;
  });
  return out.length > 0 ? out : ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
}

function buildGenConfig(model: string) {
  const m = model.toLowerCase();
  const cfg: Record<string, unknown> = {
    temperature: 0.4,
    maxOutputTokens: 4800,
    responseMimeType: "application/json",
  };
  if (m.startsWith("gemma-4") || m.startsWith("gemini-3") || m.startsWith("gemini-4")) {
    cfg.thinkingConfig = { thinkingLevel: "MINIMAL", includeThoughts: false };
  } else if (m.startsWith("gemini-2.5")) {
    cfg.thinkingConfig = { thinkingBudget: 0, includeThoughts: false };
  }
  return cfg;
}

function buildPaperVerifyUrl(
  examName: string,
  examYear: string,
  examShift: string,
  question: string
): string {
  const shortQ = question.replace(/\s+/g, " ").trim().split(" ").slice(0, 14).join(" ");
  const query = [examName, examYear, examShift, shortQ, "question paper"]
    .filter(Boolean)
    .join(" ");
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

function parseQuestionsJson(
  raw: string,
  includeBn: boolean,
  testKind: "pyq" | "practice",
  defaultExamLabel: string
): StoredPyqQuestion[] {
  const stripped = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const start = stripped.indexOf("{");
  const end = stripped.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return [];

  try {
    const parsed = JSON.parse(stripped.slice(start, end + 1)) as {
      questions?: unknown;
    };
    if (!Array.isArray(parsed.questions)) return [];

    const out: StoredPyqQuestion[] = [];
    for (const item of parsed.questions) {
      if (!item || typeof item !== "object") continue;
      const q = item as Record<string, unknown>;
      const question = typeof q.question === "string" ? q.question.trim() : "";
      const explanation = typeof q.explanation === "string" ? q.explanation.trim() : "";
      const opts = Array.isArray(q.options)
        ? q.options.map((o) => String(o ?? "").trim())
        : [];
      const correctIndex = Number(q.correctIndex);
      if (
        !question ||
        opts.length !== 4 ||
        opts.some((o) => !o) ||
        !Number.isInteger(correctIndex) ||
        correctIndex < 0 ||
        correctIndex > 3
      ) {
        continue;
      }

      const row: StoredPyqQuestion = {
        id: `${testKind}-q-${crypto.randomUUID().slice(0, 8)}`,
        question,
        options: [opts[0], opts[1], opts[2], opts[3]],
        correctIndex,
        explanation: explanation || "Standard exam-pattern explanation.",
      };

      if (testKind === "pyq") {
        const examName =
          typeof q.examName === "string" && q.examName.trim()
            ? q.examName.trim().slice(0, 60)
            : defaultExamLabel;
        const examYearRaw =
          typeof q.examYear === "string" || typeof q.examYear === "number"
            ? String(q.examYear).trim()
            : "";
        const examYear = /^(19|20)\d{2}$/.test(examYearRaw) ? examYearRaw : "";
        const examShift =
          typeof q.examShift === "string" ? q.examShift.trim().slice(0, 40) : "";
        const composedTag = [examName, examYear, examShift].filter(Boolean).join(" · ");
        row.examName = examName || undefined;
        row.examYear = examYear || undefined;
        row.examShift = examShift || undefined;
        row.examTag = composedTag || defaultExamLabel || "PYQ";
        row.paperUrl = buildPaperVerifyUrl(
          examName || defaultExamLabel,
          examYear,
          examShift,
          question
        );
      } else {
        row.examTag = defaultExamLabel ? `${defaultExamLabel} Practice` : "Practice";
      }

      if (includeBn) {
        const bnQ = typeof q.bnQuestion === "string" ? q.bnQuestion.trim() : "";
        const bnOpts = Array.isArray(q.bnOptions)
          ? q.bnOptions.map((o) => String(o ?? "").trim())
          : [];
        const bnExp =
          typeof q.bnExplanation === "string" ? q.bnExplanation.trim() : "";
        if (bnQ && bnOpts.length === 4 && bnOpts.every((o) => o)) {
          row.bnQuestion = bnQ;
          row.bnOptions = [bnOpts[0], bnOpts[1], bnOpts[2], bnOpts[3]];
          if (bnExp) row.bnExplanation = bnExp;
        }
      }
      out.push(row);
    }
    return out;
  } catch {
    return [];
  }
}

async function callGeminiBatch(opts: {
  apiKey: string;
  models: string[];
  prompt: string;
  includeBn: boolean;
  testKind: "pyq" | "practice";
  defaultExamLabel: string;
  trackUsage: boolean;
}): Promise<{ questions: StoredPyqQuestion[]; error?: string; status?: number }> {
  let lastStatus = 502;
  for (const model of opts.models) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 32_000);
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(opts.apiKey)}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: opts.prompt }] }],
          generationConfig: buildGenConfig(model),
        }),
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        lastStatus = res.status;
        if (opts.trackUsage) {
          void recordGeminiModelUsage({
            model,
            ok: false,
            rateLimited: res.status === 429,
          });
        }
        if (/API_KEY_INVALID|API key not valid/i.test(errBody)) {
          return {
            questions: [],
            error: "Invalid Gemini API key. Please check your key in Account settings.",
            status: 400,
          };
        }
        continue;
      }
      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string; thought?: boolean }> };
        }>;
        usageMetadata?: {
          promptTokenCount?: number;
          candidatesTokenCount?: number;
          thoughtsTokenCount?: number;
        };
      };
      const inTok = Number(data.usageMetadata?.promptTokenCount ?? 0) || 0;
      const outTok = Number(data.usageMetadata?.candidatesTokenCount ?? 0) || 0;
      const thTok = Number(data.usageMetadata?.thoughtsTokenCount ?? 0) || 0;

      const text = (data.candidates?.[0]?.content?.parts ?? [])
        .filter((p) => p.thought !== true && typeof p.text === "string")
        .map((p) => p.text || "")
        .join("\n")
        .trim();

      const parsed = parseQuestionsJson(
        text,
        opts.includeBn,
        opts.testKind,
        opts.defaultExamLabel
      );
      if (opts.trackUsage) {
        void recordGeminiModelUsage({
          model,
          inputTokens: inTok,
          outputTokens: outTok,
          thoughtTokens: thTok,
          ok: parsed.length > 0,
        });
      }
      if (parsed.length > 0) {
        return { questions: parsed };
      }
    } catch {
      lastStatus = 503;
      if (opts.trackUsage) {
        void recordGeminiModelUsage({ model, ok: false });
      }
    } finally {
      clearTimeout(timer);
    }
  }
  return {
    questions: [],
    error:
      lastStatus === 429
        ? "Rate limit reached on Gemini. Please try again in a minute."
        : "Could not generate questions right now. Please try again.",
    status: lastStatus === 429 ? 429 : 502,
  };
}

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to generate tests." },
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
    return NextResponse.json({ error: "Invalid request parameters" }, { status: 400 });
  }

  const {
    moduleId,
    testKind,
    scope,
    chapterId,
    count,
    durationMinutes,
    positiveMark,
    negativeMark,
    examTag,
    examName,
    includeBn,
  } = parsed.data;

  try {
    const access = await getUserPyqAccess(userId);
    if (!access) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const settings = await getAuthSettingsResolved();
    let activeApiKey = "";
    let usedSiteKey = false;

    if (access.canUseSiteKey) {
      activeApiKey = (settings.gemini_api_key || "").trim();
      usedSiteKey = true;
      if (!activeApiKey) {
        return NextResponse.json(
          { error: "Site Gemini API key is not configured in Admin → Keys & Secrets." },
          { status: 503 }
        );
      }
    } else if (access.hasOwnKey && access.ownKeyDecrypted) {
      activeApiKey = access.ownKeyDecrypted;
      usedSiteKey = false;
    } else {
      return NextResponse.json(
        {
          error:
            "Only admin-approved users can use the site key. Add your own Gemini API key in Account to generate tests.",
          code: "KEY_REQUIRED",
        },
        { status: 403 }
      );
    }

    const recent = await countRecentPyqGenerations(userId, moduleId);
    if (!access.isAdmin && recent.userLastHour >= 2) {
      return NextResponse.json(
        { error: "You can generate up to 2 test sets per hour. Please try again later." },
        { status: 429 }
      );
    }
    if (!access.isAdmin && recent.moduleLast10Min >= 1) {
      return NextResponse.json(
        {
          error:
            "A new test set for this subject was just created. Please wait 10 minutes before generating another.",
        },
        { status: 429 }
      );
    }

    const [modules, chapters, existingGenerated] = await Promise.all([
      getCachedLearningModules(),
      getCachedLearningChapters(),
      listGeneratedPyqTests(moduleId),
    ]);

    const mod = modules.find((m) => m.id === moduleId);
    if (!mod) {
      return NextResponse.json({ error: "Subject not found" }, { status: 404 });
    }

    const modChapters = chapters.filter((c) => c.moduleId === moduleId);
    const targetChapter =
      scope === "chapter" && chapterId
        ? modChapters.find((c) => c.id === chapterId) ?? null
        : null;

    if (scope === "chapter" && !targetChapter) {
      return NextResponse.json(
        { error: "Please select a valid chapter." },
        { status: 400 }
      );
    }

    // Collect existing questions to enforce >= 70% uniqueness
    const existingStems: string[] = [];
    const relevantChapters = targetChapter ? [targetChapter] : modChapters;
    for (const ch of relevantChapters) {
      for (const q of Array.isArray(ch.quiz) ? ch.quiz : []) {
        if (q?.question) existingStems.push(q.question);
      }
    }
    for (const t of existingGenerated) {
      if (targetChapter && t.chapterId && t.chapterId !== targetChapter.id) continue;
      for (const q of t.questions) {
        if (q?.question) existingStems.push(q.question);
      }
    }

    const seenExact = new Set(existingStems.map(exactKey).filter(Boolean));
    const seenSets = existingStems.map(normalizeTokens);
    const sampleToAvoid = existingStems
      .slice(-45)
      .map((s) => `- ${s.replace(/\s+/g, " ").slice(0, 110)}`)
      .join("\n");

    const cleanExamLabel = (examName || examTag || "").trim();
    const isAllExams = !cleanExamLabel || /^all/i.test(cleanExamLabel);
    const focusLabel = isAllExams
      ? "UPSC, SSC CGL, RRB NTPC, ISRO ICRB, IB ACIO, WBCS, State PSC"
      : cleanExamLabel;

    const scopeLine =
      scope === "chapter" && targetChapter
        ? `Strictly focus ONLY on chapter "${targetChapter.title}" (from subject "${mod.title}").`
        : scope === "exam" && !isAllExams
        ? `Strictly match the exact syllabus, depth, and question pattern of "${cleanExamLabel}" on subject "${mod.title}".`
        : `Cover high-yield topics across the subject "${mod.title}".`;

    const kindLine =
      testKind === "pyq"
        ? `Generate Previous Year Question (PYQ) style factual MCQs. For every question include "examName" (specific exam, e.g. "${
            isAllExams ? "SSC CGL Tier-1" : cleanExamLabel
          }"), "examYear" (4-digit year like "2022", or "" if unsure — NEVER guess), and "examShift" (e.g. "Shift 2", or "" if not applicable/unsure — NEVER guess).`
        : `Generate fresh, original exam-pattern Practice MCQs (NOT copied from any book) testing concepts, chronology, elimination, and tricky traps.`;

    const bnInstruction = includeBn
      ? 'Also include Bengali translation fields inside every question object: "bnQuestion", "bnOptions" (4 strings), and "bnExplanation".'
      : "Return English fields only (no Bengali fields).";

    const jsonShape =
      testKind === "pyq"
        ? `{"questions": [{"question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "...", "examName": "...", "examYear": "2022", "examShift": ""}]}`
        : `{"questions": [{"question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "..."}]}`;

    const buildPrompt = (needed: number, extraAvoid: string[]) =>
      [
        `You are a senior exam-paper setter for Indian competitive exams (${focusLabel}).`,
        `Generate EXACTLY ${needed} MCQs.`,
        scopeLine,
        kindLine,
        bnInstruction,
        `Return ONLY valid JSON with shape: ${jsonShape}`,
        `CRITICAL UNIQUENESS RULE: Do NOT repeat or closely paraphrase any of the existing questions below:`,
        sampleToAvoid || "(none yet)",
        extraAvoid.length > 0
          ? "Also avoid these already-generated questions:\n" +
            extraAvoid.slice(-30).map((s) => `- ${s.slice(0, 100)}`).join("\n")
          : "",
      ]
        .filter(Boolean)
        .join("\n");

    const models = usedSiteKey
      ? parseConfiguredModels(settings.gemini_model || "")
      : ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash"];

    // Generate in batches of up to 25 so up to 50 questions never truncate
    const batchSizes: number[] = [];
    let left = count;
    while (left > 0) {
      const sz = Math.min(25, left);
      batchSizes.push(sz);
      left -= sz;
    }

    const accepted: StoredPyqQuestion[] = [];
    let totalGenerated = 0;
    let lastBatchErr = "";
    let lastBatchStatus = 502;

    for (const sz of batchSizes) {
      const batch = await callGeminiBatch({
        apiKey: activeApiKey,
        models,
        prompt: buildPrompt(
          sz,
          accepted.map((a) => a.question)
        ),
        includeBn,
        testKind,
        defaultExamLabel: isAllExams ? "" : cleanExamLabel,
        trackUsage: usedSiteKey,
      });
      if (batch.questions.length === 0) {
        lastBatchErr = batch.error || "";
        lastBatchStatus = batch.status || 502;
        continue;
      }
      for (const q of batch.questions) {
        totalGenerated += 1;
        const ek = exactKey(q.question);
        if (!ek || seenExact.has(ek) || isNearDuplicate(q.question, seenSets)) continue;
        seenExact.add(ek);
        seenSets.push(normalizeTokens(q.question));
        accepted.push(q);
        if (accepted.length >= count) break;
      }
    }

    if (accepted.length === 0) {
      return NextResponse.json(
        { error: lastBatchErr || "Could not generate questions right now." },
        { status: lastBatchStatus }
      );
    }

    // Up to 3 top-up retry rounds so tests reach their target count cleanly
    for (let attempt = 0; attempt < 3 && accepted.length < count; attempt++) {
      const missing = Math.min(25, count - accepted.length + 3);
      const retry = await callGeminiBatch({
        apiKey: activeApiKey,
        models,
        prompt: buildPrompt(
          missing,
          accepted.map((a) => a.question)
        ),
        includeBn,
        testKind,
        defaultExamLabel: isAllExams ? "" : cleanExamLabel,
        trackUsage: usedSiteKey,
      });
      if (retry.questions.length === 0) continue;
      let addedThisRound = 0;
      for (const q of retry.questions) {
        totalGenerated += 1;
        const ek = exactKey(q.question);
        if (!ek || seenExact.has(ek) || isNearDuplicate(q.question, seenSets)) continue;
        seenExact.add(ek);
        seenSets.push(normalizeTokens(q.question));
        accepted.push(q);
        addedThisRound += 1;
        if (accepted.length >= count) break;
      }
      if (addedThisRound === 0 && attempt >= 1) break;
    }

    const minRequired = Math.ceil(count * 0.7);
    if (accepted.length < minRequired) {
      return NextResponse.json(
        {
          error: `Only ${accepted.length} of ${count} generated questions were sufficiently new (minimum 70% unique required). Please try again.`,
        },
        { status: 422 }
      );
    }

    const noveltyPct = Math.min(
      100,
      Math.round((accepted.length / Math.max(totalGenerated, accepted.length)) * 100)
    );

    const preset = computeExamTiming(cleanExamLabel, count);
    const resolvedPositive = positiveMark != null ? positiveMark : preset.positiveMark;
    const resolvedNegative = negativeMark != null ? negativeMark : preset.negativeMark;
    const targetDuration = durationMinutes != null ? durationMinutes : preset.durationMinutes;
    const finalDuration =
      accepted.length === count
        ? targetDuration
        : Math.max(5, Math.round(accepted.length * (targetDuration / count)));

    const sameKindCount = existingGenerated.filter(
      (t) => t.testKind === testKind
    ).length;
    const setNum = String(sameKindCount + 1).padStart(2, "0");
    const examPrefix = isAllExams ? "" : `${cleanExamLabel} `;
    const scopePrefix = targetChapter
      ? `Ch. ${targetChapter.chapterNumber}: ${targetChapter.title} — `
      : `${mod.title} — `;
    const kindSuffix = testKind === "pyq" ? `PYQ Set ${setNum}` : `Practice Set ${setNum}`;
    const title = `${scopePrefix}${examPrefix}${kindSuffix}`;

    const finalExamTag = isAllExams
      ? testKind === "pyq"
        ? "PYQ"
        : "Practice"
      : testKind === "pyq"
      ? `${cleanExamLabel}`
      : `${cleanExamLabel} Practice`;

    const saved = await saveGeneratedPyqTest({
      moduleId: mod.id,
      moduleSlug: mod.slug,
      testKind,
      scope,
      chapterId: targetChapter?.id ?? null,
      chapterTitle: targetChapter?.title ?? null,
      title,
      examTag: finalExamTag,
      targetCount: count,
      durationMinutes: finalDuration,
      positiveMark: resolvedPositive,
      negativeMark: resolvedNegative,
      languages: includeBn ? ["English", "বাংলা"] : ["English"],
      noveltyPct: Math.max(70, noveltyPct),
      createdByUserId: userId,
      questions: accepted,
    });

    const entryMode = saved.testKind === "pyq" ? "pyp" : "mock";
    const entryCategory =
      saved.testKind === "pyq"
        ? "PYQ"
        : saved.scope === "chapter"
        ? "Chapter Test"
        : "Subject Test";

    return NextResponse.json(
      {
        ok: true,
        test: {
          id: saved.id,
          mode: entryMode,
          category: entryCategory,
          title: saved.title,
          examTag: saved.examTag,
          questionCount: saved.questionCount,
          targetCount: saved.targetCount,
          maxMarks: saved.maxMarks,
          positiveMark: saved.positiveMark,
          negativeMark: saved.negativeMark,
          durationMinutes: saved.durationMinutes,
          languages: saved.languages,
          free: true,
          launchable: true,
          isGenerated: true,
        },
        usedOwnKey: !usedSiteKey,
        noveltyPct: saved.noveltyPct,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/tests/generate-pyq POST]", err);
    return NextResponse.json({ error: "Server error generating test" }, { status: 500 });
  }
}
