import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/db";
import { getMarketQuotes } from "@/lib/markets";
import { searchAllIndianStocks } from "@/lib/stock-search";
import { INSTRUMENTS, symbolToSlug } from "@/lib/tradingview";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = (searchParams.get("q") || "").trim();
  const q = raw.toLowerCase();

  if (q.length < 2) {
    return NextResponse.json({
      query: raw,
      instruments: [],
      articles: [],
      tags: [],
    });
  }

  const [articles, marketData, nseStockHits] = await Promise.all([
    getPublishedArticles({ query: raw, limit: 6 }),
    getMarketQuotes(),
    searchAllIndianStocks(raw, 6),
  ]);

  // Curated non-stock instruments (Indices, Commodities, Currencies, Crypto)
  const nonStockMatches = INSTRUMENTS.filter(
    (inst) =>
      inst.assetClass !== "Stocks" &&
      (inst.symbol.toLowerCase().includes(q) ||
        inst.name.toLowerCase().includes(q) ||
        (inst.exchange ?? "").toLowerCase() === q)
  )
    .slice(0, 3)
    .map((inst) => {
      const live = marketData.quotes.find(
        (m) => m.symbol.toUpperCase() === inst.symbol.toUpperCase()
      );
      return {
        symbol: inst.symbol,
        slug: symbolToSlug(inst.symbol),
        name: inst.name,
        assetClass: inst.assetClass,
        currency: inst.currency,
        price: live?.price ?? null,
        changePercent: live?.changePercent ?? null,
      };
    });

  // Deduplicate and show up to 6 instruments (prioritizing live NSE stock matches)
  const seen = new Set<string>();
  const instruments = [...nonStockMatches, ...nseStockHits]
    .filter((item) => {
      const key = item.symbol.toUpperCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 6);

  const tagSet = new Set<string>();
  for (const art of articles) {
    for (const tag of art.tags ?? []) {
      if (tag.toLowerCase().includes(q) && tagSet.size < 5) {
        tagSet.add(tag);
      }
    }
  }

  return NextResponse.json({
    query: raw,
    instruments,
    articles: articles.map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.title,
      category: a.category,
      imageUrl: a.imageUrl,
      imageAlt: a.imageAlt,
      readTimeMinutes: a.readTimeMinutes,
    })),
    tags: Array.from(tagSet),
  });
}
