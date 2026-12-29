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
  colorA = "#cbd5e1",
  colorB = "#059669",
  textColorA = "#475569",
  textColorB = "#047857",
  formatValue = fmtINR,
}: {
  labelA: string;
  valueA: number;
  labelB: string;
  valueB: number;
  pctA: number;
  centerValue: string;
  centerLabel: string;
  colorA?: string;
  colorB?: string;
  textColorA?: string;
  textColorB?: string;
  formatValue?: (n: number) => string;
}) {
  const [hovered, setHovered] = useState<"a" | "b" | null>(null);

  const safePctA = Math.max(0, Math.min(100, pctA));
  const safePctB = Math.max(0, 100 - safePctA);

  const size = 216;
  const stroke = 26;
  const radius = (size - stroke - 10) / 2;
  const circumference = 2 * Math.PI * radius;

  const dashA = (safePctA / 100) * circumference;
  const dashB = (safePctB / 100) * circumference;

  const displayVal =
    hovered === "a"
      ? formatValue(valueA)
      : hovered === "b"
      ? formatValue(valueB)
      : centerValue;
  const displaySub =
    hovered === "a"
      ? labelA
      : hovered === "b"
      ? labelB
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
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: colorA }}
          />
          <span>{labelA}</span>
        </span>
        <span
          className="flex cursor-default items-center gap-1.5 transition"
          onMouseEnter={() => setHovered("b")}
          onMouseLeave={() => setHovered(null)}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: colorB }}
          />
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
          {/* Series A (Neutral slate base) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colorA}
            strokeWidth={stroke}
            strokeDasharray={`${dashA} ${circumference}`}
            strokeDashoffset={0}
            className="cursor-pointer transition-opacity duration-200"
            style={{ opacity: hovered === "b" ? 0.45 : 1 }}
            onMouseEnter={() => setHovered("a")}
          />
          {/* Series B (Semantic gain green / cost crimson) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colorB}
            strokeWidth={stroke}
            strokeDasharray={`${dashB} ${circumference}`}
            strokeDashoffset={-dashA}
            className="cursor-pointer transition-opacity duration-200"
            style={{ opacity: hovered === "a" ? 0.4 : 1 }}
            onMouseEnter={() => setHovered("b")}
          />
        </svg>

        {/* Center Readout (headline rupee amount, not confusing %) */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-[21px] font-semibold leading-tight text-[#171725] tabular-nums">
            {displayVal}
          </span>
          <span className="mt-1 text-[12px] font-medium text-[#666666]">
            {displaySub}
          </span>
        </div>
      </div>

      {/* Exact numeric split below ring */}
      <div className="mt-5 grid w-full max-w-[270px] grid-cols-2 gap-3 border-t border-[#f0f0f0] pt-3 text-center text-[12px] tabular-nums">
        <div>
          <div className="text-[#777777]">{labelA}</div>
          <div className="mt-0.5 font-semibold" style={{ color: textColorA }}>
            {formatValue(valueA)}
          </div>
        </div>
        <div>
          <div className="text-[#777777]">{labelB}</div>
          <div className="mt-0.5 font-semibold" style={{ color: textColorB }}>
            {formatValue(valueB)}
          </div>
        </div>
      </div>
    </div>
  );
}
