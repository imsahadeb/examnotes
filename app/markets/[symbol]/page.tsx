import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import {
  MarketLiveWorkspace,
  type PeerInstrumentItem,
} from "@/components/MarketLiveWorkspace";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StockSummaryPanel } from "@/components/StockSummaryCard";
import { getChartPayload } from "@/lib/chart-data";
import { getNifty50Constituents } from "@/lib/nifty50-live";
import {
  getCachedMarketQuotes,
  getCachedNseLiveSnapshot,
  getCachedPublishedArticleCards,
  getCachedSettings,
  getCachedStockFundamentals,
} from "@/lib/public-cache";
import { getSiteUrl } from "@/lib/site-url";
import { INSTRUMENTS, resolveInstrument } from "@/lib/tradingview";

interface MarketSymbolPageProps {
  params: Promise<{ symbol: string }>;
}

export async function generateMetadata({
  params,
}: MarketSymbolPageProps): Promise<Metadata> {
  const { symbol } = await params;
  const inst = resolveInstrument(symbol);
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/markets/${inst.slug}`;
  const isIndianEquity =
    inst.assetClass === "Stocks" && !inst.symbol.includes("/");
  const exchange: "NSE" | "BSE" = inst.exchange?.toUpperCase().includes("BSE")
    ? "BSE"
    : "NSE";

  let displayName = inst.name;
  if (isIndianEquity && displayName === inst.symbol) {
    const fundamentals = await getCachedStockFundamentals(
      inst.symbol,
      exchange
    ).catch(() => null);
    if (fundamentals?.name) {
      displayName = fundamentals.name;
    }
  }

  const label =
    displayName === inst.symbol
      ? inst.symbol
      : `${displayName} (${inst.symbol})`;

  let titleLabel: string;
  let description: string;

  switch (inst.assetClass) {
    case "Indices":
      titleLabel = `${label} Live Level, Chart & Performance`;
      description = `Track ${label} live index level, historical chart, intraday range, daily change, and latest market news on InvestingRadar.`;
      break;
    case "Currencies":
      titleLabel = `${label} Live Rate, Chart & News`;
      description = `Check live ${label} exchange rate, interactive chart, historical trend, and latest forex & central bank news on InvestingRadar.`;
      break;
    case "Commodities":
      titleLabel = `${label} Live Price, Chart & Market News`;
      description = `Track live ${label} benchmark price, interactive chart, daily highs & lows, and global commodity market news on InvestingRadar.`;
      break;
    case "Crypto":
      titleLabel = `${label} Live Price, Chart & News`;
      description = `Follow live ${label} price, 24-hour change, interactive chart, and latest cryptocurrency market news on InvestingRadar.`;
      break;
    default: {
      const exLabel = isIndianEquity ? exchange : (inst.exchange || "stock");
      titleLabel = `${label} Share Price, Chart & Financials`;
      description = `Live ${label} share price on ${exLabel}, interactive chart, valuation ratios, quarterly results, and latest market news on InvestingRadar.`;
      break;
    }
  }

  return {
    title: titleLabel,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${titleLabel} | InvestingRadar`,
      description,
      siteName: "InvestingRadar",
    },
    twitter: {
      card: "summary_large_image",
      title: `${titleLabel} | InvestingRadar`,
      description,
    },
  };
}

async function FundamentalsSection({
  symbol,
  exchange,
  currentPrice,
}: {
  symbol: string;
  exchange: "NSE" | "BSE";
  currentPrice: number;
}) {
  const fundamentals = await getCachedStockFundamentals(symbol, exchange);
  if (!fundamentals) return null;
  return <StockSummaryPanel fundamentals={fundamentals} currentPrice={currentPrice} />;
}

async function MarketSymbolContent({ params }: MarketSymbolPageProps) {
  await connection();
  const { symbol } = await params;
  const inst = resolveInstrument(symbol);
  const isIndianEquity =
    inst.assetClass === "Stocks" && !inst.symbol.includes("/");
  const exchange: "NSE" | "BSE" = inst.exchange?.toUpperCase().includes("BSE")
    ? "BSE"
    : "NSE";

  const [settings, marketData, chartData, allArticles, nseLive, nifty50] =
    await Promise.all([
      getCachedSettings(),
      getCachedMarketQuotes(),
      getChartPayload(symbol, "6M"),
      getCachedPublishedArticleCards("All", "", 40),
      getCachedNseLiveSnapshot(),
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

  const sectionHref =
    inst.assetClass === "Stocks"
      ? "/markets/stocks"
      : inst.assetClass === "Indices"
      ? "/markets/indices"
      : inst.assetClass === "Crypto"
      ? "/markets/crypto"
      : inst.assetClass === "Currencies"
      ? "/markets/forex"
      : "/markets";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader siteName={settings.siteName} hideNavRow />
      <MarketSubNav />

      {/* Stock Section Tabs (ET Now style anchor strip) */}
      <div className="border-b border-gray-200 bg-white">
        <div className="no-scrollbar mx-auto flex h-[38px] max-w-[1440px] items-center gap-6 overflow-x-auto px-4 text-[12.5px] font-medium text-gray-600 whitespace-nowrap sm:px-6 lg:px-8">
          <a
            href="#overview"
            className="flex h-full shrink-0 items-center border-b-2 border-[#be1f24] font-semibold text-[#be1f24]"
          >
            Overview
          </a>
          {isIndianEquity && (
            <>
              <a
                href="#financials"
                className="flex h-full shrink-0 items-center border-b-2 border-transparent hover:text-[#be1f24]"
              >
                Financials
              </a>
              <a
                href="#quarterly"
                className="flex h-full shrink-0 items-center border-b-2 border-transparent hover:text-[#be1f24]"
              >
                Quarterly Results
              </a>
            </>
          )}
          <a
            href="#news"
            className="flex h-full shrink-0 items-center border-b-2 border-transparent hover:text-[#be1f24]"
          >
            News
          </a>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Market Overview", href: "/markets" },
            { label: inst.assetClass, href: sectionHref },
            { label: inst.name },
          ]}
          className="mb-4"
        />

        <div id="overview" className="scroll-mt-24 space-y-6">
          <MarketLiveWorkspace
            initialData={chartData}
            peers={peers}
            marketQuotes={marketData.quotes}
            nseLive={nseLive}
            nifty50={nifty50}
          />

          {isIndianEquity && (
            <Suspense
              fallback={
                <div className="h-[260px] animate-pulse rounded-[8px] border border-gray-200 bg-gray-50" />
              }
            >
              <FundamentalsSection
                symbol={inst.symbol}
                exchange={exchange}
                currentPrice={chartData.quote.price}
              />
            </Suspense>
          )}
        </div>

        {/* Related Market News */}
        <section id="news" className="mt-10 scroll-mt-24">
          <div className="mb-4 border-b-2 border-[#b91c1c] pb-2">
            <h2 className="font-serif italic text-[24px] font-bold text-gray-900">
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
          Charts rendered natively with TradingView Lightweight Charts. Fundamentals
          are cached in PostgreSQL for 12 hours and provided for informational
          purposes only — not investment advice.
        </p>
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function MarketSymbolPage(props: MarketSymbolPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader hideNavRow />
          <MarketSubNav />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-28 rounded bg-gray-100" />
            <div className="mt-5 h-[460px] rounded bg-gray-100" />
          </main>
          <SiteFooter />
        </div>
      }
    >
      <MarketSymbolContent {...props} />
    </Suspense>
  );
}
