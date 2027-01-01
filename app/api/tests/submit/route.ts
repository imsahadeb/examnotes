import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import {
  deleteTestDraft,
  getTestLeaderboardAndRank,
  saveTestAttempt,
  type TestSectionSummary,
} from "@/lib/learn-progress-db";
import { buildExamPaperById } from "@/lib/test-paper-builder";

const submitSchema = z.object({
  testId: z.string().min(1).max(200),
  seed: z.string().max(120).optional(),
  answers: z.record(z.string(), z.number().int().min(0).max(10)),
  sectionTimes: z.record(z.string(), z.number().min(0)).optional(),
  questionTimes: z.record(z.string(), z.number().min(0)).optional(),
  timeSpentSec: z.number().int().min(0).max(36000),
});

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to submit mock tests." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = submitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const { testId, seed, answers, sectionTimes, questionTimes, timeSpentSec } = parsed.data;

  try {
    const paper = await buildExamPaperById(testId, seed);
    if (!paper) {
      return NextResponse.json({ error: "Test not found" }, { status: 404 });
    }

    const pos = paper.meta.positiveMark;
    const neg = paper.meta.negativeMark;

    let totalAttempted = 0;
    let totalCorrect = 0;
    let totalWrong = 0;

    const sectionBuckets = paper.sections.map((sec, idx) => ({
      section: sec.name,
      idx,
      total: 0,
      attempted: 0,
      correct: 0,
      wrong: 0,
      timeSpentSec: Math.round(Number(sectionTimes?.[String(idx)] ?? 0)),
    }));

    const solutions = paper.questions.map((q) => {
      const bucket = sectionBuckets[q.sectionIndex];
      if (bucket) bucket.total += 1;

      const selected =
        Object.prototype.hasOwnProperty.call(answers, q.id)
          ? answers[q.id]
          : null;
      const isAttempted = selected !== null && selected !== undefined;
      const isCorrect = isAttempted && selected === q.correctIndex;

      if (isAttempted) {
        totalAttempted += 1;
        if (bucket) bucket.attempted += 1;
        if (isCorrect) {
          totalCorrect += 1;
          if (bucket) bucket.correct += 1;
        } else {
          totalWrong += 1;
          if (bucket) bucket.wrong += 1;
        }
      }

      return {
        id: q.id,
        questionNumber: q.questionNumber,
        sectionIndex: q.sectionIndex,
        sectionName: q.sectionName,
        question: q.question,
        options: q.options,
        bnQuestion: q.bnQuestion,
        bnOptions: q.bnOptions,
        correctIndex: q.correctIndex,
        selectedIndex: selected,
        isCorrect,
        isAttempted,
        explanation: q.explanation,
        bnExplanation: q.bnExplanation,
        examTag: q.examTag,
        examName: q.examName,
        examYear: q.examYear,
        examShift: q.examShift,
        paperUrl: q.paperUrl,
        chapterTitle: q.chapterTitle,
        timeSpentSec: Math.round(Number(questionTimes?.[q.id] ?? 0)),
      };
    });

    const sectionSummary: TestSectionSummary[] = sectionBuckets.map((b) => {
      const secNeg = Number((b.wrong * neg).toFixed(2));
      const secScore = Number((b.correct * pos - secNeg).toFixed(2));
      const secAcc =
        b.attempted > 0 ? Number(((b.correct / b.attempted) * 100).toFixed(2)) : 0;
      return {
        section: b.section,
        total: b.total,
        attempted: b.attempted,
        correct: b.correct,
        wrong: b.wrong,
        score: secScore,
        negativeMarks: secNeg,
        accuracy: secAcc,
        timeSpentSec: b.timeSpentSec,
      };
    });

    const negativeMarks = Number((totalWrong * neg).toFixed(2));
    const score = Number((totalCorrect * pos - negativeMarks).toFixed(2));
    const accuracy =
      totalAttempted > 0
        ? Number(((totalCorrect / totalAttempted) * 100).toFixed(2))
        : 0;
    const durationSec = paper.meta.durationMinutes * 60;

    const userName =
      session?.user?.name ||
      session?.user?.email?.split("@")[0] ||
      "Learner";

    const attemptId = await saveTestAttempt({
      userId,
      userName,
      testId: paper.meta.id,
      testTitle: paper.meta.title,
      totalQuestions: paper.questions.length,
      attempted: totalAttempted,
      correct: totalCorrect,
      wrong: totalWrong,
      score,
      negativeMarks,
      maxMarks: paper.meta.maxMarks,
      accuracy,
      timeSpentSec,
      durationSec,
      sectionSummary,
      answers,
    });

    const ranking = await getTestLeaderboardAndRank(
      paper.meta.id,
      score,
      timeSpentSec,
      attemptId
    );

    if (userId) {
      void deleteTestDraft(userId, paper.meta.id).catch(() => {});
    }

    return NextResponse.json({
      attemptId,
      testTitle: paper.meta.title,
      totalQuestions: paper.questions.length,
      attempted: totalAttempted,
      correct: totalCorrect,
      wrong: totalWrong,
      score,
      negativeMarks,
      maxMarks: paper.meta.maxMarks,
      accuracy,
      timeSpentSec,
      durationSec,
      sectionSummary,
      ...ranking,
      solutions,
    });
  } catch (err) {
    console.error("[api/tests/submit POST]", err);
    return NextResponse.json({ error: "Could not submit test" }, { status: 500 });
  }
}
