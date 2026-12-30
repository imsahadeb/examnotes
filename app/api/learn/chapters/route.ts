import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { createLearningChapter, getLearningChapters } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";
import { createId, slugify } from "@/lib/utils";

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

const CreateChapterSchema = z.object({
  moduleId: z.string().min(1),
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().max(140).optional(),
  chapterNumber: z.number().int().min(1).max(200).optional().default(1),
  summary: z.string().trim().max(500).optional().default(""),
  contentHtml: z.string().optional().default(""),
  readTimeMinutes: z.number().int().min(1).max(60).optional().default(6),
  keyTakeaways: z.array(z.string().min(1).max(300)).optional().default([]),
  quiz: z.array(QuizItemSchema).optional().default([]),
  bnContent: BnContentSchema.nullable().optional(),
  status: z.enum(["published", "draft"]).optional().default("draft"),
  sortOrder: z.number().int().min(0).max(9999).optional().default(100),
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const isAdmin = url.searchParams.get("scope") === "admin";
  const moduleId = url.searchParams.get("moduleId") || undefined;
  if (isAdmin) {
    const denied = await checkAdminAuth(request);
    if (denied) return denied;
  }
  const chapters = await getLearningChapters({
    moduleId,
    includeDrafts: isAdmin,
  });
  return NextResponse.json({ chapters });
}

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = CreateChapterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const slug = slugify(d.slug || d.title);
  if (!slug) {
    return NextResponse.json({ error: "Valid title or slug required" }, { status: 400 });
  }

  try {
    const chapter = await createLearningChapter({
      id: createId("ch"),
      moduleId: d.moduleId,
      slug,
      chapterNumber: d.chapterNumber,
      title: d.title,
      summary: d.summary,
      contentHtml: sanitizeRichHtml(d.contentHtml),
      readTimeMinutes: d.readTimeMinutes,
      keyTakeaways: d.keyTakeaways,
      quiz: d.quiz,
      bnContent: d.bnContent
        ? { ...d.bnContent, contentHtml: sanitizeRichHtml(d.bnContent.contentHtml) }
        : null,
      status: d.status,
      sortOrder: d.sortOrder,
    });
    revalidateTag("learn", "max");
    return NextResponse.json({ chapter }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create chapter" },
      { status: 500 }
    );
  }
}
