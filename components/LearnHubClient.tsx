"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { SubjectBookCover } from "@/components/SubjectBookCover";
import { useLearnQuizStats } from "@/lib/learn-tracking";
import type { LearningChapter, LearningModule } from "@/lib/types";

const PROGRESS_KEY = "ir_learn_completed_v1";
const EMPTY_ARR: string[] = [];
let lastRawSnapshot: string | null = null;
let lastParsedSnapshot: string[] = EMPTY_ARR;

function getCompletedSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_ARR;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw === lastRawSnapshot) return lastParsedSnapshot;
    lastRawSnapshot = raw;
    const parsed = raw ? JSON.parse(raw) : [];
    lastParsedSnapshot = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : EMPTY_ARR;
    return lastParsedSnapshot;
  } catch {
    return EMPTY_ARR;
  }
}

function subscribeLearnCompleted(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener("ir-learn-progress", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("ir-learn-progress", handler);
    window.removeEventListener("storage", handler);
  };
}

export function readLearnCompleted(): string[] {
  return getCompletedSnapshot();
}

export function useLearnCompleted(): string[] {
  return useSyncExternalStore(
    subscribeLearnCompleted,
    getCompletedSnapshot,
    () => EMPTY_ARR
  );
}

export type LearnHubChapterSummary = Pick<
  LearningChapter,
  "id" | "moduleId" | "slug" | "chapterNumber" | "title" | "summary"
>;

export function LearnHubClient({
  modules,
  chapters,
  initialQuery = "",
}: {
  modules: LearningModule[];
  chapters: LearnHubChapterSummary[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const completed = useLearnCompleted();
  const quizStats = useLearnQuizStats();

  const chaptersByModule = useMemo(() => {
    const map = new Map<string, LearnHubChapterSummary[]>();
    for (const c of chapters) {
      const arr = map.get(c.moduleId) ?? [];
      arr.push(c);
      map.set(c.moduleId, arr);
    }
    return map;
  }, [chapters]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules.filter((m) => {
      if (!q) return true;
      const modMatch =
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q);
      if (modMatch) return true;
      const modChapters = chaptersByModule.get(m.id) ?? [];
      return modChapters.some(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q)
      );
    });
  }, [modules, chaptersByModule, query]);

  // Lightweight scroll-reveal animation with gentle stagger
  useEffect(() => {
    const root = gridRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".en-reveal"));
    if (cards.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      cards.forEach((c) => c.classList.add("en-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("en-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    for (const card of cards) {
      observer.observe(card);
    }
    return () => observer.disconnect();
  }, [filtered]);

  const publishedTotal = chapters.length;
  const completedCount = chapters.filter((c) => completed.includes(c.id)).length;
  const completionPct =
    publishedTotal > 0 ? Math.round((completedCount / publishedTotal) * 100) : 0;
  const practicedEntries = chapters
    .map((c) => quizStats[c.id])
    .filter((s): s is NonNullable<typeof s> => Boolean(s && s.answered > 0));
  const totalAnswered = practicedEntries.reduce((acc, s) => acc + s.answered, 0);
  const totalCorrect = practicedEntries.reduce((acc, s) => acc + s.correct, 0);
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  return (
    <div className="space-y-8">
      {(completedCount > 0 || totalAnswered > 0) && (
        <div className="rounded-[3px] border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-[#f8fafc] px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-[13px] tabular-nums">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                  Chapters Completed
                </div>
                <div className="mt-0.5 text-[18px] font-bold text-[#1e3a8a]">
                  {completedCount}{" "}
                  <span className="text-[13px] font-medium text-[#64748b]">
                    / {publishedTotal} ({completionPct}%)
                  </span>
                </div>
              </div>
              <div className="h-8 w-px bg-[#e2e8f0]" />
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                  Quiz Accuracy
                </div>
                <div className="mt-0.5 text-[18px] font-bold text-[#047857]">
                  {totalAnswered > 0 ? `${overallAccuracy}%` : "—"}
                  {totalAnswered > 0 && (
                    <span className="ml-1.5 text-[12.5px] font-medium text-[#64748b]">
                      ({totalCorrect}/{totalAnswered})
                    </span>
                  )}
                </div>
              </div>
              <div className="h-8 w-px bg-[#e2e8f0]" />
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                  Chapters Practiced
                </div>
                <div className="mt-0.5 text-[18px] font-bold text-[#b91c1c]">
                  {practicedEntries.length}
                </div>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#e2e8f0] sm:w-44">
              <div
                className="h-full bg-[#1e3a8a] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Clean summary & search bar — no Beginner/Intermediate/Advanced tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e7eb] pb-3.5">
        <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#475569] tabular-nums">
          <span className="font-semibold text-[#1e3a8a]">
            {filtered.length} {filtered.length === 1 ? "Subject" : "Subjects"}
          </span>
          <span className="text-[#cbd5e1]">|</span>
          <span>{publishedTotal} chapters published</span>
          {completedCount > 0 && (
            <>
              <span className="text-[#cbd5e1]">|</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#047857]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {completedCount}/{publishedTotal} completed
              </span>
            </>
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94a3b8]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects & notes..."
            className="w-full rounded-[3px] border border-[#cbd5e1] bg-white py-2 pl-8.5 pr-3 text-[13px] text-[#111827] placeholder:text-[#94a3b8] transition focus:border-[#1e3a8a] focus:outline-none"
          />
        </div>
      </div>

      {/* Tactile Hardcover Bookshelf Grid */}
      <div
        ref={gridRef}
        className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3"
      >
        {filtered.map((mod, idx) => {
          const modChapters = chaptersByModule.get(mod.id) ?? [];
          const firstCh = modChapters[0];
          const doneCount = modChapters.filter((c) => completed.includes(c.id)).length;
          const displayCount = Math.max(mod.plannedChapterCount, modChapters.length);
          const staggerDelay = Math.min((idx % 6) * 55, 275);

          return (
            <article
              key={mod.id}
              className="en-shelf-card en-reveal group flex flex-col gap-5 p-5 sm:flex-row sm:items-stretch"
              style={{ transitionDelay: `${staggerDelay}ms` }}
            >
              <Link
                href={`/learn/${mod.slug}`}
                className="mx-auto block shrink-0 sm:mx-0"
                aria-label={`Open ${mod.title}`}
              >
                <SubjectBookCover
                  slug={mod.slug}
                  moduleNumber={mod.moduleNumber}
                  title={mod.title}
                  accentColor={mod.accentColor}
                  chapterCount={displayCount}
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.07em] text-[#64748b] tabular-nums">
                    <span
                      className="inline-block h-[3px] w-5"
                      style={{ backgroundColor: mod.accentColor }}
                    />
                    <span>
                      {displayCount} chapters
                      {modChapters.length > 0 && modChapters.length < displayCount
                        ? ` · ${modChapters.length} live`
                        : ""}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-[21px] font-semibold leading-snug text-[#111827]">
                    <Link
                      href={`/learn/${mod.slug}`}
                      className="transition group-hover:text-[#1e3a8a]"
                    >
                      {mod.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569] line-clamp-3">
                    {mod.description}
                  </p>

                  {doneCount > 0 && (
                    <div className="mt-2.5 text-[12px] font-semibold text-[#047857] tabular-nums">
                      {doneCount} of {modChapters.length} chapters read
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#f1f5f9] pt-3 text-[13px] font-semibold">
                  {firstCh ? (
                    <Link
                      href={`/learn/${mod.slug}/${firstCh.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#b91c1c] hover:underline"
                    >
                      <span>Start reading</span>
                      <ArrowRight className="en-cta-arrow h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <span className="text-[12.5px] font-medium text-[#94a3b8]">
                      Coming soon
                    </span>
                  )}
                  <Link
                    href={`/learn/${mod.slug}`}
                    className="text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
                  >
                    View chapters
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border-y border-[#e5e7eb] py-12 text-center text-[14px] text-[#6b7280]">
          No subjects match your search filter.
        </div>
      )}
    </div>
  );
}
