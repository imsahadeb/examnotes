import { XMLParser } from "fast-xml-parser";
import { translateTrendingQueriesToEnglish } from "./ai";
import type { TopicCluster } from "./ingestion";
import { getSecret } from "./llm-store";
import { ensureDatabase } from "./pg";
import type { TrendingKeywordEntry, TrendingSnapshot } from "./types";
import { decodeHtmlEntities, extractTickers } from "./utils";

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  trimValues: true,
});

const HIGH_IMPACT_CATALYSTS = [
  "repo rate", "mpc", "rate cut", "rate hike", "interest rate", "inflation",
  "cpi", "wpi", "gdp", "budget", "gst", "tariff", "tariffs", "sanctions",
  "ipo", "earnings", "quarterly results", "dividend", "buyback", "merger",
  "acquisition", "takeover", "crash", "rally", "record high", "all-time high",
  "default", "bankruptcy", "eviction", "resigns", "ceo", "fed", "federal reserve",
  "rbi", "sebi", "ecb", "sec", "dollar", "rupee", "forex", "crude oil", "gold",
  "bitcoin", "etf", "downgrade", "upgrade", "profit", "loss",
];

const MAJOR_TICKERS = new Set([
  "NIFTY", "SENSEX", "BANKNIFTY", "RELIANCE", "TCS", "HDFCBANK", "INFY",
  "ICICIBANK", "SBIN", "ITC", "WIPRO", "BHARTIARTL", "TATAMOTORS",
  "KOTAKBANK", "LT", "SPX", "IXIC", "DJI", "NVDA", "AAPL", "MSFT", "TSLA",
  "AMZN", "META", "GOOGL", "BTC", "ETH", "XAU/USD", "WTI", "BRENT", "USD/INR", "DXY",
]);

const HEADLINE_STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "into", "over", "after",
  "about", "amid", "says", "said", "will", "would", "could", "have", "has",
  "been", "more", "than", "their", "what", "when", "where", "how", "why",
  "its", "are", "was", "were", "new", "out", "off", "all", "not", "but",
  "can", "may", "now", "news", "report", "reports", "today", "live", "update",
  "market", "markets", "stock", "stocks", "india", "indian", "business",
  "price", "prices", "rate", "rates", "december", "november", "october",
  "september", "august", "july", "june", "april", "march", "february", "january",
  "2024", "2025", "2026", "2027", "friday", "thursday", "wednesday", "tuesday", "monday",
]);

function isGenericTrendPhrase(phrase: string): boolean {
  const clean = phrase.toLowerCase().replace(/[^a-z0-9\s]/g, " ").trim();
  if (clean.length < 4) return true;
  if (/^\d+$/.test(clean)) return true;
  const meaningful = clean
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !/^\d+$/.test(w) && !HEADLINE_STOPWORDS.has(w));
  return meaningful.length === 0;
}

function significantWordSet(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !HEADLINE_STOPWORDS.has(w))
  );
}

function isEnglishQuery(text: string): boolean {
  const s = text.trim();
  return s.length > 1 && /[a-zA-Z]/.test(s) && !/[^\u0000-\u007F\u2013-\u2019]/.test(s);
}

async function fetchSerpApiBusinessTrends(
  apiKey: string,
  geo: "IN" | "US"
): Promise<TrendingKeywordEntry[]> {
  // category_id=3 => Business and Finance over past 24 hours
  const url = `https://serpapi.com/search.json?engine=google_trends_trending_now&geo=${encodeURIComponent(
    geo
  )}&hl=en&category_id=3&hours=24&api_key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`SerpApi HTTP ${res.status}: ${body.slice(0, 120)}`);
  }
  const data = (await res.json()) as {
    error?: string;
    trending_searches?: Array<{
      query?: string;
      search_volume?: number;
      trend_breakdown?: string[];
    }>;
  };
  if (data.error) {
    throw new Error(`SerpApi: ${data.error}`);
  }
  const list = data.trending_searches ?? [];
  const rawEntries: TrendingKeywordEntry[] = list
    .filter((item) => item?.query && item.query.trim().length > 1)
    .slice(0, 40)
    .map((item) => ({
      query: item.query!.trim(),
      searchVolume: typeof item.search_volume === "number" ? item.search_volume : null,
      geo,
      source: "serpapi" as const,
      breakdown: Array.isArray(item.trend_breakdown)
        ? item.trend_breakdown.slice(0, 5)
        : [],
    }));

  // Translate non-English regional Indian finance trends (Telugu/Hindi/Malayalam/etc.) into English
  const nonEnglishIndices: number[] = [];
  const nonEnglishTexts: string[] = [];
  rawEntries.forEach((entry, idx) => {
    if (!isEnglishQuery(entry.query)) {
      nonEnglishIndices.push(idx);
      nonEnglishTexts.push(entry.query);
    }
  });

  if (nonEnglishTexts.length > 0) {
    const translated = await translateTrendingQueriesToEnglish(nonEnglishTexts).catch(
      () => nonEnglishTexts.map(() => null)
    );
    nonEnglishIndices.forEach((entryIdx, i) => {
      const en = translated[i];
      if (en && isEnglishQuery(en)) {
        rawEntries[entryIdx] = { ...rawEntries[entryIdx], query: en };
      } else {
        rawEntries[entryIdx] = { ...rawEntries[entryIdx], query: "" };
      }
    });
  }

  // Dedupe case-insensitively (e.g. if both Hindi & English resolved to "silver price")
  const seen = new Set<string>();
  return rawEntries.filter((entry) => {
    const key = entry.query.trim().toLowerCase();
    if (!key || !isEnglishQuery(entry.query) || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function fetchGoogleTrendsRss(geo: "IN" | "US"): Promise<TrendingKeywordEntry[]> {
  const url = `https://trends.google.com/trending/rss?geo=${encodeURIComponent(geo)}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
    headers: { "User-Agent": "InvestingRadar/1.0" },
  });
  if (!res.ok) throw new Error(`Google Trends RSS HTTP ${res.status}`);
  const xml = await res.text();
  const parsed = xmlParser.parse(xml) as {
    rss?: {
      channel?: {
        item?: Array<{
          title?: string;
          "ht:approx_traffic"?: string | number;
        }> | { title?: string; "ht:approx_traffic"?: string | number };
      };
    };
  };
  const rawItems = parsed?.rss?.channel?.item;
  const items = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];
  return items
    .map((it) => {
      const title = decodeHtmlEntities(String(it.title ?? "")).trim();
      const volRaw = String(it["ht:approx_traffic"] ?? "").replace(/[^0-9]/g, "");
      const searchVolume = volRaw ? Number(volRaw) : null;
      return {
        query: title,
        searchVolume: Number.isFinite(searchVolume) ? searchVolume : null,
        geo,
        source: "google_trends_rss" as const,
      };
    })
    .filter((i) => isEnglishQuery(i.query))
    .slice(0, 30);
}

async function fetchGoogleNewsBusinessHeadlines(geo: "IN" | "US"): Promise<string[]> {
  const url =
    geo === "IN"
      ? "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en"
      : "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en";
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
      headers: { "User-Agent": "InvestingRadar/1.0" },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const parsed = xmlParser.parse(xml) as {
      rss?: {
        channel?: {
          item?: Array<{ title?: string }> | { title?: string };
        };
      };
    };
    const rawItems = parsed?.rss?.channel?.item;
    const items = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];
    return items
      .map((i) => decodeHtmlEntities(String(i.title ?? "")).trim())
      .filter((t) => t.length > 10)
      .slice(0, 30);
  } catch {
    return [];
  }
}

export async function getLatestCachedTrendingSnapshot(
  geo: "IN" | "IN_US" | "US" = "IN"
): Promise<TrendingSnapshot | null> {
  try {
    const pool = await ensureDatabase();
    const cacheKey = `trending_${geo}`;
    const res = await pool.query<{ data: TrendingSnapshot; fetched_at: Date }>(
      `SELECT data, fetched_at FROM trending_cache WHERE cache_key = $1 LIMIT 1`,
      [cacheKey]
    );
    const row = res.rows[0];
    if (!row) return null;
    return {
      ...row.data,
      fetchedAt: new Date(row.fetched_at).toISOString(),
      fromCache: true,
    };
  } catch {
    return null;
  }
}

export async function fetchTrendingSnapshot(options?: {
  geo?: "IN" | "IN_US" | "US";
  cacheHours?: number;
  forceRefresh?: boolean;
}): Promise<TrendingSnapshot> {
  const geo = options?.geo ?? "IN";
  const cacheHours = Math.max(1, Math.min(24, options?.cacheHours ?? 5));
  const cacheKey = `trending_${geo}`;

  // 1. Return PostgreSQL cached snapshot if fresh (protects SerpApi 250/mo free tier!)
  if (!options?.forceRefresh) {
    const cached = await getLatestCachedTrendingSnapshot(geo);
    if (cached) {
      const ageMs = Date.now() - new Date(cached.fetchedAt).getTime();
      if (ageMs < cacheHours * 3600_000) {
        return { ...cached, fromCache: true };
      }
    }
  }

  const geos: Array<"IN" | "US"> = geo === "IN_US" ? ["IN", "US"] : [geo];
  const serpApiKey = (await getSecret("serpapi_api_key")).trim();

  let keywords: TrendingKeywordEntry[] = [];
  let source: TrendingSnapshot["source"] = "rss_fallback";
  const notes: string[] = [];

  // 2. Prefer SerpApi Business & Finance (category_id=3) when configured
  if (serpApiKey) {
    const serpResults: TrendingKeywordEntry[] = [];
    let serpOk = false;
    for (const g of geos) {
      try {
        const list = await fetchSerpApiBusinessTrends(serpApiKey, g);
        serpResults.push(...list);
        serpOk = true;
      } catch (err) {
        notes.push(
          `SerpApi (${g}) failed: ${
            err instanceof Error ? err.message : "unknown error"
          } — fell back to free RSS.`
        );
      }
    }
    if (serpOk && serpResults.length > 0) {
      keywords = serpResults;
      source = "serpapi";
    }
  }

  // 3. Automatic free fallback: Google Trends RSS
  if (keywords.length === 0) {
    for (const g of geos) {
      try {
        const list = await fetchGoogleTrendsRss(g);
        keywords.push(...list);
      } catch (err) {
        notes.push(
          `Google Trends RSS (${g}) skipped: ${
            err instanceof Error ? err.message : "unreachable"
          }`
        );
      }
    }
    source = "rss_fallback";
  }

  // 4. Cross-check free Google News Business headlines (always $0)
  const headlineLists = await Promise.all(
    geos.map((g) => fetchGoogleNewsBusinessHeadlines(g))
  );
  const allHeadlines = headlineLists.flat();
  const tokenSet = new Set<string>();
  for (const h of allHeadlines) {
    const cleaned = h.split(" - ")[0] || h; // strip publisher suffix
    for (const tok of significantWordSet(cleaned)) {
      tokenSet.add(tok);
    }
  }

  // Deduplicate keywords by lowercase query
  const seen = new Set<string>();
  const uniqueKeywords = keywords.filter((k) => {
    const key = k.query.toLowerCase().trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const snapshot: TrendingSnapshot = {
    source,
    geo,
    fetchedAt: new Date().toISOString(),
    fromCache: false,
    keywords: uniqueKeywords.slice(0, 60),
    headlineTokens: Array.from(tokenSet).slice(0, 300),
    note: notes.length > 0 ? notes.join(" ") : undefined,
  };

  // Persist to PostgreSQL trending_cache (best-effort)
  try {
    const pool = await ensureDatabase();
    await pool.query(
      `INSERT INTO trending_cache (cache_key, source, data, fetched_at)
       VALUES ($1, $2, $3::jsonb, NOW())
       ON CONFLICT (cache_key) DO UPDATE
         SET source = EXCLUDED.source, data = EXCLUDED.data, fetched_at = NOW()`,
      [cacheKey, snapshot.source, JSON.stringify(snapshot)]
    );
  } catch {
    // Non-fatal cache write error
  }

  return snapshot;
}

export interface TrendingEvaluation {
  isTrending: boolean;
  trendingScore: number;
  trendingKeywords: string[];
  trendingReasons: string[];
}

export function scoreClusterTrending(
  cluster: TopicCluster,
  snapshot?: TrendingSnapshot | null
): TrendingEvaluation {
  const combinedText = cluster.items
    .map((i) => `${decodeHtmlEntities(i.title)} ${decodeHtmlEntities(i.snippet ?? "")}`)
    .join(" ");
  const lowerText = combinedText.toLowerCase();
  const titleWords = significantWordSet(
    cluster.items.map((i) => decodeHtmlEntities(i.title)).join(" ")
  );

  let score = 0;
  const reasons: string[] = [];
  const matchedKeywords: string[] = [];
  let matchedSerpApi = false;

  // 1. Multi-source coverage across configured feeds (up to 35 pts)
  if (cluster.distinctSourceCount >= 4) {
    score += 35;
    reasons.push(`${cluster.distinctSourceCount} independent sources`);
  } else if (cluster.distinctSourceCount === 3) {
    score += 28;
    reasons.push("3 independent sources");
  } else if (cluster.distinctSourceCount === 2) {
    score += 20;
    reasons.push("2 independent sources");
  }

  // 2. Match against live SerpApi Business & Finance / Google Trends keywords (+30 pts)
  if (snapshot && snapshot.keywords.length > 0) {
    for (const kw of snapshot.keywords) {
      const q = kw.query.toLowerCase().trim();
      if (q.length < 3) continue;

      const qCoreWords = q
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !/^\d+$/.test(w) && !HEADLINE_STOPWORDS.has(w));

      const exactHit =
        qCoreWords.length > 0 &&
        q.length >= 4 &&
        new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(
          lowerText
        );
      // Ignore date-only or generic breakdown phrases (e.g. "december 25", "rates today")
      const breakdownHit = (kw.breakdown ?? []).some((b) => {
        const bl = b.toLowerCase().trim();
        if (isGenericTrendPhrase(bl)) return false;
        const bCore = bl
          .replace(/[^a-z0-9\s]/g, " ")
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !/^\d+$/.test(w) && !HEADLINE_STOPWORDS.has(w));
        return bCore.length >= 2 && bCore.every((w) => lowerText.includes(w));
      });
      const multiWordHit =
        qCoreWords.length >= 2 &&
        qCoreWords.every((w) => lowerText.includes(w));

      if (exactHit || breakdownHit || multiWordHit) {
        if (!matchedKeywords.includes(kw.query)) {
          matchedKeywords.push(kw.query);
          if (kw.source === "serpapi") matchedSerpApi = true;
        }
      }
      if (matchedKeywords.length >= 3) break;
    }

    if (matchedKeywords.length > 0) {
      score += 30;
      const srcLabel = matchedSerpApi ? "SerpApi Finance Trend" : "Google Trends";
      reasons.push(`${srcLabel}: ${matchedKeywords.slice(0, 2).join(", ")}`);
    }
  }

  // 3. Google News Business top-story token overlap (+15 pts)
  if (snapshot && snapshot.headlineTokens.length > 0 && titleWords.size >= 3) {
    const gnewsSet = new Set(snapshot.headlineTokens);
    let overlap = 0;
    for (const w of titleWords) {
      if (gnewsSet.has(w)) overlap++;
    }
    if (overlap >= 3) {
      score += 15;
      reasons.push("Matches Google News Business");
    }
  }

  // 4. Primary regulatory filing / official source (+15 pts)
  if (cluster.hasPrimarySource) {
    score += 15;
    reasons.push("Primary filing (RBI/SEBI/SEC)");
  }

  // 5. Freshness / velocity (up to 15 pts)
  const newestTs = Math.max(
    ...cluster.items.map((i) => {
      const t = new Date(i.publishedAt || i.fetchedAt).getTime();
      return Number.isFinite(t) ? t : 0;
    })
  );
  if (newestTs > 0) {
    const ageHours = (Date.now() - newestTs) / 3600_000;
    if (ageHours <= 2) {
      score += 15;
      reasons.push("Breaking (≤ 2h ago)");
    } else if (ageHours <= 6) {
      score += 11;
      reasons.push("Fresh (≤ 6h ago)");
    } else if (ageHours <= 12) {
      score += 7;
    } else if (ageHours <= 24) {
      score += 3;
    }
  }

  // 6. Market-moving catalysts & major tickers (up to 10 pts)
  const catalystHits = HIGH_IMPACT_CATALYSTS.filter((c) => lowerText.includes(c));
  const tickerHits = extractTickers(combinedText).filter((t) =>
    MAJOR_TICKERS.has(t.toUpperCase())
  );
  const impactPts = Math.min(
    10,
    Math.min(6, catalystHits.length * 2) + Math.min(4, tickerHits.length * 2)
  );
  if (impactPts > 0) {
    score += impactPts;
    if (catalystHits.length > 0) {
      reasons.push(`Catalyst: ${catalystHits.slice(0, 2).join(", ")}`);
    }
  }

  const trendingScore = Math.max(0, Math.min(100, Math.round(score)));
  const isTrending =
    trendingScore >= 60 || cluster.distinctSourceCount >= 3 || matchedSerpApi;

  return {
    isTrending,
    trendingScore,
    trendingKeywords: matchedKeywords,
    trendingReasons: reasons,
  };
}
