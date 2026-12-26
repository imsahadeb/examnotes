import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TickerBar } from "@/components/TickerBar";
import { NseLiveBoard } from "@/components/NseLiveBoard";
import { getMarketQuotes } from "@/lib/markets";
import { getNseLiveSnapshot } from "@/lib/nse-live";
import { INSTRUMENTS } from "@/lib/tradingview";
import { cn, formatPrice } from "@/lib/utils";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Live Markets & Charts",
  description:
    "Interactive TradingView charts, live crypto prices, global indices, equities, commodities, and foreign exchange benchmarks.",
  alternates: {
    canonical: "/markets",
  },
};

const GROUPS: Array<(typeof INSTRUMENTS)[number]["assetClass"]> = [
  "Indices",
  "Stocks",
  "Commodities",
  "Currencies",
  "Crypto",
];

function InstrumentGrid({
  list,
  quotes,
}: {
  list: typeof INSTRUMENTS;
  quotes: Awaited<ReturnType<typeof getMarketQuotes>>["quotes"];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {list.map((inst) => {
        const q = quotes.find((m) => m.symbol === inst.symbol);
        const pos = (q?.changePercent ?? 0) >= 0;
        return (
          <Link
            key={inst.slug}
            href={`/markets/${inst.slug}`}
            className="group border border-gray-200 bg-white p-4 transition hover:border-[#b91c1c]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[12px] font-bold text-[#1e3a8a]">
                  {inst.symbol}
                </div>
                <div className="mt-0.5 text-[15px] font-bold text-gray-900 group-hover:text-[#b91c1c]">
                  {inst.name}
                </div>
              </div>
              {q && (
                <div className="text-right font-mono tabular-nums">
                  <div className="text-[14px] font-semibold text-gray-900">
                    {formatPrice(q.price, q.assetClass, q.currency)}
                  </div>
                  <div
                    className={cn(
                      "text-[11px] font-semibold",
                      pos ? "text-[#047857]" : "text-[#dc2626]"
                    )}
                  >
                    {pos ? "+" : ""}
                    {q.changePercent.toFixed(2)}%
                  </div>
                </div>
              )}
            </div>
            <div className="mt-3 text-[12px] font-semibold text-[#b91c1c] group-hover:underline">
              Open Live Chart →
            </div>
          </Link>
        );
      })}
    </div>
  );
}

async function MarketsIndexContent() {
  await connection();
  const [marketData, nseLive] = await Promise.all([
    getMarketQuotes(),
    getNseLiveSnapshot(),
  ]);
  const indiaIndices = INSTRUMENTS.filter(
    (i) => i.assetClass === "Indices" && i.region === "India"
  );
  const globalIndices = INSTRUMENTS.filter(
    (i) => i.assetClass === "Indices" && i.region !== "India"
  );
  return (
    <>
      <TickerBar quotes={marketData.quotes} />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b-2 border-[#b91c1c] pb-4">
          <h1 className="font-serif text-[34px] font-medium tracking-tight text-gray-900">
            India &amp; Global Markets &amp; Live Charts
          </h1>
          <p className="mt-1 text-[14px] text-gray-600">
            Track Indian NSE stocks, India &amp; Global indices, commodities, currencies, and crypto with live interactive charts.
          </p>
        </div>

        <div className="mt-8 space-y-10">
          <NseLiveBoard nse={nseLive} />
          {GROUPS.map((group) => {
            if (group === "Indices") {
              return (
                <section key={group} className="space-y-6">
                  <div>
                    <h2 className="mb-3 border-b border-gray-200 pb-2 text-[13px] font-bold uppercase tracking-wider text-[#b91c1c]">
                      India Indices
                    </h2>
                    <InstrumentGrid list={indiaIndices} quotes={marketData.quotes} />
                  </div>
                  <div>
                    <h2 className="mb-3 border-b border-gray-200 pb-2 text-[13px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                      Global Indices
                    </h2>
                    <InstrumentGrid list={globalIndices} quotes={marketData.quotes} />
                  </div>
                </section>
              );
            }
            const list = INSTRUMENTS.filter((i) => i.assetClass === group);
            const heading = group === "Stocks" ? "Indian Stocks (NSE)" : group;
            return (
              <section key={group}>
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-[13px] font-bold uppercase tracking-wider text-[#b91c1c]">
                  {heading}
                </h2>
                <InstrumentGrid list={list} quotes={marketData.quotes} />
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}

export default function MarketsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader activeCategory="Markets" />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-10 w-72 rounded bg-gray-200" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-24 rounded border border-gray-200 bg-gray-50" />
              ))}
            </div>
          </main>
        }
      >
        <MarketsIndexContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
