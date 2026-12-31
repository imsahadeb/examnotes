"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  Flag,
  Info,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  X,
  XCircle,
} from "lucide-react";

type QStatus =
  | "not_visited"
  | "not_answered"
  | "answered"
  | "marked"
  | "answered_marked";

interface SafeQuestion {
  id: string;
  sectionIndex: number;
  sectionName: string;
  questionNumber: number;
  question: string;
  options: string[];
  bnQuestion?: string;
  bnOptions?: string[];
  examTag?: string;
}

interface TestMeta {
  id: string;
  title: string;
  subtitle: string;
  examTag: string;
  questionCount: number;
  maxMarks: number;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
}

interface SectionSummaryRow {
  section: string;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  score: number;
  negativeMarks: number;
  accuracy: number;
  timeSpentSec: number;
}

interface LeaderboardRow {
  rank: number;
  userName: string;
  score: number;
  maxMarks: number;
  accuracy: number;
  timeSpentSec: number;
  isCurrentUser: boolean;
}

interface SolutionRow {
  id: string;
  questionNumber: number;
  sectionIndex: number;
  sectionName: string;
  question: string;
  options: string[];
  bnQuestion?: string;
  bnOptions?: string[];
  correctIndex: number;
  selectedIndex: number | null;
  isCorrect: boolean;
  isAttempted: boolean;
  explanation: string;
  bnExplanation?: string;
  chapterTitle: string;
  timeSpentSec?: number;
}

interface SubmitResult {
  attemptId: string;
  testTitle: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  score: number;
  negativeMarks: number;
  maxMarks: number;
  accuracy: number;
  timeSpentSec: number;
  durationSec: number;
  rank: number;
  totalParticipants: number;
  percentile: number;
  sectionSummary: SectionSummaryRow[];
  leaderboard: LeaderboardRow[];
  solutions: SolutionRow[];
}

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function fmtShortTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

type SolFilterKey = "all" | "answered" | "not_answered" | "correct" | "incorrect";
const ALL_SOL_FILTERS: SolFilterKey[] = [
  "all",
  "answered",
  "not_answered",
  "correct",
  "incorrect",
];

export function CbtExamClient({ testId }: { testId: string }) {
  const [stage, setStage] = useState<
    "loading" | "error" | "instructions" | "exam" | "analysis" | "solutions"
  >("loading");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [meta, setMeta] = useState<TestMeta | null>(null);
  const [sections, setSections] = useState<{ name: string; count: number }[]>([]);
  const [questions, setQuestions] = useState<SafeQuestion[]>([]);

  // Pre-exam controls
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large" | "xlarge">("medium");
  const [declared, setDeclared] = useState(false);

  // Live exam state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [paletteOpen, setPaletteOpen] = useState(true);
  const [questionInfoOpen, setQuestionInfoOpen] = useState(true);
  const [instructionsModalOpen, setInstructionsModalOpen] = useState(false);
  const [paperModalOpen, setPaperModalOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [timeLeftSec, setTimeLeftSec] = useState(0);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const sectionTimesRef = useRef<Record<string, number>>({});
  const questionTimesRef = useRef<Record<string, number>>({});
  const startTimeRef = useRef<number>(0);

  // Analysis & Solutions state
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [analysisSecIdx, setAnalysisSecIdx] = useState(0);
  const [solIdx, setSolIdx] = useState(0);
  const [solExpanded, setSolExpanded] = useState(true);
  const [reattemptMode, setReattemptMode] = useState(false);
  const [reattemptAnswers, setReattemptAnswers] = useState<Record<string, number>>({});
  const [solFilterOpen, setSolFilterOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<Set<SolFilterKey>>(
    () => new Set(ALL_SOL_FILTERS)
  );
  const [pendingFilters, setPendingFilters] = useState<Set<SolFilterKey>>(
    () => new Set(ALL_SOL_FILTERS)
  );
  const [speedOpen, setSpeedOpen] = useState(true);
  const [solPaperOpen, setSolPaperOpen] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  function toggleFullscreen() {
    if (typeof document === "undefined") return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch(`/api/tests/${encodeURIComponent(testId)}`);
        if (!res.ok) {
          setErrorMsg("Test not found or unavailable.");
          setStage("error");
          return;
        }
        const data = (await res.json()) as {
          meta: TestMeta;
          sections: { name: string; count: number }[];
          questions: SafeQuestion[];
        };
        setMeta(data.meta);
        setSections(data.sections);
        setQuestions(data.questions);
        setTimeLeftSec(data.meta.durationMinutes * 60);
        setStage("instructions");
      } catch {
        setErrorMsg("Network error while loading test.");
        setStage("error");
      }
    })();
  }, [testId]);

  const submitTest = useCallback(async () => {
    if (!meta || submitting) return;
    setSubmitting(true);
    setSubmitModalOpen(false);
    const elapsed = Math.max(
      1,
      Math.min(
        meta.durationMinutes * 60,
        Math.round((Date.now() - startTimeRef.current) / 1000)
      )
    );
    try {
      const res = await fetch("/api/tests/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testId: meta.id,
          answers,
          sectionTimes: sectionTimesRef.current,
          questionTimes: questionTimesRef.current,
          timeSpentSec: elapsed,
        }),
      });
      if (!res.ok) {
        setErrorMsg("Could not submit your test. Please try again.");
        setSubmitting(false);
        return;
      }
      const data = (await res.json()) as SubmitResult;
      setResult(data);
      setAnalysisSecIdx(0);
      setSolIdx(0);
      setSolExpanded(true);
      setReattemptMode(false);
      setReattemptAnswers({});
      setAppliedFilters(new Set(ALL_SOL_FILTERS));
      setPendingFilters(new Set(ALL_SOL_FILTERS));
      setStage("analysis");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrorMsg("Network error during submission.");
    } finally {
      setSubmitting(false);
    }
  }, [meta, answers, submitting]);

  // Countdown + per-section time tracking
  useEffect(() => {
    if (stage !== "exam" || !meta || paused) return;
    const timer = setInterval(() => {
      const activeQ = questions[currentIdx];
      if (activeQ) {
        const k = String(activeQ.sectionIndex);
        sectionTimesRef.current[k] = (sectionTimesRef.current[k] ?? 0) + 1;
        questionTimesRef.current[activeQ.id] =
          (questionTimesRef.current[activeQ.id] ?? 0) + 1;
      }
      setTimeLeftSec((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          void submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [stage, meta, questions, currentIdx, paused, submitTest]);

  function startExam() {
    if (!questions.length || !meta) return;
    setAnswers({});
    setMarked({});
    setVisited({ [questions[0].id]: true });
    setCurrentIdx(0);
    setTimeLeftSec(meta.durationMinutes * 60);
    sectionTimesRef.current = {};
    questionTimesRef.current = {};
    startTimeRef.current = Date.now();
    setStage("exam");
  }

  function goToQuestion(idx: number) {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIdx(idx);
    const q = questions[idx];
    setVisited((prev) => (prev[q.id] ? prev : { ...prev, [q.id]: true }));
  }

  function getStatus(q: SafeQuestion): QStatus {
    const hasAns = Object.prototype.hasOwnProperty.call(answers, q.id);
    const isMarked = Boolean(marked[q.id]);
    const isVis = Boolean(visited[q.id]);
    if (hasAns && isMarked) return "answered_marked";
    if (isMarked) return "marked";
    if (hasAns) return "answered";
    if (isVis) return "not_answered";
    return "not_visited";
  }

  function statusClass(st: QStatus): string {
    switch (st) {
      case "answered":
        return "bg-[#2563eb] text-white border-[#2563eb]";
      case "marked":
        return "bg-[#fbbf24] text-white border-[#f59e0b]";
      case "answered_marked":
        return "bg-[#2563eb] text-white border-[#f59e0b] ring-1 ring-[#f59e0b]";
      case "not_answered":
        return "bg-[#cbd5e1] text-white border-[#cbd5e1]";
      default:
        return "bg-white text-[#475569] border-[#e2e8f0]";
    }
  }

  const currentQ = questions[currentIdx];
  const activeSecIdx = currentQ?.sectionIndex ?? 0;

  const sectionSummaryPreview = useMemo(() => {
    return sections.map((sec, sIdx) => {
      const sq = questions.filter((q) => q.sectionIndex === sIdx);
      const attempted = sq.filter((q) =>
        Object.prototype.hasOwnProperty.call(answers, q.id)
      ).length;
      const notVisited = sq.filter((q) => !visited[q.id]).length;
      const skipped = sq.length - attempted - notVisited;
      return {
        name: sec.name,
        total: sq.length,
        attempted,
        skipped: Math.max(0, skipped),
        notVisited,
      };
    });
  }, [sections, questions, answers, visited]);

  if (stage === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fafc]">
        <div className="text-center">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#1e3a8a]" />
          <div className="mt-2 text-[13px] text-[#64748b]">Preparing exam paper...</div>
        </div>
      </div>
    );
  }

  if (stage === "error" || !meta) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] p-4">
        <div className="max-w-md border border-[#cbd5e1] bg-white p-6 text-center">
          <p className="text-[14px] font-semibold text-[#b91c1c]">
            {errorMsg || "Could not load test."}
          </p>
          <Link
            href="/progress"
            className="mt-4 inline-flex h-9 items-center rounded bg-[#1e3a8a] px-4 text-[12.5px] font-semibold text-white"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 1: INSTRUCTIONS
  // =========================================================================
  if (stage === "instructions") {
    return (
      <div className="flex min-h-screen flex-col bg-[#f8fafc]">
        <header className="flex items-center justify-between border-b border-[#cbd5e1] bg-white px-5 py-3">
          <div className="text-[14px] font-bold text-[#111827]">
            Instructions — <span className="text-[#1e3a8a]">{meta.title}</span>
          </div>
          <Link
            href="/progress"
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#64748b] hover:text-[#1e3a8a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit
          </Link>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
          <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e8f0] pb-4">
              <div>
                <h1 className="text-[20px] font-bold text-[#111827]">{meta.title}</h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[12.5px] text-[#475569]">
                  <span>
                    Total Questions:{" "}
                    <strong className="text-[#111827]">{meta.questionCount}</strong>
                  </span>
                  <span>
                    Max Marks:{" "}
                    <strong className="text-[#111827]">{meta.maxMarks}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#64748b]" />
                    Duration:{" "}
                    <strong className="text-[#111827]">
                      {meta.durationMinutes} mins
                    </strong>
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[12px]">
                <label className="text-[#64748b]">Default Language:</label>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as "en" | "bn")}
                  className="h-8 rounded border border-[#cbd5e1] bg-white px-2 font-semibold text-[#111827]"
                >
                  <option value="en">English</option>
                  <option value="bn">বাংলা</option>
                </select>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse border border-[#cbd5e1] text-left text-[12.5px]">
                <thead className="bg-[#f8fafc] text-[#334155]">
                  <tr>
                    <th className="border border-[#cbd5e1] px-3 py-2">#</th>
                    <th className="border border-[#cbd5e1] px-3 py-2">Section</th>
                    <th className="border border-[#cbd5e1] px-3 py-2 text-center">Questions</th>
                    <th className="border border-[#cbd5e1] px-3 py-2 text-center">Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {sections.map((s, i) => (
                    <tr key={s.name}>
                      <td className="border border-[#cbd5e1] px-3 py-2">{i + 1}</td>
                      <td className="border border-[#cbd5e1] px-3 py-2 font-medium">{s.name}</td>
                      <td className="border border-[#cbd5e1] px-3 py-2 text-center">{s.count}</td>
                      <td className="border border-[#cbd5e1] px-3 py-2 text-center">
                        {s.count * meta.positiveMark}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#f8fafc] font-bold">
                    <td className="border border-[#cbd5e1] px-3 py-2" colSpan={2}>
                      Total ({meta.durationMinutes} mins)
                    </td>
                    <td className="border border-[#cbd5e1] px-3 py-2 text-center">
                      {meta.questionCount}
                    </td>
                    <td className="border border-[#cbd5e1] px-3 py-2 text-center">
                      {meta.maxMarks}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 space-y-2 text-[13px] leading-relaxed text-[#334155]">
              <div className="font-bold text-[#111827]">Marking Scheme &amp; Legend</div>
              <p>
                • Correct Answer:{" "}
                <strong className="text-[#166534]">+{meta.positiveMark} mark</strong>{" "}
                · Wrong Answer:{" "}
                <strong className="text-[#b91c1c]">-{meta.negativeMark} negative</strong>{" "}
                · Unattempted: <strong>0</strong>.
              </p>
              <p>• The countdown timer auto-submits the test when it reaches 00:00:00.</p>
              <div className="mt-3 grid grid-cols-1 gap-2 rounded border border-[#e2e8f0] bg-[#f8fafc] p-3 text-[12px] sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-5 w-5 rounded border border-[#cbd5e1] bg-white" />
                  Not visited yet
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-5 w-5 rounded border border-[#fca5a5] bg-[#fee2e2]" />
                  Visited, not answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-5 w-5 rounded bg-[#1e3a8a]" />
                  Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-5 w-5 rounded border border-[#f59e0b] bg-[#fef3c7]" />
                  Marked for review (not answered)
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <span className="inline-block h-5 w-5 rounded bg-[#1e3a8a] ring-2 ring-[#f59e0b]" />
                  Answered &amp; Marked for Review (considered for evaluation)
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#e2e8f0] pt-4">
              <label className="flex cursor-pointer items-start gap-2.5 text-[12.5px] text-[#334155]">
                <input
                  type="checkbox"
                  checked={declared}
                  onChange={(e) => setDeclared(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#1e3a8a]"
                />
                <span>
                  I have read and understood the instructions and marking scheme. I am ready to begin the timed mock test.
                </span>
              </label>

              <div className="mt-4 flex items-center justify-between gap-3">
                <Link
                  href="/progress"
                  className="inline-flex h-9 items-center rounded border border-[#cbd5e1] bg-white px-4 text-[12.5px] font-semibold text-[#475569]"
                >
                  Cancel
                </Link>
                <button
                  type="button"
                  disabled={!declared}
                  onClick={startExam}
                  className="inline-flex h-9 items-center rounded bg-[#b91c1c] px-5 text-[13px] font-semibold text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  I am ready to begin
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // =========================================================================
  // STAGE 2: LIVE CBT EXAM PLAYER (Adda247-style layout)
  // =========================================================================
  if (stage === "exam" && currentQ) {
    const qText =
      lang === "bn" && currentQ.bnQuestion ? currentQ.bnQuestion : currentQ.question;
    const qOpts =
      lang === "bn" && currentQ.bnOptions && currentQ.bnOptions.length === currentQ.options.length
        ? currentQ.bnOptions
        : currentQ.options;
    const sectionQuestions = questions
      .map((q, idx) => ({ q, idx }))
      .filter((x) => x.q.sectionIndex === activeSecIdx);

    const secCounts = {
      answered: 0,
      not_answered: 0,
      marked: 0,
      answered_marked: 0,
      not_visited: 0,
    };
    for (const { q } of sectionQuestions) {
      secCounts[getStatus(q)] += 1;
    }

    return (
      <div className="flex h-screen flex-col overflow-hidden bg-white">
        {/* Clean Adda247-style Top Header */}
        <header className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[#e5e7eb] bg-white px-5">
          <div className="min-w-0 truncate text-[14.5px] font-bold text-[#111827]">
            {meta.title}
          </div>
          <div className="flex shrink-0 items-center gap-4 text-[12px] text-[#475569]">
            <label className="hidden items-center gap-1.5 sm:inline-flex">
              <span>Text Size:</span>
              <select
                value={fontSize}
                onChange={(e) =>
                  setFontSize(e.target.value as "small" | "medium" | "large" | "xlarge")
                }
                className="h-7 rounded border border-[#d1d5db] bg-white px-2 text-[12px] font-medium text-[#111827] focus:outline-none"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="xlarge">Extra Large</option>
              </select>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <span className="hidden sm:inline">Language:</span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as "en" | "bn")}
                className="h-7 rounded border border-[#d1d5db] bg-white px-2 text-[12px] font-semibold uppercase text-[#111827] focus:outline-none"
              >
                <option value="en">ENGLISH</option>
                <option value="bn">বাংলা</option>
              </select>
            </label>
            <span
              className={`text-[13px] font-medium tracking-[0.01em] tabular-nums ${
                timeLeftSec <= 300 ? "font-semibold text-[#dc2626]" : "text-[#111827]"
              }`}
            >
              Time Left: {fmtClock(timeLeftSec)}
            </span>
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen" : "Full Window"}
              aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d1d5db] bg-white text-[#334155] hover:border-[#2563eb] hover:text-[#2563eb]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* Main Body */}
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          {/* Question Pane */}
          <div className="relative flex min-w-0 flex-1 flex-col bg-white">
            {/* Sectional Pills + View Instructions */}
            <div className="flex shrink-0 items-center justify-between gap-3 px-6 py-3">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
                {sections.map((sec, idx) => (
                  <button
                    key={sec.name}
                    type="button"
                    onClick={() => {
                      const first = questions.findIndex((q) => q.sectionIndex === idx);
                      if (first !== -1) goToQuestion(first);
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-3.5 py-2 text-[12px] font-semibold transition ${
                      activeSecIdx === idx
                        ? "bg-[#2563eb] text-white"
                        : "bg-[#eff6ff] text-[#334155] hover:bg-[#dbeafe]"
                    }`}
                  >
                    <span className="max-w-[140px] truncate">{sec.name}</span>
                    <Info className="h-3.5 w-3.5 opacity-80" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setInstructionsModalOpen(true)}
                className="hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-[#111827] hover:text-[#2563eb] sm:inline-flex"
              >
                View Instructions
                <Info className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Question Number & Marks Chips */}
            <div className="flex shrink-0 items-center gap-2 px-6 pb-3 pt-1 text-[12px]">
              <span className="rounded bg-[#f1f5f9] px-2 py-0.5 font-mono font-bold text-[#334155]">
                {currentQ.questionNumber}
              </span>
              <span className="rounded bg-[#dcfce7] px-2 py-0.5 font-mono font-semibold text-[#15803d]">
                +{meta.positiveMark}
              </span>
              <span className="rounded bg-[#fee2e2] px-2 py-0.5 font-mono font-semibold text-[#dc2626]">
                -{meta.negativeMark}
              </span>
              {currentQ.examTag && (
                <span className="rounded bg-[#f8fafc] px-2 py-0.5 text-[11px] text-[#64748b]">
                  {currentQ.examTag}
                </span>
              )}
            </div>

            {/* Question Text + Soft Full-Width Options */}
            <div className="flex-1 overflow-y-auto px-6 py-2">
              <div
                className={`leading-relaxed text-[#1f2937] ${
                  fontSize === "small"
                    ? "text-[13.5px]"
                    : fontSize === "large"
                    ? "text-[17px]"
                    : fontSize === "xlarge"
                    ? "text-[19px]"
                    : "text-[15px]"
                }`}
              >
                {qText}
              </div>

              <div className="mt-5 space-y-2.5">
                {qOpts.map((opt, oIdx) => {
                  const selected = answers[currentQ.id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))
                      }
                      className={`flex w-full items-center gap-3 rounded-md border px-4 py-3 text-left transition ${
                        fontSize === "small"
                          ? "text-[12.5px]"
                          : fontSize === "large"
                          ? "text-[15.5px]"
                          : fontSize === "xlarge"
                          ? "text-[17.5px]"
                          : "text-[13.5px]"
                      } ${
                        selected
                          ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1e3a8a]"
                          : "border-[#e5e7eb] bg-[#f9fafb] text-[#1f2937] hover:border-[#cbd5e1] hover:bg-[#f3f4f6]"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#2563eb] bg-[#2563eb]"
                            : "border-[#9ca3af] bg-white"
                        }`}
                      >
                        {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floating edge handle to collapse/expand palette */}
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              aria-label={paletteOpen ? "Collapse question palette" : "Open question palette"}
              className="hidden md:flex absolute right-0 top-1/2 z-20 h-11 w-5 -translate-y-1/2 items-center justify-center rounded-l border border-r-0 border-[#cbd5e1] bg-white text-[#334155] shadow-sm hover:bg-[#f8fafc]"
            >
              {paletteOpen ? (
                <ChevronRight className="h-3.5 w-3.5" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Bottom Action Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#e5e7eb] bg-white px-5 py-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => alert("Question flagged for review.")}
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-[#fca5a5] bg-white px-3 text-[12px] font-semibold text-[#dc2626] hover:bg-[#fef2f2]"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Report
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMarked((prev) => ({ ...prev, [currentQ.id]: true }));
                    if (currentIdx < questions.length - 1) goToQuestion(currentIdx + 1);
                  }}
                  className="inline-flex h-8 items-center rounded border border-[#93c5fd] bg-white px-3.5 text-[12px] font-semibold text-[#2563eb] hover:bg-[#eff6ff]"
                >
                  Mark for review and next
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[currentQ.id];
                      return next;
                    });
                    setMarked((prev) => {
                      const next = { ...prev };
                      delete next[currentQ.id];
                      return next;
                    });
                  }}
                  className="h-8 rounded border border-[#e5e7eb] bg-white px-3.5 text-[12px] font-medium text-[#64748b] hover:bg-[#f8fafc] hover:text-[#111827]"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaused(true)}
                  aria-label="Pause exam"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#fecaca] bg-[#fff1f2] text-[#e11d48] hover:bg-[#ffe4e6]"
                >
                  <Pause className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (currentIdx < questions.length - 1) goToQuestion(currentIdx + 1);
                    else setSubmitModalOpen(true);
                  }}
                  className="h-8 rounded bg-[#f43f5e] px-5 text-[12.5px] font-semibold text-white transition hover:bg-[#e11d48]"
                >
                  Save and Next
                </button>
              </div>
            </div>
          </div>

          {/* Right Question Palette */}
          {paletteOpen && (
            <aside className="hidden w-[276px] shrink-0 flex-col border-l border-[#e5e7eb] bg-white md:flex">
              <div className="px-5 pb-3 pt-4">
                <div className="text-[15px] font-semibold text-[#111827]">
                  {sections[activeSecIdx]?.name}
                </div>
                <div className="mt-2.5 text-[12px] text-[#64748b]">
                  Choose a Question
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-4">
                <div className="grid grid-cols-5 gap-3">
                  {sectionQuestions.map(({ q, idx }) => {
                    const st = getStatus(q);
                    const isActive = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToQuestion(idx)}
                        className={`h-9 w-9 rounded-md border text-[13px] font-medium tabular-nums transition ${
                          isActive
                            ? "border-[#22c55e] bg-white text-[#15803d]"
                            : statusClass(st)
                        }`}
                      >
                        {q.questionNumber}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Collapsible Question Info */}
              <div className="border-t border-[#e5e7eb] px-4 py-2">
                <button
                  type="button"
                  onClick={() => setQuestionInfoOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-1 text-[12px] font-semibold text-[#334155]"
                >
                  <span>Question Info</span>
                  {questionInfoOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                {questionInfoOpen && (
                  <div className="grid grid-cols-2 gap-1.5 pb-2 pt-1 text-[11px] text-[#475569]">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#2563eb]" />
                      Answered ({secCounts.answered})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm border border-[#cbd5e1] bg-[#f1f5f9]" />
                      Skipped ({secCounts.not_answered})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm border border-[#f59e0b] bg-[#fef3c7]" />
                      Marked ({secCounts.marked + secCounts.answered_marked})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm border border-[#cbd5e1] bg-white" />
                      Unvisited ({secCounts.not_visited})
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2 border-t border-[#e5e7eb] px-4 py-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaperModalOpen(true)}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#2563eb] hover:bg-[#eff6ff]"
                  >
                    Question Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextSec = activeSecIdx + 1;
                      if (nextSec < sections.length) {
                        const first = questions.findIndex((q) => q.sectionIndex === nextSec);
                        if (first !== -1) goToQuestion(first);
                      } else {
                        setSubmitModalOpen(true);
                      }
                    }}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#2563eb] hover:bg-[#eff6ff]"
                  >
                    Submit Section
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="h-9 w-full rounded bg-[#2563eb] text-[12.5px] font-semibold text-white hover:bg-[#1d4ed8]"
                >
                  Submit Test
                </button>
              </div>
            </aside>
          )}
        </div>

        {/* Paused Overlay */}
        {paused && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm border border-[#cbd5e1] bg-white p-6 text-center shadow-xl">
              <h2 className="text-[17px] font-bold text-[#111827]">Test Paused</h2>
              <p className="mt-1 text-[13px] text-[#64748b]">
                Your timer is paused at{" "}
                <strong className="font-mono text-[#111827]">{fmtClock(timeLeftSec)}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded bg-[#2563eb] px-5 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
              >
                <Play className="h-3.5 w-3.5" /> Resume Test
              </button>
            </div>
          </div>
        )}

        {/* Full Adda247-style View Instructions Modal */}
        {instructionsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setInstructionsModalOpen(false)} />
            <div className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col rounded-md border border-[#e2e8f0] bg-white shadow-2xl">
              <div className="flex shrink-0 items-center justify-between border-b border-[#f1f5f9] px-6 py-3">
                <span className="text-[13px] font-semibold text-[#ef4444]">
                  Note the timer is running. Kindly close instruction page to attend the questions.
                </span>
                <button
                  type="button"
                  onClick={() => setInstructionsModalOpen(false)}
                  aria-label="Close instructions"
                  className="rounded p-1 text-[#475569] hover:bg-[#f1f5f9]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] px-6 py-3 text-[12.5px] text-[#334155]">
                <div className="flex flex-wrap items-center gap-3">
                  <span>
                    Total Questions{" "}
                    <span className="ml-1 rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#111827]">
                      {meta.questionCount}
                    </span>
                  </span>
                  <span className="text-[#cbd5e1]">|</span>
                  <span>
                    Maximum Marks{" "}
                    <span className="ml-1 rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#111827]">
                      {meta.maxMarks}
                    </span>
                  </span>
                  <span className="text-[#cbd5e1]">|</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#64748b]" />
                    Duration{" "}
                    <span className="ml-1 rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#111827]">
                      {meta.durationMinutes} mins
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[12px]">
                  <span className="text-[#64748b]">Text Size:</span>
                  <span className="rounded border border-[#d1d5db] px-2 py-0.5 font-medium capitalize text-[#111827]">
                    {fontSize}
                  </span>
                  <span className="ml-1 text-[#64748b]">Language:</span>
                  <span className="rounded border border-[#d1d5db] px-2 py-0.5 font-semibold text-[#111827]">
                    {lang === "bn" ? "বাংলা" : "ENGLISH"}
                  </span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5 text-[13px] leading-relaxed text-[#334155]">
                <h2 className="text-[16px] font-bold text-[#111827]">
                  Please read the instructions carefully
                </h2>
                <div className="mt-3 font-bold text-[#111827]">General Instructions:</div>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5">
                  <li>Total duration of examination is {meta.durationMinutes} minutes.</li>
                  <li>
                    The countdown timer in the top right corner displays the remaining time. When the timer reaches zero, the examination will auto-submit.
                  </li>
                  <li>The Question Palette on the right shows the status of each question:</li>
                </ol>

                <div className="mt-3 divide-y divide-[#f1f5f9] rounded border border-[#e5e7eb] text-[12.5px]">
                  <div className="flex items-center gap-4 px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#e2e8f0] bg-white text-[11px] text-[#475569]">1</span>
                    <span>You have not visited the question yet.</span>
                  </div>
                  <div className="flex items-center gap-4 bg-[#f8fafc] px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#cbd5e1] text-[11px] text-white">2</span>
                    <span>You have not answered the question.</span>
                  </div>
                  <div className="flex items-center gap-4 px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#2563eb] text-[11px] text-white">3</span>
                    <span>You have answered the question.</span>
                  </div>
                  <div className="flex items-center gap-4 bg-[#f8fafc] px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#fbbf24] text-[11px] text-white">4</span>
                    <span>You have NOT answered the question, but have marked it for review.</span>
                  </div>
                  <div className="flex items-center gap-4 px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#2563eb] text-[11px] text-white ring-2 ring-[#f59e0b]">5</span>
                    <span>The question(s) &ldquo;Answered and Marked for Review&rdquo; will be considered for evaluation.</span>
                  </div>
                </div>

                <p className="mt-3 text-[12.5px] text-[#334155]">
                  <span className="text-[#dc2626]">
                    If a question is answered and Marked for Review, your answer for that question will be considered in the evaluation.
                  </span>
                </p>

                <div className="mt-4 font-bold text-[#111827]">Navigating to a Question:</div>
                <ol className="mt-2 list-alpha space-y-1.5 pl-5" style={{ listStyleType: "lower-alpha" }}>
                  <li>Click a question number in the Question Palette to jump directly to that question.</li>
                  <li>Click <strong>Save and Next</strong> to save your answer and move to the next question.</li>
                  <li>Click <strong>Mark for review and next</strong> to flag the question for later review and move forward.</li>
                  <li>Correct Answer: <strong className="text-[#15803d]">+{meta.positiveMark}</strong> · Wrong Answer: <strong className="text-[#dc2626]">-{meta.negativeMark}</strong>.</li>
                </ol>
              </div>

              <div className="flex shrink-0 items-center justify-end border-t border-[#e5e7eb] px-6 py-3">
                <button
                  type="button"
                  onClick={() => setInstructionsModalOpen(false)}
                  className="h-9 rounded bg-[#f43f5e] px-5 text-[12.5px] font-semibold text-white hover:bg-[#e11d48]"
                >
                  Close &amp; Resume
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Question Paper Modal */}
        {paperModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setPaperModalOpen(false)} />
            <div className="relative z-10 flex max-h-[82vh] w-full max-w-3xl flex-col border border-[#cbd5e1] bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-[#e2e8f0] px-5 py-3">
                <h2 className="text-[15px] font-bold text-[#111827]">Question Paper — {sections[activeSecIdx]?.name}</h2>
                <button type="button" onClick={() => setPaperModalOpen(false)} className="p-1 text-[#64748b]">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 divide-y divide-[#e2e8f0] overflow-y-auto px-5">
                {sectionQuestions.map(({ q, idx }) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      goToQuestion(idx);
                      setPaperModalOpen(false);
                    }}
                    className="block w-full py-3 text-left text-[13px] text-[#1f2937] hover:bg-[#f8fafc]"
                  >
                    <span className="font-bold text-[#2563eb]">Q{q.questionNumber}.</span>{" "}
                    {lang === "bn" && q.bnQuestion ? q.bnQuestion : q.question}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Test Summary Modal */}
        {submitModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setSubmitModalOpen(false)} />
            <div className="relative z-10 w-full max-w-lg border border-[#cbd5e1] border-t-2 border-t-[#2563eb] bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-bold text-[#111827]">Test Summary</h2>
                <button type="button" onClick={() => setSubmitModalOpen(false)} className="p-1 text-[#64748b]">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-0.5 text-[12px] text-[#64748b]">Your responses are saved!</p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse border border-[#e2e8f0] text-center text-[12px]">
                  <thead className="bg-[#f8fafc] text-[#475569]">
                    <tr>
                      <th className="border border-[#e2e8f0] px-2.5 py-2 text-left">Section</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Attempted</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Skipped</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Not Visited</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sectionSummaryPreview.map((r) => (
                      <tr key={r.name}>
                        <td className="border border-[#e2e8f0] px-2.5 py-1.5 text-left font-medium">{r.name}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 font-semibold text-[#2563eb]">{r.attempted}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 text-[#dc2626]">{r.skipped}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 text-[#64748b]">{r.notVisited}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 font-bold">{r.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(false)}
                  className="h-9 rounded border border-[#cbd5e1] bg-white px-4 text-[12.5px] font-semibold text-[#475569]"
                >
                  No
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void submitTest()}
                  className="inline-flex h-9 items-center gap-1.5 rounded bg-[#f43f5e] px-5 text-[12.5px] font-semibold text-white hover:bg-[#e11d48] disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Submit Test
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // STAGE 3: POST-TEST ANALYSIS DASHBOARD
  // =========================================================================
  if (stage === "analysis" && result) {
    const activeSec = result.sectionSummary[analysisSecIdx] ?? result.sectionSummary[0];

    return (
      <div className="min-h-screen bg-[#f8fafc] pb-12">
        <header className="border-b border-[#cbd5e1] bg-white px-5 py-3">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <div>
              <Link
                href="/progress"
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1e3a8a] hover:underline"
              >
                <ArrowLeft className="h-3 w-3" /> Back to Dashboard
              </Link>
              <h1 className="text-[19px] font-bold text-[#111827]">{result.testTitle}</h1>
              <p className="text-[12px] text-[#64748b]">
                Total Questions: {result.totalQuestions} · Max Marks: {result.maxMarks} · Time: {fmtClock(result.timeSpentSec)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit Fullscreen" : "Full Window"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#cbd5e1] bg-white text-[#334155] hover:border-[#2563eb] hover:text-[#2563eb]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSolIdx(0);
                  setSolExpanded(true);
                  setStage("solutions");
                }}
                className="h-9 rounded-[3px] border border-[#2563eb] bg-white px-4 text-[12.5px] font-semibold text-[#2563eb] hover:bg-[#eff6ff]"
              >
                View Solutions
              </button>
              <button
                type="button"
                onClick={() => setStage("instructions")}
                className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-[#f43f5e] px-4 text-[12.5px] font-semibold text-white hover:bg-[#e11d48]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Re-Attempt
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto mt-6 max-w-6xl space-y-5 px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Overall Performance Summary */}
            <section className="space-y-4 lg:col-span-2">
              <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748b]">
                      Overall Score
                    </div>
                    <div className="mt-1 text-[28px] font-bold tabular-nums text-[#111827]">
                      {result.score}{" "}
                      <span className="text-[15px] font-medium text-[#64748b]">
                        / {result.maxMarks}
                      </span>
                    </div>
                  </div>
                  <span className="rounded bg-[#b91c1c] px-3 py-1 text-[12px] font-bold text-white">
                    Negative Marks: {result.negativeMarks}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="border border-[#e2e8f0] bg-[#f8fafc] p-3">
                    <div className="text-[11px] font-semibold text-[#64748b]">Your Rank</div>
                    <div className="mt-0.5 text-[18px] font-bold tabular-nums text-[#111827]">
                      {result.rank} <span className="text-[12px] font-normal text-[#64748b]">/ {result.totalParticipants}</span>
                    </div>
                  </div>
                  <div className="border border-[#e2e8f0] bg-[#f8fafc] p-3">
                    <div className="text-[11px] font-semibold text-[#64748b]">Percentile</div>
                    <div className="mt-0.5 text-[18px] font-bold tabular-nums text-[#b91c1c]">
                      {result.percentile}%
                    </div>
                  </div>
                  <div className="border border-[#e2e8f0] bg-[#f8fafc] p-3">
                    <div className="text-[11px] font-semibold text-[#64748b]">Accuracy</div>
                    <div className="mt-0.5 text-[18px] font-bold tabular-nums text-[#1e3a8a]">
                      {result.accuracy}%
                    </div>
                  </div>
                  <div className="border border-[#e2e8f0] bg-[#f8fafc] p-3">
                    <div className="text-[11px] font-semibold text-[#64748b]">Time Spent</div>
                    <div className="mt-0.5 text-[16px] font-bold tabular-nums text-[#111827]">
                      {fmtClock(result.timeSpentSec)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sectional Summary */}
              {activeSec && (
                <div className="border border-[#cbd5e1] bg-white p-5">
                  <h2 className="text-[14px] font-bold text-[#111827]">Sectional Summary</h2>
                  <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-b border-[#e2e8f0] pb-2">
                    {result.sectionSummary.map((s, idx) => (
                      <button
                        key={s.section}
                        type="button"
                        onClick={() => setAnalysisSecIdx(idx)}
                        className={`shrink-0 border-b-2 px-3 py-1.5 text-[12.5px] font-semibold transition ${
                          analysisSecIdx === idx
                            ? "border-[#b91c1c] text-[#b91c1c]"
                            : "border-transparent text-[#64748b] hover:text-[#111827]"
                        }`}
                      >
                        {s.section}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-[13px] sm:grid-cols-4">
                    <div className="border border-[#e2e8f0] p-3">
                      <div className="text-[11px] text-[#64748b]">Score</div>
                      <div className="mt-0.5 font-bold tabular-nums text-[#111827]">
                        {activeSec.score} / {activeSec.total}
                      </div>
                    </div>
                    <div className="border border-[#e2e8f0] p-3">
                      <div className="text-[11px] text-[#64748b]">Correct / Wrong</div>
                      <div className="mt-0.5 font-bold tabular-nums">
                        <span className="text-[#166534]">{activeSec.correct}</span> /{" "}
                        <span className="text-[#b91c1c]">{activeSec.wrong}</span>
                      </div>
                    </div>
                    <div className="border border-[#e2e8f0] p-3">
                      <div className="text-[11px] text-[#64748b]">Accuracy</div>
                      <div className="mt-0.5 font-bold tabular-nums text-[#1e3a8a]">
                        {activeSec.accuracy}%
                      </div>
                    </div>
                    <div className="border border-[#e2e8f0] p-3">
                      <div className="text-[11px] text-[#64748b]">Time Spent</div>
                      <div className="mt-0.5 font-bold tabular-nums text-[#111827]">
                        {fmtClock(activeSec.timeSpentSec)}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Leaderboard */}
            <aside className="border border-[#cbd5e1] bg-white p-5">
              <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-2.5">
                <Trophy className="h-4 w-4 text-[#b91c1c]" />
                <h2 className="text-[14px] font-bold text-[#111827]">Leaderboard</h2>
              </div>
              <div className="mt-2 divide-y divide-[#f1f5f9] text-[12.5px]">
                {result.leaderboard.map((row) => (
                  <div
                    key={`${row.rank}-${row.userName}`}
                    className={`flex items-center justify-between gap-2 py-2 ${
                      row.isCurrentUser ? "font-bold text-[#1e3a8a]" : "text-[#334155]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="w-5 font-mono text-[11.5px] text-[#64748b]">
                        #{row.rank}
                      </span>
                      <span className="truncate">
                        {row.userName} {row.isCurrentUser ? "(You)" : ""}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono tabular-nums">
                      {row.score}/{row.maxMarks}
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }

  // =========================================================================
  // STAGE 4: ADDA247-STYLE INTERACTIVE SOLUTIONS & QUESTION ANALYSIS
  // =========================================================================
  if (stage === "solutions" && result && result.solutions.length > 0) {
    const activeSol = result.solutions[solIdx] ?? result.solutions[0];
    const activeSecIdxSol = activeSol.sectionIndex;
    const secSols = result.solutions
      .map((s, idx) => ({ s, idx }))
      .filter((x) => x.s.sectionIndex === activeSecIdxSol);

    const matchesFilter = (s: SolutionRow): boolean => {
      if (appliedFilters.has("all")) return true;
      if (appliedFilters.has("answered") && s.isAttempted) return true;
      if (appliedFilters.has("not_answered") && !s.isAttempted) return true;
      if (appliedFilters.has("correct") && s.isCorrect) return true;
      if (appliedFilters.has("incorrect") && s.isAttempted && !s.isCorrect) return true;
      return false;
    };

    const filteredSecSols = secSols.filter(({ s }) => matchesFilter(s));
    const secCorrect = secSols.filter(({ s }) => s.isCorrect).length;
    const secWrong = secSols.filter(({ s }) => s.isAttempted && !s.isCorrect).length;
    const secSkipped = secSols.filter(({ s }) => !s.isAttempted).length;
    const avgTimeSec = Math.round(
      result.timeSpentSec / Math.max(1, result.totalQuestions)
    );

    const qText =
      lang === "bn" && activeSol.bnQuestion ? activeSol.bnQuestion : activeSol.question;
    const qOpts =
      lang === "bn" &&
      activeSol.bnOptions &&
      activeSol.bnOptions.length === activeSol.options.length
        ? activeSol.bnOptions
        : activeSol.options;
    const qExp =
      lang === "bn" && activeSol.bnExplanation
        ? activeSol.bnExplanation
        : activeSol.explanation;

    const activeFilterCount = appliedFilters.size;
    const reattemptChoice = reattemptAnswers[activeSol.id];

    const togglePendingFilter = (key: SolFilterKey) => {
      setPendingFilters((prev) => {
        const next = new Set(prev);
        if (key === "all") {
          return next.has("all") ? new Set() : new Set(ALL_SOL_FILTERS);
        }
        if (next.has(key)) next.delete(key);
        else next.add(key);
        const others = ALL_SOL_FILTERS.filter((k) => k !== "all");
        if (others.every((k) => next.has(k))) next.add("all");
        else next.delete("all");
        return next;
      });
    };

    return (
      <div className="flex h-screen flex-col overflow-hidden bg-white">
        {/* Top Bar */}
        <header className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[#e5e7eb] bg-white px-5">
          <div className="min-w-0 truncate text-[14.5px] font-bold text-[#111827]">
            {result.testTitle}
          </div>
          <div className="flex shrink-0 items-center gap-3 text-[12px] text-[#475569]">
            <label className="hidden items-center gap-1.5 sm:inline-flex">
              <span>Text Size:</span>
              <select
                value={fontSize}
                onChange={(e) =>
                  setFontSize(e.target.value as "small" | "medium" | "large" | "xlarge")
                }
                className="h-7 rounded border border-[#d1d5db] bg-white px-2 text-[12px] font-medium text-[#111827]"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="xlarge">Extra Large</option>
              </select>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <span className="hidden sm:inline">Language:</span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as "en" | "bn")}
                className="h-7 rounded border border-[#d1d5db] bg-white px-2 text-[12px] font-semibold uppercase text-[#111827]"
              >
                <option value="en">ENGLISH</option>
                <option value="bn">বাংলা</option>
              </select>
            </label>
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen" : "Full Window"}
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d1d5db] bg-white text-[#334155] hover:border-[#2563eb] hover:text-[#2563eb]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* 2-Column Body */}
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          {/* Left Solutions Pane */}
          <div className="relative flex min-w-0 flex-1 flex-col bg-white">
            {/* Section Pills */}
            <div className="no-scrollbar flex shrink-0 items-center gap-2 overflow-x-auto px-6 py-3">
              {result.sectionSummary.map((sec, idx) => (
                <button
                  key={sec.section}
                  type="button"
                  onClick={() => {
                    const first = result.solutions.findIndex((s) => s.sectionIndex === idx);
                    if (first !== -1) setSolIdx(first);
                  }}
                  className={`shrink-0 rounded-md border px-3.5 py-2 text-[12px] font-semibold transition ${
                    activeSecIdxSol === idx
                      ? "border-[#bfdbfe] bg-[#eff6ff] text-[#2563eb]"
                      : "border-[#e5e7eb] bg-white text-[#475569] hover:bg-[#f8fafc]"
                  }`}
                >
                  <span className="max-w-[140px] truncate">{sec.section}</span>
                </button>
              ))}
            </div>

            {/* Question Meta + Time Spent */}
            <div className="flex shrink-0 flex-wrap items-center gap-2 px-6 pb-3 pt-1 text-[12px]">
              <span className="rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#334155] tabular-nums">
                {activeSol.questionNumber}
              </span>
              <span className="rounded bg-[#dcfce7] px-2 py-0.5 font-semibold text-[#15803d] tabular-nums">
                +{meta.positiveMark}
              </span>
              <span className="rounded bg-[#fee2e2] px-2 py-0.5 font-semibold text-[#dc2626] tabular-nums">
                -{meta.negativeMark}
              </span>
              <span className="text-[#cbd5e1]">|</span>
              <span className="inline-flex items-center gap-1 rounded bg-[#f8fafc] px-2 py-0.5 text-[11.5px] font-medium text-[#334155] tabular-nums">
                <Clock className="h-3 w-3 text-[#64748b]" />
                You {fmtShortTime(activeSol.timeSpentSec ?? 0)}
              </span>
            </div>

            {/* Question, Options & Solution */}
            <div className="flex-1 overflow-y-auto px-6 pb-8 pt-2">
              <div
                className={`leading-relaxed text-[#1f2937] ${
                  fontSize === "small"
                    ? "text-[13.5px]"
                    : fontSize === "large"
                    ? "text-[17px]"
                    : fontSize === "xlarge"
                    ? "text-[19px]"
                    : "text-[15px]"
                }`}
              >
                <span className="font-semibold">Question: </span>
                {qText}
              </div>

              <div className="mt-4 space-y-2.5">
                {qOpts.map((opt, oIdx) => {
                  const isCorrectOpt = oIdx === activeSol.correctIndex;
                  const isUserWrong =
                    !activeSol.isCorrect && oIdx === activeSol.selectedIndex;
                  const isReattemptPick = reattemptChoice === oIdx;

                  let rowStyle =
                    "border-[#e5e7eb] bg-[#f9fafb] text-[#1f2937]";
                  if (reattemptMode) {
                    rowStyle = isReattemptPick
                      ? isCorrectOpt
                        ? "border-[#22c55e] bg-[#dcfce7] text-[#14532d] font-medium"
                        : "border-[#ef4444] bg-[#fee2e2] text-[#7f1d1d]"
                      : "border-[#e5e7eb] bg-[#f9fafb] text-[#1f2937] hover:bg-[#f3f4f6]";
                  } else if (isCorrectOpt) {
                    rowStyle =
                      "border-[#86efac] bg-[#dcfce7] text-[#14532d] font-medium";
                  } else if (isUserWrong) {
                    rowStyle =
                      "border-[#fca5a5] bg-[#fee2e2] text-[#991b1b] font-medium";
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={!reattemptMode}
                      onClick={() => {
                        if (!reattemptMode) return;
                        setReattemptAnswers((prev) => ({
                          ...prev,
                          [activeSol.id]: oIdx,
                        }));
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-md border px-4 py-3 text-left transition ${
                        fontSize === "small"
                          ? "text-[12.5px]"
                          : fontSize === "large"
                          ? "text-[15.5px]"
                          : fontSize === "xlarge"
                          ? "text-[17.5px]"
                          : "text-[13.5px]"
                      } ${rowStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11.5px] font-bold ${
                            !reattemptMode && isCorrectOpt
                              ? "bg-[#16a34a] text-white"
                              : !reattemptMode && isUserWrong
                              ? "bg-[#ef4444] text-white"
                              : "border border-[#cbd5e1] bg-white text-[#475569]"
                          }`}
                        >
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{opt}</span>
                      </span>

                      {!reattemptMode && isCorrectOpt && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#15803d]">
                          Correct Answer
                          <CheckCircle2 className="h-4 w-4 text-[#16a34a]" />
                        </span>
                      )}
                      {!reattemptMode && isUserWrong && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#dc2626]">
                          Your Answer
                          <XCircle className="h-4 w-4 text-[#ef4444]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {!reattemptMode && !activeSol.isAttempted && (
                <p className="mt-3 text-[12px] font-medium text-[#ef4444]">
                  *You have not attempted this question
                </p>
              )}

              {/* Collapsible View Solution Panel */}
              {(!reattemptMode || reattemptChoice !== undefined) && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setSolExpanded((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1.5 text-[12.5px] font-semibold text-[#2563eb]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Solution
                    {solExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {solExpanded && (
                    <div className="mt-3 space-y-2 border-l-2 border-[#e2e8f0] pl-4 text-[13px] leading-relaxed text-[#334155]">
                      <div>
                        • Correct Answer is{" "}
                        <strong className="text-[#16a34a]">
                          {qOpts[activeSol.correctIndex]}
                        </strong>
                      </div>
                      {activeSol.chapterTitle && (
                        <div className="text-[12px] text-[#64748b]">
                          • Reference Chapter:{" "}
                          <strong className="text-[#1e3a8a]">
                            {activeSol.chapterTitle}
                          </strong>
                        </div>
                      )}
                      {qExp && (
                        <div className="pt-1">
                          <div className="font-bold text-[#111827]">Explanation:</div>
                          <p className="mt-0.5 text-[#334155]">{qExp}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Floating edge collapse tab */}
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              aria-label={paletteOpen ? "Collapse question palette" : "Open question palette"}
              className="hidden md:flex absolute right-0 top-1/2 z-20 h-11 w-5 -translate-y-1/2 items-center justify-center rounded-l border border-r-0 border-[#cbd5e1] bg-white text-[#334155] shadow-sm hover:bg-[#f8fafc]"
            >
              {paletteOpen ? (
                <ChevronRight className="h-3.5 w-3.5" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Bottom Solutions Action Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#e5e7eb] bg-white px-5 py-2.5">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => alert("Question flagged for review.")}
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-[#fca5a5] bg-white px-3 text-[12px] font-semibold text-[#dc2626] hover:bg-[#fef2f2]"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Report
                </button>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium text-[#334155]">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reattemptMode}
                    onClick={() => {
                      setReattemptMode((v) => !v);
                      setReattemptAnswers({});
                    }}
                    className={`relative h-5 w-9 rounded-full transition ${
                      reattemptMode ? "bg-[#2563eb]" : "bg-[#cbd5e1]"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${
                        reattemptMode ? "left-4" : "left-0.5"
                      }`}
                    />
                  </button>
                  <span>Re-attempt mode</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSolPaperOpen(true)}
                  className="h-8 rounded border border-[#93c5fd] bg-white px-3.5 text-[12px] font-semibold text-[#2563eb] hover:bg-[#eff6ff]"
                >
                  Test Summary
                </button>
                <button
                  type="button"
                  onClick={() => setStage("analysis")}
                  className="h-8 rounded bg-[#f43f5e] px-4 text-[12.5px] font-semibold text-white hover:bg-[#e11d48]"
                >
                  Go to Analysis
                </button>
              </div>
            </div>
          </div>

          {/* Right Question Palette + FILTER Popover */}
          {paletteOpen && (
            <aside className="relative hidden w-[276px] shrink-0 flex-col border-l border-[#e5e7eb] bg-white md:flex">
              <div className="flex items-center justify-between px-5 pb-2 pt-4">
                <div className="truncate text-[14.5px] font-semibold text-[#111827]">
                  {result.sectionSummary[activeSecIdxSol]?.section}
                </div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setPendingFilters(new Set(appliedFilters));
                      setSolFilterOpen((v) => !v);
                    }}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-bold uppercase text-[#334155] hover:bg-[#f1f5f9]"
                  >
                    FILTER
                    <span className="relative inline-flex">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563eb]" />
                      <span className="ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#ef4444] text-[9.5px] font-bold text-white">
                        {activeFilterCount}
                      </span>
                    </span>
                  </button>

                  {solFilterOpen && (
                    <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-[230px] rounded-lg border border-[#e2e8f0] bg-white p-3 shadow-xl">
                      <div className="divide-y divide-[#f1f5f9] text-[12.5px]">
                        {(
                          [
                            ["all", "All", "bg-[#2563eb]", Check],
                            ["answered", "Answered", "bg-[#94a3b8]", Check],
                            ["not_answered", "Not Answered", "bg-[#cbd5e1]", Check],
                            ["correct", "Correct", "bg-[#16a34a]", Check],
                            ["incorrect", "Incorrect", "bg-[#ef4444]", X],
                          ] as const
                        ).map(([key, label, dotBg, IconComp]) => (
                          <label
                            key={key}
                            className="flex cursor-pointer items-center justify-between py-2"
                          >
                            <span className="inline-flex items-center gap-2 text-[#1f2937]">
                              <span
                                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-white ${dotBg}`}
                              >
                                <IconComp className="h-3 w-3" />
                              </span>
                              {label}
                            </span>
                            <input
                              type="checkbox"
                              checked={pendingFilters.has(key)}
                              onChange={() => togglePendingFilter(key)}
                              className="h-4 w-4 accent-[#2563eb]"
                            />
                          </label>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedFilters(new Set(pendingFilters));
                          setSolFilterOpen(false);
                        }}
                        className="mt-2 w-full rounded py-1.5 text-center text-[12.5px] font-semibold text-[#ef4444] hover:bg-[#fef2f2]"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 pb-2 text-[12px] text-[#64748b]">
                Choose a Question
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-4">
                {filteredSecSols.length === 0 ? (
                  <div className="py-8 text-center text-[12px] text-[#94a3b8]">
                    No questions match the active filter.
                  </div>
                ) : (
                  <div className="grid grid-cols-5 gap-3">
                    {filteredSecSols.map(({ s, idx }) => {
                      const isActive = idx === solIdx;
                      const colorCls = s.isCorrect
                        ? "bg-[#16a34a] text-white border-[#16a34a]"
                        : s.isAttempted
                        ? "bg-[#ef4444] text-white border-[#ef4444]"
                        : "bg-[#cbd5e1] text-white border-[#cbd5e1]";
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSolIdx(idx)}
                          className={`h-9 w-9 rounded-md border text-[13px] font-medium tabular-nums transition ${
                            isActive
                              ? "border-[#22c55e] bg-white text-[#15803d] ring-1 ring-[#22c55e]"
                              : colorCls
                          }`}
                        >
                          {s.questionNumber}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Speed Indicator */}
              <div className="border-t border-[#e5e7eb] px-5 py-2">
                <button
                  type="button"
                  onClick={() => setSpeedOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-1 text-[12px] font-semibold text-[#334155]"
                >
                  <span>Speed Indicator</span>
                  {speedOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                {speedOpen && (
                  <div className="flex items-center justify-between pb-2 pt-1 text-[11.5px] text-[#475569] tabular-nums">
                    <span>
                      You:{" "}
                      <strong className="text-[#111827]">
                        {fmtShortTime(activeSol.timeSpentSec ?? 0)}
                      </strong>
                    </span>
                    <span>
                      Avg:{" "}
                      <strong className="text-[#2563eb]">
                        {fmtShortTime(avgTimeSec)}
                      </strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Question Info */}
              <div className="border-t border-[#e5e7eb] px-5 py-2">
                <button
                  type="button"
                  onClick={() => setQuestionInfoOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-1 text-[12px] font-semibold text-[#334155]"
                >
                  <span>Question Info</span>
                  {questionInfoOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                {questionInfoOpen && (
                  <div className="grid grid-cols-2 gap-1.5 pb-2 pt-1 text-[11px] text-[#475569]">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#16a34a]" />
                      Correct ({secCorrect})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#ef4444]" />
                      Incorrect ({secWrong})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#cbd5e1]" />
                      Skipped ({secSkipped})
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Palette Nav Buttons */}
              <div className="space-y-2 border-t border-[#e5e7eb] px-4 py-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSolPaperOpen(true)}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#2563eb] hover:bg-[#eff6ff]"
                  >
                    Question Paper
                  </button>
                  <button
                    type="button"
                    disabled={solIdx <= 0}
                    onClick={() => setSolIdx((i) => Math.max(0, i - 1))}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#2563eb] hover:bg-[#eff6ff] disabled:opacity-40"
                  >
                    Previous
                  </button>
                </div>
                <button
                  type="button"
                  disabled={solIdx >= result.solutions.length - 1}
                  onClick={() =>
                    setSolIdx((i) => Math.min(result.solutions.length - 1, i + 1))
                  }
                  className="h-9 w-full rounded bg-[#2563eb] text-[12.5px] font-semibold text-white hover:bg-[#1d4ed8] disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </aside>
          )}
        </div>

        {/* Solutions Summary Modal */}
        {solPaperOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setSolPaperOpen(false)} />
            <div className="relative z-10 w-full max-w-lg border border-[#cbd5e1] border-t-2 border-t-[#2563eb] bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-bold text-[#111827]">Test Summary</h2>
                <button type="button" onClick={() => setSolPaperOpen(false)} className="p-1 text-[#64748b]">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse border border-[#e2e8f0] text-center text-[12px]">
                  <thead className="bg-[#f8fafc] text-[#475569]">
                    <tr>
                      <th className="border border-[#e2e8f0] px-2.5 py-2 text-left">Section</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Correct</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Wrong</th>
                      <th className="border border-[#e2e8f0] px-2 py-2">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.sectionSummary.map((r) => (
                      <tr key={r.section}>
                        <td className="border border-[#e2e8f0] px-2.5 py-1.5 text-left font-medium">{r.section}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 font-semibold text-[#16a34a]">{r.correct}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 text-[#dc2626]">{r.wrong}</td>
                        <td className="border border-[#e2e8f0] px-2 py-1.5 font-bold">{r.score}/{r.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
