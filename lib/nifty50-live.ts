export interface NiftyConstituent {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  sector: string;
  turnover: number;
}

export interface Nifty50Snapshot {
  stocks: NiftyConstituent[];
  advances: number;
  declines: number;
  unchanged: number;
  updatedAt: string;
  source: "TradingView Live" | "Cached";
}

export const NIFTY50_SYMBOLS: string[] = [
  "ADANIENT",
  "ADANIPORTS",
  "APOLLOHOSP",
  "ASIANPAINT",
  "AXISBANK",
  "BAJAJ_AUTO",
  "BAJFINANCE",
  "BAJAJFINSV",
  "BEL",
  "BHARTIARTL",
  "CIPLA",
  "COALINDIA",
  "DRREDDY",
  "EICHERMOT",
  "ETERNAL",
  "GRASIM",
  "HCLTECH",
  "HDFCBANK",
  "HDFCLIFE",
  "HEROMOTOCO",
  "HINDALCO",
  "HINDUNILVR",
  "ICICIBANK",
  "INDUSINDBK",
  "INFY",
  "ITC",
  "JIOFIN",
  "JSWSTEEL",
  "KOTAKBANK",
  "LT",
  "M&M",
  "MARUTI",
  "NESTLEIND",
  "NTPC",
  "ONGC",
  "POWERGRID",
  "RELIANCE",
  "SBILIFE",
  "SBIN",
  "SHRIRAMFIN",
  "SUNPHARMA",
  "TATACONSUM",
  "TMPV",
  "TATASTEEL",
  "TCS",
  "TECHM",
  "TITAN",
  "TRENT",
  "ULTRACEMCO",
  "WIPRO",
];

const CACHE_TTL_MS = 60_000;
let cachedNifty: { data: Nifty50Snapshot; fetchedAt: number } | null = null;

function displaySymbol(raw: string): string {
  return raw === "BAJAJ_AUTO" ? "BAJAJ-AUTO" : raw;
}

export async function getNifty50Constituents(): Promise<Nifty50Snapshot> {
  if (cachedNifty && Date.now() - cachedNifty.fetchedAt < CACHE_TTL_MS) {
    return cachedNifty.data;
  }

  try {
    const res = await fetch("https://scanner.tradingview.com/india/scan", {
      method: "POST",
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        symbols: {
          tickers: NIFTY50_SYMBOLS.map((s) => `NSE:${s}`),
          query: { types: [] },
        },
        columns: [
          "name",
          "description",
          "close",
          "change",
          "change_abs",
          "market_cap_basic",
          "sector",
          "Value.Traded",
        ],
      }),
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });

    if (res.ok) {
      const json = (await res.json()) as {
        data?: Array<{ s: string; d: Array<string | number | null> }>;
      };
      const stocks: NiftyConstituent[] = (json.data ?? [])
        .map((row) => {
          const [rawSym, desc, close, chgPct, chgAbs, mcap, sector, traded] =
            row.d;
          const symbol = displaySymbol(String(rawSym || ""));
          return {
            symbol,
            name: String(desc || symbol),
            price: Number(close ?? 0),
            change: Number(Number(chgAbs ?? 0).toFixed(2)),
            changePercent: Number(Number(chgPct ?? 0).toFixed(2)),
            marketCap: Number(mcap ?? 0),
            sector: String(sector || "Equities"),
            turnover: Number(traded ?? 0),
          };
        })
        .filter((s) => s.symbol && s.price > 0)
        .sort((a, b) => b.marketCap - a.marketCap);

      if (stocks.length > 0) {
        const advances = stocks.filter((s) => s.changePercent > 0).length;
        const declines = stocks.filter((s) => s.changePercent < 0).length;
        const unchanged = stocks.length - advances - declines;
        const snapshot: Nifty50Snapshot = {
          stocks,
          advances,
          declines,
          unchanged,
          updatedAt: new Date().toISOString(),
          source: "TradingView Live",
        };
        cachedNifty = { data: snapshot, fetchedAt: Date.now() };
        return snapshot;
      }
    }
  } catch {
    // Keep cached snapshot on temporary error
  }

  return (
    cachedNifty?.data ?? {
      stocks: [],
      advances: 0,
      declines: 0,
      unchanged: 0,
      updatedAt: new Date().toISOString(),
      source: "Cached",
    }
  );
}
