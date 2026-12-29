"use client";

import { useState } from "react";

export interface ChartSeriesPoint {
  label: string;
  a: number;
  b: number;
}

function formatCompactINR(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  if (abs >= 1e3) return `₹${Math.round(n / 1e3)}K`;
  return `₹${Math.round(n)}`;
}

const fmtFullINR = (n: number) => `₹ ${Math.round(n).toLocaleString("en-IN")}`;

export function CalculatorGrowthChart({
  title,
  legendA,
  legendB,
  points,
  caption,
}: {
  title: string;
  legendA: string;
  legendB: string;
  points: ChartSeriesPoint[];
  caption?: string;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (points.length < 2) return null;

  const W = 720;
  const H = 340;
  const padL = 66;
  const padR = 18;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxY = Math.max(...points.map((p) => Math.max(p.a, p.b)), 1) * 1.1;
  const xAt = (i: number) => padL + (i / (points.length - 1)) * plotW;
  const yAt = (v: number) => padT + plotH - (Math.max(0, v) / maxY) * plotH;

  const lineA = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.a).toFixed(1)}`)
    .join(" ");
  const lineB = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.b).toFixed(1)}`)
    .join(" ");
  const areaB = `${lineB} L${xAt(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${xAt(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  const yTickSteps = [0, 0.25, 0.5, 0.75, 1];
  const xStep = Math.max(1, Math.ceil((points.length - 1) / 6));

  const activePoint = hoverIdx !== null ? points[hoverIdx] : null;
  const activeX = hoverIdx !== null ? xAt(hoverIdx) : 0;
  const activePctX = (activeX / W) * 100;
  const activeTopPct = activePoint
    ? (Math.min(yAt(activePoint.a), yAt(activePoint.b)) / H) * 100
    : 0;
  const flipLeft = hoverIdx !== null && hoverIdx > points.length * 0.58;

  return (
    <div className="mt-6 rounded-[6px] border border-[#efefef] bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[15px] font-medium text-[#333333]">{title}</h2>
        <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#666666]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#1e3a8a]" />
            <span>{legendA}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#be1f24]" />
            <span>{legendB}</span>
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <div
          className="relative w-full min-w-[420px]"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full select-none"
          >
          {/* Horizontal gridlines */}
          {yTickSteps.map((t) => {
            const val = maxY * t;
            const y = yAt(val);
            return (
              <g key={t}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={t === 0 ? "#dcdcdc" : "#f0f0f0"}
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#888888"
                  fontSize="11"
                >
                  {formatCompactINR(val)}
                </text>
              </g>
            );
          })}

          {/* Area & Lines */}
          <path d={areaB} fill="#fef2f2" opacity="0.85" />
          <path
            d={lineA}
            fill="none"
            stroke="#1e3a8a"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d={lineB}
            fill="none"
            stroke="#be1f24"
            strokeWidth="2.25"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* X-axis labels */}
          {points.map((p, i) => {
            const show = i === 0 || i === points.length - 1 || i % xStep === 0;
            if (!show) return null;
            return (
              <text
                key={p.label}
                x={xAt(i)}
                y={H - 10}
                textAnchor="middle"
                fill="#888888"
                fontSize="11"
              >
                {p.label}
              </text>
            );
          })}

          {/* Active vertical crosshair + markers */}
          {activePoint && (
            <g>
              <line
                x1={activeX}
                y1={padT}
                x2={activeX}
                y2={padT + plotH}
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeX}
                cy={yAt(activePoint.a)}
                r="4"
                fill="#1e3a8a"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <circle
                cx={activeX}
                cy={yAt(activePoint.b)}
                r="4.5"
                fill="#be1f24"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* End markers when not hovering */}
          {hoverIdx === null && (
            <g>
              <circle
                cx={xAt(points.length - 1)}
                cy={yAt(points[points.length - 1].a)}
                r="3.5"
                fill="#1e3a8a"
              />
              <circle
                cx={xAt(points.length - 1)}
                cy={yAt(points[points.length - 1].b)}
                r="4"
                fill="#be1f24"
              />
            </g>
          )}

          {/* Invisible hit columns for smooth hovering */}
          {points.map((p, i) => {
            const prevX = i === 0 ? padL : (xAt(i - 1) + xAt(i)) / 2;
            const nextX =
              i === points.length - 1 ? W - padR : (xAt(i) + xAt(i + 1)) / 2;
            return (
              <rect
                key={`hit-${p.label}`}
                x={prevX}
                y={padT}
                width={Math.max(4, nextX - prevX)}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
                onTouchStart={() => setHoverIdx(i)}
              />
            );
          })}
        </svg>

          {/* Floating Crosshair Tooltip */}
          {activePoint && (
            <div
              className="pointer-events-none absolute z-10 min-w-[178px] rounded-[4px] border border-[#e5e7eb] bg-white px-3 py-2 text-[12px] shadow-md tabular-nums"
              style={{
                left: `${activePctX}%`,
                top: `${Math.max(6, Math.min(58, activeTopPct))}%`,
                transform: flipLeft
                  ? "translate(calc(-100% - 12px), -10%)"
                  : "translate(12px, -10%)",
              }}
            >
              <div className="mb-1.5 border-b border-[#f1f5f9] pb-1 font-semibold text-[#171725]">
                {activePoint.label}
              </div>
              <div className="flex items-center justify-between gap-4 py-0.5 text-[#334155]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1e3a8a]" />
                  <span>{legendA}</span>
                </span>
                <span className="font-semibold text-[#1e3a8a]">
                  {fmtFullINR(activePoint.a)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-0.5 text-[#334155]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#be1f24]" />
                  <span>{legendB}</span>
                </span>
                <span className="font-semibold text-[#be1f24]">
                  {fmtFullINR(activePoint.b)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {caption && <p className="mt-1.5 text-[12px] text-[#888888]">{caption}</p>}
    </div>
  );
}
