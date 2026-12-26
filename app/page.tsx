import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { permanentRedirect } from "next/navigation";
import { ChevronsRight, Clock, Eye } from "lucide-react";
import { StockBadge } from "@/components/StockBadge";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TickerBar } from "@/components/TickerBar";
import { ArticleCard } from "@/components/ArticleCard";
import { AdSlot } from "@/components/AdSlot";
import {
  EconomyQuotesPanel,
  HeroLeadCarousel,
  HeroMarketSidebar,
  InsightsDarkBand,
  IpoAndEventsPanel,
  MarketMoversTable,
  MarketPulseBar,
  NewsAtAGlanceBand,
  TrendingStrip,
} from "@/components/HomeInteractiveBands";
import {
  getCachedAuthors,
  getCachedMarketQuotes,
  getCachedNseLiveSnapshot,
  getCachedPublishedArticleCards,
  getCachedSettings,
  getCachedTopViewedArticleSlugs,
  toCompactHomeCard,
} from "@/lib/public-cache";
import { searchAllIndianStocks } from "@/lib/stock-search";
import { getArticlePath, getCategoryPath } from "@/lib/routes";
import { DEFAULT_MARKET_PULSE_GROUPS } from "@/lib/seed";
import { NEWS_CATEGORIES } from "@/lib/types";
import { symbolToSlug } from "@/lib/tradingview";
import type { Article, MarketQuote } from "@/lib/types";
import { cn, formatPrice, formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

export const maxDuration = 30;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise<T>((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch(() => {
        clearTimeout(timer);
        resolve(fallback);
      });
  });
}

interface HomePageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

function pickByCategory(
  pool: Article[],
  cat: string,
  excludeIds: Set<string> = new Set()
): Article[] {
  const hits = pool.filter(
    (a) =>
      !excludeIds.has(a.id) &&
      (a.category.toLowerCase() === cat.toLowerCase() ||
        (a.categories ?? []).some((c) => c.toLowerCase() === cat.toLowerCase()))
  );
  if (hits.length >= 4) return hits;
  const fallback = pool.filter(
    (a) => !excludeIds.has(a.id) && !hits.some((h) => h.id === a.id)
  );
  return [...hits, ...fallback];
}

function MiniDataCard({ q }: { q: MarketQuote }) {
  const pos = q.changePercent >= 0;
  return (
    <Link
      href={`/markets/${symbolToSlug(q.symbol)}`}
      className="block rounded-[6px] bg-[#e8e8e9] p-3 transition hover:bg-[#dcdcdf]"
    >
      <div className="flex items-center gap-2">
        <StockBadge symbol={q.symbol} size="sm" />
        <div className="truncate text-[13px] font-bold text-[#171725]">
          {q.name}
        </div>
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1 text-[11px]">
        <div>
          <div className="text-gray-500">Price</div>
          <div className="font-mono font-bold tabular-nums text-[#171725]">
            {formatPrice(q.price, q.assetClass, q.currency)}
          </div>
        </div>
        <div>
          <div className="text-gray-500">Net Chg</div>
          <div
            className={cn(
              "font-mono font-bold tabular-nums",
              pos ? "text-[#047857]" : "text-[#be1f24]"
            )}
          >
            {q.change >= 0 ? "+" : ""}
            {q.change.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-gray-500">Chg (%)</div>
          <div
            className={cn(
              "font-mono font-bold tabular-nums",
              pos ? "text-[#047857]" : "text-[#be1f24]"
            )}
          >
            {pos ? "+" : ""}
            {q.changePercent.toFixed(2)}%
          </div>
        </div>
      </div>
    </Link>
  );
}

function StackedHeadline({
  article,
  showCategory = true,
}: {
  article: Article;
  showCategory?: boolean;
}) {
  return (
    <Link
      href={getArticlePath(article.category, article.slug)}
      className="group block py-3 first:pt-0 last:pb-0"
    >
      <div className="flex items-center justify-between gap-2 text-[11px]">
        {showCategory ? (
          <span className="font-medium text-[#BF1F24]">{article.category}</span>
        ) : (
          <span />
        )}
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[10.5px] text-gray-400">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatRelativeTime(article.publishedAt ?? article.createdAt)} · {article.readTimeMinutes}m
          </span>
          <span className="inline-flex items-center gap-0.5 font-mono font-medium text-gray-400 tabular-nums">
            <Eye className="h-3 w-3" />
            {(article.viewCount ?? 0).toLocaleString("en-IN")}
          </span>
        </span>
      </div>
      <h3 className="mt-1 text-[13.5px] font-medium leading-[19px] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
        {article.title}
      </h3>
    </Link>
  );
}

function OverlayHeroCard({
  article,
  titleClass = "text-[19px] sm:text-[26px]",
  minHeight = "min-h-[220px] sm:min-h-[260px]",
  isH1 = false,
}: {
  article: Article;
  titleClass?: string;
  minHeight?: string;
  isH1?: boolean;
}) {
  return (
    <Link
      href={getArticlePath(article.category, article.slug)}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[6px] bg-gray-900",
        minHeight
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={optimizeImageUrl(article.imageUrl, 960)}
        alt={article.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[2px] bg-black/55 px-2 py-0.5 font-mono text-[10px] font-medium text-white/95 backdrop-blur-xs tabular-nums">
        <Eye className="h-2.5 w-2.5" />
        {(article.viewCount ?? 0).toLocaleString("en-IN")}
      </span>
      <span className="absolute top-3 right-3 rounded-[2px] bg-[#be1f24] px-2 py-0.5 text-[10px] font-black tracking-wide text-white">
        MD
      </span>
      {isH1 ? (
        <h1
          className={cn(
            "font-serif absolute bottom-0 left-0 right-0 p-4 font-semibold leading-[1.24] text-white transition group-hover:text-red-100 sm:p-5",
            titleClass
          )}
        >
          {article.title}
        </h1>
      ) : (
        <h3
          className={cn(
            "font-serif absolute bottom-0 left-0 right-0 p-4 font-semibold leading-[1.25] text-white transition group-hover:text-red-100",
            titleClass
          )}
        >
          {article.title}
        </h3>
      )}
    </Link>
  );
}

async function HomeContent({ searchParams }: HomePageProps) {
  await connection();
  const params = await searchParams;
  const activeCategory = params.category || "All";
  const searchQuery = params.q || "";

  if (activeCategory !== "All" && !searchQuery) {
    permanentRedirect(getCategoryPath(activeCategory));
  }

  const showHomeLayout = activeCategory === "All" && !searchQuery;

  const [settings, filteredCards, homeCards, marketData, authors, nseLive, searchedStocks] =
    await Promise.all([
      getCachedSettings(),
      showHomeLayout
        ? Promise.resolve<Article[] | null>(null)
        : getCachedPublishedArticleCards(activeCategory, searchQuery, 60),
      showHomeLayout
        ? getCachedPublishedArticleCards("All", "", 60)
        : Promise.resolve<Article[]>([]),
      getCachedMarketQuotes(),
      showHomeLayout ? getCachedAuthors() : Promise.resolve([]),
      showHomeLayout
        ? getCachedNseLiveSnapshot()
        : Promise.resolve({
            gainers: [],
            losers: [],
            mostActive: [],
            high52: [],
            low52: [],
            ipos: [],
            events: [],
            source: "Cached" as const,
            updatedAt: new Date(0).toISOString(),
          }),
      searchQuery
        ? withTimeout(searchAllIndianStocks(searchQuery, 8), 2500, [])
        : Promise.resolve([]),
    ]);

  const allPublished = showHomeLayout ? homeCards : (filteredCards ?? []);
  const articles = showHomeLayout ? homeCards : (filteredCards ?? []);
  const quotes = marketData.quotes;

  // Live slices for ET Now-matched bands
  const trendingArticles = allPublished
    .filter((a) => Boolean(a.isTrending))
    .slice(0, 8);
  const stripArticles =
    trendingArticles.length >= 3 ? trendingArticles : allPublished.slice(0, 8);

  const heroLead = allPublished.find((a) => a.featured) ?? allPublished[0] ?? null;
  const heroPool = allPublished.filter((a) => a.id !== heroLead?.id);
  const heroLeft3 = heroPool.slice(0, 3);
  const heroGrid8 = heroPool.slice(3, 11);

  const topPicksRule = settings.topPicksRule ?? { mode: "most_visited" as const, days: 7 as const };
  const topViewedRows =
    showHomeLayout && topPicksRule.mode === "most_visited"
      ? await getCachedTopViewedArticleSlugs(topPicksRule.days, 12)
      : [];

  const topPicks = (() => {
    const picked: Article[] = [];
    const seen = new Set<string>();
    const addUnique = (item: Article | undefined) => {
      if (!item || seen.has(item.id)) return;
      seen.add(item.id);
      picked.push(item);
    };

    if (topPicksRule.mode === "most_visited") {
      for (const row of topViewedRows) {
        if (picked.length >= 4) break;
        const match = allPublished.find((a) => a.slug === row.slug);
        if (match) addUnique(match);
      }
      // Smoothly backfill any remaining slots with trending, then latest published
      for (const item of allPublished.filter((a) => a.isTrending)) {
        if (picked.length >= 4) break;
        addUnique(item);
      }
      for (const item of allPublished.filter((a) => a.id !== heroLead?.id)) {
        if (picked.length >= 4) break;
        addUnique(item);
      }
      return picked.slice(0, 4);
    }

    if (topPicksRule.mode === "trending") {
      for (const item of allPublished.filter((a) => a.isTrending)) {
        if (picked.length >= 4) break;
        addUnique(item);
      }
      for (const item of allPublished.filter((a) => a.id !== heroLead?.id)) {
        if (picked.length >= 4) break;
        addUnique(item);
      }
      return picked.slice(0, 4);
    }

    return allPublished.filter((a) => a.id !== heroLead?.id).slice(0, 4);
  })();

  const topPicksBadge =
    topPicksRule.mode === "most_visited"
      ? topPicksRule.days === 1
        ? "Most Visited · 24h"
        : topPicksRule.days === 7
        ? "Most Visited · 7 Days"
        : topPicksRule.days === 30
        ? "Most Visited · 30 Days"
        : "Most Visited · All Time"
      : topPicksRule.mode === "trending"
      ? "Trending Now"
      : "Latest Stories";

  const marketsList = pickByCategory(allPublished, "Markets");
  const marketsHero = marketsList[0] ?? heroLead;
  const marketsSide3 = marketsList.slice(1, 4);
  const marketsRow4 = marketsList.slice(4, 8);

  const economyList = pickByCategory(allPublished, "Economy");
  const economyHero = economyList[0] ?? heroLead;
  const economySide3 = economyList.slice(1, 4);

  const stocksList = pickByCategory(allPublished, "Stocks");
  const stocksHero = stocksList[0] ?? heroLead;
  const stocksRow5 = stocksList.slice(1, 6);

  const weeklyBriefings = allPublished
    .filter((a) => a.id !== heroLead?.id)
    .slice(0, 3);

  const benchmarkCards = ["NIFTY", "SENSEX", "XAU/USD"]
    .map((s) => quotes.find((q) => q.symbol === s))
    .filter((q): q is MarketQuote => Boolean(q));
  const fallbackBenchmarks =
    benchmarkCards.length >= 3 ? benchmarkCards : quotes.slice(0, 3);
  // Dynamic NSE Most Active stocks for "Stocks to Look Out For"
  const dynamicActive: MarketQuote[] =
    nseLive.mostActive.length >= 4
      ? nseLive.mostActive.slice(0, 4).map((m) => ({
          symbol: m.symbol,
          name: m.name,
          assetClass: "Stocks" as const,
          region: "India" as const,
          currency: "INR" as const,
          price: m.price,
          change: m.change,
          changePercent: m.changePercent,
          sparkline: [],
          source: nseLive.source,
          updatedAt: nseLive.updatedAt,
        }))
      : [];
  const watchStocks = ["RELIANCE", "HDFCBANK", "ICICIBANK", "BHARTIARTL", "TCS", "INFY"]
    .map((s) => quotes.find((q) => q.symbol === s))
    .filter((q): q is MarketQuote => Boolean(q));
  const watch4 = (
    dynamicActive.length >= 4
      ? dynamicActive
      : watchStocks.length >= 4
      ? watchStocks
      : quotes
  ).slice(0, 4);

  const pulseGroups = {
    nse:
      settings.marketPulseGroups?.nse && settings.marketPulseGroups.nse.length > 0
        ? settings.marketPulseGroups.nse
        : DEFAULT_MARKET_PULSE_GROUPS.nse,
    bse:
      settings.marketPulseGroups?.bse && settings.marketPulseGroups.bse.length > 0
        ? settings.marketPulseGroups.bse
        : DEFAULT_MARKET_PULSE_GROUPS.bse,
    world:
      settings.marketPulseGroups?.world && settings.marketPulseGroups.world.length > 0
        ? settings.marketPulseGroups.world
        : DEFAULT_MARKET_PULSE_GROUPS.world,
  };

  const searchMatchedQuotes = searchQuery
    ? (() => {
        const seen = new Set<string>();
        const localHits = quotes
          .filter(
            (q) =>
              q.assetClass !== "Stocks" &&
              (q.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.name.toLowerCase().includes(searchQuery.toLowerCase()))
          )
          .map((q) => ({
            symbol: q.symbol,
            name: q.name,
            assetClass: q.assetClass,
            currency: q.currency,
            price: q.price,
            changePercent: q.changePercent,
          }));
        const remoteHits = searchedStocks
          .filter((s) => s.price !== null)
          .map((s) => ({
            symbol: s.symbol,
            name: s.name,
            assetClass: s.assetClass,
            currency: s.currency,
            price: s.price as number,
            changePercent: s.changePercent ?? 0,
          }));
        return [...localHits, ...remoteHits]
          .filter((item) => {
            const k = item.symbol.toUpperCase();
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          })
          .slice(0, 8);
      })()
    : [];

  const compactAll = showHomeLayout ? allPublished.slice(0, 48).map(toCompactHomeCard) : [];
  const compactStrip = stripArticles.map(toCompactHomeCard);
  const compactHeroSlides = heroLead
    ? [heroLead, ...heroPool.slice(0, 4)].map(toCompactHomeCard)
    : [];
  const compactBriefings = weeklyBriefings.map(toCompactHomeCard);

  return (
    <>
      <TickerBar quotes={quotes} />
      <TrendingStrip articles={compactStrip} />

      {/* Category / Search Filtered View */}
      {!showHomeLayout && (
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#be1f24] pb-4">
            <div>
              <h1 className="font-serif text-[32px] font-medium tracking-tight text-[#171725]">
                {searchQuery ? `Search: "${searchQuery}"` : activeCategory}
              </h1>
              <p className="mt-1 text-[13px] text-gray-500">
                {articles.length} matching article{articles.length === 1 ? "" : "s"}
                {searchMatchedQuotes.length > 0 &&
                  ` · ${searchMatchedQuotes.length} market quote${searchMatchedQuotes.length === 1 ? "" : "s"}`}
                {" · "}
                <Link href="/" className="font-semibold text-[#be1f24] hover:underline">
                  All coverage
                </Link>
              </p>
            </div>
            {searchQuery && (
              <Link
                href="/"
                className="rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-gray-700 hover:border-[#be1f24] hover:text-[#be1f24]"
              >
                Clear search ×
              </Link>
            )}
          </div>

          {searchMatchedQuotes.length > 0 && (
            <div className="mb-7">
              <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Matching Stocks &amp; Indices
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {searchMatchedQuotes.map((q) => {
                  const pos = q.changePercent >= 0;
                  return (
                    <Link
                      key={`sq-${q.symbol}`}
                      href={`/markets/${symbolToSlug(q.symbol)}`}
                      className="flex items-center justify-between gap-3 rounded-[6px] border border-gray-200 bg-white p-3.5 transition hover:border-[#be1f24]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <StockBadge symbol={q.symbol} />
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-bold text-[#171725]">
                            {q.name}
                          </div>
                          <div className="font-mono text-[11px] text-[#1e3a8a]">
                            {q.symbol}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 text-right font-mono tabular-nums">
                        <div className="text-[13px] font-bold text-[#171725]">
                          {formatPrice(q.price, q.assetClass, q.currency)}
                        </div>
                        <div
                          className={cn(
                            "text-[11px] font-bold",
                            pos ? "text-[#047857]" : "text-[#be1f24]"
                          )}
                        >
                          {pos ? "+" : ""}
                          {q.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {articles.length === 0 ? (
            <div className="border border-gray-200 bg-[#f8fafc] p-12 text-center">
              <p className="font-serif text-[18px] text-gray-700">
                {searchQuery
                  ? `No articles matched "${searchQuery}".`
                  : "No articles published in this section yet."}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {NEWS_CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    href={`/?category=${encodeURIComponent(cat)}`}
                    className="rounded-full border border-gray-300 bg-white px-3 py-1 text-[12px] font-semibold text-gray-700 hover:border-[#be1f24] hover:text-[#be1f24]"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="grid" />
              ))}
            </div>
          )}
        </main>
      )}

      {/* ==================== ET NOW–MATCHED HOMEPAGE ==================== */}
      {showHomeLayout && heroLead && (
        <main className="flex-1 overflow-x-clip">
          {/* Live 3-Slot Vertical Market Pulse Bar (NSE | BSE | World — editable in Admin) */}
          <MarketPulseBar quotes={quotes} groups={pulseGroups} />

          {/* 1. HERO SECTION (72% Main Editorial + 28% Right Sidebar) */}
          <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-9">
                {/* 3 Stacked Headlines Left + Large Lead Overlay Right (photo-first on mobile) */}
                <div className="grid gap-4 md:grid-cols-12">
                  <div className="order-2 divide-y divide-black/15 md:order-1 md:col-span-3">
                    {heroLeft3.map((item) => (
                      <StackedHeadline key={`hl-${item.id}`} article={item} />
                    ))}
                  </div>
                  <div className="order-1 md:order-2 md:col-span-9">
                    <HeroLeadCarousel articles={compactHeroSlides} />
                  </div>
                </div>

                {/* 4×2 (8-Story) Grid with Vertical Dashed Dividers */}
                {heroGrid8.length > 0 && (
                  <div className="grid gap-y-5 border-t border-black/15 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                    {heroGrid8.map((item, i) => (
                      <Link
                        key={`hg-${item.id}`}
                        href={getArticlePath(item.category, item.slug)}
                        className={cn(
                          "group block",
                          i % 4 !== 3 && "lg:border-r lg:border-dashed lg:border-black/25 lg:pr-3.5",
                          i % 4 !== 0 && "lg:pl-3.5"
                        )}
                      >
                        <div className="aspect-[16/9] overflow-hidden rounded-[4px] bg-[#f1f5f9]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={optimizeImageUrl(item.imageUrl, 520)}
                            alt={item.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-1 text-[11px]">
                          <span className="font-medium text-[#BF1F24]">
                            {item.category}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10.5px] text-gray-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatRelativeTime(item.publishedAt ?? item.createdAt)}
                            </span>
                            <span className="inline-flex items-center gap-0.5 font-mono font-medium text-gray-400 tabular-nums">
                              <Eye className="h-3 w-3" />
                              {(item.viewCount ?? 0).toLocaleString("en-IN")}
                            </span>
                          </span>
                        </div>
                        <h3 className="mt-1 text-[13.5px] font-medium leading-[19px] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                          {item.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Sidebar */}
              <aside className="space-y-5 lg:col-span-3">
                <AdSlot
                  enabled={settings.showAdSlots}
                  label="Advertisement"
                  clientId={
                    settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
                  }
                />

                <HeroMarketSidebar quotes={quotes} nse={nseLive} />

                <Link
                  href="/markets"
                  className="block overflow-hidden rounded-[6px] bg-gradient-to-br from-[#be1f24] to-[#7d1417] p-4 text-white transition hover:opacity-95"
                >
                  <div className="text-[18px] font-bold leading-tight">
                    Market in Minutes
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-red-100">
                    Track live NIFTY, Sensex, commodities, FX, and global indices.
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-[11.5px] font-bold text-[#171725]">
                    Know More
                  </span>
                </Link>
              </aside>
            </div>
          </section>

          {/* 2. TOP PICKS (Warm Cream Dotted-Accent Band) */}
          {topPicks.length > 0 && (
            <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
              <div className="et-cream-band rounded-[8px] border border-[#f3e5cc] p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] text-[#d97706]">★</span>
                    <h2 className="font-serif italic text-[24px] font-bold text-[#b45309]">
                      Top Picks
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#e5c17b] bg-white/80 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-[#92400e]">
                    {topPicksBadge}
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {topPicks.map((item) => (
                    <Link
                      key={`tp-${item.id}`}
                      href={getArticlePath(item.category, item.slug)}
                      className="group block"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] border-2 border-[#e5c17b] bg-[#f1f5f9]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={optimizeImageUrl(item.imageUrl, 520)}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <h3 className="font-serif mt-2.5 text-[14.5px] font-bold leading-[19px] text-[#171725] transition group-hover:text-[#b45309] line-clamp-3">
                        {item.title}
                      </h3>
                      <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-gray-500 tabular-nums">
                        <Eye className="h-3 w-3" />
                        {(item.viewCount ?? 0).toLocaleString("en-IN")} views
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 3. FULL-BLEED BURGUNDY: OUR REPORTERS (#7d1417) */}
          {authors.length > 0 && (
            <section className="mt-4 bg-[#7d1417] py-9 text-white">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3">
                  <h2 className="text-[28px] font-bold">
                    Our <span className="font-serif italic font-normal">Reporters</span>
                  </h2>
                  <div className="h-px flex-1 bg-white/35" />
                  <Link
                    href="/authors"
                    className="shrink-0 text-[12px] font-semibold text-red-100 hover:underline"
                  >
                    All Reporters ›
                  </Link>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                  {authors.slice(0, 6).map((author) => (
                    <Link
                      key={author.slug}
                      href={`/authors/${author.slug}`}
                      className="group block text-center"
                    >
                      <div
                        className="mx-auto flex h-[84px] w-[84px] items-center justify-center rounded-full text-[22px] font-bold text-white ring-2 ring-white transition group-hover:scale-105"
                        style={{ backgroundColor: author.avatarColor }}
                      >
                        {author.avatarInitials}
                      </div>
                      <div className="font-serif mt-2.5 text-[15px] font-semibold leading-tight group-hover:underline">
                        {author.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-red-100/80 line-clamp-1">
                        {author.role}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 4. MARKETS » (2-Col w/ Right Sidebar) */}
          {marketsHero && (
            <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-9">
                  <div className="mb-4 flex items-center gap-3">
                    <Link
                      href={getCategoryPath("Markets")}
                      className="inline-flex shrink-0 items-center gap-1.5 text-[#171725] transition hover:text-[#be1f24]"
                    >
                      <h2 className="font-serif italic text-[30px] font-bold leading-none">
                        Markets
                      </h2>
                      <ChevronsRight
                        className="h-5 w-5 shrink-0 translate-y-[2px] text-[#be1f24]"
                        strokeWidth={2.6}
                      />
                    </Link>
                    <div className="h-px flex-1 bg-black/45" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-12">
                    <div className="md:col-span-8">
                      <OverlayHeroCard
                        article={marketsHero}
                        minHeight="min-h-[220px] sm:min-h-[260px]"
                        titleClass="text-[19px] sm:text-[22px]"
                      />
                    </div>
                    <div className="divide-y divide-black/15 md:col-span-4">
                      {marketsSide3.map((item) => (
                        <StackedHeadline
                          key={`ms-${item.id}`}
                          article={item}
                          showCategory={false}
                        />
                      ))}
                    </div>
                  </div>
                  {marketsRow4.length > 0 && (
                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {marketsRow4.map((item) => (
                        <Link
                          key={`m4-${item.id}`}
                          href={getArticlePath(item.category, item.slug)}
                          className="group block"
                        >
                          <div className="aspect-[16/9] overflow-hidden rounded-[4px] bg-[#f1f5f9]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10.5px] text-gray-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatRelativeTime(item.publishedAt ?? item.createdAt)} · {item.readTimeMinutes}m
                            </span>
                            <span className="inline-flex items-center gap-0.5 font-mono font-medium text-gray-400 tabular-nums">
                              <Eye className="h-3 w-3" />
                              {(item.viewCount ?? 0).toLocaleString("en-IN")}
                            </span>
                          </div>
                          <h4 className="mt-0.5 text-[13px] font-medium leading-[18px] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                            {item.title}
                          </h4>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <aside className="space-y-5 lg:col-span-3">
                  <div>
                    <Link
                      href="/markets"
                      className="mb-2.5 block text-[15px] font-semibold uppercase tracking-[0.06em] text-[#be1f24] hover:underline"
                    >
                      Key Benchmarks »
                    </Link>
                    <div className="space-y-2.5">
                      {fallbackBenchmarks.map((q) => (
                        <MiniDataCard key={`bm-${q.symbol}`} q={q} />
                      ))}
                    </div>
                  </div>
                  <AdSlot
                    enabled={settings.showAdSlots}
                    label="Advertisement"
                    clientId={
                      settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
                    }
                  />
                </aside>
              </div>
            </section>
          )}

          {/* 5. NEWS AT A GLANCE (4×4 Interactive Wire Grid) */}
          <NewsAtAGlanceBand articles={compactAll} />

          {/* 6. ECONOMY » (3-Column Mirror of ET Now Money) */}
          {economyHero && (
            <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
              <div className="mb-4 flex items-center gap-3">
                <Link
                  href={getCategoryPath("Economy")}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[#171725] transition hover:text-[#be1f24]"
                >
                  <h2 className="font-serif italic text-[30px] font-bold leading-none">
                    Economy
                  </h2>
                  <ChevronsRight
                    className="h-5 w-5 shrink-0 translate-y-[2px] text-[#be1f24]"
                    strokeWidth={2.6}
                  />
                </Link>
                <div className="h-px flex-1 bg-black/45" />
              </div>
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <EconomyQuotesPanel quotes={quotes} />
                </div>
                <div className="lg:col-span-6">
                  <OverlayHeroCard
                    article={economyHero}
                    minHeight="min-h-[230px] sm:min-h-[290px]"
                    titleClass="text-[19px] sm:text-[22px]"
                  />
                </div>
                <div className="lg:col-span-3">
                  <div className="mb-2 text-[14px] font-semibold uppercase tracking-wide text-[#be1f24]">
                    Macro Watch
                  </div>
                  <div className="divide-y divide-black/15">
                    {economySide3.map((item) => (
                      <StackedHeadline
                        key={`es-${item.id}`}
                        article={item}
                        showCategory={false}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 7. STOCKS TO LOOK OUT FOR (Warm Off-White Full-Bleed Strip) */}
          {watch4.length > 0 && (
            <section className="border-y border-black/10 bg-[#f8f5f0] py-6">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="mb-3 text-[13px] font-bold uppercase tracking-wider text-[#171725]">
                  Stocks to Look Out For
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {watch4.map((w) => {
                    const pos = w.changePercent >= 0;
                    return (
                      <Link
                        key={`w-${w.symbol}`}
                        href={`/markets/${symbolToSlug(w.symbol)}`}
                        className="rounded-[6px] border border-gray-200 bg-white p-3.5 transition hover:border-[#be1f24]"
                      >
                        <div className="flex items-center gap-2.5">
                          <StockBadge symbol={w.symbol} size="sm" />
                          <div className="min-w-0">
                            <div className="truncate text-[13px] font-bold text-[#171725]">
                              {w.name}
                            </div>
                            <div className="font-mono text-[10px] font-semibold text-gray-400">
                              {w.symbol}
                            </div>
                          </div>
                        </div>
                        <div className="mt-2 grid grid-cols-3 gap-1 text-[11px]">
                          <div>
                            <div className="text-gray-500">Price</div>
                            <div className="font-mono font-bold tabular-nums">
                              {formatPrice(w.price, w.assetClass, w.currency)}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500">Net Chg</div>
                            <div
                              className={cn(
                                "font-mono font-bold tabular-nums",
                                pos ? "text-[#047857]" : "text-[#be1f24]"
                              )}
                            >
                              {w.change >= 0 ? "+" : ""}
                              {w.change.toFixed(2)}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500">Chg (%)</div>
                            <div
                              className={cn(
                                "font-mono font-bold tabular-nums",
                                pos ? "text-[#047857]" : "text-[#be1f24]"
                              )}
                            >
                              {pos ? "+" : ""}
                              {w.changePercent.toFixed(2)}%
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* 8. DARK-NAVY INSIGHTS + WEEKLY BRIEFING (1, 2, 3) */}
          <InsightsDarkBand
            siteName={settings.siteName}
            quotes={quotes}
            articles={compactAll}
            weeklyBriefings={compactBriefings}
          />

          {/* 9. STOCKS » (50/50 Table + 5-Col Row) */}
          {stocksHero && (
            <section className="mx-auto max-w-[1440px] border-t border-black/15 px-4 py-8 sm:px-6 lg:px-8">
              <div className="mb-4 flex items-center gap-3">
                <Link
                  href={getCategoryPath("Stocks")}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[#171725] transition hover:text-[#be1f24]"
                >
                  <h2 className="font-serif italic text-[30px] font-bold leading-none">
                    Stocks
                  </h2>
                  <ChevronsRight
                    className="h-5 w-5 shrink-0 translate-y-[2px] text-[#be1f24]"
                    strokeWidth={2.6}
                  />
                </Link>
                <div className="h-px flex-1 bg-black/45" />
              </div>

              <div className="grid gap-5 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-6">
                  <OverlayHeroCard
                    article={stocksHero}
                    minHeight="min-h-[220px] sm:min-h-[270px]"
                    titleClass="text-[19px] sm:text-[22px]"
                  />
                </div>
                <div className="min-w-0 lg:col-span-6">
                  <MarketMoversTable quotes={quotes} nse={nseLive} />
                </div>
              </div>

              <IpoAndEventsPanel ipos={nseLive.ipos} events={nseLive.events} />

              {stocksRow5.length > 0 && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {stocksRow5.map((item) => (
                    <Link
                      key={`s5-${item.id}`}
                      href={getArticlePath(item.category, item.slug)}
                      className="group block"
                    >
                      <div className="aspect-[16/9] overflow-hidden rounded-[4px] bg-[#f1f5f9]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={optimizeImageUrl(item.imageUrl, 520)}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[10.5px] text-gray-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatRelativeTime(item.publishedAt ?? item.createdAt)} · {item.readTimeMinutes}m
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-mono font-medium text-gray-400 tabular-nums">
                          <Eye className="h-3 w-3" />
                          {(item.viewCount ?? 0).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <h4 className="mt-0.5 text-[12.5px] font-medium leading-[17px] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                        {item.title}
                      </h4>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>
      )}
    </>
  );
}

function HomeSkeleton() {
  return (
    <main className="flex-1 animate-pulse">
      {/* Ticker cards row */}
      <div className="mx-auto max-w-[1440px] px-4 py-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2 border-b border-black/10 pb-2 sm:grid-cols-4 lg:grid-cols-7">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-[52px] rounded-[6px] bg-gray-100" />
          ))}
        </div>
      </div>

      {/* Trending strip */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[32px] items-center gap-3 border-b border-black/10">
          <div className="h-3.5 w-20 rounded bg-gray-200" />
          <div className="h-3.5 flex-1 rounded bg-gray-100" />
        </div>
      </div>

      {/* Market Pulse strip */}
      <div className="mx-auto mt-2.5 max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden border border-gray-200 sm:hidden">
          <div className="h-[28px] bg-[#2d2d55]/25" />
          <div className="h-[38px] bg-gray-50" />
        </div>
        <div className="hidden h-[34px] items-stretch overflow-hidden border border-gray-200 sm:flex">
          <div className="w-[116px] shrink-0 bg-[#2d2d55]/25" />
          <div className="grid flex-1 grid-cols-2 divide-x divide-gray-200 md:grid-cols-3">
            <div className="h-full bg-gray-50" />
            <div className="h-full bg-gray-50" />
            <div className="hidden h-full bg-gray-50 md:block" />
          </div>
        </div>
      </div>

      {/* Hero Section (9-col main + 3-col sidebar) */}
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-9">
            <div className="grid gap-4 md:grid-cols-12">
              <div className="order-2 space-y-4 md:order-1 md:col-span-3">
                {[1, 2, 3].map((k) => (
                  <div key={k} className="space-y-2 border-b border-gray-100 pb-3">
                    <div className="h-3 w-20 rounded bg-gray-200" />
                    <div className="h-4 w-full rounded bg-gray-100" />
                    <div className="h-4 w-5/6 rounded bg-gray-100" />
                  </div>
                ))}
              </div>
              <div className="order-1 min-h-[240px] rounded-[6px] bg-gray-200 sm:min-h-[340px] md:order-2 md:col-span-9" />
            </div>

            <div className="grid gap-4 border-t border-gray-200 pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((k) => (
                <div key={k} className="space-y-2">
                  <div className="aspect-[16/9] rounded-[4px] bg-gray-200" />
                  <div className="h-3 w-16 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-100" />
                  <div className="h-4 w-3/4 rounded bg-gray-100" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <div className="h-4 w-28 rounded bg-gray-200" />
            {[1, 2, 3].map((k) => (
              <div key={k} className="h-[74px] rounded-[6px] bg-gray-100" />
            ))}
            <div className="h-[130px] rounded-[6px] bg-red-100/60" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function HomePage(props: HomePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171725]">
      <SiteHeader />
      <Suspense fallback={<HomeSkeleton />}>
        <HomeContent {...props} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
