import type { MetadataRoute } from "next";
import {
  getAuthors,
  getLearningChapters,
  getLearningModules,
  getPublishedArticles,
  getSitePages,
} from "@/lib/db";
import { CALCULATORS } from "@/lib/calculators";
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
  const [articles, pages, authors, learnModules, learnChapters] = await Promise.all([
    getPublishedArticles(),
    getSitePages({ includeDrafts: false }).catch(() => []),
    getAuthors().catch(() => []),
    getLearningModules({ includeDrafts: false }).catch(() => []),
    getLearningChapters({ includeDrafts: false }).catch(() => []),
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
      "/calculators",
      "/brokers",
      "/learn",
    ].map(
      (path) => ({
        url: `${siteUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: "hourly" as const,
        priority: 0.85,
      })
    ),
    ...CALCULATORS.map((calc) => ({
      url: `${siteUrl}/calculators/${calc.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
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

  const modById = new Map(learnModules.map((m) => [m.id, m]));
  const learnRoutes: MetadataRoute.Sitemap = [
    ...learnModules.map((m) => ({
      url: `${siteUrl}/learn/${m.slug}`,
      lastModified: m.updatedAt ? new Date(m.updatedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...learnChapters
      .filter((c) => modById.has(c.moduleId))
      .map((c) => ({
        url: `${siteUrl}/learn/${modById.get(c.moduleId)!.slug}/${c.slug}`,
        lastModified: c.updatedAt ? new Date(c.updatedAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
  ];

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

  return [...homeRoute, ...categoryRoutes, ...marketRoutes, ...learnRoutes, ...cmsRoutes, ...authorRoutes, ...articleRoutes];
}
