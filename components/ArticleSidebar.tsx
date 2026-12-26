import Link from "next/link";
import { connection } from "next/server";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard } from "@/components/ArticleCard";
import { HeroMarketSidebar } from "@/components/HomeInteractiveBands";
import {
  getPublishedArticleCards,
  getPublishedCategoryCounts,
  getSettings,
} from "@/lib/db";
import { getMarketQuotes } from "@/lib/markets";
import { getNseLiveSnapshot, type NseLiveSnapshot } from "@/lib/nse-live";
import { NEWS_CATEGORIES } from "@/lib/types";

const EMPTY_NSE: NseLiveSnapshot = {
  gainers: [],
  losers: [],
  mostActive: [],
  high52: [],
  low52: [],
  ipos: [],
  events: [],
  source: "Cached",
  updatedAt: new Date(0).toISOString(),
};

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise<T>((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms);
    promise
      .then((v) => {
        clearTimeout(timer);
        resolve(v);
      })
      .catch(() => {
        clearTimeout(timer);
        resolve(fallback);
      });
  });
}

export async function ArticleSidebar() {
  await connection();

  const [marketData, nseLive, categoryCountEntries, recentCards, settings] =
    await Promise.all([
      withTimeout(getMarketQuotes(), 2500, {
        quotes: [],
        hasLiveCrypto: false,
        hasLiveStocks: false,
        updatedAt: new Date(0).toISOString(),
      }),
      withTimeout(getNseLiveSnapshot(), 2500, EMPTY_NSE),
      getPublishedCategoryCounts().catch(() => [] as Array<[string, number]>),
      getPublishedArticleCards({ limit: 24 }).catch(() => []),
      getSettings(),
    ]);

  const categoryCounts = new Map<string, number>(categoryCountEntries);
  const readNext = recentCards.slice(0, 10);
  const relatedList = recentCards.slice(10, 20).length > 0
    ? recentCards.slice(10, 20)
    : recentCards.slice(0, 10);

  return (
    <aside className="space-y-6 lg:col-span-4">
      {/* Live Tabbed Market Watch (replaces plain Key Benchmarks) */}
      <HeroMarketSidebar quotes={marketData.quotes} nse={nseLive} />

      <Link
        href="/markets"
        className="block overflow-hidden rounded-[6px] bg-gradient-to-br from-[#be1f24] to-[#7d1417] p-4 text-white transition hover:opacity-95"
      >
        <div className="text-[18px] font-bold leading-tight">
          Market in Minutes
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-red-100">
          Track live NIFTY, Sensex, commodities, FX, and global indices.
        </p>
        <span className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-[11.5px] font-bold text-[#171725]">
          Know More
        </span>
      </Link>

      {/* Categories */}
      <div className="border border-gray-200 bg-white p-5">
        <h3 className="border-b-2 border-[#1e3a8a] pb-2 text-[12px] font-bold uppercase tracking-wider text-gray-900">
          Categories
        </h3>
        <ul className="mt-2 divide-y divide-gray-100 text-[13.5px]">
          {NEWS_CATEGORIES.map((cat) => (
            <li key={cat}>
              <Link
                href={`/?category=${encodeURIComponent(cat)}`}
                className="flex items-center justify-between py-2 text-gray-700 transition hover:text-[#b91c1c]"
              >
                <span className="font-medium">{cat}</span>
                <span className="font-mono text-[11.5px] text-gray-400">
                  {categoryCounts.get(cat) ?? 0}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Read Next (10 items) */}
      {readNext.length > 0 && (
        <div className="border border-gray-200 bg-white p-5">
          <h3 className="border-b-2 border-[#b91c1c] pb-2 text-[12px] font-bold uppercase tracking-wider text-gray-900">
            Read Next
          </h3>
          <div className="mt-1">
            {readNext.map((item) => (
              <ArticleCard key={item.id} article={item} variant="compact" />
            ))}
          </div>
        </div>
      )}

      {/* Related Articles (10 items) */}
      {relatedList.length > 0 && (
        <div className="border border-gray-200 bg-[#f8fafc] p-5">
          <h3 className="border-b-2 border-[#1e3a8a] pb-2 text-[12px] font-bold uppercase tracking-wider text-gray-900">
            Related Articles
          </h3>
          <div className="mt-1">
            {relatedList.map((item) => (
              <ArticleCard key={item.id} article={item} variant="compact" />
            ))}
          </div>
        </div>
      )}

      <AdSlot
        enabled={settings.showAdSlots}
        label="Advertisement"
        clientId={
          settings.adsenseClientId ||
          process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
        }
      />
    </aside>
  );
}

export function ArticleSidebarSkeleton() {
  return (
    <aside className="space-y-6 animate-pulse lg:col-span-4">
      <div className="h-[460px] rounded-[6px] border border-gray-200 bg-gray-100" />
      <div className="h-[126px] rounded-[6px] bg-red-100/60" />
      <div className="h-[290px] border border-gray-200 bg-gray-50" />
    </aside>
  );
}
