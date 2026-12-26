import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { ForexConverterClient } from "@/components/ForexConverterClient";
import { MarketRightSidebar } from "@/components/MarketRightSidebar";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedForexMarketData,
  getCachedPublishedArticleCards,
  getCachedSettings,
  toCompactHomeCard,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Forex & Currency Exchange Rates — USD/INR, EUR/INR & Converter",
  description:
    "Live foreign exchange rates including USD/INR, EUR/INR, GBP/INR, AED/INR, interactive currency converter, and FX news.",
  alternates: { canonical: "/markets/forex" },
};

async function ForexContent() {
  await connection();
  const [settings, forex, fxNews, latestNews] = await Promise.all([
    getCachedSettings(),
    getCachedForexMarketData(),
    getCachedPublishedArticleCards("Currencies", "", 4),
    getCachedPublishedArticleCards("All", "", 8),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <h1 className="font-serif italic text-[32px] font-bold leading-none text-[#171725] sm:text-[36px]">
            Forex &amp; Currencies
          </h1>
          <span className="text-[11.5px] text-gray-500">
            Reference FX rates &amp; live converter
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-7 lg:col-span-8">
            <ForexConverterClient inrRates={forex.inrRates} />

            <div className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-gray-200 bg-[#f8fafc] text-[11.5px] font-semibold text-gray-600">
                  <tr>
                    <th className="px-4 py-2.5">Pair</th>
                    <th className="px-3 py-2.5">Currency Pair Name</th>
                    <th className="px-4 py-2.5 text-right">Exchange Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {forex.pairs.map((p) => (
                    <tr key={p.pair} className="hover:bg-[#f8fafc]">
                      <td className="px-4 py-3 font-mono font-bold text-[#1e3a8a]">
                        {p.pair}
                      </td>
                      <td className="px-3 py-3 text-[#171725]">{p.name}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-[#171725]">
                        {p.rate.toFixed(p.quote === "JPY" ? 2 : 4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {fxNews.length > 0 && (
              <section>
                <h2 className="mb-4 border-b border-gray-200 pb-2 font-serif italic text-[22px] font-bold text-[#171725]">
                  Latest Forex News
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {fxNews.map((art) => (
                    <ArticleCard key={art.id} article={art} variant="grid" />
                  ))}
                </div>
              </section>
            )}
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

export default function ForexPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader hideNavRow />
          <MarketSubNav />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-56 rounded bg-gray-200" />
            <div className="mt-6 h-[320px] rounded-[6px] bg-gray-100" />
          </main>
          <SiteFooter />
        </div>
      }
    >
      <ForexContent />
    </Suspense>
  );
}
