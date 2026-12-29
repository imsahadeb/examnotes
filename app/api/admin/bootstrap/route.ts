import { NextResponse } from "next/server";
import { getAdminAuthStatus } from "@/lib/admin-auth";
import { checkAdminAuth } from "@/lib/auth";
import {
  getAdminArticleCards,
  getAuthors,
  getLogs,
  getNavItems,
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
import { withDbRetry } from "@/lib/pg";

export const maxDuration = 60;

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  try {
    // Keep batches small (<= 2 concurrent) with retry so Prisma Postgres direct
    // connection limits never cause transient /admin load failures.
    const [settings, secrets] = await Promise.all([
      withDbRetry(() => getSettings()),
      withDbRetry(() => getAllSecretsStatus()),
    ]);
    const adminSecurity = await withDbRetry(() => getAdminAuthStatus(request)).catch(
      () => null
    );

    const [models, llmKeys] = await Promise.all([
      withDbRetry(() => listCustomModels()).catch(() => []),
      withDbRetry(() => listLlmKeysPublic()).catch(() => []),
    ]);

    const [articles, sources] = await Promise.all([
      withDbRetry(() => getAdminArticleCards(500)),
      withDbRetry(() => getSources()),
    ]);

    const [logs, authors] = await Promise.all([
      withDbRetry(() => getLogs()).catch(() => []),
      withDbRetry(() => getAuthors()).catch(() => []),
    ]);

    const [pages, navItems] = await Promise.all([
      withDbRetry(() => getSitePages({ includeDrafts: true })).catch(() => []),
      withDbRetry(() => getNavItems({ includeDisabled: true })).catch(() => []),
    ]);

    const [rawCount, trending] = await Promise.all([
      withDbRetry(() => getRawItemsCount()).catch(() => 0),
      withDbRetry(() =>
        getLatestCachedTrendingSnapshot(settings.trendingGeo ?? "IN")
      ).catch(() => null),
    ]);

    const enabledTextKeys = llmKeys.filter(
      (k) => k.enabled && (k.capability === "text" || k.capability === "both")
    );
    const enabledImageKeys = llmKeys.filter(
      (k) => k.enabled && (k.capability === "image" || k.capability === "both")
    );
    const healthyTextKeys = enabledTextKeys.filter((k) => !k.isCoolingDown);

    const env = {
      dbConnected: true,
      dbError: null,
      totalLlmKeys: llmKeys.length,
      enabledTextKeyCount: enabledTextKeys.length,
      healthyTextKeyCount: healthyTextKeys.length,
      enabledImageKeyCount: enabledImageKeys.length,
      hasOpenAI:
        llmKeys.some((k) => k.enabled && k.provider === "openai") ||
        Boolean(process.env.OPENAI_API_KEY?.trim()),
      hasGemini:
        llmKeys.some((k) => k.enabled && k.provider === "gemini") ||
        Boolean(process.env.GEMINI_API_KEY?.trim()),
      hasFal:
        llmKeys.some((k) => k.enabled && k.provider === "fal") ||
        secrets.fal_api_key.configured,
      hasFinnhub: secrets.finnhub_api_key.configured,
      hasSerpApi: secrets.serpapi_api_key.configured,
      hasAdminKey: secrets.admin_api_key.configured,
      hasCronSecret: secrets.cron_secret.configured,
      adminPasswordConfigured: Boolean(adminSecurity?.configured),
      adminTotpEnabled: Boolean(adminSecurity?.totpEnabled),
    };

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
        navItems,
        rawCount,
        trending: trending
          ? {
              source: trending.source,
              geo: trending.geo,
              fetchedAt: trending.fetchedAt,
              keywordCount: trending.keywords.length,
              topKeywords: trending.keywords.slice(0, 8).map((k) => k.query),
              keywords: trending.keywords,
            }
          : null,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[/api/admin/bootstrap] failed:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed loading admin data from database.",
      },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
