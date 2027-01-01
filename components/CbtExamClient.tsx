"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FormattedQuestionText } from "@/components/FormattedQuestionText";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ExternalLink,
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
  Star,
  Trophy,
  WifiOff,
  X,
  XCircle,
} from "lucide-react";

type QStatus =
  | "not_visited"
  | "not_answered"
  | "answered"
  | "marked"
  | "answered_marked";

type FontSizeKey = "small" | "medium" | "large" | "xlarge";
type SolFilterKey = "all" | "answered" | "not_answered" | "correct" | "incorrect";
type CompareMetricKey = "score" | "accuracy" | "correct" | "incorrect" | "time";

const ALL_SOL_FILTERS: SolFilterKey[] = [
  "all",
  "answered",
  "not_answered",
  "correct",
  "incorrect",
];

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
  examName?: string;
  examYear?: string;
  examShift?: string;
  paperUrl?: string;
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

interface ComparisonMetric {
  score: number;
  accuracy: number;
  correct: number;
  wrong: number;
  timeSpentSec: number;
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
  examTag?: string;
  examName?: string;
  examYear?: string;
  examShift?: string;
  paperUrl?: string;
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
  comparison?: {
    average: ComparisonMetric;
    topper: ComparisonMetric;
  };
  solutions: SolutionRow[];
}

interface DraftPayload {
  testId: string;
  seed: string;
  answers: Record<string, number>;
  marked: Record<string, boolean>;
  visited: Record<string, boolean>;
  currentIdx: number;
  timeLeftSec: number;
  sectionTimes: Record<string, number>;
  questionTimes: Record<string, number>;
  paused: boolean;
  lang: "en" | "bn";
  updatedAt: number;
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

function makeSeed(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function draftStorageKey(testId: string): string {
  return `ir_cbt_draft_v1_${testId}`;
}

function readLocalDraft(testId: string): DraftPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(draftStorageKey(testId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DraftPayload;
    if (!parsed || typeof parsed !== "object" || !parsed.seed) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeLocalDraft(draft: DraftPayload): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(draftStorageKey(draft.testId), JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

function clearLocalDraft(testId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(draftStorageKey(testId));
  } catch {
    // Ignore
  }
}

function Ring({
  pct,
  color,
  track,
  size = 44,
}: {
  pct: number;
  color: string;
  track: string;
  size?: number;
}) {
  const clamped = Math.max(0, Math.min(100, pct));
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (clamped / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0 -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={4} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
      />
    </svg>
  );
}

const AVATAR_BG = [
  "bg-[#dbeafe] text-[#172e6e]",
  "bg-[#dcfce7] text-[#15803d]",
  "bg-[#fef3c7] text-[#b45309]",
  "bg-[#f3e8ff] text-[#7e22ce]",
  "bg-[#fee2e2] text-[#b91c1c]",
];

export function CbtExamClient({ testId }: { testId: string }) {
  const [stage, setStage] = useState<
    "loading" | "error" | "instructions" | "exam" | "analysis" | "solutions"
  >("loading");
  const [instStep, setInstStep] = useState<1 | 2>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [meta, setMeta] = useState<TestMeta | null>(null);
  const [sections, setSections] = useState<{ name: string; count: number }[]>([]);
  const [questions, setQuestions] = useState<SafeQuestion[]>([]);
  const [seed, setSeed] = useState<string>(() => makeSeed());
  const [pendingResumeDraft, setPendingResumeDraft] = useState<DraftPayload | null>(null);

  // Device & network state
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [submitPendingRetry, setSubmitPendingRetry] = useState(false);

  // Pre-exam controls
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [langChosen, setLangChosen] = useState<"" | "en" | "bn">("en");
  const [fontSize, setFontSize] = useState<FontSizeKey>("medium");
  const [declared, setDeclared] = useState(false);

  // Live exam state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [paletteOpen, setPaletteOpen] = useState(true);
  const [questionInfoOpen, setQuestionInfoOpen] = useState(true);
  const [instructionsModalOpen, setInstructionsModalOpen] = useState(false);
  const [paperMode, setPaperMode] = useState(false);
  const [paused, setPaused] = useState(false);
  const [timeLeftSec, setTimeLeftSec] = useState(0);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const sectionTimesRef = useRef<Record<string, number>>({});
  const questionTimesRef = useRef<Record<string, number>>({});
  const startTimeRef = useRef<number>(0);
  const dirtyRef = useRef(false);
  const lastRemoteSyncRef = useRef(0);
  const latestDraftRef = useRef<DraftPayload | null>(null);

  // Analysis & Solutions state
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [analysisSecIdx, setAnalysisSecIdx] = useState(0);
  const [compareMetric, setCompareMetric] = useState<CompareMetricKey>("score");
  const [distScope, setDistScope] = useState<"overall" | number>("overall");
  const [rating, setRating] = useState(0);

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
  const [solSummaryOpen, setSolSummaryOpen] = useState(false);

  // Fullscreen listener
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Online / Offline listener
  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOnline(window.navigator.onLine);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  function toggleFullscreen() {
    if (typeof document === "undefined") return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }

  const fetchPaper = useCallback(
    async (paperSeed: string) => {
      const res = await fetch(
        `/api/tests/${encodeURIComponent(testId)}?seed=${encodeURIComponent(paperSeed)}`
      );
      if (!res.ok) throw new Error("not_found");
      return (await res.json()) as {
        meta: TestMeta;
        sections: { name: string; count: number }[];
        questions: SafeQuestion[];
      };
    },
    [testId]
  );

  // Initial load: fetch paper + check localStorage & DB draft (1 single PK lookup)
  useEffect(() => {
    void (async () => {
      try {
        const localDraft = readLocalDraft(testId);
        let remoteDraft: DraftPayload | null = null;
        if (typeof navigator !== "undefined" && navigator.onLine) {
          try {
            const dRes = await fetch(
              `/api/tests/draft?testId=${encodeURIComponent(testId)}`
            );
            if (dRes.ok) {
              const dJson = (await dRes.json()) as { draft?: DraftPayload | null };
              remoteDraft = dJson.draft ?? null;
            }
          } catch {
            // Non-blocking
          }
        }

        const newest =
          localDraft && remoteDraft
            ? localDraft.updatedAt >= remoteDraft.updatedAt
              ? localDraft
              : remoteDraft
            : localDraft || remoteDraft;

        const initialSeed = newest?.seed || makeSeed();
        const data = await fetchPaper(initialSeed);
        setMeta(data.meta);
        setSections(data.sections);
        setQuestions(data.questions);
        setSeed(initialSeed);
        setTimeLeftSec(data.meta.durationMinutes * 60);

        if (newest && newest.timeLeftSec > 0) {
          setPendingResumeDraft(newest);
        }
        setStage("instructions");
      } catch {
        setErrorMsg("Test not found or unavailable.");
        setStage("error");
      }
    })();
  }, [testId, fetchPaper]);

  const flushRemoteDraft = useCallback(
    (payload: DraftPayload, useBeacon = false) => {
      if (typeof window === "undefined" || !window.navigator.onLine) return;
      const body = JSON.stringify(payload);
      lastRemoteSyncRef.current = Date.now();
      dirtyRef.current = false;
      if (useBeacon && navigator.sendBeacon) {
        try {
          const blob = new Blob([body], { type: "text/plain" });
          navigator.sendBeacon("/api/tests/draft", blob);
          return;
        } catch {
          // Fallback to keepalive fetch
        }
      }
      void fetch("/api/tests/draft", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body,
        keepalive: true,
      }).catch(() => {
        dirtyRef.current = true;
      });
    },
    []
  );

  // Instant localStorage sync on every exam state change (0 DB queries)
  useEffect(() => {
    if (stage !== "exam" || !meta) return;
    const payload: DraftPayload = {
      testId: meta.id,
      seed,
      answers,
      marked,
      visited,
      currentIdx,
      timeLeftSec,
      sectionTimes: sectionTimesRef.current,
      questionTimes: questionTimesRef.current,
      paused,
      lang,
      updatedAt: Date.now(),
    };
    latestDraftRef.current = payload;
    writeLocalDraft(payload);
  }, [stage, meta, seed, answers, marked, visited, currentIdx, timeLeftSec, paused, lang]);

  // Dirty-only 60s heartbeat + beforeunload guard + sendBeacon on tab hide/close
  useEffect(() => {
    if (stage !== "exam") return;

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };

    const onLeave = () => {
      if (latestDraftRef.current && Date.now() - lastRemoteSyncRef.current >= 15_000) {
        flushRemoteDraft(latestDraftRef.current, true);
      }
    };

    const onVisChange = () => {
      if (document.visibilityState === "hidden") onLeave();
    };

    const heartbeat = setInterval(() => {
      if (
        !paused &&
        dirtyRef.current &&
        latestDraftRef.current &&
        window.navigator.onLine &&
        Date.now() - lastRemoteSyncRef.current >= 55_000
      ) {
        flushRemoteDraft(latestDraftRef.current, false);
      }
    }, 60_000);

    window.addEventListener("beforeunload", onBeforeUnload);
    window.addEventListener("pagehide", onLeave);
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      clearInterval(heartbeat);
      window.removeEventListener("beforeunload", onBeforeUnload);
      window.removeEventListener("pagehide", onLeave);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [stage, paused, flushRemoteDraft]);

  const submitTest = useCallback(async () => {
    if (!meta || submitting) return;
    if (typeof window !== "undefined" && !window.navigator.onLine) {
      setSubmitPendingRetry(true);
      setSubmitModalOpen(false);
      return;
    }
    setSubmitting(true);
    setSubmitPendingRetry(false);
    setSubmitModalOpen(false);
    const totalSec = meta.durationMinutes * 60;
    const elapsed = Math.max(1, Math.min(totalSec, totalSec - timeLeftSec));
    try {
      const res = await fetch("/api/tests/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testId: meta.id,
          seed,
          answers,
          sectionTimes: sectionTimesRef.current,
          questionTimes: questionTimesRef.current,
          timeSpentSec: elapsed,
        }),
      });
      if (!res.ok) {
        setSubmitPendingRetry(true);
        setSubmitting(false);
        return;
      }
      const data = (await res.json()) as SubmitResult;
      clearLocalDraft(meta.id);
      setPendingResumeDraft(null);
      setResult(data);
      setAnalysisSecIdx(0);
      setCompareMetric("score");
      setDistScope("overall");
      setSolIdx(0);
      setSolExpanded(true);
      setReattemptMode(false);
      setReattemptAnswers({});
      setAppliedFilters(new Set(ALL_SOL_FILTERS));
      setPendingFilters(new Set(ALL_SOL_FILTERS));
      setPaperMode(false);
      setPaused(false);
      setStage("analysis");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitPendingRetry(true);
    } finally {
      setSubmitting(false);
    }
  }, [meta, seed, answers, timeLeftSec, submitting]);

  // Countdown + per-section & per-question timing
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

  function resumeSavedAttempt() {
    if (!pendingResumeDraft) return;
    const d = pendingResumeDraft;
    setSeed(d.seed);
    setAnswers(d.answers || {});
    setMarked(d.marked || {});
    setVisited(d.visited || {});
    setCurrentIdx(Math.min(Math.max(0, d.currentIdx), Math.max(0, questions.length - 1)));
    setTimeLeftSec(d.timeLeftSec);
    sectionTimesRef.current = { ...(d.sectionTimes || {}) };
    questionTimesRef.current = { ...(d.questionTimes || {}) };
    setLang(d.lang || "en");
    setPaused(Boolean(d.paused));
    setPaperMode(false);
    setPendingResumeDraft(null);
    startTimeRef.current = Date.now();
    setStage("exam");
  }

  async function discardAndStartFresh() {
    clearLocalDraft(testId);
    setPendingResumeDraft(null);
    if (typeof window !== "undefined" && window.navigator.onLine) {
      void fetch(`/api/tests/draft?testId=${encodeURIComponent(testId)}`, {
        method: "DELETE",
      }).catch(() => {});
    }
    const freshSeed = makeSeed();
    try {
      const data = await fetchPaper(freshSeed);
      setMeta(data.meta);
      setSections(data.sections);
      setQuestions(data.questions);
      setSeed(freshSeed);
      setTimeLeftSec(data.meta.durationMinutes * 60);
    } catch {
      // Keep current paper
    }
    setInstStep(1);
    setDeclared(false);
  }

  async function startFreshReattempt() {
    clearLocalDraft(testId);
    const freshSeed = makeSeed();
    try {
      const data = await fetchPaper(freshSeed);
      setMeta(data.meta);
      setSections(data.sections);
      setQuestions(data.questions);
      setSeed(freshSeed);
      setTimeLeftSec(data.meta.durationMinutes * 60);
    } catch {
      // Fallback
    }
    setInstStep(1);
    setDeclared(false);
    setStage("instructions");
  }

  function startExam() {
    if (!questions.length || !meta) return;
    if (langChosen) setLang(langChosen);
    setAnswers({});
    setMarked({});
    setVisited({ [questions[0].id]: true });
    setCurrentIdx(0);
    setTimeLeftSec(meta.durationMinutes * 60);
    sectionTimesRef.current = {};
    questionTimesRef.current = {};
    dirtyRef.current = true;
    setPaused(false);
    setPaperMode(false);
    startTimeRef.current = Date.now();
    setStage("exam");
  }

  function handlePauseToggle(nextPaused: boolean) {
    setPaused(nextPaused);
    if (meta && latestDraftRef.current) {
      const snap: DraftPayload = {
        ...latestDraftRef.current,
        paused: nextPaused,
        updatedAt: Date.now(),
      };
      latestDraftRef.current = snap;
      writeLocalDraft(snap);
      if (nextPaused) flushRemoteDraft(snap, false);
    }
  }

  function goToQuestion(idx: number) {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIdx(idx);
    const q = questions[idx];
    setVisited((prev) => (prev[q.id] ? prev : { ...prev, [q.id]: true }));
    dirtyRef.current = true;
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
        return "bg-[#1e3a8a] text-white border-[#1e3a8a]";
      case "marked":
        return "bg-[#fbbf24] text-white border-[#f59e0b]";
      case "answered_marked":
        return "bg-[#1e3a8a] text-white border-[#f59e0b] ring-1 ring-[#f59e0b]";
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
  // STAGE 1: 2-STEP DETAILED ADDA247-STYLE INSTRUCTIONS
  // =========================================================================
  if (stage === "instructions") {
    return (
      <div className="flex min-h-screen flex-col bg-[#f8fafc]">
        <header className="flex items-center justify-between border-b border-[#cbd5e1] bg-white px-6 py-3">
          <div className="text-[14.5px] font-bold text-[#111827]">
            {instStep === 1 ? "Instructions" : "Other Important Instructions"}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen" : "Full Window"}
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d1d5db] bg-white text-[#334155] hover:border-[#1e3a8a]"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
            <Link
              href="/progress"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#64748b] hover:text-[#1e3a8a]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Exit
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6">
          {pendingResumeDraft && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#93c5fd] bg-[#eff6ff] px-4 py-3 text-[13px] text-[#1e3a8a]">
              <div>
                <strong>Unfinished attempt found!</strong> Saved with{" "}
                <span className="font-semibold tabular-nums">
                  {Object.keys(pendingResumeDraft.answers || {}).length}
                </span>{" "}
                answered and{" "}
                <span className="font-semibold tabular-nums">
                  {fmtClock(pendingResumeDraft.timeLeftSec)}
                </span>{" "}
                left.
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void discardAndStartFresh()}
                  className="h-8 rounded border border-[#cbd5e1] bg-white px-3 text-[12px] font-semibold text-[#475569] hover:border-[#dc2626] hover:text-[#dc2626]"
                >
                  Start Fresh
                </button>
                <button
                  type="button"
                  onClick={resumeSavedAttempt}
                  className="h-8 rounded bg-[#1e3a8a] px-4 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
                >
                  Resume Exam
                </button>
              </div>
            </div>
          )}

          <div className="rounded-md border border-[#cbd5e1] bg-white shadow-sm">
            {/* Title + Meta */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbd5e1] px-6 py-4">
              <div>
                <h1 className="text-[17px] font-bold text-[#111827]">{meta.title}</h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[12.5px] text-[#475569]">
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
              </div>
              <div className="flex items-center gap-3 text-[12px] text-[#475569]">
                <label className="inline-flex items-center gap-1.5">
                  <span>Text Size:</span>
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value as FontSizeKey)}
                    className="h-7 rounded border border-[#d1d5db] bg-white px-2 font-medium text-[#111827]"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                    <option value="xlarge">Extra Large</option>
                  </select>
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <span>Language:</span>
                  <select
                    value={lang}
                    onChange={(e) => {
                      const v = e.target.value as "en" | "bn";
                      setLang(v);
                      setLangChosen(v);
                    }}
                    className="h-7 rounded border border-[#d1d5db] bg-white px-2 font-semibold text-[#111827]"
                  >
                    <option value="en">ENGLISH</option>
                    <option value="bn">বাংলা</option>
                  </select>
                </label>
              </div>
            </div>

            {instStep === 1 ? (
              <div className="max-h-[60vh] overflow-y-auto px-6 py-5 text-[13px] leading-relaxed text-[#334155]">
                <h2 className="text-[15.5px] font-bold text-[#111827]">
                  Please read the instructions carefully
                </h2>
                <div className="mt-3 font-bold text-[#111827]">General Instructions:</div>
                <ol className="mt-2 list-decimal space-y-2 pl-5">
                  <li>Total duration of examination is <strong>{meta.durationMinutes} minutes</strong>.</li>
                  <li>
                    The countdown timer in the top right corner displays the remaining time. When the timer reaches zero, the examination ends automatically.
                  </li>
                  <li>Questions are <strong>randomized on every new attempt</strong> for fair practice.</li>
                  <li>The Question Palette on the right shows the status of each question:</li>
                </ol>

                <div className="mt-3 divide-y divide-[#f1f5f9] rounded border border-[#cbd5e1] text-[12.5px]">
                  <div className="flex items-center gap-4 px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#e2e8f0] bg-white text-[11px] text-[#475569]">1</span>
                    <span>You have not visited the question yet.</span>
                  </div>
                  <div className="flex items-center gap-4 bg-[#f8fafc] px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#cbd5e1] text-[11px] text-white">2</span>
                    <span>You have not answered the question.</span>
                  </div>
                  <div className="flex items-center gap-4 px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1e3a8a] text-[11px] text-white">3</span>
                    <span>You have answered the question.</span>
                  </div>
                  <div className="flex items-center gap-4 bg-[#f8fafc] px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#fbbf24] text-[11px] text-white">4</span>
                    <span>You have NOT answered the question, but have marked it for review.</span>
                  </div>
                  <div className="flex items-center gap-4 px-4 py-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1e3a8a] text-[11px] text-white ring-2 ring-[#f59e0b]">5</span>
                    <span>The question(s) &ldquo;Answered and Marked for Review&rdquo; will be considered for evaluation.</span>
                  </div>
                </div>

                <p className="mt-3 text-[12.5px] text-[#dc2626]">
                  If a question is answered and Marked for Review, your answer for that question will be considered in the evaluation.
                </p>

                <div className="mt-4 space-y-1.5">
                  <p><strong>4.</strong> Click the &ldquo;&gt;&rdquo; arrow beside the Question Palette to maximize the question window.</p>
                  <p><strong>5.</strong> You can switch between <strong>English</strong> and <strong>বাংলা</strong> anytime during the exam from the top-right dropdown.</p>
                  <p><strong>6.</strong> Progress autosaves continuously to your browser and syncs checkpoints to the server when paused or closing the tab.</p>
                </div>

                <div className="mt-5 font-bold text-[#111827]">Navigating to a Question:</div>
                <ol className="mt-2 list-[lower-alpha] space-y-1.5 pl-6">
                  <li>Click a question number in the Question Palette to jump directly to that question.</li>
                  <li>Click <strong>Save and Next</strong> to save your answer and advance.</li>
                  <li>Click <strong>Mark for review and next</strong> to flag the question for later review and advance.</li>
                </ol>

                <div className="mt-5 font-bold text-[#111827]">Answering a Question:</div>
                <ol className="mt-2 list-[lower-alpha] space-y-1.5 pl-6">
                  <li>Select your answer by clicking one of the option rows.</li>
                  <li>Click <strong>Clear Response</strong> to deselect your answer.</li>
                  <li>To change an answer, simply select another option.</li>
                </ol>

                <div className="mt-5 font-bold text-[#111827]">Navigating through Sections:</div>
                <p className="mt-1.5">
                  Sections appear as tabs at the top of the exam screen. You can freely jump between sections anytime during the allotted duration.
                </p>
              </div>
            ) : (
              <div className="px-6 py-5 text-[13px] leading-relaxed text-[#334155]">
                <h2 className="text-[15.5px] font-bold text-[#111827]">
                  Please read the following instructions very carefully:
                </h2>
                <div className="mt-3 overflow-x-auto">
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
                          <td className="border border-[#cbd5e1] px-3 py-2 text-center">{s.count * meta.positiveMark}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-[12.5px]">
                  <li>You have <strong>{meta.durationMinutes} minutes</strong> to complete the test.</li>
                  <li>The test contains a total of <strong>{meta.questionCount} questions</strong> and <strong>{meta.maxMarks} marks</strong>.</li>
                  <li>There is only one correct answer to each question.</li>
                  <li>You will be awarded <strong>+{meta.positiveMark}</strong> for each correct answer.</li>
                  <li>There is a <strong>-{meta.negativeMark}</strong> penalty for each wrong answer.</li>
                  <li>You can change your answer anytime or click <strong>Clear Response</strong>.</li>
                  <li>You can pause cleanly and resume later on the same or another device (when signed in).</li>
                  <li>Do not click <strong>Submit Test</strong> before completing — a submitted attempt cannot be resumed.</li>
                </ol>

                <div className="mt-5 rounded border border-[#cbd5e1] bg-[#f8fafc] p-4">
                  <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
                    <label className="font-semibold text-[#111827]">
                      Choose Your default Language:
                    </label>
                    <select
                      value={langChosen}
                      onChange={(e) => {
                        const v = e.target.value as "" | "en" | "bn";
                        setLangChosen(v);
                        if (v) setLang(v);
                      }}
                      className="h-8 rounded border border-[#cbd5e1] bg-white px-2.5 text-[12.5px] font-semibold"
                    >
                      <option value="">-- Select --</option>
                      <option value="en">ENGLISH</option>
                      <option value="bn">বাংলা</option>
                    </select>
                  </div>
                  <p className="mt-1.5 text-[11.5px] text-[#dc2626]">
                    Please note all questions will appear in your default language. You can switch it anytime later.
                  </p>
                  <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-[12px] text-[#334155]">
                    <input
                      type="checkbox"
                      checked={declared}
                      onChange={(e) => setDeclared(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#1e3a8a]"
                    />
                    <span>
                      I have read and understood the instructions and marking scheme. I am ready to begin this timed exam.
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Footer nav */}
            <div className="flex items-center justify-between border-t border-[#cbd5e1] px-6 py-3.5">
              {instStep === 1 ? (
                <Link
                  href="/progress"
                  className="inline-flex h-9 items-center rounded border border-[#cbd5e1] bg-white px-4 text-[12.5px] font-semibold text-[#475569]"
                >
                  Back
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setInstStep(1)}
                  className="inline-flex h-9 items-center gap-1 rounded border border-[#fca5a5] bg-white px-4 text-[12.5px] font-semibold text-[#dc2626] hover:bg-[#fef2f2]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Previous
                </button>
              )}

              {instStep === 1 ? (
                <button
                  type="button"
                  onClick={() => setInstStep(2)}
                  className="h-9 rounded bg-[#b91c1c] px-6 text-[13px] font-semibold text-white hover:bg-[#991b1b]"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!declared || !langChosen}
                  onClick={startExam}
                  className="h-9 rounded bg-[#1e3a8a] px-6 text-[13px] font-semibold text-white transition hover:bg-[#172e6e] disabled:cursor-not-allowed disabled:bg-[#9ca3af]"
                >
                  I am ready to begin
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // =========================================================================
  // STAGE 2: LIVE CBT EXAM PLAYER (+ INLINE QUESTION PAPER MODE)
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
        {/* Offline / Submit Retry Banner */}
        {(!isOnline || submitPendingRetry) && (
          <div className="flex shrink-0 items-center justify-between gap-3 bg-[#fef3c7] px-5 py-1.5 text-[12px] font-semibold text-[#92400e] border-b border-[#fcd34d]">
            <span className="inline-flex items-center gap-1.5">
              <WifiOff className="h-3.5 w-3.5" />
              {!isOnline
                ? "Network disconnected — your answers are saved safely on this device."
                : "Submission could not reach the server. Please retry."}
            </span>
            {submitPendingRetry && isOnline && (
              <button
                type="button"
                onClick={() => void submitTest()}
                className="rounded bg-[#92400e] px-2.5 py-0.5 text-[11px] font-bold text-white"
              >
                Retry Submit
              </button>
            )}
          </div>
        )}

        {/* Top Header */}
        <header className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[#cbd5e1] bg-white px-5">
          <div className="min-w-0 truncate text-[14.5px] font-bold text-[#111827]">
            {meta.title}
          </div>
          <div className="flex shrink-0 items-center gap-3 text-[12px] text-[#475569]">
            <label className="hidden items-center gap-1.5 sm:inline-flex">
              <span>Text Size:</span>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value as FontSizeKey)}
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
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d1d5db] bg-white text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          <div className="relative flex min-w-0 flex-1 flex-col bg-white">
            {/* Section Pills + View Instructions */}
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
                        ? "bg-[#1e3a8a] text-white"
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
                className="hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-[#111827] hover:text-[#1e3a8a] sm:inline-flex"
              >
                View Instructions
                <Info className="h-3.5 w-3.5" />
              </button>
            </div>

            {paperMode ? (
              /* Inline Question Paper Mode (matches Screenshot 8) */
              <div className="flex-1 divide-y divide-[#e5e7eb] overflow-y-auto px-6 pb-8">
                {sectionQuestions.map(({ q, idx }) => {
                  const pt = lang === "bn" && q.bnQuestion ? q.bnQuestion : q.question;
                  const po =
                    lang === "bn" && q.bnOptions && q.bnOptions.length === q.options.length
                      ? q.bnOptions
                      : q.options;
                  return (
                    <div
                      key={q.id}
                      onClick={() => {
                        goToQuestion(idx);
                        setPaperMode(false);
                      }}
                      className="cursor-pointer py-4 hover:bg-[#f8fafc]"
                    >
                      <div className="text-[12.5px] font-semibold text-[#64748b]">
                        Question: {q.questionNumber}
                      </div>
                      <div className="mt-1 text-[14.5px] font-medium text-[#111827]">
                        {pt}
                      </div>
                      <div className="mt-2 space-y-1 pl-1 text-[13px] text-[#334155]">
                        {po.map((o, i) => (
                          <div key={i}>
                            <span className="mr-2 font-semibold text-[#64748b]">
                              {String.fromCharCode(65 + i)}
                            </span>
                            {o}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Active Question View */
              <>
                <div className="flex shrink-0 items-center gap-2 px-6 pb-3 pt-1 text-[12px]">
                  <span className="rounded bg-[#f1f5f9] px-2 py-0.5 font-semibold text-[#334155] tabular-nums">
                    {currentQ.questionNumber}
                  </span>
                  <span className="rounded bg-[#dcfce7] px-2 py-0.5 font-semibold text-[#15803d] tabular-nums">
                    +{meta.positiveMark}
                  </span>
                  <span className="rounded bg-[#fee2e2] px-2 py-0.5 font-semibold text-[#dc2626] tabular-nums">
                    -{meta.negativeMark}
                  </span>
                  {currentQ.examTag && (
                    <span className="rounded border border-[#cbd5e1] bg-[#f8fafc] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
                      {currentQ.examTag}
                    </span>
                  )}
                  {currentQ.paperUrl && (
                    <a
                      href={currentQ.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Cross-verify this question paper online"
                      className="inline-flex items-center gap-1 rounded border border-[#bfdbfe] bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white"
                    >
                      <span>Verify Paper</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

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
                    <FormattedQuestionText text={qText} />
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {qOpts.map((opt, oIdx) => {
                      const selected = answers[currentQ.id] === oIdx;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }));
                            dirtyRef.current = true;
                          }}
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
                              ? "border-[#1e3a8a] bg-[#eff6ff] font-medium text-[#1e3a8a]"
                              : "border-[#cbd5e1] bg-[#f9fafb] text-[#1f2937] hover:border-[#cbd5e1] hover:bg-[#f3f4f6]"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? "border-[#1e3a8a] bg-[#1e3a8a]"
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
              </>
            )}

            {/* Floating palette collapse handle */}
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              aria-label={paletteOpen ? "Collapse question palette" : "Open question palette"}
              className="hidden md:flex absolute right-0 top-1/2 z-20 h-11 w-5 -translate-y-1/2 items-center justify-center rounded-l border border-r-0 border-[#cbd5e1] bg-white text-[#334155] shadow-sm hover:bg-[#f8fafc]"
            >
              {paletteOpen ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
            </button>

            {/* Bottom Controls */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#cbd5e1] bg-white px-5 py-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {!paperMode && (
                  <button
                    type="button"
                    onClick={() => alert("Question flagged for review.")}
                    className="inline-flex h-8 items-center gap-1.5 rounded border border-[#fca5a5] bg-white px-3 text-[12px] font-semibold text-[#dc2626] hover:bg-[#fef2f2]"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    Report
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMarked((prev) => ({ ...prev, [currentQ.id]: true }));
                    dirtyRef.current = true;
                    if (!paperMode && currentIdx < questions.length - 1) {
                      goToQuestion(currentIdx + 1);
                    }
                  }}
                  className="inline-flex h-8 items-center rounded border border-[#93c5fd] bg-white px-3.5 text-[12px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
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
                    dirtyRef.current = true;
                  }}
                  className="h-8 rounded border border-[#cbd5e1] bg-white px-3.5 text-[12px] font-medium text-[#64748b] hover:bg-[#f8fafc] hover:text-[#111827]"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePauseToggle(true)}
                  aria-label="Pause exam"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#fecaca] bg-[#fff1f2] text-[#991b1b] hover:bg-[#ffe4e6]"
                >
                  <Pause className="h-3.5 w-3.5" />
                </button>
                {paperMode ? (
                  <button
                    type="button"
                    onClick={() => setPaperMode(false)}
                    className="h-8 rounded bg-[#b91c1c] px-5 text-[12.5px] font-semibold text-white hover:bg-[#991b1b]"
                  >
                    Back
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (currentIdx < questions.length - 1) goToQuestion(currentIdx + 1);
                      else setSubmitModalOpen(true);
                    }}
                    className="h-8 rounded bg-[#b91c1c] px-5 text-[12.5px] font-semibold text-white hover:bg-[#991b1b]"
                  >
                    Save and Next
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Question Palette */}
          {paletteOpen && (
            <aside className="hidden w-[276px] shrink-0 flex-col border-l border-[#cbd5e1] bg-white md:flex">
              <div className="px-5 pb-3 pt-4">
                <div className="text-[15px] font-semibold text-[#111827]">
                  {sections[activeSecIdx]?.name}
                </div>
                <div className="mt-2.5 text-[12px] text-[#64748b]">Choose a Question</div>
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
                        onClick={() => {
                          goToQuestion(idx);
                          setPaperMode(false);
                        }}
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

              <div className="border-t border-[#cbd5e1] px-5 py-2">
                <button
                  type="button"
                  onClick={() => setQuestionInfoOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-1 text-[12px] font-semibold text-[#334155]"
                >
                  <span>Question Info</span>
                  {questionInfoOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
                {questionInfoOpen && (
                  <div className="grid grid-cols-2 gap-1.5 pb-2 pt-1 text-[11px] text-[#475569]">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#1e3a8a]" />
                      Answered ({secCounts.answered})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#cbd5e1]" />
                      Skipped ({secCounts.not_answered})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm bg-[#fbbf24]" />
                      Marked ({secCounts.marked + secCounts.answered_marked})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block h-3 w-3 rounded-sm border border-[#cbd5e1] bg-white" />
                      Unvisited ({secCounts.not_visited})
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2 border-t border-[#cbd5e1] px-4 py-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaperMode((v) => !v)}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                  >
                    {paperMode ? "Attempt Mode" : "Question Paper"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextSec = activeSecIdx + 1;
                      if (nextSec < sections.length) {
                        const first = questions.findIndex((q) => q.sectionIndex === nextSec);
                        if (first !== -1) {
                          goToQuestion(first);
                          setPaperMode(false);
                        }
                      } else {
                        setSubmitModalOpen(true);
                      }
                    }}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                  >
                    Submit Section
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="h-9 w-full rounded bg-[#1e3a8a] text-[12.5px] font-semibold text-white hover:bg-[#172e6e]"
                >
                  Submit Test
                </button>
              </div>
            </aside>
          )}
        </div>

        {/* Pure Pause Overlay (saved to DB + localStorage, safe to close or switch device) */}
        {paused && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
            <div className="w-full max-w-sm rounded-md border border-[#cbd5e1] bg-white p-6 text-center shadow-2xl">
              <h2 className="text-[18px] font-bold text-[#111827]">Exam Paused</h2>
              <p className="mt-1.5 text-[13px] text-[#475569]">
                Your timer is stopped at{" "}
                <strong className="tabular-nums text-[#111827]">{fmtClock(timeLeftSec)}</strong>.
                Progress is saved — you can safely close this tab or resume on another device.
              </p>
              <div className="mt-5 flex items-center justify-center gap-2">
                <Link
                  href="/progress"
                  className="inline-flex h-9 items-center rounded border border-[#cbd5e1] bg-white px-4 text-[12.5px] font-semibold text-[#475569]"
                >
                  Save &amp; Exit
                </Link>
                <button
                  type="button"
                  onClick={() => handlePauseToggle(false)}
                  className="inline-flex h-9 items-center gap-1.5 rounded bg-[#1e3a8a] px-5 text-[13px] font-semibold text-white hover:bg-[#172e6e]"
                >
                  <Play className="h-3.5 w-3.5" /> Resume Test
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Instructions Modal */}
        {instructionsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setInstructionsModalOpen(false)} />
            <div className="relative z-10 flex max-h-[85vh] w-full max-w-3xl flex-col rounded-md border border-[#e2e8f0] bg-white shadow-2xl">
              <div className="flex shrink-0 items-center justify-between border-b border-[#f1f5f9] px-6 py-3">
                <span className="text-[12.5px] font-semibold text-[#ef4444]">
                  Note the timer is running. Close this window to resume answering.
                </span>
                <button type="button" onClick={() => setInstructionsModalOpen(false)} className="p-1 text-[#475569]">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-4 text-[13px] leading-relaxed text-[#334155]">
                <p><strong>Duration:</strong> {meta.durationMinutes} mins · <strong>Questions:</strong> {meta.questionCount} · <strong>Marks:</strong> {meta.maxMarks}</p>
                <p className="mt-2"><strong>Marking Scheme:</strong> Correct <strong className="text-[#16a34a]">+{meta.positiveMark}</strong> · Wrong <strong className="text-[#dc2626]">-{meta.negativeMark}</strong></p>
                <p className="mt-2 text-[#dc2626]">Answered &amp; Marked for Review questions ARE evaluated.</p>
                <p className="mt-2">Your progress is continuously saved in this browser and synced to your account when paused or exiting.</p>
              </div>
              <div className="flex justify-end border-t border-[#cbd5e1] px-6 py-3">
                <button
                  type="button"
                  onClick={() => setInstructionsModalOpen(false)}
                  className="h-8 rounded bg-[#b91c1c] px-5 text-[12.5px] font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Test Summary Modal */}
        {submitModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setSubmitModalOpen(false)} />
            <div className="relative z-10 w-full max-w-lg rounded-md border border-[#cbd5e1] bg-white p-5 shadow-xl">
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
                        <td className="border border-[#e2e8f0] px-2 py-1.5 font-semibold text-[#1e3a8a]">{r.attempted}</td>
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
                  className="inline-flex h-9 items-center gap-1.5 rounded bg-[#b91c1c] px-5 text-[12.5px] font-semibold text-white hover:bg-[#991b1b] disabled:opacity-60"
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
  // STAGE 3: ADDA247-STYLE ANALYSIS DASHBOARD
  // =========================================================================
  if (stage === "analysis" && result) {
    const activeSec = result.sectionSummary[analysisSecIdx] ?? result.sectionSummary[0];
    const scorePct = result.maxMarks > 0 ? Math.max(0, (result.score / result.maxMarks) * 100) : 0;
    const rankPct =
      result.totalParticipants > 0
        ? ((result.totalParticipants - result.rank + 1) / result.totalParticipants) * 100
        : 100;
    const timePct = result.durationSec > 0 ? (result.timeSpentSec / result.durationSec) * 100 : 0;

    const avgComp = result.comparison?.average ?? {
      score: result.score,
      accuracy: result.accuracy,
      correct: result.correct,
      wrong: result.wrong,
      timeSpentSec: result.timeSpentSec,
    };
    const topComp = result.comparison?.topper ?? avgComp;

    const compareData: {
      you: number;
      avg: number;
      top: number;
      max: number;
      unit: string;
      format: (v: number) => string;
    } = (() => {
      if (compareMetric === "accuracy") {
        return {
          you: result.accuracy,
          avg: avgComp.accuracy,
          top: topComp.accuracy,
          max: 100,
          unit: "%",
          format: (v) => `${v}%`,
        };
      }
      if (compareMetric === "correct") {
        return {
          you: result.correct,
          avg: avgComp.correct,
          top: topComp.correct,
          max: Math.max(1, result.totalQuestions),
          unit: "Q",
          format: (v) => `${v}`,
        };
      }
      if (compareMetric === "incorrect") {
        return {
          you: result.wrong,
          avg: avgComp.wrong,
          top: topComp.wrong,
          max: Math.max(1, result.totalQuestions, result.wrong, avgComp.wrong, topComp.wrong),
          unit: "Q",
          format: (v) => `${v}`,
        };
      }
      if (compareMetric === "time") {
        return {
          you: result.timeSpentSec,
          avg: avgComp.timeSpentSec,
          top: topComp.timeSpentSec,
          max: Math.max(1, result.durationSec, result.timeSpentSec, avgComp.timeSpentSec, topComp.timeSpentSec),
          unit: "",
          format: (v) => fmtShortTime(v),
        };
      }
      return {
        you: result.score,
        avg: avgComp.score,
        top: topComp.score,
        max: Math.max(1, result.maxMarks),
        unit: "",
        format: (v) => `${v} / ${result.maxMarks}`,
      };
    })();

    const distTarget =
      distScope === "overall"
        ? {
            correct: result.correct,
            wrong: result.wrong,
            unattempted: Math.max(0, result.totalQuestions - result.attempted),
            total: Math.max(1, result.totalQuestions),
          }
        : (() => {
            const s = result.sectionSummary[distScope];
            return {
              correct: s?.correct ?? 0,
              wrong: s?.wrong ?? 0,
              unattempted: Math.max(0, (s?.total ?? 0) - (s?.attempted ?? 0)),
              total: Math.max(1, s?.total ?? 1),
            };
          })();

    const currentLeaderboardEntry = result.leaderboard.find((l) => l.isCurrentUser);

    return (
      <div className="min-h-screen bg-[#f8fafc] pb-12">
        <header className="border-b border-[#cbd5e1] bg-white px-5 py-3.5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <div>
              <Link
                href="/progress"
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1e3a8a] hover:underline"
              >
                <ArrowLeft className="h-3 w-3" /> Back to Dashboard
              </Link>
              <h1 className="text-[20px] font-bold text-[#111827]">{result.testTitle}</h1>
              <p className="text-[12px] text-[#64748b]">
                Total Questions: {result.totalQuestions} · Marks: {result.maxMarks} · Time:{" "}
                {Math.round(result.durationSec / 60)} mins
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit Fullscreen" : "Full Window"}
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a]"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSolIdx(0);
                  setSolExpanded(true);
                  setStage("solutions");
                }}
                className="h-9 rounded border border-[#1e3a8a] bg-white px-4 text-[12.5px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
              >
                View Solutions
              </button>
              <button
                type="button"
                onClick={() => void startFreshReattempt()}
                className="inline-flex h-9 items-center gap-1.5 rounded bg-[#b91c1c] px-4 text-[12.5px] font-semibold text-white hover:bg-[#991b1b]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Re-Attempt
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
            {/* LEFT 2 COLUMNS */}
            <div className="space-y-5 lg:col-span-2">
              {/* Overall Performance Summary */}
              <section className="rounded-lg border border-[#cbd5e1] bg-white p-5">
                <h2 className="text-[15px] font-bold text-[#111827]">
                  Overall Performance Summary
                </h2>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#f0fdf4] px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <Ring pct={scorePct} color="#16a34a" track="#bbf7d0" size={46} />
                    <div>
                      <div className="text-[22px] font-bold tabular-nums text-[#111827]">
                        {result.score}{" "}
                        <span className="text-[14px] font-medium text-[#64748b]">
                          | {result.maxMarks}
                        </span>
                      </div>
                      <div className="text-[11.5px] text-[#475569]">Your Score</div>
                    </div>
                  </div>
                  <span className="rounded bg-[#991b1b] px-3 py-1 text-[12px] font-bold text-white tabular-nums">
                    Negative Marks: {result.negativeMarks}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
                    <Ring pct={rankPct} color="#f59e0b" track="#fde68a" size={38} />
                    <div className="mt-2 text-[17px] font-bold tabular-nums text-[#111827]">
                      {result.rank}{" "}
                      <span className="text-[12px] font-normal text-[#64748b]">
                        | {result.totalParticipants}
                      </span>
                    </div>
                    <div className="text-[11.5px] text-[#64748b]">Your Rank</div>
                  </div>
                  <div className="rounded border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
                    <Ring pct={result.percentile} color="#991b1b" track="#fecdd3" size={38} />
                    <div className="mt-2 text-[17px] font-bold tabular-nums text-[#111827]">
                      {result.percentile}%
                    </div>
                    <div className="text-[11.5px] text-[#64748b]">Percentile</div>
                  </div>
                  <div className="rounded border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
                    <Ring pct={result.accuracy} color="#1e3a8a" track="#bfdbfe" size={38} />
                    <div className="mt-2 text-[17px] font-bold tabular-nums text-[#111827]">
                      {result.accuracy}%
                    </div>
                    <div className="text-[11.5px] text-[#64748b]">Accuracy</div>
                  </div>
                  <div className="rounded border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
                    <Ring pct={timePct} color="#1e3a8a" track="#e2e8f0" size={38} />
                    <div className="mt-2 text-[15px] font-bold tabular-nums text-[#111827]">
                      {fmtClock(result.timeSpentSec)}
                    </div>
                    <div className="text-[11.5px] text-[#64748b]">Time Spent</div>
                  </div>
                </div>
              </section>

              {/* Sectional Summary */}
              {activeSec && (
                <section className="rounded-lg border border-[#cbd5e1] bg-white p-5">
                  <h2 className="text-[15px] font-bold text-[#111827]">Sectional Summary</h2>
                  <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-b border-[#cbd5e1]">
                    {result.sectionSummary.map((s, idx) => (
                      <button
                        key={s.section}
                        type="button"
                        onClick={() => setAnalysisSecIdx(idx)}
                        className={`shrink-0 border-b-2 px-3 py-2 text-[12.5px] font-semibold transition ${
                          analysisSecIdx === idx
                            ? "border-[#991b1b] text-[#991b1b]"
                            : "border-transparent text-[#64748b] hover:text-[#111827]"
                        }`}
                      >
                        {s.section}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#f0fdf4] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Ring
                        pct={activeSec.total > 0 ? Math.max(0, (activeSec.score / activeSec.total) * 100) : 0}
                        color="#16a34a"
                        track="#bbf7d0"
                        size={40}
                      />
                      <div>
                        <div className="text-[18px] font-bold tabular-nums text-[#111827]">
                          {activeSec.score}{" "}
                          <span className="text-[13px] font-normal text-[#64748b]">
                            | {activeSec.total}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#475569]">Section Score</div>
                      </div>
                    </div>
                    <span className="rounded bg-[#991b1b] px-2.5 py-1 text-[11.5px] font-bold text-white">
                      Negative Marks: {activeSec.negativeMarks}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 text-[12.5px]">
                    <div className="rounded-lg bg-[#f8fafc] p-3">
                      <div className="font-bold text-[#16a34a]">{activeSec.correct}</div>
                      <div className="text-[#64748b]">Correct</div>
                    </div>
                    <div className="rounded-lg bg-[#f8fafc] p-3">
                      <div className="font-bold text-[#991b1b]">{activeSec.wrong}</div>
                      <div className="text-[#64748b]">Incorrect</div>
                    </div>
                    <div className="rounded-lg bg-[#f8fafc] p-3">
                      <div className="font-bold text-[#1e3a8a]">{activeSec.accuracy}%</div>
                      <div className="text-[#64748b]">Accuracy</div>
                    </div>
                    <div className="rounded-lg bg-[#f8fafc] p-3">
                      <div className="font-bold tabular-nums text-[#111827]">
                        {fmtClock(activeSec.timeSpentSec)}
                      </div>
                      <div className="text-[#64748b]">Time Spent</div>
                    </div>
                  </div>
                </section>
              )}

              {/* Comparison Chart: You vs Average vs Topper */}
              <section className="rounded-lg border border-[#cbd5e1] bg-white p-5">
                <h2 className="text-[15px] font-bold text-[#111827]">Comparison Chart</h2>
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                  {(
                    [
                      ["score", "Your Score"],
                      ["accuracy", "Accuracy"],
                      ["correct", "Correct"],
                      ["incorrect", "Incorrect"],
                      ["time", "Time Spent"],
                    ] as [CompareMetricKey, string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCompareMetric(key)}
                      className={`shrink-0 rounded-md px-3 py-1.5 text-[12px] font-semibold transition ${
                        compareMetric === key
                          ? "bg-[#eff6ff] text-[#1e3a8a]"
                          : "border border-[#cbd5e1] bg-white text-[#475569] hover:bg-[#f8fafc]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-3 items-end gap-6 border-b border-[#cbd5e1] px-6 pb-2 pt-4">
                  {[
                    { label: "You", value: compareData.you, barColor: "bg-[#1e3a8a]" },
                    { label: "Average", value: compareData.avg, barColor: "bg-[#64748b]" },
                    { label: "Topper", value: compareData.top, barColor: "bg-[#172e6e]" },
                  ].map((col) => {
                    const heightPct = Math.max(
                      6,
                      Math.min(100, (Math.max(0, col.value) / compareData.max) * 100)
                    );
                    return (
                      <div key={col.label} className="flex flex-col items-center">
                        <div className="mb-1.5 text-[12px] font-bold tabular-nums text-[#111827]">
                          {compareData.format(col.value)}
                        </div>
                        <div className="flex h-36 w-full items-end justify-center">
                          <div
                            className={`w-6 rounded-t ${col.barColor} transition-all duration-300`}
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 grid grid-cols-3 gap-6 px-6 text-center text-[12px] font-semibold text-[#475569]">
                  <span>You</span>
                  <span>Average</span>
                  <span>Topper</span>
                </div>
              </section>

              {/* Question Distribution */}
              <section className="rounded-lg border border-[#cbd5e1] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[15px] font-bold text-[#111827]">
                    Question Distribution
                  </h2>
                  <select
                    value={String(distScope)}
                    onChange={(e) =>
                      setDistScope(
                        e.target.value === "overall" ? "overall" : Number(e.target.value)
                      )
                    }
                    className="h-8 rounded border border-[#d1d5db] bg-white px-2.5 text-[12px] font-medium text-[#111827]"
                  >
                    <option value="overall">Overall</option>
                    {result.sectionSummary.map((s, idx) => (
                      <option key={s.section} value={String(idx)}>
                        {s.section}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-[#e5e7eb]">
                  <div
                    className="h-full bg-[#1e3a8a] transition-all"
                    style={{ width: `${(distTarget.correct / distTarget.total) * 100}%` }}
                  />
                  <div
                    className="h-full bg-[#b91c1c] transition-all"
                    style={{ width: `${(distTarget.wrong / distTarget.total) * 100}%` }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12.5px] font-medium text-[#334155]">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1e3a8a] text-[10.5px] font-bold text-white">
                      {distTarget.correct}
                    </span>
                    Correct
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#b91c1c] text-[10.5px] font-bold text-white">
                      {distTarget.wrong}
                    </span>
                    Wrong
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e5e7eb] text-[10.5px] font-bold text-[#475569]">
                      {distTarget.unattempted}
                    </span>
                    Unattempted
                  </span>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN: Rate This Test + Sticky Leaderboard */}
            <aside className="space-y-5 lg:sticky lg:top-6">
              {/* Rate This Test */}
              <div className="rounded-lg border border-[#cbd5e1] bg-white p-5 text-center">
                <h2 className="text-[14.5px] font-bold text-[#111827]">Rate this test</h2>
                <p className="mt-1 text-[12px] text-[#64748b]">
                  How was your experience with this mock paper?
                </p>
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      aria-label={`Rate ${n} stars`}
                      className="p-1 transition hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          rating >= n
                            ? "fill-[#f59e0b] text-[#f59e0b]"
                            : "text-[#cbd5e1]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="mt-2 text-[11.5px] font-semibold text-[#16a34a]">
                    Thanks for rating {rating}/5!
                  </p>
                )}
              </div>

              {/* Leaderboard */}
              <div className="rounded-lg border border-[#cbd5e1] bg-white">
                <div className="flex items-center gap-2 border-b border-[#cbd5e1] px-5 py-3.5">
                  <Trophy className="h-4 w-4 text-[#f59e0b]" />
                  <h2 className="text-[14.5px] font-bold text-[#111827]">Leaderboard</h2>
                </div>
                <div className="divide-y divide-[#f1f5f9] px-4 py-1 text-[12.5px]">
                  {result.leaderboard.map((row, idx) => {
                    const initial = (row.userName || "L").charAt(0).toUpperCase();
                    const bg = AVATAR_BG[idx % AVATAR_BG.length];
                    return (
                      <div
                        key={`${row.rank}-${row.userName}-${idx}`}
                        className={`flex items-center justify-between gap-2 py-2.5 ${
                          row.isCurrentUser ? "font-bold text-[#172e6e]" : "text-[#334155]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="w-4 text-[11px] font-semibold text-[#94a3b8] tabular-nums">
                            {row.rank}
                          </span>
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[12px] font-bold ${bg}`}
                          >
                            {initial}
                          </span>
                          <span className="truncate">{row.userName}</span>
                        </div>
                        <span className="shrink-0 rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[11.5px] font-semibold tabular-nums">
                          {row.score}/{row.maxMarks}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {/* Pinned Your Rank Card */}
                <div className="flex items-center justify-between gap-2 rounded-b-lg border-t border-[#bfdbfe] bg-[#eff6ff] px-4 py-3 text-[12.5px]">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#1e3a8a] text-[12px] font-bold text-white">
                      {(currentLeaderboardEntry?.userName || "Y").charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <div className="font-bold text-[#1e3a8a]">
                        {currentLeaderboardEntry?.userName || "You"}
                      </div>
                      <div className="text-[11px] text-[#1e3a8a]">
                        {result.percentile >= 80
                          ? "Great score! Keep it up."
                          : "Way to go! Keep practicing."}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="rounded border border-[#93c5fd] bg-white px-2 py-0.5 text-[11.5px] font-bold text-[#1e3a8a] tabular-nums">
                      {result.score}/{result.maxMarks}
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-medium text-[#64748b]">
                      Rank: {result.rank}
                    </div>
                  </div>
                </div>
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

    const reattemptChoice = reattemptAnswers[activeSol.id];
    const togglePendingFilter = (key: SolFilterKey) => {
      setPendingFilters((prev) => {
        const next = new Set(prev);
        if (key === "all") return next.has("all") ? new Set() : new Set(ALL_SOL_FILTERS);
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
        <header className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[#cbd5e1] bg-white px-5">
          <div className="min-w-0 truncate text-[14.5px] font-bold text-[#111827]">
            {result.testTitle}
          </div>
          <div className="flex shrink-0 items-center gap-3 text-[12px] text-[#475569]">
            <label className="hidden items-center gap-1.5 sm:inline-flex">
              <span>Text Size:</span>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value as FontSizeKey)}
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
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d1d5db] bg-white text-[#334155] hover:border-[#1e3a8a]"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 overflow-hidden">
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
                      ? "border-[#bfdbfe] bg-[#eff6ff] text-[#1e3a8a]"
                      : "border-[#cbd5e1] bg-white text-[#475569] hover:bg-[#f8fafc]"
                  }`}
                >
                  {sec.section}
                </button>
              ))}
            </div>

            {/* Meta Row */}
            <div className="flex shrink-0 flex-wrap items-center gap-2 px-6 pb-3 pt-1 text-[12.5px]">
              <span className="rounded bg-[#f1f5f9] px-2.5 py-0.5 font-semibold text-[#334155] tabular-nums">
                {activeSol.questionNumber}
              </span>
              <span className="rounded bg-[#dcfce7] px-2.5 py-0.5 font-semibold text-[#15803d] tabular-nums">
                +{meta.positiveMark}
              </span>
              <span className="rounded bg-[#fee2e2] px-2.5 py-0.5 font-semibold text-[#dc2626] tabular-nums">
                -{meta.negativeMark}
              </span>
              <span className="text-[#cbd5e1]">|</span>
              <span className="inline-flex items-center gap-1 rounded bg-[#f8fafc] px-2.5 py-0.5 text-[12px] font-medium text-[#334155] tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#64748b]" />
                You {fmtShortTime(activeSol.timeSpentSec ?? 0)}
              </span>
              <span className="text-[11.5px] text-[#64748b]">
                (Avg {fmtShortTime(avgTimeSec)})
              </span>
            </div>

            {/* Larger, High-Quality Question & Solution Analysis */}
            <div className="flex-1 overflow-y-auto px-6 pb-10 pt-2">
              <div
                className={`font-medium leading-relaxed text-[#111827] ${
                  fontSize === "small"
                    ? "text-[14.5px]"
                    : fontSize === "large"
                    ? "text-[18.5px]"
                    : fontSize === "xlarge"
                    ? "text-[20.5px]"
                    : "text-[16.5px]"
                }`}
              >
                <FormattedQuestionText text={qText} prefix="Question:" />
              </div>

              <div className="mt-5 space-y-3">
                {qOpts.map((opt, oIdx) => {
                  const isCorrectOpt = oIdx === activeSol.correctIndex;
                  const isUserWrong = !activeSol.isCorrect && oIdx === activeSol.selectedIndex;
                  const isPick = reattemptChoice === oIdx;

                  let rowStyle = "border-[#cbd5e1] bg-[#f9fafb] text-[#1f2937]";
                  if (reattemptMode) {
                    rowStyle = isPick
                      ? isCorrectOpt
                        ? "border-[#22c55e] bg-[#dcfce7] text-[#14532d] font-medium"
                        : "border-[#ef4444] bg-[#fee2e2] text-[#7f1d1d]"
                      : "border-[#cbd5e1] bg-[#f9fafb] text-[#1f2937] hover:bg-[#f3f4f6]";
                  } else if (isCorrectOpt) {
                    rowStyle = "border-[#86efac] bg-[#dcfce7] text-[#14532d] font-medium";
                  } else if (isUserWrong) {
                    rowStyle = "border-[#fca5a5] bg-[#fee2e2] text-[#991b1b] font-medium";
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={!reattemptMode}
                      onClick={() => {
                        if (!reattemptMode) return;
                        setReattemptAnswers((prev) => ({ ...prev, [activeSol.id]: oIdx }));
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-md border px-4 py-3.5 text-left transition ${
                        fontSize === "small"
                          ? "text-[13.5px]"
                          : fontSize === "large"
                          ? "text-[16.5px]"
                          : fontSize === "xlarge"
                          ? "text-[18.5px]"
                          : "text-[14.5px]"
                      } ${rowStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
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
                        <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-[#15803d]">
                          Correct Answer <CheckCircle2 className="h-4 w-4 text-[#16a34a]" />
                        </span>
                      )}
                      {!reattemptMode && isUserWrong && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-[#dc2626]">
                          Your Answer <XCircle className="h-4 w-4 text-[#ef4444]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {!reattemptMode && !activeSol.isAttempted && (
                <p className="mt-3 text-[13px] font-medium text-[#ef4444]">
                  *You have not attempted this question
                </p>
              )}

              {(!reattemptMode || reattemptChoice !== undefined) && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setSolExpanded((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded border border-[#bfdbfe] bg-[#eff6ff] px-3.5 py-2 text-[13px] font-semibold text-[#1e3a8a]"
                  >
                    <Eye className="h-4 w-4" />
                    View Solution
                    {solExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {solExpanded && (
                    <div className="mt-3.5 space-y-3 rounded-md border border-[#cbd5e1] bg-[#f8fafc] p-5 text-[14.5px] leading-relaxed text-[#1f2937]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-2.5">
                        <div>
                          • Correct Answer:{" "}
                          <strong className="text-[#15803d]">
                            {String.fromCharCode(65 + activeSol.correctIndex)}. {qOpts[activeSol.correctIndex]}
                          </strong>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {activeSol.examTag && (
                            <span className="rounded border border-[#cbd5e1] bg-[#f8fafc] px-2 py-0.5 text-[11.5px] font-medium text-[#475569]">
                              {activeSol.examTag}
                            </span>
                          )}
                          {activeSol.paperUrl && (
                            <a
                              href={activeSol.paperUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded border border-[#bfdbfe] bg-[#eff6ff] px-2 py-0.5 text-[11.5px] font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white"
                            >
                              <span>Verify Paper</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {activeSol.chapterTitle && (
                            <span className="rounded border border-[#cbd5e1] bg-white px-2.5 py-0.5 text-[12px] font-semibold text-[#1e3a8a]">
                              Chapter: {activeSol.chapterTitle}
                            </span>
                          )}
                        </div>
                      </div>
                      {qExp ? (
                        <div>
                          <div className="font-bold text-[#111827]">Explanation:</div>
                          <p className="mt-1 text-[#334155]">{qExp}</p>
                        </div>
                      ) : (
                        <p className="text-[13px] text-[#64748b]">
                          Review <strong>{activeSol.chapterTitle}</strong> in your Study Dashboard for detailed notes on this topic.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              aria-label="Toggle palette"
              className="hidden md:flex absolute right-0 top-1/2 z-20 h-11 w-5 -translate-y-1/2 items-center justify-center rounded-l border border-r-0 border-[#cbd5e1] bg-white text-[#334155] shadow-sm hover:bg-[#f8fafc]"
            >
              {paletteOpen ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
            </button>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#cbd5e1] bg-white px-5 py-2.5">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => alert("Question flagged for review.")}
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-[#fca5a5] bg-white px-3 text-[12px] font-semibold text-[#dc2626] hover:bg-[#fef2f2]"
                >
                  <Flag className="h-3.5 w-3.5" /> Report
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
                      reattemptMode ? "bg-[#1e3a8a]" : "bg-[#cbd5e1]"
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
                  onClick={() => setSolSummaryOpen(true)}
                  className="h-8 rounded border border-[#93c5fd] bg-white px-3.5 text-[12px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                >
                  Test Summary
                </button>
                <button
                  type="button"
                  onClick={() => setStage("analysis")}
                  className="h-8 rounded bg-[#b91c1c] px-4 text-[12.5px] font-semibold text-white hover:bg-[#991b1b]"
                >
                  Go to Analysis
                </button>
              </div>
            </div>
          </div>

          {paletteOpen && (
            <aside className="relative hidden w-[276px] shrink-0 flex-col border-l border-[#cbd5e1] bg-white md:flex">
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
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#1e3a8a]" />
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#ef4444] text-[9.5px] font-bold text-white">
                      {appliedFilters.size}
                    </span>
                  </button>
                  {solFilterOpen && (
                    <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-[230px] rounded-lg border border-[#e2e8f0] bg-white p-3 shadow-xl">
                      <div className="divide-y divide-[#f1f5f9] text-[12.5px]">
                        {(
                          [
                            ["all", "All", "bg-[#1e3a8a]", Check],
                            ["answered", "Answered", "bg-[#94a3b8]", Check],
                            ["not_answered", "Not Answered", "bg-[#cbd5e1]", Check],
                            ["correct", "Correct", "bg-[#16a34a]", Check],
                            ["incorrect", "Incorrect", "bg-[#ef4444]", X],
                          ] as const
                        ).map(([key, label, dotBg, IconComp]) => (
                          <label key={key} className="flex cursor-pointer items-center justify-between py-2">
                            <span className="inline-flex items-center gap-2 text-[#1f2937]">
                              <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-white ${dotBg}`}>
                                <IconComp className="h-3 w-3" />
                              </span>
                              {label}
                            </span>
                            <input
                              type="checkbox"
                              checked={pendingFilters.has(key)}
                              onChange={() => togglePendingFilter(key)}
                              className="h-4 w-4 accent-[#1e3a8a]"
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

              <div className="px-5 pb-2 text-[12px] text-[#64748b]">Choose a Question</div>
              <div className="flex-1 overflow-y-auto px-5 pb-4">
                {filteredSecSols.length === 0 ? (
                  <div className="py-8 text-center text-[12px] text-[#94a3b8]">
                    No questions match this filter.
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

              <div className="border-t border-[#cbd5e1] px-5 py-2">
                <button
                  type="button"
                  onClick={() => setSpeedOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-1 text-[12px] font-semibold text-[#334155]"
                >
                  <span>Speed Indicator</span>
                  {speedOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
                {speedOpen && (
                  <div className="flex items-center justify-between pb-2 pt-1 text-[11.5px] text-[#475569] tabular-nums">
                    <span>You: <strong className="text-[#111827]">{fmtShortTime(activeSol.timeSpentSec ?? 0)}</strong></span>
                    <span>Avg: <strong className="text-[#1e3a8a]">{fmtShortTime(avgTimeSec)}</strong></span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#cbd5e1] px-5 py-2">
                <button
                  type="button"
                  onClick={() => setQuestionInfoOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-1 text-[12px] font-semibold text-[#334155]"
                >
                  <span>Question Info</span>
                  {questionInfoOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
                {questionInfoOpen && (
                  <div className="grid grid-cols-2 gap-1.5 pb-2 pt-1 text-[11px] text-[#475569]">
                    <div className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-[#16a34a]" />Correct ({secCorrect})</div>
                    <div className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-[#ef4444]" />Incorrect ({secWrong})</div>
                    <div className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-[#cbd5e1]" />Skipped ({secSkipped})</div>
                  </div>
                )}
              </div>

              <div className="space-y-2 border-t border-[#cbd5e1] px-4 py-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSolSummaryOpen(true)}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#1e3a8a]"
                  >
                    Question Paper
                  </button>
                  <button
                    type="button"
                    disabled={solIdx <= 0}
                    onClick={() => setSolIdx((i) => Math.max(0, i - 1))}
                    className="h-8 rounded border border-[#93c5fd] bg-white text-[11.5px] font-semibold text-[#1e3a8a] disabled:opacity-40"
                  >
                    Previous
                  </button>
                </div>
                <button
                  type="button"
                  disabled={solIdx >= result.solutions.length - 1}
                  onClick={() => setSolIdx((i) => Math.min(result.solutions.length - 1, i + 1))}
                  className="h-9 w-full rounded bg-[#1e3a8a] text-[12.5px] font-semibold text-white hover:bg-[#172e6e] disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </aside>
          )}
        </div>

        {solSummaryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/45" onClick={() => setSolSummaryOpen(false)} />
            <div className="relative z-10 w-full max-w-lg rounded-md border border-[#cbd5e1] bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-bold text-[#111827]">Test Summary</h2>
                <button type="button" onClick={() => setSolSummaryOpen(false)} className="p-1 text-[#64748b]">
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
