import { NextResponse } from "next/server";
import { getLearningChapters, getLearningModules } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = (searchParams.get("q") || "").trim();
  const q = raw.toLowerCase();

  if (q.length < 2) {
    return NextResponse.json({
      query: raw,
      modules: [],
      chapters: [],
    });
  }

  const [allModules, allChapters] = await Promise.all([
    getLearningModules({ includeDrafts: false }).catch(() => []),
    getLearningChapters({ includeDrafts: false }).catch(() => []),
  ]);

  const modById = new Map(allModules.map((m) => [m.id, m]));

  const modules = allModules
    .filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.level.toLowerCase().includes(q)
    )
    .slice(0, 5)
    .map((m) => ({
      id: m.id,
      slug: m.slug,
      moduleNumber: m.moduleNumber,
      title: m.title,
      level: m.level,
      plannedChapterCount: m.plannedChapterCount,
    }));

  const chapters = allChapters
    .filter((c) => {
      if (!modById.has(c.moduleId)) return false;
      return (
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
      );
    })
    .slice(0, 8)
    .map((c) => {
      const mod = modById.get(c.moduleId)!;
      return {
        id: c.id,
        slug: c.slug,
        chapterNumber: c.chapterNumber,
        title: c.title,
        summary: c.summary,
        readTimeMinutes: c.readTimeMinutes,
        moduleSlug: mod.slug,
        moduleNumber: mod.moduleNumber,
        moduleTitle: mod.title,
      };
    });

  return NextResponse.json({
    query: raw,
    modules,
    chapters,
  });
}
