"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { StockBadge } from "@/components/StockBadge";
import type { CandleBar, TechnicalSummary } from "@/lib/chart-data";
import type { Nifty50Snapshot } from "@/lib/nifty50-live";
import type { NseLiveSnapshot } from "@/lib/nse-live";
import { symbolToSlug } from "@/lib/tradingview";
import type { MarketQuote } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

function heatBg(pct: number): string {
  if (pct >= 2.5) return "#047857";
  if (pct >= 1.2) return "#059669";
  if (pct >= 0.3) return "#10b981";
  if (pct > 0) return "#34d399";
  if (pct === 0) return "#64748b";
  if (pct > -0.6) return "#f87171";
  if (pct > -1.8) return "#ef4444";
  if (pct > -3.0) return "#dc2626";
  return "#b91c1c";
}

function fmtTurnoverCr(val: number): string {
  if (!val || val <= 0) return "—";
  const cr = val / 1e7;
  return `${cr.toLocaleString("en-IN", { maximumFractionDigits: 1 })} Cr`;
}

function pctFromBars(candles: CandleBar[], lookback: number): number | null {
  if (candles.length < 2) return null;
  const idx = Math.max(0, candles.length - 1 - lookback);
  const base = candles[idx]?.close;
  const last = candles[candles.length - 1]?.close;
  if (!base || !last) return null;
  return ((last - base) / base) * 100;
}

export function MarketInsightsGrid({
  symbol,
  candles,
  dayHigh,
  dayLow,
  price,
  technicals,
  marketQuotes,
  nse,
  nifty50,
  assetClass,
}: {
  symbol: string;
  candles: CandleBar[];
  dayHigh: number;
  dayLow: number;
  price: number;
  technicals: TechnicalSummary;
  marketQuotes: MarketQuote[];
  nse: NseLiveSnapshot;
  nifty50?: Nifty50Snapshot;
  assetClass: string;
}) {
  const [heatFilter, setHeatFilter] = useState<"all" | "gainers" | "losers">("all");
  const [moverTab, setMoverTab] = useState<"gainers" | "losers" | "heavyweights">("gainers");

  // Classic Pivot Levels from current H/L/C
  const pivots = useMemo(() => {
    const last = candles[candles.length - 1];
    const h = dayHigh > 0 ? dayHigh : last?.high ?? price;
    const l = dayLow > 0 ? dayLow : last?.low ?? price;
    const c = price || last?.close || 0;
    const p = (h + l + c) / 3;
    const r1 = 2 * p - l;
    const s1 = 2 * p - h;
    const r2 = p + (h - l);
    const s2 = p - (h - l);
    return { s2, s1, p, r1, r2 };
  }, [candles, dayHigh, dayLow, price]);

  // Performance chips from candle history
  const returns = useMemo(() => {
    if (candles.length < 25) return [];
    const items: Array<{ label: string; value: number | null }> = [
      { label: "1W", value: pctFromBars(candles, 5) },
      { label: "1M", value: pctFromBars(candles, 21) },
      { label: "3M", value: pctFromBars(candles, 63) },
      { label: "6M", value: pctFromBars(candles, candles.length - 1) },
    ];
    return items.filter((i): i is { label: string; value: number } => i.value !== null);
  }, [candles]);

  // Exact 50-stock Nifty 50 breadth when available
  const vix = marketQuotes.find((q) => q.symbol.toUpperCase() === "INDIAVIX");
  const hasFull50 = Boolean(nifty50 && nifty50.stocks.length >= 40);
  const stockPool = marketQuotes.filter((q) => q.assetClass === "Stocks");
  const advCount = hasFull50
    ? nifty50!.advances
    : nse.gainers.length + stockPool.filter((s) => s.changePercent >= 0).length;
  const decCount = hasFull50
    ? nifty50!.declines
    : nse.losers.length + stockPool.filter((s) => s.changePercent < 0).length;
  const totalBreadth = Math.max(1, advCount + decCount);
  const advPct = Math.round((advCount / totalBreadth) * 100);

  const sentimentScore = Math.max(
    10,
    Math.min(90, Math.round(advPct * 0.55 + (technicals.score + 1) * 22.5))
  );
  const sentimentLabel =
    sentimentScore >= 65
      ? "Bullish"
      : sentimentScore >= 54
      ? "Neutral-Bullish"
      : sentimentScore >= 46
      ? "Neutral"
      : sentimentScore >= 35
      ? "Neutral-Bearish"
      : "Bearish";

  // All 50 Nifty 50 heatmap tiles
  const allHeatTiles = useMemo(() => {
    if (hasFull50) {
      return nifty50!.stocks.map((s) => ({
        symbol: s.symbol,
        name: s.name,
        price: s.price,
        pct: s.changePercent,
        sector: s.sector,
        marketCap: s.marketCap,
      }));
    }
    const map = new Map<string, { symbol: string; name: string; price: number; pct: number; sector: string; marketCap: number }>();
    for (const s of stockPool) {
      map.set(s.symbol, { symbol: s.symbol, name: s.name, price: s.price, pct: s.changePercent, sector: "NSE", marketCap: 1 });
    }
    return Array.from(map.values());
  }, [hasFull50, nifty50, stockPool]);

  const heatmapTiles = useMemo(() => {
    if (heatFilter === "gainers") {
      return allHeatTiles
        .filter((t) => t.pct > 0)
        .sort((a, b) => b.pct - a.pct);
    }
    if (heatFilter === "losers") {
      return allHeatTiles
        .filter((t) => t.pct < 0)
        .sort((a, b) => a.pct - b.pct);
    }
    return allHeatTiles;
  }, [allHeatTiles, heatFilter]);

  const moverRows = useMemo(() => {
    if (hasFull50) {
      const copy = [...nifty50!.stocks];
      if (moverTab === "gainers") {
        copy.sort((a, b) => b.changePercent - a.changePercent);
      } else if (moverTab === "losers") {
        copy.sort((a, b) => a.changePercent - b.changePercent);
      } else {
        copy.sort((a, b) => b.marketCap - a.marketCap);
      }
      return copy.slice(0, 10).map((s) => ({
        symbol: s.symbol,
        name: s.name,
        price: s.price,
        changePercent: s.changePercent,
        meta: fmtTurnoverCr(s.turnover),
      }));
    }
    const list = moverTab === "losers" ? nse.losers : nse.gainers;
    return list.slice(0, 10).map((m) => ({
      symbol: m.symbol,
      name: m.name,
      price: m.price,
      changePercent: m.changePercent,
      meta: m.turnover || "—",
    }));
  }, [hasFull50, nifty50, moverTab, nse.gainers, nse.losers]);

  const fmtLevel = (val: number) =>
    val >= 1000
      ? val.toLocaleString("en-IN", { maximumFractionDigits: 0 })
      : val.toFixed(assetClass === "Currencies" ? 4 : 2);

  return (
    <div className="space-y-5">
      {/* Row 1: Market Sentiment & Breadth + Returns & Key Levels */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2">
            <h3 className="text-[11.5px] font-bold uppercase tracking-wider text-gray-900">
              {hasFull50 ? "Nifty 50 Sentiment & Breadth" : "Market Sentiment & Breadth"}
            </h3>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-bold",
                sentimentScore >= 55
                  ? "bg-emerald-50 text-[#047857]"
                  : sentimentScore <= 45
                  ? "bg-red-50 text-[#b91c1c]"
                  : "bg-gray-100 text-gray-700"
              )}
            >
              {sentimentLabel}
            </span>
          </div>

          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div className="bg-[#047857] transition-all" style={{ width: `${advPct}%` }} />
            <div className="bg-[#dc2626] transition-all" style={{ width: `${100 - advPct}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11.5px] font-semibold">
            <span className="text-[#047857]">Advances: {advCount}</span>
            {hasFull50 && nifty50!.unchanged > 0 && (
              <span className="text-gray-400">Unch: {nifty50!.unchanged}</span>
            )}
            <span className="text-[#dc2626]">Declines: {decCount}</span>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-[11.5px]">
            {vix ? (
              <span className="rounded bg-[#f8fafc] px-2.5 py-1 font-mono text-gray-700 ring-1 ring-gray-200">
                India VIX: <strong>{vix.price.toFixed(2)}</strong>{" "}
                <span className="text-gray-500">
                  ({vix.price < 15 ? "Low Vol" : vix.price < 22 ? "Moderate" : "High Vol"})
                </span>
              </span>
            ) : (
              <span className="text-gray-500">Breadth across {allHeatTiles.length} stocks</span>
            )}
            <div className="flex items-center gap-2">
              <div className="relative h-1.5 w-24 rounded-full bg-gradient-to-r from-[#dc2626] via-gray-300 to-[#047857]">
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#171725] shadow"
                  style={{ left: `${sentimentScore}%` }}
                />
              </div>
              <span className="font-mono text-[11px] font-bold text-[#171725]">
                {sentimentScore}/100
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2">
            <h3 className="text-[11.5px] font-bold uppercase tracking-wider text-gray-900">
              Returns &amp; Key Levels
            </h3>
            <span className="font-mono text-[10px] font-semibold text-gray-400">
              {symbol}
            </span>
          </div>

          {returns.length > 0 && (
            <div className="mb-3 grid grid-cols-4 gap-2">
              {returns.map((r) => {
                const pos = r.value >= 0;
                return (
                  <div
                    key={r.label}
                    className={cn(
                      "rounded border px-2 py-1.5 text-center font-mono text-[11px] tabular-nums",
                      pos
                        ? "border-emerald-200 bg-emerald-50/70 text-[#047857]"
                        : "border-red-200 bg-red-50/70 text-[#b91c1c]"
                    )}
                  >
                    <div className="text-[10px] font-semibold text-gray-500">{r.label}</div>
                    <div className="font-bold">
                      {pos ? "+" : ""}
                      {r.value.toFixed(1)}%
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-5 gap-1.5 border-t border-gray-100 pt-2.5 text-center font-mono text-[11px] tabular-nums">
            {[
              ["S2", pivots.s2, "text-[#b91c1c]"],
              ["S1", pivots.s1, "text-[#dc2626]"],
              ["Pivot", pivots.p, "text-[#171725]"],
              ["R1", pivots.r1, "text-[#059669]"],
              ["R2", pivots.r2, "text-[#047857]"],
            ].map(([label, val, color]) => (
              <div key={String(label)} className="rounded bg-[#f8fafc] px-1 py-1.5">
                <div className="text-[9.5px] font-semibold uppercase text-gray-400">{label}</div>
                <div className={cn("font-bold", String(color))}>{fmtLevel(Number(val))}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: FULL 50-STOCK NIFTY 50 HEATMAP */}
      <div className="rounded-[6px] border border-gray-200 bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
          <div className="flex items-center gap-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-gray-900">
              Nifty 50 Heatmap
            </h3>
            <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gray-600">
              {heatmapTiles.length} / {allHeatTiles.length} stocks
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase">
            {(
              [
                ["all", `All (${allHeatTiles.length})`],
                ["gainers", `Gainers (${advCount})`],
                ["losers", `Losers (${decCount})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setHeatFilter(id)}
                className={cn(
                  "rounded px-2.5 py-1 transition",
                  heatFilter === id
                    ? "bg-[#171725] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10">
          {heatmapTiles.map((tile) => (
            <Link
              key={`${heatFilter}-${tile.symbol}`}
              href={`/markets/${symbolToSlug(tile.symbol)}`}
              title={`${tile.name} (${tile.sector}) — ₹${tile.price.toFixed(2)} (${tile.pct >= 0 ? "+" : ""}${tile.pct.toFixed(2)}%)`}
              className="flex min-h-[54px] flex-col items-center justify-center rounded-[3px] px-1 py-1.5 text-center text-white transition hover:scale-[1.03] hover:opacity-95"
              style={{ backgroundColor: heatBg(tile.pct) }}
            >
              <span className="w-full truncate text-[9.5px] font-bold leading-tight tracking-tight">
                {tile.symbol}
              </span>
              <span className="mt-0.5 font-mono text-[9.5px] font-semibold tabular-nums">
                {tile.pct >= 0 ? "+" : ""}
                {tile.pct.toFixed(2)}%
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Row 3: Full Nifty 50 Constituents & Movers Table */}
      <div className="rounded-[6px] border border-gray-200 bg-white p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
          <h3 className="text-[12px] font-bold uppercase tracking-wider text-gray-900">
            Nifty 50 Constituents &amp; Movers (Top 10)
          </h3>
          <div className="flex gap-3 text-[11px] font-bold uppercase">
            {(
              [
                ["gainers", "Top Gainers"],
                ["losers", "Top Losers"],
                ["heavyweights", "Heavyweights"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMoverTab(id)}
                className={cn(
                  "pb-1 transition",
                  moverTab === id
                    ? "border-b-2 border-[#be1f24] text-[#171725]"
                    : "text-gray-400 hover:text-[#171725]"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-gray-100 text-[10.5px] uppercase text-gray-400">
                <th className="py-2 font-medium">Stock</th>
                <th className="py-2 text-right font-medium">Price (₹)</th>
                <th className="py-2 text-right font-medium">Chg %</th>
                <th className="hidden py-2 text-right font-medium sm:table-cell">Turnover</th>
              </tr>
            </thead>
            <tbody key={moverTab} className="divide-y divide-gray-100">
              {moverRows.map((m, i) => {
                const pos = m.changePercent >= 0;
                return (
                  <tr
                    key={`${moverTab}-${m.symbol}`}
                    className={cn("hover:bg-gray-50", i % 2 === 1 && "bg-[#f8f9fa]")}
                  >
                    <td className="py-2 pr-2">
                      <Link
                        href={`/markets/${symbolToSlug(m.symbol)}`}
                        className="flex items-center gap-2.5 font-semibold text-[#171725] hover:text-[#be1f24]"
                      >
                        <StockBadge symbol={m.symbol} size="sm" />
                        <div className="min-w-0">
                          <div className="truncate">{m.name}</div>
                          <div className="font-mono text-[10px] font-normal text-[#1e3a8a]">
                            {m.symbol}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="py-2 text-right font-mono font-semibold tabular-nums text-[#171725]">
                      {formatPrice(m.price, "Stocks", "INR")}
                    </td>
                    <td
                      className={cn(
                        "py-2 text-right font-mono font-bold tabular-nums",
                        pos ? "text-[#047857]" : "text-[#dc2626]"
                      )}
                    >
                      {pos ? "+" : ""}
                      {m.changePercent.toFixed(2)}%
                    </td>
                    <td className="hidden py-2 text-right font-mono text-[11px] text-gray-500 sm:table-cell">
                      {m.meta}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
