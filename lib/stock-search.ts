import { symbolToSlug } from "./tradingview";

export interface DynamicStockSearchHit {
  symbol: string;
  slug: string;
  name: string;
  assetClass: "Stocks";
  currency: "INR";
  price: number | null;
  changePercent: number | null;
}

const searchCache = new Map<
  string,
  { hits: DynamicStockSearchHit[]; cachedAt: number }
>();
const CACHE_TTL_MS = 60_000;

function stripTags(input: string): string {
  return input.replace(/<[^>]+>/g, "").trim();
}

export async function searchAllIndianStocks(
  rawQuery: string,
  limit = 6
): Promise<DynamicStockSearchHit[]> {
  const q = rawQuery.trim();
  const key = q.toLowerCase();
  if (key.length < 2) return [];

  const cached = searchCache.get(key);
  if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) {
    return cached.hits.slice(0, limit);
  }

  try {
    const res = await fetch(
      `https://symbol-search.tradingview.com/symbol_search/v3/?text=${encodeURIComponent(
        q
      )}&exchange=NSE&hl=0&lang=en&search_type=stocks`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Origin: "https://www.tradingview.com",
          Referer: "https://www.tradingview.com/",
        },
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      }
    );
    if (!res.ok) return [];

    const json = (await res.json()) as {
      symbols?: Array<{ symbol?: string; description?: string }>;
    };
    const seen = new Set<string>();
    const rawHits: Array<{ tvSym: string; symbol: string; name: string }> = [];

    for (const item of json.symbols ?? []) {
      const tvSym = stripTags(String(item.symbol || "")).toUpperCase();
      if (!tvSym || seen.has(tvSym)) continue;
      seen.add(tvSym);
      const displaySym = tvSym.replace(/_/g, "-");
      rawHits.push({
        tvSym,
        symbol: displaySym,
        name: stripTags(String(item.description || displaySym)),
      });
      if (rawHits.length >= Math.max(limit, 6)) break;
    }

    if (rawHits.length === 0) {
      searchCache.set(key, { hits: [], cachedAt: Date.now() });
      return [];
    }

    // Fetch live ₹ prices + % changes in ONE batched TradingView scanner call
    const quoteMap = new Map<string, { price: number; pct: number }>();
    try {
      const scanRes = await fetch("https://scanner.tradingview.com/india/scan", {
        method: "POST",
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symbols: {
            tickers: rawHits.map((h) => `NSE:${h.tvSym}`),
            query: { types: [] },
          },
          columns: ["name", "close", "change"],
        }),
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      });
      if (scanRes.ok) {
        const scanJson = (await scanRes.json()) as {
          data?: Array<{ s: string; d: Array<string | number | null> }>;
        };
        for (const row of scanJson.data ?? []) {
          const sym = String(row.d[0] || "").toUpperCase();
          const close = Number(row.d[1]);
          const chg = Number(row.d[2]);
          if (sym && Number.isFinite(close) && close > 0) {
            quoteMap.set(sym, {
              price: close,
              pct: Number.isFinite(chg) ? Number(chg.toFixed(2)) : 0,
            });
          }
        }
      }
    } catch {
      // Price enrichment optional — still return matched stock names
    }

    const hits: DynamicStockSearchHit[] = rawHits.map((h) => {
      const live = quoteMap.get(h.tvSym);
      return {
        symbol: h.symbol,
        slug: symbolToSlug(h.symbol),
        name: h.name,
        assetClass: "Stocks",
        currency: "INR",
        price: live?.price ?? null,
        changePercent: live?.pct ?? null,
      };
    });

    searchCache.set(key, { hits, cachedAt: Date.now() });
    return hits.slice(0, limit);
  } catch {
    return [];
  }
}
