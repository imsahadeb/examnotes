"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ChevronsRight, TrendingUp } from "lucide-react";
import {
  SortableTh,
  compareValues,
  parseDateMs,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import { StockBadge } from "@/components/StockBadge";
import type { BseLiveMovers } from "@/lib/market-extras";
import type {
  NseCorporateActionItem,
  NseEventItem,
  NseLiveSnapshot,
  NseMoverItem,
} from "@/lib/nse-live";
import { symbolToSlug } from "@/lib/tradingview";
import type { MarketQuote } from "@/lib/types";
import { cn } from "@/lib/utils";

function formatVolumeLac(raw: string | number | undefined): string {
  if (raw === undefined || raw === null || raw === "") return "—";
  const cleaned = String(raw).replace(/,/g, "").trim();
  // Strip any existing trailing unit letters (e.g. "28.06 L") since header says Volume (Lac)
  if (/l$/i.test(cleaned)) {
    return cleaned.replace(/\s*l$/i, "").trim();
  }
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0) return cleaned || "—";
  if (num >= 1e5) return (num / 1e5).toFixed(2);
  return num.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function formatPriceInr(n: number): string {
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function dedupeRows(list: NseMoverItem[]): NseMoverItem[] {
  const seen = new Set<string>();
  const out: NseMoverItem[] = [];
  for (const r of list) {
    const key = r.symbol.trim().toUpperCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(r);
  }
  return out;
}

function toMoverFallback(quotes: MarketQuote[]): NseMoverItem[] {
  return quotes
    .filter((q) => q.assetClass === "Stocks")
    .map((q) => ({
      symbol: q.symbol,
      name: q.name,
      price: q.price,
      change: q.change,
      changePercent: q.changePercent,
    }));
}

const ACTION_TABS = [
  { id: "ALL", label: "All" },
  { id: "SPLIT", label: "Stock Splits" },
  { id: "BONUS", label: "Bonus Shares" },
  { id: "RIGHTS", label: "Rights Issue" },
  { id: "DIVIDEND", label: "Dividend Stocks" },
  { id: "BUYBACK", label: "Buy Back" },
  { id: "MERGER", label: "Merger/Demerger" },
] as const;

type ActionTabId = (typeof ACTION_TABS)[number]["id"];

function matchesAction(text: string, tab: ActionTabId): boolean {
  if (tab === "ALL") return true;
  const s = text.toLowerCase();
  if (tab === "SPLIT") return /split|sub-division|sub division|face value/.test(s);
  if (tab === "BONUS") return /bonus/.test(s);
  if (tab === "RIGHTS") return /right/.test(s);
  if (tab === "DIVIDEND") return /dividend|interim|final div/.test(s);
  if (tab === "BUYBACK") return /buy ?back/.test(s);
  if (tab === "MERGER") return /merger|demerger|scheme of arrangement|amalgamation/.test(s);
  return true;
}

export function StocksListingClient({
  nse,
  bse,
  quotes,
}: {
  nse: NseLiveSnapshot;
  bse: BseLiveMovers;
  quotes: MarketQuote[];
}) {
  const [exchange, setExchange] = useState<"NSE" | "BSE">("NSE");
  const [leftTab, setLeftTab] = useState<"gainers" | "losers" | "active">("gainers");
  const [rightTab, setRightTab] = useState<"high52" | "low52">("high52");
  const [actionTab, setActionTab] = useState<ActionTabId>("ALL");
  const [leftSort, setLeftSort] = useState<SortState | null>(null);
  const [rightSort, setRightSort] = useState<SortState | null>(null);
  const [actionSort, setActionSort] = useState<SortState | null>(null);

  const fallback = useMemo(() => toMoverFallback(quotes), [quotes]);

  const activeSource = useMemo(() => {
    if (exchange === "BSE" && (bse.gainers.length > 0 || bse.losers.length > 0 || bse.mostActive.length > 0)) {
      return {
        gainers: dedupeRows(bse.gainers),
        losers: dedupeRows(bse.losers),
        mostActive: dedupeRows(bse.mostActive),
        high52: dedupeRows(bse.high52),
        low52: dedupeRows(bse.low52),
        updatedAt: bse.updatedAt,
      };
    }
    return {
      gainers: dedupeRows(nse.gainers),
      losers: dedupeRows(nse.losers),
      mostActive: dedupeRows(nse.mostActive),
      high52: dedupeRows(nse.high52),
      low52: dedupeRows(nse.low52),
      updatedAt: nse.updatedAt,
    };
  }, [exchange, nse, bse]);

  const volNum = (raw: string | number | undefined): number | null => {
    if (raw === undefined || raw === null || raw === "") return null;
    const cleaned = String(raw).replace(/,/g, "").replace(/\s*l$/i, "").trim();
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : null;
  };

  const leftRows = useMemo(() => {
    const base =
      leftTab === "gainers"
        ? activeSource.gainers.length > 0
          ? activeSource.gainers
          : [...fallback].sort((a, b) => b.changePercent - a.changePercent)
        : leftTab === "losers"
        ? activeSource.losers.length > 0
          ? activeSource.losers
          : [...fallback].sort((a, b) => a.changePercent - b.changePercent)
        : activeSource.mostActive.length > 0
        ? activeSource.mostActive
        : fallback;
    if (!leftSort) return base;
    const { key, dir } = leftSort;
    return [...base].sort((a, b) => {
      if (key === "name") return compareValues(a.name, b.name, dir);
      if (key === "price") return compareValues(a.price, b.price, dir);
      if (key === "volume") return compareValues(volNum(a.volume), volNum(b.volume), dir);
      return 0;
    });
  }, [leftTab, activeSource, fallback, leftSort]);

  const rightRows = useMemo(() => {
    const base = rightTab === "high52" ? activeSource.high52 : activeSource.low52;
    if (!rightSort) return base;
    const { key, dir } = rightSort;
    return [...base].sort((a, b) => {
      if (key === "name") return compareValues(a.name, b.name, dir);
      if (key === "price") return compareValues(a.price, b.price, dir);
      if (key === "high52") return compareValues(a.high52 ?? null, b.high52 ?? null, dir);
      return 0;
    });
  }, [rightTab, activeSource, rightSort]);

  const unifiedActions = useMemo(() => {
    const corp = (nse.corporateActions ?? []).map((c: NseCorporateActionItem) => ({
      symbol: c.symbol,
      company: c.company,
      announcementDate: c.announcementDate || "—",
      exDate: c.exDate,
      recordDate: c.recordDate,
      subject: c.subject,
    }));

    if (corp.length > 0) return corp;

    return (nse.events ?? []).map((e: NseEventItem) => ({
      symbol: e.symbol,
      company: e.company,
      announcementDate: e.date || "—",
      exDate: e.date || "—",
      recordDate: "—",
      subject: `${e.purpose}${e.description ? ` — ${e.description}` : ""}`,
    }));
  }, [nse.corporateActions, nse.events]);

  const filteredActions = useMemo(() => {
    const base = unifiedActions.filter((row) => matchesAction(row.subject, actionTab));
    if (!actionSort) return base;
    const { key, dir } = actionSort;
    return [...base].sort((a, b) => {
      if (key === "company") return compareValues(a.company, b.company, dir);
      if (key === "announcementDate") return compareValues(parseDateMs(a.announcementDate), parseDateMs(b.announcementDate), dir);
      if (key === "exDate") return compareValues(parseDateMs(a.exDate), parseDateMs(b.exDate), dir);
      if (key === "recordDate") return compareValues(parseDateMs(a.recordDate), parseDateMs(b.recordDate), dir);
      if (key === "subject") return compareValues(a.subject, b.subject, dir);
      return 0;
    });
  }, [unifiedActions, actionTab, actionSort]);

  const leftTitle =
    leftTab === "gainers"
      ? "Top Gainers Stocks"
      : leftTab === "losers"
      ? "Top Losers Stocks"
      : "Most Active Stocks";
  const rightTitle =
    rightTab === "high52" ? "52 Week High Stocks" : "52 Week Low Stocks";

  const updatedLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(activeSource.updatedAt));
    } catch {
      return "";
    }
  }, [activeSource.updatedAt]);

  return (
    <div className="space-y-8">
      {/* Title Row + BSE/NSE Switch matching ET Now */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-[32px] font-semibold leading-none tracking-tight text-[#1f2937] sm:text-[36px]">
          Stocks <span className="italic font-normal">Listing</span>
        </h1>
        <div className="inline-flex overflow-hidden rounded-[4px] border border-gray-300 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setExchange("BSE")}
            className={cn(
              "px-3 py-1 transition",
              exchange === "BSE"
                ? "bg-[#171725] text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            )}
          >
            BSE
          </button>
          <button
            type="button"
            onClick={() => setExchange("NSE")}
            className={cn(
              "px-3 py-1 transition",
              exchange === "NSE"
                ? "bg-[#171725] text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            )}
          >
            NSE
          </button>
        </div>
      </div>

      {/* Dual Equal-Height Side-by-Side Tables with Inner Scroll */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* LEFT TABLE */}
        <section className="flex min-w-0 flex-col">
          <div className="mb-1 flex items-center gap-1 text-[13px] font-bold uppercase tracking-[0.05em] text-[#be1f24]">
            <span>{leftTitle}</span>
            <ChevronsRight className="h-4 w-4" />
          </div>
          <div className="mb-2.5 text-[11px] text-gray-400">
            {updatedLabel ? `Fetched: ${updatedLabel} IST · ` : ""}
            {exchange}
          </div>

          <div className="flex items-center gap-4 border-b border-gray-200 text-[11px] font-bold uppercase tracking-wide">
            <button
              type="button"
              onClick={() => setLeftTab("gainers")}
              className={cn(
                "inline-flex items-center gap-1 border-b-2 pb-2 transition",
                leftTab === "gainers"
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-600 hover:text-[#171725]"
              )}
            >
              <ArrowUp className="h-3 w-3" />
              Gainers
            </button>
            <button
              type="button"
              onClick={() => setLeftTab("losers")}
              className={cn(
                "inline-flex items-center gap-1 border-b-2 pb-2 transition",
                leftTab === "losers"
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-600 hover:text-[#171725]"
              )}
            >
              <ArrowDown className="h-3 w-3" />
              Losers
            </button>
            <button
              type="button"
              onClick={() => setLeftTab("active")}
              className={cn(
                "inline-flex items-center gap-1 border-b-2 pb-2 transition",
                leftTab === "active"
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-600 hover:text-[#171725]"
              )}
            >
              <TrendingUp className="h-3 w-3" />
              Most Active
            </button>
          </div>

          <div className="thin-scrollbar mt-2 h-[320px] overflow-auto rounded-[4px] border border-gray-200 bg-white">
            <table className="w-full table-fixed text-left text-[12.5px]">
              <thead className="sticky top-0 z-10 border-b border-[#e5e7eb] bg-[#f8fafc] text-[11px] font-medium text-[#64748b]">
                <tr>
                  <SortableTh label="Company" sortKey="name" sort={leftSort} onSort={(k) => setLeftSort((p) => toggleSort(p, k, "asc"))} className="w-[42%] px-3 py-2.5" />
                  <SortableTh label="Price & Change (₹)" sortKey="price" sort={leftSort} onSort={(k) => setLeftSort((p) => toggleSort(p, k, "desc"))} align="right" className="w-[36%] px-2.5 py-2.5" />
                  <SortableTh label="Volume (Lac)" sortKey="volume" sort={leftSort} onSort={(k) => setLeftSort((p) => toggleSort(p, k, "desc"))} align="right" className="w-[22%] px-3 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leftRows.map((row, idx) => {
                  const pos = row.changePercent >= 0;
                  return (
                    <tr
                      key={`${exchange}-${leftTab}-${row.symbol}-${idx}`}
                      className="odd:bg-white even:bg-[#f8fafc] hover:bg-[#eef2f6]/80"
                    >
                      <td className="px-3 py-2.5 font-medium text-[#1f2937]">
                        <Link
                          href={`/markets/${symbolToSlug(row.symbol)}`}
                          className="flex min-w-0 items-center gap-2 hover:text-[#be1f24] hover:underline"
                          title={row.name}
                        >
                          <StockBadge symbol={row.symbol} size="sm" className="h-5 w-5 text-[8px]" />
                          <span className="truncate">{row.name}</span>
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-2.5 text-right font-sans tabular-nums">
                        <div className="text-[13px] font-medium text-[#1f2937]">
                          {formatPriceInr(row.price)}
                        </div>
                        <div
                          className={cn(
                            "text-[11px] font-semibold",
                            pos ? "text-[#047857]" : "text-[#be1f24]"
                          )}
                        >
                          {pos ? "▲" : "▼"} {Math.abs(row.change).toFixed(2)} (
                          {pos ? "+" : ""}
                          {row.changePercent.toFixed(2)}%)
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-right font-sans text-[12.5px] font-normal tabular-nums text-[#334155]">
                        {formatVolumeLac(row.volume)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* RIGHT TABLE: 52 WEEK HIGH / LOW */}
        <section className="flex min-w-0 flex-col">
          <div className="mb-1 flex items-center gap-1 text-[13px] font-bold uppercase tracking-[0.05em] text-[#be1f24]">
            <span>{rightTitle}</span>
            <ChevronsRight className="h-4 w-4" />
          </div>
          <div className="mb-2.5 text-[11px] text-gray-400">
            {updatedLabel ? `Fetched: ${updatedLabel} IST · ` : ""}
            {exchange}
          </div>

          <div className="flex items-center gap-4 border-b border-gray-200 text-[11px] font-bold uppercase tracking-wide">
            <button
              type="button"
              onClick={() => setRightTab("high52")}
              className={cn(
                "border-b-2 pb-2 transition",
                rightTab === "high52"
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-600 hover:text-[#171725]"
              )}
            >
              52 Week High
            </button>
            <button
              type="button"
              onClick={() => setRightTab("low52")}
              className={cn(
                "border-b-2 pb-2 transition",
                rightTab === "low52"
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-600 hover:text-[#171725]"
              )}
            >
              52 Week Low
            </button>
          </div>

          <div className="thin-scrollbar mt-2 h-[320px] overflow-auto rounded-[4px] border border-gray-200 bg-white">
            <table className="w-full table-fixed text-left text-[12.5px]">
              <thead className="sticky top-0 z-10 border-b border-[#e5e7eb] bg-[#f8fafc] text-[11px] font-medium text-[#64748b]">
                <tr>
                  <SortableTh label="Company" sortKey="name" sort={rightSort} onSort={(k) => setRightSort((p) => toggleSort(p, k, "asc"))} className="w-[42%] px-3 py-2.5" />
                  <SortableTh label="Price & Change (₹)" sortKey="price" sort={rightSort} onSort={(k) => setRightSort((p) => toggleSort(p, k, "desc"))} align="right" className="w-[36%] px-2.5 py-2.5" />
                  <SortableTh label={rightTab === "high52" ? "52W High (₹)" : "52W Low (₹)"} sortKey="high52" sort={rightSort} onSort={(k) => setRightSort((p) => toggleSort(p, k, "desc"))} align="right" className="w-[22%] px-3 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rightRows.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-3 py-8 text-center text-gray-400">
                      52-week data syncing from {exchange}...
                    </td>
                  </tr>
                ) : (
                  rightRows.map((row, idx) => {
                    const pos = row.changePercent >= 0;
                    return (
                      <tr
                        key={`${exchange}-${rightTab}-${row.symbol}-${idx}`}
                        className="odd:bg-white even:bg-[#f8fafc] hover:bg-[#eef2f6]/80"
                      >
                        <td className="px-3 py-2.5 font-medium text-[#1f2937]">
                          <Link
                            href={`/markets/${symbolToSlug(row.symbol)}`}
                            className="flex min-w-0 items-center gap-2 hover:text-[#be1f24] hover:underline"
                            title={row.name}
                          >
                            <StockBadge symbol={row.symbol} size="sm" className="h-5 w-5 text-[8px]" />
                            <span className="truncate">{row.name}</span>
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-2.5 py-2.5 text-right font-sans tabular-nums">
                          <div className="text-[13px] font-medium text-[#1f2937]">
                            {formatPriceInr(row.price)}
                          </div>
                          <div
                            className={cn(
                              "text-[11px] font-semibold",
                              pos ? "text-[#047857]" : "text-[#be1f24]"
                            )}
                          >
                            {pos ? "▲" : "▼"} {Math.abs(row.change).toFixed(2)} (
                            {pos ? "+" : ""}
                            {row.changePercent.toFixed(2)}%)
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5 text-right font-sans text-[12.5px] font-normal tabular-nums text-[#334155]">
                          {row.high52 !== undefined ? formatPriceInr(row.high52) : "—"}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* CORPORATE ACTIONS (Real NSE corporateActions API + inner scroll) */}
      <section className="min-w-0">
        <div className="mb-1 flex items-center gap-1 text-[13px] font-bold uppercase tracking-[0.05em] text-[#be1f24]">
          <span>
            {actionTab === "ALL"
              ? "Corporate Actions"
              : ACTION_TABS.find((t) => t.id === actionTab)?.label}
          </span>
          <ChevronsRight className="h-4 w-4" />
        </div>
        <div className="mb-2.5 text-[11px] text-gray-400">
          {updatedLabel ? `Fetched: ${updatedLabel} IST · ` : ""}
          NSE Corporate Actions
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto border-b border-gray-200 text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
          {ACTION_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActionTab(t.id)}
              className={cn(
                "shrink-0 border-b-2 pb-2 transition",
                actionTab === t.id
                  ? "border-[#be1f24] text-[#be1f24]"
                  : "border-transparent text-gray-600 hover:text-[#171725]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="thin-scrollbar mt-2 max-h-[340px] overflow-auto rounded-[4px] border border-gray-200 bg-white">
          <table className="w-full text-left text-[12.5px]">
            <thead className="sticky top-0 z-10 border-b border-[#e5e7eb] bg-[#f8fafc] text-[11px] font-medium text-[#64748b]">
              <tr>
                <SortableTh label="Company" sortKey="company" sort={actionSort} onSort={(k) => setActionSort((p) => toggleSort(p, k, "asc"))} className="px-3.5 py-2.5" />
                <SortableTh label="Announcement Date" sortKey="announcementDate" sort={actionSort} onSort={(k) => setActionSort((p) => toggleSort(p, k, "desc"))} className="whitespace-nowrap px-3 py-2.5" />
                <SortableTh label="Ex-Date" sortKey="exDate" sort={actionSort} onSort={(k) => setActionSort((p) => toggleSort(p, k, "desc"))} className="whitespace-nowrap px-3 py-2.5" />
                <SortableTh label="Record Date" sortKey="recordDate" sort={actionSort} onSort={(k) => setActionSort((p) => toggleSort(p, k, "desc"))} className="whitespace-nowrap px-3 py-2.5" />
                <SortableTh label="Details" sortKey="subject" sort={actionSort} onSort={(k) => setActionSort((p) => toggleSort(p, k, "asc"))} className="px-3.5 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredActions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    No {ACTION_TABS.find((t) => t.id === actionTab)?.label.toLowerCase()} reported in the current NSE window.
                  </td>
                </tr>
              ) : (
                filteredActions.map((ev, idx) => (
                  <tr
                    key={`${ev.symbol}-${ev.exDate}-${idx}`}
                    className="odd:bg-white even:bg-[#f8fafc] hover:bg-[#eef2f6]/80"
                  >
                    <td className="px-3.5 py-2.5 font-medium text-[#1f2937]">
                      <Link
                        href={`/markets/${symbolToSlug(ev.symbol)}`}
                        className="flex min-w-0 items-center gap-2 hover:text-[#be1f24] hover:underline"
                        title={ev.company}
                      >
                        <StockBadge symbol={ev.symbol} size="sm" className="h-5 w-5 text-[8px]" />
                        <span className="truncate">{ev.company}</span>
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-sans text-[12px] font-normal tabular-nums text-[#475569]">
                      {ev.announcementDate}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-sans text-[12px] font-normal tabular-nums text-[#475569]">
                      {ev.exDate}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-sans text-[12px] font-normal tabular-nums text-[#475569]">
                      {ev.recordDate}
                    </td>
                    <td className="px-3.5 py-2.5 text-[12px] text-gray-700">
                      {ev.subject}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
