import { NextResponse } from "next/server";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
  getCachedLearningVisuals,
} from "@/lib/public-cache";
import type { LearningVisual } from "@/lib/types";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const moduleSlug = (url.searchParams.get("moduleSlug") || "").trim();
  const chapterSlug = (url.searchParams.get("chapterSlug") || "").trim();

  if (!moduleSlug || !chapterSlug) {
    return NextResponse.json(
      { error: "Missing moduleSlug or chapterSlug" },
      { status: 400 }
    );
  }

  try {
    const [modules, visualsList] = await Promise.all([
      getCachedLearningModules(),
      getCachedLearningVisuals(),
    ]);
    const mod = modules.find((m) => m.slug === moduleSlug);
    if (!mod) {
      return NextResponse.json({ error: "Subject not found" }, { status: 404 });
    }

    const chapters = await getCachedLearningChapters(mod.id);
    const ch = chapters.find((c) => c.slug === chapterSlug);
    if (!ch) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }

    const visuals: Record<string, LearningVisual> = {};
    for (const v of visualsList) {
      visuals[v.id] = v;
    }

    return NextResponse.json(
      {
        mod: {
          id: mod.id,
          moduleNumber: mod.moduleNumber,
          slug: mod.slug,
          title: mod.title,
          level: mod.level,
          accentColor: mod.accentColor,
        },
        chapter: {
          id: ch.id,
          moduleId: ch.moduleId,
          slug: ch.slug,
          chapterNumber: ch.chapterNumber,
          title: ch.title,
          summary: ch.summary,
          contentHtml: ch.contentHtml,
          keyTakeaways: ch.keyTakeaways ?? [],
          bnContent: ch.bnContent ?? null,
          quiz: Array.isArray(ch.quiz) ? ch.quiz : [],
          readTimeMinutes: ch.readTimeMinutes,
          updatedAt: ch.updatedAt,
        },
        visuals,
      },
      { headers: { "Cache-Control": "private, max-age=60" } }
    );
  } catch (err) {
    console.error("[api/learn/chapter GET]", err);
    return NextResponse.json({ error: "Could not load chapter" }, { status: 500 });
  }
}
