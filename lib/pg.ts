import fs from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import { EDITORIAL_AUTHORS } from "./authors";
import { DEFAULT_SITE_PAGES } from "./default-pages";
import { LLM_PROVIDER_LIST } from "./llm-presets";
import { createInitialDatabase } from "./seed";
import type { DatabaseSchema } from "./types";

const globalForPg = globalThis as unknown as {
  __marketdeskPool?: Pool;
  __marketdeskSchemaPromise?: Promise<void> | null;
};

function buildPoolConfig() {
  const raw = process.env.DATABASE_URL?.trim();
  if (!raw) {
    throw new Error(
      "DATABASE_URL is not configured. Add it to .env.local to enable PostgreSQL persistence."
    );
  }
  const cleaned = raw.replace(/^['"]|['"]$/g, "");
  let connectionString = cleaned;
  let needsSsl = false;
  try {
    const parsed = new URL(cleaned);
    const sslMode = parsed.searchParams.get("sslmode");
    needsSsl =
      sslMode === "require" ||
      sslMode === "verify-full" ||
      sslMode === "verify-ca" ||
      parsed.hostname.includes("prisma.io") ||
      parsed.hostname.includes("neon.tech") ||
      parsed.hostname.includes("supabase.co") ||
      parsed.hostname.includes("render.com") ||
      parsed.hostname.includes("railway.app");
    // Remove sslmode from URL so pg uses our explicit ssl config cleanly
    parsed.searchParams.delete("sslmode");
    connectionString = parsed.toString();
  } catch {
    needsSsl = cleaned.includes("sslmode=require");
  }

  return {
    connectionString,
    ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
    max: process.env.VERCEL ? 1 : 2,
    idleTimeoutMillis: 2_000,
    connectionTimeoutMillis: 10_000,
    allowExitOnIdle: true,
  };
}

export function getPool(): Pool {
  if (!globalForPg.__marketdeskPool) {
    globalForPg.__marketdeskPool = new Pool(buildPoolConfig());
  }
  return globalForPg.__marketdeskPool;
}

export function isTransientDbError(err: unknown): boolean {
  const code = (err as { code?: string })?.code || "";
  const msg = err instanceof Error ? err.message : "";
  return (
    code === "53300" ||
    code === "57P01" ||
    code === "ECONNRESET" ||
    /too many connections|Connection terminated|timeout/i.test(msg)
  );
}

export async function withDbRetry<T>(
  fn: () => Promise<T>,
  delayMs = 250,
  retries = 2
): Promise<T> {
  let attempt = 0;
  for (;;) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries || !isTransientDbError(err)) throw err;
      attempt++;
      await new Promise((r) => setTimeout(r, delayMs * attempt));
    }
  }
}

async function loadInitialSeed(): Promise<DatabaseSchema> {
  const legacyPath = path.join(process.cwd(), "data", "store.json");
  try {
    const content = await fs.readFile(legacyPath, "utf8");
    const parsed = JSON.parse(content) as DatabaseSchema;
    if (parsed && parsed.settings && Array.isArray(parsed.articles)) {
      const defaults = createInitialDatabase();
      return {
        version: parsed.version ?? 1,
        settings: { ...defaults.settings, ...parsed.settings },
        sources: Array.isArray(parsed.sources) ? parsed.sources : defaults.sources,
        rawItems: Array.isArray(parsed.rawItems) ? parsed.rawItems : [],
        articles: parsed.articles.length > 0 ? parsed.articles : defaults.articles,
        logs: Array.isArray(parsed.logs) ? parsed.logs : defaults.logs,
      };
    }
  } catch {
    // No legacy JSON store — use clean default seed
  }
  return createInitialDatabase();
}

async function bootstrapDatabase(): Promise<void> {
  const pool = getPool();

  // Fast path: skip multi-statement DDL & seed loops when DB is already initialized.
  // Never fall through to heavy DDL on transient connection-limit errors (53300 / timeouts).
  try {
    const check = await withDbRetry(() =>
      pool.query<{ ready: boolean }>(`
        SELECT (
          to_regclass('public.app_settings') IS NOT NULL AND
          to_regclass('public.admin_security') IS NOT NULL AND
          to_regclass('public.admin_sessions') IS NOT NULL AND
          to_regclass('public.site_stats') IS NOT NULL AND
          to_regclass('public.visitor_sessions') IS NOT NULL AND
          to_regclass('public.visitor_events') IS NOT NULL AND
          to_regclass('public.stock_fundamentals') IS NOT NULL AND
          to_regclass('public.authors') IS NOT NULL AND
          to_regclass('public.site_pages') IS NOT NULL AND
          EXISTS (SELECT 1 FROM app_settings LIMIT 1)
        ) AS ready
      `)
    );
    if (check.rows[0]?.ready) return;
  } catch (err) {
    if (isTransientDbError(err)) throw err;
    // Fall through to full idempotent bootstrap only when schema is missing
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_settings (
      id TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS app_secrets (
      key TEXT PRIMARY KEY,
      value_enc TEXT NOT NULL,
      hint TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS llm_keys (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      provider TEXT NOT NULL,
      api_key_enc TEXT NOT NULL,
      api_key_hint TEXT NOT NULL,
      model TEXT NOT NULL,
      base_url TEXT,
      capability TEXT NOT NULL DEFAULT 'text',
      enabled BOOLEAN NOT NULL DEFAULT TRUE,
      priority INT NOT NULL DEFAULT 10,
      weight INT NOT NULL DEFAULT 1,
      request_count INT NOT NULL DEFAULT 0,
      success_count INT NOT NULL DEFAULT 0,
      failure_count INT NOT NULL DEFAULT 0,
      consecutive_failures INT NOT NULL DEFAULT 0,
      last_used_at TIMESTAMPTZ,
      last_success_at TIMESTAMPTZ,
      last_error TEXT,
      last_error_at TIMESTAMPTZ,
      cooldown_until TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_llm_keys_rotation
      ON llm_keys (enabled, capability, cooldown_until, last_used_at, request_count);

    CREATE TABLE IF NOT EXISTS news_sources (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      url TEXT NOT NULL,
      default_category TEXT NOT NULL,
      is_primary_source BOOLEAN NOT NULL DEFAULT FALSE,
      enabled BOOLEAN NOT NULL DEFAULT TRUE,
      trust_level TEXT NOT NULL DEFAULT 'medium',
      max_items_per_run INT NOT NULL DEFAULT 6,
      last_fetched_at TIMESTAMPTZ,
      last_error TEXT,
      articles_ingested INT NOT NULL DEFAULT 0,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS raw_items (
      id TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_raw_items_fetched_at
      ON raw_items (fetched_at DESC);

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      status TEXT NOT NULL,
      category TEXT NOT NULL,
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      published_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      data JSONB NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_articles_status_published
      ON articles (status, published_at DESC NULLS LAST, created_at DESC);

    CREATE INDEX IF NOT EXISTS idx_articles_categories_gin
      ON articles USING GIN ((data->'categories'));

    CREATE INDEX IF NOT EXISTS idx_articles_tags_gin
      ON articles USING GIN ((data->'tags'));

    CREATE INDEX IF NOT EXISTS idx_articles_tickers_gin
      ON articles USING GIN ((data->'tickers'));

    CREATE TABLE IF NOT EXISTS pipeline_logs (
      id TEXT PRIMARY KEY,
      started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      data JSONB NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_pipeline_logs_started
      ON pipeline_logs (started_at DESC);

    ALTER TABLE llm_keys ADD COLUMN IF NOT EXISTS custom_prompt TEXT;

    CREATE TABLE IF NOT EXISTS llm_custom_models (
      id TEXT PRIMARY KEY,
      provider TEXT NOT NULL,
      model_id TEXT NOT NULL,
      label TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (provider, model_id)
    );

    CREATE TABLE IF NOT EXISTS llm_models (
      id TEXT PRIMARY KEY,
      provider TEXT NOT NULL,
      model_id TEXT NOT NULL,
      label TEXT,
      capability TEXT NOT NULL DEFAULT 'text',
      is_system BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (provider, model_id)
    );

    CREATE INDEX IF NOT EXISTS idx_llm_models_provider
      ON llm_models (provider, is_system DESC, created_at ASC);

    CREATE TABLE IF NOT EXISTS authors (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      bio TEXT NOT NULL,
      location TEXT NOT NULL,
      categories JSONB NOT NULL,
      keywords JSONB NOT NULL,
      avatar_initials TEXT NOT NULL,
      avatar_color TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS site_pages (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      content_html TEXT NOT NULL DEFAULT '',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'published',
      show_in_footer BOOLEAN NOT NULL DEFAULT FALSE,
      is_system BOOLEAN NOT NULL DEFAULT FALSE,
      sort_order INT NOT NULL DEFAULT 100,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_site_pages_status_order
      ON site_pages (status, sort_order ASC, created_at ASC);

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

    CREATE INDEX IF NOT EXISTS idx_nav_items_location_order
      ON nav_items (location, sort_order ASC, created_at ASC);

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

    CREATE INDEX IF NOT EXISTS idx_learning_modules_order
      ON learning_modules (status, sort_order ASC, module_number ASC);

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
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INT NOT NULL DEFAULT 10,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (module_id, slug)
    );

    CREATE INDEX IF NOT EXISTS idx_learning_chapters_module_order
      ON learning_chapters (module_id, sort_order ASC, chapter_number ASC);

    CREATE TABLE IF NOT EXISTS stock_fundamentals (
      symbol TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS trending_cache (
      cache_key TEXT PRIMARY KEY,
      source TEXT NOT NULL,
      data JSONB NOT NULL,
      fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS admin_security (
      id TEXT PRIMARY KEY DEFAULT 'owner',
      password_hash TEXT NOT NULL,
      totp_secret_enc TEXT,
      totp_pending_enc TEXT,
      totp_enabled BOOLEAN NOT NULL DEFAULT FALSE,
      last_totp_step BIGINT,
      recovery_codes_hash JSONB NOT NULL DEFAULT '[]'::jsonb,
      failed_attempts INT NOT NULL DEFAULT 0,
      locked_until TIMESTAMPTZ,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires
      ON admin_sessions (expires_at);

    CREATE TABLE IF NOT EXISTS site_stats (
      id TEXT PRIMARY KEY DEFAULT 'global',
      total_visits BIGINT NOT NULL DEFAULT 0,
      total_pageviews BIGINT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    INSERT INTO site_stats (id, total_visits, total_pageviews)
    VALUES ('global', 0, 0)
    ON CONFLICT (id) DO NOTHING;

    CREATE TABLE IF NOT EXISTS visitor_sessions (
      session_id TEXT PRIMARY KEY,
      masked_ip TEXT NOT NULL DEFAULT '',
      ip_hash TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT '',
      region TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      device_type TEXT NOT NULL DEFAULT 'Desktop',
      os TEXT NOT NULL DEFAULT 'Other',
      browser TEXT NOT NULL DEFAULT 'Other',
      referrer TEXT NOT NULL DEFAULT '',
      entry_path TEXT NOT NULL DEFAULT '/',
      last_path TEXT NOT NULL DEFAULT '/',
      page_count INT NOT NULL DEFAULT 0,
      latitude DOUBLE PRECISION,
      longitude DOUBLE PRECISION,
      started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE visitor_sessions ADD COLUMN IF NOT EXISTS latitude DOUBLE PRECISION;
    ALTER TABLE visitor_sessions ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION;

    CREATE INDEX IF NOT EXISTS idx_visitor_sessions_last_seen
      ON visitor_sessions (last_seen_at DESC);

    CREATE INDEX IF NOT EXISTS idx_visitor_sessions_started
      ON visitor_sessions (started_at DESC);

    CREATE TABLE IF NOT EXISTS visitor_events (
      id BIGSERIAL PRIMARY KEY,
      session_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      path TEXT NOT NULL,
      search_query TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_visitor_events_session
      ON visitor_events (session_id, created_at ASC);

    CREATE INDEX IF NOT EXISTS idx_visitor_events_created
      ON visitor_events (created_at DESC);
  `);

  // Seed default trust/company pages once (existing edits are preserved)
  for (const p of DEFAULT_SITE_PAGES) {
    await pool.query(
      `INSERT INTO site_pages
         (id, slug, title, subtitle, content_html, seo_title, seo_description, status, show_in_footer, is_system, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       ON CONFLICT (slug) DO NOTHING`,
      [
        p.id,
        p.slug,
        p.title,
        p.subtitle,
        p.contentHtml,
        p.seoTitle,
        p.seoDescription,
        p.status,
        p.showInFooter,
        p.isSystem,
        p.sortOrder,
      ]
    );
  }

  // Seed category-wise editorial author personas once
  for (const a of EDITORIAL_AUTHORS) {
    await pool.query(
      `INSERT INTO authors (slug, name, role, bio, location, categories, keywords, avatar_initials, avatar_color)
       VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb,$8,$9)
       ON CONFLICT (slug) DO NOTHING`,
      [
        a.slug,
        a.name,
        a.role,
        a.bio,
        a.location,
        JSON.stringify(a.categories),
        JSON.stringify(a.keywords),
        a.avatarInitials,
        a.avatarColor,
      ]
    );
  }

  // Ensure centralized llm_models table always contains all built-in provider models
  for (const preset of LLM_PROVIDER_LIST) {
    for (const modelId of preset.suggestedModels) {
      const cap =
        modelId.includes("imagen") || modelId.includes("gpt-image") || preset.id === "fal"
          ? "image"
          : "text";
      const safeId = `sys_${preset.id}_${modelId.replace(/[^a-z0-9]/gi, "_").slice(0, 80)}`;
      await pool.query(
        `INSERT INTO llm_models (id, provider, model_id, label, capability, is_system)
         VALUES ($1, $2, $3, $4, $5, TRUE)
         ON CONFLICT (provider, model_id) DO NOTHING`,
        [safeId, preset.id, modelId, null, cap]
      );
    }
  }

  // Migrate any previously added custom models from llm_custom_models into llm_models
  await pool.query(`
    INSERT INTO llm_models (id, provider, model_id, label, capability, is_system, created_at)
    SELECT id, provider, model_id, label, 'text', FALSE, created_at
    FROM llm_custom_models
    ON CONFLICT (provider, model_id) DO NOTHING;
  `);

  // Automatically sync any model used by saved llm_keys (e.g. Fetch Live picks) into llm_models
  await pool.query(`
    INSERT INTO llm_models (id, provider, model_id, label, capability, is_system)
    SELECT DISTINCT
      'mdl_key_' || md5(provider || ':' || model),
      provider,
      model,
      NULL,
      CASE WHEN capability = 'image' THEN 'image' ELSE 'text' END,
      FALSE
    FROM llm_keys
    WHERE model IS NOT NULL AND btrim(model) <> ''
    ON CONFLICT (provider, model_id) DO NOTHING;
  `);

  // One-time initial seed if settings table is empty
  const existing = await pool.query(
    `SELECT id FROM app_settings WHERE id = 'default' LIMIT 1`
  );
  if (existing.rowCount === 0) {
    const seed = await loadInitialSeed();
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      await client.query(
        `INSERT INTO app_settings (id, data, updated_at)
         VALUES ('default', $1::jsonb, NOW())
         ON CONFLICT (id) DO NOTHING`,
        [JSON.stringify(seed.settings)]
      );

      for (let i = 0; i < seed.sources.length; i++) {
        const s = seed.sources[i];
        await client.query(
          `INSERT INTO news_sources
            (id, name, type, url, default_category, is_primary_source, enabled, trust_level, max_items_per_run, last_fetched_at, last_error, articles_ingested, sort_order)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
           ON CONFLICT (id) DO NOTHING`,
          [
            s.id,
            s.name,
            s.type,
            s.url,
            s.defaultCategory,
            s.isPrimarySource,
            s.enabled,
            s.trustLevel,
            s.maxItemsPerRun,
            s.lastFetchedAt,
            s.lastError,
            s.articlesIngested,
            i,
          ]
        );
      }

      for (const a of seed.articles) {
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

      for (const r of seed.rawItems.slice(0, 500)) {
        await client.query(
          `INSERT INTO raw_items (id, data, fetched_at)
           VALUES ($1,$2::jsonb,$3)
           ON CONFLICT (id) DO NOTHING`,
          [r.id, JSON.stringify(r), r.fetchedAt]
        );
      }

      for (const log of seed.logs.slice(0, 60)) {
        await client.query(
          `INSERT INTO pipeline_logs (id, started_at, data)
           VALUES ($1,$2,$3::jsonb)
           ON CONFLICT (id) DO NOTHING`,
          [log.id, log.startedAt, JSON.stringify(log)]
        );
      }

      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }
}

export async function ensureDatabase(): Promise<Pool> {
  if (!globalForPg.__marketdeskSchemaPromise) {
    globalForPg.__marketdeskSchemaPromise = bootstrapDatabase().catch((err) => {
      globalForPg.__marketdeskSchemaPromise = null;
      throw err;
    });
  }
  await globalForPg.__marketdeskSchemaPromise;
  return getPool();
}

export async function checkDatabaseHealth(): Promise<{
  connected: boolean;
  error?: string;
}> {
  try {
    const pool = await ensureDatabase();
    await pool.query("SELECT 1");
    return { connected: true };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Database connection failed",
    };
  }
}
