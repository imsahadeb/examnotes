import crypto from "node:crypto";
import { getPool, withDbRetry } from "@/lib/pg";

export interface StoredQuizAttempt {
  answers: Record<number, number>;
  correct: number;
  answered: number;
  total: number;
  updatedAt: number;
}

export interface UserLearnProgressPayload {
  completed: string[];
  quizStats: Record<string, StoredQuizAttempt>;
}

const globalForLearnAuth = globalThis as unknown as {
  __learnProgressSchemaReady?: Promise<void> | null;
};

export async function ensureLearnProgressSchema(): Promise<void> {
  if (!globalForLearnAuth.__learnProgressSchemaReady) {
    globalForLearnAuth.__learnProgressSchemaReady = (async () => {
      const pool = getPool();
      await withDbRetry(() =>
        pool.query(`
          CREATE TABLE IF NOT EXISTS public.auth_users (
            id TEXT PRIMARY KEY,
            email TEXT UNIQUE,
            name TEXT,
            image TEXT,
            password_hash TEXT,
            email_verified TIMESTAMPTZ,
            role TEXT NOT NULL DEFAULT 'user',
            is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
            can_generate_pyq BOOLEAN NOT NULL DEFAULT FALSE,
            gemini_api_key_enc TEXT NOT NULL DEFAULT '',
            provider TEXT NOT NULL,
            provider_account_id TEXT NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            last_login_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          );

          ALTER TABLE public.auth_users
            ADD COLUMN IF NOT EXISTS password_hash TEXT;

          ALTER TABLE public.auth_users
            ADD COLUMN IF NOT EXISTS email_verified TIMESTAMPTZ;

          ALTER TABLE public.auth_users
            ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user';

          ALTER TABLE public.auth_users
            ADD COLUMN IF NOT EXISTS is_blocked BOOLEAN NOT NULL DEFAULT FALSE;

          ALTER TABLE public.auth_users
            ADD COLUMN IF NOT EXISTS can_generate_pyq BOOLEAN NOT NULL DEFAULT FALSE;

          ALTER TABLE public.auth_users
            ADD COLUMN IF NOT EXISTS gemini_api_key_enc TEXT NOT NULL DEFAULT '';

          CREATE TABLE IF NOT EXISTS public.auth_tokens (
            token_hash TEXT PRIMARY KEY,
            user_id TEXT NOT NULL REFERENCES public.auth_users(id) ON DELETE CASCADE,
            type TEXT NOT NULL,
            expires_at TIMESTAMPTZ NOT NULL,
            used_at TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          );

          CREATE INDEX IF NOT EXISTS idx_auth_tokens_user_type
            ON public.auth_tokens (user_id, type);

          CREATE TABLE IF NOT EXISTS public.auth_provider_settings (
            provider TEXT PRIMARY KEY,
            enabled BOOLEAN NOT NULL DEFAULT FALSE,
            client_id TEXT NOT NULL DEFAULT '',
            client_secret TEXT NOT NULL DEFAULT '',
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          );

          CREATE INDEX IF NOT EXISTS idx_auth_users_provider_acct
            ON public.auth_users (provider, provider_account_id);

          CREATE TABLE IF NOT EXISTS public.user_learn_progress (
            user_id TEXT NOT NULL REFERENCES public.auth_users(id) ON DELETE CASCADE,
            chapter_id TEXT NOT NULL,
            completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            PRIMARY KEY (user_id, chapter_id)
          );

          CREATE TABLE IF NOT EXISTS public.user_quiz_attempts (
            user_id TEXT NOT NULL REFERENCES public.auth_users(id) ON DELETE CASCADE,
            chapter_id TEXT NOT NULL,
            answers_json JSONB NOT NULL DEFAULT '{}'::jsonb,
            correct_count INTEGER NOT NULL DEFAULT 0,
            answered_count INTEGER NOT NULL DEFAULT 0,
            total_count INTEGER NOT NULL DEFAULT 0,
            updated_at BIGINT NOT NULL DEFAULT 0,
            PRIMARY KEY (user_id, chapter_id)
          );
        `)
      );
    })().catch((err) => {
      globalForLearnAuth.__learnProgressSchemaReady = null;
      throw err;
    });
  }
  await globalForLearnAuth.__learnProgressSchemaReady;
}

function isAdminEmailConfigured(email: string | null | undefined): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_EMAILS || "";
  if (!raw.trim()) return false;
  const list = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}

export async function upsertAuthUser(input: {
  email?: string | null;
  name?: string | null;
  image?: string | null;
  provider: string;
  providerAccountId: string;
}): Promise<{ id: string; role: "user" | "admin"; isBlocked: boolean; isNew: boolean }> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const cleanEmail = input.email?.trim().toLowerCase() || null;
  const shouldBeAdmin = isAdminEmailConfigured(cleanEmail);

  return withDbRetry(async () => {
    if (cleanEmail) {
      const existingByEmail = await pool.query<{
        id: string;
        role: string;
        is_blocked: boolean;
      }>(
        `SELECT id, role, is_blocked FROM public.auth_users WHERE LOWER(email) = $1 LIMIT 1`,
        [cleanEmail]
      );
      if (existingByEmail.rows[0]?.id) {
        const row = existingByEmail.rows[0];
        const nextRole = shouldBeAdmin ? "admin" : row.role === "admin" ? "admin" : "user";
        await pool.query(
          `UPDATE public.auth_users
             SET name = COALESCE($2, name),
                 image = COALESCE($3, image),
                 role = $4,
                 email_verified = COALESCE(email_verified, NOW()),
                 last_login_at = NOW()
           WHERE id = $1`,
          [row.id, input.name ?? null, input.image ?? null, nextRole]
        );
        return {
          id: row.id,
          role: nextRole,
          isBlocked: Boolean(row.is_blocked),
          isNew: false,
        };
      }
    }

    const existingByProvider = await pool.query<{
      id: string;
      role: string;
      is_blocked: boolean;
    }>(
      `SELECT id, role, is_blocked FROM public.auth_users WHERE provider = $1 AND provider_account_id = $2 LIMIT 1`,
      [input.provider, input.providerAccountId]
    );
    if (existingByProvider.rows[0]?.id) {
      const row = existingByProvider.rows[0];
      const nextRole = shouldBeAdmin ? "admin" : row.role === "admin" ? "admin" : "user";
      await pool.query(
        `UPDATE public.auth_users
           SET email = COALESCE($2, email),
               name = COALESCE($3, name),
               image = COALESCE($4, image),
               role = $5,
               email_verified = COALESCE(email_verified, NOW()),
               last_login_at = NOW()
         WHERE id = $1`,
        [row.id, cleanEmail, input.name ?? null, input.image ?? null, nextRole]
      );
      return {
        id: row.id,
        role: nextRole,
        isBlocked: Boolean(row.is_blocked),
        isNew: false,
      };
    }

    const newId = `usr_${crypto.randomBytes(12).toString("hex")}`;
    const role: "user" | "admin" = shouldBeAdmin ? "admin" : "user";
    await pool.query(
      `INSERT INTO public.auth_users (id, email, name, image, email_verified, role, provider, provider_account_id)
       VALUES ($1, $2, $3, $4, NOW(), $5, $6, $7)`,
      [
        newId,
        cleanEmail,
        input.name ?? null,
        input.image ?? null,
        role,
        input.provider,
        input.providerAccountId,
      ]
    );
    return { id: newId, role, isBlocked: false, isNew: true };
  });
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPasswordHash(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export async function createEmailUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<{ ok: true; id: string } | { ok: false; error: "exists" }> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = input.name.trim();

  return withDbRetry(async () => {
    const existing = await pool.query<{ id: string }>(
      `SELECT id FROM public.auth_users WHERE LOWER(email) = $1 LIMIT 1`,
      [cleanEmail]
    );
    if (existing.rows[0]?.id) {
      return { ok: false, error: "exists" as const };
    }
    const newId = `usr_${crypto.randomBytes(12).toString("hex")}`;
    const pwHash = hashPassword(input.password);
    await pool.query(
      `INSERT INTO public.auth_users (id, email, name, password_hash, provider, provider_account_id)
       VALUES ($1, $2, $3, $4, 'credentials', $5)`,
      [newId, cleanEmail, cleanName, pwHash, cleanEmail]
    );
    return { ok: true as const, id: newId };
  });
}

export async function verifyEmailPassword(
  email: string,
  password: string
): Promise<
  | {
      ok: true;
      user: {
        id: string;
        email: string;
        name: string | null;
        image: string | null;
        role: "user" | "admin";
      };
    }
  | { ok: false; reason: "invalid" | "unverified" | "blocked" }
> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const cleanEmail = email.trim().toLowerCase();

  return withDbRetry(async () => {
    const res = await pool.query<{
      id: string;
      email: string | null;
      name: string | null;
      image: string | null;
      password_hash: string | null;
      email_verified: string | null;
      role: string;
      is_blocked: boolean;
    }>(
      `SELECT id, email, name, image, password_hash, email_verified, role, is_blocked
         FROM public.auth_users
        WHERE LOWER(email) = $1
        LIMIT 1`,
      [cleanEmail]
    );
    const row = res.rows[0];
    if (!row || !row.password_hash || !row.email) {
      return { ok: false as const, reason: "invalid" as const };
    }
    if (!verifyPasswordHash(password, row.password_hash)) {
      return { ok: false as const, reason: "invalid" as const };
    }
    if (row.is_blocked) {
      return { ok: false as const, reason: "blocked" as const };
    }
    if (!row.email_verified) {
      return { ok: false as const, reason: "unverified" as const };
    }

    const nextRole: "user" | "admin" =
      isAdminEmailConfigured(row.email) || row.role === "admin" ? "admin" : "user";
    await pool.query(
      `UPDATE public.auth_users SET last_login_at = NOW(), role = $2 WHERE id = $1`,
      [row.id, nextRole]
    );
    return {
      ok: true as const,
      user: {
        id: row.id,
        email: row.email,
        name: row.name,
        image: row.image,
        role: nextRole,
      },
    };
  });
}

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export async function createAuthToken(
  userId: string,
  type: "verify" | "reset",
  ttlMinutes: number
): Promise<string> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + ttlMinutes * 60_000);

  await withDbRetry(async () => {
    // Invalidate previous unused tokens of the same type for this user
    await pool.query(
      `DELETE FROM public.auth_tokens WHERE user_id = $1 AND type = $2 AND used_at IS NULL`,
      [userId, type]
    );
    await pool.query(
      `INSERT INTO public.auth_tokens (token_hash, user_id, type, expires_at)
       VALUES ($1, $2, $3, $4)`,
      [tokenHash, userId, type, expiresAt.toISOString()]
    );
  });

  return rawToken;
}

export async function consumeVerifyEmailToken(
  rawToken: string
): Promise<{ ok: true; email: string | null; name: string | null; wasAlreadyVerified: boolean } | { ok: false }> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const tokenHash = hashToken(rawToken);

  return withDbRetry(async () => {
    const res = await pool.query<{ user_id: string }>(
      `UPDATE public.auth_tokens
          SET used_at = NOW()
        WHERE token_hash = $1
          AND type = 'verify'
          AND used_at IS NULL
          AND expires_at > NOW()
        RETURNING user_id`,
      [tokenHash]
    );
    const userId = res.rows[0]?.user_id;
    if (!userId) return { ok: false as const };

    const beforeRes = await pool.query<{ email: string | null; name: string | null; email_verified: string | null }>(
      `SELECT email, name, email_verified FROM public.auth_users WHERE id = $1 LIMIT 1`,
      [userId]
    );
    const wasAlreadyVerified = Boolean(beforeRes.rows[0]?.email_verified);

    const uRes = await pool.query<{ email: string | null; name: string | null }>(
      `UPDATE public.auth_users
          SET email_verified = COALESCE(email_verified, NOW())
        WHERE id = $1
        RETURNING email, name`,
      [userId]
    );
    return {
      ok: true as const,
      email: uRes.rows[0]?.email ?? null,
      name: uRes.rows[0]?.name ?? null,
      wasAlreadyVerified,
    };
  });
}

export async function getAuthUserByEmail(
  email: string
): Promise<{ id: string; email: string; name: string | null; hasPassword: boolean; emailVerified: boolean } | null> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const cleanEmail = email.trim().toLowerCase();

  return withDbRetry(async () => {
    const res = await pool.query<{
      id: string;
      email: string;
      name: string | null;
      password_hash: string | null;
      email_verified: string | null;
    }>(
      `SELECT id, email, name, password_hash, email_verified
         FROM public.auth_users
        WHERE LOWER(email) = $1
        LIMIT 1`,
      [cleanEmail]
    );
    const r = res.rows[0];
    if (!r) return null;
    return {
      id: r.id,
      email: r.email,
      name: r.name,
      hasPassword: Boolean(r.password_hash),
      emailVerified: Boolean(r.email_verified),
    };
  });
}

export async function getAuthUserById(
  userId: string
): Promise<{
  id: string;
  email: string | null;
  name: string | null;
  image: string | null;
  provider: string;
  role: "user" | "admin";
  isBlocked: boolean;
  hasPassword: boolean;
  emailVerified: boolean;
} | null> {
  await ensureLearnProgressSchema();
  const pool = getPool();

  return withDbRetry(async () => {
    const res = await pool.query<{
      id: string;
      email: string | null;
      name: string | null;
      image: string | null;
      provider: string;
      role: string;
      is_blocked: boolean;
      password_hash: string | null;
      email_verified: string | null;
    }>(
      `SELECT id, email, name, image, provider, role, is_blocked, password_hash, email_verified
         FROM public.auth_users
        WHERE id = $1
        LIMIT 1`,
      [userId]
    );
    const r = res.rows[0];
    if (!r) return null;
    return {
      id: r.id,
      email: r.email,
      name: r.name,
      image: r.image,
      provider: r.provider,
      role: r.role === "admin" ? "admin" : "user",
      isBlocked: Boolean(r.is_blocked),
      hasPassword: Boolean(r.password_hash),
      emailVerified: Boolean(r.email_verified),
    };
  });
}

export interface AdminUserRow {
  id: string;
  email: string | null;
  name: string | null;
  image: string | null;
  provider: string;
  role: "user" | "admin";
  isBlocked: boolean;
  emailVerified: boolean;
  createdAt: string;
  lastLoginAt: string;
  completedChapters: number;
  quizAnswered: number;
  quizCorrect: number;
}

export async function listUsersForAdmin(query?: string): Promise<AdminUserRow[]> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const q = (query || "").trim().toLowerCase();

  return withDbRetry(async () => {
    const res = await pool.query<{
      id: string;
      email: string | null;
      name: string | null;
      image: string | null;
      provider: string;
      role: string;
      is_blocked: boolean;
      can_generate_pyq: boolean;
      has_own_gemini_key: boolean;
      email_verified: string | null;
      created_at: string;
      last_login_at: string;
      completed_chapters: string;
      quiz_answered: string;
      quiz_correct: string;
    }>(
      `SELECT
         u.id,
         u.email,
         u.name,
         u.image,
         u.provider,
         u.role,
         u.is_blocked,
         COALESCE(u.can_generate_pyq, FALSE) AS can_generate_pyq,
         (COALESCE(u.gemini_api_key_enc, '') <> '') AS has_own_gemini_key,
         u.email_verified,
         u.created_at,
         u.last_login_at,
         COALESCE(p.cnt, 0) AS completed_chapters,
         COALESCE(q.answered, 0) AS quiz_answered,
         COALESCE(q.correct, 0) AS quiz_correct
       FROM public.auth_users u
       LEFT JOIN (
         SELECT user_id, COUNT(*)::int AS cnt
         FROM public.user_learn_progress
         GROUP BY user_id
       ) p ON p.user_id = u.id
       LEFT JOIN (
         SELECT user_id, SUM(answered_count)::int AS answered, SUM(correct_count)::int AS correct
         FROM public.user_quiz_attempts
         GROUP BY user_id
       ) q ON q.user_id = u.id
       WHERE ($1 = '' OR LOWER(COALESCE(u.email, '')) LIKE '%' || $1 || '%' OR LOWER(COALESCE(u.name, '')) LIKE '%' || $1 || '%')
       ORDER BY u.last_login_at DESC
       LIMIT 250`,
      [q]
    );
    return res.rows.map((r) => ({
      id: r.id,
      email: r.email,
      name: r.name,
      image: r.image,
      provider: r.provider,
      role: r.role === "admin" ? "admin" : "user",
      isBlocked: Boolean(r.is_blocked),
      canGeneratePyq: Boolean(r.can_generate_pyq),
      hasOwnGeminiKey: Boolean(r.has_own_gemini_key),
      emailVerified: Boolean(r.email_verified),
      createdAt: String(r.created_at),
      lastLoginAt: String(r.last_login_at),
      completedChapters: Number(r.completed_chapters) || 0,
      quizAnswered: Number(r.quiz_answered) || 0,
      quizCorrect: Number(r.quiz_correct) || 0,
    }));
  });
}

export async function getUserActivityForAdmin(userId: string) {
  await ensureLearnProgressSchema();
  const pool = getPool();

  return withDbRetry(async () => {
    const [user, compRes, quizRes] = await Promise.all([
      getAuthUserById(userId),
      pool.query<{ chapter_id: string; completed_at: string }>(
        `SELECT chapter_id, completed_at
           FROM public.user_learn_progress
          WHERE user_id = $1
          ORDER BY completed_at DESC`,
        [userId]
      ),
      pool.query<{
        chapter_id: string;
        correct_count: number;
        answered_count: number;
        total_count: number;
        updated_at: string | number;
      }>(
        `SELECT chapter_id, correct_count, answered_count, total_count, updated_at
           FROM public.user_quiz_attempts
          WHERE user_id = $1
          ORDER BY updated_at DESC`,
        [userId]
      ),
    ]);

    if (!user) return null;
    return {
      user,
      completed: compRes.rows.map((r) => ({
        chapterId: r.chapter_id,
        completedAt: String(r.completed_at),
      })),
      quizzes: quizRes.rows.map((r) => ({
        chapterId: r.chapter_id,
        correct: Number(r.correct_count) || 0,
        answered: Number(r.answered_count) || 0,
        total: Number(r.total_count) || 0,
        updatedAt: Number(r.updated_at) || 0,
      })),
    };
  });
}

export async function updateUserByAdmin(
  userId: string,
  patch: {
    name?: string;
    email?: string;
    isBlocked?: boolean;
    canGeneratePyq?: boolean;
    role?: "user" | "admin";
    verifyEmail?: boolean;
  }
): Promise<{ ok: true } | { ok: false; error: "email_taken" | "not_found" }> {
  await ensureLearnProgressSchema();
  const pool = getPool();

  return withDbRetry(async () => {
    if (patch.email) {
      const cleanEmail = patch.email.trim().toLowerCase();
      const dup = await pool.query<{ id: string }>(
        `SELECT id FROM public.auth_users WHERE LOWER(email) = $1 AND id <> $2 LIMIT 1`,
        [cleanEmail, userId]
      );
      if (dup.rows[0]?.id) {
        return { ok: false as const, error: "email_taken" as const };
      }
    }

    const sets: string[] = [];
    const values: unknown[] = [userId];
    let idx = 2;

    if (patch.name !== undefined) {
      sets.push(`name = $${idx++}`);
      values.push(patch.name.trim());
    }
    if (patch.email !== undefined) {
      sets.push(`email = $${idx++}`);
      values.push(patch.email.trim().toLowerCase());
    }
    if (patch.isBlocked !== undefined) {
      sets.push(`is_blocked = $${idx++}`);
      values.push(patch.isBlocked);
    }
    if (patch.canGeneratePyq !== undefined) {
      sets.push(`can_generate_pyq = $${idx++}`);
      values.push(patch.canGeneratePyq);
    }
    if (patch.role !== undefined) {
      sets.push(`role = $${idx++}`);
      values.push(patch.role);
    }
    if (patch.verifyEmail === true) {
      sets.push(`email_verified = COALESCE(email_verified, NOW())`);
    }

    if (sets.length === 0) return { ok: true as const };

    const res = await pool.query(
      `UPDATE public.auth_users SET ${sets.join(", ")} WHERE id = $1`,
      values
    );
    if (res.rowCount === 0) {
      return { ok: false as const, error: "not_found" as const };
    }
    return { ok: true as const };
  });
}

export async function deleteUserByAdmin(userId: string): Promise<boolean> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  return withDbRetry(async () => {
    const res = await pool.query(`DELETE FROM public.auth_users WHERE id = $1`, [userId]);
    return (res.rowCount ?? 0) > 0;
  });
}

export type SsoProviderId = "google" | "github" | "twitter" | "facebook";
const SSO_PROVIDER_IDS: SsoProviderId[] = ["google", "github", "twitter", "facebook"];

export interface SsoProviderPublic {
  provider: SsoProviderId;
  enabled: boolean;
  clientId: string;
  hasSecret: boolean;
  secretMask: string;
  source: "db" | "env" | "none";
}

export interface SsoProviderResolved {
  provider: SsoProviderId;
  clientId: string;
  clientSecret: string;
}

function getEnvSsoCreds(provider: SsoProviderId): { clientId: string; clientSecret: string } {
  if (provider === "google") {
    return {
      clientId: (process.env.AUTH_GOOGLE_ID || "").trim(),
      clientSecret: (process.env.AUTH_GOOGLE_SECRET || "").trim(),
    };
  }
  if (provider === "github") {
    return {
      clientId: (process.env.AUTH_GITHUB_ID || "").trim(),
      clientSecret: (process.env.AUTH_GITHUB_SECRET || "").trim(),
    };
  }
  if (provider === "twitter") {
    return {
      clientId: (process.env.AUTH_TWITTER_ID || "").trim(),
      clientSecret: (process.env.AUTH_TWITTER_SECRET || "").trim(),
    };
  }
  return {
    clientId: (process.env.AUTH_FACEBOOK_ID || "").trim(),
    clientSecret: (process.env.AUTH_FACEBOOK_SECRET || "").trim(),
  };
}

function maskSecret(secret: string): string {
  if (!secret) return "";
  if (secret.length <= 8) return "••••••••";
  return `${secret.slice(0, 4)}••••${secret.slice(-4)}`;
}

let ssoTableReady: Promise<void> | null = null;
async function ensureSsoTable(): Promise<void> {
  if (!ssoTableReady) {
    ssoTableReady = withDbRetry(async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS public.auth_provider_settings (
          provider TEXT PRIMARY KEY,
          enabled BOOLEAN NOT NULL DEFAULT FALSE,
          client_id TEXT NOT NULL DEFAULT '',
          client_secret TEXT NOT NULL DEFAULT '',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    }).catch((err) => {
      ssoTableReady = null;
      throw err;
    });
  }
  await ssoTableReady;
}

export async function listSsoProvidersPublic(): Promise<SsoProviderPublic[]> {
  await ensureLearnProgressSchema();
  await ensureSsoTable();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      provider: string;
      enabled: boolean;
      client_id: string;
      client_secret: string;
    }>(`SELECT provider, enabled, client_id, client_secret FROM public.auth_provider_settings`)
  );

  const byId = new Map(res.rows.map((r) => [r.provider, r]));

  return SSO_PROVIDER_IDS.map((provider) => {
    const dbRow = byId.get(provider);
    const env = getEnvSsoCreds(provider);
    if (dbRow) {
      return {
        provider,
        enabled: Boolean(dbRow.enabled),
        clientId: dbRow.client_id || env.clientId,
        hasSecret: Boolean(dbRow.client_secret || env.clientSecret),
        secretMask: maskSecret(dbRow.client_secret || env.clientSecret),
        source: "db",
      };
    }
    const hasEnv = Boolean(env.clientId && env.clientSecret);
    return {
      provider,
      enabled: hasEnv,
      clientId: env.clientId,
      hasSecret: Boolean(env.clientSecret),
      secretMask: maskSecret(env.clientSecret),
      source: hasEnv ? "env" : "none",
    };
  });
}

const SSO_CACHE_TTL_MS = 60_000;
let activeSsoCache: { data: SsoProviderResolved[]; fetchedAt: number } | null = null;

export function invalidateSsoCache(): void {
  activeSsoCache = null;
}

export async function getActiveSsoProviders(): Promise<SsoProviderResolved[]> {
  if (activeSsoCache && Date.now() - activeSsoCache.fetchedAt < SSO_CACHE_TTL_MS) {
    return activeSsoCache.data;
  }
  try {
    await ensureLearnProgressSchema();
    await ensureSsoTable();
    const pool = getPool();
    const res = await withDbRetry(() =>
      pool.query<{
        provider: string;
        enabled: boolean;
        client_id: string;
        client_secret: string;
      }>(`SELECT provider, enabled, client_id, client_secret FROM public.auth_provider_settings`)
    );
    const byId = new Map(res.rows.map((r) => [r.provider, r]));
    const active: SsoProviderResolved[] = [];

    for (const provider of SSO_PROVIDER_IDS) {
      const dbRow = byId.get(provider);
      const env = getEnvSsoCreds(provider);
      if (dbRow) {
        if (!dbRow.enabled) continue;
        const clientId = (dbRow.client_id || env.clientId).trim();
        const clientSecret = (dbRow.client_secret || env.clientSecret).trim();
        if (clientId && clientSecret) {
          active.push({ provider, clientId, clientSecret });
        }
      } else if (env.clientId && env.clientSecret) {
        active.push({
          provider,
          clientId: env.clientId,
          clientSecret: env.clientSecret,
        });
      }
    }
    activeSsoCache = { data: active, fetchedAt: Date.now() };
    return active;
  } catch {
    // Graceful fallback to env vars if DB is temporarily unavailable
    return SSO_PROVIDER_IDS.flatMap((provider) => {
      const env = getEnvSsoCreds(provider);
      return env.clientId && env.clientSecret
        ? [{ provider, clientId: env.clientId, clientSecret: env.clientSecret }]
        : [];
    });
  }
}

export async function saveSsoProviderSetting(input: {
  provider: SsoProviderId;
  enabled: boolean;
  clientId: string;
  clientSecret?: string;
}): Promise<void> {
  await ensureLearnProgressSchema();
  await ensureSsoTable();
  const pool = getPool();
  await withDbRetry(async () => {
    const existing = await pool.query<{ client_secret: string }>(
      `SELECT client_secret FROM public.auth_provider_settings WHERE provider = $1 LIMIT 1`,
      [input.provider]
    );
    const nextSecret =
      typeof input.clientSecret === "string" && input.clientSecret.trim().length > 0
        ? input.clientSecret.trim()
        : existing.rows[0]?.client_secret || "";

    await pool.query(
      `INSERT INTO public.auth_provider_settings (provider, enabled, client_id, client_secret, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (provider) DO UPDATE SET
         enabled = EXCLUDED.enabled,
         client_id = EXCLUDED.client_id,
         client_secret = EXCLUDED.client_secret,
         updated_at = NOW()`,
      [input.provider, input.enabled, input.clientId.trim(), nextSecret]
    );
  });
  invalidateSsoCache();
}

export async function getAdminExamOverview() {
  await ensureLearnProgressSchema();
  const pool = getPool();

  return withDbRetry(async () => {
    const [uRes, pRes, qRes, modRes, chRes, recentUsersRes, sso] = await Promise.all([
      pool.query<{
        total: string;
        verified: string;
        blocked: string;
        admins: string;
      }>(`
        SELECT
          COUNT(*)::text AS total,
          COUNT(*) FILTER (WHERE email_verified IS NOT NULL)::text AS verified,
          COUNT(*) FILTER (WHERE is_blocked = TRUE)::text AS blocked,
          COUNT(*) FILTER (WHERE role = 'admin')::text AS admins
        FROM public.auth_users
      `),
      pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM public.user_learn_progress`),
      pool.query<{ answered: string; correct: string }>(`
        SELECT
          COALESCE(SUM(answered_count), 0)::text AS answered,
          COALESCE(SUM(correct_count), 0)::text AS correct
        FROM public.user_quiz_attempts
      `),
      pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM public.learning_modules`).catch(() => ({ rows: [{ total: "0" }] })),
      pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM public.learning_chapters`).catch(() => ({ rows: [{ total: "0" }] })),
      pool.query<{
        id: string;
        name: string | null;
        email: string | null;
        provider: string;
        role: string;
        is_blocked: boolean;
        email_verified: string | null;
        last_login_at: string;
      }>(`
        SELECT id, name, email, provider, role, is_blocked, email_verified, last_login_at
        FROM public.auth_users
        ORDER BY last_login_at DESC
        LIMIT 8
      `),
      listSsoProvidersPublic(),
    ]);

    const u = uRes.rows[0] ?? { total: "0", verified: "0", blocked: "0", admins: "0" };
    const answered = Number(qRes.rows[0]?.answered || 0);
    const correct = Number(qRes.rows[0]?.correct || 0);

    return {
      stats: {
        totalUsers: Number(u.total) || 0,
        verifiedUsers: Number(u.verified) || 0,
        blockedUsers: Number(u.blocked) || 0,
        adminUsers: Number(u.admins) || 0,
        completedChapters: Number(pRes.rows[0]?.total || 0),
        quizAnswered: answered,
        quizCorrect: correct,
        quizAccuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
        modulesCount: Number(modRes.rows[0]?.total || 0),
        chaptersCount: Number(chRes.rows[0]?.total || 0),
      },
      recentUsers: recentUsersRes.rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        provider: r.provider,
        role: r.role === "admin" ? "admin" : "user",
        isBlocked: Boolean(r.is_blocked),
        emailVerified: Boolean(r.email_verified),
        lastLoginAt: String(r.last_login_at),
      })),
      health: {
        dbConnected: true,
        resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
        emailFrom: (process.env.EMAIL_FROM || "").trim().replace(/^['"]|['"]$/g, "") || null,
        ssoEnabledCount: sso.filter((s) => s.enabled && s.clientId && s.hasSecret).length,
        ssoTotal: sso.length,
        ssoProviders: sso.map((s) => ({
          provider: s.provider,
          active: s.enabled && Boolean(s.clientId && s.hasSecret),
        })),
      },
    };
  });
}

export async function resetUserPasswordWithToken(
  rawToken: string,
  newPassword: string
): Promise<boolean> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const tokenHash = hashToken(rawToken);

  return withDbRetry(async () => {
    const res = await pool.query<{ user_id: string }>(
      `UPDATE public.auth_tokens
          SET used_at = NOW()
        WHERE token_hash = $1
          AND type = 'reset'
          AND used_at IS NULL
          AND expires_at > NOW()
        RETURNING user_id`,
      [tokenHash]
    );
    const userId = res.rows[0]?.user_id;
    if (!userId) return false;

    const pwHash = hashPassword(newPassword);
    await pool.query(
      `UPDATE public.auth_users
          SET password_hash = $2,
              email_verified = COALESCE(email_verified, NOW())
        WHERE id = $1`,
      [userId, pwHash]
    );
    return true;
  });
}

export async function changeUserPassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: "not_found" | "wrong_password" | "no_password" }> {
  await ensureLearnProgressSchema();
  const pool = getPool();

  return withDbRetry(async () => {
    const res = await pool.query<{ password_hash: string | null }>(
      `SELECT password_hash FROM public.auth_users WHERE id = $1 LIMIT 1`,
      [userId]
    );
    const row = res.rows[0];
    if (!row) return { ok: false as const, error: "not_found" as const };
    if (!row.password_hash) return { ok: false as const, error: "no_password" as const };
    if (!verifyPasswordHash(currentPassword, row.password_hash)) {
      return { ok: false as const, error: "wrong_password" as const };
    }
    const newHash = hashPassword(newPassword);
    await pool.query(
      `UPDATE public.auth_users SET password_hash = $2 WHERE id = $1`,
      [userId, newHash]
    );
    return { ok: true as const };
  });
}

export async function getUserLearnProgress(
  userId: string
): Promise<UserLearnProgressPayload> {
  await ensureLearnProgressSchema();
  const pool = getPool();

  return withDbRetry(async () => {
    const [compRes, quizRes] = await Promise.all([
      pool.query<{ chapter_id: string }>(
        `SELECT chapter_id FROM public.user_learn_progress WHERE user_id = $1`,
        [userId]
      ),
      pool.query<{
        chapter_id: string;
        answers_json: Record<string, number>;
        correct_count: number;
        answered_count: number;
        total_count: number;
        updated_at: string | number;
      }>(
        `SELECT chapter_id, answers_json, correct_count, answered_count, total_count, updated_at
           FROM public.user_quiz_attempts
          WHERE user_id = $1`,
        [userId]
      ),
    ]);

    const completed = compRes.rows.map((r) => r.chapter_id);
    const quizStats: Record<string, StoredQuizAttempt> = {};
    for (const row of quizRes.rows) {
      const answers: Record<number, number> = {};
      if (row.answers_json && typeof row.answers_json === "object") {
        for (const [k, v] of Object.entries(row.answers_json)) {
          const ki = Number(k);
          const vi = Number(v);
          if (Number.isInteger(ki) && Number.isInteger(vi)) {
            answers[ki] = vi;
          }
        }
      }
      quizStats[row.chapter_id] = {
        answers,
        correct: Number(row.correct_count) || 0,
        answered: Number(row.answered_count) || 0,
        total: Number(row.total_count) || 0,
        updatedAt: Number(row.updated_at) || 0,
      };
    }

    return { completed, quizStats };
  });
}

export async function setUserChapterCompletion(
  userId: string,
  chapterId: string,
  completed: boolean
): Promise<void> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  await withDbRetry(async () => {
    if (completed) {
      await pool.query(
        `INSERT INTO public.user_learn_progress (user_id, chapter_id)
         VALUES ($1, $2)
         ON CONFLICT (user_id, chapter_id) DO NOTHING`,
        [userId, chapterId]
      );
    } else {
      await pool.query(
        `DELETE FROM public.user_learn_progress WHERE user_id = $1 AND chapter_id = $2`,
        [userId, chapterId]
      );
    }
  });
}

export async function upsertUserQuizAttempt(
  userId: string,
  chapterId: string,
  attempt: StoredQuizAttempt
): Promise<void> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  await withDbRetry(async () => {
    await pool.query(
      `INSERT INTO public.user_quiz_attempts
         (user_id, chapter_id, answers_json, correct_count, answered_count, total_count, updated_at)
       VALUES ($1, $2, $3::jsonb, $4, $5, $6, $7)
       ON CONFLICT (user_id, chapter_id) DO UPDATE SET
         answers_json = EXCLUDED.answers_json,
         correct_count = EXCLUDED.correct_count,
         answered_count = EXCLUDED.answered_count,
         total_count = EXCLUDED.total_count,
         updated_at = EXCLUDED.updated_at
       WHERE EXCLUDED.updated_at >= public.user_quiz_attempts.updated_at`,
      [
        userId,
        chapterId,
        JSON.stringify(attempt.answers),
        attempt.correct,
        attempt.answered,
        attempt.total,
        attempt.updatedAt,
      ]
    );
  });
}

export async function deleteUserQuizAttempt(
  userId: string,
  chapterId: string
): Promise<void> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  await withDbRetry(async () => {
    await pool.query(
      `DELETE FROM public.user_quiz_attempts WHERE user_id = $1 AND chapter_id = $2`,
      [userId, chapterId]
    );
  });
}

export async function mergeUserLearnProgress(
  userId: string,
  input: UserLearnProgressPayload
): Promise<UserLearnProgressPayload> {
  await ensureLearnProgressSchema();
  for (const chapterId of input.completed.slice(0, 200)) {
    if (chapterId && chapterId.length <= 120) {
      await setUserChapterCompletion(userId, chapterId, true);
    }
  }
  const entries = Object.entries(input.quizStats).slice(0, 200);
  for (const [chapterId, attempt] of entries) {
    if (chapterId && chapterId.length <= 120) {
      await upsertUserQuizAttempt(userId, chapterId, attempt);
    }
  }
  return getUserLearnProgress(userId);
}

// =========================================================================
// DB-Backed Auth, Email & Site Settings (optional .env fallback)
// =========================================================================

export type AuthSettingKey =
  | "auth_secret"
  | "site_url"
  | "resend_api_key"
  | "email_from"
  | "admin_emails"
  | "session_days"
  | "gemini_api_key"
  | "gemini_model";

const AUTH_SETTING_KEYS: AuthSettingKey[] = [
  "auth_secret",
  "site_url",
  "resend_api_key",
  "email_from",
  "admin_emails",
  "session_days",
  "gemini_api_key",
  "gemini_model",
];

const AUTH_SECRET_KEYS = new Set<AuthSettingKey>([
  "auth_secret",
  "resend_api_key",
  "gemini_api_key",
]);

function getEnvAuthSetting(key: AuthSettingKey): string {
  switch (key) {
    case "auth_secret":
      return (process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "").trim();
    case "site_url":
      return (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
    case "resend_api_key":
      return (process.env.RESEND_API_KEY || "").trim();
    case "email_from":
      return (process.env.EMAIL_FROM || "").trim().replace(/^['"]|['"]$/g, "");
    case "admin_emails":
      return (process.env.ADMIN_EMAILS || "").trim();
    case "session_days":
      return (process.env.AUTH_SESSION_DAYS || "7").trim();
    case "gemini_api_key":
      return (process.env.GEMINI_API_KEY || "").trim();
    case "gemini_model":
      return (process.env.GEMINI_MODEL || "gemini-2.5-flash").trim();
  }
}

let authSettingsTableReady: Promise<void> | null = null;
async function ensureAuthSettingsTable(): Promise<void> {
  if (!authSettingsTableReady) {
    authSettingsTableReady = withDbRetry(async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS public.app_auth_settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL DEFAULT '',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    }).catch((err) => {
      authSettingsTableReady = null;
      throw err;
    });
  }
  await authSettingsTableReady;
}

const AUTH_SETTINGS_CACHE_TTL_MS = 60_000;
let authSettingsCache: {
  data: Record<AuthSettingKey, string>;
  fetchedAt: number;
} | null = null;

export function invalidateAuthSettingsCache(): void {
  authSettingsCache = null;
}

export async function getAuthSettingsResolved(): Promise<Record<AuthSettingKey, string>> {
  if (authSettingsCache && Date.now() - authSettingsCache.fetchedAt < AUTH_SETTINGS_CACHE_TTL_MS) {
    return authSettingsCache.data;
  }

  const out: Record<AuthSettingKey, string> = {
    auth_secret: getEnvAuthSetting("auth_secret"),
    site_url: getEnvAuthSetting("site_url"),
    resend_api_key: getEnvAuthSetting("resend_api_key"),
    email_from: getEnvAuthSetting("email_from"),
    admin_emails: getEnvAuthSetting("admin_emails"),
    session_days: getEnvAuthSetting("session_days"),
    gemini_api_key: getEnvAuthSetting("gemini_api_key"),
    gemini_model: getEnvAuthSetting("gemini_model"),
  };

  try {
    await ensureLearnProgressSchema();
    await ensureAuthSettingsTable();
    const pool = getPool();
    const res = await withDbRetry(() =>
      pool.query<{ key: string; value: string }>(
        `SELECT key, value FROM public.app_auth_settings`
      )
    );
    for (const row of res.rows) {
      const k = row.key as AuthSettingKey;
      if (AUTH_SETTING_KEYS.includes(k) && row.value.trim()) {
        out[k] = row.value.trim();
      }
    }
    authSettingsCache = { data: out, fetchedAt: Date.now() };
  } catch {
    // Graceful fallback to env vars if DB is temporarily unavailable
  }

  return out;
}

export async function getOrCreateAuthSecret(): Promise<string> {
  const settings = await getAuthSettingsResolved();
  if (settings.auth_secret) {
    return settings.auth_secret;
  }

  // Generate a strong random secret and persist it to PostgreSQL so Auth.js
  // works cleanly in production even with zero auth environment variables set.
  const generated = crypto.randomBytes(32).toString("base64url");
  try {
    await ensureLearnProgressSchema();
    await ensureAuthSettingsTable();
    const pool = getPool();
    const res = await withDbRetry(() =>
      pool.query<{ value: string }>(
        `INSERT INTO public.app_auth_settings (key, value, updated_at)
         VALUES ('auth_secret', $1, NOW())
         ON CONFLICT (key) DO UPDATE SET
           value = CASE WHEN public.app_auth_settings.value = '' THEN EXCLUDED.value ELSE public.app_auth_settings.value END,
           updated_at = NOW()
         RETURNING value`,
        [generated]
      )
    );
    const finalSecret = res.rows[0]?.value?.trim() || generated;
    invalidateAuthSettingsCache();
    return finalSecret;
  } catch {
    return generated;
  }
}

export interface AuthSettingPublic {
  key: AuthSettingKey;
  configured: boolean;
  displayValue: string;
  source: "db" | "env" | "none";
  isSecret: boolean;
}

export async function listAuthSettingsPublic(): Promise<AuthSettingPublic[]> {
  await ensureLearnProgressSchema();
  await ensureAuthSettingsTable();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{ key: string; value: string }>(
      `SELECT key, value FROM public.app_auth_settings`
    )
  );
  const dbMap = new Map(res.rows.map((r) => [r.key, r.value.trim()]));

  return AUTH_SETTING_KEYS.map((key) => {
    const isSecret = AUTH_SECRET_KEYS.has(key);
    const dbVal = dbMap.get(key) || "";
    if (dbVal) {
      return {
        key,
        configured: true,
        displayValue: isSecret ? maskSecret(dbVal) : dbVal,
        source: "db" as const,
        isSecret,
      };
    }
    const envVal = getEnvAuthSetting(key);
    if (envVal) {
      return {
        key,
        configured: true,
        displayValue: isSecret ? maskSecret(envVal) : envVal,
        source: "env" as const,
        isSecret,
      };
    }
    return {
      key,
      configured: false,
      displayValue: "",
      source: "none" as const,
      isSecret,
    };
  });
}

export async function saveAuthSetting(
  key: AuthSettingKey,
  value: string
): Promise<void> {
  await ensureLearnProgressSchema();
  await ensureAuthSettingsTable();
  const pool = getPool();
  const trimmed = value.trim();
  await withDbRetry(async () => {
    if (!trimmed) {
      await pool.query(`DELETE FROM public.app_auth_settings WHERE key = $1`, [key]);
    } else {
      await pool.query(
        `INSERT INTO public.app_auth_settings (key, value, updated_at)
         VALUES ($1, $2, NOW())
         ON CONFLICT (key) DO UPDATE SET
           value = EXCLUDED.value,
           updated_at = NOW()`,
        [key, trimmed]
      );
    }
  });
  invalidateAuthSettingsCache();
}

export async function regenerateAuthSecret(): Promise<string> {
  const next = crypto.randomBytes(32).toString("base64url");
  await saveAuthSetting("auth_secret", next);
  return next;
}

export async function revealAuthSetting(key: AuthSettingKey): Promise<string> {
  const resolved = await getAuthSettingsResolved();
  return resolved[key] || "";
}

export async function revealSsoProviderSecret(provider: SsoProviderId): Promise<string> {
  await ensureLearnProgressSchema();
  await ensureSsoTable();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{ client_secret: string }>(
      `SELECT client_secret FROM public.auth_provider_settings WHERE provider = $1 LIMIT 1`,
      [provider]
    )
  );
  const dbSecret = res.rows[0]?.client_secret?.trim();
  if (dbSecret) return dbSecret;
  return getEnvSsoCreds(provider).clientSecret;
}

// =========================================================================
// User Subject Preferences (Enroll & Favorite)
// =========================================================================

export interface SubjectPreferenceItem {
  moduleId: string;
  enrolled: boolean;
  favorite: boolean;
}

let prefsTableReady: Promise<void> | null = null;
async function ensureSubjectPrefsTable(): Promise<void> {
  if (!prefsTableReady) {
    prefsTableReady = withDbRetry(async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS public.user_subject_preferences (
          user_id TEXT NOT NULL,
          module_id TEXT NOT NULL,
          enrolled BOOLEAN NOT NULL DEFAULT FALSE,
          favorite BOOLEAN NOT NULL DEFAULT FALSE,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (user_id, module_id)
        );
      `);
    }).catch((err) => {
      prefsTableReady = null;
      throw err;
    });
  }
  await prefsTableReady;
}

export async function getUserSubjectPreferences(
  userId: string
): Promise<SubjectPreferenceItem[]> {
  await ensureLearnProgressSchema();
  await ensureSubjectPrefsTable();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{ module_id: string; enrolled: boolean; favorite: boolean }>(
      `SELECT module_id, enrolled, favorite
       FROM public.user_subject_preferences
       WHERE user_id = $1`,
      [userId]
    )
  );
  return res.rows.map((r) => ({
    moduleId: r.module_id,
    enrolled: Boolean(r.enrolled),
    favorite: Boolean(r.favorite),
  }));
}

export async function upsertUserSubjectPreference(
  userId: string,
  input: SubjectPreferenceItem
): Promise<void> {
  await ensureLearnProgressSchema();
  await ensureSubjectPrefsTable();
  const pool = getPool();
  await withDbRetry(async () => {
    if (!input.enrolled && !input.favorite) {
      await pool.query(
        `DELETE FROM public.user_subject_preferences WHERE user_id = $1 AND module_id = $2`,
        [userId, input.moduleId]
      );
      return;
    }
    await pool.query(
      `INSERT INTO public.user_subject_preferences (user_id, module_id, enrolled, favorite, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (user_id, module_id) DO UPDATE SET
         enrolled = EXCLUDED.enrolled,
         favorite = EXCLUDED.favorite,
         updated_at = NOW()`,
      [userId, input.moduleId, input.enrolled, input.favorite]
    );
  });
}

// =========================================================================
// CBT Test Series Attempts & Leaderboard
// =========================================================================

export interface TestSectionSummary {
  section: string;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  score: number;
  negativeMarks: number;
  accuracy: number;
  timeSpentSec: number;
}

export interface TestAttemptRecord {
  id: string;
  userId: string | null;
  userName: string;
  testId: string;
  testTitle: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  score: number;
  negativeMarks: number;
  maxMarks: number;
  accuracy: number;
  timeSpentSec: number;
  durationSec: number;
  sectionSummary: TestSectionSummary[];
  submittedAt: string;
}

export interface TestLeaderboardEntry {
  rank: number;
  userName: string;
  score: number;
  maxMarks: number;
  accuracy: number;
  timeSpentSec: number;
  isCurrentUser: boolean;
}

let testAttemptsTableReady: Promise<void> | null = null;
async function ensureTestAttemptsTable(): Promise<void> {
  if (!testAttemptsTableReady) {
    testAttemptsTableReady = withDbRetry(async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS public.test_series_attempts (
          id TEXT PRIMARY KEY,
          user_id TEXT,
          user_name TEXT NOT NULL DEFAULT 'Learner',
          test_id TEXT NOT NULL,
          test_title TEXT NOT NULL,
          total_questions INT NOT NULL DEFAULT 0,
          attempted INT NOT NULL DEFAULT 0,
          correct INT NOT NULL DEFAULT 0,
          wrong INT NOT NULL DEFAULT 0,
          score DOUBLE PRECISION NOT NULL DEFAULT 0,
          negative_marks DOUBLE PRECISION NOT NULL DEFAULT 0,
          max_marks DOUBLE PRECISION NOT NULL DEFAULT 0,
          accuracy DOUBLE PRECISION NOT NULL DEFAULT 0,
          time_spent_sec INT NOT NULL DEFAULT 0,
          duration_sec INT NOT NULL DEFAULT 0,
          section_summary_json JSONB NOT NULL DEFAULT '[]'::jsonb,
          answers_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS idx_test_attempts_test_score
          ON public.test_series_attempts (test_id, score DESC, time_spent_sec ASC);
        CREATE INDEX IF NOT EXISTS idx_test_attempts_user
          ON public.test_series_attempts (user_id, submitted_at DESC);
      `);
    }).catch((err) => {
      testAttemptsTableReady = null;
      throw err;
    });
  }
  await testAttemptsTableReady;
}

export async function saveTestAttempt(input: {
  userId: string | null;
  userName: string;
  testId: string;
  testTitle: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  score: number;
  negativeMarks: number;
  maxMarks: number;
  accuracy: number;
  timeSpentSec: number;
  durationSec: number;
  sectionSummary: TestSectionSummary[];
  answers: Record<string, number>;
}): Promise<string> {
  await ensureLearnProgressSchema();
  await ensureTestAttemptsTable();
  const id = `att_${crypto.randomBytes(10).toString("hex")}`;
  const pool = getPool();
  await withDbRetry(() =>
    pool.query(
      `INSERT INTO public.test_series_attempts (
        id, user_id, user_name, test_id, test_title,
        total_questions, attempted, correct, wrong,
        score, negative_marks, max_marks, accuracy,
        time_spent_sec, duration_sec, section_summary_json, answers_json
      ) VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9,
        $10, $11, $12, $13,
        $14, $15, $16::jsonb, $17::jsonb
      )`,
      [
        id,
        input.userId,
        input.userName.trim() || "Learner",
        input.testId,
        input.testTitle,
        input.totalQuestions,
        input.attempted,
        input.correct,
        input.wrong,
        input.score,
        input.negativeMarks,
        input.maxMarks,
        input.accuracy,
        input.timeSpentSec,
        input.durationSec,
        JSON.stringify(input.sectionSummary),
        JSON.stringify(input.answers),
      ]
    )
  );
  return id;
}

export interface TestComparisonMetric {
  score: number;
  accuracy: number;
  correct: number;
  wrong: number;
  timeSpentSec: number;
}

export interface TestComparisonStats {
  average: TestComparisonMetric;
  topper: TestComparisonMetric;
}

export async function getTestLeaderboardAndRank(
  testId: string,
  score: number,
  timeSpentSec: number,
  currentAttemptId: string
): Promise<{
  rank: number;
  totalParticipants: number;
  percentile: number;
  leaderboard: TestLeaderboardEntry[];
  comparison: TestComparisonStats;
}> {
  await ensureLearnProgressSchema();
  await ensureTestAttemptsTable();
  const pool = getPool();

  return withDbRetry(async () => {
    // 1 combined aggregate query for rank + average + topper stats (zero extra round-trips)
    const [aggRes, topRes] = await Promise.all([
      pool.query<{
        total: number;
        better: number;
        avg_score: number | null;
        avg_accuracy: number | null;
        avg_correct: number | null;
        avg_wrong: number | null;
        avg_time: number | null;
      }>(
        `SELECT
           COUNT(*)::int AS total,
           COUNT(*) FILTER (
             WHERE score > $2 OR (score = $2 AND time_spent_sec < $3)
           )::int AS better,
           AVG(score)::float AS avg_score,
           AVG(accuracy)::float AS avg_accuracy,
           AVG(correct)::float AS avg_correct,
           AVG(wrong)::float AS avg_wrong,
           AVG(time_spent_sec)::float AS avg_time
         FROM public.test_series_attempts
         WHERE test_id = $1`,
        [testId, score, timeSpentSec]
      ),
      pool.query<{
        id: string;
        user_name: string;
        score: number;
        max_marks: number;
        accuracy: number;
        correct: number;
        wrong: number;
        time_spent_sec: number;
      }>(
        `SELECT id, user_name, score, max_marks, accuracy, correct, wrong, time_spent_sec
         FROM public.test_series_attempts
         WHERE test_id = $1
         ORDER BY score DESC, time_spent_sec ASC
         LIMIT 10`,
        [testId]
      ),
    ]);

    const agg = aggRes.rows[0];
    const total = Math.max(1, agg?.total ?? 1);
    const rank = (agg?.better ?? 0) + 1;
    const percentile =
      total === 1
        ? 100
        : Math.max(0, Math.min(100, Number((((total - rank) / (total - 1)) * 100).toFixed(2))));

    const leaderboard: TestLeaderboardEntry[] = topRes.rows.map((r, i) => ({
      rank: i + 1,
      userName: r.user_name || "Learner",
      score: Number(r.score),
      maxMarks: Number(r.max_marks),
      accuracy: Number(r.accuracy),
      timeSpentSec: Number(r.time_spent_sec),
      isCurrentUser: r.id === currentAttemptId,
    }));

    const topperRow = topRes.rows[0];
    const comparison: TestComparisonStats = {
      average: {
        score: Number((agg?.avg_score ?? score).toFixed(2)),
        accuracy: Number((agg?.avg_accuracy ?? 0).toFixed(2)),
        correct: Number((agg?.avg_correct ?? 0).toFixed(1)),
        wrong: Number((agg?.avg_wrong ?? 0).toFixed(1)),
        timeSpentSec: Math.round(agg?.avg_time ?? timeSpentSec),
      },
      topper: topperRow
        ? {
            score: Number(topperRow.score),
            accuracy: Number(topperRow.accuracy),
            correct: Number(topperRow.correct),
            wrong: Number(topperRow.wrong),
            timeSpentSec: Number(topperRow.time_spent_sec),
          }
        : {
            score,
            accuracy: 0,
            correct: 0,
            wrong: 0,
            timeSpentSec,
          },
    };

    return { rank, totalParticipants: total, percentile, leaderboard, comparison };
  });
}

export async function listUserTestAttempts(
  userId: string
): Promise<TestAttemptRecord[]> {
  await ensureLearnProgressSchema();
  await ensureTestAttemptsTable();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      id: string;
      user_id: string | null;
      user_name: string;
      test_id: string;
      test_title: string;
      total_questions: number;
      attempted: number;
      correct: number;
      wrong: number;
      score: number;
      negative_marks: number;
      max_marks: number;
      accuracy: number;
      time_spent_sec: number;
      duration_sec: number;
      section_summary_json: TestSectionSummary[];
      submitted_at: Date | string;
    }>(
      `SELECT id, user_id, user_name, test_id, test_title,
              total_questions, attempted, correct, wrong,
              score, negative_marks, max_marks, accuracy,
              time_spent_sec, duration_sec, section_summary_json, submitted_at
       FROM public.test_series_attempts
       WHERE user_id = $1
       ORDER BY submitted_at DESC
       LIMIT 50`,
      [userId]
    )
  );
  return res.rows.map((r) => ({
    id: r.id,
    userId: r.user_id,
    userName: r.user_name,
    testId: r.test_id,
    testTitle: r.test_title,
    totalQuestions: Number(r.total_questions),
    attempted: Number(r.attempted),
    correct: Number(r.correct),
    wrong: Number(r.wrong),
    score: Number(r.score),
    negativeMarks: Number(r.negative_marks),
    maxMarks: Number(r.max_marks),
    accuracy: Number(r.accuracy),
    timeSpentSec: Number(r.time_spent_sec),
    durationSec: Number(r.duration_sec),
    sectionSummary: Array.isArray(r.section_summary_json) ? r.section_summary_json : [],
    submittedAt: String(r.submitted_at),
  }));
}

// =========================================================================
// Cross-Device Checkpoint Draft Sync (low-load PK upserts)
// =========================================================================

export interface TestDraftRecord {
  testId: string;
  seed: string;
  answers: Record<string, number>;
  marked: Record<string, boolean>;
  visited: Record<string, boolean>;
  currentIdx: number;
  timeLeftSec: number;
  sectionTimes: Record<string, number>;
  questionTimes: Record<string, number>;
  paused: boolean;
  lang: "en" | "bn";
  updatedAt: number;
}

let testDraftsTableReady: Promise<void> | null = null;
async function ensureTestDraftsTable(): Promise<void> {
  if (!testDraftsTableReady) {
    testDraftsTableReady = withDbRetry(async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS public.test_series_drafts (
          user_id TEXT NOT NULL,
          test_id TEXT NOT NULL,
          seed TEXT NOT NULL DEFAULT '',
          answers_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          marked_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          visited_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          current_idx INT NOT NULL DEFAULT 0,
          time_left_sec INT NOT NULL DEFAULT 0,
          section_times_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          question_times_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          paused BOOLEAN NOT NULL DEFAULT FALSE,
          lang TEXT NOT NULL DEFAULT 'en',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (user_id, test_id)
        );
      `);
    }).catch((err) => {
      testDraftsTableReady = null;
      throw err;
    });
  }
  await testDraftsTableReady;
}

export async function getTestDraft(
  userId: string,
  testId: string
): Promise<TestDraftRecord | null> {
  await ensureLearnProgressSchema();
  await ensureTestDraftsTable();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      test_id: string;
      seed: string;
      answers_json: Record<string, number>;
      marked_json: Record<string, boolean>;
      visited_json: Record<string, boolean>;
      current_idx: number;
      time_left_sec: number;
      section_times_json: Record<string, number>;
      question_times_json: Record<string, number>;
      paused: boolean;
      lang: string;
      updated_at: Date | string;
    }>(
      `SELECT test_id, seed, answers_json, marked_json, visited_json,
              current_idx, time_left_sec, section_times_json, question_times_json,
              paused, lang, updated_at
       FROM public.test_series_drafts
       WHERE user_id = $1 AND test_id = $2
       LIMIT 1`,
      [userId, testId]
    )
  );
  const r = res.rows[0];
  if (!r) return null;
  return {
    testId: r.test_id,
    seed: r.seed || "",
    answers: r.answers_json && typeof r.answers_json === "object" ? r.answers_json : {},
    marked: r.marked_json && typeof r.marked_json === "object" ? r.marked_json : {},
    visited: r.visited_json && typeof r.visited_json === "object" ? r.visited_json : {},
    currentIdx: Number(r.current_idx) || 0,
    timeLeftSec: Number(r.time_left_sec) || 0,
    sectionTimes:
      r.section_times_json && typeof r.section_times_json === "object"
        ? r.section_times_json
        : {},
    questionTimes:
      r.question_times_json && typeof r.question_times_json === "object"
        ? r.question_times_json
        : {},
    paused: Boolean(r.paused),
    lang: r.lang === "bn" ? "bn" : "en",
    updatedAt: new Date(r.updated_at).getTime() || Date.now(),
  };
}

export async function upsertTestDraft(
  userId: string,
  draft: Omit<TestDraftRecord, "updatedAt">
): Promise<void> {
  await ensureLearnProgressSchema();
  await ensureTestDraftsTable();
  const pool = getPool();
  await withDbRetry(() =>
    pool.query(
      `INSERT INTO public.test_series_drafts (
         user_id, test_id, seed, answers_json, marked_json, visited_json,
         current_idx, time_left_sec, section_times_json, question_times_json,
         paused, lang, updated_at
       ) VALUES (
         $1, $2, $3, $4::jsonb, $5::jsonb, $6::jsonb,
         $7, $8, $9::jsonb, $10::jsonb,
         $11, $12, NOW()
       )
       ON CONFLICT (user_id, test_id) DO UPDATE SET
         seed = EXCLUDED.seed,
         answers_json = EXCLUDED.answers_json,
         marked_json = EXCLUDED.marked_json,
         visited_json = EXCLUDED.visited_json,
         current_idx = EXCLUDED.current_idx,
         time_left_sec = EXCLUDED.time_left_sec,
         section_times_json = EXCLUDED.section_times_json,
         question_times_json = EXCLUDED.question_times_json,
         paused = EXCLUDED.paused,
         lang = EXCLUDED.lang,
         updated_at = NOW()`,
      [
        userId,
        draft.testId,
        draft.seed,
        JSON.stringify(draft.answers),
        JSON.stringify(draft.marked),
        JSON.stringify(draft.visited),
        draft.currentIdx,
        draft.timeLeftSec,
        JSON.stringify(draft.sectionTimes),
        JSON.stringify(draft.questionTimes),
        draft.paused,
        draft.lang,
      ]
    )
  );
}

export async function deleteTestDraft(
  userId: string,
  testId: string
): Promise<void> {
  await ensureLearnProgressSchema();
  await ensureTestDraftsTable();
  const pool = getPool();
  await withDbRetry(() =>
    pool.query(
      `DELETE FROM public.test_series_drafts WHERE user_id = $1 AND test_id = $2`,
      [userId, testId]
    )
  );
}

export async function getTestAttemptCountsByTestId(): Promise<
  Record<string, { totalAttempts: number; uniqueUsers: number }>
> {
  try {
    await ensureLearnProgressSchema();
    await ensureTestAttemptsTable();
    const pool = getPool();
    const res = await withDbRetry(() =>
      pool.query<{
        test_id: string;
        total_attempts: number;
        unique_users: number;
      }>(
        `SELECT
           test_id,
           COUNT(*)::int AS total_attempts,
           COUNT(DISTINCT COALESCE(user_id, user_name))::int AS unique_users
         FROM public.test_series_attempts
         GROUP BY test_id`
      )
    );
    const out: Record<string, { totalAttempts: number; uniqueUsers: number }> = {};
    for (const r of res.rows) {
      out[r.test_id] = {
        totalAttempts: Number(r.total_attempts) || 0,
        uniqueUsers: Number(r.unique_users) || 0,
      };
    }
    return out;
  } catch {
    return {};
  }
}

export type HighlightColor = "yellow" | "pink" | "blue" | "green";

export interface UserLearnHighlight {
  id: string;
  chapterId: string;
  lang: "en" | "bn";
  quote: string;
  prefix: string;
  suffix: string;
  color: HighlightColor;
  note: string;
  createdAt: string;
  updatedAt: string;
}

const globalForHighlights = globalThis as unknown as {
  __learnHighlightsSchemaReady?: Promise<void> | null;
};

async function ensureHighlightsSchema(): Promise<void> {
  if (!globalForHighlights.__learnHighlightsSchemaReady) {
    globalForHighlights.__learnHighlightsSchemaReady = (async () => {
      await ensureLearnProgressSchema();
      const pool = getPool();
      await withDbRetry(() =>
        pool.query(`
          CREATE TABLE IF NOT EXISTS public.user_learn_highlights (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL REFERENCES public.auth_users(id) ON DELETE CASCADE,
            chapter_id TEXT NOT NULL,
            lang TEXT NOT NULL DEFAULT 'en',
            quote TEXT NOT NULL,
            prefix TEXT NOT NULL DEFAULT '',
            suffix TEXT NOT NULL DEFAULT '',
            color TEXT NOT NULL DEFAULT 'yellow',
            note TEXT NOT NULL DEFAULT '',
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          );

          CREATE INDEX IF NOT EXISTS idx_user_learn_highlights_lookup
            ON public.user_learn_highlights (user_id, chapter_id, lang);
        `)
      );
    })().catch((err) => {
      globalForHighlights.__learnHighlightsSchemaReady = null;
      throw err;
    });
  }
  await globalForHighlights.__learnHighlightsSchemaReady;
}

function mapHighlightRow(r: {
  id: string;
  chapter_id: string;
  lang: string;
  quote: string;
  prefix: string;
  suffix: string;
  color: string;
  note: string;
  created_at: Date | string;
  updated_at: Date | string;
}): UserLearnHighlight {
  return {
    id: r.id,
    chapterId: r.chapter_id,
    lang: r.lang === "bn" ? "bn" : "en",
    quote: r.quote,
    prefix: r.prefix || "",
    suffix: r.suffix || "",
    color:
      r.color === "pink" || r.color === "blue" || r.color === "green"
        ? r.color
        : "yellow",
    note: r.note || "",
    createdAt: new Date(r.created_at).toISOString(),
    updatedAt: new Date(r.updated_at).toISOString(),
  };
}

export async function listUserHighlights(
  userId: string,
  chapterId: string,
  lang: "en" | "bn"
): Promise<UserLearnHighlight[]> {
  await ensureHighlightsSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      id: string;
      chapter_id: string;
      lang: string;
      quote: string;
      prefix: string;
      suffix: string;
      color: string;
      note: string;
      created_at: Date | string;
      updated_at: Date | string;
    }>(
      `SELECT id, chapter_id, lang, quote, prefix, suffix, color, note, created_at, updated_at
         FROM public.user_learn_highlights
        WHERE user_id = $1 AND chapter_id = $2 AND lang = $3
        ORDER BY created_at ASC`,
      [userId, chapterId, lang]
    )
  );
  return res.rows.map(mapHighlightRow);
}

export async function listAllUserHighlights(
  userId: string
): Promise<UserLearnHighlight[]> {
  await ensureHighlightsSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      id: string;
      chapter_id: string;
      lang: string;
      quote: string;
      prefix: string;
      suffix: string;
      color: string;
      note: string;
      created_at: Date | string;
      updated_at: Date | string;
    }>(
      `SELECT id, chapter_id, lang, quote, prefix, suffix, color, note, created_at, updated_at
         FROM public.user_learn_highlights
        WHERE user_id = $1
        ORDER BY updated_at DESC`,
      [userId]
    )
  );
  return res.rows.map(mapHighlightRow);
}

export async function createUserHighlight(
  userId: string,
  input: {
    chapterId: string;
    lang: "en" | "bn";
    quote: string;
    prefix: string;
    suffix: string;
    color: HighlightColor;
    note?: string;
  }
): Promise<UserLearnHighlight> {
  await ensureHighlightsSchema();
  const pool = getPool();
  const id = `hl_${crypto.randomUUID()}`;
  const res = await withDbRetry(() =>
    pool.query<{
      id: string;
      chapter_id: string;
      lang: string;
      quote: string;
      prefix: string;
      suffix: string;
      color: string;
      note: string;
      created_at: Date | string;
      updated_at: Date | string;
    }>(
      `INSERT INTO public.user_learn_highlights
         (id, user_id, chapter_id, lang, quote, prefix, suffix, color, note)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, chapter_id, lang, quote, prefix, suffix, color, note, created_at, updated_at`,
      [
        id,
        userId,
        input.chapterId,
        input.lang,
        input.quote,
        input.prefix,
        input.suffix,
        input.color,
        input.note ?? "",
      ]
    )
  );
  return mapHighlightRow(res.rows[0]);
}

export async function updateUserHighlight(
  userId: string,
  id: string,
  patch: { color?: HighlightColor; note?: string }
): Promise<UserLearnHighlight | null> {
  await ensureHighlightsSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      id: string;
      chapter_id: string;
      lang: string;
      quote: string;
      prefix: string;
      suffix: string;
      color: string;
      note: string;
      created_at: Date | string;
      updated_at: Date | string;
    }>(
      `UPDATE public.user_learn_highlights
          SET color = COALESCE($3, color),
              note = COALESCE($4, note),
              updated_at = NOW()
        WHERE id = $1 AND user_id = $2
        RETURNING id, chapter_id, lang, quote, prefix, suffix, color, note, created_at, updated_at`,
      [id, userId, patch.color ?? null, patch.note ?? null]
    )
  );
  return res.rows[0] ? mapHighlightRow(res.rows[0]) : null;
}

export async function deleteUserHighlight(
  userId: string,
  id: string
): Promise<boolean> {
  await ensureHighlightsSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query(
      `DELETE FROM public.user_learn_highlights WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
  );
  return (res.rowCount ?? 0) > 0;
}

/* -------------------------------------------------------------------------- */
/* Gemini Model Usage & Daily RPD Limits (Pacific Time day bucket)            */
/* -------------------------------------------------------------------------- */

export interface GeminiModelUsageRow {
  model: string;
  requestsToday: number;
  inputTokensToday: number;
  outputTokensToday: number;
  thoughtTokensToday: number;
  errorsToday: number;
  rateLimitedToday: number;
  requestsTotal: number;
  inputTokensTotal: number;
  outputTokensTotal: number;
  thoughtTokensTotal: number;
  errorsTotal: number;
  rateLimitedTotal: number;
  lastUsedAt: string | null;
  dailyLimit: number | null;
  remainingToday: number | null;
}

export function getGeminiPacificDate(): string {
  // Google resets Gemini RPD quotas at midnight Pacific Time
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value ?? "2027";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  const d = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${y}-${m}-${d}`;
}

let geminiUsageSchemaReady: Promise<void> | null = null;
async function ensureGeminiUsageSchema(): Promise<void> {
  if (!geminiUsageSchemaReady) {
    geminiUsageSchemaReady = (async () => {
      const pool = getPool();
      await withDbRetry(() =>
        pool.query(`
          CREATE TABLE IF NOT EXISTS public.gemini_model_usage (
            usage_date DATE NOT NULL,
            model TEXT NOT NULL,
            requests INT NOT NULL DEFAULT 0,
            input_tokens BIGINT NOT NULL DEFAULT 0,
            output_tokens BIGINT NOT NULL DEFAULT 0,
            thought_tokens BIGINT NOT NULL DEFAULT 0,
            errors INT NOT NULL DEFAULT 0,
            rate_limited INT NOT NULL DEFAULT 0,
            last_used_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            PRIMARY KEY (usage_date, model)
          );

          CREATE TABLE IF NOT EXISTS public.gemini_model_limits (
            model TEXT PRIMARY KEY,
            daily_limit INT NOT NULL CHECK (daily_limit > 0),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          );
        `)
      );
    })().catch((err) => {
      geminiUsageSchemaReady = null;
      throw err;
    });
  }
  await geminiUsageSchemaReady;
}

export async function recordGeminiModelUsage(input: {
  model: string;
  inputTokens?: number;
  outputTokens?: number;
  thoughtTokens?: number;
  ok: boolean;
  rateLimited?: boolean;
}): Promise<void> {
  try {
    await ensureGeminiUsageSchema();
    const pool = getPool();
    const usageDate = getGeminiPacificDate();
    const model = input.model.trim().replace(/^models\//i, "");
    if (!model) return;
    const reqInc = input.ok ? 1 : 0;
    const errInc = input.ok || input.rateLimited ? 0 : 1;
    const rlInc = input.rateLimited ? 1 : 0;
    const inTok = Math.max(0, Math.floor(input.inputTokens ?? 0));
    const outTok = Math.max(0, Math.floor(input.outputTokens ?? 0));
    const thTok = Math.max(0, Math.floor(input.thoughtTokens ?? 0));

    await withDbRetry(() =>
      pool.query(
        `INSERT INTO public.gemini_model_usage
           (usage_date, model, requests, input_tokens, output_tokens, thought_tokens, errors, rate_limited, last_used_at)
         VALUES ($1::date, $2, $3, $4, $5, $6, $7, $8, NOW())
         ON CONFLICT (usage_date, model) DO UPDATE SET
           requests = public.gemini_model_usage.requests + EXCLUDED.requests,
           input_tokens = public.gemini_model_usage.input_tokens + EXCLUDED.input_tokens,
           output_tokens = public.gemini_model_usage.output_tokens + EXCLUDED.output_tokens,
           thought_tokens = public.gemini_model_usage.thought_tokens + EXCLUDED.thought_tokens,
           errors = public.gemini_model_usage.errors + EXCLUDED.errors,
           rate_limited = public.gemini_model_usage.rate_limited + EXCLUDED.rate_limited,
           last_used_at = NOW()`,
        [usageDate, model, reqInc, inTok, outTok, thTok, errInc, rlInc]
      )
    );
  } catch (err) {
    console.error("[gemini-usage] failed to record usage", err);
  }
}

export async function listGeminiModelUsage(
  configuredModels: string[] = []
): Promise<{ usageDate: string; models: GeminiModelUsageRow[] }> {
  await ensureGeminiUsageSchema();
  const pool = getPool();
  const usageDate = getGeminiPacificDate();

  const [usageRes, limitsRes] = await Promise.all([
    withDbRetry(() =>
      pool.query<{
        model: string;
        requests_today: string;
        input_tokens_today: string;
        output_tokens_today: string;
        thought_tokens_today: string;
        errors_today: string;
        rate_limited_today: string;
        requests_total: string;
        input_tokens_total: string;
        output_tokens_total: string;
        thought_tokens_total: string;
        errors_total: string;
        rate_limited_total: string;
        last_used_at: Date | string | null;
      }>(
        `SELECT
           model,
           COALESCE(SUM(CASE WHEN usage_date = $1::date THEN requests ELSE 0 END), 0) AS requests_today,
           COALESCE(SUM(CASE WHEN usage_date = $1::date THEN input_tokens ELSE 0 END), 0) AS input_tokens_today,
           COALESCE(SUM(CASE WHEN usage_date = $1::date THEN output_tokens ELSE 0 END), 0) AS output_tokens_today,
           COALESCE(SUM(CASE WHEN usage_date = $1::date THEN thought_tokens ELSE 0 END), 0) AS thought_tokens_today,
           COALESCE(SUM(CASE WHEN usage_date = $1::date THEN errors ELSE 0 END), 0) AS errors_today,
           COALESCE(SUM(CASE WHEN usage_date = $1::date THEN rate_limited ELSE 0 END), 0) AS rate_limited_today,
           COALESCE(SUM(requests), 0) AS requests_total,
           COALESCE(SUM(input_tokens), 0) AS input_tokens_total,
           COALESCE(SUM(output_tokens), 0) AS output_tokens_total,
           COALESCE(SUM(thought_tokens), 0) AS thought_tokens_total,
           COALESCE(SUM(errors), 0) AS errors_total,
           COALESCE(SUM(rate_limited), 0) AS rate_limited_total,
           MAX(last_used_at) AS last_used_at
         FROM public.gemini_model_usage
         GROUP BY model`,
        [usageDate]
      )
    ),
    withDbRetry(() =>
      pool.query<{ model: string; daily_limit: number }>(
        `SELECT model, daily_limit FROM public.gemini_model_limits`
      )
    ),
  ]);

  const map = new Map<string, GeminiModelUsageRow>();
  const ensureEntry = (model: string): GeminiModelUsageRow => {
    let row = map.get(model);
    if (!row) {
      row = {
        model,
        requestsToday: 0,
        inputTokensToday: 0,
        outputTokensToday: 0,
        thoughtTokensToday: 0,
        errorsToday: 0,
        rateLimitedToday: 0,
        requestsTotal: 0,
        inputTokensTotal: 0,
        outputTokensTotal: 0,
        thoughtTokensTotal: 0,
        errorsTotal: 0,
        rateLimitedTotal: 0,
        lastUsedAt: null,
        dailyLimit: null,
        remainingToday: null,
      };
      map.set(model, row);
    }
    return row;
  };

  for (const m of configuredModels) {
    const clean = m.trim().replace(/^models\//i, "");
    if (clean) ensureEntry(clean);
  }

  for (const r of usageRes.rows) {
    const entry = ensureEntry(r.model);
    entry.requestsToday = Number(r.requests_today) || 0;
    entry.inputTokensToday = Number(r.input_tokens_today) || 0;
    entry.outputTokensToday = Number(r.output_tokens_today) || 0;
    entry.thoughtTokensToday = Number(r.thought_tokens_today) || 0;
    entry.errorsToday = Number(r.errors_today) || 0;
    entry.rateLimitedToday = Number(r.rate_limited_today) || 0;
    entry.requestsTotal = Number(r.requests_total) || 0;
    entry.inputTokensTotal = Number(r.input_tokens_total) || 0;
    entry.outputTokensTotal = Number(r.output_tokens_total) || 0;
    entry.thoughtTokensTotal = Number(r.thought_tokens_total) || 0;
    entry.errorsTotal = Number(r.errors_total) || 0;
    entry.rateLimitedTotal = Number(r.rate_limited_total) || 0;
    entry.lastUsedAt = r.last_used_at ? new Date(r.last_used_at).toISOString() : null;
  }

  for (const l of limitsRes.rows) {
    const entry = ensureEntry(l.model);
    const lim = Number(l.daily_limit);
    entry.dailyLimit = Number.isFinite(lim) && lim > 0 ? lim : null;
  }

  const rows = Array.from(map.values()).map((row) => ({
    ...row,
    remainingToday:
      row.dailyLimit !== null
        ? Math.max(0, row.dailyLimit - row.requestsToday)
        : null,
  }));

  rows.sort((a, b) => {
    if (b.requestsToday !== a.requestsToday) return b.requestsToday - a.requestsToday;
    if (b.requestsTotal !== a.requestsTotal) return b.requestsTotal - a.requestsTotal;
    return a.model.localeCompare(b.model);
  });

  return { usageDate, models: rows };
}

export async function saveGeminiModelLimit(
  model: string,
  dailyLimit: number | null
): Promise<void> {
  await ensureGeminiUsageSchema();
  const pool = getPool();
  const clean = model.trim().replace(/^models\//i, "");
  if (!clean) return;

  if (dailyLimit === null) {
    await withDbRetry(() =>
      pool.query(`DELETE FROM public.gemini_model_limits WHERE model = $1`, [clean])
    );
    return;
  }

  const lim = Math.floor(dailyLimit);
  if (!Number.isFinite(lim) || lim <= 0) return;

  await withDbRetry(() =>
    pool.query(
      `INSERT INTO public.gemini_model_limits (model, daily_limit, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (model) DO UPDATE SET
         daily_limit = EXCLUDED.daily_limit,
         updated_at = NOW()`,
      [clean, lim]
    )
  );
}

export async function deleteGeminiModelUsage(model: string): Promise<void> {
  await ensureGeminiUsageSchema();
  const pool = getPool();
  const clean = model.trim().replace(/^models\//i, "");
  if (!clean) return;

  await withDbRetry(async () => {
    await pool.query(`DELETE FROM public.gemini_model_usage WHERE model = $1`, [clean]);
    await pool.query(`DELETE FROM public.gemini_model_limits WHERE model = $1`, [clean]);
  });
}

/* -------------------------------------------------------------------------- */
/* Per-User Encrypted Gemini API Key + Global Generated PYQ Tests             */
/* -------------------------------------------------------------------------- */

function maskApiKey(raw: string): string {
  const s = raw.trim();
  if (!s) return "";
  if (s.length <= 8) return "••••";
  return `${s.slice(0, 4)}••••${s.slice(-4)}`;
}

async function deriveUserKeyCipher(): Promise<Buffer> {
  const secret = await getOrCreateAuthSecret();
  return crypto.createHash("sha256").update(`pyq-key:${secret}`).digest();
}

async function encryptUserApiKey(plain: string): Promise<string> {
  const key = await deriveUserKeyCipher();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1:${iv.toString("base64url")}:${tag.toString("base64url")}:${enc.toString("base64url")}`;
}

async function decryptUserApiKey(stored: string): Promise<string> {
  if (!stored || !stored.startsWith("v1:")) return "";
  const parts = stored.split(":");
  if (parts.length !== 4) return "";
  try {
    const key = await deriveUserKeyCipher();
    const iv = Buffer.from(parts[1], "base64url");
    const tag = Buffer.from(parts[2], "base64url");
    const enc = Buffer.from(parts[3], "base64url");
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
  } catch {
    return "";
  }
}

export interface UserPyqAccess {
  isAdmin: boolean;
  canGeneratePyq: boolean;
  canUseSiteKey: boolean;
  hasOwnKey: boolean;
  ownKeyMask: string;
  ownKeyDecrypted: string;
}

export async function getUserPyqAccess(userId: string): Promise<UserPyqAccess | null> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query<{
      role: string;
      can_generate_pyq: boolean;
      gemini_api_key_enc: string;
    }>(
      `SELECT role, COALESCE(can_generate_pyq, FALSE) AS can_generate_pyq, COALESCE(gemini_api_key_enc, '') AS gemini_api_key_enc
         FROM public.auth_users
        WHERE id = $1
        LIMIT 1`,
      [userId]
    )
  );
  const row = res.rows[0];
  if (!row) return null;
  const isAdmin = row.role === "admin";
  const canGeneratePyq = Boolean(row.can_generate_pyq);
  const ownKeyDecrypted = row.gemini_api_key_enc
    ? await decryptUserApiKey(row.gemini_api_key_enc)
    : "";
  return {
    isAdmin,
    canGeneratePyq,
    canUseSiteKey: isAdmin || canGeneratePyq,
    hasOwnKey: Boolean(ownKeyDecrypted),
    ownKeyMask: ownKeyDecrypted ? maskApiKey(ownKeyDecrypted) : "",
    ownKeyDecrypted,
  };
}

export async function saveUserGeminiKey(
  userId: string,
  apiKey: string | null
): Promise<{ hasOwnKey: boolean; ownKeyMask: string }> {
  await ensureLearnProgressSchema();
  const pool = getPool();
  if (!apiKey || !apiKey.trim()) {
    await withDbRetry(() =>
      pool.query(
        `UPDATE public.auth_users SET gemini_api_key_enc = '' WHERE id = $1`,
        [userId]
      )
    );
    return { hasOwnKey: false, ownKeyMask: "" };
  }
  const clean = apiKey.trim();
  const enc = await encryptUserApiKey(clean);
  await withDbRetry(() =>
    pool.query(
      `UPDATE public.auth_users SET gemini_api_key_enc = $2 WHERE id = $1`,
      [userId, enc]
    )
  );
  return { hasOwnKey: true, ownKeyMask: maskApiKey(clean) };
}

export interface StoredPyqQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  bnQuestion?: string;
  bnOptions?: [string, string, string, string];
  bnExplanation?: string;
  examTag?: string;
  examName?: string;
  examYear?: string;
  examShift?: string;
  paperUrl?: string;
}

export interface GeneratedPyqTestRecord {
  id: string;
  moduleId: string;
  moduleSlug: string;
  testKind: "pyq" | "practice";
  scope: "subject" | "chapter" | "exam";
  chapterId: string | null;
  chapterTitle: string | null;
  title: string;
  examTag: string;
  questionCount: number;
  targetCount: number;
  durationMinutes: number;
  maxMarks: number;
  positiveMark: number;
  negativeMark: number;
  languages: string[];
  noveltyPct: number;
  createdByUserId: string | null;
  questions: StoredPyqQuestion[];
  createdAt: string;
}

let pyqTestsSchemaReady: Promise<void> | null = null;
async function ensureGeneratedPyqSchema(): Promise<void> {
  if (!pyqTestsSchemaReady) {
    pyqTestsSchemaReady = (async () => {
      const pool = getPool();
      await withDbRetry(() =>
        pool.query(`
          CREATE TABLE IF NOT EXISTS public.generated_pyq_tests (
            id TEXT PRIMARY KEY,
            module_id TEXT NOT NULL,
            module_slug TEXT NOT NULL,
            test_kind TEXT NOT NULL DEFAULT 'pyq',
            scope TEXT NOT NULL DEFAULT 'subject',
            chapter_id TEXT,
            chapter_title TEXT,
            title TEXT NOT NULL,
            exam_tag TEXT NOT NULL DEFAULT 'PYQ',
            question_count INT NOT NULL,
            target_count INT,
            duration_minutes INT NOT NULL,
            max_marks NUMERIC(8,2) NOT NULL,
            positive_mark NUMERIC(5,2) NOT NULL DEFAULT 1,
            negative_mark NUMERIC(5,2) NOT NULL DEFAULT 0.25,
            languages TEXT[] NOT NULL DEFAULT ARRAY['English'],
            novelty_pct INT NOT NULL DEFAULT 100,
            created_by_user_id TEXT,
            questions_json JSONB NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          );

          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS test_kind TEXT NOT NULL DEFAULT 'pyq';
          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS scope TEXT NOT NULL DEFAULT 'subject';
          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS chapter_id TEXT;
          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS chapter_title TEXT;
          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS target_count INT;
          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS positive_mark NUMERIC(5,2) NOT NULL DEFAULT 1;
          ALTER TABLE public.generated_pyq_tests
            ADD COLUMN IF NOT EXISTS negative_mark NUMERIC(5,2) NOT NULL DEFAULT 0.25;
          ALTER TABLE public.generated_pyq_tests
            ALTER COLUMN max_marks TYPE NUMERIC(8,2) USING max_marks::numeric(8,2);

          CREATE INDEX IF NOT EXISTS idx_generated_pyq_module
            ON public.generated_pyq_tests (module_id, created_at DESC);
        `)
      );
    })().catch((err) => {
      pyqTestsSchemaReady = null;
      throw err;
    });
  }
  await pyqTestsSchemaReady;
}

const PYQ_SELECT_COLS = `id, module_id, module_slug, test_kind, scope, chapter_id, chapter_title, title, exam_tag, question_count, target_count, duration_minutes, max_marks, positive_mark, negative_mark, languages, novelty_pct, created_by_user_id, questions_json, created_at`;

function mapPyqRow(r: {
  id: string;
  module_id: string;
  module_slug: string;
  test_kind?: string | null;
  scope?: string | null;
  chapter_id?: string | null;
  chapter_title?: string | null;
  title: string;
  exam_tag: string;
  question_count: number;
  target_count?: number | null;
  duration_minutes: number;
  max_marks: number | string;
  positive_mark?: number | string | null;
  negative_mark?: number | string | null;
  languages: string[] | null;
  novelty_pct: number;
  created_by_user_id: string | null;
  questions_json: StoredPyqQuestion[] | string;
  created_at: Date | string;
}): GeneratedPyqTestRecord {
  const qs = Array.isArray(r.questions_json)
    ? r.questions_json
    : typeof r.questions_json === "string"
    ? (JSON.parse(r.questions_json) as StoredPyqQuestion[])
    : [];
  const testKind = r.test_kind === "practice" ? "practice" : "pyq";
  const scope =
    r.scope === "chapter" || r.scope === "exam" ? r.scope : "subject";
  const qCount = Number(r.question_count) || qs.length;
  const posMarkRaw = Number(r.positive_mark);
  const negMarkRaw = Number(r.negative_mark);
  const positiveMark = Number.isFinite(posMarkRaw) && posMarkRaw > 0 ? posMarkRaw : 1;
  const negativeMark = Number.isFinite(negMarkRaw) && negMarkRaw >= 0 ? negMarkRaw : 0.25;
  const maxMarksRaw = Number(r.max_marks);
  const maxMarks = Number.isFinite(maxMarksRaw) && maxMarksRaw > 0
    ? Number(maxMarksRaw.toFixed(2))
    : Number((qCount * positiveMark).toFixed(2));
  const targetCount =
    r.target_count != null && Number(r.target_count) > 0
      ? Number(r.target_count)
      : qCount;
  return {
    id: r.id,
    moduleId: r.module_id,
    moduleSlug: r.module_slug,
    testKind,
    scope,
    chapterId: r.chapter_id ?? null,
    chapterTitle: r.chapter_title ?? null,
    title: r.title,
    examTag: r.exam_tag || (testKind === "pyq" ? "PYQ" : "Practice"),
    questionCount: qCount,
    targetCount,
    durationMinutes: Number(r.duration_minutes) || 20,
    maxMarks,
    positiveMark,
    negativeMark,
    languages: Array.isArray(r.languages) && r.languages.length > 0 ? r.languages : ["English"],
    noveltyPct: Number(r.novelty_pct) || 100,
    createdByUserId: r.created_by_user_id,
    questions: qs,
    createdAt: new Date(r.created_at).toISOString(),
  };
}

export async function saveGeneratedPyqTest(input: {
  moduleId: string;
  moduleSlug: string;
  testKind?: "pyq" | "practice";
  scope?: "subject" | "chapter" | "exam";
  chapterId?: string | null;
  chapterTitle?: string | null;
  title: string;
  examTag: string;
  targetCount?: number;
  durationMinutes?: number;
  positiveMark?: number;
  negativeMark?: number;
  languages: string[];
  noveltyPct: number;
  createdByUserId: string;
  questions: StoredPyqQuestion[];
}): Promise<GeneratedPyqTestRecord> {
  await ensureGeneratedPyqSchema();
  const pool = getPool();
  const testKind = input.testKind === "practice" ? "practice" : "pyq";
  const scope = input.scope === "chapter" || input.scope === "exam" ? input.scope : "subject";
  const id = `pyq-${testKind === "practice" ? "prac-" : ""}${input.moduleSlug.slice(0, 20)}-${crypto.randomUUID().slice(0, 8)}`;
  const count = input.questions.length;
  const targetCount =
    input.targetCount != null && input.targetCount > 0
      ? Math.max(count, Math.round(input.targetCount))
      : count;
  const positiveMark =
    input.positiveMark != null && Number.isFinite(input.positiveMark) && input.positiveMark > 0
      ? Number(input.positiveMark.toFixed(2))
      : 1;
  const negativeMark =
    input.negativeMark != null && Number.isFinite(input.negativeMark) && input.negativeMark >= 0
      ? Number(input.negativeMark.toFixed(2))
      : 0.25;
  const maxMarks = Number((count * positiveMark).toFixed(2));
  const durationMinutes =
    input.durationMinutes != null && Number.isFinite(input.durationMinutes) && input.durationMinutes >= 5
      ? Math.round(input.durationMinutes)
      : Math.max(10, Math.round(count * 0.8));

  const res = await withDbRetry(() =>
    pool.query(
      `INSERT INTO public.generated_pyq_tests
         (id, module_id, module_slug, test_kind, scope, chapter_id, chapter_title, title, exam_tag, question_count, target_count, duration_minutes, max_marks, positive_mark, negative_mark, languages, novelty_pct, created_by_user_id, questions_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19::jsonb)
       RETURNING ${PYQ_SELECT_COLS}`,
      [
        id,
        input.moduleId,
        input.moduleSlug,
        testKind,
        scope,
        input.chapterId ?? null,
        input.chapterTitle ?? null,
        input.title,
        input.examTag,
        count,
        targetCount,
        durationMinutes,
        maxMarks,
        positiveMark,
        negativeMark,
        input.languages,
        Math.round(input.noveltyPct),
        input.createdByUserId,
        JSON.stringify(input.questions),
      ]
    )
  );
  return mapPyqRow(res.rows[0] as Parameters<typeof mapPyqRow>[0]);
}

function normalizeExactQuestionKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, " ")
    .trim();
}

export async function appendQuestionsToPyqTest(input: {
  id: string;
  newQuestions: StoredPyqQuestion[];
  newTargetCount?: number;
  durationMinutes?: number;
}): Promise<GeneratedPyqTestRecord | null> {
  await ensureGeneratedPyqSchema();
  const pool = getPool();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const existingRes = await client.query(
      `SELECT ${PYQ_SELECT_COLS}
         FROM public.generated_pyq_tests
        WHERE id = $1
        FOR UPDATE`,
      [input.id]
    );
    if (!existingRes.rows[0]) {
      await client.query("ROLLBACK");
      return null;
    }
    const existing = mapPyqRow(existingRes.rows[0] as Parameters<typeof mapPyqRow>[0]);
    const exactSeen = new Set(existing.questions.map((q) => normalizeExactQuestionKey(q.question)));
    const merged: StoredPyqQuestion[] = [...existing.questions];
    for (const q of input.newQuestions) {
      const k = normalizeExactQuestionKey(q.question);
      if (!k || exactSeen.has(k)) continue;
      exactSeen.add(k);
      merged.push(q);
    }

    const newCount = merged.length;
    const newTarget = Math.max(
      existing.targetCount,
      input.newTargetCount != null ? Math.round(input.newTargetCount) : 0,
      newCount
    );
    const newMaxMarks = Number((newCount * existing.positiveMark).toFixed(2));
    const newDuration =
      input.durationMinutes != null && Number.isFinite(input.durationMinutes) && input.durationMinutes >= 5
        ? Math.round(input.durationMinutes)
        : existing.durationMinutes;

    const updatedRes = await client.query(
      `UPDATE public.generated_pyq_tests
          SET questions_json = $2::jsonb,
              question_count = $3,
              target_count = $4,
              max_marks = $5,
              duration_minutes = $6
        WHERE id = $1
        RETURNING ${PYQ_SELECT_COLS}`,
      [
        input.id,
        JSON.stringify(merged),
        newCount,
        newTarget,
        newMaxMarks,
        newDuration,
      ]
    );
    await client.query("COMMIT");
    return mapPyqRow(updatedRes.rows[0] as Parameters<typeof mapPyqRow>[0]);
  } catch (err) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function listGeneratedPyqTests(
  moduleId?: string
): Promise<GeneratedPyqTestRecord[]> {
  await ensureGeneratedPyqSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    moduleId
      ? pool.query(
          `SELECT ${PYQ_SELECT_COLS}
             FROM public.generated_pyq_tests
            WHERE module_id = $1
            ORDER BY created_at DESC`,
          [moduleId]
        )
      : pool.query(
          `SELECT ${PYQ_SELECT_COLS}
             FROM public.generated_pyq_tests
            ORDER BY created_at DESC`
        )
  );
  return res.rows.map((r) => mapPyqRow(r as Parameters<typeof mapPyqRow>[0]));
}

export async function getGeneratedPyqTestById(
  id: string
): Promise<GeneratedPyqTestRecord | null> {
  await ensureGeneratedPyqSchema();
  const pool = getPool();
  const res = await withDbRetry(() =>
    pool.query(
      `SELECT ${PYQ_SELECT_COLS}
         FROM public.generated_pyq_tests
        WHERE id = $1
        LIMIT 1`,
      [id]
    )
  );
  return res.rows[0] ? mapPyqRow(res.rows[0] as Parameters<typeof mapPyqRow>[0]) : null;
}

export async function countRecentPyqGenerations(
  userId: string,
  moduleId: string
): Promise<{ userLastHour: number; moduleLast10Min: number }> {
  await ensureGeneratedPyqSchema();
  const pool = getPool();
  const [uRes, mRes] = await Promise.all([
    withDbRetry(() =>
      pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt
           FROM public.generated_pyq_tests
          WHERE created_by_user_id = $1
            AND created_at > NOW() - INTERVAL '1 hour'`,
        [userId]
      )
    ),
    withDbRetry(() =>
      pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt
           FROM public.generated_pyq_tests
          WHERE module_id = $1
            AND created_at > NOW() - INTERVAL '10 minutes'`,
        [moduleId]
      )
    ),
  ]);
  return {
    userLastHour: Number(uRes.rows[0]?.cnt ?? 0) || 0,
    moduleLast10Min: Number(mRes.rows[0]?.cnt ?? 0) || 0,
  };
}
