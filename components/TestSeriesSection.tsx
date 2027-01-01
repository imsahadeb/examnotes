"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, KeyRound, Loader2, Lock, Plus, RotateCcw, Share2, Sparkles, X } from "lucide-react";
import { computeExamTiming, formatMark } from "@/lib/exam-presets";
import type {
  SeriesTestCategory,
  SeriesTestEntry,
  SeriesTestMode,
  TestSeriesCollection,
} from "@/lib/test-series-catalog";

export type TestCountsMap = Record<
  string,
  { totalAttempts: number; uniqueUsers: number }
>;

export interface ChapterOption {
  id: string;
  moduleId: string;
  chapterNumber: number;
  title: string;
}

const EXAM_GROUPS: Array<{ label: string; exams: string[] }> = [
  {
    label: "SSC",
    exams: ["SSC CGL", "SSC CHSL", "SSC MTS", "SSC CPO", "SSC GD", "SSC JE"],
  },
  {
    label: "Railways",
    exams: ["RRB NTPC", "RRB Group D", "RRB ALP", "RRB JE"],
  },
  {
    label: "Central / Tech / Intelligence",
    exams: [
      "ISRO ICRB",
      "IB ACIO",
      "IB Security Assistant",
      "UPSC Prelims",
      "UPSC CDS / CAPF",
      "EPFO",
    ],
  },
  {
    label: "State PSC & Police",
    exams: [
      "WBCS / State PSC",
      "WBPSC Clerkship / Misc",
      "WBP / KP SI & Constable",
      "BPSC / UPPSC",
    ],
  },
  {
    label: "Banking",
    exams: ["SBI PO / Clerk", "IBPS PO / Clerk"],
  },
];

export function TestSeriesSection({
  seriesList,
  testCounts,
  chapters = [],
  enrolledModuleIds,
  onToggleEnroll,
}: {
  seriesList: TestSeriesCollection[];
  testCounts: TestCountsMap;
  chapters?: ChapterOption[];
  enrolledModuleIds: Set<string>;
  onToggleEnroll?: (moduleId: string, nextEnrolled: boolean) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [seriesFilter, setSeriesFilter] = useState<"all" | "subject" | "full_length">("all");
  const [mode, setMode] = useState<SeriesTestMode>("mock");
  const [category, setCategory] = useState<SeriesTestCategory | "">("");
  const [addedLocal, setAddedLocal] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [localPyqs, setLocalPyqs] = useState<Record<string, SeriesTestEntry[]>>({});
  const [updatedPyqs, setUpdatedPyqs] = useState<Record<string, SeriesTestEntry>>({});

  // Top-up ("Add Remaining" / "+ Add Qs") State
  const [topupTestId, setTopupTestId] = useState<string | null>(null);
  const [customAddTestId, setCustomAddTestId] = useState<string | null>(null);
  const [customAddCount, setCustomAddCount] = useState<number>(3);
  const [topupMsg, setTopupMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Generate Test Modal State
  const [pyqModalOpen, setPyqModalOpen] = useState(false);
  const [testKind, setTestKind] = useState<"pyq" | "practice">("pyq");
  const [genScope, setGenScope] = useState<"subject" | "chapter" | "exam">("subject");
  const [selectedChapterId, setSelectedChapterId] = useState("");
  const [pyqCount, setPyqCount] = useState<number>(15);
  const [pyqExam, setPyqExam] = useState("All");
  const [examNameInput, setExamNameInput] = useState("");
  const [durationOverride, setDurationOverride] = useState<string>("");
  const [posMarkOverride, setPosMarkOverride] = useState<string>("");
  const [negMarkOverride, setNegMarkOverride] = useState<string>("");
  const [pyqIncludeBn, setPyqIncludeBn] = useState(false);
  const [pyqAccess, setPyqAccess] = useState<{
    loading: boolean;
    canUseSiteKey: boolean;
    hasOwnKey: boolean;
    keyMask: string;
    canGenerate: boolean;
  }>({
    loading: false,
    canUseSiteKey: false,
    hasOwnKey: false,
    keyMask: "",
    canGenerate: false,
  });
  const [generatingPyq, setGeneratingPyq] = useState(false);
  const [pyqMsg, setPyqMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const clampedPyqCount = Math.min(100, Math.max(5, Math.floor(Number(pyqCount) || 15)));
  const examTiming = useMemo(
    () => computeExamTiming(examNameInput.trim() || pyqExam, clampedPyqCount),
    [examNameInput, pyqExam, clampedPyqCount]
  );
  const hasTimingOverride =
    durationOverride.trim() !== "" ||
    posMarkOverride.trim() !== "" ||
    negMarkOverride.trim() !== "";
  const effectiveDuration =
    durationOverride.trim() !== ""
      ? Math.max(5, Math.min(360, Math.round(Number(durationOverride) || examTiming.durationMinutes)))
      : examTiming.durationMinutes;
  const effectivePosMark =
    posMarkOverride.trim() !== ""
      ? Math.max(0.25, Math.min(10, Number(posMarkOverride) || examTiming.positiveMark))
      : examTiming.positiveMark;
  const parsedNeg = Number(negMarkOverride);
  const effectiveNegMark =
    negMarkOverride.trim() !== "" && Number.isFinite(parsedNeg) && parsedNeg >= 0
      ? Math.min(5, parsedNeg)
      : examTiming.negativeMark;
  const previewMaxMarks = Number((clampedPyqCount * effectivePosMark).toFixed(2));

  const mergedSeriesList = useMemo(
    () =>
      seriesList.map((s) => {
        const extra = localPyqs[s.id];
        const baseTests = extra && extra.length > 0 ? [...s.tests, ...extra] : s.tests;
        const combined = baseTests.map((t) => updatedPyqs[t.id] ?? t);
        if ((!extra || extra.length === 0) && !baseTests.some((t) => updatedPyqs[t.id])) {
          return s;
        }
        return {
          ...s,
          counts: {
            ...s.counts,
            chapter: combined.filter((t) => t.category === "Chapter Test").length,
            subject: combined.filter((t) => t.category === "Subject Test").length,
            pyq: combined.filter((t) => t.category === "PYQ").length,
          },
          tests: combined,
        };
      }),
    [seriesList, localPyqs, updatedPyqs]
  );

  const filteredSeries = useMemo(
    () =>
      seriesFilter === "all"
        ? mergedSeriesList
        : mergedSeriesList.filter((s) => s.kind === seriesFilter),
    [mergedSeriesList, seriesFilter]
  );

  function getSeriesBadgeLabel(s: TestSeriesCollection): string {
    if (s.kind === "full_length") return "Full-Length GS";
    return s.title.replace(/\s*Test Series$/i, "").trim();
  }

  const selected = useMemo(
    () => mergedSeriesList.find((s) => s.id === selectedId) ?? null,
    [mergedSeriesList, selectedId]
  );

  const subjectChapters = useMemo(() => {
    if (!selected?.moduleId) return [];
    return chapters
      .filter((c) => c.moduleId === selected.moduleId)
      .sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [chapters, selected?.moduleId]);

  async function openPyqModal() {
    setPyqMsg(null);
    if (subjectChapters.length > 0 && !selectedChapterId) {
      setSelectedChapterId(subjectChapters[0].id);
    }
    setPyqModalOpen(true);
    setPyqAccess((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch("/api/account/gemini-key", { cache: "no-store" });
      if (res.ok) {
        const d = (await res.json()) as {
          canUseSiteKey?: boolean;
          hasOwnKey?: boolean;
          keyMask?: string;
          canGenerate?: boolean;
        };
        setPyqAccess({
          loading: false,
          canUseSiteKey: Boolean(d.canUseSiteKey),
          hasOwnKey: Boolean(d.hasOwnKey),
          keyMask: d.keyMask || "",
          canGenerate: Boolean(d.canGenerate),
        });
        return;
      }
    } catch {
      // ignore
    }
    setPyqAccess({
      loading: false,
      canUseSiteKey: false,
      hasOwnKey: false,
      keyMask: "",
      canGenerate: false,
    });
  }

  async function handleGeneratePyq() {
    if (!selected?.moduleId) return;
    const clampedCount = clampedPyqCount;
    if (genScope === "chapter" && !selectedChapterId) {
      setPyqMsg({ ok: false, text: "Please select a chapter first." });
      return;
    }
    if (genScope === "exam" && pyqExam === "All" && !examNameInput.trim()) {
      setPyqMsg({ ok: false, text: "Select an exam or enter an exam name." });
      return;
    }

    setGeneratingPyq(true);
    setPyqMsg(null);
    try {
      const res = await fetch("/api/tests/generate-pyq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moduleId: selected.moduleId,
          testKind,
          scope: genScope,
          chapterId: genScope === "chapter" ? selectedChapterId : undefined,
          count: clampedCount,
          durationMinutes: effectiveDuration,
          positiveMark: effectivePosMark,
          negativeMark: effectiveNegMark,
          examTag: pyqExam === "Custom" ? examNameInput.trim() : pyqExam,
          examName: examNameInput.trim() || (pyqExam !== "All" && pyqExam !== "Custom" ? pyqExam : undefined),
          includeBn: pyqIncludeBn,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        test?: SeriesTestEntry;
        error?: string;
      };
      if (!res.ok || !data.test) {
        setPyqMsg({ ok: false, text: data.error || "Could not generate test." });
        return;
      }
      setLocalPyqs((prev) => ({
        ...prev,
        [selected.id]: [data.test!, ...(prev[selected.id] ?? [])],
      }));
      setMode(data.test.mode);
      setCategory(data.test.category);
      setPyqModalOpen(false);
      if (data.test.targetCount && data.test.questionCount < data.test.targetCount) {
        const miss = data.test.targetCount - data.test.questionCount;
        setTopupMsg({
          ok: true,
          text: `Saved ${data.test.questionCount} of ${data.test.targetCount} questions. Use "Add Remaining (${miss})" to finish the set with no duplicates.`,
        });
      }
    } catch {
      setPyqMsg({ ok: false, text: "Network error. Please try again." });
    } finally {
      setGeneratingPyq(false);
    }
  }

  async function handleTopupPyq(test: SeriesTestEntry, addCount?: number) {
    setTopupTestId(test.id);
    setTopupMsg(null);
    try {
      const res = await fetch("/api/tests/topup-pyq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testId: test.id,
          ...(addCount != null ? { addCount } : {}),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        addedCount?: number;
        test?: SeriesTestEntry;
        error?: string;
      };
      if (!res.ok || !data.test) {
        setTopupMsg({ ok: false, text: data.error || "Could not add remaining questions." });
        return;
      }
      setUpdatedPyqs((prev) => ({ ...prev, [data.test!.id]: data.test! }));
      setCustomAddTestId(null);
      setTopupMsg({
        ok: true,
        text: `Added ${data.addedCount ?? 0} unique questions — now ${data.test.questionCount} Questions (${data.test.durationMinutes} Mins, ${formatMark(data.test.maxMarks)} Marks).`,
      });
    } catch {
      setTopupMsg({ ok: false, text: "Network error. Please try again." });
    } finally {
      setTopupTestId(null);
    }
  }

  function shareSeries(seriesId: string) {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/progress?series=${encodeURIComponent(seriesId)}`
        : "";
    if (url) void navigator.clipboard?.writeText(url);
    setCopiedId(seriesId);
    setTimeout(() => setCopiedId(null), 1800);
  }

  function isSeriesAdded(s: TestSeriesCollection): boolean {
    if (s.moduleId) return enrolledModuleIds.has(s.moduleId);
    return Boolean(addedLocal[s.id]);
  }

  function toggleAddSeries(s: TestSeriesCollection) {
    if (s.moduleId && onToggleEnroll) {
      onToggleEnroll(s.moduleId, !enrolledModuleIds.has(s.moduleId));
      return;
    }
    setAddedLocal((prev) => ({ ...prev, [s.id]: !prev[s.id] }));
  }

  if (seriesList.length === 0) {
    return (
      <div className="rounded-md border border-[#cbd5e1] bg-white px-6 py-12 text-center text-[13px] text-[#64748b]">
        No test series available yet.
      </div>
    );
  }

  // DETAIL VIEW
  if (selected) {
    const totalAttempts = selected.tests.reduce(
      (sum, t) => sum + (testCounts[t.id]?.totalAttempts ?? 0),
      0
    );
    const joinedUsers = selected.tests.reduce(
      (sum, t) => sum + (testCounts[t.id]?.uniqueUsers ?? 0),
      0
    );
    const freeCount = selected.tests.filter((t) => t.free).length;

    const bullets: string[] = [];
    if (selected.counts.chapter > 0)
      bullets.push(`${selected.counts.chapter} Chapter Test`);
    if (selected.counts.subject > 0)
      bullets.push(`${selected.counts.subject} Subject Test`);
    if (selected.counts.full > 0)
      bullets.push(`${selected.counts.full} Full Length Test`);
    if (selected.counts.pyq > 0) bullets.push(`${selected.counts.pyq} PYQ Test`);
    if (selected.counts.pyst > 0) bullets.push(`${selected.counts.pyst} PYST Test`);
    for (const sb of selected.subjectBreakdown) {
      if (sb.count > 0) bullets.push(`${sb.name} (${sb.count})`);
    }

    const hasPyp = selected.tests.some((t) => t.mode === "pyp");
    const effectiveMode: SeriesTestMode = hasPyp ? mode : "mock";
    const modeTests = selected.tests.filter((t) => t.mode === effectiveMode);
    const categories = Array.from(
      new Set(modeTests.map((t) => t.category))
    ) as SeriesTestCategory[];
    const activeCat: SeriesTestCategory | "" =
      category && categories.includes(category) ? category : categories[0] ?? "";
    const visibleTests = modeTests.filter((t) => t.category === activeCat);
    const added = isSeriesAdded(selected);

    return (
      <div className="space-y-5">
        {/* Series Summary Header Card (clean neutral 1px border) */}
        <div className="rounded-md border border-[#cbd5e1] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="font-medium text-[#1e3a8a] hover:underline"
            >
              Test Series
            </button>
            <span>/</span>
            <span className="truncate text-[#334155]">{selected.title}</span>
          </div>

          <div className="mt-3">
            <span className="inline-flex rounded border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1e3a8a]">
              {getSeriesBadgeLabel(selected)}
            </span>
            <h2 className="mt-2 text-[20px] font-bold leading-snug text-[#111827]">
              {selected.title}
            </h2>
            <div className="mt-0.5 text-[12px] text-[#64748b]">
              Last updated on {selected.updatedLabel}
            </div>
          </div>

          {/* Non-zero summary strip */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[12.5px] text-[#334155]">
            <strong className="text-[#111827]">
              {selected.tests.length} Total{" "}
              {selected.tests.length === 1 ? "Test" : "Tests"}
            </strong>
            {freeCount > 0 && (
              <>
                <span className="text-[#cbd5e1]">|</span>
                <span className="rounded bg-[#16a34a] px-2 py-0.5 text-[11px] font-bold text-white">
                  {freeCount} FREE {freeCount === 1 ? "TEST" : "TESTS"}
                </span>
              </>
            )}
            {joinedUsers > 0 && (
              <>
                <span className="text-[#cbd5e1]">|</span>
                <span>{joinedUsers} Joined</span>
              </>
            )}
            {totalAttempts > 0 && (
              <>
                <span className="text-[#cbd5e1]">|</span>
                <span>{totalAttempts} Attempted</span>
              </>
            )}
            <span className="text-[#cbd5e1]">|</span>
            <span className="text-[#1e3a8a]">
              {selected.languages.join(", ")}
            </span>
          </div>

          {/* 3-column non-zero bullet breakdown */}
          {bullets.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 border-t border-[#f1f5f9] pt-4 text-[12.5px] text-[#475569] sm:grid-cols-3">
              {bullets.map((b, i) => (
                <div key={`${b}-${i}`}>• {b}</div>
              ))}
            </div>
          )}

          {/* Add & Share buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleAddSeries(selected)}
              className={`inline-flex h-9 items-center gap-1.5 rounded px-5 text-[12.5px] font-semibold transition ${
                added
                  ? "border border-[#bbf7d0] bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]"
                  : "bg-[#1e3a8a] text-white hover:bg-[#172e6e]"
              }`}
            >
              {added && <Check className="h-3.5 w-3.5" />}
              {added ? "Added to My Series" : "Add This Test Series"}
            </button>
            <button
              type="button"
              onClick={() => shareSeries(selected.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded border border-[#cbd5e1] bg-white px-4 text-[12.5px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              <Share2 className="h-3.5 w-3.5" />
              {copiedId === selected.id ? "Link Copied" : "Share"}
            </button>
            {selected.kind === "subject" && selected.moduleId && (
              <button
                type="button"
                onClick={() => void openPyqModal()}
                className="inline-flex h-9 items-center gap-1.5 rounded bg-[#b91c1c] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#991b1b]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Generate Test
              </button>
            )}
          </div>
        </div>

        {/* Generate Test Modal */}
        {pyqModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Generate test"
            onClick={() => !generatingPyq && setPyqModalOpen(false)}
            className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0f172a]/35 p-4 backdrop-blur-[4px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-[500px] flex-col overflow-hidden rounded-[10px] border border-white/75 bg-white/92 shadow-2xl ring-1 ring-[#cbd5e1] backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#e2e8f0] bg-white/60 px-5 py-3.5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Generate {testKind === "pyq" ? "PYQ" : "Practice"} Test</span>
                  </div>
                  <p className="mt-0.5 text-[13px] font-semibold text-[#111827]">
                    {selected.title}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={generatingPyq}
                  onClick={() => setPyqModalOpen(false)}
                  className="rounded p-1 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4 text-[12.5px]">
                {pyqAccess.loading ? (
                  <div className="flex items-center gap-2 rounded border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 text-[#64748b]">
                    <Loader2 className="h-4 w-4 animate-spin text-[#1e3a8a]" />
                    <span>Checking generation access...</span>
                  </div>
                ) : pyqAccess.canUseSiteKey ? (
                  <div className="rounded border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-2 text-[#166534]">
                    Approved account — uses the ExamNotes key and saves globally for all signed-in learners.
                  </div>
                ) : pyqAccess.hasOwnKey ? (
                  <div className="rounded border border-[#bfdbfe] bg-[#eff6ff] px-3 py-2 text-[#1e3a8a]">
                    Uses your personal Gemini API key ({pyqAccess.keyMask}). Saved globally for all signed-in learners.
                  </div>
                ) : (
                  <div className="space-y-2 rounded border border-[#fde68a] bg-[#fffbeb] px-3 py-2.5 text-[#78350f]">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>Permission or personal API key required</span>
                    </div>
                    <p className="text-[12px]">
                      Ask an admin for generator access, or add your own Gemini API key in Account settings.
                    </p>
                    <Link
                      href="/account"
                      className="inline-flex items-center rounded bg-[#1e3a8a] px-3 py-1 text-[11.5px] font-semibold text-white hover:bg-[#172e6e]"
                    >
                      Add Key in Account
                    </Link>
                  </div>
                )}

                {/* Question Type */}
                <div>
                  <div className="mb-1.5 font-semibold text-[#334155]">Question Type</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setTestKind("pyq")}
                      className={`rounded border px-3 py-2 text-left transition ${
                        testKind === "pyq"
                          ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                          : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#b91c1c]/60"
                      }`}
                    >
                      <div className="font-bold">PYQ</div>
                      <div className="text-[10.5px] opacity-80">Previous Year Questions</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTestKind("practice")}
                      className={`rounded border px-3 py-2 text-left transition ${
                        testKind === "practice"
                          ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a]"
                          : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a]/60"
                      }`}
                    >
                      <div className="font-bold">Practice</div>
                      <div className="text-[10.5px] opacity-80">Normal Mock MCQs</div>
                    </button>
                  </div>
                </div>

                {/* Scope */}
                <div>
                  <div className="mb-1.5 font-semibold text-[#334155]">Generation Scope</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: "subject", label: "Subject-wise" },
                        { id: "chapter", label: "Chapter-wise" },
                        { id: "exam", label: "Exam-wise" },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setGenScope(s.id);
                          if (s.id === "chapter" && subjectChapters.length > 0 && !selectedChapterId) {
                            setSelectedChapterId(subjectChapters[0].id);
                          }
                        }}
                        className={`rounded border py-1.5 text-[12px] font-semibold transition ${
                          genScope === s.id
                            ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                            : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a]"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chapter Picker (only for Chapter-wise) */}
                {genScope === "chapter" && (
                  <div>
                    <label className="mb-1 block font-semibold text-[#334155]">
                      Select Chapter
                    </label>
                    <select
                      value={selectedChapterId}
                      onChange={(e) => setSelectedChapterId(e.target.value)}
                      className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                    >
                      {subjectChapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          Ch. {ch.chapterNumber}: {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Exam Focus */}
                <div>
                  <label className="mb-1 block font-semibold text-[#334155]">
                    Exam Focus
                  </label>
                  <select
                    value={pyqExam}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPyqExam(val);
                      setDurationOverride("");
                      setPosMarkOverride("");
                      setNegMarkOverride("");
                      if (val === "All" || val === "Custom") {
                        setExamNameInput("");
                      } else {
                        setExamNameInput(val);
                      }
                    }}
                    className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                  >
                    <option value="All">All Exams (UPSC / SSC / RRB / IB / ICRB)</option>
                    {EXAM_GROUPS.map((grp) => (
                      <optgroup key={grp.label} label={grp.label}>
                        {grp.exams.map((ex) => (
                          <option key={ex} value={ex}>
                            {ex}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Custom">Custom Exam...</option>
                  </select>
                </div>

                {/* Exam Name Box synced to selected exam */}
                <div>
                  <label className="mb-1 block font-semibold text-[#334155]">
                    Exam Name{" "}
                    <span className="font-normal text-[#64748b]">
                      (auto-filled, editable)
                    </span>
                  </label>
                  <input
                    type="text"
                    value={examNameInput}
                    onChange={(e) => setExamNameInput(e.target.value)}
                    maxLength={80}
                    placeholder="e.g. ISRO ICRB Scientist/Engineer, IB ACIO Grade-II, SSC CGL Tier-1"
                    className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                  />
                </div>

                {/* Question Count: quick pills + custom input */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="font-semibold text-[#334155]">Number of Questions</span>
                    <span className="text-[11px] text-[#64748b]">Custom: 5–100</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {([10, 15, 20, 25, 30, 50, 100] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPyqCount(n)}
                        className={`min-w-[40px] rounded border px-2 py-1.5 text-[12px] font-bold tabular-nums transition ${
                          clampedPyqCount === n
                            ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                            : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a]"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                    <input
                      type="number"
                      min={5}
                      max={100}
                      value={pyqCount}
                      onChange={(e) => setPyqCount(Number(e.target.value))}
                      aria-label="Custom question count"
                      className="h-8 w-[64px] rounded border border-[#cbd5e1] bg-white px-2 text-center font-mono text-[12.5px] font-bold tabular-nums text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  {clampedPyqCount > 50 && (
                    <p className="mt-1 text-[11px] text-[#64748b]">
                      Large sets (51–100 Qs) run in multiple batches and may take ~30–60s.
                    </p>
                  )}
                </div>

                {/* Timing & Marking (auto-scaled from real exam pattern, editable) */}
                <div className="rounded border border-[#e2e8f0] bg-[#f8fafc] p-3">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#334155]">Timing &amp; Marking</span>
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-semibold text-[#1e3a8a]">
                        Total: {formatMark(previewMaxMarks)} Marks
                      </span>
                      {hasTimingOverride && (
                        <button
                          type="button"
                          onClick={() => {
                            setDurationOverride("");
                            setPosMarkOverride("");
                            setNegMarkOverride("");
                          }}
                          className="inline-flex items-center gap-0.5 font-semibold text-[#b91c1c] hover:underline"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#475569]">
                        Time (min)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={360}
                        value={durationOverride !== "" ? durationOverride : String(examTiming.durationMinutes)}
                        onChange={(e) => setDurationOverride(e.target.value)}
                        className="h-8 w-full rounded border border-[#cbd5e1] bg-white px-2 text-center font-mono text-[12px] font-bold tabular-nums text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#166534]">
                        + Marks / Q
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        min={0.25}
                        max={10}
                        value={posMarkOverride !== "" ? posMarkOverride : String(examTiming.positiveMark)}
                        onChange={(e) => setPosMarkOverride(e.target.value)}
                        className="h-8 w-full rounded border border-[#cbd5e1] bg-white px-2 text-center font-mono text-[12px] font-bold tabular-nums text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#b91c1c]">
                        − Negative / Q
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        max={5}
                        value={negMarkOverride !== "" ? negMarkOverride : String(examTiming.negativeMark)}
                        onChange={(e) => setNegMarkOverride(e.target.value)}
                        className="h-8 w-full rounded border border-[#cbd5e1] bg-white px-2 text-center font-mono text-[12px] font-bold tabular-nums text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                      />
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#64748b]">
                    {examTiming.isMatched ? (
                      <>
                        Scaled from <strong>{examTiming.label}</strong> ({examTiming.totalQuestions} Q /{" "}
                        {examTiming.totalMinutes} min → {examTiming.minutesPerQuestion} min/Q).
                      </>
                    ) : (
                      <>
                        Default ratio ({examTiming.totalQuestions} Q / {examTiming.totalMinutes} min →{" "}
                        {examTiming.minutesPerQuestion} min/Q). Select an exam above for its real pattern.
                      </>
                    )}
                  </p>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-[#334155]">
                  <input
                    type="checkbox"
                    checked={pyqIncludeBn}
                    onChange={(e) => setPyqIncludeBn(e.target.checked)}
                    className="h-4 w-4 accent-[#b91c1c]"
                  />
                  <span>Include Bengali (বাংলা) translation</span>
                </label>

                <p className="text-[11.5px] text-[#64748b]">
                  Automatically checked against existing questions so at least 70% are new before
                  saving globally under{" "}
                  <strong>
                    {testKind === "pyq"
                      ? "PYPs → PYQ"
                      : genScope === "chapter"
                      ? "Mock Tests → Chapter Test"
                      : "Mock Tests → Subject Test"}
                  </strong>
                  .
                </p>

                {pyqMsg && (
                  <div
                    className={`rounded border px-3 py-2 text-[12px] ${
                      pyqMsg.ok
                        ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]"
                        : "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]"
                    }`}
                  >
                    {pyqMsg.text}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#e2e8f0] bg-white/60 px-5 py-3">
                <button
                  type="button"
                  disabled={generatingPyq}
                  onClick={() => setPyqModalOpen(false)}
                  className="rounded border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#334155]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={generatingPyq || !pyqAccess.canGenerate}
                  onClick={() => void handleGeneratePyq()}
                  className="inline-flex items-center gap-1.5 rounded bg-[#b91c1c] px-4 py-1.5 text-[12px] font-semibold text-white transition hover:bg-[#991b1b] disabled:opacity-50"
                >
                  {generatingPyq ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>{generatingPyq ? "Generating..." : "Generate & Save"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab-wise Test List */}
        <div className="space-y-3">
          {topupMsg && (
            <div
              className={`flex items-center justify-between gap-3 rounded border px-3.5 py-2.5 text-[12.5px] ${
                topupMsg.ok
                  ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]"
                  : "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]"
              }`}
            >
              <span>{topupMsg.text}</span>
              <button
                type="button"
                onClick={() => setTopupMsg(null)}
                className="rounded p-0.5 hover:bg-black/5"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[15.5px] font-bold text-[#111827]">
              {selected.title} — All Tests ({selected.tests.length})
            </h3>
            <div className="flex items-center gap-2 text-[12px] font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode("mock");
                  setCategory("");
                }}
                className={`rounded-full px-3.5 py-1 transition ${
                  effectiveMode === "mock"
                    ? "bg-[#1e3a8a] text-white"
                    : "border border-[#cbd5e1] bg-white text-[#475569]"
                }`}
              >
                Mock Tests
              </button>
              {hasPyp && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("pyp");
                    setCategory("");
                  }}
                  className={`rounded-full px-3.5 py-1 transition ${
                    effectiveMode === "pyp"
                      ? "bg-[#1e3a8a] text-white"
                      : "border border-[#cbd5e1] bg-white text-[#475569]"
                  }`}
                >
                  PYPs
                </button>
              )}
            </div>
          </div>

          <div className="rounded-md border border-[#cbd5e1] bg-white">
            <div className="flex items-center gap-1 overflow-x-auto border-b border-[#cbd5e1] px-4 text-[12.5px] font-semibold">
              {categories.map((cat) => {
                const count = modeTests.filter((t) => t.category === cat).length;
                if (count === 0) return null;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`shrink-0 border-b-2 px-3 py-3 transition ${
                      activeCat === cat
                        ? "border-[#1e3a8a] text-[#1e3a8a]"
                        : "border-transparent text-[#64748b] hover:text-[#111827]"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[#e2e8f0]">
              {visibleTests.map((t) => {
                const userCnt = testCounts[t.id]?.uniqueUsers ?? 0;
                const isUpcoming =
                  Boolean(t.availableAt) &&
                  new Date(t.availableAt!).getTime() > Date.now();
                const availLabel = t.availableAt
                  ? new Date(t.availableAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "";

                return (
                  <div
                    key={t.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-[#f8fafc]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {t.free && (
                          <span className="rounded bg-[#16a34a] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            FREE
                          </span>
                        )}
                        {isUpcoming && (
                          <span className="rounded bg-[#fef2f2] px-1.5 py-0.5 text-[10px] font-bold text-[#b91c1c]">
                            UPCOMING
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-bold text-[#111827]">
                          {t.title}
                        </span>
                        {userCnt > 0 && (
                          <span className="text-[11.5px] text-[#64748b]">
                            • {userCnt} Users
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-[12px] text-[#64748b]">
                        <span>
                          {t.targetCount && t.questionCount < t.targetCount ? (
                            <span className="font-semibold text-[#b45309]">
                              {t.questionCount} / {t.targetCount} Questions
                            </span>
                          ) : (
                            `${t.questionCount} Questions`
                          )}
                        </span>
                        <span>{formatMark(t.maxMarks)} Marks</span>
                        <span>{t.durationMinutes} Mins</span>
                        {t.isGenerated && (t.positiveMark != null || t.negativeMark != null) && (
                          <span className="text-[11.5px] text-[#475569]">
                            +{formatMark(t.positiveMark ?? 1)} / −{formatMark(t.negativeMark ?? 0.25)}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px]">
                        <span className="text-[#1e3a8a]">
                          {t.languages.join(", ")}
                        </span>
                        {isUpcoming && (
                          <span className="text-[#64748b]">
                            Available on {availLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {!isUpcoming && !t.locked && t.isGenerated && t.questionCount < 100 && (
                        <>
                          {t.targetCount && t.questionCount < t.targetCount ? (
                            <button
                              type="button"
                              disabled={topupTestId !== null}
                              onClick={() => void handleTopupPyq(t)}
                              className="inline-flex h-8 items-center gap-1.5 rounded border border-[#b91c1c] bg-white px-3 text-[12px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2] disabled:opacity-50"
                            >
                              {topupTestId === t.id ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Plus className="h-3.5 w-3.5" />
                              )}
                              <span>
                                Add Remaining ({t.targetCount - t.questionCount})
                              </span>
                            </button>
                          ) : customAddTestId === t.id ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                min={1}
                                max={100 - t.questionCount}
                                value={customAddCount}
                                onChange={(e) => setCustomAddCount(Number(e.target.value))}
                                aria-label="Questions to add"
                                className="h-8 w-[56px] rounded border border-[#cbd5e1] bg-white px-1.5 text-center font-mono text-[12px] font-bold text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                              />
                              <button
                                type="button"
                                disabled={topupTestId !== null}
                                onClick={() => {
                                  const n = Math.min(
                                    100 - t.questionCount,
                                    Math.max(1, Math.floor(Number(customAddCount) || 1))
                                  );
                                  void handleTopupPyq(t, n);
                                }}
                                className="inline-flex h-8 items-center gap-1 rounded bg-[#b91c1c] px-2.5 text-[11.5px] font-semibold text-white hover:bg-[#991b1b] disabled:opacity-50"
                              >
                                {topupTestId === t.id ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                  "Add"
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => setCustomAddTestId(null)}
                                className="rounded p-1 text-[#64748b] hover:bg-[#f1f5f9]"
                                aria-label="Cancel add questions"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={topupTestId !== null}
                              onClick={() => {
                                const suggested =
                                  t.questionCount < 50
                                    ? 50 - t.questionCount
                                    : 100 - t.questionCount;
                                setCustomAddCount(Math.max(1, Math.min(50, suggested)));
                                setCustomAddTestId(t.id);
                              }}
                              className="inline-flex h-8 items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2.5 text-[11.5px] font-semibold text-[#334155] hover:border-[#b91c1c] hover:text-[#b91c1c] disabled:opacity-50"
                            >
                              <Plus className="h-3 w-3" />
                              <span>Add Qs</span>
                            </button>
                          )}
                        </>
                      )}

                      {isUpcoming ? (
                        <button
                          type="button"
                          disabled
                          className="h-8 rounded border border-[#e2e8f0] bg-[#f8fafc] px-4 text-[12px] font-semibold text-[#94a3b8]"
                        >
                          Available {availLabel}
                        </button>
                      ) : t.locked ? (
                        <button
                          type="button"
                          className="inline-flex h-8 items-center gap-1.5 rounded border border-[#1e3a8a] bg-white px-4 text-[12px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          Unlock Now
                        </button>
                      ) : (
                        <a
                          href={`/tests/${encodeURIComponent(t.id)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center rounded bg-[#1e3a8a] px-4 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
                        >
                          Start Now
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SERIES CARDS GRID (clean flat neutral 1px border — full subject name, no short circle badge)
  const subjectCount = seriesList.filter((s) => s.kind === "subject").length;
  const fullCount = seriesList.filter((s) => s.kind === "full_length").length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
        <button
          type="button"
          onClick={() => setSeriesFilter("all")}
          className={`rounded-full px-3.5 py-1 transition ${
            seriesFilter === "all"
              ? "bg-[#1e3a8a] text-white"
              : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1e3a8a]"
          }`}
        >
          All ({seriesList.length})
        </button>
        {subjectCount > 0 && (
          <button
            type="button"
            onClick={() => setSeriesFilter("subject")}
            className={`rounded-full px-3.5 py-1 transition ${
              seriesFilter === "subject"
                ? "bg-[#1e3a8a] text-white"
                : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1e3a8a]"
            }`}
          >
            Subject Tests ({subjectCount})
          </button>
        )}
        {fullCount > 0 && (
          <button
            type="button"
            onClick={() => setSeriesFilter("full_length")}
            className={`rounded-full px-3.5 py-1 transition ${
              seriesFilter === "full_length"
                ? "bg-[#b91c1c] text-white"
                : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#b91c1c]"
            }`}
          >
            Full-Length Tests ({fullCount})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredSeries.map((s) => {
          const freeCount = s.tests.filter((t) => t.free).length;
          const users = s.tests.reduce(
            (sum, t) => sum + (testCounts[t.id]?.uniqueUsers ?? 0),
            0
          );
          const bullets = [
            s.counts.chapter > 0 ? `${s.counts.chapter} Chapter Test` : null,
            s.counts.subject > 0 ? `${s.counts.subject} Subject Test` : null,
            s.counts.full > 0 ? `${s.counts.full} Full Length Test` : null,
            s.counts.pyq > 0 ? `${s.counts.pyq} PYQ Test` : null,
            s.counts.pyst > 0 ? `${s.counts.pyst} PYST Test` : null,
          ]
            .filter(Boolean)
            .slice(0, 4);

          return (
            <div
              key={s.id}
              className="flex flex-col justify-between rounded-md border border-[#cbd5e1] bg-white p-5 transition hover:border-[#94a3b8] hover:shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                      s.kind === "full_length"
                        ? "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-[#f8fafc] text-[#1e3a8a]"
                    }`}
                  >
                    {getSeriesBadgeLabel(s)}
                  </span>
                  {users > 0 && (
                    <span className="rounded bg-[#f8fafc] px-2 py-0.5 text-[11.5px] font-medium text-[#475569]">
                      {users} Users
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-[15.5px] font-bold leading-snug text-[#111827]">
                  {s.title}
                </h3>

                <div className="mt-1.5 text-[12.5px] text-[#475569]">
                  <strong className="text-[#111827]">
                    {s.tests.length} Total{" "}
                    {s.tests.length === 1 ? "Test" : "Tests"}
                  </strong>
                  {freeCount > 0 && (
                    <>
                      <span className="mx-1.5 text-[#cbd5e1]">|</span>
                      <span className="font-semibold text-[#16a34a]">
                        {freeCount} Free {freeCount === 1 ? "Test" : "Tests"}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-2.5 border-y border-[#f1f5f9] py-2 text-[12px] text-[#1e3a8a]">
                  {s.languages.join(", ")}
                </div>

                <ul className="mt-3 space-y-1.5 text-[12.5px] text-[#475569]">
                  {bullets.map((b, i) => (
                    <li key={`${b}-${i}`}>• {b}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedId(s.id);
                  setMode("mock");
                  setCategory("");
                }}
                className="mt-5 h-9 w-full rounded bg-[#1e3a8a] text-[12.5px] font-semibold text-white hover:bg-[#172e6e]"
              >
                View Test Series
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
