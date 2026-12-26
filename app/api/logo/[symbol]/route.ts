import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const svgCache = new Map<string, { body: ArrayBuffer | null; cachedAt: number }>();
const TTL_FOUND_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const TTL_MISS_MS = 1000 * 60 * 30; // 30 mins

async function lookupTradingViewLogoid(symbol: string): Promise<string | null> {
  const normalized = symbol.replace(/-/g, "_").toUpperCase();
  const candidates = [normalized, symbol.replace(/-/g, " ").toUpperCase()];

  for (const query of candidates) {
    try {
      const res = await fetch(
        `https://symbol-search.tradingview.com/symbol_search/v3/?text=${encodeURIComponent(
          query
        )}&exchange=NSE&hl=0&lang=en&search_type=stocks`,
        {
          headers: {
            "User-Agent": "Mozilla/5.0",
            Origin: "https://www.tradingview.com",
            Referer: "https://www.tradingview.com/",
          },
          signal: AbortSignal.timeout(4500),
          cache: "no-store",
        }
      );
      if (!res.ok) continue;
      const json = (await res.json()) as {
        symbols?: Array<{ symbol?: string; logoid?: string }>;
      };
      const list = json.symbols ?? [];
      const exact =
        list.find((item) => {
          const s = (item.symbol || "").toUpperCase();
          return s === normalized || s === symbol.toUpperCase();
        }) ?? list[0];
      if (exact?.logoid) return exact.logoid;
    } catch {
      // Try next variant
    }
  }
  return null;
}

const BADGE_PALETTE = [
  "#0f3d7a",
  "#b91c1c",
  "#047857",
  "#6d28d9",
  "#0369a1",
  "#b45309",
  "#334155",
];

function buildFallbackMonogramSvg(symbol: string): ArrayBuffer {
  const letters = symbol.replace(/[^A-Z0-9]/g, "").slice(0, 2) || "MK";
  let sum = 0;
  for (let i = 0; i < symbol.length; i++) sum += symbol.charCodeAt(i);
  const bg = BADGE_PALETTE[sum % BADGE_PALETTE.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="32" fill="${bg}"/><text x="32" y="33" text-anchor="middle" dominant-baseline="central" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="-0.5">${letters}</text></svg>`;
  return new TextEncoder().encode(svg).buffer;
}

function monogramResponse(symbol: string): NextResponse {
  return new NextResponse(buildFallbackMonogramSvg(symbol), {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ symbol: string }> }
) {
  const { symbol: raw } = await context.params;
  const clean = decodeURIComponent(raw)
    .replace(/[^a-zA-Z0-9._-]/g, "")
    .toUpperCase()
    .slice(0, 24);

  if (!clean) {
    return new NextResponse(null, { status: 400 });
  }

  // 1. Check in-memory cache
  const cached = svgCache.get(clean);
  if (cached) {
    const ttl = cached.body ? TTL_FOUND_MS : TTL_MISS_MS;
    if (Date.now() - cached.cachedAt < ttl) {
      if (!cached.body) return monogramResponse(clean);
      return new NextResponse(cached.body, {
        headers: {
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Cache-Control": "public, max-age=604800, immutable",
        },
      });
    }
  }

  // 2. Check local public/logos/<SYMBOL>.svg
  try {
    const localPath = path.join(process.cwd(), "public", "logos", `${clean}.svg`);
    const buf = await fs.readFile(localPath);
    const arr = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    svgCache.set(clean, { body: arr, cachedAt: Date.now() });
    return new NextResponse(arr, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=604800, immutable",
      },
    });
  } catch {
    // Fall through to TradingView dynamic lookup
  }

  // 3. Look up official TradingView logoid and fetch crisp SVG
  const logoid = await lookupTradingViewLogoid(clean);
  if (!logoid) {
    svgCache.set(clean, { body: null, cachedAt: Date.now() });
    return monogramResponse(clean);
  }

  try {
    const svgRes = await fetch(
      `https://s3-symbol-logo.tradingview.com/${logoid}.svg`,
      { signal: AbortSignal.timeout(4500), cache: "no-store" }
    );
    if (!svgRes.ok) {
      svgCache.set(clean, { body: null, cachedAt: Date.now() });
      return monogramResponse(clean);
    }
    const body = await svgRes.arrayBuffer();
    svgCache.set(clean, { body, cachedAt: Date.now() });
    return new NextResponse(body, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=604800, immutable",
      },
    });
  } catch {
    return monogramResponse(clean);
  }
}
