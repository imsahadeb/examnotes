"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { MarketQuote } from "@/lib/types";
import { symbolToSlug } from "@/lib/tradingview";
import { cn, formatPrice } from "@/lib/utils";

const ASSET_TABS: Array<MarketQuote["assetClass"]> = [
  "Indices",
  "Stocks",
  "Commodities",
  "Currencies",
  "Crypto",
];

function MiniSparkline({
  data,
  positive,
}: {
  data: number[];
  positive: boolean;
}) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 68;
  const h = 22;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <polyline
        fill="none"
        stroke={positive ? "#047857" : "#dc2626"}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function MarketsWidget({
  quotes: initialQuotes,
  hasLiveCrypto: initialCrypto,
  hasLiveStocks: initialStocks,
}: {
  quotes: MarketQuote[];
  hasLiveCrypto: boolean;
  hasLiveStocks: boolean;
}) {
  const [activeTab, setActiveTab] =
    useState<MarketQuote["assetClass"]>("Indices");
  const [indexRegion, setIndexRegion] = useState<"All" | "India" | "Global">("All");
  const [quotes, setQuotes] = useState<MarketQuote[]>(initialQuotes);
  const [hasLiveCrypto, setHasLiveCrypto] = useState(initialCrypto);
  const [hasLiveStocks, setHasLiveStocks] = useState(initialStocks);
  const [flashMap, setFlashMap] = useState<Record<string, "up" | "down">>({});

  // Quietly refresh live quotes every 45 seconds without reloading the page
  useEffect(() => {
    const timer = setInterval(async () => {
      try {
        const res = await fetch("/api/markets", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as {
          quotes: MarketQuote[];
          hasLiveCrypto: boolean;
          hasLiveStocks: boolean;
        };
        setQuotes((prev) => {
          const nextFlashes: Record<string, "up" | "down"> = {};
          for (const next of data.quotes) {
            const old = prev.find((p) => p.symbol === next.symbol);
            if (old && old.price !== next.price) {
              nextFlashes[next.symbol] = next.price > old.price ? "up" : "down";
            }
          }
          if (Object.keys(nextFlashes).length > 0) {
            setFlashMap(nextFlashes);
            setTimeout(() => setFlashMap({}), 900);
          }
          return data.quotes;
        });
        setHasLiveCrypto(data.hasLiveCrypto);
        setHasLiveStocks(data.hasLiveStocks);
      } catch {
        // Keep last displayed quotes smoothly
      }
    }, 45_000);
    return () => clearInterval(timer);
  }, []);

  const rows = quotes.filter((q) => {
    if (q.assetClass !== activeTab) return false;
    if (activeTab === "Indices" && indexRegion !== "All") {
      return (q.region ?? "Global") === indexRegion;
    }
    return true;
  });

  return (
    <section id="markets" className="border border-gray-200 bg-white">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#b91c1c] px-4 py-3 sm:px-5">
        <h2 className="font-serif text-[22px] font-medium tracking-tight text-gray-900">
          Markets Overview
        </h2>
        <p className="text-[12px] text-gray-500">
          {hasLiveCrypto || hasLiveStocks ? "Live market quotes" : "Market quotes"} · Click any row for interactive chart
        </p>
      </div>

      {/* Category tabs */}
      <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-gray-200 bg-[#f8fafc] px-4 sm:px-5">
        {ASSET_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "shrink-0 border-b-2 px-3 py-2.5 text-[12px] font-bold transition",
                active
                  ? "border-[#dc2626] text-[#b91c1c]"
                  : "border-transparent text-gray-600 hover:text-[#b91c1c]"
              )}
            >
              {tab === "Stocks" ? "Indian Stocks" : tab}
            </button>
          );
        })}
      </div>

      {/* Index region sub-tabs */}
      {activeTab === "Indices" && (
        <div className="flex items-center gap-1.5 border-b border-gray-200 bg-white px-4 py-2 sm:px-5">
          {(["All", "India", "Global"] as const).map((reg) => (
            <button
              key={reg}
              type="button"
              onClick={() => setIndexRegion(reg)}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-bold transition",
                indexRegion === reg
                  ? "bg-[#1e3a8a] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
              )}
            >
              {reg === "All" ? "All Indices" : `${reg} Indices`}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-gray-200 text-[11px] font-bold uppercase tracking-wider text-gray-500">
              <th className="px-4 py-2.5 sm:px-5">Instrument</th>
              <th className="px-3 py-2.5 text-right">Price</th>
              <th className="px-3 py-2.5 text-right">Change</th>
              <th className="px-3 py-2.5 text-right">% Chg</th>
              <th className="hidden px-3 py-2.5 text-right sm:table-cell">7D Trend</th>
              <th className="hidden px-4 py-2.5 text-right md:table-cell">Chart</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((q) => {
              const pos = q.changePercent >= 0;
              const flash = flashMap[q.symbol];
              const href = `/markets/${symbolToSlug(q.symbol)}`;
              return (
                <tr
                  key={q.symbol}
                  className={cn(
                    "transition-colors duration-300 hover:bg-[#f8fafc]",
                    flash === "up" && "bg-emerald-50",
                    flash === "down" && "bg-red-50"
                  )}
                >
                  <td className="px-4 py-2.5 sm:px-5">
                    <Link href={href} className="group block">
                      <div className="font-semibold text-gray-900 group-hover:text-[#b91c1c]">
                        {q.name}
                      </div>
                      <div className="font-mono text-[11px] font-semibold text-[#1e3a8a]">
                        {q.symbol}
                        {q.assetClass === "Indices" && q.region && (
                          <span
                            className={cn(
                              "ml-1.5 rounded px-1.5 py-0.5 font-sans text-[9.5px] font-bold uppercase",
                              q.region === "India"
                                ? "bg-amber-50 text-amber-800"
                                : "bg-blue-50 text-[#1e3a8a]"
                            )}
                          >
                            {q.region}
                          </span>
                        )}
                        {q.assetClass === "Stocks" && q.currency === "INR" && (
                          <span className="ml-1.5 rounded bg-gray-100 px-1.5 py-0.5 font-sans text-[9.5px] font-bold text-gray-600">
                            NSE
                          </span>
                        )}
                        {q.source.includes("Live") && (
                          <span className="ml-1.5 font-sans text-[10px] font-bold text-[#047857]">
                            LIVE
                          </span>
                        )}
                      </div>
                    </Link>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-semibold text-gray-900 tabular-nums">
                    <Link href={href} className="block">
                      {formatPrice(q.price, q.assetClass, q.currency)}
                    </Link>
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 text-right font-mono font-medium tabular-nums",
                      pos ? "text-[#047857]" : "text-[#dc2626]"
                    )}
                  >
                    {pos ? "+" : ""}
                    {q.change.toFixed(q.assetClass === "Currencies" ? 4 : 2)}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    <span
                      className={cn(
                        "font-mono text-[12px] font-semibold",
                        pos ? "text-[#047857]" : "text-[#dc2626]"
                      )}
                    >
                      {pos ? "+" : ""}
                      {q.changePercent.toFixed(2)}%
                    </span>
                  </td>
                  <td className="hidden px-3 py-2.5 sm:table-cell">
                    <div className="flex justify-end">
                      <MiniSparkline data={q.sparkline} positive={pos} />
                    </div>
                  </td>
                  <td className="hidden px-4 py-2.5 text-right md:table-cell">
                    <Link
                      href={href}
                      className="text-[12px] font-semibold text-[#b91c1c] hover:underline"
                    >
                      Live →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
