"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import type { LearnLevel, LearningChapter, LearningModule } from "@/lib/types";
import { cn } from "@/lib/utils";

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

export function LearnHubClient({
  modules,
  chapters,
}: {
  modules: LearningModule[];
  chapters: LearningChapter[];
}) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"All" | LearnLevel>("All");
  const completed = useLearnCompleted();

  const chaptersByModule = useMemo(() => {
    const map = new Map<string, LearningChapter[]>();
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
      if (level !== "All" && m.level !== level) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    });
  }, [modules, level, query]);

  const publishedTotal = chapters.length;
  const completedCount = chapters.filter((c) => completed.includes(c.id)).length;

  return (
    <div className="space-y-10">
      {/* Minimal underline filter bar matching classic Varsity / broadsheet aesthetic */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e7eb]">
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap">
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={cn(
                "border-b-2 pb-3 text-[13px] font-semibold transition",
                level === lvl
                  ? "border-[#b91c1c] text-[#111827]"
                  : "border-transparent text-[#6b7280] hover:text-[#111827]"
              )}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 pb-2.5">
          {completedCount > 0 && (
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#047857] tabular-nums">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {completedCount}/{publishedTotal} completed
            </span>
          )}
          <div className="relative w-52 sm:w-60">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9ca3af]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modules"
              className="w-full rounded-[3px] border border-[#d1d5db] bg-white py-1.5 pl-8 pr-3 text-[13px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#1e3a8a] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Varsity-style 3-column numbered modules grid — clean whitespace, zero pills */}
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mod) => {
          const modChapters = chaptersByModule.get(mod.id) ?? [];
          const firstCh = modChapters[0];
          const doneCount = modChapters.filter((c) => completed.includes(c.id)).length;
          return (
            <article key={mod.id} className="flex flex-col">
              <div className="flex items-end gap-3">
                <span className="font-sans text-[38px] font-light leading-none tracking-tight text-[#111827] tabular-nums">
                  {mod.moduleNumber}
                </span>
                <div
                  className="mb-1.5 h-[4px] flex-1"
                  style={{ backgroundColor: mod.accentColor }}
                />
              </div>

              <h2 className="mt-3 font-sans text-[20px] font-semibold leading-snug text-[#111827]">
                <Link
                  href={`/learn/${mod.slug}`}
                  className="transition hover:text-[#1e3a8a]"
                >
                  {mod.title}
                </Link>
              </h2>

              <div className="mt-1 text-[12.5px] text-[#6b7280] tabular-nums">
                {mod.plannedChapterCount} chapters · {mod.level}
                {doneCount > 0 ? ` · ${doneCount} completed` : ""}
              </div>

              <p className="mt-3 flex-1 text-[14px] leading-[1.65] text-[#4b5563]">
                {mod.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-5 text-[13px] font-medium">
                <Link
                  href={`/learn/${mod.slug}`}
                  className="text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
                >
                  View module
                </Link>
                {firstCh && (
                  <Link
                    href={`/learn/${mod.slug}/${firstCh.slug}`}
                    className="inline-flex items-center gap-1 text-[#b91c1c] hover:underline"
                  >
                    <span>Start reading</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border-y border-[#e5e7eb] py-12 text-center text-[14px] text-[#6b7280]">
          No modules match your search filter.
        </div>
      )}
    </div>
  );
}
