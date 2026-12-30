"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import type { LearnQuizItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function LearnQuiz({ items }: { items: LearnQuizItem[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (!items || items.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const score = items.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <section
      id="quick-quiz"
      className="mt-10 scroll-mt-24 border-t border-[#d1d5db] pt-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-[#1e3a8a]" />
          <h2 className="text-[14px] font-bold uppercase tracking-[0.05em] text-[#1e3a8a]">
            Quick Check ({items.length} Questions)
          </h2>
        </div>
        {answeredCount > 0 && (
          <span className="text-[13px] font-semibold text-[#1e3a8a] tabular-nums">
            Score: {score} / {items.length}
          </span>
        )}
      </div>

      <div className="divide-y divide-[#eceef1]">
        {items.map((q, qIdx) => {
          const picked = answers[qIdx];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={qIdx} className="py-4 first:pt-0 last:pb-0">
              <div className="font-semibold text-[#1e3a8a]">
                {qIdx + 1}. {q.question}
              </div>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isThisPicked = picked === oIdx;
                  const isThisRight = oIdx === q.correctIndex;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                      }
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-left transition",
                        !isAnswered &&
                          "border-[#93c5fd] bg-white/90 text-[#172e6e] hover:border-[#1e3a8a] hover:bg-[#eff6ff]",
                        isAnswered && isThisRight &&
                          "border-emerald-300 bg-emerald-50 font-semibold text-[#047857]",
                        isAnswered && isThisPicked && !isThisRight &&
                          "border-red-300 bg-red-50 text-[#b91c1c]",
                        isAnswered && !isThisRight && !isThisPicked &&
                          "border-[#f1f5f9] bg-[#f8fafc] text-[#94a3b8]"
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
                    "mt-2 rounded-md border-l-3 px-3 py-2 text-[12.5px] leading-relaxed",
                    isCorrect
                      ? "border-l-[#047857] bg-emerald-50/50 text-[#065f46]"
                      : "border-l-[#b91c1c] bg-red-50/50 text-[#7f1d1d]"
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
