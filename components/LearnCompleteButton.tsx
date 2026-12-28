"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { readLearnCompleted, useLearnCompleted } from "@/components/LearnHubClient";
import { cn } from "@/lib/utils";

const PROGRESS_KEY = "ir_learn_completed_v1";

export function LearnCompleteButton({ chapterId }: { chapterId: string }) {
  const completed = useLearnCompleted();
  const done = completed.includes(chapterId);

  function toggle() {
    const current = readLearnCompleted();
    const next = current.includes(chapterId)
      ? current.filter((id) => id !== chapterId)
      : [...current, chapterId];
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    window.dispatchEvent(new Event("ir-learn-progress"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex items-center gap-2 rounded-[3px] border px-4 py-2 text-[13px] font-medium transition",
        done
          ? "border-[#047857] bg-white text-[#047857] hover:bg-[#f8fafc]"
          : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      )}
    >
      {done ? (
        <>
          <CheckCircle2 className="h-4 w-4" />
          Completed
        </>
      ) : (
        <>
          <Circle className="h-4 w-4" />
          Mark as Complete
        </>
      )}
    </button>
  );
}
