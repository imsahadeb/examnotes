import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getSecret } from "@/lib/llm-store";
import { ensureDatabase } from "@/lib/pg";

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "all"; // live | today | all
  const sessionIdFilter = url.searchParams.get("sessionId")?.trim() || "";

  const pool = await ensureDatabase();

  // Optional single-session event journey lookup
  if (sessionIdFilter) {
    const eventsRes = await pool.query<{
      id: string;
      event_type: string;
      path: string;
      search_query: string | null;
      created_at: string;
    }>(
      `SELECT id, event_type, path, search_query, created_at
       FROM visitor_events
       WHERE session_id = $1
       ORDER BY created_at ASC
       LIMIT 100`,
      [sessionIdFilter]
    );
    return NextResponse.json(
      {
        events: eventsRes.rows.map((e) => ({
          id: e.id,
          type: e.event_type,
          path: e.path,
          searchQuery: e.search_query,
          createdAt: e.created_at,
        })),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const whereClause =
    scope === "live"
      ? `WHERE last_seen_at >= NOW() - INTERVAL '2 minutes'`
      : scope === "today"
      ? `WHERE started_at >= date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata'`
      : ``;

  const [
    statsRes,
    summaryRes,
    sessionsRes,
    dailyRes,
    topPagesRes,
    topSearchesRes,
    devicesRes,
    countriesRes,
    googleMapsApiKey,
  ] = await Promise.all([
    pool.query<{ total_visits: string; total_pageviews: string }>(
      `SELECT total_visits, total_pageviews FROM site_stats WHERE id = 'global' LIMIT 1`
    ),
    pool.query<{
      active_now: number;
      visits_today: number;
      unique_today: number;
      pageviews_today: number;
    }>(`
      SELECT
        count(*) FILTER (WHERE last_seen_at >= NOW() - INTERVAL '2 minutes')::int AS active_now,
        count(*) FILTER (WHERE started_at >= date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')::int AS visits_today,
        count(DISTINCT ip_hash) FILTER (WHERE started_at >= date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')::int AS unique_today,
        COALESCE(sum(page_count) FILTER (WHERE started_at >= date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata'), 0)::int AS pageviews_today
      FROM visitor_sessions
    `),
    pool.query<{
      session_id: string;
      masked_ip: string;
      city: string;
      region: string;
      country: string;
      latitude: number | null;
      longitude: number | null;
      device_type: string;
      os: string;
      browser: string;
      referrer: string;
      entry_path: string;
      last_path: string;
      page_count: number;
      started_at: string;
      last_seen_at: string;
      is_active: boolean;
      last_search: string | null;
    }>(`
      SELECT
        s.session_id,
        s.masked_ip,
        s.city,
        s.region,
        s.country,
        s.latitude,
        s.longitude,
        s.device_type,
        s.os,
        s.browser,
        s.referrer,
        s.entry_path,
        s.last_path,
        s.page_count,
        s.started_at,
        s.last_seen_at,
        (s.last_seen_at >= NOW() - INTERVAL '2 minutes') AS is_active,
        (
          SELECT e.search_query
          FROM visitor_events e
          WHERE e.session_id = s.session_id AND e.event_type = 'search' AND e.search_query IS NOT NULL
          ORDER BY e.created_at DESC
          LIMIT 1
        ) AS last_search
      FROM visitor_sessions s
      ${whereClause}
      ORDER BY s.last_seen_at DESC
      LIMIT 100
    `),
    pool.query<{ day: string; visits: number; pageviews: number }>(`
      SELECT
        to_char(started_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS day,
        count(*)::int AS visits,
        COALESCE(sum(page_count), 0)::int AS pageviews
      FROM visitor_sessions
      WHERE started_at >= NOW() - INTERVAL '14 days'
      GROUP BY 1
      ORDER BY 1 ASC
    `),
    pool.query<{ path: string; views: number; sessions: number }>(`
      SELECT
        path,
        count(DISTINCT session_id)::int AS sessions,
        count(*)::int AS views
      FROM visitor_events
      WHERE event_type = 'pageview' AND created_at >= NOW() - INTERVAL '7 days'
      GROUP BY path
      ORDER BY sessions DESC, views DESC
      LIMIT 10
    `),
    pool.query<{ query: string; count: number }>(`
      SELECT
        LOWER(TRIM(search_query)) AS query,
        count(*)::int AS count
      FROM visitor_events
      WHERE event_type = 'search' AND search_query IS NOT NULL AND TRIM(search_query) <> ''
        AND created_at >= NOW() - INTERVAL '30 days'
      GROUP BY 1
      ORDER BY count DESC
      LIMIT 10
    `),
    pool.query<{ device: string; count: number }>(`
      SELECT device_type AS device, count(*)::int AS count
      FROM visitor_sessions
      GROUP BY device_type
      ORDER BY count DESC
    `),
    pool.query<{ country: string; count: number }>(`
      SELECT COALESCE(NULLIF(country, ''), 'Unknown') AS country, count(*)::int AS count
      FROM visitor_sessions
      GROUP BY 1
      ORDER BY count DESC
      LIMIT 8
    `),
    getSecret("google_maps_api_key").catch(() => ""),
  ]);

  const s = summaryRes.rows[0];
  return NextResponse.json(
    {
      googleMapsApiKey: googleMapsApiKey || "",
      kpis: {
        totalVisits: Number(statsRes.rows[0]?.total_visits ?? 0),
        totalPageviews: Number(statsRes.rows[0]?.total_pageviews ?? 0),
        activeNow: s?.active_now ?? 0,
        visitsToday: s?.visits_today ?? 0,
        uniqueToday: s?.unique_today ?? 0,
        pageviewsToday: s?.pageviews_today ?? 0,
      },
      sessions: sessionsRes.rows.map((r) => ({
        sessionId: r.session_id,
        maskedIp: r.masked_ip,
        city: r.city,
        region: r.region,
        country: r.country,
        lat: r.latitude !== null && r.latitude !== undefined ? Number(r.latitude) : null,
        lon: r.longitude !== null && r.longitude !== undefined ? Number(r.longitude) : null,
        deviceType: r.device_type,
        os: r.os,
        browser: r.browser,
        referrer: r.referrer,
        entryPath: r.entry_path,
        lastPath: r.last_path,
        pageCount: r.page_count,
        startedAt: r.started_at,
        lastSeenAt: r.last_seen_at,
        isActive: r.is_active,
        lastSearch: r.last_search,
      })),
      daily: dailyRes.rows,
      topPages: topPagesRes.rows,
      topSearches: topSearchesRes.rows,
      devices: devicesRes.rows,
      countries: countriesRes.rows,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
