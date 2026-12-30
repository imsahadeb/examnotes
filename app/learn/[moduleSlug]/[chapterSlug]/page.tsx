import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { extractChapterHeadings } from "@/components/LearnChapterBody";
import { LearnChapterView } from "@/components/LearnChapterView";
import { sanitizeRichHtml } from "@/lib/html-sanitize";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
  getCachedLearningVisuals,
} from "@/lib/public-cache";
import type { LearningVisual } from "@/lib/types";
import { getSiteUrl } from "@/lib/site-url";
import { formatShortDate } from "@/lib/utils";

interface Props {
  params: Promise<{ moduleSlug: string; chapterSlug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { moduleSlug, chapterSlug } = await params;
  const [modules, chapters] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
  ]);
  const mod = modules.find((m) => m.slug === moduleSlug);
  const ch = mod
    ? chapters.find((c) => c.moduleId === mod.id && c.slug === chapterSlug)
    : undefined;
  if (!mod || !ch) return { title: "Chapter Not Found" };

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/learn/${mod.slug}/${ch.slug}`;
  const pageTitle = `${ch.title} - ${mod.title}`;
  const ogTitle = `${ch.title} - ${mod.title} | ExamNotes`;
  const imgUrl = `${siteUrl}/api/learn/og?v=6&module=${encodeURIComponent(mod.slug)}&chapter=${encodeURIComponent(ch.slug)}`;

  return {
    title: pageTitle,
    description: ch.summary,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "article",
      siteName: "ExamNotes",
      url: pageUrl,
      title: ogTitle,
      description: ch.summary,
      ...(ch.updatedAt ? { modifiedTime: ch.updatedAt } : {}),
      images: [
        {
          url: imgUrl,
          secureUrl: imgUrl,
          width: 1200,
          height: 630,
          alt: ch.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ch.summary,
      images: [imgUrl],
    },
  };
}

async function ChapterContent({
  moduleSlug,
  chapterSlug,
}: {
  moduleSlug: string;
  chapterSlug: string;
}) {
  const [modules, chapters, allVisuals] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
    getCachedLearningVisuals(),
  ]);

  const mod = modules.find((m) => m.slug === moduleSlug);
  if (!mod) notFound();

  const modChapters = chapters
    .filter((c) => c.moduleId === mod.id)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber);
  const chIndex = modChapters.findIndex((c) => c.slug === chapterSlug);
  if (chIndex === -1) notFound();

  const chapter = modChapters[chIndex];
  const prevChapter = chIndex > 0 ? modChapters[chIndex - 1] : null;
  const nextChapter =
    chIndex < modChapters.length - 1 ? modChapters[chIndex + 1] : null;

  // Collect only DB visuals referenced by any chapter in this module
  const usedVisualIds = new Set<string>();
  const visualTokenRe = /\[\[visual:([a-z0-9-]+)\]\]/gi;
  for (const mc of modChapters) {
    for (const m of mc.contentHtml.matchAll(visualTokenRe)) {
      usedVisualIds.add(m[1].toLowerCase());
    }
    if (mc.bnContent?.contentHtml) {
      for (const m of mc.bnContent.contentHtml.matchAll(visualTokenRe)) {
        usedVisualIds.add(m[1].toLowerCase());
      }
    }
  }
  const visuals: Record<string, LearningVisual> = {};
  for (const v of allVisuals) {
    if (usedVisualIds.has(v.id.toLowerCase())) {
      visuals[v.id.toLowerCase()] = v;
    }
  }

  const safeHtml = sanitizeRichHtml(chapter.contentHtml);
  const { htmlWithIds, headings } = extractChapterHeadings(safeHtml);
  const updatedLabel = chapter.updatedAt
    ? formatShortDate(chapter.updatedAt)
    : "December 2026";
  const shareUrl = `${getSiteUrl()}/learn/${mod.slug}/${chapter.slug}`;

  return (
    <LearnChapterView
      mod={{
        id: mod.id,
        moduleNumber: mod.moduleNumber,
        slug: mod.slug,
        title: mod.title,
        level: mod.level,
        accentColor: mod.accentColor,
      }}
      chapter={{
        id: chapter.id,
        slug: chapter.slug,
        chapterNumber: chapter.chapterNumber,
        title: chapter.title,
        summary: chapter.summary,
        readTimeMinutes: chapter.readTimeMinutes,
        keyTakeaways: chapter.keyTakeaways,
        quiz: chapter.quiz,
        bnContent: chapter.bnContent ?? null,
      }}
      visuals={visuals}
      englishHtmlWithIds={htmlWithIds}
      englishHeadings={headings}
      updatedLabel={updatedLabel}
      shareUrl={shareUrl}
      prevChapter={
        prevChapter
          ? {
              slug: prevChapter.slug,
              chapterNumber: prevChapter.chapterNumber,
              title: prevChapter.title,
              bnTitle: prevChapter.bnContent?.title,
            }
          : null
      }
      nextChapter={
        nextChapter
          ? {
              slug: nextChapter.slug,
              chapterNumber: nextChapter.chapterNumber,
              title: nextChapter.title,
              bnTitle: nextChapter.bnContent?.title,
            }
          : null
      }
      allModules={[...modules]
        .sort((a, b) => a.moduleNumber - b.moduleNumber)
        .map((m) => ({
          id: m.id,
          moduleNumber: m.moduleNumber,
          slug: m.slug,
          title: m.title,
        }))}
      allChapters={[...chapters]
        .sort(
          (a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber
        )
        .map((c) => ({
          id: c.id,
          moduleId: c.moduleId,
          chapterNumber: c.chapterNumber,
          slug: c.slug,
          title: c.title,
          bnTitle: c.bnContent?.title,
        }))}
    />
  );
}

export default function LearnChapterPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="w-full space-y-4 py-2">
          <div className="h-4 w-40 animate-pulse bg-gray-100" />
          <div className="h-10 w-3/4 animate-pulse bg-gray-100" />
          <div className="h-4 w-full animate-pulse bg-gray-50" />
          <div className="h-64 w-full animate-pulse bg-gray-50" />
        </div>
      }
    >
      <ChapterResolver params={params} />
    </Suspense>
  );
}

async function ChapterResolver({ params }: Props) {
  const { moduleSlug, chapterSlug } = await params;
  return <ChapterContent moduleSlug={moduleSlug} chapterSlug={chapterSlug} />;
}
