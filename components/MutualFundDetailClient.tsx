"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Info } from "lucide-react";
import type {
  MutualFundAnalysis,
  MutualFundReturns,
} from "@/lib/mutual-fund-analytics";
import { cn } from "@/lib/utils";

type RangeKey = "1M" | "6M" | "1Y" | "3Y" | "5Y" | "MAX";
type ReturnKey = keyof MutualFundReturns;

const RETURN_TABS: Array<{ key: ReturnKey; label: string }> = [
  { key: "w1", label: "1W" },
  { key: "m1", label: "1M" },
  { key: "m3", label: "3M" },
  { key: "m6", label: "6M" },
  { key: "y1", label: "1Y" },
  { key: "y3", label: "3Y" },
  { key: "y5", label: "5Y" },
  { key: "inception", label: "Inception" },
];

const RISK_STEPS = [
  { score: 1, label: "Low", color: "#15803d" },
  { score: 2, label: "Low to Mod.", color: "#65a30d" },
  { score: 3, label: "Moderate", color: "#eab308" },
  { score: 4, label: "Mod. High", color: "#f59e0b" },
  { score: 5, label: "High", color: "#ef4444" },
  { score: 6, label: "Very High", color: "#b91c1c" },
];

function fmtPct(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  return `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`;
}

function fmtNum(v: number | null | undefined, suffix = ""): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  return `${v.toFixed(2)}${suffix}`;
}

function shortenFundName(name: string): string {
  return name
    .replace(/\s*-\s*Direct\s*Plan.*$/i, "")
    .replace(/\s*Direct\s*Plan.*$/i, "")
    .replace(/\s*-\s*Growth.*$/i, "")
    .replace(/\s+Fund\b/i, "")
    .replace(/\s+Mutual\b/i, "")
    .trim()
    .slice(0, 20);
}

interface BarDatum {
  id: string;
  label: string;
  fullLabel?: string;
  value: number | null;
  highlight?: boolean;
  href?: string;
}

function ReturnColumnChart({
  data,
  heightPx = 190,
}: {
  data: BarDatum[];
  heightPx?: number;
}) {
  const validValues = data
    .map((d) => d.value)
    .filter((v): v is number => v !== null && Number.isFinite(v));
  const maxPos = Math.max(0, ...validValues);
  const maxNeg = Math.min(0, ...validValues);
  const hasNeg = maxNeg < 0;
  const span = Math.max(1, maxPos - maxNeg);
  const posAreaPct = hasNeg ? Math.max(25, Math.min(82, (maxPos / span) * 100)) : 100;
  const negAreaPct = hasNeg ? 100 - posAreaPct : 0;

  return (
    <div className="w-full overflow-x-auto thin-scrollbar pb-1">
      <div className="min-w-[420px] pt-2">
        <div
          className="relative flex items-stretch gap-2.5 sm:gap-4"
          style={{ height: `${heightPx}px` }}
        >
          {/* Subtle horizontal guide lines */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-gray-200"
          />
          <div
            className="pointer-events-none absolute inset-x-0 border-t border-gray-400/70"
            style={{ top: `${posAreaPct}%` }}
          />

          {data.map((item) => {
            const val = item.value;
            const isNull = val === null || !Number.isFinite(val);
            const isPos = !isNull && val >= 0;
            const barPct = isNull
              ? 0
              : isPos
              ? maxPos > 0
                ? Math.max(4, (val / maxPos) * 80)
                : 0
              : maxNeg < 0
              ? Math.max(4, (Math.abs(val) / Math.abs(maxNeg)) * 72)
              : 0;

            const fillColor = item.highlight
              ? isPos
                ? "bg-[#1e3a8a] hover:bg-[#172554]"
                : "bg-[#9f1239] hover:bg-[#881337]"
              : isPos
              ? "bg-[#047857] hover:bg-[#065f46]"
              : "bg-[#be1f24] hover:bg-[#991b1b]";

            const labelColor = item.highlight
              ? "text-[#1e3a8a]"
              : isNull
              ? "text-gray-400"
              : isPos
              ? "text-[#047857]"
              : "text-[#be1f24]";

            const inner = (
              <div
                className="group flex h-full flex-1 flex-col items-center"
                title={`${item.fullLabel ?? item.label}: ${fmtPct(val)}`}
              >
                {/* Positive zone above 0% baseline */}
                <div
                  className="flex w-full flex-col items-center justify-end"
                  style={{ height: `${posAreaPct}%` }}
                >
                  {isPos && !isNull && (
                    <>
                      <span
                        className={cn(
                          "mb-1 font-mono text-[10.5px] font-bold tabular-nums sm:text-[11px]",
                          labelColor
                        )}
                      >
                        +{val.toFixed(1)}%
                      </span>
                      <div
                        className={cn(
                          "w-full max-w-[44px] rounded-t-[4px] transition-all duration-200",
                          fillColor
                        )}
                        style={{ height: `${barPct}%` }}
                      />
                    </>
                  )}
                  {isNull && (
                    <span className="mb-1.5 font-mono text-[10px] text-gray-400">—</span>
                  )}
                </div>

                {/* Negative zone below 0% baseline */}
                {hasNeg && (
                  <div
                    className="flex w-full flex-col items-center justify-start"
                    style={{ height: `${negAreaPct}%` }}
                  >
                    {!isPos && !isNull && (
                      <>
                        <div
                          className={cn(
                            "w-full max-w-[44px] rounded-b-[4px] transition-all duration-200",
                            fillColor
                          )}
                          style={{ height: `${barPct}%` }}
                        />
                        <span
                          className={cn(
                            "mt-1 font-mono text-[10.5px] font-bold tabular-nums sm:text-[11px]",
                            labelColor
                          )}
                        >
                          {val.toFixed(1)}%
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            );

            return item.href ? (
              <Link
                key={item.id}
                href={item.href}
                className="flex h-full flex-1 flex-col items-center"
              >
                {inner}
              </Link>
            ) : (
              <div key={item.id} className="flex h-full flex-1 flex-col items-center">
                {inner}
              </div>
            );
          })}
        </div>

        {/* X-Axis Labels */}
        <div className="mt-2.5 flex items-start gap-2.5 border-t border-gray-100 pt-2 sm:gap-4">
          {data.map((item) => (
            <div
              key={`lbl-${item.id}`}
              className="flex-1 text-center"
              title={item.fullLabel ?? item.label}
            >
              <div
                className={cn(
                  "text-[10.5px] font-bold leading-tight",
                  item.highlight ? "text-[#1e3a8a]" : "text-gray-600"
                )}
              >
                {item.label}
              </div>
              {item.highlight && (
                <span className="mt-0.5 inline-block rounded bg-[#eff6ff] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#1e3a8a]">
                  This Fund
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MutualFundDetailClient({ fund }: { fund: MutualFundAnalysis }) {
  const [range, setRange] = useState<RangeKey>("3Y");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [peerTab, setPeerTab] = useState<ReturnKey>("y1");

  // Calculator state pre-filled with real fund historical CAGR
  const defaultCagr = useMemo(() => {
    const pick = fund.returns.y3 ?? fund.returns.y5 ?? fund.returns.y1 ?? 12;
    return Math.min(25, Math.max(4, Number(pick.toFixed(1))));
  }, [fund.returns]);

  const [calcMode, setCalcMode] = useState<"SIP" | "LUMPSUM">("SIP");
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(defaultCagr);

  const filteredSeries = useMemo(() => {
    const all = fund.chartSeries;
    if (all.length === 0 || range === "MAX") return all;
    const lastIso = all[all.length - 1].iso;
    const days =
      range === "1M"
        ? 30
        : range === "6M"
        ? 182
        : range === "1Y"
        ? 365
        : range === "3Y"
        ? 365 * 3
        : 365 * 5;
    const cutoff = lastIso - days * 86_400_000;
    const slice = all.filter((p) => p.iso >= cutoff);
    return slice.length >= 2 ? slice : all.slice(-30);
  }, [fund.chartSeries, range]);

  const chartStats = useMemo(() => {
    const pts = filteredSeries;
    if (pts.length < 2) return null;
    const minVal = Math.min(...pts.map((p) => p.nav));
    const maxVal = Math.max(...pts.map((p) => p.nav));
    const pad = (maxVal - minVal) * 0.08 || maxVal * 0.02;
    const lo = Math.max(0, minVal - pad);
    const hi = maxVal + pad;
    const W = 760;
    const H = 250;
    const coords = pts.map((p, i) => ({
      x: (i / (pts.length - 1)) * W,
      y: H - ((p.nav - lo) / (hi - lo || 1)) * H,
      ...p,
    }));
    const lineD = coords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const areaD = `${lineD} L ${W} ${H} L 0 ${H} Z`;
    const periodReturn = ((pts[pts.length - 1].nav - pts[0].nav) / pts[0].nav) * 100;
    return { W, H, lo, hi, coords, lineD, areaD, periodReturn };
  }, [filteredSeries]);

  const activePoint =
    hoverIdx !== null && chartStats ? chartStats.coords[hoverIdx] : null;
  const positivePeriod = (chartStats?.periodReturn ?? fund.dayChangePct ?? 0) >= 0;

  // Calculator math
  const months = years * 12;
  const monthlyRate = rate / 12 / 100;
  const invested = calcMode === "SIP" ? amount * months : amount;
  const futureValue =
    calcMode === "SIP"
      ? monthlyRate > 0
        ? amount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))
        : invested
      : amount * Math.pow(1 + rate / 100, years);
  const estReturns = Math.max(0, futureValue - invested);
  const investedPct = futureValue > 0 ? Math.round((invested / futureValue) * 100) : 50;

  const quantRows = [
    {
      label: "Standard Deviation (%)",
      value: fmtNum(fund.quant.stdDev, "%"),
      tip: "Annualized volatility of daily returns (lower = smoother ride).",
    },
    {
      label: "Mean Return (Annualized)",
      value: fmtNum(fund.quant.meanReturn, "%"),
      tip: "Average annualized return over the 3-year sample window.",
    },
    {
      label: "Sharpe Ratio",
      value: fmtNum(fund.quant.sharpe),
      tip: "Excess return per unit of total volatility (vs 6.5% T-bill). Higher is better.",
    },
    {
      label: "Sortino Ratio",
      value: fmtNum(fund.quant.sortino),
      tip: "Excess return per unit of downside risk only. Higher is better.",
    },
    {
      label: "Alpha (vs Nifty 50)",
      value: fmtNum(fund.quant.alpha, "%"),
      tip: "Outperformance relative to what Beta vs Nifty 50 predicts.",
    },
    {
      label: "Beta (vs Nifty 50)",
      value: fmtNum(fund.quant.beta),
      tip: "Sensitivity to Nifty 50 moves (1.0 moves in line with Nifty).",
    },
    {
      label: "Max Drawdown",
      value: fund.quant.maxDrawdown !== null ? `-${fund.quant.maxDrawdown.toFixed(2)}%` : "—",
      tip: "Largest peak-to-trough drop during the 3-year sample window.",
    },
  ];

  const pinLeftPct = ((fund.quant.riskScore - 0.5) / 6) * 100;

  return (
    <div className="space-y-7">
      {/* Anchor Section Tabs */}
      <div className="no-scrollbar flex items-center gap-6 overflow-x-auto border-b border-gray-200 text-[12.5px] font-medium text-gray-600 whitespace-nowrap">
        {[
          { href: "#overview", label: "NAV Chart" },
          { href: "#returns", label: "Trailing Returns" },
          { href: "#quant", label: "Quantitative Data" },
          { href: "#riskometer", label: "Riskometer" },
          { href: "#peers", label: "Peer Analysis" },
          { href: "#calculator", label: "Return Calculator" },
        ].map((t, idx) => (
          <a
            key={t.href}
            href={t.href}
            className={cn(
              "shrink-0 border-b-2 pb-2.5 transition hover:text-[#be1f24]",
              idx === 0
                ? "border-[#be1f24] font-semibold text-[#be1f24]"
                : "border-transparent"
            )}
          >
            {t.label}
          </a>
        ))}
      </div>

      {/* Main Grid: Chart & Returns (Left 8) + Quant & Riskometer (Right 4) */}
      <div className="grid gap-7 lg:grid-cols-12">
        <div className="min-w-0 space-y-7 lg:col-span-8">
          {/* NAV Hero + Interactive Chart */}
          <section
            id="overview"
            className="scroll-mt-24 rounded-[8px] border border-gray-200 bg-white p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#1e3a8a]">
                  {fund.fundHouse} · {fund.schemeCategory}
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-[32px] font-bold leading-none text-[#171725] tabular-nums">
                    ₹{(activePoint?.nav ?? fund.latestNav).toFixed(4)}
                  </span>
                  {activePoint ? (
                    <span className="font-mono text-[12px] text-gray-500">
                      {activePoint.date}
                    </span>
                  ) : (
                    fund.dayChangePct !== null && (
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 font-mono text-[12px] font-bold tabular-nums",
                          fund.dayChangePct >= 0
                            ? "bg-emerald-50 text-[#047857]"
                            : "bg-red-50 text-[#be1f24]"
                        )}
                      >
                        {fund.dayChangePct >= 0 ? "▲" : "▼"}{" "}
                        {Math.abs(fund.dayChangePct).toFixed(2)}% (1D)
                      </span>
                    )
                  )}
                </div>
                <div className="mt-1 text-[11.5px] text-gray-500">
                  As of {fund.latestDate} · Inception: {fund.inceptionDate} · Scheme Code:{" "}
                  <span className="font-mono">{fund.code}</span>
                </div>
              </div>

              <div className="flex gap-4 text-right text-[11.5px] font-mono tabular-nums">
                <div>
                  <div className="font-sans text-gray-400">52W Low</div>
                  <div className="font-bold text-[#171725]">
                    ₹{fund.low52?.toFixed(2) ?? "—"}
                  </div>
                </div>
                <div>
                  <div className="font-sans text-gray-400">52W High</div>
                  <div className="font-bold text-[#171725]">
                    ₹{fund.high52?.toFixed(2) ?? "—"}
                  </div>
                </div>
              </div>
            </div>

            {/* Range Buttons + Period Return */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(["1M", "6M", "1Y", "3Y", "5Y", "MAX"] as RangeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setRange(k);
                      setHoverIdx(null);
                    }}
                    className={cn(
                      "rounded-[4px] px-3 py-1 text-[11.5px] font-bold transition",
                      range === k
                        ? "bg-[#171725] text-white"
                        : "border border-gray-200 bg-white text-gray-600 hover:border-[#be1f24] hover:text-[#be1f24]"
                    )}
                  >
                    {k}
                  </button>
                ))}
              </div>
              {chartStats && (
                <div className="text-[12px] text-gray-500">
                  {range} Return:{" "}
                  <span
                    className={cn(
                      "font-mono font-bold",
                      positivePeriod ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {fmtPct(chartStats.periodReturn)}
                  </span>
                </div>
              )}
            </div>

            {/* Crisp Interactive SVG Area Chart */}
            {chartStats && (
              <div
                className="relative mt-4 select-none"
                onMouseLeave={() => setHoverIdx(null)}
              >
                <svg
                  viewBox={`0 0 ${chartStats.W} ${chartStats.H}`}
                  className="h-[240px] w-full overflow-visible"
                  preserveAspectRatio="none"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const xRatio = Math.min(
                      1,
                      Math.max(0, (e.clientX - rect.left) / rect.width)
                    );
                    const idx = Math.round(xRatio * (chartStats.coords.length - 1));
                    setHoverIdx(idx);
                  }}
                >
                  <defs>
                    <linearGradient id="mfAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor={positivePeriod ? "#047857" : "#be1f24"}
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor={positivePeriod ? "#047857" : "#be1f24"}
                        stopOpacity="0.01"
                      />
                    </linearGradient>
                  </defs>
                  {[0.25, 0.5, 0.75].map((f) => (
                    <line
                      key={f}
                      x1="0"
                      x2={chartStats.W}
                      y1={chartStats.H * f}
                      y2={chartStats.H * f}
                      stroke="#e5e7eb"
                      strokeDasharray="3 3"
                    />
                  ))}
                  <path d={chartStats.areaD} fill="url(#mfAreaGrad)" />
                  <path
                    d={chartStats.lineD}
                    fill="none"
                    stroke={positivePeriod ? "#047857" : "#be1f24"}
                    strokeWidth="2.2"
                  />
                  {activePoint && (
                    <>
                      <line
                        x1={activePoint.x}
                        x2={activePoint.x}
                        y1="0"
                        y2={chartStats.H}
                        stroke="#94a3b8"
                        strokeDasharray="3 3"
                      />
                      <circle
                        cx={activePoint.x}
                        cy={activePoint.y}
                        r="4.5"
                        fill={positivePeriod ? "#047857" : "#be1f24"}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                    </>
                  )}
                </svg>
                <div className="mt-1 flex justify-between font-mono text-[10.5px] text-gray-400">
                  <span>{filteredSeries[0]?.date}</span>
                  <span>{filteredSeries[filteredSeries.length - 1]?.date}</span>
                </div>
              </div>
            )}
          </section>

          {/* Trailing Returns Column Chart */}
          <section
            id="returns"
            className="scroll-mt-24 rounded-[8px] border border-gray-200 bg-white p-5"
          >
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
                Trailing Returns
              </h2>
              <span className="inline-flex items-center gap-3 text-[11px] font-medium text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-[#047857]" />
                  Gain
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-[#be1f24]" />
                  Loss
                </span>
              </span>
            </div>
            <p className="mb-4 text-[11.5px] text-gray-500">
              Absolute returns for periods under 1 year; annualized CAGR for 1Y and above.
            </p>
            <ReturnColumnChart
              heightPx={185}
              data={RETURN_TABS.map((t) => ({
                id: t.key,
                label: t.label,
                fullLabel: `${t.label} Return`,
                value: fund.returns[t.key],
              }))}
            />
          </section>

          {/* Peer Analysis (Comparison Column Chart + Cards) */}
          {fund.peers.length > 0 && (
            <section
              id="peers"
              className="scroll-mt-24 rounded-[8px] border border-gray-200 bg-white p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
                  Peer Analysis
                </h2>
                <span className="inline-flex items-center gap-3 text-[11px] font-medium text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#1e3a8a]" />
                    This Fund
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#047857]" />
                    Peers
                  </span>
                </span>
              </div>
              <div className="no-scrollbar mb-4 flex gap-1.5 overflow-x-auto pb-1">
                {RETURN_TABS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setPeerTab(t.key)}
                    className={cn(
                      "shrink-0 rounded-[4px] px-3 py-1 text-[11.5px] font-bold transition",
                      peerTab === t.key
                        ? "bg-[#171725] text-white"
                        : "border border-gray-200 bg-white text-gray-600 hover:border-[#be1f24]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mb-5 rounded-[6px] border border-gray-100 bg-[#f8fafc]/60 p-4">
                <ReturnColumnChart
                  heightPx={195}
                  data={[
                    {
                      id: `self-${fund.code}`,
                      label: shortenFundName(fund.schemeName),
                      fullLabel: fund.schemeName,
                      value: fund.returns[peerTab],
                      highlight: true,
                    },
                    ...fund.peers.map((peer) => ({
                      id: String(peer.code),
                      label: shortenFundName(peer.name),
                      fullLabel: peer.name,
                      value: peer.returns[peerTab],
                      href: `/mutual-funds/${peer.code}`,
                    })),
                  ]}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {fund.peers.map((peer) => {
                  const ret = peer.returns[peerTab];
                  const pos = (ret ?? 0) >= 0;
                  return (
                    <Link
                      key={peer.code}
                      href={`/mutual-funds/${peer.code}`}
                      className="rounded-[6px] border border-gray-200 bg-white p-4 transition hover:border-[#be1f24] hover:bg-[#fef2f2]/30"
                    >
                      <div className="line-clamp-2 text-[13.5px] font-bold text-[#171725]">
                        {peer.name}
                      </div>
                      <div className="mt-3 flex items-end justify-between border-t border-gray-100 pt-2.5 text-[12px]">
                        <div>
                          <div className="text-gray-400">NAV</div>
                          <div className="font-mono font-bold text-[#171725]">
                            ₹{peer.nav.toFixed(2)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-gray-400">
                            {RETURN_TABS.find((x) => x.key === peerTab)?.label} Return
                          </div>
                          <div
                            className={cn(
                              "font-mono text-[14px] font-bold",
                              ret === null
                                ? "text-gray-400"
                                : pos
                                ? "text-[#047857]"
                                : "text-[#be1f24]"
                            )}
                          >
                            {fmtPct(ret)}
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Return Calculator (Pre-filled with real CAGR) */}
          <section
            id="calculator"
            className="scroll-mt-24 rounded-[8px] border border-gray-200 bg-white p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-[#be1f24]" />
                <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
                  Return Calculator
                </h2>
              </div>
              <div className="inline-flex overflow-hidden rounded-[4px] border border-gray-300 text-[11px] font-bold">
                {(["SIP", "LUMPSUM"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setCalcMode(m);
                      setAmount(m === "SIP" ? 10000 : 100000);
                    }}
                    className={cn(
                      "px-3.5 py-1.5 transition",
                      calcMode === m
                        ? "bg-[#171725] text-white"
                        : "bg-white text-gray-600"
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div>
                  <div className="mb-1 flex justify-between text-[13px]">
                    <span className="font-medium text-gray-700">
                      {calcMode === "SIP" ? "Monthly SIP (₹)" : "Lumpsum Amount (₹)"}
                    </span>
                    <span className="font-mono font-bold">
                      ₹{amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={calcMode === "SIP" ? 500 : 5000}
                    max={calcMode === "SIP" ? 100000 : 2000000}
                    step={calcMode === "SIP" ? 500 : 5000}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full accent-[#be1f24]"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-[13px]">
                    <span className="font-medium text-gray-700">
                      Expected Return (p.a. — pre-filled w/ fund CAGR)
                    </span>
                    <span className="font-mono font-bold">{rate}%</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={0.1}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full accent-[#be1f24]"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-[13px]">
                    <span className="font-medium text-gray-700">Duration (Years)</span>
                    <span className="font-mono font-bold">{years} yrs</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-[#be1f24]"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[6px] border border-gray-200 bg-[#f8fafc] p-4 md:col-span-5">
                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Invested</span>
                    <span className="font-mono font-bold">
                      ₹{Math.round(invested).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Est. Gains</span>
                    <span className="font-mono font-bold text-[#047857]">
                      ₹{Math.round(estReturns).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 text-[15px]">
                    <span className="font-bold">Total Value</span>
                    <span className="font-mono font-bold text-[#be1f24]">
                      ₹{Math.round(futureValue).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex h-2.5 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full bg-[#1e3a8a]"
                      style={{ width: `${investedPct}%` }}
                    />
                    <div
                      className="h-full bg-[#047857]"
                      style={{ width: `${100 - investedPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT 4 COLS: Quantitative Data + Riskometer */}
        <aside className="min-w-0 space-y-6 lg:col-span-4">
          <div
            id="quant"
            className="scroll-mt-24 rounded-[8px] border border-gray-200 bg-white p-5"
          >
            <h2 className="mb-1 flex items-center gap-1.5 font-serif italic text-[22px] font-bold text-[#171725]">
              Quantitative Data
            </h2>
            <p className="mb-3 text-[11px] text-gray-400">
              Computed from {fund.quant.dataPointsUsed} daily NAVs (vs Nifty 50 &amp; 6.5% T-bill)
            </p>
            <div className="divide-y divide-gray-100 text-[13px]">
              {quantRows.map((r) => (
                <div key={r.label} className="flex items-center justify-between py-2.5">
                  <span
                    className="inline-flex items-center gap-1 text-gray-600"
                    title={r.tip}
                  >
                    {r.label}
                    <Info className="h-3.5 w-3.5 text-blue-500" />
                  </span>
                  <span className="font-mono font-bold tabular-nums text-[#171725]">
                    {r.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            id="riskometer"
            className="scroll-mt-24 rounded-[8px] border border-gray-200 bg-white p-5"
          >
            <h2 className="mb-1 font-serif italic text-[22px] font-bold text-[#171725]">
              Riskometer
            </h2>
            <p className="mb-5 text-[11px] text-gray-400">
              Estimated from fund category &amp; annualized volatility
            </p>

            <div className="relative pt-7">
              {/* Crimson pointer pin */}
              <div
                className="absolute top-0 -translate-x-1/2"
                style={{ left: `${pinLeftPct}%` }}
              >
                <div className="h-5 w-5 rounded-full border-2 border-white bg-[#be1f24] shadow-md" />
                <div className="mx-auto -mt-1 h-0 w-0 border-x-[5px] border-t-[6px] border-x-transparent border-t-[#be1f24]" />
              </div>

              <div className="grid grid-cols-6 gap-0.5 overflow-hidden rounded-full">
                {RISK_STEPS.map((s) => (
                  <div
                    key={s.score}
                    className="h-2.5"
                    style={{ backgroundColor: s.color }}
                  />
                ))}
              </div>
              <div className="mt-2 grid grid-cols-6 gap-0.5 text-center text-[9.5px] font-semibold leading-tight text-gray-500">
                {RISK_STEPS.map((s) => (
                  <span
                    key={s.score}
                    className={cn(
                      s.score === fund.quant.riskScore && "font-bold text-[#be1f24]"
                    )}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[4px] bg-[#fef2f2] px-3 py-2 text-center text-[12.5px] font-bold text-[#be1f24]">
              Estimated Risk: {fund.quant.riskLevel}
            </div>
          </div>

          <div className="rounded-[8px] border border-dashed border-gray-300 bg-[#f8fafc] p-4 text-[12px] leading-relaxed text-gray-600">
            <strong className="text-[#171725]">Data Transparency:</strong> NAV
            history, Trailing Returns, Std Deviation, Sharpe, Sortino, Alpha,
            Beta, and Max Drawdown are calculated mathematically from official
            daily AMFI NAV feeds (via <code>mfapi.in</code>). Exact AUM, Expense
            Ratio, and Stock Holdings are published monthly in AMC factsheets and
            are not included in the free AMFI NAV feed.
          </div>
        </aside>
      </div>
    </div>
  );
}
