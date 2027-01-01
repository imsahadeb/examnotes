import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { buildExamPaperById } from "@/lib/test-paper-builder";

export async function GET(
  req: Request,
  context: { params: Promise<{ testId: string }> }
) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to access mock tests." },
      { status: 401 }
    );
  }

  const { testId } = await context.params;
  const url = new URL(req.url);
  const seed = url.searchParams.get("seed") || undefined;

  try {
    const paper = await buildExamPaperById(testId, seed);
    if (!paper) {
      return NextResponse.json({ error: "Test not found" }, { status: 404 });
    }
    // Strip correctIndex & explanations during live test delivery
    const safeQuestions = paper.questions.map((q) => ({
      id: q.id,
      sectionIndex: q.sectionIndex,
      sectionName: q.sectionName,
      questionNumber: q.questionNumber,
      question: q.question,
      options: q.options,
      bnQuestion: q.bnQuestion,
      bnOptions: q.bnOptions,
      examTag: q.examTag,
      examName: q.examName,
      examYear: q.examYear,
      examShift: q.examShift,
      paperUrl: q.paperUrl,
    }));

    return NextResponse.json(
      {
        meta: paper.meta,
        sections: paper.sections,
        questions: safeQuestions,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/tests/[testId] GET]", err);
    return NextResponse.json({ error: "Could not load test" }, { status: 500 });
  }
}
