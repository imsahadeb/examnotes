"use client";

import { useState } from "react";
import Link from "next/link";
import { symbolToSlug } from "@/lib/tradingview";
import type { MarketQuote } from "@/lib/types";
import { cn } from "@/lib/utils";

export function IndicesGridClient({ quotes }: { quotes: MarketQuote[] }) {
  const [regionTab, setRegionTab] = useState<"india" | "global">("india");
  const [exchange, setExchange] = useState<"NSE" | "BSE">("NSE");

  const indiaNse = quotes.filter(
    (q) =>
      q.assetClass === "Indices" &&
      q.region === "India" &&
      !q.symbol.startsWith("BSE") &&
      q.symbol !== "SENSEX"
  );
  const indiaBse = quotes.filter(
    (q) =>
      q.assetClass === "Indices" &&
      (q.symbol.startsWith("BSE") || q.symbol === "SENSEX")
  );
  const global = quotes.filter(
    (q) => q.assetClass === "Indices" && q.region !== "India"
  );

  const list =
    regionTab === "global"
      ? global
      : exchange === "NSE"
      ? indiaNse
      : indiaBse;

  return (
    <div>
      {/* Header Controls matching ET Now */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
        <div className="inline-flex overflow-hidden rounded-full border border-gray-200 bg-[#f8fafc] p-0.5 text-[11.5px] font-bold uppercase tracking-wide">
          <button
            type="button"
            onClick={() => setRegionTab("india")}
            className={cn(
              "rounded-full px-4 py-1.5 transition",
              regionTab === "india"
                ? "bg-[#be1f24] text-white"
                : "text-gray-600 hover:text-[#171725]"
            )}
          >
            Indian Indices
          </button>
          <button
            type="button"
            onClick={() => setRegionTab("global")}
            className={cn(
              "rounded-full px-4 py-1.5 transition",
              regionTab === "global"
                ? "bg-[#be1f24] text-white"
                : "text-gray-600 hover:text-[#171725]"
            )}
          >
            Global Indices
          </button>
        </div>

        {regionTab === "india" && (
          <div className="inline-flex overflow-hidden rounded-[4px] border border-gray-300 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setExchange("NSE")}
              className={cn(
                "px-2.5 py-1 transition",
                exchange === "NSE" ? "bg-[#171725] text-white" : "bg-white text-gray-600"
              )}
            >
              NSE
            </button>
            <button
              type="button"
              onClick={() => setExchange("BSE")}
              className={cn(
                "px-2.5 py-1 transition",
                exchange === "BSE" ? "bg-[#171725] text-white" : "bg-white text-gray-600"
              )}
            >
              BSE
            </button>
          </div>
        )}
      </div>

      <h2 className="mb-4 text-[13px] font-bold uppercase tracking-[0.06em] text-[#be1f24]">
        {regionTab === "global" ? "Global Indices" : `${exchange} Indices`}
      </h2>

      {list.length === 0 ? (
        <div className="rounded-[6px] border border-dashed border-gray-300 bg-[#f8fafc] py-12 text-center text-[13.5px] text-gray-500">
          Live indices quotes are refreshing — please check back shortly.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {list.map((q) => {
            const pos = q.changePercent >= 0;
            const prevClose = q.price - q.change;
            // Approximate intraday bar placement from % move for visual scanning
            const barPos = Math.min(92, Math.max(8, 50 + q.changePercent * 12));
            return (
              <Link
                key={q.symbol}
                href={`/markets/${symbolToSlug(q.symbol)}`}
                className="group rounded-[6px] border border-gray-200 bg-white p-4 transition hover:border-[#be1f24]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[15px] font-bold text-[#171725] group-hover:text-[#be1f24]">
                      {q.name}
                    </h3>
                    <div className="mt-0.5 text-[11.5px] text-gray-500">
                      Prev Close:{" "}
                      <span className="font-sans font-normal tabular-nums text-[#475569]">
                        {prevClose.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-sans tabular-nums">
                    <div className="text-[11px] font-medium text-gray-400">
                      LTP:{" "}
                      <span className="text-[15px] font-medium text-[#1f2937]">
                        {q.price.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "mt-0.5 text-[12px] font-semibold",
                        pos ? "text-[#047857]" : "text-[#be1f24]"
                      )}
                    >
                      {pos ? "▲" : "▼"} {Math.abs(q.change).toFixed(2)} (
                      {Math.abs(q.changePercent).toFixed(2)}%)
                    </div>
                  </div>
                </div>

                {/* Clean horizontal momentum bar */}
                <div className="mt-4">
                  <div className="mb-1 flex items-center justify-between text-[10.5px] text-gray-400">
                    <span>Symbol: {q.symbol}</span>
                    <span className={pos ? "text-[#047857]" : "text-[#be1f24]"}>
                      {pos ? "Bullish session" : "Bearish session"}
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        pos ? "bg-[#047857]" : "bg-[#be1f24]"
                      )}
                      style={{ width: `${barPos}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
