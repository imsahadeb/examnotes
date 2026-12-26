import type { MetadataRoute } from "next";
import { getAuthors, getPublishedArticles, getSitePages } from "@/lib/db";
import { getPublicPagePath } from "@/lib/default-pages";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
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
      url: `${siteUrl}/authors`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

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

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [...homeRoute, ...cmsRoutes, ...authorRoutes, ...articleRoutes];
}
