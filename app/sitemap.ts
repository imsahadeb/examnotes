import type { MetadataRoute } from "next";
import { getAuthors, getPublishedArticles, getSitePages } from "@/lib/db";
import { getPublicPagePath } from "@/lib/default-pages";
import { getArticlePath, getCategoryPath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";
import { NEWS_CATEGORIES } from "@/lib/types";

const CORE_MARKET_SLUGS = [
  "NIFTY",
  "SENSEX",
  "BANKNIFTY",
  "FINNIFTY",
  "NIFTYIT",
  "NIFTYMID50",
  "SPX",
  "IXIC",
  "DJI",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [articles, pages, authors] = await Promise.all([
    getPublishedArticles(),
    getSitePages({ includeDrafts: false }).catch(() => []),
    getAuthors().catch(() => []),
  ]);

  const homeRoute: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${siteUrl}/markets`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    ...[
      "/markets/stocks",
      "/markets/indices",
      "/markets/crypto",
      "/markets/ipo",
      "/markets/forex",
      "/mutual-funds",
      "/personal-finance",
      "/brokers",
    ].map(
      (path) => ({
        url: `${siteUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: "hourly" as const,
        priority: 0.85,
      })
    ),
    {
      url: `${siteUrl}/authors`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  const marketRoutes: MetadataRoute.Sitemap = CORE_MARKET_SLUGS.map((sym) => ({
    url: `${siteUrl}/markets/${sym}`,
    lastModified: new Date(),
    changeFrequency: "hourly" as const,
    priority: 0.7,
  }));

  const cmsRoutes: MetadataRoute.Sitemap =
    pages.length > 0
      ? pages.map((pg) => ({
          url: `${siteUrl}${getPublicPagePath(pg.slug)}`,
          lastModified: new Date(pg.updatedAt),
          changeFrequency: "monthly",
          priority: 0.6,
        }))
      : [
          "/about",
          "/editorial-policy",
          "/disclaimer",
          "/privacy-policy",
          "/terms",
          "/contact",
        ].map((route) => ({
          url: `${siteUrl}${route}`,
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.6,
        }));

  const authorRoutes: MetadataRoute.Sitemap = authors.map((a) => ({
    url: `${siteUrl}/authors/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = NEWS_CATEGORIES.map((cat) => ({
    url: `${siteUrl}${getCategoryPath(cat)}`,
    lastModified: new Date(),
    changeFrequency: "hourly" as const,
    priority: 0.85,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}${getArticlePath(article.category, article.slug)}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [...homeRoute, ...categoryRoutes, ...marketRoutes, ...cmsRoutes, ...authorRoutes, ...articleRoutes];
}
