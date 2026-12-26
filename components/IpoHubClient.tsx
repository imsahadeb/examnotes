"use client";

import { useMemo, useState } from "react";
import { ChevronsRight } from "lucide-react";
import type { NseIpoItem } from "@/lib/nse-live";
import { cn } from "@/lib/utils";

export function IpoHubClient({ ipos }: { ipos: NseIpoItem[] }) {
  const [filter, setFilter] = useState<"ALL" | "MAINBOARD" | "SME">("ALL");

  const filtered = useMemo(() => {
    if (filter === "ALL") return ipos;
    return ipos.filter((i) => {
      const t = (i.issueType || "").toUpperCase();
      if (filter === "SME") return t.includes("SME");
      return !t.includes("SME");
    });
  }, [ipos, filter]);

  const upcoming = filtered.filter((i) =>
    /upcoming|forthcoming|open|active/i.test(i.status)
  );
  const openCount = filtered.filter((i) => /open|active/i.test(i.status)).length;
  const closed = filtered.filter((i) => /closed|listed/i.test(i.status));

  const displayUpcoming = upcoming.length > 0 ? upcoming : filtered.slice(0, 6);

  return (
    <div className="space-y-7">
      {/* Mainboard / SME Filter Tabs */}
      <div className="flex gap-5 border-b border-gray-200 text-[12px] font-bold uppercase tracking-wide">
        {(["ALL", "MAINBOARD", "SME"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            className={cn(
              "border-b-2 pb-2 transition",
              filter === t
                ? "border-[#be1f24] text-[#be1f24]"
                : "border-transparent text-gray-500 hover:text-[#171725]"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* 5 KPI Summary Cards matching ET Now */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="text-[11.5px] font-medium text-gray-500">Open IPOs</div>
          <div className="mt-1 font-mono text-[26px] font-bold text-[#047857]">
            {openCount}
          </div>
        </div>
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="text-[11.5px] font-medium text-gray-500">Upcoming IPOs</div>
          <div className="mt-1 font-mono text-[26px] font-bold text-amber-600">
            {upcoming.length}
          </div>
        </div>
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="text-[11.5px] font-medium text-gray-500">Closed IPOs</div>
          <div className="mt-1 font-mono text-[26px] font-bold text-[#be1f24]">
            {closed.length}
          </div>
        </div>
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="text-[11.5px] font-medium text-gray-500">Total Tracked</div>
          <div className="mt-1 font-mono text-[26px] font-bold text-[#1e3a8a]">
            {filtered.length}
          </div>
        </div>
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="text-[11.5px] font-medium text-gray-500">Exchange</div>
          <div className="mt-2 font-mono text-[16px] font-bold text-[#171725]">
            NSE / BSE
          </div>
        </div>
      </div>

      {/* Upcoming IPOs Cards */}
      <section>
        <h2 className="mb-3 inline-flex items-center gap-1 text-[15px] font-bold text-amber-700">
          Upcoming &amp; Open IPOs
          <ChevronsRight className="h-4 w-4" />
        </h2>
        {displayUpcoming.length === 0 ? (
          <div className="rounded-[6px] border border-dashed border-gray-300 bg-[#f8fafc] py-10 text-center text-[13px] text-gray-500">
            No upcoming IPO records returned from NSE right now.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayUpcoming.map((ipo, idx) => (
              <div
                key={`${ipo.companyName}-${idx}`}
                className="overflow-hidden rounded-[8px] border border-amber-200 bg-white"
              >
                <div className="flex items-start justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold leading-snug text-[#171725]">
                      {ipo.companyName}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-gray-500">
                      {ipo.symbol || ipo.issueType || "Mainboard"}
                    </div>
                  </div>
                  <span className="shrink-0 rounded bg-amber-100 px-2 py-0.5 text-[10.5px] font-bold text-amber-800">
                    {ipo.status || "Upcoming"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 px-4 pb-3 text-[11.5px]">
                  <div>
                    <div className="text-gray-400">Price Band</div>
                    <div className="font-mono font-bold text-amber-800">
                      {ipo.issuePrice || "TBA"}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-400">Issue Size</div>
                    <div className="font-mono font-bold text-[#171725]">
                      {ipo.issueSize || "TBA"}
                    </div>
                  </div>
                </div>
                <div className="border-t border-amber-100 bg-amber-50/70 px-4 py-2 text-[11.5px] font-semibold text-amber-900">
                  IPO Dates: {ipo.issueStartDate} – {ipo.issueEndDate}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Closed IPOs Cards */}
      {closed.length > 0 && (
        <section>
          <h2 className="mb-3 inline-flex items-center gap-1 text-[15px] font-bold text-[#be1f24]">
            Closed &amp; Recently Listed
            <ChevronsRight className="h-4 w-4" />
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {closed.map((ipo, idx) => (
              <div
                key={`cl-${ipo.companyName}-${idx}`}
                className="overflow-hidden rounded-[8px] border border-red-200 bg-white"
              >
                <div className="flex items-start justify-between gap-2 p-4">
                  <div className="text-[14px] font-bold text-[#171725]">
                    {ipo.companyName}
                  </div>
                  <span className="shrink-0 rounded bg-red-50 px-2 py-0.5 text-[10px] font-bold text-[#be1f24]">
                    {ipo.status}
                  </span>
                </div>
                <div className="border-t border-red-100 bg-red-50/60 px-4 py-2 text-[11.5px] font-semibold text-[#be1f24]">
                  Price: {ipo.issuePrice || "TBA"} · {ipo.issueEndDate}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
