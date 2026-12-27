import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StockBadge } from "@/components/StockBadge";
import { getCachedStockFundamentals } from "@/lib/public-cache";
import { symbolToSlug } from "@/lib/tradingview";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";

const NON_EQUITY_SYMBOLS = new Set([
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
]);

const SYMBOL_ALIASES: Record<string, string> = {
  REC: "RECLTD",
  SBI: "SBIN",
  "STATE BANK": "SBIN",
  "COAL INDIA": "COALINDIA",
  "INDIAN OIL": "IOC",
  "PTL ENTERPRISES": "PTL",
  "TATA MOTORS": "TATAMOTORS",
  "HDFC BANK": "HDFCBANK",
  "ICICI BANK": "ICICIBANK",
  "KOTAK BANK": "KOTAKBANK",
  "BAJAJ AUTO": "BAJAJ-AUTO",
};

const COMPARISON_KEYWORD_RE =
  /\b(dividend|yield|picks|compare|comparison|vs\.?|versus|stocks to watch|rankings?|top \d+|best \d+|\d+\s+stocks|multibagger|results|q[1-4]\s+fy\d{2})\b/i;

export function getComparableEquityTickers(article: Pick<
  Article,
  "title" | "summary" | "tickers" | "showStockTable" | "articleFormat"
>): string[] {
  // Explicit opt-out from LLM or editor
  if (article.showStockTable === false) return [];

  const normalized = Array.from(
    new Set(
      (article.tickers ?? [])
        .map((raw) => {
          const upper = raw.toUpperCase().trim();
          return SYMBOL_ALIASES[upper] ?? upper;
        })
        .filter((sym) => {
          if (!sym || sym.length < 2 || sym.length > 15) return false;
          if (NON_EQUITY_SYMBOLS.has(sym)) return false;
          if (sym.includes("/") || sym.endsWith("-USD") || sym.endsWith("-INR"))
            return false;
          return true;
        })
    )
  ).slice(0, 10);

  if (normalized.length < 2) return [];

  // Explicit opt-in from LLM / editor
  if (article.showStockTable === true) return normalized;
  if (
    article.articleFormat === "stock_comparison" ||
    article.articleFormat === "listicle" ||
    article.articleFormat === "earnings"
  ) {
    return normalized;
  }

  // Safe legacy fallback: only when title/summary clearly compares stocks
  const text = `${article.title} ${article.summary}`;
  return COMPARISON_KEYWORD_RE.test(text) ? normalized : [];
}

interface ScannerPriceRow {
  close: number | null;
  change: number | null;
}

async function fetchNsePricesBatch(
  symbols: string[]
): Promise<Map<string, ScannerPriceRow>> {
  const out = new Map<string, ScannerPriceRow>();
  if (symbols.length === 0) return out;
  try {
    const res = await fetch("https://scanner.tradingview.com/india/scan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "InvestingRadar/1.0",
      },
      body: JSON.stringify({
        symbols: {
          tickers: symbols.map((s) => `NSE:${s}`),
          query: { types: [] },
        },
        columns: ["name", "close", "change"],
      }),
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 300 },
    });
    if (!res.ok) return out;
    const json = (await res.json()) as {
      data?: Array<{ s: string; d: Array<string | number | null> }>;
    };
    for (const row of json.data ?? []) {
      const sym = String(row.d?.[0] ?? row.s.split(":")[1] ?? "").toUpperCase();
      if (!sym) continue;
      out.set(sym, {
        close: typeof row.d?.[1] === "number" ? row.d[1] : null,
        change: typeof row.d?.[2] === "number" ? row.d[2] : null,
      });
    }
  } catch {
    // Non-fatal: table still renders fundamentals without live LTP
  }
  return out;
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
    "title" | "summary" | "tickers" | "showStockTable" | "articleFormat"
  >;
}) {
  const symbols = getComparableEquityTickers(article);
  if (symbols.length < 2) return null;

  const [priceMap, fundResults] = await Promise.all([
    fetchNsePricesBatch(symbols),
    Promise.all(
      symbols.map((sym) =>
        getCachedStockFundamentals(sym, "NSE").catch(() => null)
      )
    ),
  ]);

  const rows = symbols
    .map((sym, idx) => {
      const f = fundResults[idx];
      const p = priceMap.get(sym);
      if (!f && !p) return null;
      return {
        symbol: sym,
        name: f?.name ?? sym,
        sector: f?.sector ?? null,
        price: p?.close ?? null,
        changePct: p?.change ?? null,
        marketCapCr: f?.marketCapCr ?? null,
        peRatio: f?.peRatio ?? null,
        dividendYield: f?.dividendYield ?? null,
        high52: f?.high52 ?? null,
        low52: f?.low52 ?? null,
      };
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  if (rows.length < 2) return null;

  // Sort by dividend yield descending if this is a dividend story
  const isDividendTopic = /dividend|yield/i.test(article.title);
  if (isDividendTopic) {
    rows.sort((a, b) => (b.dividendYield ?? -1) - (a.dividendYield ?? -1));
  }

  const showPrice = rows.some((r) => r.price !== null);
  const showMcap = rows.some((r) => r.marketCapCr !== null);
  const showPe = rows.some((r) => r.peRatio !== null);
  const showDivYield = rows.some((r) => r.dividendYield !== null);
  const show52w = rows.some((r) => r.high52 !== null && r.low52 !== null);

  return (
    <section className="my-7 overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] bg-[#f8fafc] px-4 py-3">
        <div>
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
            {isDividendTopic
              ? "Live Stock & Dividend Yield Comparison"
              : "Stock Comparison Snapshot"}
          </h2>
          <p className="mt-0.5 text-[11.5px] text-gray-500">
            Live NSE market data for the key stocks covered in this article. Click any stock for full fundamentals.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-[3px] border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-[#047857]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
          NSE Data
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
          <thead className="bg-[#171725] text-white">
            <tr>
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.04em]">
                Stock
              </th>
              {showPrice && (
                <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-[0.04em]">
                  Price (₹)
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
              return (
                <tr
                  key={r.symbol}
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
                        <div className="flex items-center gap-1 font-semibold text-gray-900 transition group-hover:text-[#b91c1c]">
                          <span className="truncate">{r.symbol}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:opacity-100" />
                        </div>
                        <div className="max-w-[180px] truncate text-[11px] text-gray-500">
                          {r.name}
                        </div>
                      </div>
                    </Link>
                  </td>
                  {showPrice && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-mono tabular-nums">
                      <div className="font-semibold text-gray-900">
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
                  {showMcap && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-mono tabular-nums text-gray-700">
                      {fmtCrore(r.marketCapCr)}
                    </td>
                  )}
                  {showPe && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-mono tabular-nums text-gray-700">
                      {r.peRatio !== null ? r.peRatio.toFixed(1) : "—"}
                    </td>
                  )}
                  {showDivYield && (
                    <td className="whitespace-nowrap px-3 py-3 text-right font-mono tabular-nums">
                      {r.dividendYield !== null ? (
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
                        "—"
                      )}
                    </td>
                  )}
                  {show52w && (
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-[12px] tabular-nums text-gray-600">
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
