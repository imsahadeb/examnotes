import crypto from "node:crypto";
import { ensureDatabase } from "./pg";

const BOT_RE =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|slackbot|discordbot|applebot|yandex|duckduckbot|baiduspider|semrush|ahrefs|mj12bot|curl\/|wget\/|python-requests|go-http-client|headlesschrome|lighthouse/i;

export interface ParsedUserAgent {
  deviceType: "Mobile" | "Tablet" | "Desktop";
  os: string;
  browser: string;
}

export function isBotUserAgent(ua: string): boolean {
  if (!ua || ua.trim().length < 6) return true;
  return BOT_RE.test(ua);
}

export function parseUserAgent(ua: string): ParsedUserAgent {
  const s = ua || "";

  let deviceType: ParsedUserAgent["deviceType"] = "Desktop";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(s)) {
    deviceType = "Tablet";
  } else if (/mobi|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(s)) {
    deviceType = "Mobile";
  }

  let os = "Other";
  if (/windows nt/i.test(s)) os = "Windows";
  else if (/iphone|ipad|ipod/i.test(s)) os = "iOS";
  else if (/android/i.test(s)) os = "Android";
  else if (/mac os x|macintosh/i.test(s)) os = "macOS";
  else if (/cros/i.test(s)) os = "ChromeOS";
  else if (/linux/i.test(s)) os = "Linux";

  let browser = "Other";
  if (/edg\//i.test(s)) browser = "Edge";
  else if (/opr\/|opera/i.test(s)) browser = "Opera";
  else if (/samsungbrowser/i.test(s)) browser = "Samsung";
  else if (/firefox|fxios/i.test(s)) browser = "Firefox";
  else if (/chrome|crios/i.test(s)) browser = "Chrome";
  else if (/safari/i.test(s)) browser = "Safari";

  return { deviceType, os, browser };
}

export function extractClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for") || "";
  const first = fwd.split(",")[0]?.trim() || "";
  const real = request.headers.get("x-real-ip")?.trim() || "";
  return first || real || "";
}

export function maskIp(ip: string): string {
  const trimmed = ip.trim();
  if (!trimmed) return "Unknown";
  if (trimmed === "::1" || trimmed === "127.0.0.1") return "Localhost";
  if (trimmed.includes(":")) {
    const parts = trimmed.split(":").filter(Boolean);
    return `${parts.slice(0, 3).join(":")}:xxxx`;
  }
  const octets = trimmed.split(".");
  if (octets.length === 4) {
    return `${octets[0]}.${octets[1]}.xxx.xxx`;
  }
  return "Masked";
}

export function hashIpDaily(ip: string): string {
  const day = new Date().toISOString().slice(0, 10);
  const salt =
    process.env.CREDENTIALS_ENCRYPTION_KEY?.trim() ||
    process.env.ADMIN_API_KEY?.trim() ||
    "md-analytics-salt-v1";
  return crypto
    .createHash("sha256")
    .update(`${day}:${salt}:${ip || "unknown"}`)
    .digest("hex")
    .slice(0, 32);
}

export function cleanReferrer(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Direct";
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (!host || host === "localhost" || host.endsWith("marketsdaily.live") || host.endsWith("vercel.app")) {
      return "Internal";
    }
    return host.slice(0, 80);
  } catch {
    return "Direct";
  }
}

const geoCache = new Map<string, { city: string; region: string; country: string; at: number }>();

export async function resolveGeoFromRequest(
  request: Request,
  ip: string
): Promise<{ city: string; region: string; country: string }> {
  // 1. Free zero-latency Vercel geolocation headers
  const vCountry = request.headers.get("x-vercel-ip-country")?.trim() || "";
  const vRegion = request.headers.get("x-vercel-ip-country-region")?.trim() || "";
  const vCityRaw = request.headers.get("x-vercel-ip-city")?.trim() || "";
  if (vCountry || vCityRaw) {
    let vCity = vCityRaw;
    try {
      vCity = decodeURIComponent(vCityRaw);
    } catch {
      // Keep raw city string
    }
    return {
      city: vCity || "",
      region: vRegion || "",
      country: vCountry || "",
    };
  }

  // 2. Local/non-Vercel fallback via ipwho.is (cached 1h per IP)
  const key = ip && ip !== "::1" && ip !== "127.0.0.1" ? ip : "local";
  const cached = geoCache.get(key);
  if (cached && Date.now() - cached.at < 1000 * 60 * 60) {
    return { city: cached.city, region: cached.region, country: cached.country };
  }

  try {
    const target = key === "local" ? "https://ipwho.is/" : `https://ipwho.is/${encodeURIComponent(key)}`;
    const res = await fetch(target, {
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
    if (res.ok) {
      const json = (await res.json()) as {
        success?: boolean;
        city?: string;
        region?: string;
        country?: string;
        country_code?: string;
      };
      if (json.success !== false) {
        const result = {
          city: (json.city || "").slice(0, 80),
          region: (json.region || "").slice(0, 80),
          country: (json.country_code || json.country || "").slice(0, 40),
        };
        geoCache.set(key, { ...result, at: Date.now() });
        return result;
      }
    }
  } catch {
    // Non-fatal — keep empty geo
  }

  return { city: "", region: "", country: "" };
}

let cachedSummary: {
  data: { totalVisits: number; totalPageviews: number; activeNow: number };
  at: number;
} | null = null;

export function getCachedSummary() {
  if (cachedSummary && Date.now() - cachedSummary.at < 5_000) {
    return cachedSummary.data;
  }
  return null;
}

export function setCachedSummary(data: {
  totalVisits: number;
  totalPageviews: number;
  activeNow: number;
}) {
  cachedSummary = { data, at: Date.now() };
}

export function invalidateAnalyticsSummaryCache() {
  cachedSummary = null;
}

let lastPruneAt = 0;

export async function maybePruneOldAnalytics(): Promise<void> {
  // Run at most once per hour per instance
  if (Date.now() - lastPruneAt < 1000 * 60 * 60) return;
  lastPruneAt = Date.now();
  try {
    const pool = await ensureDatabase();
    await pool.query(
      `DELETE FROM visitor_events WHERE created_at < NOW() - INTERVAL '30 days'`
    );
    await pool.query(
      `DELETE FROM visitor_sessions WHERE last_seen_at < NOW() - INTERVAL '30 days'`
    );
  } catch {
    // Non-fatal maintenance
  }
}
