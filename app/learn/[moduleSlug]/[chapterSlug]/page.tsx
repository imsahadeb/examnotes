import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Clock } from "lucide-react";
import {
  LearnChapterBody,
  extractChapterHeadings,
} from "@/components/LearnChapterBody";
import { LearnBookReaderTrigger } from "@/components/LearnBookReader";
import { LearnCompleteButton } from "@/components/LearnCompleteButton";
import { LearnQuiz } from "@/components/LearnQuiz";
import { LearnShareButtons } from "@/components/LearnShareButtons";
import { LearnTocNav, type LearnTocItem } from "@/components/LearnTocNav";
import { LearnChapterCoverGraphic } from "@/components/LearnVisuals";
import { sanitizeRichHtml } from "@/lib/html-sanitize";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";
import { getSiteUrl } from "@/lib/site-url";
import { formatShortDate } from "@/lib/utils";

const CHAPTER_OG_IMAGES: Record<string, { path: string; width: number; height: number }> = {
  "why-you-should-invest": {
    path: "/learn/ch1-saving-vs-inflation.jpg",
    width: 1344,
    height: 756,
  },
  "stock-market-intermediaries-explained": {
    path: "/learn/ch3-market-intermediaries.jpg",
    width: 1344,
    height: 756,
  },
};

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
  const ogTitle = `${ch.title} - ${mod.title} | InvestingRadar`;
  const customImg = CHAPTER_OG_IMAGES[ch.slug];
  const imgUrl = customImg
    ? `${siteUrl}${customImg.path}`
    : `${siteUrl}/api/learn/og?v=2&module=${encodeURIComponent(mod.slug)}&chapter=${encodeURIComponent(ch.slug)}`;
  const imgWidth = customImg?.width ?? 1200;
  const imgHeight = customImg?.height ?? 630;
  const imgType = customImg ? "image/jpeg" : "image/png";

  return {
    title: pageTitle,
    description: ch.summary,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "article",
      siteName: "InvestingRadar",
      url: pageUrl,
      title: ogTitle,
      description: ch.summary,
      ...(ch.updatedAt ? { modifiedTime: ch.updatedAt } : {}),
      images: [
        {
          url: imgUrl,
          secureUrl: imgUrl,
          width: imgWidth,
          height: imgHeight,
          alt: ch.title,
          type: imgType,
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
  const [modules, chapters] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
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

  const safeHtml = sanitizeRichHtml(chapter.contentHtml);
  const { htmlWithIds, headings } = extractChapterHeadings(safeHtml);
  const updatedLabel = chapter.updatedAt
    ? formatShortDate(chapter.updatedAt)
    : "December 2026";
  const shareUrl = `${getSiteUrl()}/learn/${mod.slug}/${chapter.slug}`;
  const tocItems: LearnTocItem[] = [
    ...headings.map((h) => ({ id: h.id, label: h.text, group: "section" as const })),
    ...(chapter.keyTakeaways.length > 0
      ? [{ id: "key-takeaways", label: "Key Takeaways", group: "footer" as const }]
      : []),
    ...(chapter.quiz.length > 0
      ? [
          {
            id: "quick-quiz",
            label: `Quick Check Quiz (${chapter.quiz.length})`,
            group: "footer" as const,
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      {/* Center Graphical Chapter Reader */}
      <article className="min-w-0 flex-1 max-w-[780px]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#64748b]"
        >
          <Link href="/learn" className="hover:text-[#b91c1c]">
            Learn
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/learn/${mod.slug}`}
            className="hover:text-[#b91c1c]"
          >
            Module {mod.moduleNumber}: {mod.title}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#111827]">
            Ch. {chapter.chapterNumber}
          </span>
        </nav>

        {/* Accent Bar & Heading */}
        <div className="mt-4 flex items-center gap-2.5">
          <span
            className="inline-block h-1.5 w-10 rounded-full"
            style={{ backgroundColor: mod.accentColor }}
          />
          <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b]">
            Chapter {chapter.chapterNumber} · {mod.level}
          </span>
        </div>

        <h1 className="mt-2 font-serif text-[32px] font-semibold leading-tight text-[#111827] sm:text-[38px]">
          {chapter.title}
        </h1>
        <p className="mt-2.5 text-[16px] leading-relaxed text-[#475569]">
          {chapter.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-[#e5e7eb] py-2.5 text-[12.5px] text-[#6b7280]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {chapter.readTimeMinutes} min read
            </span>
            <span>Updated {updatedLabel}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LearnBookReaderTrigger
              moduleSlug={mod.slug}
              moduleNumber={mod.moduleNumber}
              moduleTitle={mod.title}
              moduleLevel={mod.level}
              chapterSlug={chapter.slug}
              chapterNumber={chapter.chapterNumber}
              chapterTitle={chapter.title}
              summary={chapter.summary}
              readTimeMinutes={chapter.readTimeMinutes}
              updatedLabel={updatedLabel}
              contentHtml={htmlWithIds}
              customCoverPath={CHAPTER_OG_IMAGES[chapter.slug]?.path}
              keyTakeaways={chapter.keyTakeaways}
              quiz={chapter.quiz}
              prevChapter={
                prevChapter
                  ? {
                      slug: prevChapter.slug,
                      chapterNumber: prevChapter.chapterNumber,
                      title: prevChapter.title,
                    }
                  : null
              }
              nextChapter={
                nextChapter
                  ? {
                      slug: nextChapter.slug,
                      chapterNumber: nextChapter.chapterNumber,
                      title: nextChapter.title,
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
                  (a, b) =>
                    a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber
                )
                .map((c) => ({
                  id: c.id,
                  moduleId: c.moduleId,
                  chapterNumber: c.chapterNumber,
                  slug: c.slug,
                  title: c.title,
                }))}
            />
            <LearnCompleteButton chapterId={chapter.id} />
          </div>
        </div>

        {/* Ensure every chapter has a cohesive visual graphic (unless custom ink art exists) */}
        {!CHAPTER_OG_IMAGES[chapter.slug] && (
          <LearnChapterCoverGraphic
            moduleSlug={mod.slug}
            chapterSlug={chapter.slug}
            title={chapter.title}
          />
        )}

        {/* Graphical HTML + Embedded SVG Diagrams & Interactive Calculator */}
        <div className="mt-6">
          <LearnChapterBody html={htmlWithIds} />
        </div>

        {/* Key Takeaways — Broadsheet warm-paper numbered summary */}
        {chapter.keyTakeaways.length > 0 && (
          <section
            id="key-takeaways"
            className="mt-10 scroll-mt-24 border-t-2 border-[#b91c1c] border-b border-b-[#d6d3d1] bg-[#fafaf8] px-6 py-5 sm:px-7 sm:py-6"
          >
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
              Key Takeaways
            </h2>
            <ol className="mt-3 divide-y divide-[#e7e5e4]">
              {chapter.keyTakeaways.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-baseline gap-3.5 py-2.5 first:pt-1 last:pb-0 text-[14.5px] leading-relaxed text-[#1f2937]"
                >
                  <span className="min-w-[22px] shrink-0 font-serif text-[13.5px] font-bold tabular-nums text-[#b91c1c]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Interactive Knowledge Check Quiz */}
        <LearnQuiz items={chapter.quiz} />

        {/* Equal-Height Previous / Next Footer */}
        <div className="mt-10 border-t border-[#e5e7eb] pt-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {prevChapter ? (
              <Link
                href={`/learn/${mod.slug}/${prevChapter.slug}`}
                className="group flex h-full flex-col justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous Chapter
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  {prevChapter.chapterNumber}. {prevChapter.title}
                </span>
              </Link>
            ) : (
              <Link
                href={`/learn/${mod.slug}`}
                className="group flex h-full flex-col justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Module Overview
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  Back to Module {mod.moduleNumber}
                </span>
              </Link>
            )}

            {nextChapter ? (
              <Link
                href={`/learn/${mod.slug}/${nextChapter.slug}`}
                className="group flex h-full flex-col items-end justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-right transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  Next Chapter
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  {nextChapter.chapterNumber}. {nextChapter.title}
                </span>
              </Link>
            ) : (
              <Link
                href="/learn"
                className="group flex h-full flex-col items-end justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-right transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  Completed Module
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  Explore All Modules
                </span>
              </Link>
            )}
          </div>
        </div>
      </article>

      {/* Right Minimal Sticky TOC Rail */}
      <aside className="hidden xl:block xl:w-[228px] xl:shrink-0">
        <div className="sticky top-[116px] space-y-5 pl-2">
          <LearnShareButtons
            url={shareUrl}
            title={`${chapter.title} - ${mod.title}`}
          />

          <LearnTocNav items={tocItems} />

          <div className="border-t border-[#e5e7eb] pt-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#6b7280]">
              Tools
            </div>
            <div className="mt-2 space-y-1.5 text-[12.5px]">
              <Link
                href="/markets/stocks"
                className="block text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
              >
                Live NSE/BSE Stocks
              </Link>
              <Link
                href="/mutual-funds"
                className="block text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
              >
                Mutual Funds
              </Link>
              <Link
                href="/brokers"
                className="block text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
              >
                Compare Brokers
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function LearnChapterPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="max-w-[780px] space-y-4 py-2">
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
