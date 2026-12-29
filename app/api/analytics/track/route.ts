import { NextResponse } from "next/server";
import { z } from "zod";
import {
  cleanReferrer,
  extractClientIp,
  hashIpDaily,
  isBotUserAgent,
  maskIp,
  maybePruneOldAnalytics,
  parseUserAgent,
  resolveGeoFromRequest,
} from "@/lib/analytics";
import { ensureDatabase } from "@/lib/pg";
import { extractArticleSlugFromPath } from "@/lib/routes";

const TrackSchema = z.object({
  sessionId: z.string().min(8).max(80),
  type: z.enum(["pageview", "search", "heartbeat"]).default("pageview"),
  path: z.string().min(1).max(240).default("/"),
  searchQuery: z.string().max(120).optional(),
  referrer: z.string().max(300).optional(),
});

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") || "";
  if (isBotUserAgent(ua)) {
    return NextResponse.json({ ok: true, skipped: "bot" });
  }

  let body: unknown;
  try {
    const raw = await request.text();
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = TrackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { sessionId, type, path, searchQuery, referrer } = parsed.data;
  const cleanPath = path.startsWith("/") ? path.slice(0, 240) : `/${path.slice(0, 239)}`;

  // Never track admin dashboard or API traffic
  if (cleanPath.startsWith("/admin") || cleanPath.startsWith("/api")) {
    return NextResponse.json({ ok: true, skipped: "internal" });
  }

  try {
    const pool = await ensureDatabase();

    if (type === "heartbeat") {
      await pool.query(
        `UPDATE visitor_sessions SET last_seen_at = NOW(), last_path = $2 WHERE session_id = $1`,
        [sessionId, cleanPath]
      );
      return NextResponse.json({ ok: true });
    }

    const ip = extractClientIp(request);
    const masked = maskIp(ip);
    const ipHash = hashIpDaily(ip);
    const { deviceType, os, browser } = parseUserAgent(ua);
    const ref = cleanReferrer(referrer || "");

    // Single upsert replaces the separate SELECT + INSERT roundtrip
    const hasVercelGeo = Boolean(
      request.headers.get("x-vercel-ip-country")?.trim() ||
        request.headers.get("x-vercel-ip-city")?.trim()
    );
    const geo = hasVercelGeo
      ? await resolveGeoFromRequest(request, ip)
      : { city: "", region: "", country: "", lat: null, lon: null };

    const upsertRes = await pool.query<{ is_new: boolean }>(
      `INSERT INTO visitor_sessions
         (session_id, masked_ip, ip_hash, city, region, country, latitude, longitude, device_type, os, browser, referrer, entry_path, last_path, page_count, started_at, last_seen_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$13,1,NOW(),NOW())
       ON CONFLICT (session_id) DO UPDATE SET
         last_path = EXCLUDED.last_path,
         city = COALESCE(NULLIF(visitor_sessions.city, ''), EXCLUDED.city),
         region = COALESCE(NULLIF(visitor_sessions.region, ''), EXCLUDED.region),
         country = COALESCE(NULLIF(visitor_sessions.country, ''), EXCLUDED.country),
         latitude = COALESCE(visitor_sessions.latitude, EXCLUDED.latitude),
         longitude = COALESCE(visitor_sessions.longitude, EXCLUDED.longitude),
         last_seen_at = NOW()
       RETURNING (xmax = 0) AS is_new`,
      [
        sessionId,
        masked,
        ipHash,
        geo.city,
        geo.region,
        geo.country,
        geo.lat,
        geo.lon,
        deviceType,
        os,
        browser,
        ref,
        cleanPath,
      ]
    );
    const isNewSession = Boolean(upsertRes.rows[0]?.is_new);

    if (isNewSession) {
      await pool.query(
        `INSERT INTO site_stats (id, total_visits, total_pageviews, updated_at)
         VALUES ('global', 1, 1, NOW())
         ON CONFLICT (id) DO UPDATE SET
           total_visits = site_stats.total_visits + 1,
           total_pageviews = site_stats.total_pageviews + 1,
           updated_at = NOW()`
      );
      if (!hasVercelGeo) {
        const fallbackGeo = await resolveGeoFromRequest(request, ip).catch(() => null);
        if (fallbackGeo && (fallbackGeo.country || fallbackGeo.city)) {
          await pool.query(
            `UPDATE visitor_sessions
             SET city = $2, region = $3, country = $4, latitude = $5, longitude = $6
             WHERE session_id = $1`,
            [
              sessionId,
              fallbackGeo.city,
              fallbackGeo.region,
              fallbackGeo.country,
              fallbackGeo.lat,
              fallbackGeo.lon,
            ]
          );
        }
      }
    } else if (type === "pageview") {
      // Unique page per session: log EVERY event below, but only increment page_count / total_pageviews
      // the FIRST time this session visits this page/article.
      const articleSlug = extractArticleSlugFromPath(cleanPath);
      const dupRes = articleSlug
        ? await pool.query<{ exists: boolean }>(
            `SELECT TRUE AS exists FROM visitor_events
             WHERE session_id = $1 AND event_type = 'pageview'
               AND (path = $2 OR path = $3 OR path LIKE $4)
             LIMIT 1`,
            [
              sessionId,
              cleanPath,
              `/articles/${articleSlug}`,
              `/article/%/${articleSlug}`,
            ]
          )
        : await pool.query<{ exists: boolean }>(
            `SELECT TRUE AS exists FROM visitor_events
             WHERE session_id = $1 AND event_type = 'pageview' AND path = $2
             LIMIT 1`,
            [sessionId, cleanPath]
          );
      const isUniquePageview = (dupRes.rowCount ?? 0) === 0;

      if (isUniquePageview) {
        await pool.query(
          `UPDATE visitor_sessions SET page_count = page_count + 1 WHERE session_id = $1`,
          [sessionId]
        );
        await pool.query(
          `UPDATE site_stats
           SET total_pageviews = total_pageviews + 1, updated_at = NOW()
           WHERE id = 'global'`
        );
      }
    }

    const cleanSearch = searchQuery?.trim().slice(0, 120) || null;
    await pool.query(
      `INSERT INTO visitor_events (session_id, event_type, path, search_query)
       VALUES ($1, $2, $3, $4)`,
      [sessionId, type, cleanPath, cleanSearch]
    );

    // Opportunistic hourly retention cleanup (30-day rolling window).
    // Leave summary cache intact so its 60s TTL prevents query thrashing.
    void maybePruneOldAnalytics();

    return NextResponse.json({ ok: true });
  } catch {
    // Tracking must never surface errors to visitors
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
