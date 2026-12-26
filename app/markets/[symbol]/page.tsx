import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TickerBar } from "@/components/TickerBar";
import { ArticleCard } from "@/components/ArticleCard";
import { MarketLiveWorkspace, type PeerInstrumentItem } from "@/components/MarketLiveWorkspace";
import { getPublishedArticles } from "@/lib/db";
import { getChartPayload } from "@/lib/chart-data";
import { getMarketQuotes } from "@/lib/markets";
import { getNifty50Constituents } from "@/lib/nifty50-live";
import { getNseLiveSnapshot } from "@/lib/nse-live";
import { INSTRUMENTS, resolveInstrument } from "@/lib/tradingview";

interface MarketSymbolPageProps {
  params: Promise<{ symbol: string }>;
}

export async function generateMetadata({
  params,
}: MarketSymbolPageProps): Promise<Metadata> {
  const { symbol } = await params;
  const inst = resolveInstrument(symbol);
  const titleLabel =
    inst.name === inst.symbol
      ? `${inst.symbol} Live Price & Chart`
      : `${inst.name} (${inst.symbol}) Live Price & Chart`;
  return {
    title: titleLabel,
    description: `Live interactive chart, technical indicators, and latest market coverage for ${inst.name} (${inst.symbol}).`,
  };
}

async function MarketSymbolContent({ params }: MarketSymbolPageProps) {
  await connection();
  const { symbol } = await params;
  const inst = resolveInstrument(symbol);

  const [marketData, chartData, allArticles, nseLive, nifty50] = await Promise.all([
    getMarketQuotes(),
    getChartPayload(symbol, "6M"),
    getPublishedArticles(),
    getNseLiveSnapshot(),
    getNifty50Constituents(),
  ]);

  const relatedNews = allArticles
    .filter(
      (a) =>
        a.tickers.some((t) => t.toUpperCase() === inst.symbol.toUpperCase()) ||
        a.category.toLowerCase() === inst.assetClass.toLowerCase() ||
        a.title.toLowerCase().includes(inst.symbol.toLowerCase()) ||
        a.title.toLowerCase().includes(inst.name.split(" ")[0].toLowerCase())
    )
    .slice(0, 4);

  const fallbackNews =
    relatedNews.length > 0 ? relatedNews : allArticles.slice(0, 4);
  const peers: PeerInstrumentItem[] = INSTRUMENTS.filter(
    (i) => i.assetClass === inst.assetClass
  ).map((p) => {
    const q = marketData.quotes.find((m) => m.symbol === p.symbol);
    return {
      symbol: p.symbol,
      slug: p.slug,
      name: p.name,
      assetClass: p.assetClass,
      exchange: p.exchange,
      currency: p.currency,
      price: q?.price,
      changePercent: q?.changePercent,
    };
  });

  return (
    <>
      <TickerBar quotes={marketData.quotes} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-[12.5px] text-gray-500">
          <Link
            href="/#markets"
            className="inline-flex items-center gap-1 font-semibold text-[#b91c1c] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Markets
          </Link>
          <span>/</span>
          <span className="font-semibold text-gray-700">{inst.assetClass}</span>
          <span>/</span>
          <span className="font-mono font-bold text-gray-900">{inst.symbol}</span>
        </div>

        {/* Instant Native Live Chart + Technical Summary + In-Place Peer Switcher */}
        <MarketLiveWorkspace
          initialData={chartData}
          peers={peers}
          marketQuotes={marketData.quotes}
          nseLive={nseLive}
          nifty50={nifty50}
        />

        {/* Related Market News */}
        <section className="mt-10">
          <div className="mb-4 border-b-2 border-[#b91c1c] pb-2">
            <h2 className="font-serif text-[22px] font-medium text-gray-900">
              Related News &amp; Analysis
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fallbackNews.map((art) => (
              <ArticleCard key={art.id} article={art} variant="grid" />
            ))}
          </div>
        </section>

        <p className="mt-8 border-t border-gray-100 pt-4 text-[11.5px] text-gray-500">
          Market data sourced from live public feeds ({chartData.quote.source}).
          Charts rendered natively with TradingView Lightweight Charts. Technical
          ratings are calculated mathematically from historical candle patterns and do
          not constitute investment advice.
        </p>
      </main>
    </>
  );
}

export default function MarketSymbolPage(props: MarketSymbolPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader activeCategory="Markets" />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-28 rounded bg-gray-100" />
            <div className="mt-5 h-[460px] rounded bg-gray-100" />
          </main>
        }
      >
        <MarketSymbolContent {...props} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
