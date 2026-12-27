import { buildSecretHint, decryptSecret, encryptSecret } from "./crypto";
import { ensureDatabase } from "./pg";
import type {
  AppSecretsStatus,
  CustomLlmModel,
  LlmCapability,
  LlmKeyPublic,
  LlmProvider,
  LlmRotationStrategy,
  SecretKey,
  SecretStatusEntry,
} from "./types";
import { createId } from "./utils";

interface LlmKeyRow {
  id: string;
  label: string;
  provider: LlmProvider;
  api_key_enc: string;
  api_key_hint: string;
  model: string;
  base_url: string | null;
  custom_prompt: string | null;
  capability: LlmCapability;
  enabled: boolean;
  priority: number;
  weight: number;
  request_count: number;
  success_count: number;
  failure_count: number;
  consecutive_failures: number;
  last_used_at: Date | string | null;
  last_success_at: Date | string | null;
  last_error: string | null;
  last_error_at: Date | string | null;
  cooldown_until: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface LlmKeyInternal extends LlmKeyPublic {
  apiKey: string;
}

function toIso(val: Date | string | null | undefined): string | null {
  if (!val) return null;
  if (val instanceof Date) return val.toISOString();
  return new Date(val).toISOString();
}

function mapPublicRow(row: LlmKeyRow): LlmKeyPublic {
  const cooldownIso = toIso(row.cooldown_until);
  const remainingMs = cooldownIso ? new Date(cooldownIso).getTime() - Date.now() : 0;
  const isCoolingDown = remainingMs > 0;
  return {
    id: row.id,
    label: row.label,
    provider: row.provider,
    apiKeyHint: row.api_key_hint,
    model: row.model,
    baseUrl: row.base_url,
    customPrompt: row.custom_prompt ?? null,
    capability: row.capability,
    enabled: Boolean(row.enabled),
    priority: Number(row.priority ?? 10),
    weight: Math.max(1, Number(row.weight ?? 1)),
    requestCount: Number(row.request_count ?? 0),
    successCount: Number(row.success_count ?? 0),
    failureCount: Number(row.failure_count ?? 0),
    consecutiveFailures: Number(row.consecutive_failures ?? 0),
    lastUsedAt: toIso(row.last_used_at),
    lastSuccessAt: toIso(row.last_success_at),
    lastError: row.last_error,
    lastErrorAt: toIso(row.last_error_at),
    cooldownUntil: cooldownIso,
    isCoolingDown,
    cooldownRemainingSec: isCoolingDown ? Math.ceil(remainingMs / 1000) : 0,
    createdAt: toIso(row.created_at) ?? new Date().toISOString(),
    updatedAt: toIso(row.updated_at) ?? new Date().toISOString(),
  };
}

export async function listLlmKeysPublic(): Promise<LlmKeyPublic[]> {
  const pool = await ensureDatabase();
  const res = await pool.query<LlmKeyRow>(
    `SELECT * FROM llm_keys ORDER BY enabled DESC, priority ASC, created_at ASC`
  );
  return res.rows.map(mapPublicRow);
}

export async function getLlmKeyInternalById(
  id: string
): Promise<LlmKeyInternal | null> {
  const pool = await ensureDatabase();
  const res = await pool.query<LlmKeyRow>(
    `SELECT * FROM llm_keys WHERE id = $1 LIMIT 1`,
    [id]
  );
  const row = res.rows[0];
  if (!row) return null;
  return {
    ...mapPublicRow(row),
    apiKey: decryptSecret(row.api_key_enc),
  };
}

export async function createLlmKey(input: {
  label: string;
  provider: LlmProvider;
  apiKey: string;
  model: string;
  baseUrl?: string | null;
  customPrompt?: string | null;
  capability?: LlmCapability;
  enabled?: boolean;
  priority?: number;
  weight?: number;
}): Promise<LlmKeyPublic> {
  const pool = await ensureDatabase();
  const id = createId("llm");
  const encrypted = encryptSecret(input.apiKey);
  const hint = buildSecretHint(input.apiKey);
  const cleanBaseUrl = input.baseUrl?.trim() ? input.baseUrl.trim() : null;
  const cleanPrompt = input.customPrompt?.trim() ? input.customPrompt.trim() : null;
  const capability =
    input.capability ?? (input.provider === "fal" ? "image" : "text");

  const res = await pool.query<LlmKeyRow>(
    `INSERT INTO llm_keys
      (id, label, provider, api_key_enc, api_key_hint, model, base_url, custom_prompt, capability, enabled, priority, weight)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     RETURNING *`,
    [
      id,
      input.label.trim(),
      input.provider,
      encrypted,
      hint,
      input.model.trim(),
      cleanBaseUrl,
      cleanPrompt,
      capability,
      input.enabled ?? true,
      Math.max(1, Math.min(100, input.priority ?? 10)),
      Math.max(1, Math.min(20, input.weight ?? 1)),
    ]
  );

  // Keep centralized llm_models catalog synced with any model chosen on a saved key
  await pool.query(
    `INSERT INTO llm_models (id, provider, model_id, label, capability, is_system)
     VALUES ($1, $2, $3, NULL, $4, FALSE)
     ON CONFLICT (provider, model_id) DO NOTHING`,
    [
      createId("mdl"),
      input.provider,
      input.model.trim(),
      capability === "image" ? "image" : "text",
    ]
  );

  return mapPublicRow(res.rows[0]);
}

export async function updateLlmKey(
  id: string,
  patch: {
    label?: string;
    provider?: LlmProvider;
    apiKey?: string;
    model?: string;
    baseUrl?: string | null;
    customPrompt?: string | null;
    capability?: LlmCapability;
    enabled?: boolean;
    priority?: number;
    weight?: number;
    resetHealth?: boolean;
    resetCounters?: boolean;
  }
): Promise<LlmKeyPublic | null> {
  const pool = await ensureDatabase();
  const currentRes = await pool.query<LlmKeyRow>(
    `SELECT * FROM llm_keys WHERE id = $1 LIMIT 1`,
    [id]
  );
  const current = currentRes.rows[0];
  if (!current) return null;

  const nextApiKeyEnc =
    patch.apiKey && patch.apiKey.trim().length > 0
      ? encryptSecret(patch.apiKey)
      : current.api_key_enc;
  const nextApiKeyHint =
    patch.apiKey && patch.apiKey.trim().length > 0
      ? buildSecretHint(patch.apiKey)
      : current.api_key_hint;

  const nextBaseUrl =
    patch.baseUrl === undefined
      ? current.base_url
      : patch.baseUrl?.trim() || null;

  const nextCustomPrompt =
    patch.customPrompt === undefined
      ? current.custom_prompt
      : patch.customPrompt?.trim() || null;

  const clearHealth =
    Boolean(patch.resetHealth) ||
    Boolean(patch.apiKey && patch.apiKey.trim().length > 0);

  const res = await pool.query<LlmKeyRow>(
    `UPDATE llm_keys
     SET
       label = $2,
       provider = $3,
       api_key_enc = $4,
       api_key_hint = $5,
       model = $6,
       base_url = $7,
       custom_prompt = $8,
       capability = $9,
       enabled = $10,
       priority = $11,
       weight = $12,
       consecutive_failures = CASE WHEN $13 THEN 0 ELSE consecutive_failures END,
       cooldown_until = CASE WHEN $13 THEN NULL ELSE cooldown_until END,
       last_error = CASE WHEN $13 THEN NULL ELSE last_error END,
       request_count = CASE WHEN $14 THEN 0 ELSE request_count END,
       success_count = CASE WHEN $14 THEN 0 ELSE success_count END,
       failure_count = CASE WHEN $14 THEN 0 ELSE failure_count END,
       updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [
      id,
      patch.label !== undefined ? patch.label.trim() : current.label,
      patch.provider ?? current.provider,
      nextApiKeyEnc,
      nextApiKeyHint,
      patch.model !== undefined ? patch.model.trim() : current.model,
      nextBaseUrl,
      nextCustomPrompt,
      patch.capability ?? current.capability,
      patch.enabled ?? current.enabled,
      patch.priority !== undefined
        ? Math.max(1, Math.min(100, patch.priority))
        : current.priority,
      patch.weight !== undefined
        ? Math.max(1, Math.min(20, patch.weight))
        : current.weight,
      clearHealth,
      Boolean(patch.resetCounters),
    ]
  );

  const savedRow = res.rows[0];
  await pool.query(
    `INSERT INTO llm_models (id, provider, model_id, label, capability, is_system)
     VALUES ($1, $2, $3, NULL, $4, FALSE)
     ON CONFLICT (provider, model_id) DO NOTHING`,
    [
      createId("mdl"),
      savedRow.provider,
      savedRow.model.trim(),
      savedRow.capability === "image" ? "image" : "text",
    ]
  );

  return mapPublicRow(savedRow);
}

export async function deleteLlmKey(id: string): Promise<boolean> {
  const pool = await ensureDatabase();
  const res = await pool.query(`DELETE FROM llm_keys WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}

export async function resetAllLlmStats(opts: {
  resetCounters?: boolean;
  clearCooldowns?: boolean;
}): Promise<void> {
  const pool = await ensureDatabase();
  const clearCooldowns = opts.clearCooldowns ?? true;
  const resetCounters = opts.resetCounters ?? true;
  await pool.query(
    `UPDATE llm_keys
     SET
       consecutive_failures = CASE WHEN $1 THEN 0 ELSE consecutive_failures END,
       cooldown_until = CASE WHEN $1 THEN NULL ELSE cooldown_until END,
       last_error = CASE WHEN $1 THEN NULL ELSE last_error END,
       request_count = CASE WHEN $2 THEN 0 ELSE request_count END,
       success_count = CASE WHEN $2 THEN 0 ELSE success_count END,
       failure_count = CASE WHEN $2 THEN 0 ELSE failure_count END,
       updated_at = NOW()`,
    [clearCooldowns, resetCounters]
  );
}

/**
 * Returns enabled keys matching the capability, ordered for balanced auto-rotation
 * and automatic failover across the same or different LLM providers.
 */
export async function getOrderedLlmCandidates(options: {
  capability: "text" | "image";
  strategy: LlmRotationStrategy;
  preferredProvider?: string;
  preferredModel?: string | null;
  allowCrossProviderFallback: boolean;
}): Promise<LlmKeyInternal[]> {
  const pool = await ensureDatabase();
  const res = await pool.query<LlmKeyRow>(
    `SELECT * FROM llm_keys
     WHERE enabled = TRUE
       AND (capability = $1 OR capability = 'both')`,
    [options.capability]
  );

  const now = Date.now();
  const preferred =
    options.preferredProvider && options.preferredProvider !== "auto"
      ? options.preferredProvider
      : null;

  const prefModelRaw =
    options.preferredModel && options.preferredModel !== "auto"
      ? options.preferredModel.trim()
      : null;
  const prefModelMatch = (k: LlmKeyInternal) => {
    if (!prefModelRaw) return false;
    if (prefModelRaw.includes("::")) {
      const [p, m] = prefModelRaw.split("::");
      return k.provider === p && k.model === m;
    }
    return k.model === prefModelRaw;
  };

  const usable: LlmKeyInternal[] = [];
  for (const row of res.rows) {
    try {
      const apiKey = decryptSecret(row.api_key_enc);
      if (!apiKey) continue;
      usable.push({ ...mapPublicRow(row), apiKey });
    } catch {
      // Skip keys that cannot be decrypted with current key material
    }
  }

  const matchesPref = (k: LlmKeyInternal) =>
    !preferred || k.provider === preferred;

  const filtered = options.allowCrossProviderFallback
    ? usable
    : usable.filter(matchesPref);

  const sortByStrategy = (a: LlmKeyInternal, b: LlmKeyInternal) => {
    const ratioA = a.requestCount / Math.max(1, a.weight);
    const ratioB = b.requestCount / Math.max(1, b.weight);
    const timeA = a.lastUsedAt ? new Date(a.lastUsedAt).getTime() : 0;
    const timeB = b.lastUsedAt ? new Date(b.lastUsedAt).getTime() : 0;

    if (options.strategy === "priority") {
      if (a.priority !== b.priority) return a.priority - b.priority;
      if (timeA !== timeB) return timeA - timeB;
      return ratioA - ratioB;
    }

    if (options.strategy === "least_used") {
      if (Math.abs(ratioA - ratioB) > 0.0001) return ratioA - ratioB;
      if (timeA !== timeB) return timeA - timeB;
      return a.priority - b.priority;
    }

    // Default: balanced_round_robin (LRU rotation with weight/count tie-breaker)
    if (timeA !== timeB) return timeA - timeB;
    if (Math.abs(ratioA - ratioB) > 0.0001) return ratioA - ratioB;
    return a.priority - b.priority;
  };

  const healthy = filtered
    .filter((k) => !k.cooldownUntil || new Date(k.cooldownUntil).getTime() <= now)
    .sort((a, b) => {
      if (prefModelRaw) {
        const aMod = prefModelMatch(a) ? 0 : 1;
        const bMod = prefModelMatch(b) ? 0 : 1;
        if (aMod !== bMod) return aMod - bMod;
      }
      if (preferred && options.allowCrossProviderFallback) {
        const aPref = a.provider === preferred ? 0 : 1;
        const bPref = b.provider === preferred ? 0 : 1;
        if (aPref !== bPref) return aPref - bPref;
      }
      return sortByStrategy(a, b);
    });

  // Cooling-down keys appended as last resort (soonest expiring first)
  const cooling = filtered
    .filter((k) => k.cooldownUntil && new Date(k.cooldownUntil).getTime() > now)
    .sort((a, b) => {
      if (prefModelRaw) {
        const aMod = prefModelMatch(a) ? 0 : 1;
        const bMod = prefModelMatch(b) ? 0 : 1;
        if (aMod !== bMod) return aMod - bMod;
      }
      if (preferred && options.allowCrossProviderFallback) {
        const aPref = a.provider === preferred ? 0 : 1;
        const bPref = b.provider === preferred ? 0 : 1;
        if (aPref !== bPref) return aPref - bPref;
      }
      const ta = new Date(a.cooldownUntil!).getTime();
      const tb = new Date(b.cooldownUntil!).getTime();
      return ta - tb;
    });

  return [...healthy, ...cooling];
}

export async function recordLlmSuccess(id: string): Promise<void> {
  const pool = await ensureDatabase();
  await pool.query(
    `UPDATE llm_keys
     SET
       request_count = request_count + 1,
       success_count = success_count + 1,
       consecutive_failures = 0,
       cooldown_until = NULL,
       last_error = NULL,
       last_used_at = NOW(),
       last_success_at = NOW(),
       updated_at = NOW()
     WHERE id = $1`,
    [id]
  );
}

export async function recordLlmFailure(
  id: string,
  errorMessage: string,
  opts: { statusCode?: number; baseCooldownMinutes: number }
): Promise<number> {
  const pool = await ensureDatabase();
  const baseMin = Math.max(1, Math.min(120, opts.baseCooldownMinutes || 5));

  const currentRes = await pool.query<{ consecutive_failures: number }>(
    `SELECT consecutive_failures FROM llm_keys WHERE id = $1 LIMIT 1`,
    [id]
  );
  const nextConsecutive = (currentRes.rows[0]?.consecutive_failures ?? 0) + 1;

  const msgLower = errorMessage.toLowerCase();
  const isAuthError =
    opts.statusCode === 401 ||
    opts.statusCode === 403 ||
    msgLower.includes("invalid api key") ||
    msgLower.includes("unauthorized") ||
    msgLower.includes("permission_denied");
  const isRateLimit =
    opts.statusCode === 429 ||
    msgLower.includes("rate limit") ||
    msgLower.includes("quota") ||
    msgLower.includes("resource_exhausted") ||
    msgLower.includes("too many requests");

  let cooldownMinutes = 0;
  if (isAuthError) {
    cooldownMinutes = 60;
  } else if (isRateLimit) {
    cooldownMinutes = Math.min(120, baseMin * 2 ** Math.min(nextConsecutive - 1, 3));
  } else if (nextConsecutive >= 2) {
    cooldownMinutes = Math.max(1, Math.min(15, Math.round(baseMin / 2)));
  }

  const cooldownUntil =
    cooldownMinutes > 0
      ? new Date(Date.now() + cooldownMinutes * 60_000).toISOString()
      : null;

  await pool.query(
    `UPDATE llm_keys
     SET
       request_count = request_count + 1,
       failure_count = failure_count + 1,
       consecutive_failures = $2,
       last_error = $3,
       last_error_at = NOW(),
       last_used_at = NOW(),
       cooldown_until = $4,
       updated_at = NOW()
     WHERE id = $1`,
    [id, nextConsecutive, errorMessage.slice(0, 260), cooldownUntil]
  );

  return cooldownMinutes;
}

// =========================================================================
// Non-LLM Integration Secrets (saved encrypted in PostgreSQL app_secrets)
// =========================================================================

const SECRET_ENV_MAP: Record<SecretKey, string> = {
  finnhub_api_key: "FINNHUB_API_KEY",
  serpapi_api_key: "SERPAPI_API_KEY",
  unsplash_access_key: "UNSPLASH_ACCESS_KEY",
  pixabay_api_key: "PIXABAY_API_KEY",
  fal_api_key: "FAL_KEY",
  google_maps_api_key: "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY",
  sec_user_agent: "SEC_USER_AGENT",
  cron_secret: "CRON_SECRET",
  admin_api_key: "ADMIN_API_KEY",
};

export const ALL_SECRET_KEYS: SecretKey[] = [
  "finnhub_api_key",
  "serpapi_api_key",
  "unsplash_access_key",
  "pixabay_api_key",
  "fal_api_key",
  "google_maps_api_key",
  "sec_user_agent",
  "cron_secret",
  "admin_api_key",
];

export async function getSecret(key: SecretKey): Promise<string> {
  try {
    const pool = await ensureDatabase();
    const res = await pool.query<{ value_enc: string }>(
      `SELECT value_enc FROM app_secrets WHERE key = $1 LIMIT 1`,
      [key]
    );
    const enc = res.rows[0]?.value_enc;
    if (enc) {
      const dec = decryptSecret(enc).trim();
      if (dec) return dec;
    }
  } catch {
    // Fall back to environment variable if DB read fails transiently
  }
  const envName = SECRET_ENV_MAP[key];
  return process.env[envName]?.trim() || "";
}

export async function getAllSecretsStatus(): Promise<AppSecretsStatus> {
  const dbRows = new Map<string, string>();
  try {
    const pool = await ensureDatabase();
    const res = await pool.query<{ key: string; hint: string }>(
      `SELECT key, hint FROM app_secrets`
    );
    for (const r of res.rows) {
      dbRows.set(r.key, r.hint);
    }
  } catch {
    // Ignore and reflect env status
  }

  const out = {} as AppSecretsStatus;
  for (const k of ALL_SECRET_KEYS) {
    if (dbRows.has(k)) {
      const entry: SecretStatusEntry = {
        configured: true,
        source: "database",
        hint: dbRows.get(k) || "••••",
      };
      out[k] = entry;
      continue;
    }
    const envVal = process.env[SECRET_ENV_MAP[k]]?.trim();
    if (envVal) {
      out[k] = {
        configured: true,
        source: "env",
        hint: k === "sec_user_agent" ? envVal : buildSecretHint(envVal),
      };
    } else {
      out[k] = {
        configured: false,
        source: "none",
        hint: "",
      };
    }
  }
  return out;
}

export async function updateSecrets(
  patch: Partial<Record<SecretKey, string | null>>
): Promise<AppSecretsStatus> {
  const pool = await ensureDatabase();
  for (const key of ALL_SECRET_KEYS) {
    if (!(key in patch)) continue;
    const val = patch[key];
    if (val === undefined) continue;
    if (val === null || val.trim() === "") {
      await pool.query(`DELETE FROM app_secrets WHERE key = $1`, [key]);
      continue;
    }
    const trimmed = val.trim();
    const encrypted = encryptSecret(trimmed);
    const hint = key === "sec_user_agent" ? trimmed : buildSecretHint(trimmed);
    await pool.query(
      `INSERT INTO app_secrets (key, value_enc, hint, updated_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (key) DO UPDATE SET
         value_enc = EXCLUDED.value_enc,
         hint = EXCLUDED.hint,
         updated_at = NOW()`,
      [key, encrypted, hint]
    );
  }
  return getAllSecretsStatus();
}

// =========================================================================
// Centralized LLM Model Catalog (PostgreSQL llm_models table)
// =========================================================================

interface LlmModelRow {
  id: string;
  provider: LlmProvider;
  model_id: string;
  label: string | null;
  capability: LlmCapability;
  is_system: boolean;
  created_at: Date | string;
}

function mapModelRow(r: LlmModelRow): CustomLlmModel {
  return {
    id: r.id,
    provider: r.provider,
    modelId: r.model_id,
    label: r.label,
    capability: r.capability ?? "text",
    isSystem: Boolean(r.is_system),
    createdAt: toIso(r.created_at) ?? new Date().toISOString(),
  };
}

export async function listCustomModels(
  provider?: LlmProvider
): Promise<CustomLlmModel[]> {
  const pool = await ensureDatabase();
  const res = provider
    ? await pool.query<LlmModelRow>(
        `SELECT * FROM llm_models
         WHERE provider = $1
         ORDER BY is_system DESC, created_at ASC, model_id ASC`,
        [provider]
      )
    : await pool.query<LlmModelRow>(
        `SELECT * FROM llm_models
         ORDER BY provider ASC, is_system DESC, created_at ASC, model_id ASC`
      );

  return res.rows.map(mapModelRow);
}

export async function upsertCustomModel(input: {
  provider: LlmProvider;
  modelId: string;
  label?: string | null;
  capability?: LlmCapability;
}): Promise<CustomLlmModel> {
  const pool = await ensureDatabase();
  const id = createId("mdl");
  const cleanModel = input.modelId.trim();
  const cleanLabel = input.label?.trim() || null;
  const capability =
    input.capability ?? (input.provider === "fal" ? "image" : "text");

  const res = await pool.query<LlmModelRow>(
    `INSERT INTO llm_models (id, provider, model_id, label, capability, is_system)
     VALUES ($1, $2, $3, $4, $5, FALSE)
     ON CONFLICT (provider, model_id) DO UPDATE SET
       label = COALESCE(EXCLUDED.label, llm_models.label),
       capability = EXCLUDED.capability
     RETURNING *`,
    [id, input.provider, cleanModel, cleanLabel, capability]
  );
  return mapModelRow(res.rows[0]);
}

export async function deleteCustomModel(
  id: string
): Promise<{ deleted: boolean; reason?: "not_found" | "is_system" }> {
  const pool = await ensureDatabase();
  const existing = await pool.query<{ is_system: boolean }>(
    `SELECT is_system FROM llm_models WHERE id = $1 LIMIT 1`,
    [id]
  );
  if (existing.rowCount === 0) return { deleted: false, reason: "not_found" };
  if (existing.rows[0].is_system) return { deleted: false, reason: "is_system" };
  await pool.query(`DELETE FROM llm_models WHERE id = $1`, [id]);
  return { deleted: true };
}
