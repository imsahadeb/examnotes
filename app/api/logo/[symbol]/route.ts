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
      if (!cached.body) return new NextResponse(null, { status: 404 });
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
    return new NextResponse(null, {
      status: 404,
      headers: { "Cache-Control": "public, max-age=1800" },
    });
  }

  try {
    const svgRes = await fetch(
      `https://s3-symbol-logo.tradingview.com/${logoid}.svg`,
      { signal: AbortSignal.timeout(4500), cache: "no-store" }
    );
    if (!svgRes.ok) {
      svgCache.set(clean, { body: null, cachedAt: Date.now() });
      return new NextResponse(null, { status: 404 });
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
    return new NextResponse(null, { status: 502 });
  }
}
