"use client";

import { useState } from "react";

const fmtINR = (n: number) => `₹ ${Math.round(n).toLocaleString("en-IN")}`;

export function CalculatorDonutChart({
  labelA,
  valueA,
  labelB,
  valueB,
  pctA,
  centerValue,
  centerLabel,
  formatValue = fmtINR,
}: {
  labelA: string;
  valueA: number;
  labelB: string;
  valueB: number;
  pctA: number;
  centerValue: string;
  centerLabel: string;
  formatValue?: (n: number) => string;
}) {
  const [hovered, setHovered] = useState<"a" | "b" | null>(null);

  const safePctA = Math.max(0, Math.min(100, pctA));
  const safePctB = Math.max(0, 100 - safePctA);

  const size = 210;
  const stroke = 28;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const dashA = (safePctA / 100) * circumference;
  const dashB = (safePctB / 100) * circumference;

  const displayVal =
    hovered === "a"
      ? `${Math.round(safePctA)}%`
      : hovered === "b"
      ? `${Math.round(safePctB)}%`
      : centerValue;
  const displaySub =
    hovered === "a"
      ? formatValue(valueA)
      : hovered === "b"
      ? formatValue(valueB)
      : centerLabel;

  return (
    <div className="flex flex-col items-center justify-center py-2">
      {/* Clean 2-dot Legend above ring */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12.5px] text-[#555555]">
        <span
          className="flex cursor-default items-center gap-1.5 transition"
          onMouseEnter={() => setHovered("a")}
          onMouseLeave={() => setHovered(null)}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#1e3a8a]" />
          <span>{labelA}</span>
        </span>
        <span
          className="flex cursor-default items-center gap-1.5 transition"
          onMouseEnter={() => setHovered("b")}
          onMouseLeave={() => setHovered(null)}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#be1f24]" />
          <span>{labelB}</span>
        </span>
      </div>

      {/* Pure SVG Donut Ring */}
      <div className="relative flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          onMouseLeave={() => setHovered(null)}
        >
          {/* Base track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={stroke}
          />
          {/* Series A (Navy) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1e3a8a"
            strokeWidth={hovered === "a" ? stroke + 4 : stroke}
            strokeDasharray={`${dashA} ${circumference}`}
            strokeDashoffset={0}
            className="cursor-pointer transition-all duration-200"
            style={{ opacity: hovered === "b" ? 0.45 : 1 }}
            onMouseEnter={() => setHovered("a")}
          />
          {/* Series B (Crimson) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#be1f24"
            strokeWidth={hovered === "b" ? stroke + 4 : stroke}
            strokeDasharray={`${dashB} ${circumference}`}
            strokeDashoffset={-dashA}
            className="cursor-pointer transition-all duration-200"
            style={{ opacity: hovered === "a" ? 0.45 : 1 }}
            onMouseEnter={() => setHovered("b")}
          />
        </svg>

        {/* Center Readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-[26px] font-semibold leading-none text-[#171725] tabular-nums">
            {displayVal}
          </span>
          <span className="mt-1.5 text-[12px] font-medium text-[#666666] tabular-nums">
            {displaySub}
          </span>
        </div>
      </div>

      {/* Exact numeric split below ring */}
      <div className="mt-5 grid w-full max-w-[260px] grid-cols-2 gap-3 border-t border-[#f0f0f0] pt-3 text-center text-[12px] tabular-nums">
        <div>
          <div className="text-[#777777]">{labelA}</div>
          <div className="mt-0.5 font-semibold text-[#1e3a8a]">
            {formatValue(valueA)}
          </div>
        </div>
        <div>
          <div className="text-[#777777]">{labelB}</div>
          <div className="mt-0.5 font-semibold text-[#be1f24]">
            {formatValue(valueB)}
          </div>
        </div>
      </div>
    </div>
  );
}
