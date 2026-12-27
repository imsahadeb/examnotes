import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StockBadge } from "@/components/StockBadge";
import {
  fetchIndianStocksBatch,
  resolveIndianCompanyCandidates,
  type ResearchedStockRow,
} from "@/lib/market-research";
import { symbolToSlug } from "@/lib/tradingview";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";

const COMPARISON_KEYWORD_RE =
  /\b(dividend|yield|picks|compare|comparison|vs\.?|versus|stocks? to watch|stocks? to track|stocks? in focus|rankings?|top \d+|best \d+|\d+\s+stocks|multibagger|results|q[1-4]\s+fy\d{2})\b/i;

function extractExtraMentionsFromText(article: Pick<
  Article,
  "title" | "summary" | "keyTakeaways"
>): string[] {
  const text = [
    article.title,
    article.summary,
    ...(article.keyTakeaways ?? []),
  ].join(" ");
  const out: string[] = [];
  const ignored = new Set([
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "december",
    "november",
    "january",
    "indian",
    "india",
    "nifty",
    "sensex",
    "market",
    "markets",
    "investors",
    "weekend",
    "beyond",
    "share",
    "stocks",
    "stock",
    "key",
    "points",
  ]);
  for (const m of text.matchAll(
    /\b([A-Z][A-Za-z0-9&]+(?:\s+[A-Z][A-Za-z0-9&]+){0,2})\b/g
  )) {
    const phrase = m[1].trim();
    if (phrase.length < 3 || phrase.length > 30) continue;
    const lc = phrase.toLowerCase();
    if (ignored.has(lc)) continue;
    const words = lc.split(/\s+/);
    if (words.every((w) => ignored.has(w))) continue;
    out.push(phrase);
  }
  return Array.from(new Set(out));
}

function shouldEvaluateComparison(
  article: Pick<
    Article,
    "title" | "summary" | "tickers" | "showStockTable" | "articleFormat"
  >
): boolean {
  if (article.showStockTable === false) return false;
  if (article.showStockTable === true) return true;
  if (
    article.articleFormat === "stock_comparison" ||
    article.articleFormat === "listicle" ||
    article.articleFormat === "earnings"
  ) {
    return true;
  }
  const text = `${article.title} ${article.summary}`;
  return COMPARISON_KEYWORD_RE.test(text);
}

function isIndianMarketOpen(): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  if (weekday === "Sat" || weekday === "Sun") return false;
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const mins = hour * 60 + minute;
  // Regular NSE/BSE equity session: Mon–Fri, 09:15–15:30 IST
  return mins >= 9 * 60 + 15 && mins <= 15 * 60 + 30;
}

function fmtCrore(val: number | null): string {
  if (val === null || !Number.isFinite(val)) return "—";
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)}L Cr`;
  return `₹${Math.round(val).toLocaleString("en-IN")} Cr`;
}

export async function ArticleStockComparisonTable({
  article,
}: {
  article: Pick<
    Article,
    | "title"
    | "summary"
    | "keyTakeaways"
    | "tickers"
    | "showStockTable"
    | "articleFormat"
  >;
}) {
  if (!shouldEvaluateComparison(article)) return null;

  const candidateTickers = (article.tickers ?? [])
    .map((t) => t.trim())
    .filter(Boolean);

  // 1. Direct NSE+BSE batch lookup for article.tickers
  const directMap = await fetchIndianStocksBatch(candidateTickers, true);
  const rowsMap = new Map<string, ResearchedStockRow>(directMap);

  // 2. If some tickers failed (e.g. legacy mistyped "DATAPAT") OR article names extra stocks
  //    in Key Points / title that weren't saved in article.tickers, resolve them cleanly.
  const unresolvedTickers = candidateTickers.filter(
    (t) => !directMap.has(t.toUpperCase())
  );
  const needsExtraResolve =
    unresolvedTickers.length > 0 ||
    (rowsMap.size < 8 && COMPARISON_KEYWORD_RE.test(article.title));

  if (needsExtraResolve) {
    const extraNames = extractExtraMentionsFromText(article);
    const resolvedExtras = await resolveIndianCompanyCandidates(
      [...unresolvedTickers, ...extraNames],
      10
    ).catch(() => []);
    for (const r of resolvedExtras) {
      if (!rowsMap.has(r.symbol) && rowsMap.size < 10) {
        rowsMap.set(r.symbol, r);
      }
    }
  }

  const rows = Array.from(rowsMap.values()).slice(0, 10);
  if (rows.length < 2) return null;

  const text = `${article.title} ${article.summary}`;
  const isDividendTopic = /\b(dividend|yield)\b/i.test(text);
  const isLowPeTopic = /\b(low p\/?e|undervalued|value stocks?)\b/i.test(text);
  const isRoeTopic = /\b(high roe|return on equity)\b/i.test(text);
  const isPerfTopic = /\b(best performing|multibagger|1[- ]?year|annual return)\b/i.test(text);

  if (isDividendTopic) {
    rows.sort((a, b) => (b.dividendYield ?? -1) - (a.dividendYield ?? -1));
  } else if (isLowPeTopic) {
    rows.sort((a, b) => (a.peRatio ?? 9999) - (b.peRatio ?? 9999));
  } else if (isRoeTopic) {
    rows.sort((a, b) => (b.roe ?? -999) - (a.roe ?? -999));
  } else if (isPerfTopic) {
    rows.sort((a, b) => (b.perf1Y ?? -999) - (a.perf1Y ?? -999));
  } else {
    rows.sort((a, b) => (b.marketCapCr ?? 0) - (a.marketCapCr ?? 0));
  }

  const showPrice = rows.some((r) => r.price !== null);
  const showPerf1Y = rows.some((r) => r.perf1Y !== null);
  const showMcap = rows.some((r) => r.marketCapCr !== null);
  const showPe = rows.some((r) => r.peRatio !== null);
  const showDivYield = rows.some(
    (r) => r.dividendYield !== null && r.dividendYield > 0
  );
  const showRoe = isRoeTopic && rows.some((r) => r.roe !== null);
  const show52w = rows.some((r) => r.high52 !== null && r.low52 !== null);

  const marketOpen = isIndianMarketOpen();
  const tableHeading = isDividendTopic
    ? `Stock & Dividend Yield Comparison (${rows.length} Stocks)`
    : isLowPeTopic
    ? `Valuation & P/E Comparison (${rows.length} Stocks)`
    : isRoeTopic
    ? `Return on Equity & Quality Comparison (${rows.length} Stocks)`
    : `Stock Comparison Snapshot (${rows.length} Stocks)`;

  return (
    <section className="my-7 overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] bg-[#f8fafc] px-4 py-3">
        <div>
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
            {tableHeading}
          </h2>
          <p className="mt-0.5 text-[11.5px] text-gray-500">
            {marketOpen ? "Live" : "Latest close"} NSE/BSE market data for the stocks covered in this article. Click any stock for full fundamentals.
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
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]">
                Stock
              </th>
              {showPrice && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  Price (₹)
                </th>
              )}
              {showPerf1Y && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  1Y %
                </th>
              )}
              {showMcap && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  Mkt Cap
                </th>
              )}
              {showPe && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  P/E
                </th>
              )}
              {showDivYield && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  Div Yield
                </th>
              )}
              {showRoe && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  ROE
                </th>
              )}
              {show52w && (
                <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  52W Low / High
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {rows.map((r, idx) => {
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
