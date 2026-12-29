import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PersonalFinanceClient } from "@/components/PersonalFinanceClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedMarketQuotes,
  getCachedPublishedArticleCards,
  getCachedSettings,
} from "@/lib/public-cache";
import { symbolToSlug } from "@/lib/tradingview";
import { cn, formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Personal Finance — EMI Calculator, Tax, Gold Rates & Money Guides",
  description:
    "Plan smarter finances with our Home Loan EMI calculator, live gold & silver rates, currency benchmarks, and personal finance guides.",
  alternates: { canonical: "/personal-finance" },
};

const PF_FAQS = [
  {
    question: "How much emergency fund should I keep?",
    answer:
      "Most financial planners recommend keeping 6 months of essential living expenses in an easily accessible savings account, liquid mutual fund, or sweep-in FD.",
  },
  {
    question: "What is the 50/30/20 budgeting rule?",
    answer:
      "Allocate 50% of take-home income to essential needs (rent, groceries, EMIs), 30% to wants, and at least 20% to savings, investments, or debt repayment.",
  },
  {
    question: "Should I prepay my home loan or invest in equity SIPs?",
    answer:
      "If your loan rate is above ~9–10% or you want debt-free peace of mind, partial prepayments help significantly. Over 10+ year horizons, diversified equity SIPs have historically aimed for higher post-tax compounding.",
  },
];

async function PersonalFinanceContent() {
  await connection();
  const [settings, marketData, news] = await Promise.all([
    getCachedSettings(),
    getCachedMarketQuotes(),
    getCachedPublishedArticleCards("Economy", "", 8),
  ]);

  const pfSymbols = ["XAU/USD", "XAG/USD", "USD/INR", "BRENT"];
  const snapshot = pfSymbols
    .map((s) => marketData.quotes.find((q) => q.symbol === s))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Personal Finance" }]}
          className="mb-3"
        />
        <div className="mb-6 border-b-2 border-[#be1f24] pb-3">
          <h1 className="font-serif italic text-[32px] font-bold leading-none text-[#171725] sm:text-[36px]">
            Personal Finance
          </h1>
          <p className="mt-1.5 text-[13.5px] text-gray-600">
            Smart calculators, gold &amp; FX benchmarks, tax planning, and everyday money coverage.
          </p>
        </div>

        {/* Gold / Silver / USD-INR Quick Strip */}
        {snapshot.length > 0 && (
          <div className="mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {snapshot.map((q) => {
              const pos = q.changePercent >= 0;
              return (
                <Link
                  key={q.symbol}
                  href={`/markets/${symbolToSlug(q.symbol)}`}
                  className="rounded-[6px] border border-gray-200 bg-[#f8fafc] p-4 transition hover:border-[#be1f24] hover:bg-white"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
                    {q.name}
                  </div>
                  <div className="mt-1 flex items-baseline justify-between font-mono tabular-nums">
                    <span className="text-[18px] font-bold text-[#171725]">
                      {formatPrice(q.price, q.assetClass, q.currency)}
                    </span>
                    <span
                      className={cn(
                        "text-[12px] font-semibold",
                        pos ? "text-[#047857]" : "text-[#be1f24]"
                      )}
                    >
                      {pos ? "+" : ""}
                      {q.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <section className="mb-7 rounded-[6px] border border-gray-200 bg-white p-5">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[17px] font-semibold text-[#171725]">
              Retirement &amp; Financial Calculators
            </h2>
            <Link
              href="/calculators"
              className="text-[13px] font-medium text-[#be1f24] hover:underline"
            >
              View all calculators →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 text-[13px]">
            {[
              { href: "/calculators/nps", label: "NPS Calculator" },
              { href: "/calculators/epf", label: "EPF Calculator" },
              { href: "/calculators/eps", label: "EPS-95 Pension" },
              { href: "/calculators/ppf", label: "PPF Calculator" },
              { href: "/calculators/sip", label: "SIP Calculator" },
              { href: "/calculators/step-up-sip", label: "Step up SIP" },
              { href: "/calculators/lumpsum", label: "Lumpsum" },
              { href: "/calculators/swp", label: "SWP Calculator" },
              { href: "/calculators/fd", label: "FD Calculator" },
              { href: "/calculators/emi", label: "EMI Calculator" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[4px] border border-[#e6e6e6] bg-[#fafafa] px-3 py-1.5 font-medium text-[#333333] transition hover:border-[#be1f24] hover:text-[#be1f24]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        <PersonalFinanceClient />

        {news.length > 0 && (
          <section className="mt-10 border-t border-gray-200 pt-6">
            <h2 className="mb-4 font-serif italic text-[24px] font-bold text-[#171725]">
              Money &amp; Economy Guides
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {news.slice(0, 8).map((art) => (
                <ArticleCard key={art.id} article={art} variant="grid" />
              ))}
            </div>
          </section>
        )}

        <FaqAccordion items={PF_FAQS} />
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function PersonalFinancePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-64 rounded bg-gray-200" />
            <div className="mt-6 h-[280px] rounded-[6px] bg-gray-100" />
          </main>
          <SiteFooter />
        </div>
      }
    >
      <PersonalFinanceContent />
    </Suspense>
  );
}
