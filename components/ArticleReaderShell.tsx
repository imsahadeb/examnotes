"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type ReaderSize = "sm" | "md" | "lg";

const STORAGE_KEY = "marketdesk_reader_size";
const EVENT_NAME = "marketdesk-reader-size-change";

const SIZE_MAP: Record<ReaderSize, string> = {
  sm: "15px",
  md: "16.5px",
  lg: "18.5px",
};

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT_NAME, callback);
  };
}

function getSnapshot(): ReaderSize {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "sm" || saved === "md" || saved === "lg") return saved;
  } catch {
    // Ignore storage errors
  }
  return "md";
}

function getServerSnapshot(): ReaderSize {
  return "md";
}

export function ArticleReaderShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const size = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function updateSize(next: ReaderSize) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // Ignore
    }
  }

  return (
    <div style={{ "--article-font-size": SIZE_MAP[size] } as React.CSSProperties}>
      <div className="mt-4 flex items-center justify-end gap-1.5">
        <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-gray-400">
          Text Size
        </span>
        {(
          [
            { id: "sm" as const, label: "A-", title: "Smaller text (15px)" },
            { id: "md" as const, label: "A", title: "Default text (16.5px)" },
            { id: "lg" as const, label: "A+", title: "Larger text (18.5px)" },
          ]
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            title={opt.title}
            onClick={() => updateSize(opt.id)}
            className={cn(
              "inline-flex h-7 min-w-[30px] items-center justify-center border px-2 text-[11.5px] font-bold transition",
              size === opt.id
                ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                : "border-gray-200 bg-white text-gray-600 hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {children}
    </div>
  );
}
