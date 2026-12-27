import fs from "node:fs/promises";
import path from "node:path";
import { getSecret } from "./llm-store";
import { ensureDatabase } from "./pg";
import type { NewsCategory } from "./types";

export interface StockPhotoResult {
  url: string;
  providerUsed: string;
  stockPhotoId: string;
  imageCreditName: string;
  imageCreditUrl: string;
  imageSourceName: string;
  imageSourceUrl: string;
  altText?: string;
}

const UTM_PARAMS = "utm_source=investingradar&utm_medium=referral";

const QUERY_STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "into", "over", "after",
  "about", "amid", "says", "said", "will", "would", "could", "have", "has",
  "been", "more", "than", "their", "what", "when", "where", "how", "why",
  "its", "are", "was", "were", "new", "out", "off", "all", "not", "but",
  "can", "may", "now", "news", "report", "reports", "today", "briefing",
  "anatomy", "year", "years", "fresh", "mirror", "targets", "faces", "amid",
  "nearly", "percent", "billion", "million", "crore", "lakh", "files",
  "holds", "hold", "dips", "dip", "slips", "slip", "surges", "surge", "rises",
  "rise", "falls", "fall", "turns", "begins", "check", "know", "here", "back",
]);

const TOPIC_VISUAL_HINTS: Array<{ match: RegExp; query: string }> = [
  { match: /\b(chip|semiconductor|nvidia|silicon|wafer|ai chip)\b/i, query: "semiconductor microchip processor" },
  { match: /\b(cyber|cybersecurity|hack|breach|ransomware|phishing)\b/i, query: "cybersecurity server network" },
  { match: /\b(gold|bullion|silver|jewellery|jewelry)\b/i, query: "gold bullion bars finance" },
  { match: /\b(oil|crude|brent|wti|diesel|petrol|fuel|opec|gasoline)\b/i, query: "oil refinery energy industry" },
  { match: /\b(housing|mortgage|real estate|home|apartment|builder|property|flat)\b/i, query: "modern residential buildings architecture" },
  { match: /\b(airline|spicejet|indigo|aviation|airport|flight|aircraft|boeing)\b/i, query: "commercial airplane airport runway" },
  { match: /\b(pharma|drug|medicine|reddy|hospital|biotech|vaccine|fda)\b/i, query: "pharmaceutical laboratory research" },
  { match: /\b(bitcoin|crypto|ethereum|blockchain|solana|digital asset|token)\b/i, query: "cryptocurrency digital finance" },
  { match: /\b(rbi|central bank|fed|federal reserve|ecb|interest rate|repo rate|mpc|inflation|treasury|bond)\b/i, query: "central bank building finance" },
  { match: /\b(bank|banking|hdfc|icici|sbi|loan|credit|qr payment|upi|fintech)\b/i, query: "modern banking finance district" },
  { match: /\b(rupee|dollar|yuan|yen|euro|forex|currency|fx|exchange rate)\b/i, query: "global currency exchange finance" },
  { match: /\b(ipo|listing|sensex|nifty|wall street|nasdaq|nyse|nikkei|stock market|equities)\b/i, query: "stock exchange financial district skyline" },
  { match: /\b(tariff|trade|export|import|shipping|port|freight|cargo)\b/i, query: "cargo shipping container port trade" },
  { match: /\b(ev|electric vehicle|tesla|tata motors|auto|car|battery)\b/i, query: "electric car automotive factory" },
  { match: /\b(solar|wind|renewable|power|grid|electricity|energy)\b/i, query: "solar panels renewable energy" },
  { match: /\b(christmas|holiday|calendar|closed)\b/i, query: "wall street new york winter" },
  { match: /\b(china|beijing|shanghai)\b/i, query: "shanghai financial district skyline" },
  { match: /\b(japan|tokyo)\b/i, query: "tokyo financial skyline night" },
  { match: /\b(uk|london|britain|barrat)\b/i, query: "london financial skyline buildings" },
  { match: /\b(india|mumbai|delhi|bse|nse|dalal)\b/i, query: "mumbai business skyline finance" },
];

const CATEGORY_FALLBACK_QUERIES: Record<NewsCategory, string[]> = {
  Markets: ["financial district skyline", "stock market trading floor", "corporate glass buildings"],
  Stocks: ["corporate headquarters building", "business office skyscraper", "financial analyst desk"],
  Commodities: ["gold bullion bars", "oil refinery sunset", "cargo ship ocean trade"],
  Currencies: ["banknotes currency exchange", "global banking building", "financial district night"],
  Crypto: ["technology server room", "digital network finance", "modern computer motherboard"],
  Economy: ["government parliament building", "city aerial skyline business", "container shipping port"],
  Analysis: ["business strategy desk", "newspaper coffee morning", "corporate boardroom glass"],
};

export function buildStockPhotoQueries(input: {
  title: string;
  category: NewsCategory;
  customQuery?: string;
}): string[] {
  const queries: string[] = [];
  if (input.customQuery?.trim()) {
    queries.push(input.customQuery.trim());
  }

  for (const hint of TOPIC_VISUAL_HINTS) {
    if (hint.match.test(input.title)) {
      queries.push(hint.query);
    }
  }

  // Extract 3 crisp subject words from the title
  const words = input.title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !QUERY_STOPWORDS.has(w))
    .slice(0, 3);
  if (words.length >= 2) {
    queries.push(`${words.join(" ")} business`);
  }

  const fallbacks = CATEGORY_FALLBACK_QUERIES[input.category] ?? CATEGORY_FALLBACK_QUERIES.Markets;
  queries.push(...fallbacks);

  return Array.from(new Set(queries.map((q) => q.trim()).filter(Boolean))).slice(0, 4);
}

export async function getUsedStockPhotoKeys(): Promise<Set<string>> {
  const used = new Set<string>();
  try {
    const pool = await ensureDatabase();
    const res = await pool.query<{ image_url: string | null; stock_id: string | null }>(
      `SELECT data->>'imageUrl' AS image_url, data->>'stockPhotoId' AS stock_id FROM articles`
    );
    for (const row of res.rows) {
      if (row.image_url) used.add(row.image_url);
      if (row.stock_id) used.add(row.stock_id);
    }
  } catch {
    // Non-fatal — proceed without dedup cache if DB unavailable
  }
  return used;
}

async function searchAndPickUnsplash(
  apiKey: string,
  query: string,
  usedKeys: Set<string>
): Promise<StockPhotoResult | null> {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    query
  )}&orientation=landscape&content_filter=high&per_page=20`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Client-ID ${apiKey}`,
      "Accept-Version": "v1",
    },
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Unsplash HTTP ${res.status}: ${errText.slice(0, 120)}`);
  }
  const data = (await res.json()) as {
    results?: Array<{
      id: string;
      alt_description?: string | null;
      description?: string | null;
      urls?: { regular?: string; full?: string };
      links?: { download_location?: string; html?: string };
      user?: { name?: string; links?: { html?: string } };
    }>;
  };
  const results = data.results ?? [];
  const picked = results.find((p) => {
    const regularUrl = p.urls?.regular;
    if (!p.id || !regularUrl) return false;
    return !usedKeys.has(`unsplash:${p.id}`) && !usedKeys.has(regularUrl);
  });

  if (!picked || !picked.urls?.regular) return null;

  // Official Unsplash requirement: trigger download_location event whenever a photo is used!
  const downloadLoc = picked.links?.download_location;
  if (downloadLoc) {
    fetch(downloadLoc, {
      headers: { Authorization: `Client-ID ${apiKey}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(6_000),
      cache: "no-store",
    }).catch(() => {});
  }

  const photographerName = picked.user?.name?.trim() || "Unsplash Photographer";
  const photographerBase = picked.user?.links?.html?.trim() || "https://unsplash.com";
  const creditUrl = `${photographerBase}${photographerBase.includes("?") ? "&" : "?"}${UTM_PARAMS}`;

  return {
    url: picked.urls.regular, // Hotlinked directly as required by Unsplash guidelines!
    providerUsed: "unsplash:stock-hd",
    stockPhotoId: `unsplash:${picked.id}`,
    imageCreditName: photographerName,
    imageCreditUrl: creditUrl,
    imageSourceName: "Unsplash",
    imageSourceUrl: `https://unsplash.com/?${UTM_PARAMS}`,
    altText: picked.alt_description || picked.description || undefined,
  };
}

async function searchAndPickPixabay(
  apiKey: string,
  query: string,
  slug: string,
  usedKeys: Set<string>
): Promise<StockPhotoResult | null> {
  const url = `https://pixabay.com/api/?key=${encodeURIComponent(
    apiKey
  )}&q=${encodeURIComponent(
    query
  )}&image_type=photo&orientation=horizontal&safesearch=true&per_page=20&min_width=1000`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Pixabay HTTP ${res.status}: ${errText.slice(0, 120)}`);
  }
  const data = (await res.json()) as {
    hits?: Array<{
      id: number;
      largeImageURL?: string;
      pageURL?: string;
      user?: string;
      tags?: string;
    }>;
  };
  const hits = data.hits ?? [];
  const picked = hits.find((h) => {
    if (!h.id || !h.largeImageURL) return false;
    return !usedKeys.has(`pixabay:${h.id}`);
  });
  if (!picked || !picked.largeImageURL) return null;

  // Pixabay allows caching locally for fast, reliable serving
  const imgRes = await fetch(picked.largeImageURL, {
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });
  if (!imgRes.ok) {
    throw new Error(`Pixabay image download HTTP ${imgRes.status}`);
  }
  const buf = Buffer.from(await imgRes.arrayBuffer());
  const dir = path.join(process.cwd(), "public", "generated");
  await fs.mkdir(dir, { recursive: true });
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "").slice(0, 72) || "cover";
  const filename = `${safeSlug}.jpg`;
  await fs.writeFile(path.join(dir, filename), buf);

  return {
    url: `/generated/${filename}`,
    providerUsed: "pixabay:stock-hd",
    stockPhotoId: `pixabay:${picked.id}`,
    imageCreditName: picked.user?.trim() || "Pixabay Contributor",
    imageCreditUrl: picked.pageURL || "https://pixabay.com/",
    imageSourceName: "Pixabay",
    imageSourceUrl: "https://pixabay.com/",
    altText: picked.tags || undefined,
  };
}

export async function fetchUniqueStockCover(options: {
  slug: string;
  title: string;
  category: NewsCategory;
  customQuery?: string;
  extraExcludeKeys?: string[];
}): Promise<StockPhotoResult | null> {
  const [unsplashKey, pixabayKey, usedKeys] = await Promise.all([
    getSecret("unsplash_access_key"),
    getSecret("pixabay_api_key"),
    getUsedStockPhotoKeys(),
  ]);

  if (!unsplashKey.trim() && !pixabayKey.trim()) {
    return null;
  }

  for (const k of options.extraExcludeKeys ?? []) {
    if (k) usedKeys.add(k);
  }

  const queries = buildStockPhotoQueries({
    title: options.title,
    category: options.category,
    customQuery: options.customQuery,
  });

  // Try Unsplash first (if configured), then Pixabay (if configured)
  if (unsplashKey.trim()) {
    for (const q of queries) {
      try {
        const picked = await searchAndPickUnsplash(unsplashKey.trim(), q, usedKeys);
        if (picked) return picked;
      } catch (err) {
        console.warn(`[Unsplash] Query "${q}" failed:`, err instanceof Error ? err.message : err);
        break; // Avoid burning rate limit on repeated errors (e.g. 401/403/429)
      }
    }
  }

  if (pixabayKey.trim()) {
    for (const q of queries) {
      try {
        const picked = await searchAndPickPixabay(
          pixabayKey.trim(),
          q,
          options.slug,
          usedKeys
        );
        if (picked) return picked;
      } catch (err) {
        console.warn(`[Pixabay] Query "${q}" failed:`, err instanceof Error ? err.message : err);
        break;
      }
    }
  }

  return null;
}
