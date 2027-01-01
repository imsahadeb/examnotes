import crypto from "node:crypto";
import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { computeExamTiming } from "@/lib/exam-presets";
import {
  appendQuestionsToPyqTest,
  getAuthSettingsResolved,
  getGeneratedPyqTestById,
  getUserPyqAccess,
  listGeneratedPyqTests,
  recordGeminiModelUsage,
  type StoredPyqQuestion,
} from "@/lib/learn-progress-db";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";

const bodySchema = z.object({
  testId: z.string().min(4).max(160),
  addCount: z.number().int().min(1).max(60).optional(),
});

const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "were", "was", "are",
  "which", "who", "what", "when", "where", "how", "why", "into", "about",
  "following", "consider", "statements", "statement", "correct", "incorrect",
  "select", "answer", "code", "given", "below", "india", "indian", "not", "all",
  "none", "both", "one", "two", "only", "during", "under", "between", "among",
]);

function exactKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, " ")
    .trim();
}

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
    temperature: 0.45,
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
        : "Could not generate remaining questions right now. Please try again.",
    status: lastStatus === 429 ? 429 : 502,
  };
}

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to regenerate questions." },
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

  const { testId, addCount } = parsed.data;

  try {
    const [access, settings, existing] = await Promise.all([
      getUserPyqAccess(userId),
      getAuthSettingsResolved(),
      getGeneratedPyqTestById(testId),
    ]);

    if (!access) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    if (!existing) {
      return NextResponse.json({ error: "Generated test not found" }, { status: 404 });
    }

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
            "Only admin-approved users can use the site key. Add your own Gemini API key in Account to add remaining questions.",
          code: "KEY_REQUIRED",
        },
        { status: 403 }
      );
    }

    const currentCount = existing.questions.length;
    if (currentCount >= 100) {
      return NextResponse.json(
        { error: "This test already has the maximum 100 questions." },
        { status: 400 }
      );
    }

    const remainingFromTarget = Math.max(0, existing.targetCount - currentCount);
    const needed = Math.min(
      100 - currentCount,
      addCount != null ? addCount : remainingFromTarget
    );
    if (needed <= 0) {
      return NextResponse.json(
        { error: "This test already reached its target question count." },
        { status: 400 }
      );
    }

    const newTargetCount = Math.max(existing.targetCount, currentCount + needed);

    const [modules, chapters, otherTests] = await Promise.all([
      getCachedLearningModules(),
      getCachedLearningChapters(),
      listGeneratedPyqTests(existing.moduleId),
    ]);

    const mod = modules.find((m) => m.id === existing.moduleId);
    const modTitle = mod?.title || existing.moduleSlug;
    const modChapters = chapters.filter((c) => c.moduleId === existing.moduleId);
    const targetChapter =
      existing.scope === "chapter" && existing.chapterId
        ? modChapters.find((c) => c.id === existing.chapterId) ?? null
        : null;

    // Strict zero-duplicate set for THIS test (plus track other subject bank stems)
    const sameTestExact = new Set(existing.questions.map((q) => exactKey(q.question)).filter(Boolean));
    const sameTestSets = existing.questions.map((q) => normalizeTokens(q.question));

    const otherBankStems: string[] = [];
    const relevantChapters = targetChapter ? [targetChapter] : modChapters;
    for (const ch of relevantChapters) {
      for (const q of Array.isArray(ch.quiz) ? ch.quiz : []) {
        if (q?.question) otherBankStems.push(q.question);
      }
    }
    for (const t of otherTests) {
      if (t.id === existing.id) continue;
      if (targetChapter && t.chapterId && t.chapterId !== targetChapter.id) continue;
      for (const q of t.questions) {
        if (q?.question) otherBankStems.push(q.question);
      }
    }
    const allSeenSets = [...sameTestSets, ...otherBankStems.map(normalizeTokens)];
    const allSeenExact = new Set([
      ...sameTestExact,
      ...otherBankStems.map(exactKey).filter(Boolean),
    ]);

    const avoidSameTest = existing.questions
      .slice(-60)
      .map((q) => `- ${q.question.replace(/\s+/g, " ").slice(0, 110)}`)
      .join("\n");

    const cleanExamLabel = existing.examTag
      .replace(/\s*Practice$/i, "")
      .trim();
    const isAllExams = !cleanExamLabel || /^(all|pyq|practice)$/i.test(cleanExamLabel);
    const focusLabel = isAllExams
      ? "UPSC, SSC CGL, RRB NTPC, ISRO ICRB, IB ACIO, WBCS, State PSC"
      : cleanExamLabel;
    const includeBn = existing.languages.includes("বাংলা");

    const scopeLine =
      existing.scope === "chapter" && targetChapter
        ? `Strictly focus ONLY on chapter "${targetChapter.title}" (from subject "${modTitle}").`
        : existing.scope === "exam" && !isAllExams
        ? `Strictly match the exact syllabus, depth, and question pattern of "${cleanExamLabel}" on subject "${modTitle}".`
        : `Cover high-yield topics across the subject "${modTitle}".`;

    const kindLine =
      existing.testKind === "pyq"
        ? `Generate Previous Year Question (PYQ) style factual MCQs. For every question include "examName" (e.g. "${
            isAllExams ? "SSC CGL Tier-1" : cleanExamLabel
          }"), "examYear" (4-digit year like "2022", or "" if unsure — NEVER guess), and "examShift" (e.g. "Shift 2", or "" if unsure — NEVER guess).`
        : `Generate fresh, original exam-pattern Practice MCQs testing concepts, chronology, elimination, and tricky traps.`;

    const bnInstruction = includeBn
      ? 'Also include Bengali translation fields inside every question object: "bnQuestion", "bnOptions" (4 strings), and "bnExplanation".'
      : "Return English fields only (no Bengali fields).";

    const jsonShape =
      existing.testKind === "pyq"
        ? `{"questions": [{"question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "...", "examName": "...", "examYear": "2022", "examShift": ""}]}`
        : `{"questions": [{"question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "..."}]}`;

    const buildPrompt = (ask: number, extraAvoid: string[]) =>
      [
        `You are a senior exam-paper setter for Indian competitive exams (${focusLabel}).`,
        `Generate EXACTLY ${ask} BRAND-NEW MCQs to complete an existing test.`,
        scopeLine,
        kindLine,
        bnInstruction,
        `Return ONLY valid JSON with shape: ${jsonShape}`,
        `CRITICAL NO-DUPLICATE RULE: Do NOT repeat, slightly reword, or test the exact same fact as any question already in this test:`,
        avoidSameTest || "(none yet)",
        extraAvoid.length > 0
          ? "Also avoid these just-added questions:\n" +
            extraAvoid.slice(-30).map((s) => `- ${s.slice(0, 100)}`).join("\n")
          : "",
      ]
        .filter(Boolean)
        .join("\n");

    const models = usedSiteKey
      ? parseConfiguredModels(settings.gemini_model || "")
      : ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash"];

    const accepted: StoredPyqQuestion[] = [];
    let lastErr = "";
    let lastStatus = 502;

    // Generate in chunks of up to 25 + up to 3 retry rounds
    for (let round = 0; round < 5 && accepted.length < needed; round++) {
      const rem = needed - accepted.length;
      const ask = Math.min(25, round === 0 ? rem : rem + 2);
      const batch = await callGeminiBatch({
        apiKey: activeApiKey,
        models,
        prompt: buildPrompt(
          ask,
          accepted.map((a) => a.question)
        ),
        includeBn,
        testKind: existing.testKind,
        defaultExamLabel: isAllExams ? "" : cleanExamLabel,
        trackUsage: usedSiteKey,
      });

      if (batch.questions.length === 0) {
        lastErr = batch.error || lastErr;
        lastStatus = batch.status || lastStatus;
        if (round >= 2 && accepted.length > 0) break;
        continue;
      }

      // First pass: prefer questions completely new across the whole subject bank
      for (const q of batch.questions) {
        if (accepted.length >= needed) break;
        const ek = exactKey(q.question);
        if (!ek || sameTestExact.has(ek) || isNearDuplicate(q.question, sameTestSets)) continue;
        if (allSeenExact.has(ek) || isNearDuplicate(q.question, allSeenSets)) continue;
        sameTestExact.add(ek);
        sameTestSets.push(normalizeTokens(q.question));
        allSeenExact.add(ek);
        allSeenSets.push(normalizeTokens(q.question));
        accepted.push(q);
      }

      // Fallback on later rounds: guarantee zero duplicates in THIS test even if similar to another test
      if (round >= 2 && accepted.length < needed) {
        for (const q of batch.questions) {
          if (accepted.length >= needed) break;
          const ek = exactKey(q.question);
          if (!ek || sameTestExact.has(ek) || isNearDuplicate(q.question, sameTestSets)) continue;
          sameTestExact.add(ek);
          sameTestSets.push(normalizeTokens(q.question));
          accepted.push(q);
        }
      }
    }

    if (accepted.length === 0) {
      return NextResponse.json(
        { error: lastErr || "Could not generate unique remaining questions. Please try again." },
        { status: lastStatus }
      );
    }

    // Recompute proportional duration (match real-exam preset if previously preset-timed, else preserve custom min/Q ratio)
    const finalCount = currentCount + accepted.length;
    const oldPresetDuration = computeExamTiming(existing.examTag, currentCount).durationMinutes;
    const newDuration =
      Math.abs(existing.durationMinutes - oldPresetDuration) <= 1
        ? computeExamTiming(existing.examTag, finalCount).durationMinutes
        : Math.max(5, Math.round(finalCount * (existing.durationMinutes / Math.max(1, currentCount))));

    const updated = await appendQuestionsToPyqTest({
      id: existing.id,
      newQuestions: accepted,
      newTargetCount,
      durationMinutes: newDuration,
    });

    if (!updated) {
      return NextResponse.json({ error: "Test could not be updated" }, { status: 404 });
    }

    const entryMode = updated.testKind === "pyq" ? "pyp" : "mock";
    const entryCategory =
      updated.testKind === "pyq"
        ? "PYQ"
        : updated.scope === "chapter"
        ? "Chapter Test"
        : "Subject Test";

    return NextResponse.json({
      ok: true,
      addedCount: accepted.length,
      test: {
        id: updated.id,
        mode: entryMode,
        category: entryCategory,
        title: updated.title,
        examTag: updated.examTag,
        questionCount: updated.questionCount,
        targetCount: updated.targetCount,
        maxMarks: updated.maxMarks,
        positiveMark: updated.positiveMark,
        negativeMark: updated.negativeMark,
        durationMinutes: updated.durationMinutes,
        languages: updated.languages,
        free: true,
        launchable: true,
        isGenerated: true,
      },
    });
  } catch (err) {
    console.error("[api/tests/topup-pyq POST]", err);
    return NextResponse.json(
      { error: "Server error adding remaining questions" },
      { status: 500 }
    );
  }
}
