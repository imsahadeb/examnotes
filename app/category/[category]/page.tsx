import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ChevronsRight, Eye } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CategoryStoryList } from "@/components/CategoryStoryList";
import { TrendingStrip } from "@/components/HomeInteractiveBands";
import { MarketSubNav } from "@/components/MarketSubNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedMarketQuotes,
  getCachedPublishedArticleCards,
  getCachedSettings,
  toCompactHomeCard,
} from "@/lib/public-cache";
import { getArticlePath, getCategoryPath, slugToCategory } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";
import { symbolToSlug } from "@/lib/tradingview";
import type { Article, MarketQuote, NewsCategory } from "@/lib/types";
import { cn, formatPrice, formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

const CATEGORY_DESCRIPTIONS: Record<NewsCategory, string> = {
  Markets: "Live Indian and global market coverage, Nifty 50, Sensex, indices, and trading briefings.",
  Stocks: "Stock news, earnings results, IPO watch, dividends, and top movers on NSE & BSE.",
  Commodities: "Gold, silver, crude oil, and base metal prices, trends, and supply-demand analysis.",
  Currencies: "USD/INR, DXY, EUR/USD, central bank policy shifts, and foreign exchange news.",
  Crypto: "Bitcoin, Ethereum, altcoin markets, and digital asset regulatory developments.",
  Economy: "India and global macroeconomic data, RBI & Fed policy, inflation, and GDP outlook.",
  Analysis: "In-depth market explainers, sector outlooks, and investment perspectives.",
};

const CATEGORY_SHORT_META: Record<NewsCategory, string> = {
  Markets: "Nifty 50, Sensex & Global Indices",
  Stocks: "Earnings, IPOs & NSE/BSE Movers",
  Commodities: "Gold, Silver & Crude Oil",
  Currencies: "USD/INR, DXY & Global FX",
  Crypto: "Bitcoin, Ethereum & Digital Assets",
  Economy: "RBI, Fed, GDP & Inflation",
  Analysis: "Explainers & Market Outlooks",
};

const CATEGORY_PULSE_SYMBOLS: Record<NewsCategory, { title: string; symbols: string[] }> = {
  Commodities: {
    title: "Commodities Pulse",
    symbols: ["XAU/USD", "XAG/USD", "WTI", "BRENT"],
  },
  Currencies: {
    title: "FX Pulse",
    symbols: ["USD/INR", "DXY", "EUR/USD", "USD/JPY"],
  },
  Crypto: {
    title: "Crypto Pulse",
    symbols: ["BTC", "ETH", "SOL", "XRP"],
  },
  Markets: {
    title: "Market Pulse",
    symbols: ["NIFTY", "SENSEX", "BANKNIFTY", "SPX"],
  },
  Stocks: {
    title: "Market Pulse",
    symbols: ["NIFTY", "SENSEX", "BANKNIFTY", "SPX"],
  },
  Economy: {
    title: "Macro Pulse",
    symbols: ["NIFTY", "USD/INR", "XAU/USD", "BRENT"],
  },
  Analysis: {
    title: "Key Benchmarks",
    symbols: ["NIFTY", "SENSEX", "XAU/USD", "SPX"],
  },
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: rawSlug } = await params;
  const category = slugToCategory(rawSlug);
  if (!category) return { title: "Category Not Found" };

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${getCategoryPath(category)}`;
  const description = CATEGORY_DESCRIPTIONS[category];

  return {
    title: `${category} News & Analysis`,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${category} News & Analysis | InvestingRadar`,
      description,
    },
  };
}

function HeroOverlayCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  return (
    <Link
      href={getArticlePath(article.category, article.slug)}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[6px] bg-gray-900",
        featured
          ? "min-h-[250px] sm:min-h-[340px] lg:min-h-[364px]"
          : "min-h-[155px] sm:min-h-[174px]"
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={optimizeImageUrl(article.imageUrl, featured ? 1080 : 640)}
        alt={article.imageAlt}
        loading={featured ? "eager" : "lazy"}
        fetchPriority={featured ? "high" : "low"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute left-3 top-3 flex items-center gap-1.5">
        {featured && (
          <span className="rounded-[2px] bg-[#be1f24] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {article.category}
          </span>
        )}
        <span className="rounded-[2px] bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-xs">
          {formatRelativeTime(article.publishedAt ?? article.createdAt)}
        </span>
      </div>
      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-[2px] bg-black/55 px-2 py-0.5 font-mono text-[10px] font-medium text-white/95 backdrop-blur-xs tabular-nums">
        <Eye className="h-2.5 w-2.5" />
        {(article.viewCount ?? 0).toLocaleString("en-IN")}
      </span>
      <h2
        className={cn(
          "font-serif absolute bottom-0 left-0 right-0 font-semibold leading-[1.24] text-white transition group-hover:text-red-100",
          featured
            ? "p-4 text-[21px] sm:p-5 sm:text-[26px]"
            : "p-3.5 text-[15px] leading-[1.3] sm:text-[15.5px]"
        )}
      >
        {article.title}
      </h2>
    </Link>
  );
}

async function CategoryContent({ params }: CategoryPageProps) {
  await connection();
  const { category: rawSlug } = await params;
  const category = slugToCategory(rawSlug);
  if (!category) {
    notFound();
  }

  const [settings, articles, latestAll, marketData] = await Promise.all([
    getCachedSettings(),
    getCachedPublishedArticleCards(category, "", 60),
    getCachedPublishedArticleCards("All", "", 16),
    getCachedMarketQuotes(),
  ]);

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${getCategoryPath(category)}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: category, item: canonicalUrl },
    ],
  };

  // Hero 1+2 cluster + dense 2-col story list below
  const heroLead = articles[0] ?? null;
  const heroSide2 = articles.slice(1, 3);
  const listStories = articles.slice(3).map(toCompactHomeCard);

  // Trending strip: prefer trending inside this category, fallback to global latest
  const trendingPool = latestAll
    .filter((a) => Boolean(a.isTrending))
    .slice(0, 8);
  const stripItems = (trendingPool.length >= 3 ? trendingPool : latestAll.slice(0, 8)).map(
    toCompactHomeCard
  );

  // Right sidebar: Latest News (exclude the hero lead to avoid repeating)
  const latestSidebar = latestAll
    .filter((a) => a.id !== heroLead?.id)
    .slice(0, 5);
  const latestFeature = latestSidebar[0] ?? null;
  const latestCompact4 = latestSidebar.slice(1, 5);

  // Right sidebar: Category-aware live Pulse quotes
  const pulseCfg = CATEGORY_PULSE_SYMBOLS[category];
  const pulseQuotes = pulseCfg.symbols
    .map((sym) =>
      marketData.quotes.find((q) => q.symbol.toUpperCase() === sym.toUpperCase())
    )
    .filter((q): q is MarketQuote => Boolean(q));
  const displayPulseQuotes =
    pulseQuotes.length > 0 ? pulseQuotes : marketData.quotes.slice(0, 4);

  const useMarketSubNav =
    category === "Markets" || category === "Commodities";

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader
        siteName={settings.siteName}
        activeCategory={category}
        hideNavRow={useMarketSubNav}
      />
      {useMarketSubNav && <MarketSubNav />}
      <TrendingStrip articles={stripItems} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: category }]}
          className="mb-3"
        />

        {/* Editorial Section Header: Italic Serif Heading + Hairline + Meta */}
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h1 className="font-serif italic text-[32px] font-bold leading-none tracking-tight text-[#171725] sm:text-[36px]">
            {category}
          </h1>
          <div className="hidden h-px flex-1 bg-black/30 sm:block" />
          <div className="flex flex-wrap items-center gap-3 text-[12px] text-gray-500">
            <span>
              {articles.length} {articles.length === 1 ? "story" : "stories"} ·{" "}
              {CATEGORY_SHORT_META[category]}
            </span>
            {(category === "Markets" || category === "Stocks") && (
              <Link
                href="/markets"
                className="inline-flex items-center gap-1 rounded-[4px] border border-[#be1f24] px-2.5 py-1 text-[11px] font-semibold text-[#be1f24] transition hover:bg-[#be1f24] hover:text-white"
              >
                Live Markets
                <ChevronsRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT MAIN COLUMN (8 cols): 1+2 Hero Cluster + Dense 2-Col Story List */}
          <div className="min-w-0 lg:col-span-8">
            {articles.length === 0 ? (
              <div className="rounded-[6px] border border-dashed border-gray-300 bg-[#f8fafc] py-16 text-center text-[14px] text-gray-500">
                No published stories in {category} yet.
              </div>
            ) : (
              <>
                {heroLead && (
                  <div className="grid gap-4 md:grid-cols-12">
                    <div
                      className={cn(
                        heroSide2.length > 0 ? "md:col-span-8" : "md:col-span-12"
                      )}
                    >
                      <HeroOverlayCard article={heroLead} featured />
                    </div>
                    {heroSide2.length > 0 && (
                      <div className="grid gap-4 md:col-span-4 md:grid-rows-2">
                        {heroSide2.map((item) => (
                          <HeroOverlayCard key={item.id} article={item} />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <CategoryStoryList category={category} stories={listStories} />
              </>
            )}
          </div>

          {/* RIGHT SIDEBAR (4 cols): Category Pulse + Latest News + Ad */}
          <aside className="min-w-0 space-y-6 lg:col-span-4">
            {/* Live Category Pulse Card */}
            {displayPulseQuotes.length > 0 && (
              <div className="rounded-[6px] border border-gray-200 bg-white p-4">
                <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2">
                  <Link
                    href="/markets"
                    className="inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#be1f24] hover:underline"
                  >
                    {pulseCfg.title}
                    <ChevronsRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="text-[10.5px] font-medium uppercase tracking-wide text-gray-400">
                    Live
                  </span>
                </div>
                <div className="divide-y divide-gray-100">
                  {displayPulseQuotes.map((q) => {
                    const pos = q.changePercent >= 0;
                    return (
                      <Link
                        key={q.symbol}
                        href={`/markets/${symbolToSlug(q.symbol)}`}
                        className="flex items-center justify-between gap-3 py-2.5 text-[13px] transition hover:bg-[#f8fafc] first:pt-1 last:pb-0"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-[#171725]">
                            {q.name}
                          </div>
                          <div className="font-mono text-[10.5px] text-gray-400">
                            {q.symbol}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3 font-mono tabular-nums">
                          <span className="font-bold text-[#171725]">
                            {formatPrice(q.price, q.assetClass, q.currency)}
                          </span>
                          <span
                            className={cn(
                              "w-[58px] text-right text-[12px] font-semibold",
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
              </div>
            )}

            {/* Latest News Rail (matches ET Now category sidebar) */}
            {latestFeature && (
              <div className="rounded-[6px] border border-gray-200 bg-white p-4">
                <Link
                  href="/"
                  className="mb-3 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#be1f24] hover:underline"
                >
                  Latest News
                  <ChevronsRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href={getArticlePath(latestFeature.category, latestFeature.slug)}
                  className="group block border-b border-gray-200 pb-4"
                >
                  <div className="aspect-[16/9] overflow-hidden rounded-[5px] bg-[#f1f5f9]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(latestFeature.imageUrl, 640)}
                      alt={latestFeature.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-2.5 text-[15px] font-bold leading-[1.35] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-2">
                    {latestFeature.title}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-2 text-[11px] text-gray-400">
                    <span>
                      {formatRelativeTime(
                        latestFeature.publishedAt ?? latestFeature.createdAt
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Eye className="h-3 w-3" />
                      {(latestFeature.viewCount ?? 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                </Link>

                {latestCompact4.length > 0 && (
                  <div className="divide-y divide-gray-100">
                    {latestCompact4.map((item) => (
                      <Link
                        key={item.id}
                        href={getArticlePath(item.category, item.slug)}
                        className="group flex items-start justify-between gap-3 py-3 last:pb-0"
                      >
                        <div className="min-w-0 flex-1">
                          <h4 className="text-[13px] font-semibold leading-[1.35] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                            {item.title}
                          </h4>
                          <div className="mt-1 text-[10.5px] text-gray-400">
                            {formatRelativeTime(item.publishedAt ?? item.createdAt)}
                          </div>
                        </div>
                        <div className="h-[58px] w-[88px] shrink-0 overflow-hidden rounded-[4px] bg-[#f1f5f9]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={optimizeImageUrl(item.imageUrl, 280)}
                            alt={item.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            <AdSlot
              enabled={settings.showAdSlots}
              label="Advertisement"
              clientId={
                settings.adsenseClientId ||
                process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
              }
            />
          </aside>
        </div>
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

function CategorySkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-3 h-4 w-36 rounded bg-gray-100" />
        <div className="mb-5 h-10 w-56 rounded bg-gray-200" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="grid gap-4 md:grid-cols-12">
              <div className="h-[340px] rounded-[6px] bg-gray-200 md:col-span-8" />
              <div className="grid gap-4 md:col-span-4 md:grid-rows-2">
                <div className="h-[162px] rounded-[6px] bg-gray-200" />
                <div className="h-[162px] rounded-[6px] bg-gray-200" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-[88px] rounded bg-gray-100" />
              ))}
            </div>
          </div>
          <div className="space-y-6 lg:col-span-4">
            <div className="h-[220px] rounded-[6px] bg-gray-100" />
            <div className="h-[420px] rounded-[6px] bg-gray-100" />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent {...props} />
    </Suspense>
  );
}
