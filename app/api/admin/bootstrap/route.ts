import { NextResponse } from "next/server";
import { checkAdminAuth, getEnvCapabilityFlags } from "@/lib/auth";
import {
  getAdminArticleCards,
  getAuthors,
  getLogs,
  getRawItemsCount,
  getSettings,
  getSitePages,
  getSources,
} from "@/lib/db";
import {
  getAllSecretsStatus,
  listCustomModels,
  listLlmKeysPublic,
} from "@/lib/llm-store";
import { getLatestCachedTrendingSnapshot } from "@/lib/trending";

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const [
    settings,
    secrets,
    models,
    env,
    articles,
    sources,
    logs,
    llmKeys,
    authors,
    pages,
    rawCount,
  ] = await Promise.all([
    getSettings(),
    getAllSecretsStatus(),
    listCustomModels(),
    getEnvCapabilityFlags(),
    getAdminArticleCards(500),
    getSources(),
    getLogs(),
    listLlmKeysPublic().catch(() => []),
    getAuthors(),
    getSitePages({ includeDrafts: true }),
    getRawItemsCount(),
  ]);

  const trending = await getLatestCachedTrendingSnapshot(
    settings.trendingGeo ?? "IN"
  );

  const authorCounts: Record<string, number> = {};
  for (const a of articles) {
    if (a.authorSlug) {
      authorCounts[a.authorSlug] = (authorCounts[a.authorSlug] ?? 0) + 1;
    }
  }

  return NextResponse.json(
    {
      settings,
      secrets,
      models,
      env,
      articles,
      sources,
      logs: logs.slice(0, 30),
      llmKeys,
      authors: authors.map((author) => ({
        ...author,
        articleCount: authorCounts[author.slug] ?? 0,
      })),
      pages,
      rawCount,
      trending: trending
        ? {
            source: trending.source,
            geo: trending.geo,
            fetchedAt: trending.fetchedAt,
            keywordCount: trending.keywords.length,
            topKeywords: trending.keywords.slice(0, 8).map((k) => k.query),
          }
        : null,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
