import { XMLParser } from "fast-xml-parser";
import { getSecret } from "./llm-store";
import type { NewsSource, RawFeedItem } from "./types";
import { createId, hashString, sanitizeUrl, stripHtml } from "./utils";

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  trimValues: true,
});

function toArray<T>(val: T | T[] | undefined | null): T[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

function getText(node: unknown): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (node && typeof node === "object" && "#text" in node) {
    return String((node as Record<string, unknown>)["#text"] ?? "");
  }
  return "";
}

function getAtomLink(linkNode: unknown): string {
  const arr = toArray(linkNode);
  for (const item of arr) {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
      const obj = item as Record<string, unknown>;
      if (typeof obj["@_href"] === "string") return obj["@_href"];
    }
  }
  return "";
}

export async function fetchFromSource(source: NewsSource): Promise<RawFeedItem[]> {
  if (source.type === "finnhub") {
    return fetchFinnhubSource(source);
  }
  return fetchXmlFeedSource(source);
}

async function fetchFinnhubSource(source: NewsSource): Promise<RawFeedItem[]> {
  const apiKey = await getSecret("finnhub_api_key");
  if (!apiKey) {
    throw new Error("Finnhub API key is not configured (add it in /admin or .env.local)");
  }
  const url = new URL(source.url);
  if (!url.searchParams.has("token")) {
    url.searchParams.set("token", apiKey);
  }
  const res = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(12000),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Finnhub HTTP ${res.status}`);
  }
  const data = (await res.json()) as Array<{
    headline?: string;
    summary?: string;
    url?: string;
    datetime?: number;
    source?: string;
  }>;
  const now = new Date().toISOString();
  return data.slice(0, source.maxItemsPerRun).map((item) => ({
    id: `raw_${hashString(item.url || item.headline || createId("fh"))}`,
    sourceId: source.id,
    sourceName: item.source ? `${source.name} (${item.source})` : source.name,
    sourceType: "finnhub" as const,
    isPrimarySource: source.isPrimarySource,
    category: source.defaultCategory,
    title: stripHtml(item.headline ?? "").slice(0, 220),
    snippet: stripHtml(item.summary ?? "").slice(0, 600),
    url: sanitizeUrl(item.url ?? ""),
    publishedAt: item.datetime
      ? new Date(item.datetime * 1000).toISOString()
      : now,
    fetchedAt: now,
    processed: false,
  })).filter((i) => i.title.length > 10 && i.url !== "#");
}

async function fetchXmlFeedSource(source: NewsSource): Promise<RawFeedItem[]> {
  const secAgent =
    source.type === "sec_edgar" ? await getSecret("sec_user_agent") : "";
  const headers: Record<string, string> = {
    Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9",
    "User-Agent":
      source.type === "sec_edgar"
        ? secAgent || "InvestingRadar/1.0 (editorial@investingradar.in)"
        : "Mozilla/5.0 (compatible; InvestingRadarBot/1.0; +https://investingradar.in/editorial-policy)",
  };

  const res = await fetch(source.url, {
    headers,
    signal: AbortSignal.timeout(12000),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`${source.name} returned HTTP ${res.status}`);
  }
  const xml = await res.text();
  const parsed = xmlParser.parse(xml) as Record<string, unknown>;
  const now = new Date().toISOString();

  // RSS 2.0
  const rss = parsed.rss as { channel?: { item?: unknown } } | undefined;
  if (rss?.channel?.item) {
    return toArray(rss.channel.item)
      .slice(0, source.maxItemsPerRun)
      .map((entry) => {
        const item = entry as Record<string, unknown>;
        const title = stripHtml(getText(item.title)).slice(0, 220);
        const link = sanitizeUrl(getText(item.link));
        const snippet = stripHtml(
          getText(item.description) || getText(item["content:encoded"])
        ).slice(0, 600);
        const rawDate = getText(item.pubDate) || getText(item["dc:date"]);
        const publishedAt =
          rawDate && !Number.isNaN(new Date(rawDate).getTime())
            ? new Date(rawDate).toISOString()
            : now;
        return {
          id: `raw_${hashString(link || title)}`,
          sourceId: source.id,
          sourceName: source.name,
          sourceType: source.type,
          isPrimarySource: source.isPrimarySource,
          category: source.defaultCategory,
          title,
          snippet,
          url: link,
          publishedAt,
          fetchedAt: now,
          processed: false,
        };
      })
      .filter((i) => i.title.length > 10 && i.url !== "#");
  }

  // Atom (e.g., SEC EDGAR)
  const feed = parsed.feed as { entry?: unknown } | undefined;
  if (feed?.entry) {
    return toArray(feed.entry)
      .slice(0, source.maxItemsPerRun)
      .map((entry) => {
        const item = entry as Record<string, unknown>;
        const title = stripHtml(getText(item.title)).slice(0, 220);
        const link = sanitizeUrl(getAtomLink(item.link));
        const snippet = stripHtml(
          getText(item.summary) || getText(item.content)
        ).slice(0, 600);
        const rawDate = getText(item.updated) || getText(item.published);
        const publishedAt =
          rawDate && !Number.isNaN(new Date(rawDate).getTime())
            ? new Date(rawDate).toISOString()
            : now;
        return {
          id: `raw_${hashString(link || title)}`,
          sourceId: source.id,
          sourceName: source.name,
          sourceType: source.type,
          isPrimarySource: source.isPrimarySource,
          category: source.defaultCategory,
          title,
          snippet,
          url: link,
          publishedAt,
          fetchedAt: now,
          processed: false,
        };
      })
      .filter((i) => i.title.length > 10 && i.url !== "#");
  }

  return [];
}

const STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "into", "over", "after",
  "about", "amid", "says", "said", "will", "would", "could", "have", "has", "been",
  "more", "than", "their", "what", "when", "where", "how", "why", "its", "are",
  "was", "were", "new", "out", "off", "all", "not", "but", "can", "may", "now",
  "market", "markets", "stock", "stocks", "news", "report", "reports", "today",
  "update", "form", "8-k", "current",
]);

function significantTokens(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
  return new Set(words);
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersect = 0;
  for (const w of a) {
    if (b.has(w)) intersect++;
  }
  return intersect / (a.size + b.size - intersect);
}

export interface TopicCluster {
  id: string;
  items: RawFeedItem[];
  hasPrimarySource: boolean;
  distinctSourceCount: number;
}

export function clusterFeedItems(items: RawFeedItem[]): TopicCluster[] {
  const clusters: Array<{
    id: string;
    tokens: Set<string>;
    items: RawFeedItem[];
  }> = [];

  for (const item of items) {
    const tokens = significantTokens(`${item.title} ${item.snippet.slice(0, 120)}`);
    let bestCluster: (typeof clusters)[number] | null = null;
    let bestSim = 0;

    for (const c of clusters) {
      const sim = jaccardSimilarity(tokens, c.tokens);
      if (sim > bestSim) {
        bestSim = sim;
        bestCluster = c;
      }
    }

    // Group related stories into a single multi-source briefing cluster
    if (bestCluster && bestSim >= 0.22 && bestCluster.items.length < 4) {
      bestCluster.items.push(item);
      for (const t of tokens) bestCluster.tokens.add(t);
    } else {
      clusters.push({
        id: createId("cls"),
        tokens,
        items: [item],
      });
    }
  }

  return clusters
    .map((c) => {
      const distinctSourceCount = new Set(c.items.map((i) => i.sourceName)).size;
      const hasPrimarySource = c.items.some((i) => i.isPrimarySource);
      return {
        id: c.id,
        items: c.items,
        hasPrimarySource,
        distinctSourceCount,
      };
    })
    .sort((a, b) => {
      // Prioritize multi-source clusters and primary SEC filings first
      const scoreA = a.distinctSourceCount * 2 + (a.hasPrimarySource ? 3 : 0);
      const scoreB = b.distinctSourceCount * 2 + (b.hasPrimarySource ? 3 : 0);
      return scoreB - scoreA;
    });
}
