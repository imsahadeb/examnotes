import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { IpoHubClient } from "@/components/IpoHubClient";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedNseLiveSnapshot,
  getCachedPublishedArticleCards,
  getCachedSettings,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "IPO — Upcoming, Open, Closed & Newly Listed IPOs in India",
  description:
    "Track upcoming NSE/BSE IPOs, price bands, issue sizes, lot sizes, listing dates, Mainboard & SME IPO news.",
  alternates: { canonical: "/markets/ipo" },
};

const IPO_FAQS = [
  {
    question: "What is an Initial Public Offering (IPO)?",
    answer:
      "An IPO is the first time a private company offers shares to the public on exchanges like NSE and BSE to raise capital and allow investors to own a stake in the business.",
  },
  {
    question: "What is the difference between Mainboard and SME IPOs?",
    answer:
      "Mainboard IPOs are larger companies listed on the main NSE/BSE boards with smaller retail lot sizes (around ₹15,000), while SME IPOs are smaller businesses listed on NSE Emerge or BSE SME with higher minimum lot sizes.",
  },
  {
    question: "How is IPO share allotment decided?",
    answer:
      "When a retail category is oversubscribed, allotments are decided via a computerized lottery system regulated by SEBI, giving each valid applicant an equal chance for at least one lot.",
  },
];

async function IpoContent() {
  await connection();
  const [settings, nseLive, ipoNews] = await Promise.all([
    getCachedSettings(),
    getCachedNseLiveSnapshot(),
    getCachedPublishedArticleCards("All", "IPO", 8),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <h1 className="font-serif italic text-[32px] font-bold leading-none text-[#171725] sm:text-[36px]">
            IPO — Initial Public Offerings
          </h1>
          <span className="text-[11.5px] text-gray-500">
            Live NSE Upcoming Issues &amp; News
          </span>
        </div>

        <IpoHubClient ipos={nseLive.ipos} />

        {ipoNews.length > 0 && (
          <section className="mt-10 border-t-2 border-[#be1f24] pt-5">
            <h2 className="mb-4 font-serif italic text-[24px] font-bold text-[#171725]">
              IPO News
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ipoNews.slice(0, 8).map((art) => (
                <ArticleCard key={art.id} article={art} variant="grid" />
              ))}
            </div>
          </section>
        )}

        <FaqAccordion items={IPO_FAQS} />
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function IpoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader hideNavRow />
          <MarketSubNav />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-72 rounded bg-gray-200" />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-20 rounded-[6px] bg-gray-100" />
              ))}
            </div>
          </main>
          <SiteFooter />
        </div>
      }
    >
      <IpoContent />
    </Suspense>
  );
}
