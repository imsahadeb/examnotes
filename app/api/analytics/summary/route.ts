import { NextResponse } from "next/server";
import { getCachedSummary, setCachedSummary } from "@/lib/analytics";
import { ensureDatabase } from "@/lib/pg";
import { extractArticleSlugFromPath } from "@/lib/routes";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const pathParam = url.searchParams.get("path")?.trim() || "";

  try {
    let base = getCachedSummary();
    const pool = await ensureDatabase();

    if (!base) {
      const [statsRes, activeRes] = await Promise.all([
        pool.query<{ total_visits: string; total_pageviews: string }>(
          `SELECT total_visits, total_pageviews FROM site_stats WHERE id = 'global' LIMIT 1`
        ),
        pool.query<{ active: number }>(
          `SELECT count(*)::int AS active
           FROM visitor_sessions
           WHERE last_seen_at >= NOW() - INTERVAL '2 minutes'`
        ),
      ]);

      base = {
        totalVisits: Number(statsRes.rows[0]?.total_visits ?? 0),
        totalPageviews: Number(statsRes.rows[0]?.total_pageviews ?? 0),
        activeNow: activeRes.rows[0]?.active ?? 0,
      };
      setCachedSummary(base);
    }

    let pageViews: number | undefined;
    let readingNow: number | undefined;
    if (pathParam && pathParam.startsWith("/")) {
      const cleanPath = pathParam.slice(0, 240);
      const articleSlug = extractArticleSlugFromPath(cleanPath);
      const legacyPath = articleSlug ? `/articles/${articleSlug}` : null;
      const slugPattern = articleSlug ? `/article/%/${articleSlug}` : null;

      const [pvRes, rnRes] = articleSlug
        ? await Promise.all([
            pool.query<{ n: number }>(
              `SELECT count(DISTINCT session_id)::int AS n
               FROM visitor_events
               WHERE event_type = 'pageview'
                 AND (path = $1 OR path = $2 OR path LIKE $3)`,
              [cleanPath, legacyPath, slugPattern]
            ),
            pool.query<{ n: number }>(
              `SELECT count(*)::int AS n
               FROM visitor_sessions
               WHERE (last_path = $1 OR last_path = $2 OR last_path LIKE $3)
                 AND last_seen_at >= NOW() - INTERVAL '2 minutes'`,
              [cleanPath, legacyPath, slugPattern]
            ),
          ])
        : await Promise.all([
            pool.query<{ n: number }>(
              `SELECT count(DISTINCT session_id)::int AS n
               FROM visitor_events
               WHERE event_type = 'pageview' AND path = $1`,
              [cleanPath]
            ),
            pool.query<{ n: number }>(
              `SELECT count(*)::int AS n
               FROM visitor_sessions
               WHERE last_path = $1 AND last_seen_at >= NOW() - INTERVAL '2 minutes'`,
              [cleanPath]
            ),
          ]);
      pageViews = pvRes.rows[0]?.n ?? 0;
      readingNow = rnRes.rows[0]?.n ?? 0;
    }

    return NextResponse.json(
      pageViews !== undefined ? { ...base, pageViews, readingNow } : base,
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      {
        totalVisits: 0,
        totalPageviews: 0,
        activeNow: 0,
        ...(pathParam ? { pageViews: 0, readingNow: 0 } : {}),
      },
      { status: 200 }
    );
  }
}
