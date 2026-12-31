import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import {
  deleteUserQuizAttempt,
  getUserLearnProgress,
  mergeUserLearnProgress,
  setUserChapterCompletion,
  upsertUserQuizAttempt,
} from "@/lib/learn-progress-db";

const attemptSchema = z.object({
  answers: z.record(z.string(), z.number().int().min(0).max(10)),
  correct: z.number().int().min(0).max(500),
  answered: z.number().int().min(0).max(500),
  total: z.number().int().min(0).max(500),
  updatedAt: z.number().int().min(0),
});

const postSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("complete"),
    chapterId: z.string().min(1).max(120),
    completed: z.boolean(),
  }),
  z.object({
    action: z.literal("quiz"),
    chapterId: z.string().min(1).max(120),
    attempt: attemptSchema,
  }),
  z.object({
    action: z.literal("quiz_reset"),
    chapterId: z.string().min(1).max(120),
  }),
  z.object({
    action: z.literal("merge"),
    completed: z.array(z.string().min(1).max(120)).max(200),
    quizStats: z.record(z.string(), attemptSchema),
  }),
]);

function getSessionUserId(session: Session | null): string | null {
  const id = (session?.user as { id?: unknown } | undefined)?.id;
  return typeof id === "string" && id.length > 0 ? id : null;
}

export async function GET() {
  const session = await auth();
  const userId = getSessionUserId(session);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const data = await getUserLearnProgress(userId);
    return NextResponse.json(data);
  } catch (err) {
    console.error("[api/learn/progress GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = getSessionUserId(session);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  try {
    const data = parsed.data;
    if (data.action === "complete") {
      await setUserChapterCompletion(userId, data.chapterId, data.completed);
      return NextResponse.json({ ok: true });
    }
    if (data.action === "quiz") {
      const normalizedAnswers: Record<number, number> = {};
      for (const [k, v] of Object.entries(data.attempt.answers)) {
        const ki = Number(k);
        if (Number.isInteger(ki) && ki >= 0 && ki < 500) {
          normalizedAnswers[ki] = v;
        }
      }
      await upsertUserQuizAttempt(userId, data.chapterId, {
        ...data.attempt,
        answers: normalizedAnswers,
      });
      return NextResponse.json({ ok: true });
    }
    if (data.action === "quiz_reset") {
      await deleteUserQuizAttempt(userId, data.chapterId);
      return NextResponse.json({ ok: true });
    }
    const normalizedStats: Record<
      string,
      {
        answers: Record<number, number>;
        correct: number;
        answered: number;
        total: number;
        updatedAt: number;
      }
    > = {};
    for (const [chId, attempt] of Object.entries(data.quizStats)) {
      const normalizedAnswers: Record<number, number> = {};
      for (const [k, v] of Object.entries(attempt.answers)) {
        const ki = Number(k);
        if (Number.isInteger(ki) && ki >= 0 && ki < 500) {
          normalizedAnswers[ki] = v;
        }
      }
      normalizedStats[chId] = { ...attempt, answers: normalizedAnswers };
    }
    const merged = await mergeUserLearnProgress(userId, {
      completed: data.completed,
      quizStats: normalizedStats,
    });
    return NextResponse.json(merged);
  } catch (err) {
    console.error("[api/learn/progress POST]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
