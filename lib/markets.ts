import type { MarketQuote } from "./types";
import { INSTRUMENTS } from "./tradingview";

let cachedQuotes: { data: MarketQuote[]; fetchedAt: number } | null = null;
let refreshInFlight: Promise<void> | null = null;
const CACHE_TTL_MS = 60_000; // serve fresh for 60s; SWR refreshes silently in background

interface YahooChartMeta {
  regularMarketPrice?: number;
  chartPreviousClose?: number;
  previousClose?: number;
}

const TV_INDIAN_SYMBOL_MAP: Record<string, string> = {
  NIFTY: "NSE:NIFTY",
  BANKNIFTY: "NSE:BANKNIFTY",
  FINNIFTY: "NSE:CNXFINANCE",
  NIFTYIT: "NSE:CNXIT",
  NIFTYMID50: "NSE:NIFTYMIDCAP50",
  NIFTYNEXT50: "NSE:NIFTYJR",
  NIFTYAUTO: "NSE:CNXAUTO",
  NIFTYPHARMA: "NSE:CNXPHARMA",
  NIFTYFMCG: "NSE:CNXFMCG",
  NIFTYMETAL: "NSE:CNXMETAL",
  INDIAVIX: "NSE:INDIAVIX",
  SENSEX: "BSE:SENSEX",
  BSEBANKEX: "BSE:BANK",
  BSE100: "BSE:BSE100",
  BSE200: "BSE:BSE200",
  BSE500: "BSE:BSE500",
  BSEIT: "BSE:IT",
  BSEAUTO: "BSE:AUTO",
  BSEHC: "BSE:HC",
  BSEFMCG: "BSE:FMCG",
  BSEMETAL: "BSE:METAL",
  RELIANCE: "NSE:RELIANCE",
  TCS: "NSE:TCS",
  HDFCBANK: "NSE:HDFCBANK",
  INFY: "NSE:INFY",
  ICICIBANK: "NSE:ICICIBANK",
  SBIN: "NSE:SBIN",
  BHARTIARTL: "NSE:BHARTIARTL",
  ITC: "NSE:ITC",
  KOTAKBANK: "NSE:KOTAKBANK",
  LT: "NSE:LT",
};

async function fetchTradingViewIndianBatch(): Promise<
  Map<string, { price: number; change: number; changePercent: number }>
> {
  const map = new Map<
    string,
    { price: number; change: number; changePercent: number }
  >();
  try {
    const tickers = Object.values(TV_INDIAN_SYMBOL_MAP);
    const reverse = new Map<string, string>();
    for (const [ourSym, tvSym] of Object.entries(TV_INDIAN_SYMBOL_MAP)) {
      reverse.set(tvSym, ourSym);
    }
    const res = await fetch("https://scanner.tradingview.com/india/scan", {
      method: "POST",
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        symbols: { tickers, query: { types: [] } },
        columns: ["close", "change_abs", "change"],
      }),
      signal: AbortSignal.timeout(4500),
      cache: "no-store",
    });
    if (!res.ok) return map;
    const json = (await res.json()) as {
      data?: Array<{ s: string; d: Array<number | null> }>;
    };
    for (const row of json.data ?? []) {
      const ourSym = reverse.get(row.s);
      const price = Number(row.d[0]);
      const change = Number(row.d[1]);
      const pct = Number(row.d[2]);
      if (ourSym && Number.isFinite(price) && price > 0) {
        map.set(ourSym, {
          price,
          change: Number.isFinite(change) ? Number(change.toFixed(2)) : 0,
          changePercent: Number.isFinite(pct) ? Number(pct.toFixed(2)) : 0,
        });
      }
    }
  } catch {
    // Yahoo fallback handles any misses
  }
  return map;
}

async function fetchYahooQuickQuote(yahooSymbol: string): Promise<{
  price: number;
  change: number;
  changePercent: number;
  sparkline: number[];
} | null> {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
        yahooSymbol
      )}?interval=1d&range=7d`,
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
          meta?: YahooChartMeta;
          indicators?: { quote?: Array<{ close?: Array<number | null> }> };
        }>;
      };
    };
    const r = json.chart?.result?.[0];
    const price = r?.meta?.regularMarketPrice;
    if (typeof price !== "number") return null;
    const prev = r?.meta?.previousClose ?? r?.meta?.chartPreviousClose ?? price;
    const change = price - prev;
    const changePercent = prev ? (change / prev) * 100 : 0;
    const rawCloses = (r?.indicators?.quote?.[0]?.close ?? []).filter(
      (v): v is number => typeof v === "number"
    );
    const sparkline = rawCloses.length >= 2 ? rawCloses.slice(-7) : [prev, price];
    return {
      price,
      change: Number(change.toFixed(price < 5 ? 4 : 2)),
      changePercent: Number(changePercent.toFixed(2)),
      sparkline,
    };
  } catch {
    return null;
  }
}

async function refreshMarketQuotes(): Promise<MarketQuote[]> {
  const nowIso = new Date().toISOString();
  const quotes: MarketQuote[] = INSTRUMENTS.map((inst) => ({
    symbol: inst.symbol,
    name: inst.name,
    assetClass: inst.assetClass,
    region: inst.region,
    exchange: inst.exchange,
    currency: inst.currency,
    price: 0,
    change: 0,
    changePercent: 0,
    sparkline: [],
    source: "Loading",
    updatedAt: nowIso,
  }));

  // 1. Batched Binance (crypto) + 1 single TradingView POST (ALL 31 Indian indices & stocks!)
  const cryptoMap = new Map<string, { price: number; change: number; pct: number }>();
  const [tvIndianMap] = await Promise.all([
    fetchTradingViewIndianBatch(),
    (async () => {
      try {
        const symbols = encodeURIComponent(
          JSON.stringify(["BTCUSDT", "ETHUSDT", "SOLUSDT", "XRPUSDT"])
        );
        const res = await fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbols=${symbols}`,
          { signal: AbortSignal.timeout(3500), cache: "no-store" }
        );
        if (!res.ok) return;
        const list = (await res.json()) as Array<{
          symbol: string;
          lastPrice: string;
          priceChange: string;
          priceChangePercent: string;
        }>;
        for (const item of list) {
          cryptoMap.set(item.symbol, {
            price: Number(item.lastPrice),
            change: Number(item.priceChange),
            pct: Number(Number(item.priceChangePercent).toFixed(2)),
          });
        }
      } catch {
        // Yahoo fallback
      }
    })(),
  ]);

  // 2. Only call Yahoo for Global/FX/Commodities or any symbol missed by TV/Binance
  await Promise.allSettled(
    INSTRUMENTS.map(async (inst, idx) => {
      const q = quotes[idx];
      if (inst.binanceSymbol && cryptoMap.has(inst.binanceSymbol)) {
        const c = cryptoMap.get(inst.binanceSymbol)!;
        q.price = c.price;
        q.change = Number(c.change.toFixed(c.price < 5 ? 4 : 2));
        q.changePercent = c.pct;
        q.sparkline = [c.price - c.change, c.price - c.change * 0.4, c.price];
        q.source = "Binance Live";
        return;
      }

      const tvHit = tvIndianMap.get(inst.symbol);
      if (tvHit) {
        q.price = tvHit.price;
        q.change = tvHit.change;
        q.changePercent = tvHit.changePercent;
        const prev = tvHit.price - tvHit.change;
        q.sparkline = [prev, prev + tvHit.change * 0.45, tvHit.price];
        q.source = "Live";
        return;
      }

      const live = await fetchYahooQuickQuote(inst.yahooSymbol);
      if (live) {
        q.price = live.price;
        q.change = live.change;
        q.changePercent = live.changePercent;
        q.sparkline = live.sparkline;
        q.source = "Live";
      } else {
        q.source = "Unavailable";
      }
    })
  );

  const valid = quotes.filter((q) => q.price > 0);
  if (valid.length > 0) {
    cachedQuotes = { data: valid, fetchedAt: Date.now() };
    return valid;
  }
  return cachedQuotes?.data ?? [];
}

export async function getMarketQuotes(): Promise<{
  quotes: MarketQuote[];
  hasLiveCrypto: boolean;
  hasLiveStocks: boolean;
  updatedAt: string;
}> {
  if (cachedQuotes) {
    const isStale = Date.now() - cachedQuotes.fetchedAt >= CACHE_TTL_MS;
    if (isStale && !refreshInFlight) {
      // Stale-While-Revalidate: return cached quotes in 0ms, refresh in background!
      refreshInFlight = refreshMarketQuotes()
        .then(() => undefined)
        .finally(() => {
          refreshInFlight = null;
        });
    }
    return {
      quotes: cachedQuotes.data,
      hasLiveCrypto: cachedQuotes.data.some(
        (q) => q.assetClass === "Crypto" && q.source.includes("Live")
      ),
      hasLiveStocks: cachedQuotes.data.some(
        (q) => q.assetClass === "Stocks" && q.source.includes("Live")
      ),
      updatedAt: new Date(cachedQuotes.fetchedAt).toISOString(),
    };
  }

  // First cold start only: deduplicate concurrent requests
  if (!refreshInFlight) {
    refreshInFlight = refreshMarketQuotes()
      .then(() => undefined)
      .finally(() => {
        refreshInFlight = null;
      });
  }
  await refreshInFlight;

  const latest = cachedQuotes as { data: MarketQuote[]; fetchedAt: number } | null;
  const data = latest?.data ?? [];
  return {
    quotes: data,
    hasLiveCrypto: data.some(
      (q) => q.assetClass === "Crypto" && q.source.includes("Live")
    ),
    hasLiveStocks: data.some(
      (q) => q.assetClass === "Stocks" && q.source.includes("Live")
    ),
    updatedAt: latest
      ? new Date(latest.fetchedAt).toISOString()
      : new Date().toISOString(),
  };
}
