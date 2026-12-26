"use client";

import { useState } from "react";
import type { TechnicalSummary } from "@/lib/chart-data";
import { cn } from "@/lib/utils";

export function TechnicalSummaryCard({
  technicals,
  range,
}: {
  technicals: TechnicalSummary;
  range: string;
}) {
  const [tab, setTab] = useState<"all" | "ma" | "osc">("all");

  // Map score [-1, +1] to needle rotation [-78deg, +78deg]
  const angle = Math.max(-78, Math.min(78, technicals.score * 78));

  const ratingColor =
    technicals.rating === "Strong Buy" || technicals.rating === "Buy"
      ? "text-[#047857]"
      : technicals.rating === "Strong Sell" || technicals.rating === "Sell"
      ? "text-[#dc2626]"
      : "text-gray-700";

  const rows =
    tab === "ma"
      ? technicals.movingAverages
      : tab === "osc"
      ? technicals.oscillators
      : [...technicals.oscillators.slice(0, 4), ...technicals.movingAverages.slice(0, 4)];

  return (
    <div className="border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b-2 border-[#b91c1c] px-4 py-2.5">
        <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-900">
          Technical Summary
        </h2>
        <span className="font-mono text-[11px] font-semibold text-gray-500">
          {range}
        </span>
      </div>

      {/* Crisp SVG Gauge */}
      <div className="px-4 pt-5 pb-3 text-center">
        <svg viewBox="0 0 240 135" className="mx-auto w-full max-w-[240px]" aria-label={`Technical rating: ${technicals.rating}`}>
          {/* 5 arc segments: Strong Sell -> Sell -> Neutral -> Buy -> Strong Buy */}
          <path d="M22,120 A98,98 0 0,1 55,47" fill="none" stroke="#b91c1c" strokeWidth="14" strokeLinecap="butt" />
          <path d="M58,44 A98,98 0 0,1 103,23" fill="none" stroke="#ef4444" strokeWidth="14" strokeLinecap="butt" />
          <path d="M107,22 A98,98 0 0,1 133,22" fill="none" stroke="#cbd5e1" strokeWidth="14" strokeLinecap="butt" />
          <path d="M137,23 A98,98 0 0,1 182,44" fill="none" stroke="#10b981" strokeWidth="14" strokeLinecap="butt" />
          <path d="M185,47 A98,98 0 0,1 218,120" fill="none" stroke="#047857" strokeWidth="14" strokeLinecap="butt" />

          {/* Needle */}
          <g transform={`translate(120, 120) rotate(${angle})`}>
            <polygon points="-4,0 0,-86 4,0" fill="#111827" />
            <circle cx="0" cy="0" r="7" fill="#111827" />
            <circle cx="0" cy="0" r="3" fill="#ffffff" />
          </g>
        </svg>

        <div className={cn("mt-1 text-[20px] font-extrabold tracking-tight", ratingColor)}>
          {technicals.rating}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-gray-100 pt-3 text-[12px]">
          <div>
            <div className="font-mono text-[15px] font-bold text-[#dc2626] tabular-nums">
              {technicals.sellCount}
            </div>
            <div className="text-[11px] font-semibold uppercase text-gray-500">Sell</div>
          </div>
          <div>
            <div className="font-mono text-[15px] font-bold text-gray-600 tabular-nums">
              {technicals.neutralCount}
            </div>
            <div className="text-[11px] font-semibold uppercase text-gray-500">Neutral</div>
          </div>
          <div>
            <div className="font-mono text-[15px] font-bold text-[#047857] tabular-nums">
              {technicals.buyCount}
            </div>
            <div className="text-[11px] font-semibold uppercase text-gray-500">Buy</div>
          </div>
        </div>
      </div>

      {/* Indicator tabs */}
      <div className="flex border-y border-gray-200 bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider">
        {[
          { id: "all", label: "Summary" },
          { id: "ma", label: `MAs (${technicals.movingAverages.length})` },
          { id: "osc", label: `Osc (${technicals.oscillators.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as "all" | "ma" | "osc")}
            className={cn(
              "flex-1 border-b-2 py-2 transition",
              tab === item.id
                ? "border-[#b91c1c] bg-white text-[#b91c1c]"
                : "border-transparent text-gray-500 hover:text-gray-900"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Compact indicator breakdown */}
      <div className="max-h-[260px] overflow-y-auto px-4 py-1">
        <table className="w-full text-[12px]">
          <tbody className="divide-y divide-gray-100">
            {rows.map((row) => (
              <tr key={row.name}>
                <td className="py-2 font-medium text-gray-700">{row.name}</td>
                <td className="py-2 text-right font-mono text-gray-900 tabular-nums">
                  {row.value}
                </td>
                <td className="py-2 pl-2 text-right">
                  <span
                    className={cn(
                      "text-[11px] font-bold",
                      row.signal === "Buy"
                        ? "text-[#047857]"
                        : row.signal === "Sell"
                        ? "text-[#dc2626]"
                        : "text-gray-500"
                    )}
                  >
                    {row.signal}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
