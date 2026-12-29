import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MutualFundsClient } from "@/components/MutualFundsClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedPublishedArticleCards,
  getCachedSettings,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Mutual Funds — Live AMFI NAV Lookup, Categories & SIP Calculator",
  description:
    "Check live Indian mutual fund NAVs, explore Large Cap, Mid Cap, Small Cap, Flexi Cap & ELSS funds, and calculate SIP returns.",
  alternates: { canonical: "/mutual-funds" },
};

const MF_FAQS = [
  {
    question: "What is the difference between Direct and Regular mutual funds?",
    answer:
      "Direct plans are bought directly from the fund house with zero distributor commission, resulting in a lower expense ratio and higher long-term returns compared to Regular plans.",
  },
  {
    question: "What is a SIP (Systematic Investment Plan)?",
    answer:
      "A SIP lets you invest a fixed amount every month into a mutual fund scheme, averaging out your purchase cost over market highs and lows through rupee-cost averaging.",
  },
  {
    question: "Are ELSS mutual funds eligible for tax deduction?",
    answer:
      "Yes, ELSS (Equity Linked Savings Scheme) mutual funds qualify for up to ₹1.5 lakh annual deduction under Section 80C of the Old Tax Regime, with a 3-year lock-in period.",
  },
];

async function MutualFundsContent() {
  await connection();
  const [settings, news] = await Promise.all([
    getCachedSettings(),
    getCachedPublishedArticleCards("All", "mutual fund", 4),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Mutual Funds" }]}
          className="mb-3"
        />
        <div className="mb-6 border-b-2 border-[#be1f24] pb-3">
          <h1 className="font-serif italic text-[32px] font-bold leading-none text-[#171725] sm:text-[36px]">
            Mutual Funds
          </h1>
          <p className="mt-1.5 text-[13.5px] text-gray-600">
            Live Indian AMFI scheme NAV search, popular Direct Growth funds, and interactive SIP calculator.
          </p>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-gray-200 pb-3 text-[13px]">
          <span className="font-semibold text-[#171725]">Tools:</span>
          <Link href="/calculators/sip" className="text-[#be1f24] hover:underline">
            SIP Calculator
          </Link>
          <Link href="/calculators/step-up-sip" className="text-[#be1f24] hover:underline">
            Step up SIP
          </Link>
          <Link href="/calculators/lumpsum" className="text-[#be1f24] hover:underline">
            Lumpsum
          </Link>
          <Link href="/calculators/swp" className="text-[#be1f24] hover:underline">
            SWP Calculator
          </Link>
          <Link href="/calculators/nps" className="text-[#be1f24] hover:underline">
            NPS Calculator
          </Link>
          <Link href="/calculators" className="font-medium text-[#171725] hover:text-[#be1f24] hover:underline">
            All Calculators →
          </Link>
        </div>

        <MutualFundsClient />

        {news.length > 0 && (
          <section className="mt-10 border-t border-gray-200 pt-6">
            <h2 className="mb-4 font-serif italic text-[24px] font-bold text-[#171725]">
              Mutual Fund Coverage
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {news.map((art) => (
                <ArticleCard key={art.id} article={art} variant="grid" />
              ))}
            </div>
          </section>
        )}

        <FaqAccordion items={MF_FAQS} />
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function MutualFundsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-56 rounded bg-gray-200" />
            <div className="mt-6 h-[320px] rounded-[6px] bg-gray-100" />
          </main>
          <SiteFooter />
        </div>
      }
    >
      <MutualFundsContent />
    </Suspense>
  );
}
