import { NextResponse } from "next/server";
import { z } from "zod";
import { generateLearnChapterWithLlm } from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { getLearningModules, getSettings } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";

export const maxDuration = 60;

const GenerateChapterSchema = z.object({
  moduleId: z.string().min(1),
  chapterNumber: z.number().int().min(1).max(200),
  topic: z.string().trim().min(3).max(250),
});

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = GenerateChapterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  try {
    const [settings, modules] = await Promise.all([
      getSettings(),
      getLearningModules({ includeDrafts: true }),
    ]);
    const mod = modules.find((m) => m.id === parsed.data.moduleId);
    if (!mod) {
      return NextResponse.json({ error: "Module not found" }, { status: 404 });
    }
    const gen = await generateLearnChapterWithLlm({
      moduleTitle: mod.title,
      chapterNumber: parsed.data.chapterNumber,
      topic: parsed.data.topic,
      level: mod.level,
      settings,
    });
    return NextResponse.json({
      chapter: {
        ...gen,
        contentHtml: sanitizeRichHtml(gen.contentHtml),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not generate chapter" },
      { status: 500 }
    );
  }
}
