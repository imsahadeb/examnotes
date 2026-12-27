import { NextResponse } from "next/server";
import { getPublishedArticleCards, getSettings } from "@/lib/db";
import { getArticlePath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const siteUrl = getSiteUrl();
  const [settings, cards] = await Promise.all([
    getSettings().catch(() => ({ siteName: "InvestingRadar" })),
    getPublishedArticleCards({ limit: 100 }).catch(() => []),
  ]);

  const cutoff = Date.now() - 1000 * 60 * 60 * 48; // Google News 48-hour window
  const recent = cards.filter((a) => {
    const dt = new Date(a.publishedAt ?? a.createdAt).getTime();
    return Number.isFinite(dt) && dt >= cutoff;
  });

  const pubName = escapeXml(settings.siteName || "InvestingRadar");
  const urls = recent
    .map((a) => {
      const pubDate = new Date(a.publishedAt ?? a.createdAt).toISOString();
      const loc = `${siteUrl}${getArticlePath(a.category, a.slug)}`;
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${pubName}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${escapeXml(a.title)}</news:title>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
