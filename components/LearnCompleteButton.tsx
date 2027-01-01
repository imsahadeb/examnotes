"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { useLearnCompleted } from "@/components/LearnHubClient";
import { setLearnChapterComplete } from "@/lib/learn-tracking";
import { cn } from "@/lib/utils";

export function LearnCompleteButton({ chapterId }: { chapterId: string }) {
  const completed = useLearnCompleted();
  const done = completed.includes(chapterId);

  function toggle() {
    setLearnChapterComplete(chapterId, !done, true);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[3px] border px-2.5 text-[12px] font-semibold transition sm:px-3",
        done
          ? "border-[#047857] bg-[#f0fdf4] text-[#047857] hover:bg-[#dcfce7]"
          : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      )}
    >
      {done ? (
        <>
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span className="sm:hidden">Done</span>
          <span className="hidden sm:inline">Completed</span>
        </>
      ) : (
        <>
          <Circle className="h-3.5 w-3.5" />
          <span className="sm:hidden">Complete</span>
          <span className="hidden sm:inline">Mark as Complete</span>
        </>
      )}
    </button>
  );
}
