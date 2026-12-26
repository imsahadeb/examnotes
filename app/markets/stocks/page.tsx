import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ChevronsRight, Eye } from "lucide-react";
import { MarketRightSidebar } from "@/components/MarketRightSidebar";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StocksListingClient } from "@/components/StocksListingTables";
import {
  getCachedBseLiveSnapshot,
  getCachedMarketQuotes,
  getCachedNseLiveSnapshot,
  getCachedPublishedArticleCards,
  getCachedSettings,
  toCompactHomeCard,
} from "@/lib/public-cache";
import { getArticlePath, getCategoryPath } from "@/lib/routes";
import { formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Stocks Listing — Top Gainers, Losers, 52W High/Low & Corporate Actions",
  description:
    "Track live NSE/BSE top gainers, losers, most active stocks, 52-week highs/lows, stock splits, bonus shares, dividends, and market news.",
  alternates: { canonical: "/markets/stocks" },
};

async function StocksListingContent() {
  await connection();
  const [settings, marketData, nseLive, bseLive, stockNews, latestNews] = await Promise.all([
    getCachedSettings(),
    getCachedMarketQuotes(),
    getCachedNseLiveSnapshot(),
    getCachedBseLiveSnapshot(),
    getCachedPublishedArticleCards("Stocks", "", 10),
    getCachedPublishedArticleCards("All", "", 8),
  ]);

  const heroStock = stockNews[0] ?? null;
  const sideStock3 = stockNews.slice(1, 4);
  const bottomStock4 = stockNews.slice(4, 8);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-9">
            <StocksListingClient nse={nseLive} bse={bseLive} quotes={marketData.quotes} />

            {/* Market News » (1+3 Split + 4-Card Thumbnail Row matching ET Now) */}
            {heroStock && (
              <section>
                <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-2">
                  <Link
                    href={getCategoryPath("Markets")}
                    className="inline-flex items-center gap-1 font-serif italic text-[24px] font-bold text-[#171725] hover:text-[#be1f24]"
                  >
                    Market News
                    <ChevronsRight className="h-4 w-4 text-[#be1f24]" />
                  </Link>
                  <Link
                    href={getCategoryPath("Stocks")}
                    className="text-[11.5px] font-semibold text-[#1e3a8a] hover:underline"
                  >
                    All Stocks News ›
                  </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-12">
                  <Link
                    href={getArticlePath(heroStock.category, heroStock.slug)}
                    className="group relative min-h-[240px] overflow-hidden rounded-[6px] bg-gray-900 md:col-span-7"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(heroStock.imageUrl, 840)}
                      alt={heroStock.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <h3 className="font-serif absolute bottom-0 left-0 right-0 p-4 text-[20px] font-semibold leading-snug text-white group-hover:text-red-100">
                      {heroStock.title}
                    </h3>
                  </Link>
                  <div className="divide-y divide-gray-200 md:col-span-5">
                    {sideStock3.map((item) => (
                      <Link
                        key={item.id}
                        href={getArticlePath(item.category, item.slug)}
                        className="group block py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between gap-2 text-[10.5px]">
                          <span className="font-bold uppercase text-[#be1f24]">
                            {item.category}
                          </span>
                          <span className="text-gray-400">
                            {formatRelativeTime(item.publishedAt ?? item.createdAt)}
                          </span>
                        </div>
                        <h4 className="mt-0.5 text-[13.5px] font-semibold leading-snug text-[#171725] transition group-hover:text-[#be1f24] line-clamp-2">
                          {item.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>

                {bottomStock4.length > 0 && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {bottomStock4.map((item) => (
                      <Link
                        key={item.id}
                        href={getArticlePath(item.category, item.slug)}
                        className="group block"
                      >
                        <div className="aspect-[16/10] overflow-hidden rounded-[5px] bg-[#f1f5f9]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={optimizeImageUrl(item.imageUrl, 480)}
                            alt={item.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2 text-[10.5px] text-gray-400">
                          <span className="font-semibold text-[#be1f24]">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                            <Eye className="h-3 w-3" />
                            {(item.viewCount ?? 0).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <h4 className="mt-0.5 text-[12.5px] font-semibold leading-[1.35] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                          {item.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>

          <div className="min-w-0">
            <MarketRightSidebar
              latestNews={latestNews.map(toCompactHomeCard)}
              nse={nseLive}
              showAdSlots={settings.showAdSlots}
              adsenseClientId={settings.adsenseClientId}
            />
          </div>
        </div>
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function StocksListingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader hideNavRow />
          <MarketSubNav />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-56 rounded bg-gray-200" />
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="h-[320px] rounded-[6px] bg-gray-100" />
              <div className="h-[320px] rounded-[6px] bg-gray-100" />
            </div>
          </main>
          <SiteFooter />
        </div>
      }
    >
      <StocksListingContent />
    </Suspense>
  );
}
