"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { extractChapterHeadings } from "@/components/LearnChapterBody";
import { LearnChapterView } from "@/components/LearnChapterView";
import { LearnLanguageProvider } from "@/components/LearnLanguage";
import { useLearnCompleted } from "@/components/LearnHubClient";
import type {
  LearnQuizItem,
  LearningChapterBnContent,
  LearningVisual,
} from "@/lib/types";

interface ReaderModData {
  id: string;
  moduleNumber: number;
  slug: string;
  title: string;
  level: string;
  accentColor: string;
}

interface ReaderChapterData {
  id: string;
  moduleId: string;
  slug: string;
  chapterNumber: number;
  title: string;
  summary: string;
  contentHtml: string;
  keyTakeaways: string[];
  bnContent?: LearningChapterBnContent | null;
  quiz: LearnQuizItem[];
  readTimeMinutes: number;
  updatedAt?: string;
}

interface ReaderChapterOption {
  id: string;
  slug: string;
  chapterNumber: number;
  title: string;
}

export function DashboardChapterReader({
  moduleSlug,
  moduleTitle,
  chapterSlug,
  subjectChapters,
  onSelectChapter,
  onBack,
  scrollToQuiz = false,
}: {
  moduleSlug: string;
  moduleTitle: string;
  chapterSlug: string;
  subjectChapters: ReaderChapterOption[];
  onSelectChapter: (nextChapterSlug: string) => void;
  onBack: () => void;
  scrollToQuiz?: boolean;
}) {
  const [mod, setMod] = useState<ReaderModData | null>(null);
  const [chapter, setChapter] = useState<ReaderChapterData | null>(null);
  const [visuals, setVisuals] = useState<Record<string, LearningVisual>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const completedIds = useLearnCompleted();

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    void (async () => {
      try {
        const res = await fetch(
          `/api/learn/chapter?moduleSlug=${encodeURIComponent(
            moduleSlug
          )}&chapterSlug=${encodeURIComponent(chapterSlug)}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Failed");
        const data = (await res.json()) as {
          mod?: ReaderModData;
          chapter?: ReaderChapterData;
          visuals?: Record<string, LearningVisual>;
        };
        if (!data.chapter || !data.mod) throw new Error("Missing chapter");
        setMod(data.mod);
        setChapter(data.chapter);
        setVisuals(data.visuals ?? {});
        if (scrollToQuiz) {
          setTimeout(() => {
            document.getElementById("quick-check-quiz")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }, 180);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Could not load this chapter. Please try again.");
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [moduleSlug, chapterSlug, scrollToQuiz]);

  const extracted = useMemo(
    () =>
      chapter
        ? extractChapterHeadings(chapter.contentHtml)
        : { htmlWithIds: "", headings: [] },
    [chapter]
  );

  const currentIdx = subjectChapters.findIndex((c) => c.slug === chapterSlug);
  const prevChapter = currentIdx > 0 ? subjectChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < subjectChapters.length - 1
      ? subjectChapters[currentIdx + 1]
      : null;

  const doneCount = subjectChapters.filter((c) => completedIds.includes(c.id)).length;
  const donePct =
    subjectChapters.length > 0
      ? Math.round((doneCount / subjectChapters.length) * 100)
      : 0;

  const updatedLabel = chapter?.updatedAt
    ? new Date(chapter.updatedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/learn/${moduleSlug}/${chapterSlug}`
      : `https://notes.investingradar.in/learn/${moduleSlug}/${chapterSlug}`;

  return (
    <div className="flex w-full flex-col lg:flex-row">
      {/* Mobile / tablet-only compact bar (hidden on desktop to avoid duplicate back button) */}
      <div className="flex items-center gap-2 border-b border-[#cbd5e1] bg-white px-3 py-2 lg:hidden">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[3px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#1e3a8a]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Dashboard
        </button>
        <select
          value={chapterSlug}
          onChange={(e) => onSelectChapter(e.target.value)}
          className="h-8 min-w-0 flex-1 rounded-[3px] border border-[#cbd5e1] bg-[#f8fafc] px-2 text-[12px] font-medium text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
        >
          {subjectChapters.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.chapterNumber}. {c.title}
            </option>
          ))}
        </select>
      </div>

      {/* Single truly sticky left chapter sidebar */}
      <aside className="hidden lg:sticky lg:top-[60px] lg:flex lg:h-[calc(100vh-60px)] lg:w-[260px] lg:shrink-0 lg:flex-col lg:self-start lg:border-r lg:border-[#cbd5e1] lg:bg-white">
        <div className="shrink-0 border-b border-[#e2e8f0] px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1e3a8a] transition hover:text-[#b91c1c]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </button>

          <h2 className="mt-2.5 text-[13.5px] font-bold leading-snug text-[#111827]">
            {moduleTitle}
          </h2>
          <div className="mt-1.5 flex items-center justify-between text-[11px] font-medium text-[#64748b] tabular-nums">
            <span>
              {doneCount} / {subjectChapters.length} read
            </span>
            <span>{donePct}%</span>
          </div>
          <div className="mt-1 h-1 w-full bg-[#e2e8f0]">
            <div
              className="h-full bg-[#1e3a8a] transition-all"
              style={{ width: `${donePct}%` }}
            />
          </div>
        </div>

        <nav
          aria-label={`${moduleTitle} chapters`}
          className="flex-1 overflow-y-auto py-1.5"
        >
          {subjectChapters.map((ch) => {
            const isActive = ch.slug === chapterSlug;
            const isDone = completedIds.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.slug)}
                className={`flex w-full items-start gap-2.5 px-4 py-2 text-left text-[12.5px] leading-snug transition ${
                  isActive
                    ? "border-l-[3px] border-[#b91c1c] bg-[#fef2f2] pl-[13px] font-semibold text-[#b91c1c]"
                    : "border-l-[3px] border-transparent pl-[13px] text-[#334155] hover:bg-[#f8fafc] hover:text-[#111827]"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16a34a]" />
                ) : (
                  <span
                    className={`mt-0.5 inline-block w-4 shrink-0 text-right font-mono text-[11px] tabular-nums ${
                      isActive ? "font-bold text-[#b91c1c]" : "text-[#94a3b8]"
                    }`}
                  >
                    {ch.chapterNumber}
                  </span>
                )}
                <span className="min-w-0 flex-1">{ch.title}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main reader area */}
      <div className="min-w-0 flex-1 bg-white">
        {loading && (
          <div className="p-14 text-center">
            <Loader2 className="mx-auto h-5 w-5 animate-spin text-[#1e3a8a]" />
            <div className="mt-2 text-[12.5px] text-[#64748b]">
              Loading chapter...
            </div>
          </div>
        )}

        {error && (
          <div className="m-6 border border-[#fecaca] bg-[#fef2f2] p-4 text-[13px] text-[#b91c1c]">
            {error}
          </div>
        )}

        {!loading && !error && mod && chapter && (
          <div className="px-0 py-3 sm:px-6 sm:py-6 lg:px-10">
            <LearnLanguageProvider>
              <LearnChapterView
                mod={mod}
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
                englishHtmlWithIds={extracted.htmlWithIds}
                englishHeadings={extracted.headings}
                updatedLabel={updatedLabel}
                shareUrl={shareUrl}
                prevChapter={prevChapter}
                nextChapter={nextChapter}
                onSelectChapter={onSelectChapter}
                onBack={onBack}
                allModules={[
                  {
                    id: mod.id,
                    slug: mod.slug,
                    moduleNumber: mod.moduleNumber,
                    title: mod.title,
                  },
                ]}
                allChapters={subjectChapters.map((c) => ({
                  id: c.id,
                  moduleId: mod.id,
                  slug: c.slug,
                  chapterNumber: c.chapterNumber,
                  title: c.title,
                }))}
              />
            </LearnLanguageProvider>
          </div>
        )}
      </div>
    </div>
  );
}
