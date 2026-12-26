import Link from "next/link";
import { ChevronsRight, Eye } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import type { NseLiveSnapshot } from "@/lib/nse-live";
import type { CompactHomeCard } from "@/lib/public-cache";
import { getArticlePath } from "@/lib/routes";
import { INSTRUMENTS, symbolToSlug } from "@/lib/tradingview";
import { formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

const SKIP_INDEX_SYMBOLS = new Set([
  "NIFTY",
  "SENSEX",
  "BANKNIFTY",
  "FINNIFTY",
  "NIFTYIT",
  "NIFTYMID50",
  "NIFTYNEXT50",
  "NIFTYAUTO",
  "NIFTYPHARMA",
  "NIFTYFMCG",
  "NIFTYMETAL",
  "INDIAVIX",
  "SPX",
  "IXIC",
  "DJI",
  "DXY",
  "BTC",
  "ETH",
  "SOL",
  "XRP",
  "WTI",
  "BRENT",
  "XAU-USD",
  "XAG-USD",
  "XAUUSD",
  "XAGUSD",
  "GOLD",
  "SILVER",
  "CRUDE",
  "USDINR",
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "EURINR",
  "GBPINR",
]);

const FALLBACK_CHIPS = [
  { label: "HDFC Bank", symbol: "HDFCBANK" },
  { label: "ICICI Bank", symbol: "ICICIBANK" },
  { label: "Reliance", symbol: "RELIANCE" },
  { label: "TCS", symbol: "TCS" },
  { label: "Infosys", symbol: "INFY" },
  { label: "SBI", symbol: "SBIN" },
  { label: "Tata Steel", symbol: "TATASTEEL" },
  { label: "ITC", symbol: "ITC" },
];

const INSTRUMENT_LABELS = new Map(
  INSTRUMENTS.map((i) => [i.symbol.toUpperCase(), i.name])
);

function buildTrendingChips(
  latestNews: CompactHomeCard[],
  nse?: NseLiveSnapshot
): Array<{ label: string; symbol: string }> {
  const counts = new Map<string, number>();
  for (const art of latestNews) {
    for (const raw of art.tickers ?? []) {
      const sym = raw.toUpperCase().trim();
      if (
        !sym ||
        sym.includes("/") ||
        sym.includes("-") ||
        SKIP_INDEX_SYMBOLS.has(sym)
      ) {
        continue;
      }
      counts.set(sym, (counts.get(sym) ?? 0) + 1);
    }
  }

  const out: Array<{ label: string; symbol: string }> = [];
  const seen = new Set<string>();
  const addChip = (symbol: string, rawLabel?: string) => {
    const sym = symbol.toUpperCase().trim();
    if (
      !sym ||
      sym.includes("/") ||
      sym.includes("-") ||
      SKIP_INDEX_SYMBOLS.has(sym) ||
      seen.has(sym)
    ) {
      return;
    }
    seen.add(sym);
    out.push({
      symbol: sym,
      label: rawLabel || INSTRUMENT_LABELS.get(sym) || sym,
    });
  };

  // 1. Tickers mentioned most frequently in recent published news
  const newsTop = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  for (const [sym] of newsTop) addChip(sym);

  // 2. Backfill from live NSE most active / gainers
  if (nse) {
    for (const m of nse.mostActive.slice(0, 6)) {
      if (out.length >= 10) break;
      addChip(m.symbol, m.name);
    }
    for (const g of nse.gainers.slice(0, 4)) {
      if (out.length >= 10) break;
      addChip(g.symbol, g.name);
    }
  }

  // 3. Last-resort fallback if both feeds are momentarily empty
  for (const fb of FALLBACK_CHIPS) {
    if (out.length >= 8) break;
    addChip(fb.symbol, fb.label);
  }

  return out.slice(0, 10);
}

export function MarketRightSidebar({
  latestNews,
  nse,
  showAdSlots = true,
  adsenseClientId,
}: {
  latestNews: CompactHomeCard[];
  nse?: NseLiveSnapshot;
  showAdSlots?: boolean;
  adsenseClientId?: string;
}) {
  const lead = latestNews[0] ?? null;
  const rows = latestNews.slice(1, 5);
  const trendingChips = buildTrendingChips(latestNews, nse);

  return (
    <aside className="min-w-0 space-y-6 lg:col-span-4">
      <AdSlot
        enabled={showAdSlots}
        label="Advertisement"
        clientId={adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
      />

      {/* Dynamic Trending in Markets Chips (news tickers + live NSE active/gainers) */}
      <div className="rounded-[6px] border border-gray-200 bg-white p-4">
        <div className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[#be1f24]">
          Trending in Markets
        </div>
        <div className="flex flex-wrap gap-2">
          {trendingChips.map((chip) => (
            <Link
              key={chip.symbol}
              href={`/markets/${symbolToSlug(chip.symbol)}`}
              className="rounded-[4px] border border-gray-200 bg-white px-2.5 py-1 text-[12px] font-medium text-[#171725] transition hover:border-[#be1f24] hover:bg-[#fef2f2] hover:text-[#be1f24]"
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Latest News Rail */}
      {lead && (
        <div className="rounded-[6px] border border-gray-200 bg-white p-4">
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#be1f24] hover:underline"
          >
            Latest News
            <ChevronsRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href={getArticlePath(lead.category, lead.slug)}
            className="group block border-b border-gray-200 pb-4"
          >
            <div className="aspect-[16/9] overflow-hidden rounded-[5px] bg-[#f1f5f9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={optimizeImageUrl(lead.imageUrl, 640)}
                alt={lead.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-2.5 text-[15px] font-bold leading-[1.35] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-2">
              {lead.title}
            </h3>
            <div className="mt-1.5 flex items-center gap-2 text-[11px] text-gray-400">
              <span>{formatRelativeTime(lead.publishedAt ?? lead.createdAt)}</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Eye className="h-3 w-3" />
                {(lead.viewCount ?? 0).toLocaleString("en-IN")}
              </span>
            </div>
          </Link>

          {rows.length > 0 && (
            <div className="divide-y divide-gray-100">
              {rows.map((item) => (
                <Link
                  key={item.id}
                  href={getArticlePath(item.category, item.slug)}
                  className="group flex items-start justify-between gap-3 py-3 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[13px] font-semibold leading-[1.35] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                      {item.title}
                    </h4>
                    <div className="mt-1 text-[10.5px] text-gray-400">
                      {formatRelativeTime(item.publishedAt ?? item.createdAt)}
                    </div>
                  </div>
                  <div className="h-[58px] w-[88px] shrink-0 overflow-hidden rounded-[4px] bg-[#f1f5f9]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(item.imageUrl, 280)}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
