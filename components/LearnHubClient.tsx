"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { ArrowRight, Check, Plus, Search, Star, X } from "lucide-react";
import { SubjectBookCover } from "@/components/SubjectBookCover";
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

const PREFS_STORAGE_KEY = "ir_learn_subject_prefs_v1";

interface SubjectPref {
  enrolled: boolean;
  favorite: boolean;
}
type PrefsMap = Record<string, SubjectPref>;

function readLocalPrefs(): PrefsMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as PrefsMap)
      : {};
  } catch {
    return {};
  }
}

function writeLocalPrefs(next: PrefsMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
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
  const { status } = useSession();
  const [query, setQuery] = useState(initialQuery);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [prefs, setPrefs] = useState<PrefsMap>({});
  const [modalMod, setModalMod] = useState<LearningModule | null>(null);
  const [modalFavorite, setModalFavorite] = useState(false);
  const [savingPref, setSavingPref] = useState(false);

  useEffect(() => {
    setPrefs(readLocalPrefs());
  }, []);

  useEffect(() => {
    if (status !== "authenticated") return;
    void (async () => {
      try {
        const res = await fetch("/api/learn/preferences");
        if (!res.ok) return;
        const data = (await res.json()) as {
          preferences?: { moduleId: string; enrolled: boolean; favorite: boolean }[];
        };
        if (!Array.isArray(data.preferences)) return;
        const next: PrefsMap = { ...readLocalPrefs() };
        for (const row of data.preferences) {
          next[row.moduleId] = {
            enrolled: Boolean(row.enrolled),
            favorite: Boolean(row.favorite),
          };
        }
        setPrefs(next);
        writeLocalPrefs(next);
      } catch {
        // Silent background sync
      }
    })();
  }, [status]);

  useEffect(() => {
    if (!modalMod) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalMod(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalMod]);

  async function saveEnrollment(mod: LearningModule, enrolled: boolean, favorite: boolean) {
    setSavingPref(true);
    const nextMap: PrefsMap = { ...prefs, [mod.id]: { enrolled, favorite } };
    setPrefs(nextMap);
    writeLocalPrefs(nextMap);

    if (status === "authenticated") {
      try {
        await fetch("/api/learn/preferences", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ moduleId: mod.id, enrolled, favorite }),
        });
      } catch {
        // Already saved locally
      }
    }
    setSavingPref(false);
    setModalMod(null);
  }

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

  return (
    <div className="space-y-8">
      {/* Clean summary & search bar — no dashboard strip on public homepage */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e7eb] pb-3.5">
        <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#475569] tabular-nums">
          <span className="font-semibold text-[#1e3a8a]">
            {filtered.length} {filtered.length === 1 ? "Subject" : "Subjects"}
          </span>
          <span className="text-[#cbd5e1]">|</span>
          <span>{publishedTotal} chapters published</span>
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
          const displayCount = Math.max(mod.plannedChapterCount, modChapters.length);
          const staggerDelay = Math.min((idx % 6) * 55, 275);
          const pref = prefs[mod.id] ?? { enrolled: false, favorite: false };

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
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1f5f9] pt-3 text-[12.5px] font-semibold">
                  <div className="flex flex-wrap items-center gap-3.5">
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

                  {modChapters.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setModalFavorite(pref.favorite);
                        setModalMod(mod);
                      }}
                      className={`inline-flex h-7 items-center gap-1 rounded-[3px] border px-2.5 text-[11.5px] font-semibold transition ${
                        pref.enrolled
                          ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]"
                          : "border-[#cbd5e1] bg-white text-[#1e3a8a] hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
                      }`}
                    >
                      {pref.enrolled ? (
                        <>
                          <Check className="h-3 w-3" /> Enrolled
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" /> Enroll
                        </>
                      )}
                    </button>
                  )}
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

      {/* Quick Enroll Popup Modal */}
      {modalMod && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enroll-title"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setModalMod(null)}
          />
          <div className="relative z-10 w-full max-w-[420px] border border-[#cbd5e1] border-t-[3px] border-t-[#1e3a8a] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#b91c1c]">
                  Quick Enroll
                </div>
                <h3
                  id="quick-enroll-title"
                  className="mt-0.5 text-[18px] font-bold text-[#111827]"
                >
                  {modalMod.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalMod(null)}
                aria-label="Close modal"
                className="rounded p-1 text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-[13px] leading-relaxed text-[#475569]">
              {modalMod.description}
            </p>

            <div className="mt-3 flex items-center gap-3 border-y border-[#e2e8f0] py-2.5 text-[12px] font-medium text-[#334155]">
              <span>
                {(chaptersByModule.get(modalMod.id) ?? []).length} published chapters
              </span>
              <span className="text-[#cbd5e1]">|</span>
              <span>Tracked inside Dashboard</span>
            </div>

            <label className="mt-3 flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#111827]">
              <input
                type="checkbox"
                checked={modalFavorite}
                onChange={(e) => setModalFavorite(e.target.checked)}
                className="h-4 w-4 accent-[#b91c1c]"
              />
              <Star
                className={`h-3.5 w-3.5 ${
                  modalFavorite ? "fill-[#b91c1c] text-[#b91c1c]" : "text-[#94a3b8]"
                }`}
              />
              <span>Add to Favorite subjects</span>
            </label>

            {status !== "authenticated" && (
              <p className="mt-3 rounded border border-[#bfdbfe] bg-[#eff6ff] px-3 py-2 text-[12px] text-[#1e3a8a]">
                Saved in this browser.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setModalMod(null);
                    window.dispatchEvent(new Event("ir-open-signin"));
                  }}
                  className="font-bold underline"
                >
                  Sign in
                </button>{" "}
                to sync across devices.
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              {(prefs[modalMod.id]?.enrolled ?? false) ? (
                <button
                  type="button"
                  disabled={savingPref}
                  onClick={() => void saveEnrollment(modalMod, false, false)}
                  className="h-8 rounded-[3px] border border-[#fecaca] bg-white px-3 text-[12px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2] disabled:opacity-60"
                >
                  Unenroll
                </button>
              ) : (
                <Link
                  href="/progress"
                  onClick={() => setModalMod(null)}
                  className="text-[12px] font-semibold text-[#1e3a8a] hover:underline"
                >
                  Open Dashboard &rarr;
                </Link>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalMod(null)}
                  className="h-8 rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[12px] font-semibold text-[#475569]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingPref}
                  onClick={() => void saveEnrollment(modalMod, true, modalFavorite)}
                  className="h-8 rounded-[3px] bg-[#1e3a8a] px-4 text-[12px] font-semibold text-white hover:bg-[#172e6e] disabled:opacity-60"
                >
                  {savingPref
                    ? "Saving..."
                    : prefs[modalMod.id]?.enrolled
                    ? "Update"
                    : "Confirm Enroll"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
