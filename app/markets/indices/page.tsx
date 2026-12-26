import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { FaqAccordion } from "@/components/FaqAccordion";
import { IndicesGridClient } from "@/components/IndicesGridClient";
import { MarketRightSidebar } from "@/components/MarketRightSidebar";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedMarketQuotes,
  getCachedPublishedArticleCards,
  getCachedSettings,
  toCompactHomeCard,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Stock Market Indices — Nifty 50, Sensex, Bank Nifty & Global Indices",
  description:
    "Track live Indian NSE/BSE stock market indices (Nifty 50, Sensex, Nifty Bank, Nifty IT, Midcap) and major global indices (S&P 500, Nasdaq, Dow Jones).",
  alternates: { canonical: "/markets/indices" },
};

const INDICES_FAQS = [
  {
    question: "What is a stock market index?",
    answer:
      "A stock market index measures the combined performance of a selected basket of stocks, helping investors track overall market or sector direction (such as banking, IT, or pharma).",
  },
  {
    question: "What is the difference between Sensex and Nifty 50?",
    answer:
      "Sensex tracks 30 major companies listed on the Bombay Stock Exchange (BSE), while Nifty 50 tracks 50 leading companies listed on the National Stock Exchange (NSE).",
  },
  {
    question: "What are sectoral indices?",
    answer:
      "Sectoral indices track stocks from one specific industry—such as Nifty Bank, Nifty IT, Nifty Auto, Nifty Pharma, and Nifty Metal—so you can see which sectors are outperforming.",
  },
  {
    question: "Can I invest directly in an index?",
    answer:
      "You cannot buy an index directly, but you can gain exposure through index mutual funds, Exchange-Traded Funds (ETFs), or index futures and options.",
  },
];

async function IndicesContent() {
  await connection();
  const [settings, marketData, latestNews] = await Promise.all([
    getCachedSettings(),
    getCachedMarketQuotes(),
    getCachedPublishedArticleCards("All", "", 8),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5">
          <h1 className="font-serif text-[32px] font-bold leading-none tracking-tight text-[#171725] sm:text-[36px]">
            Stock <span className="italic font-normal">Market Indices</span>
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <IndicesGridClient quotes={marketData.quotes} />
            <FaqAccordion items={INDICES_FAQS} />
          </div>
          <MarketRightSidebar
            latestNews={latestNews.map(toCompactHomeCard)}
            showAdSlots={settings.showAdSlots}
            adsenseClientId={settings.adsenseClientId}
          />
        </div>
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function IndicesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader hideNavRow />
          <MarketSubNav />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-64 rounded bg-gray-200" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-28 rounded-[6px] bg-gray-100" />
              ))}
            </div>
          </main>
          <SiteFooter />
        </div>
      }
    >
      <IndicesContent />
    </Suspense>
  );
}
