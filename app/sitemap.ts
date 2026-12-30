import type { MetadataRoute } from "next";
import {
  getLearningChapters,
  getLearningModules,
  getSitePages,
} from "@/lib/db";
import { getPublicPagePath } from "@/lib/default-pages";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [pages, learnModules, learnChapters] = await Promise.all([
    getSitePages({ includeDrafts: false }).catch(() => []),
    getLearningModules({ includeDrafts: false }).catch(() => []),
    getLearningChapters({ includeDrafts: false }).catch(() => []),
  ]);

  const homeRoute: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  const cmsRoutes: MetadataRoute.Sitemap =
    pages.length > 0
      ? pages.map((pg) => ({
          url: `${siteUrl}${getPublicPagePath(pg.slug)}`,
          lastModified: new Date(pg.updatedAt),
          changeFrequency: "monthly",
          priority: 0.5,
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
          priority: 0.5,
        }));

  const modById = new Map(learnModules.map((m) => [m.id, m]));
  const learnRoutes: MetadataRoute.Sitemap = [
    ...learnModules.map((m) => ({
      url: `${siteUrl}/learn/${m.slug}`,
      lastModified: m.updatedAt ? new Date(m.updatedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...learnChapters
      .filter((c) => modById.has(c.moduleId))
      .map((c) => ({
        url: `${siteUrl}/learn/${modById.get(c.moduleId)!.slug}/${c.slug}`,
        lastModified: c.updatedAt ? new Date(c.updatedAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.9,
      })),
  ];

  return [...homeRoute, ...learnRoutes, ...cmsRoutes];
}
