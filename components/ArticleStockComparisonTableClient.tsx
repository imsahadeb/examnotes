"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StockBadge } from "@/components/StockBadge";
import {
  SortableTh,
  compareValues,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import type { ResearchedStockRow } from "@/lib/market-research";
import { symbolToSlug } from "@/lib/tradingview";
import { cn } from "@/lib/utils";

function fmtCrore(val: number | null): string {
  if (val === null || !Number.isFinite(val)) return "—";
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)}L Cr`;
  return `₹${Math.round(val).toLocaleString("en-IN")} Cr`;
}

export function ArticleStockComparisonTableClient({
  rows,
  tableHeading,
  marketOpen,
  showPrice,
  showPerf1Y,
  showMcap,
  showPe,
  showDivYield,
  showRoe,
  show52w,
}: {
  rows: ResearchedStockRow[];
  tableHeading: string;
  marketOpen: boolean;
  showPrice: boolean;
  showPerf1Y: boolean;
  showMcap: boolean;
  showPe: boolean;
  showDivYield: boolean;
  showRoe: boolean;
  show52w: boolean;
}) {
  const [sort, setSort] = useState<SortState | null>(null);

  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    const { key, dir } = sort;
    return [...rows].sort((a, b) => {
      if (key === "symbol") return compareValues(a.symbol, b.symbol, dir);
      if (key === "price") return compareValues(a.price, b.price, dir);
      if (key === "perf1Y") return compareValues(a.perf1Y, b.perf1Y, dir);
      if (key === "marketCapCr") return compareValues(a.marketCapCr, b.marketCapCr, dir);
      if (key === "peRatio") return compareValues(a.peRatio, b.peRatio, dir);
      if (key === "dividendYield") return compareValues(a.dividendYield, b.dividendYield, dir);
      if (key === "roe") return compareValues(a.roe, b.roe, dir);
      if (key === "high52") return compareValues(a.high52, b.high52, dir);
      return 0;
    });
  }, [rows, sort]);

  return (
    <section className="my-7 overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] bg-[#f8fafc] px-4 py-3">
        <div>
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
            {tableHeading}
          </h2>
          <p className="mt-0.5 text-[11.5px] text-gray-500">
            {marketOpen ? "Live" : "Latest close"} NSE/BSE market data for the stocks covered in this article. Click any column header to sort.
          </p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide",
            marketOpen
              ? "border-emerald-200 bg-emerald-50 text-[#047857]"
              : "border-gray-200 bg-gray-100 text-gray-600"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              marketOpen ? "animate-pulse bg-[#047857]" : "bg-gray-400"
            )}
          />
          {marketOpen ? "LIVE" : "CLOSED"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
          <thead className="border-b border-[#e5e7eb] bg-[#f8fafc] text-[#64748b]">
            <tr>
              <SortableTh label="Stock" sortKey="symbol" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              {showPrice && (
                <SortableTh label="Price (₹)" sortKey="price" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
              {showPerf1Y && (
                <SortableTh label="1Y %" sortKey="perf1Y" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
              {showMcap && (
                <SortableTh label="Mkt Cap" sortKey="marketCapCr" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
              {showPe && (
                <SortableTh label="P/E" sortKey="peRatio" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "asc"))} align="right" className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
              {showDivYield && (
                <SortableTh label="Div Yield" sortKey="dividendYield" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
              {showRoe && (
                <SortableTh label="ROE" sortKey="roe" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
              {show52w && (
                <SortableTh label="52W Low / High" sortKey="high52" sort={sort} onSort={(k) => setSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]" />
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {sortedRows.map((r, idx) => {
              const pos = (r.changePct ?? 0) >= 0;
              const yPos = (r.perf1Y ?? 0) >= 0;
              return (
                <tr
                  key={`${r.exchange}:${r.symbol}`}
                  className={cn(
                    "transition hover:bg-[#fef2f2]/45",
                    idx % 2 === 1 ? "bg-[#f8fafc]" : "bg-white"
                  )}
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/markets/${encodeURIComponent(symbolToSlug(r.symbol))}`}
                      className="group flex items-center gap-2.5"
                    >
                      <StockBadge symbol={r.symbol} size="sm" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-semibold text-gray-900 transition group-hover:text-[#b91c1c]">
                          <span className="truncate">{r.symbol}</span>
                          {r.exchange === "BSE" && (
                            <span className="rounded bg-gray-100 px-1 py-px text-[9px] font-bold text-gray-500">
                              BSE
                            </span>
                          )}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:opacity-100" />
                        </div>
                        <div className="max-w-[180px] truncate text-[11px] text-gray-500">
                          {r.name}
                        </div>
                      </div>
                    </Link>
                  </td>
                  {showPrice && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-sans tabular-nums">
                      <div className="font-medium text-[#1f2937]">
                        {r.price !== null
                          ? `₹${r.price.toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}`
                          : "—"}
                      </div>
                      {r.changePct !== null && (
                        <div
                          className={cn(
                            "text-[11px] font-semibold",
                            pos ? "text-[#047857]" : "text-[#b91c1c]"
                          )}
                        >
                          {pos ? "▲" : "▼"} {Math.abs(r.changePct).toFixed(2)}%
                        </div>
                      )}
                    </td>
                  )}
                  {showPerf1Y && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-sans tabular-nums">
                      {r.perf1Y !== null ? (
                        <span
                          className={cn(
                            "font-semibold",
                            yPos ? "text-[#047857]" : "text-[#b91c1c]"
                          )}
                        >
                          {yPos ? "+" : ""}
                          {r.perf1Y.toFixed(1)}%
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                  )}
                  {showMcap && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-sans font-normal tabular-nums text-[#334155]">
                      {fmtCrore(r.marketCapCr)}
                    </td>
                  )}
                  {showPe && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-sans font-normal tabular-nums text-[#334155]">
                      {r.peRatio !== null ? r.peRatio.toFixed(1) : "—"}
                    </td>
                  )}
                  {showDivYield && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-sans tabular-nums">
                      {r.dividendYield !== null && r.dividendYield > 0 ? (
                        <span
                          className={cn(
                            "rounded-[3px] px-1.5 py-0.5 font-semibold",
                            r.dividendYield >= 3
                              ? "bg-emerald-50 text-[#047857]"
                              : "bg-gray-100 text-gray-800"
                          )}
                        >
                          {r.dividendYield.toFixed(2)}%
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                  )}
                  {showRoe && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-sans font-normal tabular-nums text-[#334155]">
                      {r.roe !== null ? `${r.roe.toFixed(1)}%` : "—"}
                    </td>
                  )}
                  {show52w && (
                    <td className="whitespace-nowrap px-4 py-3 text-right font-sans text-[12px] font-normal tabular-nums text-[#475569]">
                      {r.low52 !== null && r.high52 !== null
                        ? `₹${Math.round(r.low52).toLocaleString("en-IN")} – ₹${Math.round(r.high52).toLocaleString("en-IN")}`
                        : "—"}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
