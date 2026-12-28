import { NextResponse } from "next/server";
import { getMarketQuotes, resolveYahooPrevClose, type YahooChartMeta } from "@/lib/markets";
import { resolveInstrument, symbolToSlug } from "@/lib/tradingview";

export interface LiveTickerQuote {
  symbol: string;
  slug: string;
  name: string;
  price: number;
  changePercent: number;
  assetClass: string;
}

const extraQuoteCache = new Map<
  string,
  { quote: LiveTickerQuote; fetchedAt: number }
>();
const EXTRA_TTL_MS = 30_000;

async function fetchSingleYahooQuote(symbol: string): Promise<LiveTickerQuote | null> {
  const upper = symbol.toUpperCase().trim();
  const cached = extraQuoteCache.get(upper);
  if (cached && Date.now() - cached.fetchedAt < EXTRA_TTL_MS) {
    return cached.quote;
  }

  const inst = resolveInstrument(upper);
  // Map special aliases not in INSTRUMENTS
  const yahooMap: Record<string, string> = {
    US10Y: "^TNX",
    VIX: "^VIX",
    GLD: "GLD",
    SPY: "SPY",
    QQQ: "QQQ",
    TSLA: "TSLA",
    AMD: "AMD",
    NFLX: "NFLX",
    DIS: "DIS",
    TKO: "TKO",
    WBD: "WBD",
    PARA: "PARA",
    INTC: "INTC",
    JPM: "JPM",
    "BRK.B": "BRK-B",
    // Indian Indices & Blue-Chip NSE Equities
    NIFTY: "^NSEI",
    SENSEX: "^BSESN",
    BANKNIFTY: "^NSEBANK",
    RELIANCE: "RELIANCE.NS",
    TCS: "TCS.NS",
    HDFCBANK: "HDFCBANK.NS",
    INFY: "INFY.NS",
    ICICIBANK: "ICICIBANK.NS",
    SBIN: "SBIN.NS",
    ITC: "ITC.NS",
    WIPRO: "WIPRO.NS",
    BHARTIARTL: "BHARTIARTL.NS",
    TATAMOTORS: "TATAMOTORS.NS",
    KOTAKBANK: "KOTAKBANK.NS",
    LT: "LT.NS",
  };
  const yahooSymbol = yahooMap[upper] || inst.yahooSymbol;

  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
        yahooSymbol
      )}?interval=1d&range=5d`,
      {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; InvestingRadar/1.0)" },
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      chart?: {
        result?: Array<{
          meta?: YahooChartMeta & { shortName?: string };
          timestamp?: Array<number | null>;
          indicators?: { quote?: Array<{ close?: Array<number | null> }> };
        }>;
      };
    };
    const result = json.chart?.result?.[0];
    const meta = result?.meta;
    const price = meta?.regularMarketPrice;
    if (typeof price !== "number" || price <= 0) return null;
    const prev = resolveYahooPrevClose(
      meta,
      result?.timestamp,
      result?.indicators?.quote?.[0]?.close,
      price
    );
    const changePercent = prev ? ((price - prev) / prev) * 100 : 0;

    const quote: LiveTickerQuote = {
      symbol: inst.symbol,
      slug: symbolToSlug(inst.symbol),
      name: meta?.shortName || inst.name,
      price,
      changePercent: Number(changePercent.toFixed(2)),
      assetClass: inst.assetClass,
    };
    extraQuoteCache.set(upper, { quote, fetchedAt: Date.now() });
    return quote;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const raw = url.searchParams.get("symbols") || "";
  const symbols = Array.from(
    new Set(
      raw
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter((s) => s.length >= 1 && s.length <= 12)
    )
  ).slice(0, 10);

  if (symbols.length === 0) {
    return NextResponse.json({ quotes: [] });
  }

  const base = await getMarketQuotes();
  const baseMap = new Map(
    base.quotes.map((q) => [q.symbol.toUpperCase(), q])
  );

  const results: LiveTickerQuote[] = [];
  await Promise.all(
    symbols.map(async (sym) => {
      const normalizedKey = sym.replace(/-/g, "/");
      const found = baseMap.get(sym) ?? baseMap.get(normalizedKey);
      if (found && found.price > 0) {
        results.push({
          symbol: found.symbol,
          slug: symbolToSlug(found.symbol),
          name: found.name,
          price: found.price,
          changePercent: found.changePercent,
          assetClass: found.assetClass,
        });
        return;
      }
      const fetched = await fetchSingleYahooQuote(sym);
      if (fetched) results.push(fetched);
    })
  );

  // Preserve requested symbol order
  const bySym = new Map(results.map((r) => [r.symbol.toUpperCase(), r]));
  const ordered = symbols
    .map((s) => bySym.get(s) ?? bySym.get(s.replace(/-/g, "/")))
    .filter((q): q is LiveTickerQuote => Boolean(q));

  return NextResponse.json({
    quotes: ordered,
    updatedAt: new Date().toISOString(),
  });
}
