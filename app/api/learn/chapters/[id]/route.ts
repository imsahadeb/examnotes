import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { deleteLearningChapter, patchLearningChapter } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";

const QuizItemSchema = z
  .object({
    question: z.string().min(4).max(300),
    options: z.array(z.string().min(1).max(200)).min(2).max(5),
    correctIndex: z.number().int().min(0).max(4),
    explanation: z.string().max(400).default(""),
    examTag: z.string().max(120).optional(),
    isPyq: z.boolean().optional(),
    refUrl: z.string().url().max(500).optional(),
  })
  .passthrough();

const BnContentSchema = z.object({
  title: z.string().trim().min(2).max(200),
  summary: z.string().trim().max(600).default(""),
  contentHtml: z.string().default(""),
  keyTakeaways: z.array(z.string().min(1).max(400)).default([]),
  quiz: z.array(QuizItemSchema).default([]),
});

const PatchChapterSchema = z.object({
  moduleId: z.string().min(1).optional(),
  title: z.string().trim().min(2).max(160).optional(),
  slug: z.string().trim().min(2).max(140).optional(),
  chapterNumber: z.number().int().min(1).max(200).optional(),
  summary: z.string().trim().max(500).optional(),
  contentHtml: z.string().optional(),
  readTimeMinutes: z.number().int().min(1).max(60).optional(),
  keyTakeaways: z.array(z.string().min(1).max(300)).optional(),
  quiz: z.array(QuizItemSchema).optional(),
  bnContent: BnContentSchema.nullable().optional(),
  status: z.enum(["published", "draft"]).optional(),
  sortOrder: z.number().int().min(0).max(9999).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = PatchChapterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }
  const patch = { ...parsed.data };
  if (patch.contentHtml !== undefined) {
    patch.contentHtml = sanitizeRichHtml(patch.contentHtml);
  }
  if (patch.bnContent) {
    patch.bnContent = {
      ...patch.bnContent,
      contentHtml: sanitizeRichHtml(patch.bnContent.contentHtml),
    };
  }
  const updated = await patchLearningChapter(id, patch);
  if (!updated) return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
  revalidateTag("learn", "max");
  return NextResponse.json({ chapter: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const { id } = await context.params;
  const ok = await deleteLearningChapter(id);
  if (!ok) return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
  revalidateTag("learn", "max");
  return NextResponse.json({ ok: true });
}
