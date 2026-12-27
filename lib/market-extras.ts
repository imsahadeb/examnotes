import { ensureDatabase } from "./pg";

export interface CryptoCoinRow {
  id: string;
  rank: number;
  symbol: string;
  name: string;
  image: string;
  price: number;
  change1h: number;
  change24h: number;
  change7d: number;
  marketCap: number;
  volume24h: number;
}

export interface ForexPairRow {
  pair: string;
  base: string;
  quote: string;
  name: string;
  rate: number;
  changePercent?: number;
}

export interface StockFundamentals {
  symbol: string;
  exchange: "NSE" | "BSE";
  name: string;
  sector: string | null;
  industry: string | null;
  marketCapCr: number | null;
  peRatio: number | null;
  pbRatio: number | null;
  debtToEquity: number | null;
  roe: number | null;
  eps: number | null;
  dividendYield: number | null;
  bookValue: number | null;
  faceValue: number | null;
  high52: number | null;
  low52: number | null;
  dayHigh: number | null;
  dayLow: number | null;
  volume: number | null;
  revenueCr: number | null;
  netIncomeCr: number | null;
  operatingMargin: number | null;
  grossMargin: number | null;
  revenueGrowthYoY: number | null;
  quarterlyResults: Array<{
    period: string;
    revenueCr: number | null;
    netProfitCr: number | null;
    eps: number | null;
    operatingMargin: number | null;
  }>;
  source: string;
  updatedAt: string;
}

let cryptoCache: { data: CryptoCoinRow[]; fetchedAt: number } | null = null;
const CRYPTO_TTL_MS = 120_000;

export async function getCryptoMarketData(): Promise<CryptoCoinRow[]> {
  if (cryptoCache && Date.now() - cryptoCache.fetchedAt < CRYPTO_TTL_MS) {
    return cryptoCache.data;
  }
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=30&page=1&sparkline=false&price_change_percentage=1h,24h,7d",
      {
        headers: { Accept: "application/json", "User-Agent": "InvestingRadar/1.0" },
        signal: AbortSignal.timeout(4500),
        cache: "no-store",
      }
    );
    if (!res.ok) throw new Error(`CoinGecko HTTP ${res.status}`);
    const rows = (await res.json()) as Array<{
      id: string;
      market_cap_rank?: number;
      symbol?: string;
      name?: string;
      image?: string;
      current_price?: number;
      price_change_percentage_1h_in_currency?: number;
      price_change_percentage_24h_in_currency?: number;
      price_change_percentage_7d_in_currency?: number;
      market_cap?: number;
      total_volume?: number;
    }>;

    const mapped: CryptoCoinRow[] = rows
      .filter((r) => r.symbol && r.name && typeof r.current_price === "number")
      .map((r, idx) => ({
        id: r.id,
        rank: r.market_cap_rank ?? idx + 1,
        symbol: (r.symbol || "").toUpperCase(),
        name: r.name || "",
        image: r.image || "",
        price: Number(r.current_price ?? 0),
        change1h: Number((r.price_change_percentage_1h_in_currency ?? 0).toFixed(2)),
        change24h: Number((r.price_change_percentage_24h_in_currency ?? 0).toFixed(2)),
        change7d: Number((r.price_change_percentage_7d_in_currency ?? 0).toFixed(2)),
        marketCap: Number(r.market_cap ?? 0),
        volume24h: Number(r.total_volume ?? 0),
      }));

    if (mapped.length > 0) {
      cryptoCache = { data: mapped, fetchedAt: Date.now() };
      return mapped;
    }
  } catch {
    // Return cached fallback below
  }
  return cryptoCache?.data ?? [];
}

let forexCache: {
  inrRates: Record<string, number>;
  pairs: ForexPairRow[];
  updatedAt: string;
  fetchedAt: number;
} | null = null;
const FOREX_TTL_MS = 5 * 60_000;

export async function getForexMarketData(): Promise<{
  inrRates: Record<string, number>;
  pairs: ForexPairRow[];
  updatedAt: string;
}> {
  if (forexCache && Date.now() - forexCache.fetchedAt < FOREX_TTL_MS) {
    return {
      inrRates: forexCache.inrRates,
      pairs: forexCache.pairs,
      updatedAt: forexCache.updatedAt,
    };
  }

  const fallbackRates: Record<string, number> = {
    INR: 1,
    USD: 84.9,
    EUR: 89.2,
    GBP: 106.8,
    JPY: 0.54,
    AED: 23.1,
    SGD: 62.6,
    CHF: 94.5,
  };

  try {
    const res = await fetch(
      "https://api.frankfurter.app/latest?from=USD&to=INR,EUR,GBP,JPY,SGD,CHF,AUD,CAD",
      { signal: AbortSignal.timeout(4000), cache: "no-store" }
    );
    if (!res.ok) throw new Error(`Frankfurter HTTP ${res.status}`);
    const json = (await res.json()) as {
      rates?: Record<string, number>;
      date?: string;
    };
    const r = json.rates ?? {};
    const usdInr = Number(r.INR ?? 84.9);
    const inrRates: Record<string, number> = {
      INR: 1,
      USD: usdInr,
      EUR: r.EUR ? usdInr / r.EUR : fallbackRates.EUR,
      GBP: r.GBP ? usdInr / r.GBP : fallbackRates.GBP,
      JPY: r.JPY ? usdInr / r.JPY : fallbackRates.JPY,
      SGD: r.SGD ? usdInr / r.SGD : fallbackRates.SGD,
      CHF: r.CHF ? usdInr / r.CHF : fallbackRates.CHF,
      AUD: r.AUD ? usdInr / r.AUD : 53.0,
      CAD: r.CAD ? usdInr / r.CAD : 59.0,
      AED: usdInr / 3.6725,
    };

    const pairs: ForexPairRow[] = [
      { pair: "USD/INR", base: "USD", quote: "INR", name: "US Dollar / Indian Rupee", rate: Number(inrRates.USD.toFixed(4)) },
      { pair: "EUR/INR", base: "EUR", quote: "INR", name: "Euro / Indian Rupee", rate: Number(inrRates.EUR.toFixed(4)) },
      { pair: "GBP/INR", base: "GBP", quote: "INR", name: "British Pound / Indian Rupee", rate: Number(inrRates.GBP.toFixed(4)) },
      { pair: "AED/INR", base: "AED", quote: "INR", name: "UAE Dirham / Indian Rupee", rate: Number(inrRates.AED.toFixed(4)) },
      { pair: "SGD/INR", base: "SGD", quote: "INR", name: "Singapore Dollar / Indian Rupee", rate: Number(inrRates.SGD.toFixed(4)) },
      { pair: "JPY/INR", base: "JPY", quote: "INR", name: "Japanese Yen / Indian Rupee", rate: Number(inrRates.JPY.toFixed(4)) },
      { pair: "EUR/USD", base: "EUR", quote: "USD", name: "Euro / US Dollar", rate: Number((r.EUR ? 1 / r.EUR : 1.04).toFixed(4)) },
      { pair: "GBP/USD", base: "GBP", quote: "USD", name: "British Pound / US Dollar", rate: Number((r.GBP ? 1 / r.GBP : 1.26).toFixed(4)) },
      { pair: "USD/JPY", base: "USD", quote: "JPY", name: "US Dollar / Japanese Yen", rate: Number((r.JPY ?? 157.0).toFixed(2)) },
      { pair: "USD/CHF", base: "USD", quote: "CHF", name: "US Dollar / Swiss Franc", rate: Number((r.CHF ?? 0.9).toFixed(4)) },
    ];

    const updatedAt = new Date().toISOString();
    forexCache = { inrRates, pairs, updatedAt, fetchedAt: Date.now() };
    return { inrRates, pairs, updatedAt };
  } catch {
    const pairs: ForexPairRow[] = [
      { pair: "USD/INR", base: "USD", quote: "INR", name: "US Dollar / Indian Rupee", rate: fallbackRates.USD },
      { pair: "EUR/INR", base: "EUR", quote: "INR", name: "Euro / Indian Rupee", rate: fallbackRates.EUR },
      { pair: "GBP/INR", base: "GBP", quote: "INR", name: "British Pound / Indian Rupee", rate: fallbackRates.GBP },
      { pair: "AED/INR", base: "AED", quote: "INR", name: "UAE Dirham / Indian Rupee", rate: fallbackRates.AED },
      { pair: "SGD/INR", base: "SGD", quote: "INR", name: "Singapore Dollar / Indian Rupee", rate: fallbackRates.SGD },
    ];
    return forexCache
      ? {
          inrRates: forexCache.inrRates,
          pairs: forexCache.pairs,
          updatedAt: forexCache.updatedAt,
        }
      : { inrRates: fallbackRates, pairs, updatedAt: new Date().toISOString() };
  }
}

const FUNDAMENTAL_TTL_MS = 12 * 60 * 60_000; // 12 hours — financials change quarterly

function toNumOrNull(v: unknown): number | null {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

async function fetchNseQuarterlyResults(
  symbol: string
): Promise<StockFundamentals["quarterlyResults"]> {
  try {
    const res = await fetch(
      `https://www.nseindia.com/api/corporate-financial-results?index=equities&symbol=${encodeURIComponent(
        symbol
      )}&period=Quarterly`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          Accept: "application/json,*/*",
          Referer: "https://www.nseindia.com/",
        },
        signal: AbortSignal.timeout(3500),
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Array<Record<string, unknown>>;
    if (!Array.isArray(data)) return [];
    return data.slice(0, 5).map((r) => {
      const rev = toNumOrNull(r.re_net_sale ?? r.total_income ?? r.net_sale);
      const profit = toNumOrNull(r.re_net_profit ?? r.net_profit ?? r.profit_after_tax);
      const eps = toNumOrNull(r.re_dil_eps ?? r.re_basic_eps ?? r.eps);
      const opm =
        rev && profit && rev > 0 ? Number(((profit / rev) * 100).toFixed(2)) : null;
      return {
        period: String(r.re_to_dt ?? r.period ?? "Quarter"),
        revenueCr: rev !== null ? Number((rev / 100).toFixed(2)) : null, // NSE reports in Lakhs
        netProfitCr: profit !== null ? Number((profit / 100).toFixed(2)) : null,
        eps: eps !== null ? Number(eps.toFixed(2)) : null,
        operatingMargin: opm,
      };
    });
  } catch {
    return [];
  }
}

export async function getStockFundamentals(
  rawSymbol: string,
  exchange: "NSE" | "BSE" = "NSE"
): Promise<StockFundamentals | null> {
  const symbol = rawSymbol.toUpperCase().replace(/[^A-Z0-9._&-]/g, "");
  if (!symbol || symbol.includes("/")) return null;

  // 1. Check PostgreSQL 12h cache first
  try {
    const pool = await ensureDatabase();
    const res = await pool.query<{ data: StockFundamentals; updated_at: Date }>(
      `SELECT data, updated_at
       FROM stock_fundamentals
       WHERE symbol = $1
       LIMIT 1`,
      [symbol]
    );
    const row = res.rows[0];
    if (
      row &&
      Date.now() - new Date(row.updated_at).getTime() < FUNDAMENTAL_TTL_MS
    ) {
      return row.data;
    }
  } catch {
    // Table may not exist yet on first boot — proceed to fetch
  }

  // 2. Fetch live ratios from TradingView Scanner India + optional NSE quarterly filings
  const tvSymbol = `${exchange}:${symbol}`;
  const columns = [
    "description",
    "sector",
    "industry",
    "market_cap_basic",
    "price_earnings_ttm",
    "price_book_fq",
    "debt_to_equity_fq",
    "return_on_equity_fq",
    "earnings_per_share_diluted_ttm",
    "dividends_yield_current",
    "book_value_per_share_fq",
    "price_52_week_high",
    "price_52_week_low",
    "high",
    "low",
    "volume",
    "total_revenue_ttm",
    "net_income_ttm",
    "operating_margin_ttm",
    "gross_margin_ttm",
    "total_revenue_yoy_growth_ttm",
  ];

  try {
    const [tvRes, quarterlyResults] = await Promise.all([
      fetch("https://scanner.tradingview.com/india/scan", {
        method: "POST",
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symbols: { tickers: [tvSymbol], query: { types: [] } },
          columns,
        }),
        signal: AbortSignal.timeout(4500),
        cache: "no-store",
      }),
      fetchNseQuarterlyResults(symbol),
    ]);

    if (!tvRes.ok) return null;
    const json = (await tvRes.json()) as {
      data?: Array<{ s: string; d: Array<unknown> }>;
    };
    const row = json.data?.[0];
    if (!row || !Array.isArray(row.d)) return null;
    const d = row.d;

    const mcapRaw = toNumOrNull(d[3]);
    const revRaw = toNumOrNull(d[16]);
    const niRaw = toNumOrNull(d[17]);

    const fundamentals: StockFundamentals = {
      symbol,
      exchange,
      name: String(d[0] || symbol),
      sector: d[1] ? String(d[1]) : null,
      industry: d[2] ? String(d[2]) : null,
      marketCapCr: mcapRaw !== null ? Number((mcapRaw / 1e7).toFixed(2)) : null,
      peRatio: toNumOrNull(d[4]) !== null ? Number(Number(d[4]).toFixed(2)) : null,
      pbRatio: toNumOrNull(d[5]) !== null ? Number(Number(d[5]).toFixed(2)) : null,
      debtToEquity:
        toNumOrNull(d[6]) !== null ? Number(Number(d[6]).toFixed(2)) : null,
      roe: toNumOrNull(d[7]) !== null ? Number(Number(d[7]).toFixed(2)) : null,
      eps: toNumOrNull(d[8]) !== null ? Number(Number(d[8]).toFixed(2)) : null,
      dividendYield:
        toNumOrNull(d[9]) !== null ? Number(Number(d[9]).toFixed(2)) : null,
      bookValue:
        toNumOrNull(d[10]) !== null ? Number(Number(d[10]).toFixed(2)) : null,
      faceValue: null,
      high52:
        toNumOrNull(d[11]) !== null ? Number(Number(d[11]).toFixed(2)) : null,
      low52:
        toNumOrNull(d[12]) !== null ? Number(Number(d[12]).toFixed(2)) : null,
      dayHigh:
        toNumOrNull(d[13]) !== null ? Number(Number(d[13]).toFixed(2)) : null,
      dayLow:
        toNumOrNull(d[14]) !== null ? Number(Number(d[14]).toFixed(2)) : null,
      volume: toNumOrNull(d[15]),
      revenueCr: revRaw !== null ? Number((revRaw / 1e7).toFixed(2)) : null,
      netIncomeCr: niRaw !== null ? Number((niRaw / 1e7).toFixed(2)) : null,
      operatingMargin:
        toNumOrNull(d[18]) !== null ? Number(Number(d[18]).toFixed(2)) : null,
      grossMargin:
        toNumOrNull(d[19]) !== null ? Number(Number(d[19]).toFixed(2)) : null,
      revenueGrowthYoY:
        toNumOrNull(d[20]) !== null ? Number(Number(d[20]).toFixed(2)) : null,
      quarterlyResults,
      source:
        quarterlyResults.length > 0
          ? "TradingView & NSE Filings"
          : "TradingView Scanner",
      updatedAt: new Date().toISOString(),
    };

    // Persist in PostgreSQL 12h cache
    try {
      const pool = await ensureDatabase();
      await pool.query(
        `INSERT INTO stock_fundamentals (symbol, data, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (symbol)
         DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [symbol, JSON.stringify(fundamentals)]
      );
    } catch {
      // Non-fatal cache write error
    }

    return fundamentals;
  } catch {
    return null;
  }
}

export interface BseLiveMovers {
  gainers: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    volume?: string;
    high52?: number;
  }>;
  losers: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    volume?: string;
    high52?: number;
  }>;
  mostActive: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    volume?: string;
    high52?: number;
  }>;
  high52: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    high52?: number;
  }>;
  low52: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    high52?: number;
  }>;
  updatedAt: string;
}

let bseCache: { data: BseLiveMovers; fetchedAt: number } | null = null;
const BSE_TTL_MS = 120_000;

async function scanBse(
  sortBy: string,
  sortOrder: "asc" | "desc",
  extraFilters: Array<Record<string, unknown>> = []
) {
  const res = await fetch("https://scanner.tradingview.com/india/scan", {
    method: "POST",
    headers: { "User-Agent": "Mozilla/5.0", "Content-Type": "application/json" },
    body: JSON.stringify({
      filter: [
        { left: "exchange", operation: "equal", right: "BSE" },
        { left: "type", operation: "equal", right: "stock" },
        { left: "market_cap_basic", operation: "greater", right: 5e9 },
        { left: "volume", operation: "greater", right: 10000 },
        ...extraFilters,
      ],
      sort: { sortBy, sortOrder },
      range: [0, 15],
      columns: [
        "name",
        "description",
        "close",
        "change_abs",
        "change",
        "volume",
        "price_52_week_high",
        "price_52_week_low",
      ],
    }),
    signal: AbortSignal.timeout(4500),
    cache: "no-store",
  });
  if (!res.ok) return [];
  const json = (await res.json()) as {
    data?: Array<{ s: string; d: Array<unknown> }>;
  };
  const seen = new Set<string>();
  const out: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    volume?: string;
    high52?: number;
  }> = [];
  for (const r of json.data ?? []) {
    const sym = String(r.d?.[0] || "").trim().toUpperCase();
    if (!sym || seen.has(sym)) continue;
    seen.add(sym);
    const price = Number(r.d?.[2] ?? 0);
    if (!Number.isFinite(price) || price <= 0) continue;
    out.push({
      symbol: sym,
      name: String(r.d?.[1] || sym),
      price: Number(price.toFixed(2)),
      change: Number(Number(r.d?.[3] ?? 0).toFixed(2)),
      changePercent: Number(Number(r.d?.[4] ?? 0).toFixed(2)),
      volume: r.d?.[5] !== undefined && r.d?.[5] !== null ? String(r.d[5]) : undefined,
      high52:
        sortBy === "price_52_week_low" || (extraFilters.length > 0 && sortOrder === "asc")
          ? Number(Number(r.d?.[7] ?? 0).toFixed(2)) || undefined
          : Number(Number(r.d?.[6] ?? 0).toFixed(2)) || undefined,
    });
  }
  return out;
}

export async function getBseLiveSnapshot(): Promise<BseLiveMovers> {
  if (bseCache && Date.now() - bseCache.fetchedAt < BSE_TTL_MS) {
    return bseCache.data;
  }
  try {
    const [gainers, losers, mostActive, high52, low52] = await Promise.all([
      scanBse("change", "desc"),
      scanBse("change", "asc"),
      scanBse("volume", "desc"),
      scanBse("price_52_week_high", "desc", [
        { left: "close", operation: "egreater", right: "price_52_week_high" },
      ]),
      scanBse("price_52_week_low", "asc", [
        { left: "close", operation: "eless", right: "price_52_week_low" },
      ]),
    ]);

    // If strict exact-high/low filter returned empty, fall back to closest large-caps
    const safeHigh =
      high52.length >= 4
        ? high52
        : await scanBse("High.All", "desc").catch(() => gainers.slice(0, 12));
    const safeLow =
      low52.length >= 4
        ? low52
        : await scanBse("change", "asc").catch(() => losers.slice(0, 12));

    const data: BseLiveMovers = {
      gainers,
      losers,
      mostActive,
      high52: safeHigh,
      low52: safeLow,
      updatedAt: new Date().toISOString(),
    };
    bseCache = { data, fetchedAt: Date.now() };
    return data;
  } catch {
    return (
      bseCache?.data ?? {
        gainers: [],
        losers: [],
        mostActive: [],
        high52: [],
        low52: [],
        updatedAt: new Date().toISOString(),
      }
    );
  }
}
