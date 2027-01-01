"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, Clock, ListOrdered } from "lucide-react";
import {
  LearnChapterBody,
  extractChapterHeadings,
} from "@/components/LearnChapterBody";
import {
  LearnBookReaderTrigger,
  type BookCatalogChapter,
  type BookCatalogModule,
} from "@/components/LearnBookReader";
import { LearnCompleteButton } from "@/components/LearnCompleteButton";
import { markLearnChapterComplete } from "@/lib/learn-tracking";
import { LearnFontButton } from "@/components/LearnFontButton";
import {
  LearnHighlightsButton,
  LearnHighlightsProvider,
  LearnHighlightsSurface,
} from "@/components/LearnHighlightsLayer";
import { LearnLangToggle, useLearnLanguage } from "@/components/LearnLanguage";
import { LearnQuiz } from "@/components/LearnQuiz";
import { LearnShareButtons } from "@/components/LearnShareButtons";
import { LearnTocNav, type LearnTocItem } from "@/components/LearnTocNav";
import { getBengaliChapter, hasBengaliSupport } from "@/lib/learn-bn";
import type {
  LearnQuizItem,
  LearningChapterBnContent,
  LearningVisual,
} from "@/lib/types";

interface NavChapterRef {
  slug: string;
  chapterNumber: number;
  title: string;
  bnTitle?: string;
}

export interface LearnChapterViewProps {
  mod: {
    id: string;
    moduleNumber: number;
    slug: string;
    title: string;
    level: string;
    accentColor: string;
  };
  chapter: {
    id: string;
    slug: string;
    chapterNumber: number;
    title: string;
    summary: string;
    readTimeMinutes: number;
    keyTakeaways: string[];
    quiz: LearnQuizItem[];
    bnContent?: LearningChapterBnContent | null;
  };
  visuals?: Record<string, LearningVisual>;
  englishHtmlWithIds: string;
  englishHeadings: Array<{ id: string; text: string }>;
  updatedLabel: string;
  shareUrl: string;
  prevChapter: NavChapterRef | null;
  nextChapter: NavChapterRef | null;
  allModules: BookCatalogModule[];
  allChapters: BookCatalogChapter[];
  /** Optional in-dashboard navigation callbacks (keeps reader inside /progress) */
  onSelectChapter?: (chapterSlug: string) => void;
  onBack?: () => void;
}

export function LearnChapterView({
  mod,
  chapter,
  visuals,
  englishHtmlWithIds,
  englishHeadings,
  updatedLabel,
  shareUrl,
  prevChapter,
  nextChapter,
  allModules,
  allChapters,
  onSelectChapter,
  onBack,
}: LearnChapterViewProps) {
  const { lang } = useLearnLanguage();
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const hasDbBn = Boolean(chapter.bnContent);
  const supportsBn = hasDbBn || hasBengaliSupport(mod.slug);
  const bnOverlay =
    lang === "bn" && supportsBn
      ? chapter.bnContent ?? getBengaliChapter(mod.slug, chapter.slug)
      : undefined;
  const usingBn = Boolean(bnOverlay);

  const { activeHtml, activeHeadings } = useMemo(() => {
    if (!bnOverlay) {
      return {
        activeHtml: englishHtmlWithIds,
        activeHeadings: englishHeadings,
      };
    }
    const extracted = extractChapterHeadings(bnOverlay.contentHtml);
    return {
      activeHtml: extracted.htmlWithIds,
      activeHeadings: extracted.headings,
    };
  }, [bnOverlay, englishHtmlWithIds, englishHeadings]);

  const activeTitle = bnOverlay?.title ?? chapter.title;
  const activeSummary = bnOverlay?.summary ?? chapter.summary;
  const activeTakeaways = bnOverlay?.keyTakeaways ?? chapter.keyTakeaways;
  const activeQuiz = bnOverlay?.quiz ?? chapter.quiz;

  const prevTitle = prevChapter
    ? (lang === "bn" && supportsBn
        ? prevChapter.bnTitle ??
          getBengaliChapter(mod.slug, prevChapter.slug)?.title
        : undefined) ?? prevChapter.title
    : "";
  const nextTitle = nextChapter
    ? (lang === "bn" && supportsBn
        ? nextChapter.bnTitle ??
          getBengaliChapter(mod.slug, nextChapter.slug)?.title
        : undefined) ?? nextChapter.title
    : "";

  const tocItems: LearnTocItem[] = [
    ...activeHeadings.map((h) => ({
      id: h.id,
      label: h.text,
      group: "section" as const,
    })),
    ...(activeTakeaways.length > 0
      ? [
          {
            id: "key-takeaways",
            label: "Key Takeaways",
            group: "footer" as const,
          },
        ]
      : []),
    ...(activeQuiz.length > 0
      ? [
          {
            id: "quick-quiz",
            label: `Quick Check Quiz (${activeQuiz.length})`,
            group: "footer" as const,
          },
        ]
      : []),
  ];

  return (
    <LearnHighlightsProvider chapterId={chapter.id} lang={usingBn ? "bn" : "en"}>
    <div className="flex flex-col gap-6 lg:flex-row">
      <article className="min-w-0 flex-1">
        <div className="px-3 sm:px-0">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1 text-[11.5px] font-medium text-[#64748b] sm:gap-1.5 sm:text-[12px]"
          >
            <Link href="/" className="hover:text-[#b91c1c]">
              Subjects
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
            <Link
              href={`/learn/${mod.slug}`}
              className="max-w-[190px] truncate hover:text-[#b91c1c] sm:max-w-none"
            >
              Module {mod.moduleNumber}: {mod.title}
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
            <span className="font-semibold text-[#111827]">
              Ch. {chapter.chapterNumber}
            </span>
          </nav>

          <div className="mt-3 flex items-center gap-2.5 sm:mt-4">
            <span
              className="inline-block h-1 w-8 sm:w-10"
              style={{ backgroundColor: mod.accentColor }}
            />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748b] sm:text-[11px]">
              Chapter {chapter.chapterNumber} · {mod.level}
            </span>
          </div>

          <h1
            className={
              usingBn
                ? "mt-2 text-[23px] font-bold leading-snug text-[#111827] sm:text-[36px] sm:leading-tight"
                : "mt-2 font-serif text-[25px] font-semibold leading-snug text-[#111827] sm:text-[38px] sm:leading-tight"
            }
            style={
              usingBn
                ? { fontFamily: "var(--font-bengali), sans-serif" }
                : undefined
            }
          >
            {activeTitle}
          </h1>
          <p
            className="mt-2 text-[14px] leading-relaxed text-[#475569] sm:mt-2.5 sm:text-[16px]"
            style={
              usingBn
                ? { fontFamily: "var(--font-bengali), sans-serif" }
                : undefined
            }
          >
            {activeSummary}
          </p>

          <div className="mt-3.5 flex flex-col gap-2.5 border-y border-[#e5e7eb] py-2.5 text-[12px] text-[#6b7280] sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:text-[12.5px]">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {chapter.readTimeMinutes} min read
              </span>
              <span>Updated {updatedLabel}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {supportsBn && <LearnLangToggle />}
              <LearnFontButton />
              <LearnHighlightsButton />
              <LearnBookReaderTrigger
                moduleId={mod.id}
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
                contentHtml={englishHtmlWithIds}
                keyTakeaways={chapter.keyTakeaways}
                quiz={chapter.quiz}
                bnContent={chapter.bnContent ?? null}
                visuals={visuals}
                prevChapter={prevChapter}
                nextChapter={nextChapter}
                allModules={allModules}
                allChapters={allChapters}
              />
              <LearnCompleteButton chapterId={chapter.id} />
            </div>
          </div>

          {tocItems.length >= 2 && (
            <div className="mt-3 xl:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                aria-expanded={mobileTocOpen}
                className="flex w-full items-center justify-between gap-2 rounded-[4px] border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[12px] font-semibold text-[#1e3a8a]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <ListOrdered className="h-3.5 w-3.5 text-[#b91c1c]" />
                  <span>On this page ({tocItems.length})</span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#64748b] transition-transform ${
                    mobileTocOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileTocOpen && (
                <nav
                  aria-label="Jump to section"
                  className="mt-1 divide-y divide-[#f1f5f9] rounded-[4px] border border-[#e2e8f0] bg-white px-3 py-1"
                >
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className="block py-2 text-[12.5px] font-medium text-[#334155] hover:text-[#b91c1c]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          )}

          {lang === "bn" && supportsBn && !usingBn && (
            <div className="mt-3 rounded-[3px] border border-[#fde68a] bg-[#fffbeb] px-3.5 py-2 text-[13px] font-medium text-[#92400e]">
              বাংলা সংস্করণ শীঘ্রই আসছে — এখন ইংরেজি সংস্করণ দেখানো হচ্ছে।
            </div>
          )}
        </div>

        <LearnHighlightsSurface className="ir-nb-article mt-4 sm:mt-6">
          <LearnChapterBody html={activeHtml} visuals={visuals} lang={lang} />

          {activeTakeaways.length > 0 && (
            <section
              id="key-takeaways"
              className="mt-8 scroll-mt-24 border-t-2 border-[#1e3a8a] border-b border-b-[#cbd5e1] bg-[#fef9c3]/60 px-5 py-4"
            >
              <h2 className="hand-sec" style={{ marginTop: 0, marginBottom: "0.65rem" }}>Key Takeaways</h2>
              <ol className="mt-2.5 divide-y divide-[#e2e8f0]">
                {activeTakeaways.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-3 py-2 first:pt-1 last:pb-0 text-[16px] leading-snug text-[#111827]"
                  >
                    <span className="min-w-[22px] shrink-0 font-bold tabular-nums text-[#b91c1c]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <LearnQuiz
            key={`${usingBn ? "bn" : "en"}-${chapter.slug}`}
            chapterId={chapter.id}
            items={activeQuiz}
          />
          <AutoCompleteSentinel chapterId={chapter.id} />
        </LearnHighlightsSurface>

        <div className="mt-8 border-t border-[#e5e7eb] px-3 pt-6 sm:mt-10 sm:px-0">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {prevChapter ? (
              onSelectChapter ? (
                <button
                  type="button"
                  onClick={() => onSelectChapter(prevChapter.slug)}
                  className="group flex h-full w-full flex-col justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {usingBn ? "আগের অধ্যায়" : "Previous Chapter"}
                  </span>
                  <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                    {prevChapter.chapterNumber}. {prevTitle}
                  </span>
                </button>
              ) : (
                <Link
                  href={`/learn/${mod.slug}/${prevChapter.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {usingBn ? "আগের অধ্যায়" : "Previous Chapter"}
                  </span>
                  <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                    {prevChapter.chapterNumber}. {prevTitle}
                  </span>
                </Link>
              )
            ) : onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="group flex h-full w-full flex-col justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Dashboard
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  Back to Dashboard
                </span>
              </button>
            ) : (
              <Link
                href={`/learn/${mod.slug}`}
                className="group flex h-full flex-col justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3.5 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Subject Overview
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  Back to Module {mod.moduleNumber}
                </span>
              </Link>
            )}

            {nextChapter ? (
              onSelectChapter ? (
                <button
                  type="button"
                  onClick={() => onSelectChapter(nextChapter.slug)}
                  className="group flex h-full w-full flex-col items-start justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2] sm:items-end sm:py-3.5 sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                    {usingBn ? "পরের অধ্যায়" : "Next Chapter"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                    {nextChapter.chapterNumber}. {nextTitle}
                  </span>
                </button>
              ) : (
                <Link
                  href={`/learn/${mod.slug}/${nextChapter.slug}`}
                  className="group flex h-full flex-col items-start justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2] sm:items-end sm:py-3.5 sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                    {usingBn ? "পরের অধ্যায়" : "Next Chapter"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                    {nextChapter.chapterNumber}. {nextTitle}
                  </span>
                </Link>
              )
            ) : onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="group flex h-full w-full flex-col items-start justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2] sm:items-end sm:py-3.5 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  Completed Subject
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  Back to Dashboard
                </span>
              </button>
            ) : (
              <Link
                href="/"
                className="group flex h-full flex-col items-start justify-between rounded-[3px] border border-[#e5e7eb] bg-white px-4 py-3 text-left transition hover:border-[#b91c1c] hover:bg-[#fef2f2] sm:items-end sm:py-3.5 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b] group-hover:text-[#b91c1c]">
                  Completed Subject
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111827] group-hover:text-[#b91c1c]">
                  Explore All Subjects
                </span>
              </Link>
            )}
          </div>
        </div>
      </article>

      <aside className="hidden xl:block xl:w-[228px] xl:shrink-0">
        <div className="sticky top-[116px] space-y-5 pl-2">
          <LearnShareButtons
            url={shareUrl}
            title={`${activeTitle} - ${mod.title}`}
          />
          <LearnTocNav items={tocItems} />
        </div>
      </aside>
    </div>
    </LearnHighlightsProvider>
  );
}

function AutoCompleteSentinel({ chapterId }: { chapterId: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    doneRef.current = false;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (doneRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            doneRef.current = true;
            markLearnChapterComplete(chapterId);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [chapterId]);

  return <div ref={ref} className="h-1 w-full" aria-hidden="true" />;
}
