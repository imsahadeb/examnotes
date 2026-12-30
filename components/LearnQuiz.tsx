"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, RotateCcw, XCircle } from "lucide-react";
import type { LearnQuizItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type FilterMode = "all" | "pyq" | "practice";

export interface LearnQuizProps {
  items: LearnQuizItem[];
  /** Optional offset when paginated inside Book Mode */
  startNumber?: number;
  /** Optional total question count shown in header when paginated */
  totalCount?: number;
  /** Hide filter chips inside compact Book Mode pages */
  compact?: boolean;
}

export function LearnQuiz({
  items,
  startNumber = 1,
  totalCount,
  compact = false,
}: LearnQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [filter, setFilter] = useState<FilterMode>("all");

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

  const answeredCount = Object.keys(answers).length;
  const score = items.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const displayTotal = totalCount ?? items.length;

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
          {answeredCount > 0 && (
            <span className="rounded-[4px] border border-[#1e3a8a]/30 bg-[#eff6ff] px-2.5 py-1 text-[12px] font-bold tabular-nums text-[#1e3a8a]">
              Score: {score} / {answeredCount}
            </span>
          )}
          {answeredCount > 0 && !compact && (
            <button
              type="button"
              onClick={() => setAnswers({})}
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
          const picked = answers[origIdx];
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
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [origIdx]: oIdx }))
                      }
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
