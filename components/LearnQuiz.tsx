"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, RotateCcw, Volume2, VolumeX, XCircle } from "lucide-react";
import {
  isQuizSoundEnabled,
  playQuizSound,
  readLearnQuizStats,
  resetLearnQuizAttempt,
  saveLearnQuizAttempt,
  setQuizSoundEnabled,
  useLearnQuizStats,
} from "@/lib/learn-tracking";
import type { LearnQuizItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type FilterMode = "all" | "pyq" | "practice";

export interface LearnQuizProps {
  items: LearnQuizItem[];
  /** Optional chapter ID for persistent performance tracking & sync */
  chapterId?: string;
  /** Optional offset when paginated inside Book Mode */
  startNumber?: number;
  /** Optional total question count shown in header when paginated */
  totalCount?: number;
  /** Optional full quiz items for accurate scoring when paginated in Book Mode */
  allItems?: LearnQuizItem[];
  /** Hide filter chips inside compact Book Mode pages */
  compact?: boolean;
}

export function LearnQuiz({
  items,
  chapterId,
  startNumber = 1,
  totalCount,
  allItems,
  compact = false,
}: LearnQuizProps) {
  const quizStatsMap = useLearnQuizStats();
  const [localAnswers, setLocalAnswers] = useState<Record<number, number>>({});
  const [filter, setFilter] = useState<FilterMode>("all");
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    setSoundOn(isQuizSoundEnabled());
  }, []);

  const savedAttempt = chapterId ? quizStatsMap[chapterId] : undefined;
  const answers: Record<number, number> = chapterId
    ? (savedAttempt?.answers ?? localAnswers)
    : localAnswers;

  const hasPyqTag = useMemo(
    () => items.some((q) => q.isPyq || q.examTag),
    [items]
  );
  const pyqCount = useMemo(
    () => items.filter((q) => q.isPyq).length,
    [items]
  );
  const practiceCount = items.length - pyqCount;

  if (!items || items.length === 0) return null;

  const visibleEntries = items
    .map((q, origIdx) => ({ q, origIdx }))
    .filter(({ q }) => {
      if (compact || filter === "all") return true;
      if (filter === "pyq") return Boolean(q.isPyq);
      return !q.isPyq;
    });

  const scoringItems = allItems && allItems.length > 0 ? allItems : items;
  const answeredCount = chapterId
    ? Object.keys(answers).length
    : Object.keys(answers).length;
  const score = scoringItems.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const accuracyPct =
    answeredCount > 0 ? Math.round((score / answeredCount) * 100) : 0;

  const displayTotal = totalCount ?? items.length;

  function handleSelect(origIdx: number, oIdx: number, q: LearnQuizItem) {
    const globalIdx = startNumber - 1 + origIdx;
    const isCorrect = oIdx === q.correctIndex;
    playQuizSound(isCorrect ? "correct" : "wrong");

    if (chapterId) {
      const currentSaved = readLearnQuizStats()[chapterId]?.answers ?? {};
      const nextAnswers: Record<number, number> = {
        ...currentSaved,
        [globalIdx]: oIdx,
      };
      const nextAnswered = Object.keys(nextAnswers).length;
      const nextCorrect = scoringItems.reduce(
        (acc, item, idx) => (nextAnswers[idx] === item.correctIndex ? acc + 1 : acc),
        0
      );
      setLocalAnswers(nextAnswers);
      saveLearnQuizAttempt(chapterId, {
        answers: nextAnswers,
        correct: nextCorrect,
        answered: nextAnswered,
        total: displayTotal,
        updatedAt: Date.now(),
      });
    } else {
      setLocalAnswers((prev) => ({ ...prev, [origIdx]: oIdx }));
    }
  }

  function handleReset() {
    setLocalAnswers({});
    if (chapterId) {
      resetLearnQuizAttempt(chapterId);
    }
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setQuizSoundEnabled(next);
    if (next) playQuizSound("correct");
  }

  return (
    <section
      id={startNumber === 1 ? "quick-quiz" : undefined}
      className={cn(
        compact
          ? "mt-0 border-0 pt-0"
          : "mt-10 scroll-mt-24 border-t border-[#d1d5db] pt-6"
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2
            className="hand-sec"
            style={{ marginTop: 0, marginBottom: 0 }}
          >
            {compact
              ? `PYQs & Practice (${startNumber}–${startNumber + items.length - 1} / ${displayTotal})`
              : `PYQs & Quick Check (${displayTotal} Qs)`}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            title={soundOn ? "Mute quiz sounds" : "Enable quiz sounds"}
            aria-label={soundOn ? "Mute quiz sounds" : "Enable quiz sounds"}
            className={cn(
              "inline-flex items-center gap-1 rounded-[4px] border px-2 py-1 text-[11.5px] font-semibold transition",
              soundOn
                ? "border-[#cbd5e1] bg-white text-[#1e3a8a] hover:border-[#1e3a8a]"
                : "border-[#e2e8f0] bg-[#f8fafc] text-[#94a3b8] hover:text-[#475569]"
            )}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>
          {answeredCount > 0 && (
            <span className="rounded-[4px] border border-[#1e3a8a]/30 bg-[#eff6ff] px-2.5 py-1 text-[12px] font-bold tabular-nums text-[#1e3a8a]">
              Score: {score} / {answeredCount}
              {!compact ? ` · ${accuracyPct}%` : ""}
            </span>
          )}
          {answeredCount > 0 && !compact && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-[4px] border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#475569] transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {!compact && hasPyqTag && pyqCount > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: `All (${items.length})` },
              { id: "pyq", label: `PYQs (${pyqCount})` },
              { id: "practice", label: `Practice (${practiceCount})` },
            ] as const
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilter(chip.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11.5px] font-bold transition",
                filter === chip.id
                  ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                  : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-[#dbeafe]">
        {visibleEntries.map(({ q, origIdx }) => {
          const globalIdx = startNumber - 1 + origIdx;
          const picked = chapterId ? answers[globalIdx] : answers[origIdx];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          const num = startNumber + origIdx;

          return (
            <div
              key={origIdx}
              className={cn(compact ? "py-2.5" : "py-4", "first:pt-0 last:pb-0")}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1 font-bold leading-snug text-[#172e6e]">
                  {num}. {q.question}
                </div>
                {q.examTag &&
                  (q.refUrl ? (
                    <a
                      href={q.refUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title={`View reference: ${q.examTag}`}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-[3px] border px-2 py-0.5 text-[10.5px] font-bold tracking-[0.02em] transition hover:underline",
                        q.isPyq
                          ? "border-[#b91c1c]/40 bg-[#fef2f2] text-[#b91c1c] hover:border-[#b91c1c]"
                          : "border-[#cbd5e1] bg-[#f8fafc] text-[#475569] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                      )}
                    >
                      <span>{q.examTag}</span>
                      <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                    </a>
                  ) : (
                    <span
                      className={cn(
                        "shrink-0 rounded-[3px] border px-2 py-0.5 text-[10.5px] font-bold tracking-[0.02em]",
                        q.isPyq
                          ? "border-[#b91c1c]/40 bg-[#fef2f2] text-[#b91c1c]"
                          : "border-[#cbd5e1] bg-[#f8fafc] text-[#475569]"
                      )}
                    >
                      {q.examTag}
                    </span>
                  ))}
              </div>

              <div
                className={cn(
                  "mt-2 grid gap-1.5",
                  compact ? "grid-cols-1 sm:grid-cols-2" : "sm:grid-cols-2 sm:gap-2"
                )}
              >
                {q.options.map((opt, oIdx) => {
                  const isThisPicked = picked === oIdx;
                  const isThisRight = oIdx === q.correctIndex;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(origIdx, oIdx, q)}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-md border text-left transition",
                        compact ? "px-2.5 py-1.5 text-[0.92em]" : "px-3 py-2",
                        !isAnswered &&
                          "border-[#93c5fd] bg-white/90 text-[#172e6e] hover:border-[#1e3a8a] hover:bg-[#eff6ff]",
                        isAnswered &&
                          isThisRight &&
                          "border-emerald-400 bg-emerald-50 font-semibold text-[#047857]",
                        isAnswered &&
                          isThisPicked &&
                          !isThisRight &&
                          "border-red-400 bg-red-50 text-[#b91c1c]",
                        isAnswered &&
                          !isThisRight &&
                          !isThisPicked &&
                          "border-[#e2e8f0] bg-[#f8fafc] text-[#94a3b8]"
                      )}
                    >
                      <span>{opt}</span>
                      {isAnswered && isThisRight && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                      )}
                      {isAnswered && isThisPicked && !isThisRight && (
                        <XCircle className="h-4 w-4 shrink-0 text-[#b91c1c]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <p
                  className={cn(
                    "mt-2 rounded-md border-l-[3px] px-3 py-1.5 leading-relaxed",
                    compact ? "text-[0.86em]" : "text-[13px]",
                    isCorrect
                      ? "border-l-[#047857] bg-emerald-50/70 text-[#065f46]"
                      : "border-l-[#b91c1c] bg-red-50/70 text-[#7f1d1d]"
                  )}
                >
                  <strong>{isCorrect ? "Correct:" : "Not quite:"}</strong>{" "}
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
