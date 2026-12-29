"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export function ArticleViewCounter({ path }: { path: string }) {
  const [views, setViews] = useState<number | null>(null);
  const [readingNow, setReadingNow] = useState<number>(0);

  useEffect(() => {
    let active = true;
    let lastLoadedAt = 0;
    const load = (force = false) => {
      if (!force && document.visibilityState !== "visible") return;
      if (!force && Date.now() - lastLoadedAt < 15_000) return;
      lastLoadedAt = Date.now();
      fetch(`/api/analytics/summary?path=${encodeURIComponent(path)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { pageViews?: number; readingNow?: number } | null) => {
          if (!active || !data) return;
          if (typeof data.pageViews === "number") setViews(data.pageViews);
          if (typeof data.readingNow === "number") setReadingNow(data.readingNow);
        })
        .catch(() => undefined);
    };
    load(true);
    const onUpdated = () => load(false);
    window.addEventListener("md:traffic-updated", onUpdated);
    const timer = window.setInterval(() => load(false), 120_000);
    return () => {
      active = false;
      window.removeEventListener("md:traffic-updated", onUpdated);
      window.clearInterval(timer);
    };
  }, [path]);

  if (views === null) return null;

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span className="text-gray-300">·</span>
      <span className="inline-flex items-center gap-1 rounded bg-red-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#be1f24] tabular-nums">
        <Eye className="h-3 w-3" />
        {views.toLocaleString("en-IN")} {views === 1 ? "view" : "views"}
      </span>
      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#047857] tabular-nums">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
        {readingNow} reading now
      </span>
    </span>
  );
}
