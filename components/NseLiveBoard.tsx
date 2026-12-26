"use client";

import { useState } from "react";
import Link from "next/link";
import { StockBadge } from "@/components/StockBadge";
import type { NseLiveSnapshot } from "@/lib/nse-live";
import { symbolToSlug } from "@/lib/tradingview";
import { cn, formatPrice } from "@/lib/utils";

type BoardTab = "active" | "gainers" | "losers" | "high52" | "ipos" | "events";

const TABS: Array<{ id: BoardTab; label: string }> = [
  { id: "active", label: "Most Traded" },
  { id: "gainers", label: "Top Gainers" },
  { id: "losers", label: "Top Losers" },
  { id: "high52", label: "52W High" },
  { id: "ipos", label: "Upcoming IPOs" },
  { id: "events", label: "Results & Events" },
];

export function NseLiveBoard({ nse }: { nse: NseLiveSnapshot }) {
  const [tab, setTab] = useState<BoardTab>("active");

  const stockRows =
    tab === "gainers"
      ? nse.gainers
      : tab === "losers"
      ? nse.losers
      : tab === "high52"
      ? nse.high52
      : nse.mostActive;

  return (
    <section className="rounded-[6px] border border-gray-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#b91c1c] px-4 py-3 sm:px-5">
        <div>
          <h2 className="font-serif text-[22px] font-medium tracking-tight text-gray-900">
            Live NSE Movers, IPOs &amp; Corporate Events
          </h2>
          <p className="text-[12px] text-gray-500">
            Dynamic Indian market screeners — click any stock to open its live chart.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#047857]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#047857]" />
          {nse.source}
        </span>
      </div>

      <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-gray-200 bg-[#f8fafc] px-4 sm:px-5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "shrink-0 border-b-2 px-3 py-2.5 text-[12px] font-bold transition whitespace-nowrap",
              tab === t.id
                ? "border-[#dc2626] text-[#b91c1c]"
                : "border-transparent text-gray-600 hover:text-[#b91c1c]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "ipos" ? (
        nse.ipos.length === 0 ? (
          <div className="p-8 text-center text-[13px] text-gray-500">
            No upcoming NSE IPOs currently listed.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-500">
                  <th className="px-4 py-2.5 sm:px-5">Company</th>
                  <th className="px-3 py-2.5">Open → Close</th>
                  <th className="px-3 py-2.5">Price Band</th>
                  <th className="px-3 py-2.5">Type</th>
                  <th className="px-4 py-2.5 text-right sm:px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {nse.ipos.map((ipo, i) => (
                  <tr
                    key={`${ipo.companyName}-${i}`}
                    className={i % 2 === 1 ? "bg-[#f8f9fa]" : "bg-white"}
                  >
                    <td className="px-4 py-3 font-semibold text-gray-900 sm:px-5">
                      {ipo.companyName}
                      {ipo.symbol && (
                        <span className="ml-2 font-mono text-[11px] font-normal text-gray-400">
                          {ipo.symbol}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 font-mono text-[12px] text-gray-700">
                      {ipo.issueStartDate} → {ipo.issueEndDate}
                    </td>
                    <td className="px-3 py-3 font-mono font-semibold text-gray-900">
                      {ipo.issuePrice}
                    </td>
                    <td className="px-3 py-3 text-[12px] text-gray-600">
                      {ipo.issueType || "Mainboard"}
                    </td>
                    <td className="px-4 py-3 text-right sm:px-5">
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        {ipo.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : tab === "events" ? (
        <div className="divide-y divide-gray-100">
          {nse.events.map((ev, i) => (
            <div
              key={`${ev.symbol}-${ev.date}-${i}`}
              className={cn(
                "flex flex-wrap items-start justify-between gap-3 px-4 py-3 text-[13px] sm:px-5",
                i % 2 === 1 && "bg-[#f8f9fa]"
              )}
            >
              <Link
                href={`/markets/${symbolToSlug(ev.symbol)}`}
                className="group flex min-w-0 flex-1 items-start gap-2.5"
              >
                <StockBadge symbol={ev.symbol} size="sm" />
                <div className="min-w-0">
                  <div className="font-semibold text-gray-900 group-hover:text-[#b91c1c]">
                    {ev.company}{" "}
                    <span className="font-mono text-[11px] font-normal text-[#1e3a8a]">
                      {ev.symbol}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[12px] text-gray-500">
                    {ev.description}
                  </div>
                </div>
              </Link>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#1e3a8a]">
                  {ev.purpose}
                </span>
                <span className="font-mono text-[11.5px] font-semibold text-gray-600">
                  {ev.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : stockRows.length === 0 ? (
        <div className="p-8 text-center text-[13px] text-gray-500">
          Live NSE feed is temporarily unavailable — showing benchmark data below.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-500">
                <th className="px-4 py-2.5 sm:px-5">Stock</th>
                <th className="px-3 py-2.5 text-right">LTP (₹)</th>
                <th className="px-3 py-2.5 text-right">Change</th>
                <th className="px-3 py-2.5 text-right">Chg %</th>
                <th className="hidden px-4 py-2.5 text-right sm:table-cell sm:px-5">
                  {tab === "high52" ? "New 52W High" : "Turnover / Vol"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stockRows.map((row, i) => {
                const pos = row.changePercent >= 0;
                return (
                  <tr
                    key={`${tab}-${row.symbol}`}
                    className={cn(
                      "transition hover:bg-gray-50",
                      i % 2 === 1 && "bg-[#f8f9fa]"
                    )}
                  >
                    <td className="px-4 py-2.5 sm:px-5">
                      <Link
                        href={`/markets/${symbolToSlug(row.symbol)}`}
                        className="group flex items-center gap-2.5"
                      >
                        <StockBadge symbol={row.symbol} size="sm" />
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-gray-900 group-hover:text-[#b91c1c]">
                            {row.name}
                          </div>
                          <div className="font-mono text-[11px] text-[#1e3a8a]">
                            {row.symbol}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono font-semibold tabular-nums text-gray-900">
                      {formatPrice(row.price, "Stocks", "INR")}
                    </td>
                    <td
                      className={cn(
                        "px-3 py-2.5 text-right font-mono font-medium tabular-nums",
                        pos ? "text-[#047857]" : "text-[#dc2626]"
                      )}
                    >
                      {row.change >= 0 ? "+" : ""}
                      {row.change.toFixed(2)}
                    </td>
                    <td
                      className={cn(
                        "px-3 py-2.5 text-right font-mono font-bold tabular-nums",
                        pos ? "text-[#047857]" : "text-[#dc2626]"
                      )}
                    >
                      {pos ? "+" : ""}
                      {row.changePercent.toFixed(2)}%
                    </td>
                    <td className="hidden px-4 py-2.5 text-right font-mono text-[12px] text-gray-600 sm:table-cell sm:px-5">
                      {tab === "high52" && row.high52
                        ? formatPrice(row.high52, "Stocks", "INR")
                        : row.turnover || row.volume || "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
