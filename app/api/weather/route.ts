import { NextResponse } from "next/server";

interface WeatherPayload {
  city: string;
  tempC: number;
  condition: string;
  code: number;
  updatedAt: string;
}

interface GeoResult {
  city: string;
  lat: number;
  lon: number;
}

const weatherCache = new Map<string, { data: WeatherPayload; fetchedAt: number }>();
const geoCache = new Map<string, { data: GeoResult; fetchedAt: number }>();
const WEATHER_TTL_MS = 15 * 60_000; // 15 minutes
const GEO_TTL_MS = 60 * 60_000; // 1 hour

function describeWmo(code: number): string {
  if (code === 0) return "Clear";
  if (code <= 3) return "Cloudy";
  if (code <= 48) return "Haze";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  return "Storm";
}

function isPrivateOrLocalIp(ip: string): boolean {
  if (!ip) return true;
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    ip.startsWith("172.16.") ||
    ip.startsWith("::ffff:127.") ||
    ip.toLowerCase() === "localhost"
  );
}

async function resolveGeoFromRequest(request: Request): Promise<GeoResult> {
  // 1. Vercel Edge geolocation headers (instant 0ms in production, no API call!)
  const vCity = request.headers.get("x-vercel-ip-city");
  const vLat = Number(request.headers.get("x-vercel-ip-latitude"));
  const vLon = Number(request.headers.get("x-vercel-ip-longitude"));
  if (vCity && Number.isFinite(vLat) && Number.isFinite(vLon)) {
    return {
      city: decodeURIComponent(vCity),
      lat: vLat,
      lon: vLon,
    };
  }

  // 2. Determine client IP (on localhost, call ipwho.is/ without IP to resolve ISP location)
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "";
  const realIp = request.headers.get("x-real-ip")?.trim() || "";
  const clientIp = forwarded || realIp;
  const lookupKey = isPrivateOrLocalIp(clientIp) ? "__self__" : clientIp;

  const cached = geoCache.get(lookupKey);
  if (cached && Date.now() - cached.fetchedAt < GEO_TTL_MS) {
    return cached.data;
  }

  try {
    const endpoint =
      lookupKey === "__self__"
        ? "https://ipwho.is/"
        : `https://ipwho.is/${encodeURIComponent(lookupKey)}`;
    const res = await fetch(endpoint, {
      signal: AbortSignal.timeout(3500),
      cache: "no-store",
    });
    if (res.ok) {
      const json = (await res.json()) as {
        success?: boolean;
        city?: string;
        latitude?: number;
        longitude?: number;
      };
      if (
        json.success &&
        json.city &&
        typeof json.latitude === "number" &&
        typeof json.longitude === "number"
      ) {
        const result: GeoResult = {
          city: json.city,
          lat: json.latitude,
          lon: json.longitude,
        };
        geoCache.set(lookupKey, { data: result, fetchedAt: Date.now() });
        return result;
      }
    }
  } catch {
    // Fallback below
  }

  return { city: "Mumbai", lat: 19.076, lon: 72.8777 };
}

export async function GET(request: Request) {
  const geo = await resolveGeoFromRequest(request);
  const cacheKey = `${geo.lat.toFixed(2)},${geo.lon.toFixed(2)}`;

  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < WEATHER_TTL_MS) {
    return NextResponse.json(cached.data, {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    });
  }

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${geo.lat.toFixed(
        3
      )}&longitude=${geo.lon.toFixed(
        3
      )}&current=temperature_2m,weather_code&timezone=Asia%2FKolkata`,
      { signal: AbortSignal.timeout(4000), cache: "no-store" }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as {
      current?: { temperature_2m?: number; weather_code?: number };
    };
    const tempC = Math.round(Number(json.current?.temperature_2m ?? 28));
    const code = Number(json.current?.weather_code ?? 0);
    const payload: WeatherPayload = {
      city: geo.city,
      tempC,
      condition: describeWmo(code),
      code,
      updatedAt: new Date().toISOString(),
    };
    weatherCache.set(cacheKey, { data: payload, fetchedAt: Date.now() });
    return NextResponse.json(payload, {
      headers: { "Cache-Control": "private, no-store, max-age=0" },
    });
  } catch {
    if (cached) {
      return NextResponse.json(cached.data, {
        headers: { "Cache-Control": "private, no-store, max-age=0" },
      });
    }
    return NextResponse.json(
      { city: geo.city, tempC: null, condition: "", code: 0, updatedAt: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": "private, no-store, max-age=0" } }
    );
  }
}
