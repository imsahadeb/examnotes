import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ChevronsRight } from "lucide-react";
import {
  IndicesOverviewTable,
  MostActiveAndPerformanceCards,
} from "@/components/MarketOverviewInteractive";
import { MarketRightSidebar } from "@/components/MarketRightSidebar";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedCryptoMarketData,
  getCachedForexMarketData,
  getCachedMarketQuotes,
  getCachedNseLiveSnapshot,
  getCachedPublishedArticleCards,
  getCachedSettings,
  toCompactHomeCard,
} from "@/lib/public-cache";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Market Overview — Indices, Stocks, Crypto, IPO & Forex",
  description:
    "Live Indian & global market overview: NSE/BSE indices, most active stocks, top gainers & losers, IPO watch, crypto prices, and forex rates.",
  alternates: { canonical: "/markets" },
};

async function MarketsOverviewContent() {
  await connection();
  const [settings, marketData, nseLive, latestArticles, cryptoRows, forexData] =
    await Promise.all([
      getCachedSettings(),
      getCachedMarketQuotes(),
      getCachedNseLiveSnapshot(),
      getCachedPublishedArticleCards("All", "", 8),
      getCachedCryptoMarketData(),
      getCachedForexMarketData(),
    ]);

  const latestCompact = latestArticles.map(toCompactHomeCard);
  const topIpos = nseLive.ipos.slice(0, 3);
  const btc = cryptoRows.find((c) => c.symbol === "BTC");
  const eth = cryptoRows.find((c) => c.symbol === "ETH");
  const usdInr = forexData.pairs.find((p) => p.pair === "USD/INR");

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h1 className="font-serif italic text-[32px] font-bold leading-none tracking-tight text-[#171725] sm:text-[36px]">
            Market Overview
          </h1>
          <span className="text-[11.5px] text-gray-500">
            Live NSE/BSE, Global Indices, Crypto, IPO &amp; Forex
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT 8 COLS */}
          <div className="min-w-0 space-y-7 lg:col-span-8">
            <IndicesOverviewTable quotes={marketData.quotes} />

            <MostActiveAndPerformanceCards
              nse={nseLive}
              quotes={marketData.quotes}
            />

            {/* Quick Snapshot Strip: IPO + Forex & Crypto */}
            <div className="grid gap-5 md:grid-cols-12">
              <div className="rounded-[6px] border border-gray-200 bg-white p-4 md:col-span-7">
                <div className="mb-3 flex items-center justify-between">
                  <Link
                    href="/markets/ipo"
                    className="inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#be1f24] hover:underline"
                  >
                    IPO Snapshot
                    <ChevronsRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/markets/ipo"
                    className="text-[11px] font-semibold text-[#1e3a8a] hover:underline"
                  >
                    View all →
                  </Link>
                </div>
                {topIpos.length === 0 ? (
                  <p className="py-4 text-[12.5px] text-gray-400">
                    Open the IPO Hub to track upcoming and recently listed issues.
                  </p>
                ) : (
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {topIpos.map((ipo, idx) => (
                      <Link
                        key={`${ipo.companyName}-${idx}`}
                        href="/markets/ipo"
                        className="rounded-[5px] border border-amber-200/80 bg-amber-50/40 p-2.5 transition hover:border-[#be1f24]"
                      >
                        <div className="truncate text-[12px] font-bold text-[#171725]">
                          {ipo.companyName}
                        </div>
                        <div className="mt-1 text-[10.5px] font-medium text-amber-800">
                          {ipo.status || "Upcoming"}
                        </div>
                        <div className="mt-0.5 font-mono text-[10.5px] text-gray-500">
                          {ipo.issueStartDate}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-[6px] border border-gray-200 bg-white p-4 md:col-span-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#be1f24]">
                    Forex &amp; Crypto
                    <ChevronsRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/markets/forex"
                    className="rounded-[4px] border border-gray-200 bg-[#f8fafc] px-2.5 py-1.5 text-[12px] font-semibold text-[#171725] transition hover:border-[#be1f24]"
                  >
                    <span className="text-gray-500">USD/INR</span>{" "}
                    <span className="font-mono tabular-nums">
                      {usdInr ? usdInr.rate.toFixed(2) : "—"}
                    </span>
                  </Link>
                  <Link
                    href="/markets/crypto"
                    className="rounded-[4px] border border-gray-200 bg-[#f8fafc] px-2.5 py-1.5 text-[12px] font-semibold text-[#171725] transition hover:border-[#be1f24]"
                  >
                    <span className="text-gray-500">BTC</span>{" "}
                    <span className="font-mono tabular-nums">
                      {btc ? formatPrice(btc.price, "Crypto", "USD") : "—"}
                    </span>
                  </Link>
                  <Link
                    href="/markets/crypto"
                    className="rounded-[4px] border border-gray-200 bg-[#f8fafc] px-2.5 py-1.5 text-[12px] font-semibold text-[#171725] transition hover:border-[#be1f24]"
                  >
                    <span className="text-gray-500">ETH</span>{" "}
                    <span className="font-mono tabular-nums">
                      {eth ? formatPrice(eth.price, "Crypto", "USD") : "—"}
                    </span>
                  </Link>
                </div>
                <div className="mt-3 flex gap-3 text-[11.5px] font-semibold text-[#1e3a8a]">
                  <Link href="/markets/forex" className="hover:underline">
                    Currency Converter ›
                  </Link>
                  <Link href="/markets/crypto" className="hover:underline">
                    Full Crypto Table ›
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLS */}
          <MarketRightSidebar
            latestNews={latestCompact}
            nse={nseLive}
            showAdSlots={settings.showAdSlots}
            adsenseClientId={settings.adsenseClientId}
          />
        </div>
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

function MarketsOverviewSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader hideNavRow />
      <MarketSubNav />
      <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 h-10 w-64 rounded bg-gray-200" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="h-[260px] rounded-[6px] bg-gray-100" />
            <div className="grid gap-5 md:grid-cols-2">
              <div className="h-[280px] rounded-[6px] bg-gray-100" />
              <div className="h-[280px] rounded-[6px] bg-gray-100" />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-4">
            <div className="h-[140px] rounded-[6px] bg-gray-100" />
            <div className="h-[340px] rounded-[6px] bg-gray-100" />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function MarketsPage() {
  return (
    <Suspense fallback={<MarketsOverviewSkeleton />}>
      <MarketsOverviewContent />
    </Suspense>
  );
}
