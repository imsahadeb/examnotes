"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronsRight } from "lucide-react";
import { StockBadge } from "@/components/StockBadge";
import {
  SortableTh,
  compareValues,
  parseDateMs,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import type { NseEventItem, NseLiveSnapshot, NseMoverItem } from "@/lib/nse-live";
import { symbolToSlug } from "@/lib/tradingview";
import type { MarketQuote } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

/* ==================== 1. INDICES OVERVIEW TABLE (NSE / BSE) ==================== */

const NSE_INDEX_SYMBOLS = ["NIFTY", "BANKNIFTY", "FINNIFTY", "NIFTYIT", "NIFTYMID50", "NIFTYNEXT50"];
const BSE_INDEX_SYMBOLS = ["SENSEX", "BSEBANKEX", "BSE100", "BSE200", "BSE500", "BSEIT"];

export function IndicesOverviewTable({ quotes }: { quotes: MarketQuote[] }) {
  const [ex, setEx] = useState<"NSE" | "BSE">("NSE");
  const [idxSort, setIdxSort] = useState<SortState | null>(null);
  const syms = ex === "NSE" ? NSE_INDEX_SYMBOLS : BSE_INDEX_SYMBOLS;
  const rows = syms
    .map((s) => quotes.find((q) => q.symbol.toUpperCase() === s))
    .filter((q): q is MarketQuote => Boolean(q));

  const baseFallback =
    rows.length > 0
      ? rows
      : quotes.filter((q) => q.assetClass === "Indices").slice(0, 6);
  const fallback = idxSort
    ? [...baseFallback].sort((a, b) => {
        const { key, dir } = idxSort;
        if (key === "name") return compareValues(a.name, b.name, dir);
        if (key === "price") return compareValues(a.price, b.price, dir);
        if (key === "change") return compareValues(a.change, b.change, dir);
        if (key === "pct") return compareValues(a.changePercent, b.changePercent, dir);
        if (key === "prev") return compareValues(a.price - a.change, b.price - b.change, dir);
        return 0;
      })
    : baseFallback;

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/markets/indices"
          className="inline-flex items-center gap-1 text-[13px] font-bold uppercase tracking-[0.06em] text-[#be1f24] hover:underline"
        >
          Indices
          <ChevronsRight className="h-4 w-4" />
        </Link>
        <div className="flex items-center gap-2.5">
          <span className="hidden text-[11px] text-gray-400 sm:inline">
            Live Market Feed
          </span>
          <div className="inline-flex overflow-hidden rounded-[4px] border border-gray-300 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setEx("NSE")}
              className={cn(
                "px-2.5 py-1 transition",
                ex === "NSE"
                  ? "bg-[#171725] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              )}
            >
              NSE
            </button>
            <button
              type="button"
              onClick={() => setEx("BSE")}
              className={cn(
                "px-2.5 py-1 transition",
                ex === "BSE"
                  ? "bg-[#171725] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              )}
            >
              BSE
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-gray-200 bg-[#f8fafc] text-[11.5px] font-medium text-gray-500">
            <tr>
              <SortableTh label="Index Name" sortKey="name" sort={idxSort} onSort={(k) => setIdxSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-2.5" />
              <SortableTh label="Current Value" sortKey="price" sort={idxSort} onSort={(k) => setIdxSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5" />
              <SortableTh label="Change (₹)" sortKey="change" sort={idxSort} onSort={(k) => setIdxSort((p) => toggleSort(p, k, "desc"))} align="right" className="hidden px-3 py-2.5 sm:table-cell" />
              <SortableTh label="% Change" sortKey="pct" sort={idxSort} onSort={(k) => setIdxSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5" />
              <SortableTh label="Prev Close" sortKey="prev" sort={idxSort} onSort={(k) => setIdxSort((p) => toggleSort(p, k, "desc"))} align="right" className="hidden px-4 py-2.5 md:table-cell" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {fallback.map((q) => {
              const pos = q.changePercent >= 0;
              const prevClose = q.price - q.change;
              return (
                <tr key={q.symbol} className="transition hover:bg-[#f8fafc]">
                  <td className="px-4 py-3 font-semibold text-[#171725]">
                    <Link
                      href={`/markets/${symbolToSlug(q.symbol)}`}
                      className="hover:text-[#be1f24] hover:underline"
                    >
                      {q.name}
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-right font-sans font-medium tabular-nums text-[#1f2937]">
                    {q.price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td
                    className={cn(
                      "hidden px-3 py-3 text-right font-sans font-semibold tabular-nums sm:table-cell",
                      pos ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {pos ? "▲" : "▼"} {Math.abs(q.change).toFixed(2)}
                  </td>
                  <td
                    className={cn(
                      "px-3 py-3 text-right font-sans font-semibold tabular-nums",
                      pos ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {pos ? "+" : ""}
                    {q.changePercent.toFixed(2)}%
                  </td>
                  <td className="hidden px-4 py-3 text-right font-sans font-normal tabular-nums text-[#475569] md:table-cell">
                    {prevClose.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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

/* ==================== 2. MOST ACTIVE & PERFORMANCE CARDS ==================== */

function MoverMiniList({
  items,
  emptyLabel,
}: {
  items: Array<{ symbol: string; name: string; price: number; changePercent: number; change: number }>;
  emptyLabel: string;
}) {
  if (items.length === 0) {
    return (
      <div className="py-8 text-center text-[12.5px] text-gray-400">
        {emptyLabel}
      </div>
    );
  }
  return (
    <div className="divide-y divide-gray-100">
      {items.slice(0, 5).map((item) => {
        const pos = item.changePercent >= 0;
        return (
          <Link
            key={item.symbol}
            href={`/markets/${symbolToSlug(item.symbol)}`}
            className="flex items-center justify-between gap-3 py-2.5 transition hover:bg-[#f8fafc]"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <StockBadge symbol={item.symbol} size="sm" />
              <span className="truncate text-[13px] font-semibold text-[#171725]">
                {item.name}
              </span>
            </div>
            <div className="shrink-0 text-right font-sans tabular-nums">
              <div className="text-[12.5px] font-medium text-[#1f2937]">
                {formatPrice(item.price, "Stocks", "INR")}
              </div>
              <div
                className={cn(
                  "text-[11px] font-semibold",
                  pos ? "text-[#047857]" : "text-[#be1f24]"
                )}
              >
                {pos ? "+" : ""}
                {item.changePercent.toFixed(2)}%
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function MostActiveAndPerformanceCards({
  nse,
  quotes,
}: {
  nse: NseLiveSnapshot;
  quotes: MarketQuote[];
}) {
  const [activeTab, setActiveTab] = useState<"volume" | "value">("volume");
  const [perfTab, setPerfTab] = useState<"gainers" | "losers">("gainers");

  const fallbackStocks = quotes
    .filter((q) => q.assetClass === "Stocks")
    .map((q) => ({
      symbol: q.symbol,
      name: q.name,
      price: q.price,
      change: q.change,
      changePercent: q.changePercent,
    }));

  const mapNse = (list: NseMoverItem[]) =>
    list.map((m) => ({
      symbol: m.symbol,
      name: m.name,
      price: m.price,
      change: m.change,
      changePercent: m.changePercent,
    }));

  const activeItems =
    nse.mostActive.length > 0
      ? activeTab === "value"
        ? mapNse(nse.mostActive)
        : [...mapNse(nse.mostActive)].reverse()
      : fallbackStocks;

  const perfItems =
    perfTab === "gainers"
      ? nse.gainers.length > 0
        ? mapNse(nse.gainers)
        : [...fallbackStocks].sort((a, b) => b.changePercent - a.changePercent)
      : nse.losers.length > 0
      ? mapNse(nse.losers)
      : [...fallbackStocks].sort((a, b) => a.changePercent - b.changePercent);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* Most Active */}
      <div className="rounded-[6px] border border-gray-200 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <Link
            href="/markets/stocks"
            className="inline-flex items-center gap-1 font-serif italic text-[20px] font-bold text-[#171725] hover:text-[#be1f24]"
          >
            Most Active
            <ChevronsRight className="h-4 w-4 text-[#be1f24]" />
          </Link>
        </div>
        <div className="mb-2 flex gap-4 border-b border-gray-200 text-[11px] font-bold uppercase tracking-wide">
          {(["volume", "value"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(t)}
              className={cn(
                "border-b-2 pb-1.5 transition",
                activeTab === t
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-500 hover:text-[#171725]"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <MoverMiniList
          items={activeItems}
          emptyLabel="Live active stocks load during market feed sync."
        />
      </div>

      {/* Performance */}
      <div className="rounded-[6px] border border-gray-200 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <Link
            href="/markets/stocks"
            className="inline-flex items-center gap-1 font-serif italic text-[20px] font-bold text-[#171725] hover:text-[#be1f24]"
          >
            Performance
            <ChevronsRight className="h-4 w-4 text-[#be1f24]" />
          </Link>
        </div>
        <div className="mb-2 flex gap-4 border-b border-gray-200 text-[11px] font-bold uppercase tracking-wide">
          {(["gainers", "losers"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setPerfTab(t)}
              className={cn(
                "border-b-2 pb-1.5 transition",
                perfTab === t
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-500 hover:text-[#171725]"
              )}
            >
              {t === "gainers" ? "Out Performer" : "Under Performer"}
            </button>
          ))}
        </div>
        <MoverMiniList
          items={perfItems}
          emptyLabel="Live performance movers load during market feed sync."
        />
      </div>
    </div>
  );
}

/* ==================== 3. CORPORATE ACTIONS TABLE (/markets/stocks) ==================== */

const ACTION_TABS = [
  "All",
  "Dividend",
  "Bonus",
  "Split",
  "Results",
  "Board Meeting",
] as const;

export function CorporateActionsTable({ events }: { events: NseEventItem[] }) {
  const [tab, setTab] = useState<(typeof ACTION_TABS)[number]>("All");
  const [evSort, setEvSort] = useState<SortState | null>(null);
  const baseFiltered =
    tab === "All"
      ? events
      : events.filter((e) =>
          `${e.purpose} ${e.description}`.toLowerCase().includes(tab.toLowerCase())
        );
  const filtered = evSort
    ? [...baseFiltered].sort((a, b) => {
        const { key, dir } = evSort;
        if (key === "company") return compareValues(a.company, b.company, dir);
        if (key === "date") return compareValues(parseDateMs(a.date), parseDateMs(b.date), dir);
        if (key === "purpose") return compareValues(a.purpose, b.purpose, dir);
        if (key === "description") return compareValues(a.description, b.description, dir);
        return 0;
      })
    : baseFiltered;

  return (
    <section className="rounded-[6px] border border-gray-200 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="inline-flex items-center gap-1 text-[13px] font-bold uppercase tracking-[0.06em] text-[#be1f24]">
          Corporate Actions &amp; Events
          <ChevronsRight className="h-4 w-4" />
        </h2>
        <span className="text-[11px] text-gray-400">
          NSE Event Calendar
        </span>
      </div>

      <div className="no-scrollbar mb-3 flex gap-4 overflow-x-auto border-b border-gray-200 text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
        {ACTION_TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 border-b-2 pb-2 transition",
              tab === t
                ? "border-[#be1f24] text-[#be1f24]"
                : "border-transparent text-gray-500 hover:text-[#171725]"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-8 text-center text-[13px] text-gray-400">
          No upcoming {tab === "All" ? "corporate actions" : `${tab.toLowerCase()} events`} reported right now.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-gray-200 bg-[#f8fafc] text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              <tr>
                <SortableTh label="Company" sortKey="company" sort={evSort} onSort={(k) => setEvSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2" />
                <SortableTh label="Date" sortKey="date" sort={evSort} onSort={(k) => setEvSort((p) => toggleSort(p, k, "desc"))} className="px-3 py-2" />
                <SortableTh label="Action Type" sortKey="purpose" sort={evSort} onSort={(k) => setEvSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2" />
                <SortableTh label="Details" sortKey="description" sort={evSort} onSort={(k) => setEvSort((p) => toggleSort(p, k, "asc"))} className="hidden px-3 py-2 md:table-cell" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.slice(0, 12).map((ev, idx) => (
                <tr key={`${ev.symbol}-${ev.date}-${idx}`} className="hover:bg-[#f8fafc]">
                  <td className="px-3 py-2.5 font-semibold text-[#171725]">
                    <Link
                      href={`/markets/${symbolToSlug(ev.symbol)}`}
                      className="hover:text-[#be1f24] hover:underline"
                    >
                      {ev.company}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 font-sans text-[12px] font-normal tabular-nums text-[#475569]">
                    {ev.date || "TBA"}
                  </td>
                  <td className="px-3 py-2.5 text-[12px] font-semibold text-[#1e3a8a]">
                    {ev.purpose}
                  </td>
                  <td className="hidden max-w-[300px] truncate px-3 py-2.5 text-[12px] text-gray-500 md:table-cell">
                    {ev.description || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
