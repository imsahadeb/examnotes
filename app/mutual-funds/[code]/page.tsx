import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MutualFundDetailClient } from "@/components/MutualFundDetailClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedMutualFundAnalysis,
  getCachedSettings,
} from "@/lib/public-cache";
import { getSiteUrl } from "@/lib/site-url";

interface MfDetailPageProps {
  params: Promise<{ code: string }>;
}

const MF_DETAIL_FAQS = [
  {
    question: "How are Sharpe and Sortino ratios calculated here?",
    answer:
      "Both ratios measure risk-adjusted returns over a 3-year daily NAV window using a 6.5% risk-free rate proxy (India 91-day T-bill). Sharpe penalizes all volatility, while Sortino penalizes only downside moves.",
  },
  {
    question: "What do Alpha and Beta against Nifty 50 mean?",
    answer:
      "Beta measures sensitivity to Nifty 50 market movements (Beta of 1.0 moves roughly with the index). Alpha shows annualized excess return delivered above or below what Beta predicts.",
  },
  {
    question: "Does past NAV performance guarantee future returns?",
    answer:
      "No. Mutual fund investments are subject to market risks. Always read the scheme information document and match investments to your risk profile and time horizon.",
  },
];

export async function generateMetadata({
  params,
}: MfDetailPageProps): Promise<Metadata> {
  const { code } = await params;
  const num = Number(code);
  if (!Number.isFinite(num) || num <= 0) return { title: "Mutual Fund Not Found" };
  const fund = await getCachedMutualFundAnalysis(num).catch(() => null);
  if (!fund) return { title: "Mutual Fund Not Found" };
  const siteUrl = getSiteUrl();
  return {
    title: `${fund.schemeName} — NAV, Returns, Sharpe & Risk Analysis`,
    description: `Live NAV ₹${fund.latestNav.toFixed(2)}, trailing returns, Standard Deviation, Sharpe, Sortino, Alpha, Beta, Riskometer, and SIP calculator for ${fund.schemeName}.`,
    alternates: { canonical: `${siteUrl}/mutual-funds/${fund.code}` },
  };
}

async function MutualFundDetailInner({ params }: MfDetailPageProps) {
  await connection();
  const { code } = await params;
  const num = Number(code);
  if (!Number.isFinite(num) || num <= 0) notFound();

  const [settings, fund] = await Promise.all([
    getCachedSettings(),
    getCachedMutualFundAnalysis(num),
  ]);
  if (!fund) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Mutual Funds", href: "/mutual-funds" },
            { label: fund.schemeName },
          ]}
          className="mb-3"
        />

        <h1 className="mb-4 font-serif text-[26px] font-bold leading-snug text-[#171725] sm:text-[32px]">
          {fund.schemeName}
        </h1>

        <MutualFundDetailClient fund={fund} />
        <FaqAccordion items={MF_DETAIL_FAQS} />
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function MutualFundDetailPage(props: MfDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-9 w-96 rounded bg-gray-200" />
            <div className="mt-5 grid gap-7 lg:grid-cols-12">
              <div className="h-[420px] rounded-[8px] bg-gray-100 lg:col-span-8" />
              <div className="h-[420px] rounded-[8px] bg-gray-100 lg:col-span-4" />
            </div>
          </main>
          <SiteFooter />
        </div>
      }
    >
      <MutualFundDetailInner {...props} />
    </Suspense>
  );
}
