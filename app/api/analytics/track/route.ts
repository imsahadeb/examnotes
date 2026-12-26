import { NextResponse } from "next/server";
import { z } from "zod";
import {
  cleanReferrer,
  extractClientIp,
  hashIpDaily,
  invalidateAnalyticsSummaryCache,
  isBotUserAgent,
  maskIp,
  maybePruneOldAnalytics,
  parseUserAgent,
  resolveGeoFromRequest,
} from "@/lib/analytics";
import { ensureDatabase } from "@/lib/pg";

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

    // Check if session already exists (fast PK lookup)
    const existing = await pool.query<{ exists: boolean }>(
      `SELECT TRUE AS exists FROM visitor_sessions WHERE session_id = $1 LIMIT 1`,
      [sessionId]
    );
    const isNewSession = (existing.rowCount ?? 0) === 0;

    if (isNewSession) {
      const geo = await resolveGeoFromRequest(request, ip);
      await pool.query(
        `INSERT INTO visitor_sessions
           (session_id, masked_ip, ip_hash, city, region, country, device_type, os, browser, referrer, entry_path, last_path, page_count, started_at, last_seen_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$11,1,NOW(),NOW())
         ON CONFLICT (session_id) DO UPDATE SET
           last_path = EXCLUDED.last_path,
           page_count = visitor_sessions.page_count + 1,
           last_seen_at = NOW()`,
        [
          sessionId,
          masked,
          ipHash,
          geo.city,
          geo.region,
          geo.country,
          deviceType,
          os,
          browser,
          ref,
          cleanPath,
        ]
      );
      await pool.query(
        `INSERT INTO site_stats (id, total_visits, total_pageviews, updated_at)
         VALUES ('global', 1, 1, NOW())
         ON CONFLICT (id) DO UPDATE SET
           total_visits = site_stats.total_visits + 1,
           total_pageviews = site_stats.total_pageviews + 1,
           updated_at = NOW()`
      );
    } else {
      await pool.query(
        `UPDATE visitor_sessions
         SET last_path = $2,
             page_count = CASE WHEN $3 = 'pageview' THEN page_count + 1 ELSE page_count END,
             last_seen_at = NOW()
         WHERE session_id = $1`,
        [sessionId, cleanPath, type]
      );
      if (type === "pageview") {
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

    // Opportunistic hourly retention cleanup (30-day rolling window)
    invalidateAnalyticsSummaryCache();
    void maybePruneOldAnalytics();

    return NextResponse.json({ ok: true });
  } catch {
    // Tracking must never surface errors to visitors
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
