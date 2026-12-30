import { cacheLife, cacheTag } from "next/cache";
import {
  getArticleBySlug,
  getAuthors,
  getLearningChapters,
  getLearningModules,
  getLearningVisuals,
  getNavItems,
  getPublishedArticleCards,
  getPublishedArticleNeighbors,
  getPublishedCategoryCounts,
  getSettings,
  getTopViewedArticleSlugs,
} from "./db";
import {
  getBseLiveSnapshot,
  getCryptoMarketData,
  getForexMarketData,
  getStockFundamentals,
  type BseLiveMovers,
  type CryptoCoinRow,
  type StockFundamentals,
} from "./market-extras";
import { getMarketQuotes } from "./markets";
import {
  getMutualFundAnalysis,
  type MutualFundAnalysis,
} from "./mutual-fund-analytics";
import { getNseLiveSnapshot, type NseLiveSnapshot } from "./nse-live";
import { withDbRetry } from "./pg";
import type {
  Article,
  AuthorProfile,
  AutomationSettings,
  LearningChapter,
  LearningModule,
  LearningVisual,
  NavItem,
} from "./types";

const EMPTY_NSE_FALLBACK: NseLiveSnapshot = {
  gainers: [],
  losers: [],
  mostActive: [],
  high52: [],
  low52: [],
  ipos: [],
  events: [],
  source: "Cached",
  updatedAt: new Date(0).toISOString(),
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

export async function getCachedSettings(): Promise<AutomationSettings> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  cacheTag("settings");
  return withDbRetry(() => getSettings());
}

export async function getCachedAuthors(): Promise<AuthorProfile[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("authors");
  return withDbRetry(() => getAuthors()).catch(() => []);
}

export async function getCachedNavItems(): Promise<NavItem[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("nav");
  return withDbRetry(() => getNavItems({ includeDisabled: false })).catch(() => []);
}

export async function getCachedLearningModules(): Promise<LearningModule[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("learn");
  return withDbRetry(() => getLearningModules({ includeDrafts: false })).catch(() => []);
}

export async function getCachedLearningChapters(
  moduleId?: string
): Promise<LearningChapter[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("learn");
  return withDbRetry(() =>
    getLearningChapters({ moduleId, includeDrafts: false })
  ).catch(() => []);
}

export async function getCachedLearningVisuals(): Promise<LearningVisual[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("learn");
  return withDbRetry(() => getLearningVisuals()).catch(() => []);
}

export async function getCachedPublishedArticleCards(
  category: string,
  query: string,
  limit: number,
  offset = 0
): Promise<Article[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  cacheTag("articles");
  return withDbRetry(() =>
    getPublishedArticleCards({ category, query, limit, offset })
  );
}

export async function getCachedPublishedCategoryCounts(): Promise<
  Array<[string, number]>
> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  cacheTag("articles");
  return withDbRetry(() => getPublishedCategoryCounts()).catch(() => []);
}

export async function getCachedTopViewedArticleSlugs(
  days: number,
  limit: number
): Promise<Array<{ slug: string; views: number }>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  cacheTag("analytics-top");
  return withTimeout(getTopViewedArticleSlugs(days, limit), 2000, []);
}

export async function getCachedArticleBySlug(
  slug: string
): Promise<Article | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 900 });
  cacheTag("articles", `article-${slug}`);
  return withDbRetry(() => getArticleBySlug(slug));
}

export async function getCachedArticleNeighbors(
  currentId: string,
  refIso: string
): Promise<{ prev: Article | null; next: Article | null }> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 900 });
  cacheTag("articles");
  return withDbRetry(() => getPublishedArticleNeighbors(currentId, refIso)).catch(
    () => ({ prev: null, next: null })
  );
}

export async function getCachedMarketQuotes() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  cacheTag("markets");
  return withTimeout(getMarketQuotes(), 2500, {
    quotes: [],
    hasLiveCrypto: false,
    hasLiveStocks: false,
    updatedAt: new Date(0).toISOString(),
  });
}

export async function getCachedNseLiveSnapshot(): Promise<NseLiveSnapshot> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 600 });
  cacheTag("markets-nse");
  return withTimeout(getNseLiveSnapshot(), 2500, EMPTY_NSE_FALLBACK);
}

export async function getCachedBseLiveSnapshot(): Promise<BseLiveMovers> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 600 });
  cacheTag("markets-bse");
  return withTimeout(getBseLiveSnapshot(), 4500, {
    gainers: [],
    losers: [],
    mostActive: [],
    high52: [],
    low52: [],
    updatedAt: new Date(0).toISOString(),
  });
}

export async function getCachedCryptoMarketData(): Promise<CryptoCoinRow[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 600 });
  cacheTag("markets-crypto");
  return withTimeout(getCryptoMarketData(), 4000, []);
}

export async function getCachedForexMarketData() {
  "use cache";
  cacheLife({ stale: 120, revalidate: 300, expire: 1800 });
  cacheTag("markets-forex");
  return withTimeout(getForexMarketData(), 3500, {
    inrRates: { INR: 1, USD: 84.9, EUR: 89.2, GBP: 106.8, AED: 23.1, SGD: 62.6 },
    pairs: [],
    updatedAt: new Date(0).toISOString(),
  });
}

export async function getCachedStockFundamentals(
  symbol: string,
  exchange: "NSE" | "BSE" = "NSE"
): Promise<StockFundamentals | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 43200 });
  cacheTag("fundamentals", `fund-${symbol.toUpperCase()}`);
  return withTimeout(getStockFundamentals(symbol, exchange), 4500, null);
}

export async function getCachedMutualFundAnalysis(
  code: number
): Promise<MutualFundAnalysis | null> {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 43200, expire: 86400 });
  cacheTag("mutual-funds", `mf-${code}`);
  return withTimeout(getMutualFundAnalysis(code), 8000, null);
}

/**
 * Slim card projection for homepage Client Components (drops unused fields like
 * summary, subtitle, tags, authorLabel, sections, etc. to shrink RSC payload).
 */
export interface CompactHomeCard {
  id: string;
  slug: string;
  title: string;
  category: Article["category"];
  categories?: Article["categories"];
  tickers: string[];
  imageUrl: string;
  imageAlt: string;
  readTimeMinutes: number;
  publishedAt?: string;
  createdAt: string;
  viewCount?: number;
}

export function toCompactHomeCard(a: Article): CompactHomeCard {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    category: a.category,
    categories: a.categories && a.categories.length > 0 ? a.categories : undefined,
    tickers: a.tickers && a.tickers.length > 0 ? a.tickers : [],
    imageUrl: a.imageUrl,
    imageAlt: a.imageAlt,
    readTimeMinutes: a.readTimeMinutes,
    publishedAt: a.publishedAt ?? undefined,
    createdAt: a.createdAt,
    viewCount: a.viewCount ?? 0,
  };
}
