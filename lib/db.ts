import fs from "node:fs/promises";
import path from "node:path";
import type { PoolClient } from "pg";
import { saveEditorialSvgCover } from "./cover";
import { DEFAULT_NAV_ITEMS } from "./default-nav";
import { DEFAULT_LEARNING_CHAPTERS, DEFAULT_LEARNING_MODULES } from "./learn-seed";
import { ensureDatabase } from "./pg";
import { extractArticleSlugFromPath } from "./routes";
import { DEFAULT_SETTINGS } from "./seed";
import type {
  Article,
  AuthorProfile,
  AutomationSettings,
  DatabaseSchema,
  LearnLevel,
  LearnQuizItem,
  LearningChapter,
  LearningChapterBnContent,
  LearningModule,
  LearningVisual,
  NavItem,
  NavLocation,
  NewsCategory,
  NewsSource,
  PipelineRunLog,
  RawFeedItem,
  SitePage,
} from "./types";

let seedAssetsPromise: Promise<void> | null = null;
const READ_CACHE_TTL_MS = 60_000;
let settingsCache: { data: AutomationSettings; fetchedAt: number } | null = null;
let authorsCache: { data: AuthorProfile[]; fetchedAt: number } | null = null;
const cardsCache = new Map<string, { data: Article[]; fetchedAt: number }>();
const articleBySlugCache = new Map<string, { data: Article | null; fetchedAt: number }>();
const neighborsCache = new Map<
  string,
  { data: { prev: Article | null; next: Article | null }; fetchedAt: number }
>();
let categoryCountsCache: { data: Array<[string, number]>; fetchedAt: number } | null = null;

function safeRevalidateTag(tag: string): void {
  try {
    void import("next/cache")
      .then((m) => m.revalidateTag(tag, "max"))
      .catch(() => {
        // Ignore outside Next.js request context
      });
  } catch {
    // Ignore outside Next.js request context
  }
}

export function invalidateArticlesCache(): void {
  cardsCache.clear();
  articleBySlugCache.clear();
  neighborsCache.clear();
  categoryCountsCache = null;
  safeRevalidateTag("articles");
}

export function invalidateSettingsCache(): void {
  settingsCache = null;
  safeRevalidateTag("settings");
}

export function invalidateAuthorsCache(): void {
  authorsCache = null;
  safeRevalidateTag("authors");
}

async function ensureSeedCoverImages(articles: Article[]): Promise<void> {
  if (seedAssetsPromise) return seedAssetsPromise;
  seedAssetsPromise = (async () => {
    const dir = path.join(process.cwd(), "public", "generated");
    await fs.mkdir(dir, { recursive: true });
    for (const article of articles) {
      if (!article.imageUrl.startsWith("/generated/") || !article.imageUrl.endsWith(".svg")) {
        continue;
      }
      const target = path.join(process.cwd(), "public", article.imageUrl.replace(/^\//, ""));
      try {
        await fs.access(target);
      } catch {
        await saveEditorialSvgCover({
          slug: article.slug,
          title: article.title,
          category: article.category,
          tickers: article.tickers,
          sentiment: article.sentiment,
        });
      }
    }
  })().catch(() => {
    seedAssetsPromise = null;
  });
  return seedAssetsPromise;
}

function mergeSettings(raw: Partial<AutomationSettings> | null | undefined): AutomationSettings {
  const mergedDefaultModels = {
    ...(DEFAULT_SETTINGS.defaultModels ?? {}),
    ...(raw?.defaultModels ?? {}),
  };
  const openaiModel =
    raw?.openaiModel?.trim() ||
    mergedDefaultModels.openai ||
    DEFAULT_SETTINGS.openaiModel;
  const geminiModel =
    raw?.geminiModel?.trim() ||
    mergedDefaultModels.gemini ||
    DEFAULT_SETTINGS.geminiModel;

  return {
    ...DEFAULT_SETTINGS,
    ...(raw ?? {}),
    defaultTextModel: raw?.defaultTextModel ?? "auto",
    openaiModel,
    geminiModel,
    articleUserPromptTemplate:
      raw?.articleUserPromptTemplate?.trim() ||
      DEFAULT_SETTINGS.articleUserPromptTemplate,
    imageStylePrompt:
      raw?.imageStylePrompt?.trim() || DEFAULT_SETTINGS.imageStylePrompt,
    defaultModels: {
      ...mergedDefaultModels,
      openai: openaiModel,
      gemini: geminiModel,
    },
    qualityGate: {
      ...DEFAULT_SETTINGS.qualityGate,
      ...(raw?.qualityGate ?? {}),
    },
  };
}

function mapSourceRow(row: {
  id: string;
  name: string;
  type: NewsSource["type"];
  url: string;
  default_category: NewsSource["defaultCategory"];
  is_primary_source: boolean;
  enabled: boolean;
  trust_level: NewsSource["trustLevel"];
  max_items_per_run: number;
  last_fetched_at: Date | string | null;
  last_error: string | null;
  articles_ingested: number;
}): NewsSource {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    url: row.url,
    defaultCategory: row.default_category,
    isPrimarySource: Boolean(row.is_primary_source),
    enabled: Boolean(row.enabled),
    trustLevel: row.trust_level,
    maxItemsPerRun: Number(row.max_items_per_run),
    lastFetchedAt: row.last_fetched_at
      ? new Date(row.last_fetched_at).toISOString()
      : null,
    lastError: row.last_error,
    articlesIngested: Number(row.articles_ingested ?? 0),
  };
}

export async function getSettings(): Promise<AutomationSettings> {
  if (settingsCache && Date.now() - settingsCache.fetchedAt < READ_CACHE_TTL_MS) {
    return settingsCache.data;
  }
  const pool = await ensureDatabase();
  const res = await pool.query<{ data: Partial<AutomationSettings> }>(
    `SELECT data FROM app_settings WHERE id = 'default' LIMIT 1`
  );
  const merged = mergeSettings(res.rows[0]?.data);
  settingsCache = { data: merged, fetchedAt: Date.now() };
  return merged;
}

export async function saveSettings(
  patch: Partial<Omit<AutomationSettings, "qualityGate" | "defaultModels">> & {
    qualityGate?: Partial<AutomationSettings["qualityGate"]>;
    defaultModels?: Partial<NonNullable<AutomationSettings["defaultModels"]>>;
  }
): Promise<AutomationSettings> {
  const pool = await ensureDatabase();
  const current = await getSettings();
  const nextDefaultModels = {
    ...(DEFAULT_SETTINGS.defaultModels ?? {}),
    ...(current.defaultModels ?? {}),
    ...(patch.defaultModels ?? {}),
  };
  if (patch.openaiModel?.trim()) nextDefaultModels.openai = patch.openaiModel.trim();
  if (patch.geminiModel?.trim()) nextDefaultModels.gemini = patch.geminiModel.trim();

  const merged: AutomationSettings = {
    ...current,
    ...patch,
    openaiModel: nextDefaultModels.openai || current.openaiModel || DEFAULT_SETTINGS.openaiModel,
    geminiModel: nextDefaultModels.gemini || current.geminiModel || DEFAULT_SETTINGS.geminiModel,
    defaultModels: nextDefaultModels,
    qualityGate: patch.qualityGate
      ? { ...current.qualityGate, ...patch.qualityGate }
      : current.qualityGate,
  };
  await pool.query(
    `INSERT INTO app_settings (id, data, updated_at)
     VALUES ('default', $1::jsonb, NOW())
     ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
    [JSON.stringify(merged)]
  );
  invalidateSettingsCache();
  return merged;
}

const CARD_PROJECTION_SQL = `jsonb_build_object(
  'id', id,
  'slug', slug,
  'title', data->>'title',
  'subtitle', COALESCE(data->>'subtitle', ''),
  'summary', LEFT(COALESCE(data->>'summary', ''), 240),
  'category', category,
  'categories', COALESCE(data->'categories', '[]'::jsonb),
  'tags', COALESCE(data->'tags', '[]'::jsonb),
  'tickers', COALESCE(data->'tickers', '[]'::jsonb),
  'imageUrl', COALESCE(data->>'imageUrl', ''),
  'imageAlt', COALESCE(data->>'imageAlt', ''),
  'authorLabel', COALESCE(data->>'authorLabel', 'InvestingRadar Desk'),
  'authorSlug', data->>'authorSlug',
  'readTimeMinutes', COALESCE((data->>'readTimeMinutes')::int, 3),
  'featured', featured,
  'isTrending', COALESCE((data->>'isTrending')::boolean, false),
  'status', status,
  'publishedAt', published_at,
  'createdAt', created_at,
  'updatedAt', updated_at,
  'sections', '[]'::jsonb,
  'keyTakeaways', '[]'::jsonb,
  'sources', '[]'::jsonb
)`;

const ADMIN_CARD_PROJECTION_SQL = `jsonb_build_object(
  'id', id,
  'slug', slug,
  'title', data->>'title',
  'subtitle', COALESCE(data->>'subtitle', ''),
  'summary', LEFT(COALESCE(data->>'summary', ''), 200),
  'category', category,
  'categories', COALESCE(data->'categories', '[]'::jsonb),
  'tags', COALESCE(data->'tags', '[]'::jsonb),
  'tickers', COALESCE(data->'tickers', '[]'::jsonb),
  'imageUrl', COALESCE(data->>'imageUrl', ''),
  'imageAlt', COALESCE(data->>'imageAlt', ''),
  'authorLabel', COALESCE(data->>'authorLabel', 'InvestingRadar Desk'),
  'authorSlug', data->>'authorSlug',
  'readTimeMinutes', COALESCE((data->>'readTimeMinutes')::int, 3),
  'featured', featured,
  'isTrending', COALESCE((data->>'isTrending')::boolean, false),
  'status', status,
  'sentiment', COALESCE(data->>'sentiment', 'neutral'),
  'quality', COALESCE(data->'quality', jsonb_build_object('originalityScore', 100, 'qualityScore', 100, 'maxNgramOverlapPercent', 0, 'passed', true, 'flags', '[]'::jsonb)) || jsonb_build_object('sourceCount', COALESCE((data->'quality'->>'sourceCount')::int, jsonb_array_length(COALESCE(data->'sources', '[]'::jsonb)))),
  'bodyHtml', '',
  'publishedAt', published_at,
  'createdAt', created_at,
  'updatedAt', updated_at,
  'sections', '[]'::jsonb,
  'keyTakeaways', '[]'::jsonb,
  'sources', '[]'::jsonb
)`;

export async function getAdminArticleCards(limit = 500): Promise<Article[]> {
  const pool = await ensureDatabase();
  const res = await pool.query<{ card: Article }>(
    `SELECT ${ADMIN_CARD_PROJECTION_SQL} AS card
     FROM articles
     ORDER BY COALESCE(published_at, created_at) DESC, created_at DESC
     LIMIT $1`,
    [Math.min(1000, Math.max(1, limit))]
  );
  return res.rows.map((r) => r.card);
}

export async function getRawItemsCount(): Promise<number> {
  const pool = await ensureDatabase();
  const res = await pool.query<{ n: number }>(
    `SELECT count(*)::int AS n FROM raw_items`
  );
  return res.rows[0]?.n ?? 0;
}

let viewCountsCache: { map: Map<string, number>; at: number } | null = null;

async function getArticleViewCountsMap(): Promise<Map<string, number>> {
  if (viewCountsCache && Date.now() - viewCountsCache.at < 30_000) {
    return viewCountsCache.map;
  }
  const map = new Map<string, number>();
  try {
    const pool = await ensureDatabase();
    const res = await pool.query<{ path: string; n: number }>(
      `SELECT path, count(*)::int AS n
       FROM visitor_events
       WHERE event_type = 'pageview'
         AND (path LIKE '/articles/%' OR path LIKE '/article/%/%')
       GROUP BY path`
    );
    for (const row of res.rows) {
      const slug = extractArticleSlugFromPath(row.path);
      if (slug) {
        map.set(slug, (map.get(slug) ?? 0) + row.n);
      }
    }
    viewCountsCache = { map, at: Date.now() };
  } catch {
    // Non-fatal — keep empty map
  }
  return map;
}

const topViewedCache = new Map<
  number,
  { rows: Array<{ slug: string; views: number }>; at: number }
>();

export async function getTopViewedArticleSlugs(
  days: number,
  limit = 12
): Promise<Array<{ slug: string; views: number }>> {
  const safeDays = days === 1 || days === 7 || days === 30 ? days : 0;
  const cached = topViewedCache.get(safeDays);
  if (cached && Date.now() - cached.at < 30_000) {
    return cached.rows.slice(0, limit);
  }
  try {
    const pool = await ensureDatabase();
    const res =
      safeDays > 0
        ? await pool.query<{ path: string; n: number }>(
            `SELECT path, count(*)::int AS n
             FROM visitor_events
             WHERE event_type = 'pageview'
               AND (path LIKE '/articles/%' OR path LIKE '/article/%/%')
               AND created_at >= NOW() - ($1::int * INTERVAL '1 day')
             GROUP BY path
             ORDER BY n DESC
             LIMIT 60`,
            [safeDays]
          )
        : await pool.query<{ path: string; n: number }>(
            `SELECT path, count(*)::int AS n
             FROM visitor_events
             WHERE event_type = 'pageview'
               AND (path LIKE '/articles/%' OR path LIKE '/article/%/%')
             GROUP BY path
             ORDER BY n DESC
             LIMIT 60`
          );

    const bySlug = new Map<string, number>();
    for (const r of res.rows) {
      const slug = extractArticleSlugFromPath(r.path);
      if (slug) {
        bySlug.set(slug, (bySlug.get(slug) ?? 0) + r.n);
      }
    }
    const rows = Array.from(bySlug.entries())
      .map(([slug, views]) => ({ slug, views }))
      .sort((a, b) => b.views - a.views);
    topViewedCache.set(safeDays, { rows, at: Date.now() });
    return rows.slice(0, limit);
  } catch {
    return [];
  }
}

export async function getPublishedArticleCards(options?: {
  category?: string;
  query?: string;
  limit?: number;
  offset?: number;
}): Promise<Article[]> {
  const limit = Math.min(200, Math.max(1, options?.limit ?? 120));
  const offset = Math.max(0, options?.offset ?? 0);
  const category = options?.category?.trim() || "All";
  const rawQuery = options?.query?.trim() ?? "";
  const cacheKey = `${category.toLowerCase()}|${rawQuery.toLowerCase()}|${limit}|${offset}`;

  const cached = cardsCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < READ_CACHE_TTL_MS) {
    return cached.data;
  }

  const pool = await ensureDatabase();
  const params: unknown[] = [];
  let where = `WHERE status = 'published'`;

  if (category !== "All") {
    params.push(category.toLowerCase());
    where += ` AND (LOWER(category) = $${params.length} OR EXISTS (SELECT 1 FROM jsonb_array_elements_text(COALESCE(data->'categories', '[]'::jsonb)) AS cat WHERE LOWER(cat) = $${params.length}))`;
  }

  const queryLower = rawQuery.toLowerCase();
  const tokens = queryLower
    .split(/\s+/)
    .map((t) => t.replace(/^#/, "").trim())
    .filter((t) => t.length >= 2);

  if (queryLower) {
    const filterTerms = tokens.length > 0 ? tokens : [queryLower];
    const tokenClauses = filterTerms.map((term) => {
      params.push(`%${term}%`);
      const p = `$${params.length}`;
      return `(LOWER(category) LIKE ${p} OR LOWER(data::text) LIKE ${p})`;
    });
    where += ` AND (${tokenClauses.join(" OR ")})`;
  }

  params.push(limit, offset);
  const res = await pool.query<{ data: Article }>(
    `SELECT ${CARD_PROJECTION_SQL} AS data
     FROM articles
     ${where}
     ORDER BY COALESCE(published_at, created_at) DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );

  let list = res.rows.map((r) => r.data);

  if (queryLower && list.length > 1) {
    const scoreCard = (a: Article): number => {
      const title = (a.title || "").toLowerCase();
      const summary = (a.summary || "").toLowerCase();
      const cats = [a.category, ...(a.categories ?? [])].map((c) => c.toLowerCase());
      const tags = (a.tags ?? []).map((t) => t.toLowerCase());
      const tickers = (a.tickers ?? []).map((t) => t.toLowerCase());
      let score = 0;
      if (title.includes(queryLower)) score += 16;
      if (tags.some((t) => t === queryLower)) score += 14;
      if (tickers.some((t) => t === queryLower)) score += 14;
      if (cats.some((c) => c === queryLower)) score += 8;
      if (summary.includes(queryLower)) score += 4;
      for (const tok of tokens.length > 0 ? tokens : [queryLower]) {
        if (title.includes(tok)) score += 5;
        if (tags.some((t) => t.includes(tok))) score += 5;
        if (tickers.some((t) => t.includes(tok))) score += 5;
        if (cats.some((c) => c.includes(tok))) score += 3;
      }
      return score;
    };
    list = list
      .map((a) => ({ a, s: scoreCard(a) }))
      .sort((x, y) => y.s - x.s)
      .map((x) => x.a);
  }

  const viewMap = await getArticleViewCountsMap();
  list = list.map((a) => ({
    ...a,
    viewCount: viewMap.get(a.slug) ?? 0,
  }));

  cardsCache.set(cacheKey, { data: list, fetchedAt: Date.now() });
  return list;
}

export async function getPublishedArticleNeighbors(
  currentId: string,
  refIso: string
): Promise<{ prev: Article | null; next: Article | null }> {
  const cached = neighborsCache.get(currentId);
  if (cached && Date.now() - cached.fetchedAt < READ_CACHE_TTL_MS) {
    return cached.data;
  }
  const pool = await ensureDatabase();
  const [olderRes, newerRes] = await Promise.all([
    pool.query<{ data: Article }>(
      `SELECT ${CARD_PROJECTION_SQL} AS data
       FROM articles
       WHERE status = 'published' AND id <> $1
         AND COALESCE(published_at, created_at) < $2::timestamptz
       ORDER BY COALESCE(published_at, created_at) DESC
       LIMIT 1`,
      [currentId, refIso]
    ),
    pool.query<{ data: Article }>(
      `SELECT ${CARD_PROJECTION_SQL} AS data
       FROM articles
       WHERE status = 'published' AND id <> $1
         AND COALESCE(published_at, created_at) > $2::timestamptz
       ORDER BY COALESCE(published_at, created_at) ASC
       LIMIT 1`,
      [currentId, refIso]
    ),
  ]);
  const result = {
    prev: olderRes.rows[0]?.data ?? null,
    next: newerRes.rows[0]?.data ?? null,
  };
  if (neighborsCache.size > 200) neighborsCache.clear();
  neighborsCache.set(currentId, { data: result, fetchedAt: Date.now() });
  return result;
}

export async function getPublishedCategoryCounts(): Promise<Array<[string, number]>> {
  if (
    categoryCountsCache &&
    Date.now() - categoryCountsCache.fetchedAt < READ_CACHE_TTL_MS
  ) {
    return categoryCountsCache.data;
  }
  const pool = await ensureDatabase();
  const res = await pool.query<{ cat: string; cnt: string }>(
    `SELECT c.cat, COUNT(DISTINCT a.id)::text AS cnt
     FROM articles a,
     LATERAL (
       SELECT a.category AS cat
       UNION
       SELECT jsonb_array_elements_text(COALESCE(a.data->'categories', '[]'::jsonb)) AS cat
     ) c
     WHERE a.status = 'published'
     GROUP BY c.cat`
  );
  const data: Array<[string, number]> = res.rows.map((r) => [r.cat, Number(r.cnt)]);
  categoryCountsCache = { data, fetchedAt: Date.now() };
  return data;
}

export async function getPublishedArticlesPaginated(options?: {
  category?: string;
  query?: string;
  page?: number;
  limit?: number;
}): Promise<{
  articles: Article[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}> {
  const pool = await ensureDatabase();
  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.min(100, Math.max(1, options?.limit ?? 30));
  const offset = (page - 1) * limit;
  const params: unknown[] = [];
  let where = `WHERE status = 'published'`;

  if (options?.category && options.category !== "All") {
    params.push(options.category.toLowerCase());
    where += ` AND (LOWER(category) = $${params.length} OR EXISTS (SELECT 1 FROM jsonb_array_elements_text(COALESCE(data->'categories', '[]'::jsonb)) AS cat WHERE LOWER(cat) = $${params.length}))`;
  }
  const rawQuery = options?.query?.trim() ?? "";
  if (rawQuery) {
    params.push(`%${rawQuery.toLowerCase()}%`);
    where += ` AND (LOWER(category) LIKE $${params.length} OR LOWER(data::text) LIKE $${params.length})`;
  }

  const countRes = await pool.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt FROM articles ${where}`,
    params
  );
  const total = Number(countRes.rows[0]?.cnt ?? 0);

  const articles = await getPublishedArticleCards({
    category: options?.category,
    query: options?.query,
    limit,
    offset,
  });
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    articles,
    total,
    page,
    limit,
    totalPages,
    hasMore: page < totalPages,
  };
}

export async function getPublishedArticles(options?: {
  category?: string;
  query?: string;
  limit?: number;
}): Promise<Article[]> {
  const pool = await ensureDatabase();
  const params: unknown[] = [];
  let where = `WHERE status = 'published'`;

  if (options?.category && options.category !== "All") {
    params.push(options.category.toLowerCase());
    where += ` AND (LOWER(category) = $${params.length} OR EXISTS (SELECT 1 FROM jsonb_array_elements_text(COALESCE(data->'categories', '[]'::jsonb)) AS cat WHERE LOWER(cat) = $${params.length}))`;
  }

  const rawQuery = options?.query?.trim() ?? "";
  const queryLower = rawQuery.toLowerCase();
  const tokens = queryLower
    .split(/\s+/)
    .map((t) => t.replace(/^#/, "").trim())
    .filter((t) => t.length >= 2);

  if (queryLower) {
    // Fast PostgreSQL pre-filter across headline, summary, category, tags, tickers, author & body
    const filterTerms = tokens.length > 0 ? tokens : [queryLower];
    const tokenClauses = filterTerms.map((term) => {
      params.push(`%${term}%`);
      const p = `$${params.length}`;
      return `(LOWER(category) LIKE ${p} OR LOWER(data::text) LIKE ${p})`;
    });
    where += ` AND (${tokenClauses.join(" OR ")})`;
  }

  const res = await pool.query<{ data: Article }>(
    `SELECT data FROM articles ${where} ORDER BY COALESCE(published_at, created_at) DESC`,
    params
  );

  let list = res.rows.map((r) => r.data);

  if (queryLower) {
    const scoreArticle = (a: Article): number => {
      const title = (a.title || "").toLowerCase();
      const subtitle = (a.subtitle || "").toLowerCase();
      const summary = (a.summary || "").toLowerCase();
      const author = (a.authorLabel || "").toLowerCase();
      const cats = [a.category, ...(a.categories ?? [])].map((c) => c.toLowerCase());
      const tags = (a.tags ?? []).map((t) => t.toLowerCase());
      const tickers = (a.tickers ?? []).map((t) => t.toLowerCase());
      const bodyText = (
        (a.bodyHtml || "") +
        " " +
        (a.sections ?? []).map((s) => `${s.heading} ${s.body}`).join(" ")
      ).toLowerCase();

      let score = 0;
      if (title.includes(queryLower)) score += 16;
      if (tags.some((t) => t === queryLower)) score += 14;
      if (tickers.some((t) => t === queryLower)) score += 14;
      if (cats.some((c) => c === queryLower)) score += 8;
      if (summary.includes(queryLower) || subtitle.includes(queryLower)) score += 6;
      if (author.includes(queryLower)) score += 6;
      if (bodyText.includes(queryLower)) score += 3;

      const checkTokens = tokens.length > 0 ? tokens : [queryLower];
      for (const tok of checkTokens) {
        if (title.includes(tok)) score += 5;
        if (tags.some((t) => t.includes(tok))) score += 5;
        if (tickers.some((t) => t.includes(tok))) score += 5;
        if (cats.some((c) => c.includes(tok))) score += 3;
        if (summary.includes(tok) || subtitle.includes(tok)) score += 2;
        if (author.includes(tok)) score += 2;
        if (bodyText.includes(tok)) score += 1;
      }
      return score;
    };

    list = list
      .map((article) => ({ article, score: scoreArticle(article) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const tsA = new Date(a.article.publishedAt ?? a.article.createdAt).getTime();
        const tsB = new Date(b.article.publishedAt ?? b.article.createdAt).getTime();
        return tsB - tsA;
      })
      .map((entry) => entry.article);
  }

  if (options?.limit && options.limit > 0) {
    list = list.slice(0, options.limit);
  }
  await ensureSeedCoverImages(list);
  return list;
}

export async function getArticles(options?: {
  includeAll?: boolean;
  status?: string;
  category?: string;
  query?: string;
}): Promise<Article[]> {
  if (!options?.includeAll) {
    return getPublishedArticles({
      category: options?.category,
      query: options?.query,
    });
  }
  const pool = await ensureDatabase();
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (options.status && options.status !== "all") {
    params.push(options.status);
    conditions.push(`status = $${params.length}`);
  }
  if (options.category && options.category !== "All") {
    params.push(options.category.toLowerCase());
    conditions.push(
      `(LOWER(category) = $${params.length} OR EXISTS (SELECT 1 FROM jsonb_array_elements_text(COALESCE(data->'categories', '[]'::jsonb)) AS cat WHERE LOWER(cat) = $${params.length}))`
    );
  }
  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const res = await pool.query<{ data: Article }>(
    `SELECT data FROM articles ${where} ORDER BY COALESCE(published_at, created_at) DESC`,
    params
  );
  let list = res.rows.map((r) => r.data);
  if (options.query) {
    const q = options.query.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          (a.categories ?? []).some((c) => c.toLowerCase().includes(q)) ||
          a.tickers.some((t) => t.toLowerCase().includes(q))
      );
    }
  }
  await ensureSeedCoverImages(list);
  return list;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const cached = articleBySlugCache.get(slug);
  if (cached && Date.now() - cached.fetchedAt < READ_CACHE_TTL_MS) {
    return cached.data;
  }
  const pool = await ensureDatabase();
  const res = await pool.query<{ data: Article }>(
    `SELECT data FROM articles WHERE slug = $1 LIMIT 1`,
    [slug]
  );
  const art = res.rows[0]?.data ?? null;
  if (art) await ensureSeedCoverImages([art]);
  if (articleBySlugCache.size > 200) articleBySlugCache.clear();
  articleBySlugCache.set(slug, { data: art, fetchedAt: Date.now() });
  return art;
}

export async function getArticleByIdOrSlug(idOrSlug: string): Promise<Article | null> {
  const pool = await ensureDatabase();
  const res = await pool.query<{ data: Article }>(
    `SELECT data FROM articles WHERE id = $1 OR slug = $1 LIMIT 1`,
    [idOrSlug]
  );
  return res.rows[0]?.data ?? null;
}

export async function createArticle(article: Article): Promise<Article> {
  const pool = await ensureDatabase();
  const res = await pool.query<{ data: Article }>(
    `INSERT INTO articles (id, slug, status, category, featured, published_at, created_at, updated_at, data)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
     RETURNING data`,
    [
      article.id,
      article.slug,
      article.status,
      article.category,
      article.featured,
      article.publishedAt,
      article.createdAt,
      article.updatedAt,
      JSON.stringify(article),
    ]
  );
  if (article.featured) {
    await pool.query(
      `UPDATE articles
       SET featured = FALSE, data = jsonb_set(data, '{featured}', 'false'::jsonb, true)
       WHERE id <> $1 AND featured = TRUE`,
      [article.id]
    );
  }
  invalidateArticlesCache();
  return res.rows[0].data;
}

export async function patchArticle(
  id: string,
  patch: Partial<
    Pick<
      Article,
      | "status"
      | "featured"
      | "slug"
      | "title"
      | "subtitle"
      | "summary"
      | "category"
      | "categories"
      | "tags"
      | "tickers"
      | "keyTakeaways"
      | "bodyHtml"
      | "whatToWatch"
      | "imageUrl"
      | "imageAlt"
      | "imageProviderUsed"
      | "stockPhotoId"
      | "imageCreditName"
      | "imageCreditUrl"
      | "imageSourceName"
      | "imageSourceUrl"
      | "seoTitle"
      | "seoDescription"
      | "readTimeMinutes"
      | "authorLabel"
      | "authorSlug"
      | "authorRole"
      | "authorBio"
      | "authorLocation"
      | "authorAvatarInitials"
      | "authorAvatarColor"
      | "sentiment"
    >
  >
): Promise<Article | null> {
  const pool = await ensureDatabase();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const res = await client.query<{ data: Article }>(
      `SELECT data FROM articles WHERE id = $1 LIMIT 1 FOR UPDATE`,
      [id]
    );
    const current = res.rows[0]?.data;
    if (!current) {
      await client.query("ROLLBACK");
      return null;
    }

    if (patch.featured === true) {
      await client.query(
        `UPDATE articles
         SET featured = FALSE, data = jsonb_set(data, '{featured}', 'false'::jsonb, true)
         WHERE id <> $1 AND featured = TRUE`,
        [id]
      );
    }

    const nowIso = new Date().toISOString();
    const nextStatus = patch.status ?? current.status;
    const updated: Article = {
      ...current,
      ...patch,
      status: nextStatus,
      publishedAt: nextStatus === "published" ? current.publishedAt ?? nowIso : null,
      updatedAt: nowIso,
    };

    await client.query(
      `UPDATE articles
       SET
         slug = $2,
         status = $3,
         category = $4,
         featured = $5,
         published_at = $6,
         updated_at = $7,
         data = $8::jsonb
       WHERE id = $1`,
      [
        id,
        updated.slug,
        updated.status,
        updated.category,
        updated.featured,
        updated.publishedAt,
        updated.updatedAt,
        JSON.stringify(updated),
      ]
    );

    // Keep linked raw_items synchronized:
    // Mark processed = true ONLY when the generated article is published!
    const rawIds = updated.rawItemIds ?? [];
    const sourceUrls = (updated.sources ?? []).map((s) => s.url).filter(Boolean);
    if (rawIds.length > 0 || sourceUrls.length > 0) {
      const isPublished = updated.status === "published";
      await client.query(
        `UPDATE raw_items
         SET data = jsonb_set(
           jsonb_set(
             jsonb_set(
               jsonb_set(data, '{processed}', $1::jsonb, true),
               '{generatedArticleId}', to_jsonb($2::text), true
             ),
             '{generatedArticleSlug}', to_jsonb($3::text), true
           ),
           '{generatedArticleStatus}', to_jsonb($4::text), true
         )
         WHERE id = ANY($5::text[])
            OR data->>'generatedArticleId' = $2
            OR (data->>'url' = ANY($6::text[]) AND (data->>'generatedArticleId' IS NULL OR data->>'generatedArticleId' = $2))`,
        [
          isPublished ? "true" : "false",
          updated.id,
          updated.slug,
          updated.status,
          rawIds,
          sourceUrls,
        ]
      );
    }

    await client.query("COMMIT");
    invalidateArticlesCache();
    return updated;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function deleteArticleById(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const existing = await client.query<{ data: Article }>(
      `SELECT data FROM articles WHERE id = $1 LIMIT 1`,
      [id]
    );
    const article = existing.rows[0]?.data;
    const res = await client.query(`DELETE FROM articles WHERE id = $1`, [id]);
    if ((res.rowCount ?? 0) > 0 && article) {
      const rawIds = article.rawItemIds ?? [];
      await client.query(
        `UPDATE raw_items
         SET data = (data - 'generatedArticleId' - 'generatedArticleSlug' - 'generatedArticleStatus')
           || '{"processed": false}'::jsonb
         WHERE id = ANY($1::text[])
            OR data->>'generatedArticleId' = $2`,
        [rawIds, id]
      );
    }
    await client.query("COMMIT");
    invalidateArticlesCache();
    return (res.rowCount ?? 0) > 0;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function getRawItems(options?: {
  status?: string;
  query?: string;
  limit?: number;
}): Promise<{
  items: RawFeedItem[];
  counts: { all: number; unprocessed: number; pendingPublish: number; processed: number };
}> {
  const pool = await ensureDatabase();
  // Run both queries in parallel and project only link metadata from articles (skip full HTML bodies)
  const [res, artRes] = await Promise.all([
    pool.query<{ data: RawFeedItem }>(
      `SELECT data FROM raw_items ORDER BY fetched_at DESC LIMIT 500`
    ),
    pool.query<{
      id: string;
      slug: string;
      status: Article["status"];
      sources: Array<{ url?: string }> | null;
    }>(
      `SELECT id, slug, status, COALESCE(data->'sources', '[]'::jsonb) AS sources FROM articles`
    ),
  ]);
  type LinkedArticleRef = {
    id: string;
    slug: string;
    status: Article["status"];
  };
  const articleByUrl = new Map<string, LinkedArticleRef>();
  const articleById = new Map<string, LinkedArticleRef>();
  for (const a of artRes.rows) {
    const ref: LinkedArticleRef = { id: a.id, slug: a.slug, status: a.status };
    articleById.set(a.id, ref);
    for (const s of a.sources ?? []) {
      if (s?.url && !articleByUrl.has(s.url)) {
        articleByUrl.set(s.url, ref);
      }
    }
  }

  const enriched = res.rows.map((r) => {
    const item = r.data;
    const linked =
      (item.generatedArticleId ? articleById.get(item.generatedArticleId) : undefined) ??
      articleByUrl.get(item.url);
    if (linked) {
      return {
        ...item,
        processed: linked.status === "published",
        generatedArticleId: linked.id,
        generatedArticleSlug: linked.slug,
        generatedArticleStatus: linked.status,
      };
    }
    return {
      ...item,
      processed: Boolean(item.processed),
      generatedArticleId: null,
      generatedArticleSlug: null,
      generatedArticleStatus: null,
    };
  });

  const counts = {
    all: enriched.length,
    unprocessed: enriched.filter((i) => !i.generatedArticleId && !i.processed).length,
    pendingPublish: enriched.filter(
      (i) => Boolean(i.generatedArticleId) && !i.processed
    ).length,
    processed: enriched.filter((i) => i.processed).length,
  };

  let filtered = enriched;
  if (options?.status === "unprocessed") {
    filtered = filtered.filter((i) => !i.generatedArticleId && !i.processed);
  } else if (options?.status === "pending_publish") {
    filtered = filtered.filter(
      (i) => Boolean(i.generatedArticleId) && !i.processed
    );
  } else if (options?.status === "processed") {
    filtered = filtered.filter((i) => i.processed);
  }

  if (options?.query?.trim()) {
    const q = options.query.trim().toLowerCase();
    filtered = filtered.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.sourceName.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }

  if (options?.limit && options.limit > 0) {
    filtered = filtered.slice(0, options.limit);
  }

  return { items: filtered, counts };
}

export async function getRawItemById(id: string): Promise<RawFeedItem | null> {
  const pool = await ensureDatabase();
  const res = await pool.query<{ data: RawFeedItem }>(
    `SELECT data FROM raw_items WHERE id = $1 LIMIT 1`,
    [id]
  );
  return res.rows[0]?.data ?? null;
}

export async function deleteRawItemsByIds(ids: string[]): Promise<number> {
  if (ids.length === 0) return 0;
  const pool = await ensureDatabase();
  const res = await pool.query(
    `DELETE FROM raw_items WHERE id = ANY($1::text[])`,
    [ids]
  );
  return res.rowCount ?? 0;
}

export async function setRawItemsProcessed(
  ids: string[],
  processed: boolean
): Promise<number> {
  if (ids.length === 0) return 0;
  const pool = await ensureDatabase();
  const res = await pool.query(
    `UPDATE raw_items
     SET data = jsonb_set(data, '{processed}', $2::jsonb, true)
     WHERE id = ANY($1::text[])`,
    [ids, processed ? "true" : "false"]
  );
  return res.rowCount ?? 0;
}

export async function findExistingArticleForRawItem(params: {
  generatedArticleId?: string | null;
  url?: string;
}): Promise<{
  id: string;
  slug: string;
  featured: boolean;
  createdAt: string;
  publishedAt: string | null;
  status: Article["status"];
} | null> {
  const pool = await ensureDatabase();
  if (params.generatedArticleId) {
    const byId = await pool.query<{
      id: string;
      slug: string;
      featured: boolean;
      created_at: Date | string;
      published_at: Date | string | null;
      status: Article["status"];
    }>(
      `SELECT id, slug, featured, created_at, published_at, status FROM articles WHERE id = $1 LIMIT 1`,
      [params.generatedArticleId]
    );
    const row = byId.rows[0];
    if (row) {
      return {
        id: row.id,
        slug: row.slug,
        featured: Boolean(row.featured),
        createdAt:
          row.created_at instanceof Date
            ? row.created_at.toISOString()
            : String(row.created_at),
        publishedAt: row.published_at
          ? row.published_at instanceof Date
            ? row.published_at.toISOString()
            : String(row.published_at)
          : null,
        status: row.status,
      };
    }
  }
  if (params.url) {
    const byUrl = await pool.query<{
      id: string;
      slug: string;
      featured: boolean;
      created_at: Date | string;
      published_at: Date | string | null;
      status: Article["status"];
    }>(
      `SELECT id, slug, featured, created_at, published_at, status
       FROM articles
       WHERE EXISTS (
         SELECT 1 FROM jsonb_array_elements(COALESCE(data->'sources', '[]'::jsonb)) AS s
         WHERE s->>'url' = $1
       )
       ORDER BY updated_at DESC
       LIMIT 1`,
      [params.url]
    );
    const row = byUrl.rows[0];
    if (row) {
      return {
        id: row.id,
        slug: row.slug,
        featured: Boolean(row.featured),
        createdAt:
          row.created_at instanceof Date
            ? row.created_at.toISOString()
            : String(row.created_at),
        publishedAt: row.published_at
          ? row.published_at instanceof Date
            ? row.published_at.toISOString()
            : String(row.published_at)
          : null,
        status: row.status,
      };
    }
  }
  return null;
}

export async function saveSingleGeneratedArticle(params: {
  article: Article;
  rawItem: RawFeedItem;
}): Promise<RawFeedItem> {
  const pool = await ensureDatabase();
  const client = await pool.connect();
  const updatedRaw: RawFeedItem = {
    ...params.rawItem,
    processed: params.article.status === "published",
    generatedArticleId: params.article.id,
    generatedArticleSlug: params.article.slug,
    generatedArticleStatus: params.article.status,
  };
  try {
    await client.query("BEGIN");
    await client.query(
      `INSERT INTO articles (id, slug, status, category, featured, published_at, created_at, updated_at, data)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
       ON CONFLICT (id) DO UPDATE SET
         slug = EXCLUDED.slug,
         status = EXCLUDED.status,
         category = EXCLUDED.category,
         featured = EXCLUDED.featured,
         published_at = EXCLUDED.published_at,
         updated_at = EXCLUDED.updated_at,
         data = EXCLUDED.data`,
      [
        params.article.id,
        params.article.slug,
        params.article.status,
        params.article.category,
        params.article.featured,
        params.article.publishedAt,
        params.article.createdAt,
        params.article.updatedAt,
        JSON.stringify(params.article),
      ]
    );
    await client.query(
      `INSERT INTO raw_items (id, data, fetched_at)
       VALUES ($1, $2::jsonb, $3)
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`,
      [updatedRaw.id, JSON.stringify(updatedRaw), updatedRaw.fetchedAt]
    );
    await client.query("COMMIT");
    invalidateArticlesCache();
    return updatedRaw;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function getSources(): Promise<NewsSource[]> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `SELECT id, name, type, url, default_category, is_primary_source, enabled, trust_level, max_items_per_run, last_fetched_at, last_error, articles_ingested
     FROM news_sources
     ORDER BY sort_order ASC, created_at ASC`
  );
  return res.rows.map(mapSourceRow);
}

export async function createSource(source: NewsSource): Promise<NewsSource> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO news_sources
      (id, name, type, url, default_category, is_primary_source, enabled, trust_level, max_items_per_run, last_fetched_at, last_error, articles_ingested, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM news_sources))
     RETURNING id, name, type, url, default_category, is_primary_source, enabled, trust_level, max_items_per_run, last_fetched_at, last_error, articles_ingested`,
    [
      source.id,
      source.name,
      source.type,
      source.url,
      source.defaultCategory,
      source.isPrimarySource,
      source.enabled,
      source.trustLevel,
      source.maxItemsPerRun,
      source.lastFetchedAt,
      source.lastError,
      source.articlesIngested,
    ]
  );
  return mapSourceRow(res.rows[0]);
}

export async function patchSource(
  id: string,
  patch: Partial<
    Pick<
      NewsSource,
      "name" | "enabled" | "isPrimarySource" | "trustLevel" | "defaultCategory" | "maxItemsPerRun"
    >
  >
): Promise<NewsSource | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `UPDATE news_sources
     SET
       name = COALESCE($2, name),
       enabled = COALESCE($3, enabled),
       is_primary_source = COALESCE($4, is_primary_source),
       trust_level = COALESCE($5, trust_level),
       default_category = COALESCE($6, default_category),
       max_items_per_run = COALESCE($7, max_items_per_run),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, name, type, url, default_category, is_primary_source, enabled, trust_level, max_items_per_run, last_fetched_at, last_error, articles_ingested`,
    [
      id,
      patch.name ?? null,
      patch.enabled ?? null,
      patch.isPrimarySource ?? null,
      patch.trustLevel ?? null,
      patch.defaultCategory ?? null,
      patch.maxItemsPerRun ?? null,
    ]
  );
  return res.rows[0] ? mapSourceRow(res.rows[0]) : null;
}

export async function deleteSourceById(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const res = await pool.query(`DELETE FROM news_sources WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}

export async function getLogs(limit = 40): Promise<PipelineRunLog[]> {
  const pool = await ensureDatabase();
  const res = await pool.query<{ data: PipelineRunLog }>(
    `SELECT data FROM pipeline_logs ORDER BY started_at DESC LIMIT $1`,
    [limit]
  );
  return res.rows.map((r) => r.data);
}

export async function getPipelineSnapshot(): Promise<{
  settings: AutomationSettings;
  sources: NewsSource[];
  existingRawIds: Set<string>;
  pendingRawItems: RawFeedItem[];
  existingSlugs: Set<string>;
}> {
  const pool = await ensureDatabase();
  const [settings, sources, rawRes, slugsRes] = await Promise.all([
    getSettings(),
    getSources(),
    pool.query<{ id: string; data: RawFeedItem }>(
      `SELECT id, data FROM raw_items ORDER BY fetched_at DESC LIMIT 500`
    ),
    pool.query<{ slug: string }>(`SELECT slug FROM articles`),
  ]);
  const existingRawIds = new Set(rawRes.rows.map((r) => r.id));
  const pendingRawItems = rawRes.rows
    .map((r) => r.data)
    .filter((item) => item && item.processed === false && !item.generatedArticleId);
  return {
    settings,
    sources: sources.filter((s) => s.enabled),
    existingRawIds,
    pendingRawItems,
    existingSlugs: new Set(slugsRes.rows.map((r) => r.slug)),
  };
}

async function batchUpdateNewsSources(
  client: PoolClient,
  sourceUpdates: Map<
    string,
    { lastFetchedAt: string; lastError: string | null; ingestedDelta: number }
  >
): Promise<void> {
  if (sourceUpdates.size === 0) return;
  const ids: string[] = [];
  const fetchedAts: string[] = [];
  const errors: Array<string | null> = [];
  const deltas: number[] = [];
  for (const [srcId, update] of sourceUpdates.entries()) {
    ids.push(srcId);
    fetchedAts.push(update.lastFetchedAt);
    errors.push(update.lastError);
    deltas.push(update.ingestedDelta);
  }
  await client.query(
    `UPDATE news_sources AS s
     SET
       last_fetched_at = u.last_fetched_at,
       last_error = u.last_error,
       articles_ingested = s.articles_ingested + u.delta,
       updated_at = NOW()
     FROM unnest($1::text[], $2::timestamptz[], $3::text[], $4::int[])
       AS u(id, last_fetched_at, last_error, delta)
     WHERE s.id = u.id`,
    [ids, fetchedAts, errors, deltas]
  );
}

async function batchUpsertRawItems(
  client: PoolClient,
  items: RawFeedItem[]
): Promise<void> {
  if (items.length === 0) return;
  // Deduplicate by id so Postgres never errors with 21000 on duplicate conflict keys
  const deduped = new Map<string, RawFeedItem>();
  for (const item of items) {
    deduped.set(item.id, item);
  }
  const ids: string[] = [];
  const payloads: string[] = [];
  const fetchedAts: string[] = [];
  for (const item of deduped.values()) {
    ids.push(item.id);
    payloads.push(JSON.stringify(item));
    fetchedAts.push(item.fetchedAt);
  }
  await client.query(
    `INSERT INTO raw_items (id, data, fetched_at)
     SELECT u.id, u.data, u.fetched_at
     FROM unnest($1::text[], $2::jsonb[], $3::timestamptz[])
       AS u(id, data, fetched_at)
     ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`,
    [ids, payloads, fetchedAts]
  );
}

export async function persistPipelineResult(params: {
  sourceUpdates: Map<
    string,
    { lastFetchedAt: string; lastError: string | null; ingestedDelta: number }
  >;
  rawItems: RawFeedItem[];
  articles: Article[];
  log: PipelineRunLog;
}): Promise<void> {
  const pool = await ensureDatabase();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await batchUpdateNewsSources(client, params.sourceUpdates);
    await batchUpsertRawItems(client, params.rawItems);

    // Keep latest 500 raw items
    if (params.rawItems.length > 0) {
      await client.query(`
        DELETE FROM raw_items
        WHERE id NOT IN (
          SELECT id FROM raw_items ORDER BY fetched_at DESC LIMIT 500
        )
      `);
    }

    for (const a of params.articles) {
      await client.query(
        `INSERT INTO articles (id, slug, status, category, featured, published_at, created_at, updated_at, data)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
         ON CONFLICT (id) DO NOTHING`,
        [
          a.id,
          a.slug,
          a.status,
          a.category,
          a.featured,
          a.publishedAt,
          a.createdAt,
          a.updatedAt,
          JSON.stringify(a),
        ]
      );
    }

    await client.query(
      `INSERT INTO pipeline_logs (id, started_at, data)
       VALUES ($1, $2, $3::jsonb)`,
      [params.log.id, params.log.startedAt, JSON.stringify(params.log)]
    );

    // Keep latest 60 pipeline logs
    await client.query(`
      DELETE FROM pipeline_logs
      WHERE id NOT IN (
        SELECT id FROM pipeline_logs ORDER BY started_at DESC LIMIT 60
      )
    `);

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function persistPipelineFetchStage(params: {
  sourceUpdates: Map<
    string,
    { lastFetchedAt: string; lastError: string | null; ingestedDelta: number }
  >;
  rawItems: RawFeedItem[];
}): Promise<void> {
  if (params.sourceUpdates.size === 0 && params.rawItems.length === 0) return;
  const pool = await ensureDatabase();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await batchUpdateNewsSources(client, params.sourceUpdates);
    await batchUpsertRawItems(client, params.rawItems);

    // Keep latest 500 raw items
    if (params.rawItems.length > 0) {
      await client.query(`
        DELETE FROM raw_items
        WHERE id NOT IN (
          SELECT id FROM raw_items ORDER BY fetched_at DESC LIMIT 500
        )
      `);
    }

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function persistPipelineArticle(params: {
  article: Article;
  rawItems: RawFeedItem[];
}): Promise<void> {
  const pool = await ensureDatabase();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO articles (id, slug, status, category, featured, published_at, created_at, updated_at, data)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
       ON CONFLICT (id) DO NOTHING`,
      [
        params.article.id,
        params.article.slug,
        params.article.status,
        params.article.category,
        params.article.featured,
        params.article.publishedAt,
        params.article.createdAt,
        params.article.updatedAt,
        JSON.stringify(params.article),
      ]
    );

    await batchUpsertRawItems(client, params.rawItems);

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function upsertPipelineLog(log: PipelineRunLog): Promise<void> {
  const pool = await ensureDatabase();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO pipeline_logs (id, started_at, data)
       VALUES ($1, $2, $3::jsonb)
       ON CONFLICT (id) DO UPDATE SET
         started_at = EXCLUDED.started_at,
         data = EXCLUDED.data`,
      [log.id, log.startedAt, JSON.stringify(log)]
    );

    // Keep latest 60 pipeline logs
    await client.query(`
      DELETE FROM pipeline_logs
      WHERE id NOT IN (
        SELECT id FROM pipeline_logs ORDER BY started_at DESC LIMIT 60
      )
    `);

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function getDatabase(): Promise<DatabaseSchema> {
  const pool = await ensureDatabase();
  const [settings, sources, rawRes, articles, logs] = await Promise.all([
    getSettings(),
    getSources(),
    pool.query<{ data: RawFeedItem }>(
      `SELECT data FROM raw_items ORDER BY fetched_at DESC LIMIT 500`
    ),
    getArticles({ includeAll: true }),
    getLogs(60),
  ]);
  return {
    version: 2,
    settings,
    sources,
    rawItems: rawRes.rows.map((r) => r.data),
    articles,
    logs,
  };
}

function mapSitePageRow(row: {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  content_html: string;
  seo_title: string;
  seo_description: string;
  status: SitePage["status"];
  show_in_footer: boolean;
  is_system: boolean;
  sort_order: number;
  created_at: Date | string;
  updated_at: Date | string;
}): SitePage {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? "",
    contentHtml: row.content_html ?? "",
    seoTitle: row.seo_title ?? "",
    seoDescription: row.seo_description ?? "",
    status: row.status === "draft" ? "draft" : "published",
    showInFooter: Boolean(row.show_in_footer),
    isSystem: Boolean(row.is_system),
    sortOrder: Number(row.sort_order ?? 100),
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

export async function getSitePages(options?: {
  includeDrafts?: boolean;
}): Promise<SitePage[]> {
  const pool = await ensureDatabase();
  const where = options?.includeDrafts ? "" : `WHERE status = 'published'`;
  const res = await pool.query(
    `SELECT id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order, created_at, updated_at
     FROM site_pages
     ${where}
     ORDER BY sort_order ASC, created_at ASC`
  );
  return res.rows.map(mapSitePageRow);
}

export async function getFooterSitePages(): Promise<
  Array<Pick<SitePage, "slug" | "title" | "isSystem" | "sortOrder">>
> {
  const pool = await ensureDatabase();
  const res = await pool.query<{
    slug: string;
    title: string;
    is_system: boolean;
    sort_order: number;
  }>(
    `SELECT slug, title, is_system, sort_order
     FROM site_pages
     WHERE status = 'published' AND show_in_footer = TRUE
     ORDER BY sort_order ASC, created_at ASC`
  );
  return res.rows.map((r) => ({
    slug: r.slug,
    title: r.title,
    isSystem: Boolean(r.is_system),
    sortOrder: Number(r.sort_order ?? 100),
  }));
}

export async function getSitePageBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<SitePage | null> {
  const pool = await ensureDatabase();
  const params: unknown[] = [slug];
  let where = `WHERE slug = $1`;
  if (!options?.includeDrafts) {
    where += ` AND status = 'published'`;
  }
  const res = await pool.query(
    `SELECT id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order, created_at, updated_at
     FROM site_pages
     ${where}
     LIMIT 1`,
    params
  );
  return res.rows[0] ? mapSitePageRow(res.rows[0]) : null;
}

export async function getSitePageByIdOrSlug(idOrSlug: string): Promise<SitePage | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `SELECT id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order, created_at, updated_at
     FROM site_pages
     WHERE id = $1 OR slug = $1
     LIMIT 1`,
    [idOrSlug]
  );
  return res.rows[0] ? mapSitePageRow(res.rows[0]) : null;
}

export async function createSitePage(page: Omit<SitePage, "createdAt" | "updatedAt">): Promise<SitePage> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO site_pages
       (id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order, created_at, updated_at`,
    [
      page.id,
      page.slug,
      page.title,
      page.subtitle,
      page.contentHtml,
      page.seoTitle,
      page.seoDescription,
      page.status,
      page.showInFooter,
      page.isSystem,
      page.sortOrder,
    ]
  );
  return mapSitePageRow(res.rows[0]);
}

export async function patchSitePage(
  id: string,
  patch: Partial<
    Pick<
      SitePage,
      | "slug"
      | "title"
      | "subtitle"
      | "contentHtml"
      | "seoTitle"
      | "seoDescription"
      | "status"
      | "showInFooter"
      | "sortOrder"
    >
  >
): Promise<SitePage | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `UPDATE site_pages
     SET
       slug = COALESCE($2, slug),
       title = COALESCE($3, title),
       subtitle = COALESCE($4, subtitle),
       content_html = COALESCE($5, content_html),
       seo_title = COALESCE($6, seo_title),
       seo_description = COALESCE($7, seo_description),
       status = COALESCE($8, status),
       show_in_footer = COALESCE($9, show_in_footer),
       sort_order = COALESCE($10, sort_order),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order, created_at, updated_at`,
    [
      id,
      patch.slug ?? null,
      patch.title ?? null,
      patch.subtitle ?? null,
      patch.contentHtml ?? null,
      patch.seoTitle ?? null,
      patch.seoDescription ?? null,
      patch.status ?? null,
      patch.showInFooter ?? null,
      patch.sortOrder ?? null,
    ]
  );
  return res.rows[0] ? mapSitePageRow(res.rows[0]) : null;
}

export async function deleteSitePageById(id: string): Promise<{ deleted: boolean; isSystem?: boolean }> {
  const pool = await ensureDatabase();
  const existing = await pool.query<{ is_system: boolean }>(
    `SELECT is_system FROM site_pages WHERE id = $1 LIMIT 1`,
    [id]
  );
  if (existing.rowCount === 0) return { deleted: false };
  if (existing.rows[0].is_system) return { deleted: false, isSystem: true };
  const res = await pool.query(`DELETE FROM site_pages WHERE id = $1`, [id]);
  return { deleted: (res.rowCount ?? 0) > 0 };
}

/**
 * Safely purge expired UNPUBLISHED articles (draft/flagged/rejected) and
 * expired unprocessed fetched items (`raw_items`).
 * Published articles and core CMS pages are NEVER deleted.
 */
export async function cleanupExpiredStorage(options?: {
  rawItemRetentionDays?: number;
  draftArticleRetentionDays?: number;
}): Promise<{
  deletedArticles: number;
  deletedRawItems: number;
  deletedFiles: number;
}> {
  const settings = options?.rawItemRetentionDays !== undefined && options?.draftArticleRetentionDays !== undefined
    ? {
        rawItemRetentionDays: options.rawItemRetentionDays,
        draftArticleRetentionDays: options.draftArticleRetentionDays,
      }
    : await getSettings();

  const rawDays = Number(settings.rawItemRetentionDays ?? 7);
  const draftDays = Number(settings.draftArticleRetentionDays ?? 14);

  const pool = await ensureDatabase();
  let deletedArticles = 0;
  let deletedRawItems = 0;
  let deletedFiles = 0;
  const candidateImages: string[] = [];

  if (draftDays > 0) {
    const expiredArtRes = await pool.query<{ id: string; image_url: string | null }>(
      `DELETE FROM articles
       WHERE status IN ('draft', 'flagged', 'rejected')
         AND COALESCE(updated_at, created_at) < NOW() - ($1::int * INTERVAL '1 day')
       RETURNING id, data->>'imageUrl' AS image_url`,
      [draftDays]
    );
    deletedArticles = expiredArtRes.rowCount ?? 0;
    const deletedIds = expiredArtRes.rows.map((r) => r.id);
    for (const r of expiredArtRes.rows) {
      if (r.image_url && r.image_url.startsWith("/generated/")) {
        candidateImages.push(r.image_url);
      }
    }
    if (deletedIds.length > 0) {
      await pool.query(
        `UPDATE raw_items
         SET data = (data - 'generatedArticleId' - 'generatedArticleSlug' - 'generatedArticleStatus')
           || '{"processed": false}'::jsonb
         WHERE data->>'generatedArticleId' = ANY($1::text[])`,
        [deletedIds]
      );
    }
  }

  if (rawDays > 0) {
    // Only delete raw_items older than retentionDays that are NOT linked to a published article
    const expiredRawRes = await pool.query(
      `DELETE FROM raw_items
       WHERE fetched_at < NOW() - ($1::int * INTERVAL '1 day')
         AND COALESCE((data->>'processed')::boolean, FALSE) = FALSE
         AND (
           data->>'generatedArticleId' IS NULL
           OR NOT EXISTS (
             SELECT 1 FROM articles a
             WHERE a.id = raw_items.data->>'generatedArticleId'
               AND a.status = 'published'
           )
         )`,
      [rawDays]
    );
    deletedRawItems = expiredRawRes.rowCount ?? 0;
  }

  // Safely unlink local cover files in public/generated/ no longer referenced by any article
  if (candidateImages.length > 0) {
    const stillUsedRes = await pool.query<{ image_url: string | null }>(
      `SELECT DISTINCT data->>'imageUrl' AS image_url FROM articles WHERE data->>'imageUrl' = ANY($1::text[])`,
      [candidateImages]
    );
    const stillUsed = new Set(stillUsedRes.rows.map((r) => r.image_url).filter(Boolean));
    for (const relUrl of Array.from(new Set(candidateImages))) {
      if (stillUsed.has(relUrl)) continue;
      const safeName = path.basename(relUrl);
      if (!safeName || safeName === "." || safeName === "..") continue;
      const fullPath = path.join(process.cwd(), "public", "generated", safeName);
      try {
        await fs.unlink(fullPath);
        deletedFiles++;
      } catch {
        // File already removed or unavailable
      }
    }
  }

  return { deletedArticles, deletedRawItems, deletedFiles };
}

// =========================================================================
// DB-Backed Editorial Authors CRUD (prefilled once from lib/pg.ts)
// =========================================================================

function mapAuthorRow(row: {
  slug: string;
  name: string;
  role: string;
  bio: string;
  location: string;
  categories: NewsCategory[] | string;
  keywords: string[] | string;
  avatar_initials: string;
  avatar_color: string;
}): AuthorProfile {
  return {
    slug: row.slug,
    name: row.name,
    role: row.role,
    bio: row.bio,
    location: row.location,
    categories: Array.isArray(row.categories) ? row.categories : [],
    keywords: Array.isArray(row.keywords) ? row.keywords : [],
    avatarInitials: row.avatar_initials,
    avatarColor: row.avatar_color,
  };
}

export async function getAuthors(): Promise<AuthorProfile[]> {
  if (authorsCache && Date.now() - authorsCache.fetchedAt < READ_CACHE_TTL_MS) {
    return authorsCache.data;
  }
  const pool = await ensureDatabase();
  const res = await pool.query(
    `SELECT slug, name, role, bio, location, categories, keywords, avatar_initials, avatar_color
     FROM authors
     ORDER BY created_at ASC, name ASC`
  );
  const list = res.rows.map(mapAuthorRow);
  authorsCache = { data: list, fetchedAt: Date.now() };
  return list;
}

export async function getAuthorBySlug(slug: string): Promise<AuthorProfile | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `SELECT slug, name, role, bio, location, categories, keywords, avatar_initials, avatar_color
     FROM authors
     WHERE slug = $1
     LIMIT 1`,
    [slug]
  );
  return res.rows[0] ? mapAuthorRow(res.rows[0]) : null;
}

export async function createAuthor(author: AuthorProfile): Promise<AuthorProfile> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO authors
       (slug, name, role, bio, location, categories, keywords, avatar_initials, avatar_color)
     VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb,$8,$9)
     RETURNING slug, name, role, bio, location, categories, keywords, avatar_initials, avatar_color`,
    [
      author.slug,
      author.name,
      author.role,
      author.bio,
      author.location,
      JSON.stringify(author.categories),
      JSON.stringify(author.keywords),
      author.avatarInitials,
      author.avatarColor,
    ]
  );
  invalidateAuthorsCache();
  return mapAuthorRow(res.rows[0]);
}

export async function patchAuthor(
  slug: string,
  patch: Partial<Omit<AuthorProfile, "slug">>
): Promise<AuthorProfile | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `UPDATE authors
     SET
       name = COALESCE($2, name),
       role = COALESCE($3, role),
       bio = COALESCE($4, bio),
       location = COALESCE($5, location),
       categories = COALESCE($6::jsonb, categories),
       keywords = COALESCE($7::jsonb, keywords),
       avatar_initials = COALESCE($8, avatar_initials),
       avatar_color = COALESCE($9, avatar_color)
     WHERE slug = $1
     RETURNING slug, name, role, bio, location, categories, keywords, avatar_initials, avatar_color`,
    [
      slug,
      patch.name ?? null,
      patch.role ?? null,
      patch.bio ?? null,
      patch.location ?? null,
      patch.categories ? JSON.stringify(patch.categories) : null,
      patch.keywords ? JSON.stringify(patch.keywords) : null,
      patch.avatarInitials ?? null,
      patch.avatarColor ?? null,
    ]
  );
  invalidateAuthorsCache();
  return res.rows[0] ? mapAuthorRow(res.rows[0]) : null;
}

export async function deleteAuthorBySlug(slug: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const res = await pool.query(`DELETE FROM authors WHERE slug = $1`, [slug]);
  invalidateAuthorsCache();
  return (res.rowCount ?? 0) > 0;
}

// =========================================================================
// Dynamic Navigation Menus (Main Header, Dropdowns & Markets Sub-Header)
// =========================================================================

function mapNavItemRow(row: Record<string, unknown>): NavItem {
  return {
    id: String(row.id),
    label: String(row.label),
    href: String(row.href),
    location: row.location === "sub_markets" ? "sub_markets" : "main",
    parentId: row.parent_id ? String(row.parent_id) : null,
    sortOrder: Number(row.sort_order ?? 100),
    enabled: Boolean(row.enabled),
    openInNewTab: Boolean(row.open_in_new_tab),
    createdAt: row.created_at ? new Date(String(row.created_at)).toISOString() : undefined,
    updatedAt: row.updated_at ? new Date(String(row.updated_at)).toISOString() : undefined,
  };
}

let navSeededInProcess = false;

export async function ensureNavItemsSeeded(): Promise<void> {
  if (navSeededInProcess) return;
  const pool = await ensureDatabase();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS nav_items (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      href TEXT NOT NULL,
      location TEXT NOT NULL DEFAULT 'main',
      parent_id TEXT,
      sort_order INT NOT NULL DEFAULT 100,
      enabled BOOLEAN NOT NULL DEFAULT TRUE,
      open_in_new_tab BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  const countRes = await pool.query<{ cnt: number }>(
    `SELECT count(*)::int AS cnt FROM nav_items`
  );
  if ((countRes.rows[0]?.cnt ?? 0) > 0) {
    navSeededInProcess = true;
    return;
  }
  for (const item of DEFAULT_NAV_ITEMS) {
    await pool.query(
      `INSERT INTO nav_items
         (id, label, href, location, parent_id, sort_order, enabled, open_in_new_tab)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       ON CONFLICT (id) DO NOTHING`,
      [
        item.id,
        item.label,
        item.href,
        item.location,
        item.parentId,
        item.sortOrder,
        item.enabled,
        item.openInNewTab,
      ]
    );
  }
  navSeededInProcess = true;
}

export function invalidateNavCache(): void {
  safeRevalidateTag("nav");
}

export async function getNavItems(options?: {
  includeDisabled?: boolean;
  location?: NavLocation;
}): Promise<NavItem[]> {
  await ensureNavItemsSeeded();
  const pool = await ensureDatabase();
  const conds: string[] = [];
  const params: unknown[] = [];
  if (!options?.includeDisabled) conds.push(`enabled = TRUE`);
  if (options?.location) {
    params.push(options.location);
    conds.push(`location = $${params.length}`);
  }
  const where = conds.length > 0 ? `WHERE ${conds.join(" AND ")}` : "";
  const res = await pool.query(
    `SELECT id, label, href, location, parent_id, sort_order, enabled, open_in_new_tab, created_at, updated_at
     FROM nav_items
     ${where}
     ORDER BY sort_order ASC, created_at ASC`,
    params
  );
  return res.rows.map(mapNavItemRow);
}

export async function createNavItem(
  item: Omit<NavItem, "createdAt" | "updatedAt">
): Promise<NavItem> {
  await ensureNavItemsSeeded();
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO nav_items
       (id, label, href, location, parent_id, sort_order, enabled, open_in_new_tab)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING id, label, href, location, parent_id, sort_order, enabled, open_in_new_tab, created_at, updated_at`,
    [
      item.id,
      item.label,
      item.href,
      item.location,
      item.parentId ?? null,
      item.sortOrder,
      item.enabled,
      item.openInNewTab,
    ]
  );
  invalidateNavCache();
  return mapNavItemRow(res.rows[0]);
}

export async function patchNavItem(
  id: string,
  patch: Partial<
    Pick<
      NavItem,
      "label" | "href" | "location" | "parentId" | "sortOrder" | "enabled" | "openInNewTab"
    >
  >
): Promise<NavItem | null> {
  const pool = await ensureDatabase();
  const hasParentId = "parentId" in patch;
  const res = await pool.query(
    `UPDATE nav_items
     SET
       label = COALESCE($2, label),
       href = COALESCE($3, href),
       location = COALESCE($4, location),
       parent_id = CASE WHEN $5::boolean THEN $6 ELSE parent_id END,
       sort_order = COALESCE($7, sort_order),
       enabled = COALESCE($8, enabled),
       open_in_new_tab = COALESCE($9, open_in_new_tab),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, label, href, location, parent_id, sort_order, enabled, open_in_new_tab, created_at, updated_at`,
    [
      id,
      patch.label ?? null,
      patch.href ?? null,
      patch.location ?? null,
      hasParentId,
      patch.parentId ?? null,
      patch.sortOrder ?? null,
      patch.enabled ?? null,
      patch.openInNewTab ?? null,
    ]
  );
  invalidateNavCache();
  return res.rows[0] ? mapNavItemRow(res.rows[0]) : null;
}

export async function deleteNavItem(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  await pool.query(`DELETE FROM nav_items WHERE parent_id = $1`, [id]);
  const res = await pool.query(`DELETE FROM nav_items WHERE id = $1`, [id]);
  invalidateNavCache();
  return (res.rowCount ?? 0) > 0;
}

// =========================================================================
// Learning Academy (Modules & Graphical Chapters — /learn)
// =========================================================================

function mapLearnModuleRow(row: Record<string, unknown>): LearningModule {
  const lvl = String(row.level ?? "Beginner");
  const level: LearnLevel =
    lvl === "Intermediate" || lvl === "Advanced" ? lvl : "Beginner";
  return {
    id: String(row.id),
    slug: String(row.slug),
    moduleNumber: Number(row.module_number ?? 1),
    title: String(row.title),
    description: String(row.description ?? ""),
    accentColor: String(row.accent_color ?? "#1e3a8a"),
    level,
    plannedChapterCount: Number(row.planned_chapter_count ?? 6),
    sortOrder: Number(row.sort_order ?? 10),
    status: row.status === "draft" ? "draft" : "published",
    createdAt: row.created_at ? new Date(String(row.created_at)).toISOString() : undefined,
    updatedAt: row.updated_at ? new Date(String(row.updated_at)).toISOString() : undefined,
  };
}

function mapLearnChapterRow(row: Record<string, unknown>): LearningChapter {
  const takeaways = Array.isArray(row.key_takeaways)
    ? row.key_takeaways.map((t) => String(t))
    : [];
  const quiz = Array.isArray(row.quiz)
    ? (row.quiz as LearnQuizItem[])
    : [];
  const rawBn = row.bn_content;
  const bnContent =
    rawBn && typeof rawBn === "object" && !Array.isArray(rawBn)
      ? (rawBn as LearningChapterBnContent)
      : null;
  return {
    id: String(row.id),
    moduleId: String(row.module_id),
    slug: String(row.slug),
    chapterNumber: Number(row.chapter_number ?? 1),
    title: String(row.title),
    summary: String(row.summary ?? ""),
    contentHtml: String(row.content_html ?? ""),
    readTimeMinutes: Number(row.read_time_minutes ?? 5),
    keyTakeaways: takeaways,
    quiz,
    bnContent,
    status: row.status === "draft" ? "draft" : "published",
    sortOrder: Number(row.sort_order ?? 10),
    createdAt: row.created_at ? new Date(String(row.created_at)).toISOString() : undefined,
    updatedAt: row.updated_at ? new Date(String(row.updated_at)).toISOString() : undefined,
  };
}

function mapLearnVisualRow(row: Record<string, unknown>): LearningVisual {
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    caption: row.caption ? String(row.caption) : undefined,
    svgMarkup: String(row.svg_markup ?? ""),
    bnTitle: row.bn_title ? String(row.bn_title) : undefined,
    bnCaption: row.bn_caption ? String(row.bn_caption) : undefined,
    bnSvgMarkup: row.bn_svg_markup ? String(row.bn_svg_markup) : undefined,
    width: Number(row.width ?? 640),
    height: Number(row.height ?? 360),
    createdAt: row.created_at ? new Date(String(row.created_at)).toISOString() : undefined,
    updatedAt: row.updated_at ? new Date(String(row.updated_at)).toISOString() : undefined,
  };
}

let learnSeededInProcess = false;
let learnSeedPromise: Promise<void> | null = null;

async function runLearnSeed(): Promise<void> {
  const pool = await ensureDatabase();
  // Ensure tables exist even if an already-running dev server cached an older ensureDatabase() init promise
  await pool.query(`
    CREATE TABLE IF NOT EXISTS learning_modules (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      module_number INT NOT NULL DEFAULT 1,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      accent_color TEXT NOT NULL DEFAULT '#1e3a8a',
      level TEXT NOT NULL DEFAULT 'Beginner',
      planned_chapter_count INT NOT NULL DEFAULT 6,
      sort_order INT NOT NULL DEFAULT 10,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS learning_chapters (
      id TEXT PRIMARY KEY,
      module_id TEXT NOT NULL REFERENCES learning_modules(id) ON DELETE CASCADE,
      slug TEXT NOT NULL,
      chapter_number INT NOT NULL DEFAULT 1,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      content_html TEXT NOT NULL DEFAULT '',
      read_time_minutes INT NOT NULL DEFAULT 5,
      key_takeaways JSONB NOT NULL DEFAULT '[]'::jsonb,
      quiz JSONB NOT NULL DEFAULT '[]'::jsonb,
      bn_content JSONB DEFAULT NULL,
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INT NOT NULL DEFAULT 10,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (module_id, slug)
    );
    ALTER TABLE learning_chapters
      ADD COLUMN IF NOT EXISTS bn_content JSONB DEFAULT NULL;
    CREATE TABLE IF NOT EXISTS learning_visuals (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      svg_markup TEXT NOT NULL,
      bn_title TEXT DEFAULT NULL,
      bn_caption TEXT DEFAULT NULL,
      bn_svg_markup TEXT DEFAULT NULL,
      width INT NOT NULL DEFAULT 640,
      height INT NOT NULL DEFAULT 360,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE learning_visuals
      ADD COLUMN IF NOT EXISTS bn_title TEXT DEFAULT NULL,
      ADD COLUMN IF NOT EXISTS bn_caption TEXT DEFAULT NULL,
      ADD COLUMN IF NOT EXISTS bn_svg_markup TEXT DEFAULT NULL;
  `);
  const countRes = await pool.query<{ cnt: number }>(
    `SELECT count(*)::int AS cnt FROM learning_modules`
  );
  if ((countRes.rows[0]?.cnt ?? 0) === 0) {
    for (const m of DEFAULT_LEARNING_MODULES) {
      await pool.query(
        `INSERT INTO learning_modules
           (id, slug, module_number, title, description, accent_color, level, planned_chapter_count, sort_order, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         ON CONFLICT (id) DO NOTHING`,
        [
          m.id,
          m.slug,
          m.moduleNumber,
          m.title,
          m.description,
          m.accentColor,
          m.level,
          m.plannedChapterCount,
          m.sortOrder,
          m.status,
        ]
      );
    }
  }
  // Ensure Module 1 reflects the complete 30-chapter Indian Polity curriculum
  await pool.query(
    `UPDATE learning_modules
     SET planned_chapter_count = 30,
         description = 'Complete, exam-ready Indian Polity & Constitution textbook across 30 chapters — from historical evolution and Fundamental Rights to Parliament, Judiciary, Constitutional Bodies, and State Governments.',
         updated_at = NOW()
     WHERE id = 'mod-indian-polity'`
  );
  // Keep seeded chapters synced whenever content or chapter count changes
  const pdfCheck = await pool.query<{ cnt: number; quiz_cnt: number }>(
    `SELECT count(*)::int AS cnt,
            count(*) FILTER (WHERE jsonb_array_length(quiz) > 0)::int AS quiz_cnt
     FROM learning_chapters
     WHERE id LIKE 'ch-polity-pdf-%'`
  );
  if (
    (pdfCheck.rows[0]?.cnt ?? 0) < DEFAULT_LEARNING_CHAPTERS.length ||
    (pdfCheck.rows[0]?.quiz_cnt ?? 0) < DEFAULT_LEARNING_CHAPTERS.length
  ) {
    await pool.query(
      `DELETE FROM learning_chapters WHERE module_id = 'mod-indian-polity' AND id NOT LIKE 'ch-polity-pdf-%'`
    );
    for (const c of DEFAULT_LEARNING_CHAPTERS) {
      await pool.query(
        `INSERT INTO learning_chapters
           (id, module_id, slug, chapter_number, title, summary, content_html, read_time_minutes, key_takeaways, quiz, status, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11,$12)
         ON CONFLICT (id) DO UPDATE SET
           slug = EXCLUDED.slug,
           chapter_number = EXCLUDED.chapter_number,
           title = EXCLUDED.title,
           summary = EXCLUDED.summary,
           content_html = EXCLUDED.content_html,
           read_time_minutes = EXCLUDED.read_time_minutes,
           key_takeaways = EXCLUDED.key_takeaways,
           quiz = EXCLUDED.quiz,
           sort_order = EXCLUDED.sort_order,
           updated_at = NOW()`,
        [
          c.id,
          c.moduleId,
          c.slug,
          c.chapterNumber,
          c.title,
          c.summary,
          c.contentHtml,
          c.readTimeMinutes,
          JSON.stringify(c.keyTakeaways),
          JSON.stringify(c.quiz),
          c.status,
          c.sortOrder,
        ]
      );
    }
  }
  learnSeededInProcess = true;
}

export async function ensureLearnSeeded(): Promise<void> {
  if (learnSeededInProcess) return;
  if (!learnSeedPromise) {
    learnSeedPromise = runLearnSeed().finally(() => {
      learnSeedPromise = null;
    });
  }
  await learnSeedPromise;
}

export function invalidateLearnCache(): void {
  safeRevalidateTag("learn");
}

export async function getLearningModules(options?: {
  includeDrafts?: boolean;
}): Promise<LearningModule[]> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const where = options?.includeDrafts ? "" : `WHERE status = 'published'`;
  const res = await pool.query(
    `SELECT id, slug, module_number, title, description, accent_color, level, planned_chapter_count, sort_order, status, created_at, updated_at
     FROM learning_modules
     ${where}
     ORDER BY sort_order ASC, module_number ASC`
  );
  return res.rows.map(mapLearnModuleRow);
}

export async function getLearningModuleBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<LearningModule | null> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const where = options?.includeDrafts
    ? `WHERE slug = $1`
    : `WHERE slug = $1 AND status = 'published'`;
  const res = await pool.query(
    `SELECT id, slug, module_number, title, description, accent_color, level, planned_chapter_count, sort_order, status, created_at, updated_at
     FROM learning_modules
     ${where}
     LIMIT 1`,
    [slug]
  );
  return res.rows[0] ? mapLearnModuleRow(res.rows[0]) : null;
}

export async function getLearningChapters(options?: {
  moduleId?: string;
  includeDrafts?: boolean;
}): Promise<LearningChapter[]> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const conds: string[] = [];
  const params: unknown[] = [];
  if (!options?.includeDrafts) conds.push(`status = 'published'`);
  if (options?.moduleId) {
    params.push(options.moduleId);
    conds.push(`module_id = $${params.length}`);
  }
  const where = conds.length > 0 ? `WHERE ${conds.join(" AND ")}` : "";
  const res = await pool.query(
    `SELECT id, module_id, slug, chapter_number, title, summary, content_html, read_time_minutes, key_takeaways, quiz, bn_content, status, sort_order, created_at, updated_at
     FROM learning_chapters
     ${where}
     ORDER BY sort_order ASC, chapter_number ASC`,
    params
  );
  return res.rows.map(mapLearnChapterRow);
}

export async function getLearningVisuals(): Promise<LearningVisual[]> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const res = await pool.query(
    `SELECT id, title, caption, svg_markup, bn_title, bn_caption, bn_svg_markup, width, height, created_at, updated_at
     FROM learning_visuals
     ORDER BY id ASC`
  );
  return res.rows.map(mapLearnVisualRow);
}

export async function upsertLearningVisual(
  v: Omit<LearningVisual, "createdAt" | "updatedAt">
): Promise<LearningVisual> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO learning_visuals (id, title, caption, svg_markup, bn_title, bn_caption, bn_svg_markup, width, height)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     ON CONFLICT (id) DO UPDATE SET
       title = EXCLUDED.title,
       caption = EXCLUDED.caption,
       svg_markup = EXCLUDED.svg_markup,
       bn_title = EXCLUDED.bn_title,
       bn_caption = EXCLUDED.bn_caption,
       bn_svg_markup = EXCLUDED.bn_svg_markup,
       width = EXCLUDED.width,
       height = EXCLUDED.height,
       updated_at = NOW()
     RETURNING *`,
    [
      v.id,
      v.title,
      v.caption ?? "",
      v.svgMarkup,
      v.bnTitle ?? null,
      v.bnCaption ?? null,
      v.bnSvgMarkup ?? null,
      v.width,
      v.height,
    ]
  );
  invalidateLearnCache();
  return mapLearnVisualRow(res.rows[0]);
}

export async function deleteLearningVisual(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const res = await pool.query(`DELETE FROM learning_visuals WHERE id = $1`, [id]);
  invalidateLearnCache();
  return (res.rowCount ?? 0) > 0;
}

export async function createLearningModule(
  m: Omit<LearningModule, "createdAt" | "updatedAt">
): Promise<LearningModule> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO learning_modules
       (id, slug, module_number, title, description, accent_color, level, planned_chapter_count, sort_order, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING *`,
    [
      m.id,
      m.slug,
      m.moduleNumber,
      m.title,
      m.description,
      m.accentColor,
      m.level,
      m.plannedChapterCount,
      m.sortOrder,
      m.status,
    ]
  );
  invalidateLearnCache();
  return mapLearnModuleRow(res.rows[0]);
}

export async function patchLearningModule(
  id: string,
  patch: Partial<Omit<LearningModule, "id" | "createdAt" | "updatedAt">>
): Promise<LearningModule | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `UPDATE learning_modules
     SET
       slug = COALESCE($2, slug),
       module_number = COALESCE($3, module_number),
       title = COALESCE($4, title),
       description = COALESCE($5, description),
       accent_color = COALESCE($6, accent_color),
       level = COALESCE($7, level),
       planned_chapter_count = COALESCE($8, planned_chapter_count),
       sort_order = COALESCE($9, sort_order),
       status = COALESCE($10, status),
       updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [
      id,
      patch.slug ?? null,
      patch.moduleNumber ?? null,
      patch.title ?? null,
      patch.description ?? null,
      patch.accentColor ?? null,
      patch.level ?? null,
      patch.plannedChapterCount ?? null,
      patch.sortOrder ?? null,
      patch.status ?? null,
    ]
  );
  invalidateLearnCache();
  return res.rows[0] ? mapLearnModuleRow(res.rows[0]) : null;
}

export async function deleteLearningModule(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const res = await pool.query(`DELETE FROM learning_modules WHERE id = $1`, [id]);
  invalidateLearnCache();
  return (res.rowCount ?? 0) > 0;
}

export async function createLearningChapter(
  c: Omit<LearningChapter, "createdAt" | "updatedAt">
): Promise<LearningChapter> {
  await ensureLearnSeeded();
  const pool = await ensureDatabase();
  const res = await pool.query(
    `INSERT INTO learning_chapters
       (id, module_id, slug, chapter_number, title, summary, content_html, read_time_minutes, key_takeaways, quiz, bn_content, status, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11::jsonb,$12,$13)
     RETURNING *`,
    [
      c.id,
      c.moduleId,
      c.slug,
      c.chapterNumber,
      c.title,
      c.summary,
      c.contentHtml,
      c.readTimeMinutes,
      JSON.stringify(c.keyTakeaways),
      JSON.stringify(c.quiz),
      c.bnContent ? JSON.stringify(c.bnContent) : null,
      c.status,
      c.sortOrder,
    ]
  );
  invalidateLearnCache();
  return mapLearnChapterRow(res.rows[0]);
}

export async function patchLearningChapter(
  id: string,
  patch: Partial<Omit<LearningChapter, "id" | "createdAt" | "updatedAt">>
): Promise<LearningChapter | null> {
  const pool = await ensureDatabase();
  const res = await pool.query(
    `UPDATE learning_chapters
     SET
       module_id = COALESCE($2, module_id),
       slug = COALESCE($3, slug),
       chapter_number = COALESCE($4, chapter_number),
       title = COALESCE($5, title),
       summary = COALESCE($6, summary),
       content_html = COALESCE($7, content_html),
       read_time_minutes = COALESCE($8, read_time_minutes),
       key_takeaways = COALESCE($9::jsonb, key_takeaways),
       quiz = COALESCE($10::jsonb, quiz),
       bn_content = CASE WHEN $13::boolean THEN $14::jsonb ELSE bn_content END,
       status = COALESCE($11, status),
       sort_order = COALESCE($12, sort_order),
       updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [
      id,
      patch.moduleId ?? null,
      patch.slug ?? null,
      patch.chapterNumber ?? null,
      patch.title ?? null,
      patch.summary ?? null,
      patch.contentHtml ?? null,
      patch.readTimeMinutes ?? null,
      patch.keyTakeaways ? JSON.stringify(patch.keyTakeaways) : null,
      patch.quiz ? JSON.stringify(patch.quiz) : null,
      patch.status ?? null,
      patch.sortOrder ?? null,
      patch.bnContent !== undefined,
      patch.bnContent ? JSON.stringify(patch.bnContent) : null,
    ]
  );
  invalidateLearnCache();
  return res.rows[0] ? mapLearnChapterRow(res.rows[0]) : null;
}

export async function deleteLearningChapter(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const res = await pool.query(`DELETE FROM learning_chapters WHERE id = $1`, [id]);
  invalidateLearnCache();
  return (res.rowCount ?? 0) > 0;
}
