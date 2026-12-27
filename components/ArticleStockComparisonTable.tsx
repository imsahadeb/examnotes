import { ArticleStockComparisonTableClient } from "@/components/ArticleStockComparisonTableClient";
import {
  fetchIndianStocksBatch,
  resolveIndianCompanyCandidates,
  type ResearchedStockRow,
} from "@/lib/market-research";
import type { Article } from "@/lib/types";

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
    <ArticleStockComparisonTableClient
      rows={rows}
      tableHeading={tableHeading}
      marketOpen={marketOpen}
      showPrice={showPrice}
      showPerf1Y={showPerf1Y}
      showMcap={showMcap}
      showPe={showPe}
      showDivYield={showDivYield}
      showRoe={showRoe}
      show52w={show52w}
    />
  );
}
