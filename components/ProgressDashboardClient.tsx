"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  FileText,
  History,
  LayoutDashboard,
  PanelLeft,
  Plus,
  RotateCcw,
  Star,
  Target,
  X,
} from "lucide-react";
import { DashboardChapterReader } from "@/components/DashboardChapterReader";
import {
  TestSeriesSection,
  type TestCountsMap,
} from "@/components/TestSeriesSection";
import {
  mergeLocalProgressWithServer,
  PROGRESS_EVENT,
  readLearnCompletedIds,
  useLearnQuizStats,
} from "@/lib/learn-tracking";
import type {
  TestSeriesCatalogItem,
  TestSeriesCollection,
} from "@/lib/test-series-catalog";

export interface ProgressModuleItem {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  plannedChapterCount: number;
}

export interface ProgressChapterItem {
  id: string;
  moduleId: string;
  slug: string;
  chapterNumber: number;
  title: string;
  readTimeMinutes: number;
  quizCount: number;
}

interface SubjectPref {
  enrolled: boolean;
  favorite: boolean;
}

type PrefsMap = Record<string, SubjectPref>;
type SidebarTab =
  | "overview"
  | "subjects"
  | "test_series"
  | "weak_topics"
  | "history";
type ChapterFilter = "all" | "weak" | "strong" | "completed" | "unread";

const PREFS_STORAGE_KEY = "ir_learn_subject_prefs_v1";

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

export function ProgressDashboardClient({
  modules,
  chapters,
  subjectTests,
  fullLengthTests,
  testSeries = [],
  testCounts = {},
}: {
  modules: ProgressModuleItem[];
  chapters: ProgressChapterItem[];
  subjectTests: TestSeriesCatalogItem[];
  fullLengthTests: TestSeriesCatalogItem[];
  testSeries?: TestSeriesCollection[];
  testCounts?: TestCountsMap;
}) {
  const { status } = useSession();
  const quizStats = useLearnQuizStats();
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [prefs, setPrefs] = useState<PrefsMap>({});
  const [tab, setTab] = useState<SidebarTab>("overview");

  useEffect(() => {
    try {
      const requested = new URLSearchParams(window.location.search).get("tab");
      if (
        requested === "overview" ||
        requested === "subjects" ||
        requested === "weak_topics" ||
        requested === "test_series" ||
        requested === "history"
      ) {
        setTab(requested);
      }
    } catch {
      // ignore
    }
  }, []);
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>("all");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [onlyEnrolled, setOnlyEnrolled] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [testHistory, setTestHistory] = useState<
    {
      id: string;
      testId: string;
      testTitle: string;
      score: number;
      maxMarks: number;
      negativeMarks: number;
      accuracy: number;
      timeSpentSec: number;
      submittedAt: string;
    }[]
  >([]);
  const [activeReader, setActiveReader] = useState<{
    moduleId: string;
    moduleSlug: string;
    moduleTitle: string;
    chapterSlug: string;
    scrollToQuiz?: boolean;
  } | null>(null);

  function openReader(
    moduleId: string,
    moduleSlug: string,
    moduleTitle: string,
    chapterSlug: string,
    scrollToQuiz = false
  ) {
    setActiveReader({ moduleId, moduleSlug, moduleTitle, chapterSlug, scrollToQuiz });
    setSidebarOpen(false);
    setMobileDrawerOpen(false);
  }

  function toggleSidebar() {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileDrawerOpen((v) => !v);
    } else {
      setSidebarOpen((v) => !v);
    }
  }

  useEffect(() => {
    const syncLocal = () => setCompletedIds(readLearnCompletedIds());
    syncLocal();
    setPrefs(readLocalPrefs());
    window.addEventListener(PROGRESS_EVENT, syncLocal);
    window.addEventListener("storage", syncLocal);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, syncLocal);
      window.removeEventListener("storage", syncLocal);
    };
  }, []);

  useEffect(() => {
    if (status !== "authenticated") return;
    void mergeLocalProgressWithServer();
    void (async () => {
      try {
        const res = await fetch("/api/learn/preferences");
        if (!res.ok) return;
        const data = (await res.json()) as {
          preferences?: { moduleId: string; enrolled: boolean; favorite: boolean }[];
        };
        if (!Array.isArray(data.preferences) || data.preferences.length === 0) return;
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
    void (async () => {
      try {
        const res = await fetch("/api/tests/history");
        if (!res.ok) return;
        const data = (await res.json()) as {
          attempts?: {
            id: string;
            testId: string;
            testTitle: string;
            score: number;
            maxMarks: number;
            negativeMarks: number;
            accuracy: number;
            timeSpentSec: number;
            submittedAt: string;
          }[];
        };
        if (Array.isArray(data.attempts)) setTestHistory(data.attempts);
      } catch {
        // Silent background sync
      }
    })();
  }, [status]);

  function updatePref(moduleId: string, patch: Partial<SubjectPref>) {
    const cur = prefs[moduleId] ?? { enrolled: false, favorite: false };
    const nextEntry: SubjectPref = {
      enrolled: patch.enrolled !== undefined ? patch.enrolled : cur.enrolled,
      favorite: patch.favorite !== undefined ? patch.favorite : cur.favorite,
    };
    const nextMap: PrefsMap = { ...prefs, [moduleId]: nextEntry };
    setPrefs(nextMap);
    writeLocalPrefs(nextMap);

    if (status === "authenticated") {
      void fetch("/api/learn/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moduleId,
          enrolled: nextEntry.enrolled,
          favorite: nextEntry.favorite,
        }),
        keepalive: true,
      }).catch(() => {});
    }
  }

  function showComingSoonNotice(title: string) {
    setNotice(
      `"${title}" is queued for Phase 2 (full CBT exam player with countdown timer, 5-state question palette, negative marking, and post-test analysis).`
    );
    setTimeout(() => setNotice(null), 5000);
  }

  const moduleById = useMemo(
    () => new Map(modules.map((m) => [m.id, m])),
    [modules]
  );
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const subjectRows = useMemo(() => {
    return modules.map((mod) => {
      const modChapters = chapters.filter((c) => c.moduleId === mod.id);
      const completed = modChapters.filter((c) => completedSet.has(c.id)).length;
      const pct =
        modChapters.length > 0
          ? Math.round((completed / modChapters.length) * 100)
          : 0;
      const mcqTotal = modChapters.reduce((sum, c) => sum + c.quizCount, 0);

      let answered = 0;
      let correct = 0;
      for (const ch of modChapters) {
        const a = quizStats[ch.id];
        if (a && a.answered > 0) {
          answered += a.answered;
          correct += a.correct;
        }
      }
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : null;
      const nextChapter =
        modChapters.find((c) => !completedSet.has(c.id)) ?? modChapters[0] ?? null;
      const p = prefs[mod.id] ?? { enrolled: false, favorite: false };

      return {
        ...mod,
        publishedCount: modChapters.length,
        mcqTotal,
        completed,
        pct,
        answered,
        correct,
        accuracy,
        nextChapter,
        enrolled: p.enrolled,
        favorite: p.favorite,
      };
    });
  }, [modules, chapters, completedSet, quizStats, prefs]);

  const metrics = useMemo(() => {
    let totalAnswered = 0;
    let totalCorrect = 0;
    let attemptedChapters = 0;

    for (const ch of chapters) {
      const a = quizStats[ch.id];
      if (a && a.answered > 0) {
        totalAnswered += a.answered;
        totalCorrect += a.correct;
        attemptedChapters += 1;
      }
    }

    const totalChapters = chapters.length;
    const completedCount = chapters.filter((c) => completedSet.has(c.id)).length;
    const completionPct =
      totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;
    const accuracyPct =
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const enrolledCount = subjectRows.filter((s) => s.enrolled).length;
    const favoriteCount = subjectRows.filter((s) => s.favorite).length;

    return {
      totalChapters,
      completedCount,
      completionPct,
      totalAnswered,
      totalCorrect,
      attemptedChapters,
      accuracyPct,
      enrolledCount,
      favoriteCount,
    };
  }, [chapters, quizStats, completedSet, subjectRows]);

  const enrichedChapters = useMemo(() => {
    return chapters.map((ch) => {
      const mod = moduleById.get(ch.moduleId);
      const isCompleted = completedSet.has(ch.id);
      const attempt = quizStats[ch.id];
      const answered = attempt?.answered ?? 0;
      const correct = attempt?.correct ?? 0;
      const accuracy =
        answered > 0 ? Math.round((correct / answered) * 100) : null;
      return {
        ...ch,
        moduleSlug: mod?.slug ?? "",
        moduleTitle: mod?.title ?? "Subject",
        isCompleted,
        answered,
        correct,
        accuracy,
      };
    });
  }, [chapters, moduleById, completedSet, quizStats]);

  const weakChapters = useMemo(
    () =>
      enrichedChapters
        .filter((c) => c.accuracy !== null && c.accuracy < 60)
        .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0)),
    [enrichedChapters]
  );

  const filteredChapters = useMemo(() => {
    return enrichedChapters.filter((c) => {
      if (subjectFilter !== "all" && c.moduleId !== subjectFilter) return false;
      if (chapterFilter === "weak") return c.accuracy !== null && c.accuracy < 60;
      if (chapterFilter === "strong") return c.accuracy !== null && c.accuracy >= 80;
      if (chapterFilter === "completed") return c.isCompleted;
      if (chapterFilter === "unread") return !c.isCompleted;
      return true;
    });
  }, [enrichedChapters, chapterFilter, subjectFilter]);

  const displayedSubjects = useMemo(() => {
    const active = subjectRows.filter((s) => s.publishedCount > 0 || s.enrolled || s.favorite);
    const filtered = onlyEnrolled ? active.filter((s) => s.enrolled) : active;
    return [...filtered].sort((a, b) => {
      if (a.favorite !== b.favorite) return a.favorite ? -1 : 1;
      if (a.enrolled !== b.enrolled) return a.enrolled ? -1 : 1;
      return a.moduleNumber - b.moduleNumber;
    });
  }, [subjectRows, onlyEnrolled]);

  const navGroups: {
    heading: string;
    items: {
      id: SidebarTab;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      count?: number;
    }[];
  }[] = [
    {
      heading: "Study",
      items: [
        { id: "overview", label: "Overview", icon: LayoutDashboard },
        {
          id: "subjects",
          label: "My Subjects",
          icon: Bookmark,
          count: metrics.enrolledCount || undefined,
        },
        {
          id: "weak_topics",
          label: "Weak Topics",
          icon: AlertTriangle,
          count: weakChapters.length || undefined,
        },
      ],
    },
    {
      heading: "Tests",
      items: [
        {
          id: "test_series",
          label: "Test Series",
          icon: ClipboardList,
          count: testSeries.length || undefined,
        },
        { id: "history", label: "Attempted Tests", icon: History },
      ],
    },
  ];
  const navItems = navGroups.flatMap((g) => g.items);

  const activeTitle = navItems.find((n) => n.id === tab)?.label ?? "Overview";

  return (
    <div className="flex min-h-[calc(100vh-60px)] w-full">
      {/* Desktop Sticky Sidebar (hidden when chapter reader is open — zero double sidebars) */}
      {sidebarOpen && !activeReader && (
        <aside className="hidden lg:sticky lg:top-[60px] lg:flex lg:h-[calc(100vh-60px)] lg:w-[244px] lg:shrink-0 lg:flex-col lg:self-start lg:border-r lg:border-[#cbd5e1] lg:bg-white">
          <div className="shrink-0 border-b border-[#e2e8f0] px-4 py-3.5">
            <div className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#b91c1c]">
              Study Workspace
            </div>
            <div className="mt-0.5 text-[15px] font-bold tracking-[-0.01em] text-[#111827]">
              Dashboard
            </div>
          </div>

          <nav
            aria-label="Dashboard sections"
            className="flex flex-1 flex-col gap-5 overflow-y-auto px-2.5 py-3"
          >
            {navGroups.map((group) => (
              <div key={group.heading}>
                <div className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#94a3b8]">
                  {group.heading}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveReader(null);
                          setTab(item.id);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-[3px] px-2.5 py-2 text-left text-[13px] transition ${
                          active
                            ? "border-l-[3px] border-[#1e3a8a] bg-[#eff6ff] pl-[7px] font-semibold text-[#1e3a8a]"
                            : "border-l-[3px] border-transparent pl-[7px] font-medium text-[#334155] hover:bg-[#f8fafc] hover:text-[#111827]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? "text-[#1e3a8a]" : "text-[#64748b]"
                            }`}
                          />
                          {item.label}
                        </span>
                        {item.count !== undefined && item.count > 0 && (
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums ${
                              item.id === "weak_topics"
                                ? "bg-[#fef2f2] text-[#b91c1c]"
                                : active
                                ? "bg-white text-[#1e3a8a]"
                                : "bg-[#f1f5f9] text-[#475569]"
                            }`}
                          >
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="shrink-0 border-t border-[#e2e8f0] p-3">
            <Link
              href="/"
              className="flex items-center justify-between rounded-[3px] border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2 text-[12px] font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              <span>Public Notes Home</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      )}

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard menu"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="absolute bottom-0 left-0 top-0 flex w-[264px] max-w-[82vw] flex-col border-r border-[#cbd5e1] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] px-4 py-3">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
                  Study Workspace
                </div>
                <div className="text-[14px] font-bold text-[#111827]">
                  Performance &amp; Tests
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close drawer"
                className="rounded p-1 text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveReader(null);
                      setTab(item.id);
                      setMobileDrawerOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-[3px] px-3 py-2.5 text-left text-[13px] font-semibold transition ${
                      active && !activeReader
                        ? "border-l-[3px] border-[#1e3a8a] bg-[#eff6ff] pl-2.5 text-[#1e3a8a]"
                        : "text-[#334155] hover:bg-[#f8fafc]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </span>
                    {item.count !== undefined && item.count > 0 && (
                      <span className="rounded bg-[#f1f5f9] px-1.5 py-0.5 font-mono text-[11px] text-[#475569]">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="border-t border-[#e2e8f0] p-3">
              <Link
                href="/"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center justify-between rounded-[3px] border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2 text-[12px] font-semibold text-[#334155]"
              >
                <span>Browse All Notes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Full-Width Content Area */}
      <div className={`min-w-0 flex-1 ${activeReader ? "" : "p-4 sm:p-6 lg:px-8"}`}>
        {activeReader ? (
          <DashboardChapterReader
            moduleSlug={activeReader.moduleSlug}
            moduleTitle={activeReader.moduleTitle}
            chapterSlug={activeReader.chapterSlug}
            scrollToQuiz={activeReader.scrollToQuiz}
            subjectChapters={chapters
              .filter((c) => c.moduleId === activeReader.moduleId)
              .map((c) => ({
                id: c.id,
                slug: c.slug,
                chapterNumber: c.chapterNumber,
                title: c.title,
              }))}
            onSelectChapter={(nextSlug) =>
              setActiveReader((prev) =>
                prev ? { ...prev, chapterSlug: nextSlug, scrollToQuiz: false } : prev
              )
            }
            onBack={() => {
              setActiveReader(null);
              setSidebarOpen(true);
            }}
          />
        ) : (
        <>
        {/* Compact page title row */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#cbd5e1] pb-3">
          <div className="flex items-start gap-2.5">
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? "Hide sidebar" : "Open sidebar"}
              className={`mt-0.5 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[3px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a] ${
                sidebarOpen ? "lg:hidden" : ""
              }`}
            >
              <PanelLeft className="h-3.5 w-3.5" />
              <span>Menu</span>
            </button>
            <div>
              <h1 className="text-[21px] font-bold tracking-[-0.01em] text-[#111827]">
                {activeTitle}
              </h1>
            <p className="mt-0.5 text-[12.5px] text-[#64748b]">
              {tab === "overview" &&
                "Reading progress, quiz accuracy, enrolled subjects, and quick test launch."}
              {tab === "subjects" &&
                "Enroll in subjects you are preparing for and star favorites for quick access."}
              {tab === "test_series" &&
                "Browse subject-wise and full-length mock test series."}
              {tab === "weak_topics" &&
                "Chapters where your quiz accuracy is below 60% — revise and retake."}
              {tab === "history" &&
                "Completed full-length and subject-wise mock attempts will appear here."}
            </p>
            </div>
          </div>
          {status !== "authenticated" && (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("ir-open-signin"))}
              className="inline-flex h-8 items-center rounded-[3px] border border-[#1e3a8a] bg-white px-3 text-[12px] font-semibold text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
            >
              Sign in to sync across devices
            </button>
          )}
        </div>

        {notice && (
          <div className="mb-4 flex items-center justify-between gap-3 border border-[#bfdbfe] border-l-4 border-l-[#1e3a8a] bg-[#eff6ff] px-4 py-2.5 text-[12.5px] text-[#1e3a8a]">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 text-[11.5px] font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-5">
            {/* Compact KPI Strip */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-4 py-3">
                <div className="text-[11.5px] font-semibold text-[#64748b]">
                  Chapters Completed
                </div>
                <div className="mt-1 text-[22px] font-bold tabular-nums text-[#111827]">
                  {metrics.completedCount}{" "}
                  <span className="text-[13px] font-normal text-[#64748b]">
                    / {metrics.totalChapters} ({metrics.completionPct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full bg-[#e2e8f0]">
                  <div
                    className="h-full bg-[#1e3a8a]"
                    style={{ width: `${metrics.completionPct}%` }}
                  />
                </div>
              </div>

              <div className="border border-[#cbd5e1] border-t-2 border-t-[#16a34a] bg-white px-4 py-3">
                <div className="text-[11.5px] font-semibold text-[#64748b]">
                  Quiz Accuracy
                </div>
                <div className="mt-1 text-[22px] font-bold tabular-nums text-[#111827]">
                  {metrics.totalAnswered > 0 ? `${metrics.accuracyPct}%` : "—"}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#64748b]">
                  {metrics.totalCorrect} / {metrics.totalAnswered} MCQs correct
                </div>
              </div>

              <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-4 py-3">
                <div className="text-[11.5px] font-semibold text-[#64748b]">
                  Enrolled Subjects
                </div>
                <div className="mt-1 text-[22px] font-bold tabular-nums text-[#111827]">
                  {metrics.enrolledCount}{" "}
                  <span className="text-[12px] font-normal text-[#64748b]">
                    · {metrics.favoriteCount} starred
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setTab("subjects")}
                  className="mt-0.5 text-[11.5px] font-semibold text-[#1e3a8a] hover:underline"
                >
                  Manage subjects &rarr;
                </button>
              </div>

              <div className="border border-[#cbd5e1] border-t-2 border-t-[#b91c1c] bg-white px-4 py-3">
                <div className="text-[11.5px] font-semibold text-[#64748b]">
                  Test Series Ready
                </div>
                <div className="mt-1 text-[22px] font-bold tabular-nums text-[#111827]">
                  {subjectTests.length + fullLengthTests.length}
                </div>
                <button
                  type="button"
                  onClick={() => setTab("test_series")}
                  className="mt-0.5 text-[11.5px] font-semibold text-[#b91c1c] hover:underline"
                >
                  View test series &rarr;
                </button>
              </div>
            </div>

            {/* Subject Progress Ledger */}
            <section className="border border-[#cbd5e1] bg-white">
              <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5">
                <h2 className="text-[13.5px] font-bold text-[#111827]">
                  Subject Progress
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("subjects")}
                  className="text-[12px] font-semibold text-[#1e3a8a] hover:underline"
                >
                  Enroll / Star subjects
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-[#e2e8f0] text-[#64748b]">
                      <th className="px-4 py-2 font-semibold">Subject</th>
                      <th className="px-4 py-2 font-semibold">Progress</th>
                      <th className="px-4 py-2 font-semibold">Accuracy</th>
                      <th className="px-4 py-2 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {displayedSubjects
                      .filter((s) => s.publishedCount > 0)
                      .map((s) => (
                        <tr key={s.id} className="hover:bg-[#f8fafc]">
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updatePref(s.id, { favorite: !s.favorite })
                                }
                                aria-label={
                                  s.favorite
                                    ? `Remove ${s.title} from favorites`
                                    : `Add ${s.title} to favorites`
                                }
                                className="text-[#94a3b8] hover:text-[#b91c1c]"
                              >
                                <Star
                                  className={`h-3.5 w-3.5 ${
                                    s.favorite
                                      ? "fill-[#b91c1c] text-[#b91c1c]"
                                      : ""
                                  }`}
                                />
                              </button>
                              <div>
                                <div className="flex items-center gap-2 font-semibold text-[#111827]">
                                  <span>{s.title}</span>
                                  {s.enrolled && (
                                    <span className="rounded border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#166534]">
                                      Enrolled
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-[#64748b]">
                                  {s.completed} / {s.publishedCount} chapters ·{" "}
                                  {s.mcqTotal} MCQs
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="min-w-[160px] px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 flex-1 bg-[#e2e8f0]">
                                <div
                                  className="h-full bg-[#1e3a8a]"
                                  style={{ width: `${s.pct}%` }}
                                />
                              </div>
                              <span className="w-9 text-right font-mono text-[11.5px] font-semibold tabular-nums text-[#111827]">
                                {s.pct}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-2.5">
                            {s.accuracy !== null ? (
                              <span
                                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11.5px] font-semibold ${
                                  s.accuracy >= 80
                                    ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]"
                                    : s.accuracy >= 60
                                    ? "border-[#bfdbfe] bg-[#eff6ff] text-[#1e3a8a]"
                                    : "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]"
                                }`}
                              >
                                <Target className="h-3 w-3" />
                                {s.accuracy}%
                              </span>
                            ) : (
                              <span className="text-[11.5px] text-[#94a3b8]">—</span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right">
                            {s.nextChapter && (
                              <button
                                type="button"
                                onClick={() =>
                                  openReader(s.id, s.slug, s.title, s.nextChapter!.slug)
                                }
                                className="inline-flex items-center gap-1 rounded-[3px] border border-[#1e3a8a] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
                              >
                                {s.completed === s.publishedCount
                                  ? "Revise"
                                  : "Open"}
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Chapter-by-Chapter Table */}
            <section className="border border-[#cbd5e1] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      ["all", "All"],
                      ["weak", "Weak (<60%)"],
                      ["strong", "Strong (≥80%)"],
                      ["completed", "Completed"],
                      ["unread", "Unread"],
                    ] as [ChapterFilter, string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setChapterFilter(key)}
                      className={`rounded-[3px] border px-2.5 py-1 text-[11.5px] font-semibold transition ${
                        chapterFilter === key
                          ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                          : "border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1e3a8a]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="h-8 rounded-[3px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                >
                  <option value="all">All Subjects</option>
                  {subjectRows
                    .filter((s) => s.publishedCount > 0)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-[#e2e8f0] text-[#64748b]">
                      <th className="px-4 py-2 font-semibold">Chapter</th>
                      <th className="px-4 py-2 font-semibold">Status</th>
                      <th className="px-4 py-2 font-semibold">Quiz Score</th>
                      <th className="px-4 py-2 text-right font-semibold">Open</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {filteredChapters.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-4 py-8 text-center text-[12.5px] text-[#64748b]"
                        >
                          No chapters match this filter.
                        </td>
                      </tr>
                    ) : (
                      filteredChapters.map((ch) => (
                        <tr key={ch.id} className="hover:bg-[#f8fafc]">
                          <td className="px-4 py-2.5">
                            <div className="font-semibold text-[#111827]">
                              {ch.chapterNumber}. {ch.title}
                            </div>
                            <div className="text-[11px] text-[#64748b]">
                              {ch.moduleTitle} · {ch.readTimeMinutes} min read
                            </div>
                          </td>
                          <td className="px-4 py-2.5">
                            {ch.isCompleted ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-[#166534]">
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#16a34a]" />
                                Read
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[#64748b]">
                                <Circle className="h-3.5 w-3.5 text-[#cbd5e1]" />
                                Unread
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-2.5">
                            {ch.accuracy !== null ? (
                              <span
                                className={`font-mono font-semibold ${
                                  ch.accuracy >= 80
                                    ? "text-[#166534]"
                                    : ch.accuracy >= 60
                                    ? "text-[#1e3a8a]"
                                    : "text-[#b91c1c]"
                                }`}
                              >
                                {ch.correct}/{ch.answered} ({ch.accuracy}%)
                              </span>
                            ) : (
                              <span className="text-[#94a3b8]">—</span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                openReader(
                                  ch.moduleId,
                                  ch.moduleSlug,
                                  ch.moduleTitle,
                                  ch.slug
                                )
                              }
                              className="inline-flex items-center gap-1 font-semibold text-[#1e3a8a] hover:underline"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              {ch.isCompleted ? "Revise" : "Open"}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* MY SUBJECTS (Enroll & Favorite) */}
        {tab === "subjects" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOnlyEnrolled(false)}
                  className={`rounded-[3px] border px-3 py-1 text-[12px] font-semibold ${
                    !onlyEnrolled
                      ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                      : "border-[#cbd5e1] bg-white text-[#475569]"
                  }`}
                >
                  All Subjects ({subjectRows.filter((s) => s.publishedCount > 0).length})
                </button>
                <button
                  type="button"
                  onClick={() => setOnlyEnrolled(true)}
                  className={`rounded-[3px] border px-3 py-1 text-[12px] font-semibold ${
                    onlyEnrolled
                      ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                      : "border-[#cbd5e1] bg-white text-[#475569]"
                  }`}
                >
                  Enrolled Only ({metrics.enrolledCount})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {displayedSubjects.map((s) => (
                <div
                  key={s.id}
                  className={`flex flex-col justify-between border bg-white p-4 ${
                    s.favorite
                      ? "border-[#cbd5e1] border-t-2 border-t-[#b91c1c]"
                      : s.enrolled
                      ? "border-[#cbd5e1] border-t-2 border-t-[#1e3a8a]"
                      : "border-[#cbd5e1]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                          Subject {String(s.moduleNumber).padStart(2, "0")}
                        </div>
                        <h3 className="mt-0.5 text-[15px] font-bold text-[#111827]">
                          {s.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => updatePref(s.id, { favorite: !s.favorite })}
                        aria-label={
                          s.favorite ? "Remove favorite" : "Mark favorite"
                        }
                        className="rounded border border-[#e2e8f0] p-1.5 text-[#64748b] hover:border-[#b91c1c] hover:text-[#b91c1c]"
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            s.favorite ? "fill-[#b91c1c] text-[#b91c1c]" : ""
                          }`}
                        />
                      </button>
                    </div>
                    <div className="mt-2 text-[12px] text-[#64748b]">
                      {s.publishedCount > 0
                        ? `${s.completed}/${s.publishedCount} chapters read · ${s.mcqTotal} MCQs`
                        : "Coming soon"}
                    </div>
                    {s.publishedCount > 0 && (
                      <div className="mt-2 h-1.5 w-full bg-[#e2e8f0]">
                        <div
                          className="h-full bg-[#1e3a8a]"
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#f1f5f9] pt-3">
                    <button
                      type="button"
                      onClick={() => updatePref(s.id, { enrolled: !s.enrolled })}
                      className={`inline-flex h-8 items-center gap-1 rounded-[3px] border px-3 text-[12px] font-semibold transition ${
                        s.enrolled
                          ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]"
                          : "border-[#1e3a8a] bg-[#1e3a8a] text-white hover:bg-[#172e6e]"
                      }`}
                    >
                      {s.enrolled ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Enrolled
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Enroll
                        </>
                      )}
                    </button>

                    {s.nextChapter && (
                      <button
                        type="button"
                        onClick={() =>
                          openReader(s.id, s.slug, s.title, s.nextChapter!.slug)
                        }
                        className="text-[12px] font-semibold text-[#1e3a8a] hover:underline"
                      >
                        Open Subject &rarr;
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* UNIFIED TESTBOOK-STYLE TEST SERIES */}
        {tab === "test_series" && (
          <TestSeriesSection
            seriesList={testSeries}
            testCounts={testCounts}
            chapters={chapters.map((c) => ({
              id: c.id,
              moduleId: c.moduleId,
              chapterNumber: c.chapterNumber,
              title: c.title,
            }))}
            enrolledModuleIds={
              new Set(subjectRows.filter((s) => s.enrolled).map((s) => s.id))
            }
            onToggleEnroll={(moduleId, nextEnrolled) =>
              updatePref(moduleId, { enrolled: nextEnrolled })
            }
          />
        )}

        {/* WEAK TOPICS */}
        {tab === "weak_topics" && (
          <section className="border border-[#cbd5e1] bg-white">
            {weakChapters.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-[#16a34a]" />
                <div className="mt-2 text-[14px] font-bold text-[#111827]">
                  No weak topics flagged
                </div>
                <p className="mt-1 text-[12.5px] text-[#64748b]">
                  Any chapter quiz where your accuracy drops below 60% will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#e2e8f0]">
                {weakChapters.map((ch) => (
                  <div
                    key={ch.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[12.5px]"
                  >
                    <div>
                      <div className="font-semibold text-[#111827]">
                        {ch.chapterNumber}. {ch.title}
                      </div>
                      <div className="text-[11.5px] text-[#64748b]">
                        {ch.moduleTitle} · {ch.correct}/{ch.answered} correct
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded border border-[#fecaca] bg-[#fef2f2] px-2 py-0.5 font-mono text-[11.5px] font-bold text-[#b91c1c]">
                        {ch.accuracy}%
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openReader(
                            ch.moduleId,
                            ch.moduleSlug,
                            ch.moduleTitle,
                            ch.slug,
                            true
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-[3px] border border-[#b91c1c] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Revise &amp; Retake
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TEST HISTORY */}
        {tab === "history" && (
          <section className="border border-[#cbd5e1] bg-white">
            {testHistory.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <ClipboardList className="mx-auto h-7 w-7 text-[#64748b]" />
                <div className="mt-2 text-[14px] font-bold text-[#111827]">
                  No mock test attempts yet
                </div>
                <p className="mt-1 text-[12.5px] text-[#64748b]">
                  Attempt any Subject Test or Full-Length Mock to save your score, negative marks, accuracy, and rank here.
                </p>
                <button
                  type="button"
                  onClick={() => setTab("test_series")}
                  className="mt-4 inline-flex h-8 items-center rounded-[3px] bg-[#1e3a8a] px-4 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
                >
                  Browse Test Series
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[#64748b]">
                      <th className="px-4 py-2.5 font-semibold">Test</th>
                      <th className="px-4 py-2.5 font-semibold">Score</th>
                      <th className="px-4 py-2.5 font-semibold">Neg. Marks</th>
                      <th className="px-4 py-2.5 font-semibold">Accuracy</th>
                      <th className="px-4 py-2.5 font-semibold">Date</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {testHistory.map((h) => (
                      <tr key={h.id} className="hover:bg-[#f8fafc]">
                        <td className="px-4 py-2.5 font-semibold text-[#111827]">
                          {h.testTitle}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-bold tabular-nums text-[#111827]">
                          {h.score} / {h.maxMarks}
                        </td>
                        <td className="px-4 py-2.5 font-mono tabular-nums text-[#b91c1c]">
                          -{h.negativeMarks}
                        </td>
                        <td className="px-4 py-2.5 font-mono tabular-nums text-[#1e3a8a]">
                          {h.accuracy}%
                        </td>
                        <td className="px-4 py-2.5 text-[#64748b]">
                          {new Date(h.submittedAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right">
                          <Link
                            href={`/tests/${h.testId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-[3px] border border-[#1e3a8a] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
                          >
                            Re-Attempt
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
        </>
        )}
      </div>
    </div>
  );
}

function TestSeriesGrid({ items }: { items: TestSeriesCatalogItem[] }) {
  if (items.length === 0) {
    return (
      <div className="border border-[#cbd5e1] bg-white px-6 py-12 text-center text-[13px] text-[#64748b]">
        No curated tests available yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={`flex flex-col justify-between border border-[#cbd5e1] bg-white p-4 ${
            item.kind === "full_length"
              ? "border-t-2 border-t-[#b91c1c]"
              : "border-t-2 border-t-[#1e3a8a]"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded border px-1.5 py-0.5 text-[10.5px] font-bold uppercase ${
                  item.kind === "full_length"
                    ? "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]"
                    : "border-[#bfdbfe] bg-[#eff6ff] text-[#1e3a8a]"
                }`}
              >
                {item.examTag}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#64748b]">
                {item.languages.join(" / ")}
              </span>
            </div>

            <h3 className="mt-2 text-[15px] font-bold leading-snug text-[#111827]">
              {item.title}
            </h3>
            <p className="mt-1 text-[12px] text-[#64748b]">{item.subtitle}</p>

            <div className="mt-3 grid grid-cols-3 gap-2 border-y border-[#e2e8f0] py-2 text-center text-[11.5px]">
              <div>
                <div className="font-bold tabular-nums text-[#111827]">
                  {item.questionCount}
                </div>
                <div className="text-[#64748b]">Questions</div>
              </div>
              <div className="border-x border-[#e2e8f0]">
                <div className="font-bold tabular-nums text-[#111827]">
                  {item.maxMarks}
                </div>
                <div className="text-[#64748b]">Marks</div>
              </div>
              <div>
                <div className="inline-flex items-center gap-0.5 font-bold tabular-nums text-[#111827]">
                  <Clock className="h-3 w-3 text-[#64748b]" />
                  {item.durationMinutes}m
                </div>
                <div className="text-[#64748b]">Duration</div>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="rounded bg-[#f0fdf4] px-1.5 py-0.5 font-mono font-semibold text-[#166534]">
                +{item.positiveMark}
              </span>
              <span className="rounded bg-[#fef2f2] px-1.5 py-0.5 font-mono font-semibold text-[#b91c1c]">
                -{item.negativeMark}
              </span>
              <span className="text-[#64748b]">
                · {item.sections.length}{" "}
                {item.sections.length === 1 ? "section" : "sections"}
              </span>
            </div>
          </div>

          <Link
            href={`/tests/${item.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[3px] text-[12px] font-semibold text-white transition ${
              item.kind === "full_length"
                ? "bg-[#b91c1c] hover:bg-[#991b1b]"
                : "bg-[#1e3a8a] hover:bg-[#172e6e]"
            }`}
          >
            Start Test
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ))}
    </div>
  );
}
