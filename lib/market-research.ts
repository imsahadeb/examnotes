import { searchAllIndianStocks } from "./stock-search";
import type { NewsCategory, RawFeedItem } from "./types";

export type ResearchScreenerMetric =
  | "dividend_yield"
  | "low_pe"
  | "high_roe"
  | "low_debt"
  | "top_1y"
  | "top_gainers"
  | "top_losers"
  | "sector_leaders"
  | "named_stocks";

export interface ResearchedStockRow {
  symbol: string;
  exchange: "NSE" | "BSE";
  name: string;
  sector: string | null;
  price: number | null;
  changePct: number | null;
  perf1Y: number | null;
  peRatio: number | null;
  marketCapCr: number | null;
  dividendYield: number | null;
  roe: number | null;
  debtToEquity: number | null;
  high52: number | null;
  low52: number | null;
  fromSource: boolean;
}

export interface MarketResearchContext {
  intent: ResearchScreenerMetric;
  label: string;
  targetCount: number;
  stocks: ResearchedStockRow[];
  promptBlock: string;
}

const TV_SCAN_URL = "https://scanner.tradingview.com/india/scan";
const TV_COLUMNS = [
  "name",
  "description",
  "sector",
  "close",
  "change",
  "Perf.Y",
  "price_earnings_ttm",
  "market_cap_basic",
  "dividends_yield_current",
  "return_on_equity_fq",
  "debt_to_equity_fq",
  "price_52_week_high",
  "price_52_week_low",
];

const EXCLUDE_NON_EQUITY = new Set([
  "NIFTY",
  "SENSEX",
  "BANKNIFTY",
  "FINNIFTY",
  "NIFTYIT",
  "NIFTYMID50",
  "NIFTYNEXT50",
  "NIFTYAUTO",
  "SPX",
  "IXIC",
  "DJI",
  "RUT",
  "FTSE",
  "VIX",
  "US10Y",
  "DXY",
  "WTI",
  "BRENT",
  "NG",
  "BTC",
  "ETH",
  "SOL",
  "XRP",
  "GOLD",
  "SILVER",
  "USDINR",
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "RBI",
  "SEBI",
  "NSE",
  "BSE",
  "IPO",
  "GDP",
  "CPI",
  "FPI",
  "FII",
  "DII",
  "PSU",
  "ETF",
  "EV",
  "AI",
  "IT",
  "US",
  "UK",
  "EU",
  "FY",
  "YOY",
  "QOQ",
  "PAT",
  "EBITDA",
]);

const KNOWN_ALIASES: Record<string, string> = {
  REC: "RECLTD",
  "REC LTD": "RECLTD",
  "REC LIMITED": "RECLTD",
  SBI: "SBIN",
  "STATE BANK": "SBIN",
  "STATE BANK OF INDIA": "SBIN",
  IOCL: "IOC",
  "INDIAN OIL": "IOC",
  "INDIAN OIL CORP": "IOC",
  "INDIAN OIL CORPORATION": "IOC",
  "COAL INDIA": "COALINDIA",
  "GUJARAT PIPAVAV": "GPPL",
  "GUJARAT PIPAVAV PORT": "GPPL",
  "PTL ENTERPRISES": "PTL",
  "DATA PATTERNS": "DATAPATTNS",
  DATAPAT: "DATAPATTNS",
  "PG ELECTROPLAST": "PGEL",
  "JK CEMENT": "JKCEMENT",
  "BHARAT FORGE": "BHARATFORG",
  "RAILTEL CORP": "RAILTEL",
  "CIAN AGRO": "CIANAGRO",
  "TATA MOTORS": "TATAMOTORS",
  "HDFC BANK": "HDFCBANK",
  "ICICI BANK": "ICICIBANK",
  "KOTAK BANK": "KOTAKBANK",
  "KOTAK MAHINDRA BANK": "KOTAKBANK",
  "BAJAJ AUTO": "BAJAJ-AUTO",
  "M&M": "M&M",
  "L&T": "LT",
  "LARSEN & TOUBRO": "LT",
};

const SECTOR_MATCHERS: Array<{ pattern: RegExp; tvSector: string; label: string }> = [
  { pattern: /\b(it|software|tech|infosys|tcs|wipro)\s+stocks?\b/i, tvSector: "Technology Services", label: "IT Sector" },
  { pattern: /\b(bank|banking|psu bank|private bank)\s+stocks?\b/i, tvSector: "Finance", label: "Banking & Finance" },
  { pattern: /\b(auto|automobile|ev)\s+stocks?\b/i, tvSector: "Consumer Durables", label: "Auto & Consumer" },
  { pattern: /\b(pharma|healthcare|drug)\s+stocks?\b/i, tvSector: "Health Technology", label: "Pharma & Healthcare" },
  { pattern: /\b(metal|steel|mining|aluminium)\s+stocks?\b/i, tvSector: "Non-Energy Minerals", label: "Metals & Mining" },
  { pattern: /\b(energy|oil|gas|power|utilit(?:y|ies))\s+stocks?\b/i, tvSector: "Utilities", label: "Power & Energy" },
  { pattern: /\b(fmcg|consumer staples?)\s+stocks?\b/i, tvSector: "Consumer Non-Durables", label: "FMCG" },
  { pattern: /\b(infra|infrastructure|railways?|defence|defense)\s+stocks?\b/i, tvSector: "Industrial Services", label: "Infrastructure & Industrials" },
];

const IGNORE_NAME_PHRASES = new Set([
  "indian",
  "india",
  "markets",
  "market",
  "stocks",
  "stock",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
  "december",
  "november",
  "january",
  "february",
  "march",
  "april",
  "investors",
  "beyond",
  "high",
  "dividend",
  "yield",
  "picks",
  "watch",
  "track",
  "focus",
  "list",
  "others",
  "among",
  "these",
  "featured",
  "top",
  "best",
  "key",
  "nifty",
  "sensex",
  "livemint",
  "economic times",
  "etwealth",
  "reuters",
  "bloomberg",
  "cnbc",
  "ndtv",
  "moneycontrol",
]);

function numOrNull(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function round2(v: unknown): number | null {
  const n = numOrNull(v);
  return n === null ? null : Number(n.toFixed(2));
}

function mapTvRow(
  row: { s: string; d: Array<unknown> },
  fromSource: boolean
): ResearchedStockRow | null {
  const d = row.d;
  if (!Array.isArray(d)) return null;
  const [exchRaw, fallbackSym] = row.s.split(":");
  const exchange: "NSE" | "BSE" = exchRaw === "BSE" ? "BSE" : "NSE";
  const symbol = String(d[0] || fallbackSym || "").toUpperCase().trim();
  if (!symbol) return null;
  const mcapRaw = numOrNull(d[7]);
  const divRaw = numOrNull(d[8]);
  return {
    symbol,
    exchange,
    name: String(d[1] || symbol),
    sector: d[2] ? String(d[2]) : null,
    price: round2(d[3]),
    changePct: round2(d[4]),
    perf1Y: round2(d[5]),
    peRatio: round2(d[6]),
    marketCapCr: mcapRaw !== null ? Number((mcapRaw / 1e7).toFixed(2)) : null,
    dividendYield: divRaw !== null && divRaw > 0 ? Number(divRaw.toFixed(2)) : null,
    roe: round2(d[9]),
    debtToEquity: round2(d[10]),
    high52: round2(d[11]),
    low52: round2(d[12]),
    fromSource,
  };
}

/**
 * Fetches live NSE+BSE quotes and fundamentals for a list of ticker symbols in ONE batch request.
 * Prefers NSE when both NSE and BSE exist; falls back seamlessly to BSE for BSE-only stocks.
 */
export async function fetchIndianStocksBatch(
  rawSymbols: string[],
  fromSource = true
): Promise<Map<string, ResearchedStockRow>> {
  const out = new Map<string, ResearchedStockRow>();
  const cleanSymbols = Array.from(
    new Set(
      rawSymbols
        .map((s) => {
          const upper = s.toUpperCase().trim();
          return KNOWN_ALIASES[upper] ?? upper;
        })
        .filter((s) => s.length >= 2 && s.length <= 15 && !EXCLUDE_NON_EQUITY.has(s))
    )
  ).slice(0, 20);

  if (cleanSymbols.length === 0) return out;

  const tickers = cleanSymbols.flatMap((s) => [`NSE:${s}`, `BSE:${s}`]);
  try {
    const res = await fetch(TV_SCAN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "InvestingRadar/1.0",
      },
      body: JSON.stringify({
        symbols: { tickers, query: { types: [] } },
        columns: TV_COLUMNS,
      }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!res.ok) return out;
    const json = (await res.json()) as {
      data?: Array<{ s: string; d: Array<unknown> }>;
    };
    for (const raw of json.data ?? []) {
      const mapped = mapTvRow(raw, fromSource);
      if (!mapped) continue;
      const existing = out.get(mapped.symbol);
      // Prefer NSE listing over BSE if both are returned
      if (!existing || (existing.exchange === "BSE" && mapped.exchange === "NSE")) {
        out.set(mapped.symbol, mapped);
      }
    }
  } catch {
    // Non-fatal
  }
  return out;
}

/**
 * Resolves imperfect tickers or company names (e.g. "Data Patterns", "DATAPAT", "PG Electroplast", "REC")
 * into real verified NSE/BSE ResearchedStockRow entries.
 */
export async function resolveIndianCompanyCandidates(
  candidates: string[],
  maxResults = 10
): Promise<ResearchedStockRow[]> {
  const unique = Array.from(
    new Set(candidates.map((c) => c.trim()).filter((c) => c.length >= 2))
  ).slice(0, 14);
  if (unique.length === 0) return [];

  // Pass 1: direct alias/symbol lookup in a single batch call
  const directSymbols = unique.map((c) => {
    const up = c.toUpperCase();
    return KNOWN_ALIASES[up] ?? (/^[A-Z0-9&-]{2,12}$/.test(up) ? up : "");
  }).filter(Boolean);

  const batchMap = await fetchIndianStocksBatch(directSymbols, true);
  const resolved: ResearchedStockRow[] = [];
  const seen = new Set<string>();
  const unresolved: string[] = [];

  for (const c of unique) {
    const up = c.toUpperCase();
    const mappedSym = KNOWN_ALIASES[up] ?? up;
    const hit = batchMap.get(mappedSym);
    if (hit && !seen.has(hit.symbol)) {
      resolved.push(hit);
      seen.add(hit.symbol);
    } else if (!hit && !EXCLUDE_NON_EQUITY.has(up)) {
      unresolved.push(c);
    }
  }

  // Pass 2: fuzzy live search for unresolved company names (limit concurrency to stay snappy)
  if (unresolved.length > 0 && resolved.length < maxResults) {
    const hits = await Promise.all(
      unresolved.slice(0, 8).map(async (q) => {
        try {
          const res = await searchAllIndianStocks(q, 1);
          return res[0]?.symbol ?? null;
        } catch {
          return null;
        }
      })
    );
    const extraSyms = hits.filter(
      (s): s is string => Boolean(s) && !seen.has(s!.toUpperCase())
    );
    if (extraSyms.length > 0) {
      const extraMap = await fetchIndianStocksBatch(extraSyms, true);
      for (const s of extraSyms) {
        const hit = extraMap.get(s.toUpperCase());
        if (hit && !seen.has(hit.symbol)) {
          resolved.push(hit);
          seen.add(hit.symbol);
        }
      }
    }
  }

  return resolved.slice(0, maxResults);
}

/**
 * Screens live NSE/BSE operating stocks (excluding InvITs/Trusts/REITs) matching a given metric/sector.
 */
export async function screenIndianStocks(
  intent: ResearchScreenerMetric,
  options: { limit?: number; tvSector?: string } = {}
): Promise<ResearchedStockRow[]> {
  const limit = Math.max(1, Math.min(15, options.limit ?? 10));
  const filter: Array<{ left: string; operation: string; right: string | number | boolean }> = [
    { left: "market_cap_basic", operation: "greater", right: 5_000_000_000 }, // > ₹500 Cr
    { left: "type", operation: "equal", right: "stock" },
    { left: "is_primary", operation: "equal", right: true },
  ];
  let sortBy = "market_cap_basic";
  let sortOrder: "asc" | "desc" = "desc";

  switch (intent) {
    case "dividend_yield":
      filter.push(
        { left: "dividends_yield_current", operation: "greater", right: 2.5 },
        { left: "dividends_yield_current", operation: "less", right: 25 }
      );
      sortBy = "dividends_yield_current";
      sortOrder = "desc";
      break;
    case "low_pe":
      filter.push(
        { left: "price_earnings_ttm", operation: "greater", right: 2 },
        { left: "price_earnings_ttm", operation: "less", right: 22 }
      );
      sortBy = "price_earnings_ttm";
      sortOrder = "asc";
      break;
    case "high_roe":
      filter.push(
        { left: "return_on_equity_fq", operation: "greater", right: 15 },
        { left: "return_on_equity_fq", operation: "less", right: 120 }
      );
      sortBy = "return_on_equity_fq";
      sortOrder = "desc";
      break;
    case "low_debt":
      filter.push({ left: "debt_to_equity_fq", operation: "less", right: 0.4 });
      sortBy = "market_cap_basic";
      sortOrder = "desc";
      break;
    case "top_1y":
      filter.push({ left: "Perf.Y", operation: "greater", right: 10 });
      sortBy = "Perf.Y";
      sortOrder = "desc";
      break;
    case "top_gainers":
      filter.push({ left: "change", operation: "greater", right: 0.5 });
      sortBy = "change";
      sortOrder = "desc";
      break;
    case "top_losers":
      filter.push({ left: "change", operation: "less", right: -0.5 });
      sortBy = "change";
      sortOrder = "asc";
      break;
    case "sector_leaders":
      if (options.tvSector) {
        filter.push({ left: "sector", operation: "equal", right: options.tvSector });
      }
      sortBy = "market_cap_basic";
      sortOrder = "desc";
      break;
    default:
      return [];
  }

  try {
    const res = await fetch(TV_SCAN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "InvestingRadar/1.0",
      },
      body: JSON.stringify({
        filter,
        options: { lang: "en" },
        markets: ["india"],
        sort: { sortBy, sortOrder },
        range: [0, Math.min(35, limit * 3)], // over-fetch so we can exclude Trusts/InvITs cleanly
        columns: TV_COLUMNS,
      }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      data?: Array<{ s: string; d: Array<unknown> }>;
    };
    const rows: ResearchedStockRow[] = [];
    for (const raw of json.data ?? []) {
      const mapped = mapTvRow(raw, false);
      if (!mapped) continue;
      // Exclude InvITs, Trusts, REITs so lists contain genuine operating equities
      if (/\b(trust|invit|reit|fund|etf)\b/i.test(mapped.name)) continue;
      rows.push(mapped);
      if (rows.length >= limit) break;
    }
    return rows;
  } catch {
    return [];
  }
}

function extractTargetCount(text: string): number {
  const m = text.match(
    /\b(\d{1,2})\s+(?:[a-z0-9%-]+\s+){0,4}(?:stocks?|picks?|shares?|companies?|names?|multibaggers?|losers?|gainers?)\b/i
  );
  if (!m) return 0;
  const n = Number(m[1]);
  if (!Number.isFinite(n) || n < 2) return 0;
  return Math.min(10, n);
}

function extractMentionedCompanies(text: string): string[] {
  const out: string[] = [];
  const lower = text.toLowerCase();

  // Check known multi-word aliases directly first (high precision)
  for (const alias of Object.keys(KNOWN_ALIASES)) {
    if (alias.length >= 4 && lower.includes(alias.toLowerCase())) {
      out.push(alias);
    }
  }

  // Extract capitalized company-like sequences (1-3 words) separated by commas / "and"
  const listMatches = text.matchAll(
    /\b([A-Z][A-Za-z0-9&]+(?:\s+[A-Z][A-Za-z0-9&]+){0,2})\b/g
  );
  for (const m of listMatches) {
    const phrase = m[1].trim();
    const lc = phrase.toLowerCase();
    if (phrase.length < 3 || phrase.length > 32) continue;
    if (IGNORE_NAME_PHRASES.has(lc)) continue;
    const words = lc.split(/\s+/);
    if (words.every((w) => IGNORE_NAME_PHRASES.has(w))) continue;
    if (EXCLUDE_NON_EQUITY.has(phrase.toUpperCase())) continue;
    out.push(phrase);
  }

  return Array.from(new Set(out));
}

function detectScreenerIntent(
  text: string
): { intent: ResearchScreenerMetric; label: string; tvSector?: string } | null {
  if (/\b(dividend|dividends|yield|income stocks?)\b/i.test(text)) {
    return { intent: "dividend_yield", label: "High Dividend Yield NSE/BSE Stocks" };
  }
  if (/\b(low p\/?e|undervalued|cheap valuation|value stocks?|low valuation)\b/i.test(text)) {
    return { intent: "low_pe", label: "Low P/E Value NSE/BSE Stocks" };
  }
  if (/\b(high roe|return on equity|quality stocks?)\b/i.test(text)) {
    return { intent: "high_roe", label: "High ROE Quality NSE/BSE Stocks" };
  }
  if (/\b(low debt|debt[- ]free|cash[- ]rich)\b/i.test(text)) {
    return { intent: "low_debt", label: "Low-Debt Large-Cap NSE/BSE Stocks" };
  }
  if (/\b(multibagger|best performing|top 1[- ]?year|annual return)\b/i.test(text)) {
    return { intent: "top_1y", label: "Top 1-Year Performing NSE/BSE Stocks" };
  }
  if (/\b(top gainers?|biggest gainers?|stocks? surge)\b/i.test(text)) {
    return { intent: "top_gainers", label: "Top Gaining NSE/BSE Stocks" };
  }
  if (/\b(top losers?|biggest losers?|worst performers?)\b/i.test(text)) {
    return { intent: "top_losers", label: "Top Declining NSE/BSE Stocks" };
  }
  for (const s of SECTOR_MATCHERS) {
    if (s.pattern.test(text)) {
      return { intent: "sector_leaders", label: `Leading ${s.label} Stocks`, tvSector: s.tvSector };
    }
  }
  return null;
}

function formatPromptTable(rows: ResearchedStockRow[], label: string): string {
  const fmt = (n: number | null, suffix = "") =>
    n === null || !Number.isFinite(n) ? "N/A" : `${n.toFixed(2)}${suffix}`;
  const fmtMc = (n: number | null) =>
    n === null || !Number.isFinite(n)
      ? "N/A"
      : n >= 100000
      ? `₹${(n / 100000).toFixed(2)}L Cr`
      : `₹${Math.round(n).toLocaleString("en-IN")} Cr`;

  const lines = [
    `VERIFIED LIVE NSE/BSE MARKET DATA (${label} — sourced live from exchange scanner; DO NOT invent missing numbers):`,
    `| Symbol | Exchange | Company | Origin | CMP (₹) | 1D % | 1Y % | P/E | Market Cap | Div Yield | ROE | Sector | 52W Low–High |`,
    `| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |`,
  ];
  for (const r of rows) {
    lines.push(
      `| ${r.symbol} | ${r.exchange} | ${r.name} | ${r.fromSource ? "Source" : "Screener"} | ${
        r.price !== null ? `₹${r.price.toFixed(2)}` : "N/A"
      } | ${fmt(r.changePct, "%")} | ${fmt(r.perf1Y, "%")} | ${
        r.peRatio !== null ? r.peRatio.toFixed(1) : "N/A"
      } | ${fmtMc(r.marketCapCr)} | ${fmt(r.dividendYield, "%")} | ${fmt(r.roe, "%")} | ${
        r.sector ?? "N/A"
      } | ${
        r.low52 !== null && r.high52 !== null
          ? `₹${Math.round(r.low52)}–₹${Math.round(r.high52)}`
          : "N/A"
      } |`
    );
  }
  lines.push(
    "",
    `INSTRUCTIONS FOR USING THIS VERIFIED LIVE DATA:`,
    `- Put ALL ${rows.length} verified Symbol values above into "tickers" and set "showStockTable": true.`,
    `- Include a dedicated crisp section ("heading": "<Company Name> (<SYMBOL>)") for EACH featured stock covering its live CMP, 1D/1Y move, P/E, Market Cap, Dividend Yield/ROE, and what makes it worth watching or cautious on.`,
    `- Inside paragraphs, use the **company's full/clean name** (e.g. "Infosys", "Amara Raja Energy & Mobility", "Expleo Solutions"), NOT repeated bare ticker codes like "INFY", "ARE&M", or "EXPLEOSOL". Put the ticker in brackets at most once on first introduction.`,
    `- Only attribute "Source" stocks to the news report; for "Screener" stocks, naturally note they are additional top matching NSE/BSE peers from live market data.`,
    `- NEVER invent numbers marked "N/A".`
  );
  return lines.join("\n");
}

/**
 * Generalized autonomous market research layer invoked before LLM synthesis.
 * - Detects screener/listicle intent (dividend, value, ROE, low debt, momentum, sector)
 * - Resolves named Indian stocks (NSE + BSE fallback)
 * - Fills up to target N operating stocks when a story promises a list
 * - Returns null on macro, policy, geopolitics, crypto, FX, or commodity stories
 */
export async function gatherMarketResearch(
  items: RawFeedItem[],
  category: NewsCategory
): Promise<MarketResearchContext | null> {
  if (category === "Crypto" || category === "Currencies" || category === "Commodities") {
    return null;
  }

  const combinedText = items.map((i) => `${i.title} ${i.snippet}`).join(" ");
  // Skip pure macro/geopolitical dispatches unless they explicitly mention stock lists
  const targetCount = extractTargetCount(combinedText);
  const screener = detectScreenerIntent(combinedText);
  const looksLikeStockList =
    targetCount >= 2 ||
    Boolean(screener) ||
    /\b(stocks? to watch|stocks? to track|stocks? in focus|vs\.?|versus)\b/i.test(
      combinedText
    );

  if (!looksLikeStockList) return null;

  const isPureMacro =
    /\b(rbi|fed|inflation|cpi|gdp|tariff|war|ceasefire|trump|biden|missile|navy|crude|gold price|bitcoin|forex)\b/i.test(
      combinedText
    ) && !/\b(stocks?|dividend|yield|shares?|picks?|p\/e|roe)\b/i.test(combinedText);
  if (isPureMacro) return null;

  const desiredCount = Math.max(2, Math.min(10, targetCount || (screener ? 10 : 8)));

  // 1. Resolve stocks explicitly mentioned in the source cluster
  const mentioned = extractMentionedCompanies(combinedText);
  const sourceStocks = await resolveIndianCompanyCandidates(mentioned, desiredCount);

  const seen = new Set(sourceStocks.map((s) => s.symbol));
  const combined: ResearchedStockRow[] = [...sourceStocks];

  // 2. Fill remaining slots from live screener ONLY when story has a screener/metric intent
  if (screener && combined.length < desiredCount) {
    const screened = await screenIndianStocks(screener.intent, {
      limit: desiredCount,
      tvSector: screener.tvSector,
    });
    for (const s of screened) {
      if (!seen.has(s.symbol)) {
        combined.push(s);
        seen.add(s.symbol);
        if (combined.length >= desiredCount) break;
      }
    }
  }

  if (combined.length < 2) return null;

  const finalStocks = combined.slice(0, desiredCount);
  const label = screener?.label ?? "Key Indian Stocks Mentioned";
  return {
    intent: screener?.intent ?? "named_stocks",
    label,
    targetCount: finalStocks.length,
    stocks: finalStocks,
    promptBlock: formatPromptTable(finalStocks, label),
  };
}

/**
 * Verifies & corrects LLM-emitted ticker symbols against live NSE/BSE scanner data
 * (e.g. fixes invented "DATAPAT" -> "DATAPATTNS" or "REC" -> "RECLTD").
 */
export async function normalizeArticleTickers(
  tickers: string[]
): Promise<string[]> {
  const unique = Array.from(
    new Set(tickers.map((t) => t.toUpperCase().trim()).filter(Boolean))
  );
  if (unique.length === 0) return [];

  const nonEquities = unique.filter((t) => EXCLUDE_NON_EQUITY.has(t));
  const equityCandidates = unique.filter((t) => !EXCLUDE_NON_EQUITY.has(t));
  const resolved = await resolveIndianCompanyCandidates(equityCandidates, 10);

  return Array.from(
    new Set([...resolved.map((r) => r.symbol), ...nonEquities])
  ).slice(0, 10);
}
