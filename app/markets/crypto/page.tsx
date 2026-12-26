import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { CryptoMarketClient } from "@/components/CryptoMarketClient";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedCryptoMarketData,
  getCachedPublishedArticleCards,
  getCachedSettings,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Cryptocurrency Prices Today — Bitcoin, Ethereum & Market Cap",
  description:
    "Live cryptocurrency prices, top gainers & losers, 1H/24H/7D percentage changes, market cap, and crypto news.",
  alternates: { canonical: "/markets/crypto" },
};

async function CryptoContent() {
  await connection();
  const [settings, coins, cryptoNews] = await Promise.all([
    getCachedSettings(),
    getCachedCryptoMarketData(),
    getCachedPublishedArticleCards("Crypto", "", 4),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <h1 className="font-serif italic text-[32px] font-bold leading-none text-[#171725] sm:text-[36px]">
            Crypto
          </h1>
          <span className="text-[11.5px] text-gray-500">
            Live prices in USD · Updated every 2 min
          </span>
        </div>

        <CryptoMarketClient coins={coins} />

        {cryptoNews.length > 0 && (
          <section className="mt-10 border-t-2 border-[#be1f24] pt-5">
            <h2 className="mb-4 font-serif italic text-[22px] font-bold text-[#171725]">
              Latest Crypto News
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {cryptoNews.map((art) => (
                <ArticleCard key={art.id} article={art} variant="grid" />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function CryptoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader hideNavRow />
          <MarketSubNav />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-40 rounded bg-gray-200" />
            <div className="mt-6 h-[420px] rounded-[6px] bg-gray-100" />
          </main>
          <SiteFooter />
        </div>
      }
    >
      <CryptoContent />
    </Suspense>
  );
}
