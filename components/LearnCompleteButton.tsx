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
