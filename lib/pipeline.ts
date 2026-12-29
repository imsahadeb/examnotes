import { generateArticleCover, SynthesisBudgetError, synthesizeBriefing } from "./ai";
import { pickAuthorFromList } from "./authors";
import { resolveArticleCategories } from "./categorize";
import {
  cleanupExpiredStorage,
  findExistingArticleForRawItem,
  getAuthors,
  getPipelineSnapshot,
  getRawItemById,
  getSettings,
  persistPipelineArticle,
  persistPipelineFetchStage,
  saveSingleGeneratedArticle,
  upsertPipelineLog,
} from "./db";
import { clusterFeedItems, fetchFromSource } from "./ingestion";
import { getSecret } from "./llm-store";
import { ensureDatabase } from "./pg";
import { evaluateArticleQuality } from "./quality";
import {
  fetchTrendingSnapshot,
  getLatestCachedTrendingSnapshot,
  scoreClusterTrending,
  type TrendingEvaluation,
} from "./trending";
import type { Article, ArticleStatus, PipelineRunLog, RawFeedItem } from "./types";
import { createId, estimateReadTime, slugify } from "./utils";

export type PipelinePhase =
  | "idle"
  | "starting"
  | "fetching_sources"
  | "trends_clustering"
  | "generating"
  | "saving"
  | "done";

export interface PipelineProgressEvent {
  at: string;
  level: "info" | "ok" | "warn" | "err";
  text: string;
}

export interface PipelineProgressState {
  running: boolean;
  cancelRequested: boolean;
  trigger: "manual" | "cron";
  startedAt: string | null;
  elapsedSec: number;
  phase: PipelinePhase;
  phaseLabel: string;
  percent: number;
  sourcesTotal: number;
  sourcesDone: number;
  sourcesFailed: number;
  sourcesSkipped: number;
  itemsFetched: number;
  newItems: number;
  clustersCreated: number;
  trendingCount: number;
  articlesTotal: number;
  articlesDone: number;
  autoPublished: number;
  queuedForReview: number;
  flagged: number;
  currentArticleTitle: string | null;
  events: PipelineProgressEvent[];
}

let activeRunPromise: Promise<PipelineRunLog> | null = null;
let cancelRequested = false;

let liveProgress: PipelineProgressState = {
  running: false,
  cancelRequested: false,
  trigger: "manual",
  startedAt: null,
  elapsedSec: 0,
  phase: "idle",
  phaseLabel: "Idle",
  percent: 0,
  sourcesTotal: 0,
  sourcesDone: 0,
  sourcesFailed: 0,
  sourcesSkipped: 0,
  itemsFetched: 0,
  newItems: 0,
  clustersCreated: 0,
  trendingCount: 0,
  articlesTotal: 0,
  articlesDone: 0,
  autoPublished: 0,
  queuedForReview: 0,
  flagged: 0,
  currentArticleTitle: null,
  events: [],
};

function computePercent(p: PipelineProgressState): number {
  if (!p.running) return p.phase === "done" ? 100 : 0;
  if (p.phase === "starting") return 4;
  if (p.phase === "fetching_sources") {
    const ratio = p.sourcesTotal > 0 ? p.sourcesDone / p.sourcesTotal : 0;
    return Math.round(5 + ratio * 25); // 5 -> 30%
  }
  if (p.phase === "trends_clustering") return 38;
  if (p.phase === "generating") {
    const ratio = p.articlesTotal > 0 ? p.articlesDone / p.articlesTotal : 0;
    return Math.round(42 + ratio * 50); // 42 -> 92%
  }
  if (p.phase === "saving") return 96;
  return 0;
}

function pushProgressEvent(level: PipelineProgressEvent["level"], text: string) {
  liveProgress.events = [
    ...liveProgress.events.slice(-29),
    { at: new Date().toISOString(), level, text },
  ];
}

export function getPipelineProgress(): PipelineProgressState {
  const elapsedSec = liveProgress.startedAt
    ? Math.max(
        0,
        Math.round((Date.now() - new Date(liveProgress.startedAt).getTime()) / 1000)
      )
    : 0;
  return {
    ...liveProgress,
    cancelRequested,
    elapsedSec: liveProgress.running ? elapsedSec : liveProgress.elapsedSec,
    percent: computePercent(liveProgress),
    events: [...liveProgress.events],
  };
}

export function requestPipelineCancel(): { active: boolean; message: string } {
  if (!activeRunPromise) {
    return { active: false, message: "No pipeline run is currently active." };
  }
  cancelRequested = true;
  liveProgress.cancelRequested = true;
  pushProgressEvent("warn", "Cancel requested — stopping after current article finishes.");
  return {
    active: true,
    message: "Cancellation requested — stopping after the current article finishes.",
  };
}

export function isPipelineRunning(): boolean {
  return Boolean(activeRunPromise);
}

export function runAutomationPipeline(
  trigger: "manual" | "cron" = "manual",
  options?: {
    customKeywords?: string[];
    timeBudgetMs?: number;
    llmTimeoutMs?: number;
  }
): Promise<PipelineRunLog> {
  if (activeRunPromise) {
    return activeRunPromise;
  }
  const customKeywords = (options?.customKeywords ?? [])
    .map((k) => k.trim())
    .filter((k) => k.length >= 2)
    .slice(0, 12);
  cancelRequested = false;
  const startedAt = new Date().toISOString();
  liveProgress = {
    running: true,
    cancelRequested: false,
    trigger,
    startedAt,
    elapsedSec: 0,
    phase: "starting",
    phaseLabel: "Loading settings and news sources...",
    percent: 4,
    sourcesTotal: 0,
    sourcesDone: 0,
    sourcesFailed: 0,
    sourcesSkipped: 0,
    itemsFetched: 0,
    newItems: 0,
    clustersCreated: 0,
    trendingCount: 0,
    articlesTotal: 0,
    articlesDone: 0,
    autoPublished: 0,
    queuedForReview: 0,
    flagged: 0,
    currentArticleTitle: null,
    events: [{ at: startedAt, level: "info", text: `Pipeline started (${trigger}).` }],
  };
  activeRunPromise = executePipeline(trigger, {
    customKeywords,
    timeBudgetMs: options?.timeBudgetMs,
    llmTimeoutMs: options?.llmTimeoutMs,
  }).finally(() => {
    const endElapsed = liveProgress.startedAt
      ? Math.max(
          0,
          Math.round((Date.now() - new Date(liveProgress.startedAt).getTime()) / 1000)
        )
      : 0;
    liveProgress.running = false;
    liveProgress.cancelRequested = false;
    liveProgress.phase = "done";
    liveProgress.percent = 100;
    liveProgress.elapsedSec = endElapsed;
    liveProgress.currentArticleTitle = null;
    liveProgress.phaseLabel = cancelRequested
      ? `Stopped after ${liveProgress.articlesDone} article(s).`
      : `Finished: ${liveProgress.articlesDone} briefing(s) created.`;
    activeRunPromise = null;
    cancelRequested = false;
  });
  return activeRunPromise;
}

async function executePipeline(
  trigger: "manual" | "cron",
  options: {
    customKeywords?: string[];
    timeBudgetMs?: number;
    llmTimeoutMs?: number;
  } = {}
): Promise<PipelineRunLog> {
  const customKeywords = options.customKeywords ?? [];
  const deadlineMs =
    typeof options.timeBudgetMs === "number" && options.timeBudgetMs > 0
      ? Date.now() + options.timeBudgetMs
      : undefined;
  const llmTimeoutMs = options.llmTimeoutMs ?? (trigger === "cron" ? 32_000 : 85_000);

  const runLogId = createId("log");
  const startedAt = new Date().toISOString();
  const errors: string[] = [];
  const notes: string[] = [];

  let sourcesChecked = 0;
  let itemsFetched = 0;
  let newItemsCount = 0;
  let clustersCreated = 0;
  let articlesGenerated = 0;
  let autoPublished = 0;
  let queuedForReview = 0;
  let flagged = 0;

  // Record cron run start immediately so overlapping serverless invocations see the active timestamp
  if (trigger === "cron") {
    await upsertPipelineLog({
      id: runLogId,
      startedAt,
      finishedAt: startedAt,
      trigger,
      status: "partial",
      sourcesChecked: 0,
      itemsFetched: 0,
      newItems: 0,
      clustersCreated: 0,
      articlesGenerated: 0,
      autoPublished: 0,
      queuedForReview: 0,
      flagged: 0,
      errors: [],
      notes: ["Cron run started in background — fetching sources and scoring trends..."],
    }).catch(() => {});
  }

  // Step 1: Read current settings, sources, authors, and existing IDs from PostgreSQL
  const [snapshot, dbAuthors] = await Promise.all([
    getPipelineSnapshot(),
    getAuthors(),
  ]);

  const { settings, sources, existingRawIds, pendingRawItems, existingSlugs } = snapshot;

  liveProgress.phase = "fetching_sources";
  liveProgress.sourcesTotal = sources.length;
  liveProgress.phaseLabel = `Fetching ${sources.length} enabled news source(s)...`;
  pushProgressEvent("info", `Checking ${sources.length} enabled news source(s)...`);

  // Step 2: Fetch enabled RSS / SEC EDGAR / Finnhub sources independently.
  // If any source is unreachable, returns an HTTP error, or lacks an API key,
  // it is skipped without pausing or blocking any other source.
  const freshlyFetched: RawFeedItem[] = [];
  const sourceUpdates = new Map<
    string,
    { lastFetchedAt: string; lastError: string | null; ingestedDelta: number }
  >();
  const hasFinnhubKey = Boolean(await getSecret("finnhub_api_key"));
  let sourcesSucceeded = 0;
  let sourcesSkipped = 0;
  let sourcesFailed = 0;

  await Promise.allSettled(
    sources.map(async (src) => {
      const now = new Date().toISOString();

      // Gracefully skip Finnhub when no API key is configured (do not fail or pause others)
      if (src.type === "finnhub" && !hasFinnhubKey) {
        sourcesSkipped++;
        liveProgress.sourcesSkipped = sourcesSkipped;
        liveProgress.sourcesDone++;
        pushProgressEvent("info", `Skipped ${src.name} (API key not configured).`);
        notes.push(
          `Skipped ${src.name} (API key not configured; other sources continued normally).`
        );
        sourceUpdates.set(src.id, {
          lastFetchedAt: now,
          lastError: "Skipped: API key not configured",
          ingestedDelta: 0,
        });
        return;
      }

      sourcesChecked++;
      try {
        const items = await fetchFromSource(src);
        sourcesSucceeded++;
        itemsFetched += items.length;
        const novel = items.filter((item) => !existingRawIds.has(item.id));
        newItemsCount += novel.length;
        freshlyFetched.push(...novel);
        liveProgress.sourcesDone++;
        liveProgress.itemsFetched = itemsFetched;
        liveProgress.newItems = newItemsCount;
        liveProgress.phaseLabel = `Fetched ${liveProgress.sourcesDone}/${sources.length} sources (${itemsFetched} items)...`;
        pushProgressEvent(
          "ok",
          `${src.name}: ${items.length} fetched (${novel.length} new).`
        );
        sourceUpdates.set(src.id, {
          lastFetchedAt: now,
          lastError: null,
          ingestedDelta: novel.length,
        });
      } catch (err) {
        sourcesFailed++;
        liveProgress.sourcesFailed = sourcesFailed;
        liveProgress.sourcesDone++;
        const msg = err instanceof Error ? err.message : String(err);
        pushProgressEvent("err", `${src.name} failed: ${msg.slice(0, 90)}`);
        errors.push(`${src.name}: ${msg} (skipped — other sources continued)`);
        sourceUpdates.set(src.id, {
          lastFetchedAt: now,
          lastError: msg.slice(0, 180),
          ingestedDelta: 0,
        });
      }
    })
  );

  if (sourcesFailed > 0 || sourcesSkipped > 0) {
    notes.push(
      `Source summary: ${sourcesSucceeded} succeeded, ${sourcesFailed} unreachable/failed, ${sourcesSkipped} skipped (unconfigured). No sources were paused.`
    );
  }

  // Step 3: Cluster BOTH newly fetched items AND any previously queued unprocessed items
  liveProgress.phase = "trends_clustering";
  liveProgress.phaseLabel = "Clustering topics & checking live trends...";
  const itemsToCluster = [...freshlyFetched, ...pendingRawItems];
  const clusters = clusterFeedItems(itemsToCluster);
  clustersCreated = clusters.length;
  liveProgress.clustersCreated = clustersCreated;

  // Step 3b: Fetch live Business & Finance trending keywords (SerpApi cached / free RSS fallback)
  let trendingSnapshot = await fetchTrendingSnapshot({
    geo: settings.trendingGeo ?? "IN",
    cacheHours: settings.trendingCacheHours ?? 5,
  }).catch(() => null);

  // Inject admin-supplied custom keywords for this run (prioritizes matching stories!)
  if (customKeywords.length > 0) {
    const manualEntries = customKeywords.map((query) => ({
      query,
      geo: settings.trendingGeo ?? "IN",
      source: "serpapi" as const,
      searchVolume: null,
    }));
    if (trendingSnapshot) {
      trendingSnapshot = {
        ...trendingSnapshot,
        keywords: [...manualEntries, ...trendingSnapshot.keywords],
      };
    } else {
      trendingSnapshot = {
        source: "rss_fallback",
        geo: settings.trendingGeo ?? "IN",
        fetchedAt: new Date().toISOString(),
        fromCache: false,
        keywords: manualEntries,
        headlineTokens: [],
      };
    }
    pushProgressEvent(
      "info",
      `Injected ${customKeywords.length} custom keyword(s): ${customKeywords.join(", ")}`
    );
    notes.push(`Custom keywords injected: ${customKeywords.join(", ")}.`);
  }

  if (trendingSnapshot) {
    const srcName =
      trendingSnapshot.source === "serpapi" ? "SerpApi Finance" : "Free RSS";
    pushProgressEvent(
      "info",
      `Trends loaded from ${srcName}${trendingSnapshot.fromCache ? " (cached)" : ""}: ${trendingSnapshot.keywords.length} keywords.`
    );
    notes.push(
      `Trending check (${srcName}${
        trendingSnapshot.fromCache ? " · cached" : ""
      }, geo=${trendingSnapshot.geo}): ${trendingSnapshot.keywords.length} keywords loaded.`
    );
    if (trendingSnapshot.note) notes.push(trendingSnapshot.note);
  }

  // Score every cluster & attach trending metadata to all its raw items
  const rawItemTrending = new Map<string, TrendingEvaluation>();
  const scoredClusters = clusters
    .map((cluster) => {
      const trending = scoreClusterTrending(cluster, trendingSnapshot);
      for (const item of cluster.items) {
        rawItemTrending.set(item.id, trending);
      }
      return { cluster, trending };
    })
    .sort((a, b) => b.trending.trendingScore - a.trending.trendingScore);

  const trendingClusterCount = scoredClusters.filter(
    (s) => s.trending.isTrending
  ).length;
  liveProgress.trendingCount = trendingClusterCount;
  if (trendingClusterCount > 0) {
    pushProgressEvent(
      "info",
      `Found ${trendingClusterCount} trending topic(s) — prioritizing hottest stories first.`
    );
    notes.push(
      `Marked ${trendingClusterCount} topic cluster(s) as Trending — prioritizing highest-scoring topics first.`
    );
  }

  if (clusters.length === 0) {
    notes.push("No new or pending feed items found across enabled sources.");
  } else if (pendingRawItems.length > 0) {
    notes.push(
      `Combined ${freshlyFetched.length} new + ${pendingRawItems.length} pending backlog item(s) into ${clusters.length} topic cluster(s).`
    );
  }

  const maxPerRun = Math.max(1, Math.min(50, settings.maxArticlesPerRun));
  const maxPerDay = Math.max(1, Math.min(100, settings.maxArticlesPerDay ?? 15));
  const generationMode = settings.pipelineGenerationMode ?? "trending_only";
  const minTrendScore = Math.max(0, Math.min(100, settings.minTrendingScoreForAuto ?? 40));

  // AdSense / SEO safety: enforce rolling 24h cap & skip near-duplicate headlines from last 48h
  let generatedLast24h = 0;
  let recentTitleSets: Array<{ title: string; words: Set<string> }> = [];
  const toWordSet = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(
          (w) =>
            w.length >= 3 &&
            ![
              "the",
              "and",
              "for",
              "with",
              "from",
              "into",
              "that",
              "this",
              "key",
              "dec",
              "nov",
              "jan",
              "update",
              "briefing",
            ].includes(w)
        )
    );
  const titleSimilarity = (a: Set<string>, b: Set<string>) => {
    if (a.size === 0 || b.size === 0) return 0;
    let shared = 0;
    for (const w of a) if (b.has(w)) shared++;
    return shared / new Set([...a, ...b]).size;
  };

  try {
    const pool = await ensureDatabase();
    const [cntRes, titlesRes] = await Promise.all([
      pool.query<{ n: number }>(
        `SELECT count(*)::int AS n FROM articles WHERE created_at >= NOW() - INTERVAL '24 hours'`
      ),
      pool.query<{ title: string }>(
        `SELECT COALESCE(data->>'title', '') AS title
         FROM articles
         WHERE created_at >= NOW() - INTERVAL '48 hours' AND status <> 'rejected'
         LIMIT 200`
      ),
    ]);
    generatedLast24h = cntRes.rows[0]?.n ?? 0;
    recentTitleSets = titlesRes.rows
      .map((r) => ({ title: r.title, words: toWordSet(r.title) }))
      .filter((x) => x.words.size >= 2);
  } catch {
    // Non-fatal — fall back to per-run cap only
  }

  const remainingDailyQuota = Math.max(0, maxPerDay - generatedLast24h);
  const maxToGenerate = Math.min(maxPerRun, remainingDailyQuota);
  if (remainingDailyQuota === 0) {
    notes.push(
      `Daily safety cap reached (${generatedLast24h}/${maxPerDay} articles in last 24h). Skipped new generation to protect SEO & AdSense health.`
    );
    pushProgressEvent(
      "warn",
      `Daily cap reached (${generatedLast24h}/${maxPerDay}). Skipping generation.`
    );
  }

  let candidateClusters = scoredClusters;
  if (generationMode === "fetch_only" || remainingDailyQuota === 0) {
    candidateClusters = [];
    if (generationMode === "fetch_only") {
      notes.push(
        `Fetch-only mode: tagged ${trendingClusterCount} trending topic(s) across ${clusters.length} cluster(s). Skipped LLM generation (0 AI tokens used).`
      );
      pushProgressEvent(
        "info",
        `Fetch-only mode: ${trendingClusterCount} trending found — 0 AI tokens spent.`
      );
    }
  } else if (generationMode === "trending_only") {
    candidateClusters = scoredClusters.filter(
      (s) => s.trending.isTrending || s.trending.trendingScore >= minTrendScore
    );
    const skippedCount = scoredClusters.length - candidateClusters.length;
    if (skippedCount > 0) {
      notes.push(
        `Trending-only filter: selected ${candidateClusters.length} trending/high-score topic(s) (score ≥ ${minTrendScore}); skipped ${skippedCount} non-trending item(s) to save AI tokens.`
      );
      pushProgressEvent(
        "info",
        `Trending filter: ${candidateClusters.length} queued, ${skippedCount} non-trending skipped (saved tokens).`
      );
    }
  }

  // Filter out clusters whose headline closely duplicates any article from the last 48h
  if (candidateClusters.length > 0 && recentTitleSets.length > 0) {
    let dupSkipped = 0;
    const deduped = candidateClusters.filter((s) => {
      const hint = s.cluster.items[0]?.title || "";
      const words = toWordSet(hint);
      const isDup = recentTitleSets.some(
        (r) => titleSimilarity(words, r.words) >= 0.58
      );
      if (isDup) {
        dupSkipped++;
        return false;
      }
      return true;
    });
    if (dupSkipped > 0) {
      notes.push(
        `Duplicate headline guard: skipped ${dupSkipped} topic(s) already covered in the last 48 hours.`
      );
      pushProgressEvent(
        "info",
        `Duplicate guard skipped ${dupSkipped} already-covered story/stories.`
      );
    }
    candidateClusters = deduped;
  }

  const selectedClusters = candidateClusters.slice(0, maxToGenerate);
  liveProgress.phase = "generating";
  liveProgress.articlesTotal = selectedClusters.length;
  liveProgress.phaseLabel =
    selectedClusters.length > 0
      ? `Generating 0 of ${selectedClusters.length} briefings...`
      : generationMode === "fetch_only"
      ? "Fetch-only run complete (0 AI tokens used)."
      : "No trending topics qualified for generation this run.";

  if (clusters.length > maxToGenerate) {
    notes.push(
      `Clustered ${clusters.length} topics; capped generation at ${maxToGenerate} per run (${clusters.length - maxToGenerate} remaining in backlog for next run).`
    );
  }

  // Persist fetched + trending-scored raw items immediately BEFORE generation begins.
  // Even if a serverless timeout stops generation later, zero fetched/trending items are lost.
  const attachTrending = (item: RawFeedItem): RawFeedItem => {
    const trending = rawItemTrending.get(item.id);
    if (!trending) return item;
    return {
      ...item,
      isTrending: trending.isTrending,
      trendingScore: trending.trendingScore,
      trendingKeywords: trending.trendingKeywords,
      trendingReasons: trending.trendingReasons,
    };
  };
  const scoredPendingToPersist = pendingRawItems
    .filter((item) => {
      const next = rawItemTrending.get(item.id);
      if (!next) return false;
      const prevKeywords = (item.trendingKeywords ?? []).join("|");
      const nextKeywords = next.trendingKeywords.join("|");
      return (
        Boolean(item.isTrending) !== next.isTrending ||
        (item.trendingScore ?? 0) !== next.trendingScore ||
        prevKeywords !== nextKeywords
      );
    })
    .map(attachTrending);
  const scoredFreshToPersist = freshlyFetched.map(attachTrending);
  await persistPipelineFetchStage({
    sourceUpdates,
    rawItems: [...scoredFreshToPersist, ...scoredPendingToPersist],
  });

  // Step 4: Synthesize original briefings + cover image + quality gate (saving each article immediately)
  let cancelledByAdmin = false;
  let stoppedForTimeBudget = false;
  const MIN_ARTICLE_START_MS = 16_000;
  for (let idx = 0; idx < selectedClusters.length; idx++) {
    const { cluster, trending } = selectedClusters[idx];
    if (cancelRequested) {
      cancelledByAdmin = true;
      pushProgressEvent(
        "warn",
        `Cancelled after generating ${articlesGenerated} of ${selectedClusters.length} article(s).`
      );
      notes.push(
        `Pipeline cancelled by admin after generating ${articlesGenerated} article(s). Remaining items stayed unprocessed.`
      );
      break;
    }
    if (typeof deadlineMs === "number") {
      const remainingMs = deadlineMs - Date.now();
      if (remainingMs < MIN_ARTICLE_START_MS) {
        stoppedForTimeBudget = true;
        const deferred = selectedClusters.length - idx;
        const budgetNote = `Time budget reached (${Math.max(0, Math.round(remainingMs / 1000))}s left) after saving ${articlesGenerated} article(s). ${deferred} queued topic(s) remain saved in PostgreSQL for the next cron run.`;
        pushProgressEvent("warn", budgetNote);
        notes.push(budgetNote);
        break;
      }
    }
    const headlineHint = cluster.items[0]?.title?.slice(0, 80) || "Untitled topic";
    liveProgress.currentArticleTitle = headlineHint;
    liveProgress.phaseLabel = `Generating ${idx + 1} of ${selectedClusters.length}: ${headlineHint}`;
    pushProgressEvent(
      "info",
      `[${idx + 1}/${selectedClusters.length}] Drafting "${headlineHint}"${
        trending.isTrending ? ` (Trending ${trending.trendingScore})` : ""
      }`
    );
    try {
      const sourceHintCategory = cluster.items[0].category;
      const briefing = await synthesizeBriefing(
        cluster.items,
        sourceHintCategory,
        settings,
        {
          timeoutMs: llmTimeoutMs,
          deadlineMs,
        }
      );

      if (briefing.attempts.length > 0) {
        notes.push(
          `LLM rotation [${sourceHintCategory}]: ${briefing.attempts.join(" → ")}`
        );
      }

      const fullText = [
        briefing.summary,
        ...briefing.sections.map((s) => s.body),
        ...briefing.keyTakeaways,
        briefing.whatToWatch,
      ].join(" ");

      // Classify categories strictly from the ARTICLE content (1–3 categories),
      // never blindly copying the news source's category.
      const articleCategories = resolveArticleCategories({
        llmCategories: briefing.categories,
        title: briefing.title,
        summary: briefing.summary,
        tags: briefing.tags,
        tickers: briefing.tickers,
        bodyText: fullText,
        fallback: sourceHintCategory,
      });
      const primaryCategory = articleCategories[0];

      let slug = slugify(briefing.title) || createId("brief");
      if (existingSlugs.has(slug)) {
        slug = `${slug.slice(0, 62).replace(/-+$/g, "")}-${Date.now().toString(36).slice(-4)}`;
      }
      existingSlugs.add(slug);

      const sourcesRefs = cluster.items.map((item) => ({
        name: item.sourceName,
        url: item.url,
        title: item.title,
        type: item.sourceType,
        publishedAt: item.publishedAt,
        isPrimarySource: item.isPrimarySource,
      }));

      const quality = evaluateArticleQuality({
        title: briefing.title,
        summary: briefing.summary,
        sections: briefing.sections,
        keyTakeaways: briefing.keyTakeaways,
        whatToWatch: briefing.whatToWatch,
        sources: sourcesRefs,
        rawSourceTexts: cluster.items.map((i) => `${i.title} ${i.snippet}`),
        config: settings.qualityGate,
      });

      const cover = await generateArticleCover({
        slug,
        title: briefing.title,
        category: primaryCategory,
        tickers: briefing.tickers,
        sentiment: briefing.sentiment,
        imagePrompt: briefing.imagePrompt,
        settings,
      });

      // Apply admin-configurable publishing mode.
      // When autoPublishTrendingAlways is enabled, trending topics publish immediately
      // irrespective of quality gate so they never get stuck in draft/flagged.
      let status: ArticleStatus = "draft";
      const forceTrendingPublish =
        Boolean(settings.autoPublishTrendingAlways) && trending.isTrending;
      if (settings.publishingMode === "auto_publish" || forceTrendingPublish) {
        status = "published";
        autoPublished++;
      } else if (settings.publishingMode === "auto_publish_gated") {
        if (quality.passedGate) {
          status = "published";
          autoPublished++;
        } else {
          status = "flagged";
          flagged++;
        }
      } else {
        // draft mode
        status = quality.passedGate ? "draft" : "flagged";
        if (status === "flagged") flagged++;
        else queuedForReview++;
      }

      const author = pickAuthorFromList(dbAuthors, {
        category: primaryCategory,
        title: briefing.title,
        summary: briefing.summary,
      });

      const nowIso = new Date().toISOString();
      const article: Article = {
        id: createId("art"),
        slug,
        title: briefing.title,
        subtitle: briefing.subtitle,
        category: primaryCategory,
        categories: articleCategories,
        tags: briefing.tags,
        tickers: briefing.tickers,
        summary: briefing.summary,
        keyTakeaways: briefing.keyTakeaways,
        sections: briefing.sections,
        whatToWatch: briefing.whatToWatch,
        imageUrl: cover.url,
        imageAlt: cover.altText || `Editorial cover for ${briefing.title}`,
        imagePrompt: briefing.imagePrompt,
        imageProviderUsed: cover.providerUsed,
        ...(cover.stockPhotoId ? { stockPhotoId: cover.stockPhotoId } : {}),
        ...(cover.imageCreditName ? { imageCreditName: cover.imageCreditName } : {}),
        ...(cover.imageCreditUrl ? { imageCreditUrl: cover.imageCreditUrl } : {}),
        ...(cover.imageSourceName ? { imageSourceName: cover.imageSourceName } : {}),
        ...(cover.imageSourceUrl ? { imageSourceUrl: cover.imageSourceUrl } : {}),
        textProviderUsed: briefing.providerUsed,
        sources: sourcesRefs,
        quality,
        status,
        featured: false,
        readTimeMinutes: estimateReadTime(fullText),
        sentiment: briefing.sentiment,
        articleFormat: briefing.articleFormat,
        showStockTable: briefing.showStockTable,
        authorLabel: author.name,
        authorSlug: author.slug,
        authorRole: author.role,
        authorBio: author.bio,
        authorLocation: author.location,
        authorAvatarInitials: author.avatarInitials,
        authorAvatarColor: author.avatarColor,
        seoTitle: briefing.seoTitle,
        seoDescription: briefing.seoDescription,
        createdAt: nowIso,
        updatedAt: nowIso,
        publishedAt: status === "published" ? nowIso : null,
        rawItemIds: cluster.items.map((item) => item.id),
        isTrending: trending.isTrending,
        trendingScore: trending.trendingScore,
        trendingKeywords: trending.trendingKeywords,
        trendingReasons: trending.trendingReasons,
      };

      // Persist this article + linked raw_items immediately so progress is never lost on timeout
      const linkedRawItems: RawFeedItem[] = cluster.items.map((item) => ({
        ...attachTrending(item),
        processed: status === "published",
        generatedArticleId: article.id,
        generatedArticleSlug: article.slug,
        generatedArticleStatus: article.status,
      }));
      await persistPipelineArticle({
        article,
        rawItems: linkedRawItems,
      });

      articlesGenerated++;
      liveProgress.articlesDone = articlesGenerated;
      liveProgress.autoPublished = autoPublished;
      liveProgress.queuedForReview = queuedForReview;
      liveProgress.flagged = flagged;
      pushProgressEvent(
        status === "published" ? "ok" : status === "flagged" ? "warn" : "ok",
        `Saved "${article.title.slice(0, 68)}" → ${status.toUpperCase()} (${briefing.providerUsed})`
      );
    } catch (err) {
      if (err instanceof SynthesisBudgetError) {
        stoppedForTimeBudget = true;
        const deferred = selectedClusters.length - idx;
        const budgetNote = `${err.message} Saved ${articlesGenerated} article(s); ${deferred} queued topic(s) remain saved for the next cron run.`;
        pushProgressEvent("warn", budgetNote);
        notes.push(budgetNote);
        break;
      }
      const msg = err instanceof Error ? err.message : String(err);
      pushProgressEvent("err", `Synthesis failed: ${msg.slice(0, 110)}`);
      errors.push(`Cluster synthesis failed: ${msg.slice(0, 160)}`);
    }
  }

  // Auto-purge expired unpublished drafts/flagged articles and old unprocessed raw items
  // (only if enough time budget remains on cron runs)
  if (!deadlineMs || deadlineMs - Date.now() >= 6_000) {
    try {
      const cleaned = await cleanupExpiredStorage({
        rawItemRetentionDays: settings.rawItemRetentionDays ?? 7,
        draftArticleRetentionDays: settings.draftArticleRetentionDays ?? 14,
      });
      if (cleaned.deletedArticles > 0 || cleaned.deletedRawItems > 0) {
        const cleanNote = `Storage cleanup: removed ${cleaned.deletedRawItems} expired fetched item(s), ${cleaned.deletedArticles} expired draft/flagged article(s), and ${cleaned.deletedFiles} unused local image(s).`;
        pushProgressEvent("info", cleanNote);
        notes.push(cleanNote);
      }
    } catch {
      // Non-fatal cleanup error
    }
  }

  const finishedAt = new Date().toISOString();
  const status: PipelineRunLog["status"] =
    cancelledByAdmin || stoppedForTimeBudget
      ? "partial"
      : errors.length === 0
      ? "success"
      : articlesGenerated > 0 || itemsFetched > 0
      ? "partial"
      : "failed";

  notes.push(
    `Publishing mode: ${settings.publishingMode}. Auto-published: ${autoPublished}, Draft queue: ${queuedForReview}, Flagged: ${flagged}.`
  );

  const runLog: PipelineRunLog = {
    id: runLogId,
    startedAt,
    finishedAt,
    trigger,
    status,
    sourcesChecked,
    itemsFetched,
    newItems: newItemsCount,
    clustersCreated,
    articlesGenerated,
    autoPublished,
    queuedForReview,
    flagged,
    errors,
    notes,
  };

  liveProgress.phase = "saving";
  liveProgress.phaseLabel = "Saving final run log to PostgreSQL...";
  pushProgressEvent("info", "Saving run log to PostgreSQL...");

  await upsertPipelineLog(runLog);

  pushProgressEvent(
    "ok",
    `Done: ${articlesGenerated} created (${autoPublished} published, ${queuedForReview} draft, ${flagged} flagged).`
  );
  return runLog;
}

/**
 * Manually generate a single article from a fetched raw_items row.
 * Marks the fetched item processed = true ONLY if the article is immediately published.
 */
export async function generateArticleFromRawItem(rawItemId: string): Promise<{
  article: Article;
  rawItem: RawFeedItem;
}> {
  const rawItem = await getRawItemById(rawItemId);
  if (!rawItem) {
    throw new Error("Fetched feed item not found");
  }
  const [settings, dbAuthors] = await Promise.all([getSettings(), getAuthors()]);
  const cachedTrends = await getLatestCachedTrendingSnapshot(
    settings.trendingGeo ?? "IN"
  );
  const singleTrending = scoreClusterTrending(
    {
      id: rawItem.id,
      items: [rawItem],
      hasPrimarySource: rawItem.isPrimarySource,
      distinctSourceCount: 1,
    },
    cachedTrends
  );
  const enrichedRawItem: RawFeedItem = {
    ...rawItem,
    isTrending: rawItem.isTrending || singleTrending.isTrending,
    trendingScore: Math.max(
      rawItem.trendingScore ?? 0,
      singleTrending.trendingScore
    ),
    trendingKeywords:
      (rawItem.trendingKeywords?.length ?? 0) > 0
        ? rawItem.trendingKeywords
        : singleTrending.trendingKeywords,
    trendingReasons:
      (rawItem.trendingReasons?.length ?? 0) > 0
        ? rawItem.trendingReasons
        : singleTrending.trendingReasons,
  };
  const briefing = await synthesizeBriefing(
    [enrichedRawItem],
    rawItem.category,
    settings
  );

  const existingArticle = await findExistingArticleForRawItem({
    generatedArticleId: rawItem.generatedArticleId,
    url: rawItem.url,
  });

  const slugBase = slugify(briefing.title) || createId("brief");
  const slug =
    existingArticle?.slug ||
    `${slugBase.slice(0, 62).replace(/-+$/g, "")}-${Date.now().toString(36).slice(-4)}`;

  const sourcesRefs = [
    {
      name: rawItem.sourceName,
      url: rawItem.url,
      title: rawItem.title,
      type: rawItem.sourceType,
      publishedAt: rawItem.publishedAt,
      isPrimarySource: rawItem.isPrimarySource,
    },
  ];

  const quality = evaluateArticleQuality({
    title: briefing.title,
    summary: briefing.summary,
    sections: briefing.sections,
    keyTakeaways: briefing.keyTakeaways,
    whatToWatch: briefing.whatToWatch,
    sources: sourcesRefs,
    rawSourceTexts: [`${rawItem.title} ${rawItem.snippet}`],
    config: settings.qualityGate,
    allowSingleSource: true,
  });

  const fullText = [
    briefing.summary,
    ...briefing.sections.map((s) => s.body),
    ...briefing.keyTakeaways,
    briefing.whatToWatch,
  ].join(" ");

  const articleCategories = resolveArticleCategories({
    llmCategories: briefing.categories,
    title: briefing.title,
    summary: briefing.summary,
    tags: briefing.tags,
    tickers: briefing.tickers,
    bodyText: fullText,
    fallback: rawItem.category,
  });
  const primaryCategory = articleCategories[0];

  const cover = await generateArticleCover({
    slug,
    title: briefing.title,
    category: primaryCategory,
    tickers: briefing.tickers,
    sentiment: briefing.sentiment,
    imagePrompt: briefing.imagePrompt,
    settings,
  });

  let status: ArticleStatus = "draft";
  if (settings.publishingMode === "auto_publish") {
    status = "published";
  } else if (settings.publishingMode === "auto_publish_gated") {
    status = quality.passedGate ? "published" : "flagged";
  } else {
    status = quality.passedGate ? "draft" : "flagged";
  }

  const author = pickAuthorFromList(dbAuthors, {
    category: primaryCategory,
    title: briefing.title,
    summary: briefing.summary,
  });

  const nowIso = new Date().toISOString();
  const article: Article = {
    id: existingArticle?.id || createId("art"),
    slug,
    title: briefing.title,
    subtitle: briefing.subtitle,
    category: primaryCategory,
    categories: articleCategories,
    tags: briefing.tags,
    tickers: briefing.tickers,
    summary: briefing.summary,
    keyTakeaways: briefing.keyTakeaways,
    sections: briefing.sections,
    whatToWatch: briefing.whatToWatch,
    imageUrl: cover.url,
    imageAlt: cover.altText || `Editorial cover for ${briefing.title}`,
    imagePrompt: briefing.imagePrompt,
    imageProviderUsed: cover.providerUsed,
    ...(cover.stockPhotoId ? { stockPhotoId: cover.stockPhotoId } : {}),
    ...(cover.imageCreditName ? { imageCreditName: cover.imageCreditName } : {}),
    ...(cover.imageCreditUrl ? { imageCreditUrl: cover.imageCreditUrl } : {}),
    ...(cover.imageSourceName ? { imageSourceName: cover.imageSourceName } : {}),
    ...(cover.imageSourceUrl ? { imageSourceUrl: cover.imageSourceUrl } : {}),
    textProviderUsed: briefing.providerUsed,
    sources: sourcesRefs,
    quality,
    status,
    featured: existingArticle?.featured ?? false,
    readTimeMinutes: estimateReadTime(fullText),
    sentiment: briefing.sentiment,
    articleFormat: briefing.articleFormat,
    showStockTable: briefing.showStockTable,
    authorLabel: author.name,
    authorSlug: author.slug,
    authorRole: author.role,
    authorBio: author.bio,
    authorLocation: author.location,
    authorAvatarInitials: author.avatarInitials,
    authorAvatarColor: author.avatarColor,
    seoTitle: briefing.seoTitle,
    seoDescription: briefing.seoDescription,
    createdAt: existingArticle?.createdAt ?? nowIso,
    updatedAt: nowIso,
    publishedAt:
      status === "published"
        ? existingArticle?.publishedAt ?? nowIso
        : null,
    rawItemIds: [rawItem.id],
    isTrending: enrichedRawItem.isTrending,
    trendingScore: enrichedRawItem.trendingScore,
    trendingKeywords: enrichedRawItem.trendingKeywords,
    trendingReasons: enrichedRawItem.trendingReasons,
  };

  const updatedRaw = await saveSingleGeneratedArticle({
    article,
    rawItem: enrichedRawItem,
  });
  return { article, rawItem: updatedRaw };
}
