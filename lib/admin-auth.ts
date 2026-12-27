import crypto from "node:crypto";
import { cookies } from "next/headers";
import { generateSecret, generateURI, verifySync } from "otplib";
import QRCode from "qrcode";
import { decryptSecret, encryptSecret } from "./crypto";
import { ensureDatabase, getPool } from "./pg";

export const ADMIN_SESSION_COOKIE = "md_admin_session";
export const ADMIN_PENDING_COOKIE = "md_admin_pending";

const SESSION_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const SESSION_CACHE_TTL_MS = 1000 * 30; // 30s in-memory cache to avoid redundant DB lookups
const PENDING_TTL_MS = 1000 * 60 * 5; // 5 minutes
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 1000 * 60 * 15; // 15 minutes
const OWNER_ID = "owner";

const sessionValidityCache = new Map<string, number>();

interface AdminSecurityRow {
  id: string;
  password_hash: string;
  totp_secret_enc: string | null;
  totp_pending_enc: string | null;
  totp_enabled: boolean;
  last_totp_step: string | number | null;
  recovery_codes_hash: string[] | null;
  failed_attempts: number;
  locked_until: string | Date | null;
}

export interface AdminAuthStatus {
  configured: boolean;
  totpEnabled: boolean;
  authenticated: boolean;
  pendingTotp: boolean;
  recoveryCodesRemaining: number;
  lockedUntil: string | null;
}

function getSigningSecret(): Buffer {
  const material =
    process.env.CREDENTIALS_ENCRYPTION_KEY?.trim() ||
    process.env.ADMIN_API_KEY?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    "marketdesk-local-session-signing-v1";
  return crypto.createHash("sha256").update(`session:${material}`).digest();
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function hashSessionToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function verifyPasswordHash(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hex] = parts;
  if (!salt || !hex) return false;
  const expected = Buffer.from(hex, "hex");
  const derived = crypto.scryptSync(password, salt, expected.length);
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function normalizeRecoveryCode(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function hashRecoveryCode(code: string): string {
  return crypto
    .createHash("sha256")
    .update(`md-rc:${normalizeRecoveryCode(code)}`)
    .digest("hex");
}

function generateRecoveryCodes(count = 8): { plain: string[]; hashes: string[] } {
  const plain: string[] = [];
  const hashes: string[] = [];
  for (let i = 0; i < count; i++) {
    const raw = crypto.randomBytes(5).toString("hex").toUpperCase(); // 10 chars
    const formatted = `${raw.slice(0, 5)}-${raw.slice(5, 10)}`;
    plain.push(formatted);
    hashes.push(hashRecoveryCode(formatted));
  }
  return { plain, hashes };
}

export function getCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

function parseCookieHeader(cookieHeader: string | null, name: string): string {
  if (!cookieHeader) return "";
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return "";
}

export function createPendingChallengeToken(): string {
  const exp = Date.now() + PENDING_TTL_MS;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyPendingChallengeToken(token: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp || !nonce || !sig) return false;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${expStr}.${nonce}`)
    .digest("hex");
  return timingSafeEqualStr(sig, expectedSig);
}

async function getOwnerRow(): Promise<AdminSecurityRow | null> {
  await ensureDatabase();
  const pool = getPool();
  const res = await pool.query<AdminSecurityRow>(
    `SELECT * FROM admin_security WHERE id = $1 LIMIT 1`,
    [OWNER_ID]
  );
  return res.rows[0] ?? null;
}

export async function isAdminConfigured(): Promise<boolean> {
  const row = await getOwnerRow();
  return Boolean(row?.password_hash);
}

export async function createAdminSession(): Promise<{
  token: string;
  maxAgeSeconds: number;
}> {
  await ensureDatabase();
  const pool = getPool();
  const token = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await pool.query(`DELETE FROM admin_sessions WHERE expires_at < NOW()`);
  await pool.query(
    `INSERT INTO admin_sessions (token_hash, expires_at) VALUES ($1, $2)`,
    [tokenHash, expiresAt.toISOString()]
  );
  sessionValidityCache.set(tokenHash, Date.now());

  return { token, maxAgeSeconds: Math.floor(SESSION_TTL_MS / 1000) };
}

export async function revokeAdminSession(token: string): Promise<void> {
  if (!token) return;
  const tokenHash = hashSessionToken(token);
  sessionValidityCache.delete(tokenHash);
  await ensureDatabase();
  const pool = getPool();
  await pool.query(`DELETE FROM admin_sessions WHERE token_hash = $1`, [
    tokenHash,
  ]);
}

export async function revokeAllAdminSessions(): Promise<void> {
  sessionValidityCache.clear();
  await ensureDatabase();
  const pool = getPool();
  await pool.query(`DELETE FROM admin_sessions`);
}

export async function isSessionTokenValid(token: string): Promise<boolean> {
  if (!token || token.length < 20) return false;
  const tokenHash = hashSessionToken(token);
  const cachedAt = sessionValidityCache.get(tokenHash);
  if (cachedAt && Date.now() - cachedAt < SESSION_CACHE_TTL_MS) {
    return true;
  }
  await ensureDatabase();
  const pool = getPool();
  const res = await pool.query(
    `SELECT 1 FROM admin_sessions WHERE token_hash = $1 AND expires_at > NOW() LIMIT 1`,
    [tokenHash]
  );
  const valid = (res.rowCount ?? 0) > 0;
  if (valid) {
    sessionValidityCache.set(tokenHash, Date.now());
  } else {
    sessionValidityCache.delete(tokenHash);
  }
  return valid;
}

export async function isRequestSessionValid(request: Request): Promise<boolean> {
  const token = parseCookieHeader(
    request.headers.get("cookie"),
    ADMIN_SESSION_COOKIE
  );
  return isSessionTokenValid(token);
}

export function isRequestPendingChallengeValid(request: Request): boolean {
  const token = parseCookieHeader(
    request.headers.get("cookie"),
    ADMIN_PENDING_COOKIE
  );
  return verifyPendingChallengeToken(token);
}

export async function isServerSessionValid(): Promise<boolean> {
  try {
    const store = await cookies();
    const token = store.get(ADMIN_SESSION_COOKIE)?.value || "";
    return await isSessionTokenValid(token);
  } catch {
    return false;
  }
}

export async function getAdminAuthStatus(
  request?: Request
): Promise<AdminAuthStatus> {
  const row = await getOwnerRow();
  let authenticated = false;
  let pendingTotp = false;

  if (request) {
    authenticated = await isRequestSessionValid(request);
    pendingTotp = isRequestPendingChallengeValid(request);
  } else {
    try {
      const store = await cookies();
      const s = store.get(ADMIN_SESSION_COOKIE)?.value || "";
      const p = store.get(ADMIN_PENDING_COOKIE)?.value || "";
      authenticated = await isSessionTokenValid(s);
      pendingTotp = verifyPendingChallengeToken(p);
    } catch {
      authenticated = false;
      pendingTotp = false;
    }
  }

  const lockedUntilDate = row?.locked_until ? new Date(row.locked_until) : null;
  const isLocked =
    lockedUntilDate !== null && lockedUntilDate.getTime() > Date.now();

  return {
    configured: Boolean(row?.password_hash),
    totpEnabled: Boolean(row?.totp_enabled),
    authenticated,
    pendingTotp: !authenticated && pendingTotp && Boolean(row?.totp_enabled),
    recoveryCodesRemaining: Array.isArray(row?.recovery_codes_hash)
      ? row.recovery_codes_hash.length
      : 0,
    lockedUntil: isLocked ? lockedUntilDate.toISOString() : null,
  };
}

async function recordFailedAttempt(currentAttempts: number): Promise<{
  lockedUntil: string | null;
  remainingAttempts: number;
}> {
  await ensureDatabase();
  const pool = getPool();
  const next = currentAttempts + 1;
  const lock =
    next >= MAX_FAILED_ATTEMPTS
      ? new Date(Date.now() + LOCK_DURATION_MS)
      : null;

  await pool.query(
    `UPDATE admin_security
     SET failed_attempts = $1, locked_until = $2, updated_at = NOW()
     WHERE id = $3`,
    [lock ? 0 : next, lock ? lock.toISOString() : null, OWNER_ID]
  );

  return {
    lockedUntil: lock ? lock.toISOString() : null,
    remainingAttempts: lock ? 0 : Math.max(0, MAX_FAILED_ATTEMPTS - next),
  };
}

async function resetFailedAttempts(): Promise<void> {
  await ensureDatabase();
  const pool = getPool();
  await pool.query(
    `UPDATE admin_security
     SET failed_attempts = 0, locked_until = NULL, updated_at = NOW()
     WHERE id = $1`,
    [OWNER_ID]
  );
}

function getActiveLockUntil(row: AdminSecurityRow): string | null {
  if (!row.locked_until) return null;
  const dt = new Date(row.locked_until);
  return dt.getTime() > Date.now() ? dt.toISOString() : null;
}

export async function bootstrapAdminPassword(password: string): Promise<void> {
  await ensureDatabase();
  const existing = await getOwnerRow();
  if (existing?.password_hash) {
    throw new Error("Admin account is already configured.");
  }
  const pool = getPool();
  await pool.query(
    `INSERT INTO admin_security (id, password_hash, totp_enabled, recovery_codes_hash, failed_attempts, locked_until)
     VALUES ($1, $2, FALSE, '[]'::jsonb, 0, NULL)`,
    [OWNER_ID, hashPassword(password)]
  );
}

export async function verifyAdminPasswordStep(password: string): Promise<
  | { ok: true; totpEnabled: boolean }
  | { ok: false; status: number; error: string; lockedUntil?: string | null }
> {
  const row = await getOwnerRow();
  if (!row?.password_hash) {
    return {
      ok: false,
      status: 400,
      error: "Admin password is not configured yet. Complete one-time setup first.",
    };
  }

  const locked = getActiveLockUntil(row);
  if (locked) {
    return {
      ok: false,
      status: 429,
      error: "Too many failed attempts. Please wait before trying again.",
      lockedUntil: locked,
    };
  }

  if (!verifyPasswordHash(password, row.password_hash)) {
    const res = await recordFailedAttempt(row.failed_attempts);
    return {
      ok: false,
      status: res.lockedUntil ? 429 : 401,
      error: res.lockedUntil
        ? "Account locked for 15 minutes after repeated failed attempts."
        : `Invalid password. ${res.remainingAttempts} attempt${
            res.remainingAttempts === 1 ? "" : "s"
          } remaining before lockout.`,
      lockedUntil: res.lockedUntil,
    };
  }

  await resetFailedAttempts();
  return { ok: true, totpEnabled: row.totp_enabled };
}

function verifyTotpCode(
  secretBase32: string,
  code: string,
  lastStep: number | null
): { valid: true; timeStep: number } | { valid: false; reason: string } {
  const cleaned = code.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(cleaned)) {
    return { valid: false, reason: "Enter a 6-digit authenticator code." };
  }
  const result = verifySync({
    secret: secretBase32,
    token: cleaned,
    epochTolerance: 30,
  });
  if (!result.valid) {
    return { valid: false, reason: "Invalid or expired authenticator code." };
  }
  const timeStep =
    "timeStep" in result && typeof result.timeStep === "number"
      ? result.timeStep
      : Math.floor(Date.now() / 30_000);
  if (lastStep !== null && timeStep <= lastStep) {
    return {
      valid: false,
      reason: "This code was already used. Wait for the next 30-second code.",
    };
  }
  return { valid: true, timeStep };
}

export async function verifyAdminSecondFactor(code: string): Promise<
  | { ok: true; usedRecoveryCode: boolean; recoveryCodesRemaining: number }
  | { ok: false; status: number; error: string; lockedUntil?: string | null }
> {
  const row = await getOwnerRow();
  if (!row || !row.totp_enabled || !row.totp_secret_enc) {
    return { ok: false, status: 400, error: "2FA is not enabled." };
  }

  const locked = getActiveLockUntil(row);
  if (locked) {
    return {
      ok: false,
      status: 429,
      error: "Too many failed attempts. Please wait before trying again.",
      lockedUntil: locked,
    };
  }

  const pool = getPool();
  const normalized = normalizeRecoveryCode(code);

  // 1. Try 6-digit TOTP code first
  if (/^\d{6}$/.test(normalized)) {
    const secret = decryptSecret(row.totp_secret_enc);
    const lastStep =
      row.last_totp_step !== null ? Number(row.last_totp_step) : null;
    const checked = verifyTotpCode(secret, normalized, lastStep);
    if (checked.valid) {
      await pool.query(
        `UPDATE admin_security
         SET last_totp_step = $1, failed_attempts = 0, locked_until = NULL, updated_at = NOW()
         WHERE id = $2`,
        [checked.timeStep, OWNER_ID]
      );
      return {
        ok: true,
        usedRecoveryCode: false,
        recoveryCodesRemaining: Array.isArray(row.recovery_codes_hash)
          ? row.recovery_codes_hash.length
          : 0,
      };
    }

    const res = await recordFailedAttempt(row.failed_attempts);
    return {
      ok: false,
      status: res.lockedUntil ? 429 : 401,
      error: res.lockedUntil
        ? "Account locked for 15 minutes after repeated failed attempts."
        : checked.reason,
      lockedUntil: res.lockedUntil,
    };
  }

  // 2. Otherwise check single-use recovery code
  const hashes = Array.isArray(row.recovery_codes_hash)
    ? [...row.recovery_codes_hash]
    : [];
  const candidateHash = hashRecoveryCode(code);
  const matchIdx = hashes.findIndex((h) => timingSafeEqualStr(h, candidateHash));
  if (matchIdx !== -1) {
    hashes.splice(matchIdx, 1);
    await pool.query(
      `UPDATE admin_security
       SET recovery_codes_hash = $1::jsonb, failed_attempts = 0, locked_until = NULL, updated_at = NOW()
       WHERE id = $2`,
      [JSON.stringify(hashes), OWNER_ID]
    );
    return {
      ok: true,
      usedRecoveryCode: true,
      recoveryCodesRemaining: hashes.length,
    };
  }

  const res = await recordFailedAttempt(row.failed_attempts);
  return {
    ok: false,
    status: res.lockedUntil ? 429 : 401,
    error: res.lockedUntil
      ? "Account locked for 15 minutes after repeated failed attempts."
      : "Invalid authenticator or recovery code.",
    lockedUntil: res.lockedUntil,
  };
}

export async function startTotpSetup(currentPassword: string): Promise<
  | { ok: true; secret: string; otpauthUri: string; qrDataUrl: string }
  | { ok: false; status: number; error: string }
> {
  const row = await getOwnerRow();
  if (!row?.password_hash) {
    return { ok: false, status: 400, error: "Admin account not configured." };
  }
  if (!verifyPasswordHash(currentPassword, row.password_hash)) {
    return { ok: false, status: 401, error: "Incorrect current password." };
  }

  const secret = generateSecret();
  const otpauthUri = generateURI({
    issuer: "InvestingRadar Admin",
    label: "owner",
    secret,
  });
  const qrDataUrl = await QRCode.toDataURL(otpauthUri, {
    width: 220,
    margin: 2,
    color: { dark: "#171725", light: "#ffffff" },
  });

  const pool = getPool();
  await pool.query(
    `UPDATE admin_security SET totp_pending_enc = $1, updated_at = NOW() WHERE id = $2`,
    [encryptSecret(secret), OWNER_ID]
  );

  return { ok: true, secret, otpauthUri, qrDataUrl };
}

export async function confirmAndEnableTotp(code: string): Promise<
  | { ok: true; recoveryCodes: string[] }
  | { ok: false; status: number; error: string }
> {
  const row = await getOwnerRow();
  if (!row?.totp_pending_enc) {
    return {
      ok: false,
      status: 400,
      error: "No pending 2FA setup found. Start setup again.",
    };
  }

  const secret = decryptSecret(row.totp_pending_enc);
  const checked = verifyTotpCode(secret, code, null);
  if (!checked.valid) {
    return { ok: false, status: 401, error: checked.reason };
  }

  const recovery = generateRecoveryCodes(8);
  const pool = getPool();
  await pool.query(
    `UPDATE admin_security
     SET totp_secret_enc = $1,
         totp_pending_enc = NULL,
         totp_enabled = TRUE,
         last_totp_step = $2,
         recovery_codes_hash = $3::jsonb,
         updated_at = NOW()
     WHERE id = $4`,
    [
      row.totp_pending_enc,
      checked.timeStep,
      JSON.stringify(recovery.hashes),
      OWNER_ID,
    ]
  );

  return { ok: true, recoveryCodes: recovery.plain };
}

export async function disableTotp(
  currentPassword: string,
  code: string
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const row = await getOwnerRow();
  if (!row?.password_hash) {
    return { ok: false, status: 400, error: "Admin account not configured." };
  }
  if (!verifyPasswordHash(currentPassword, row.password_hash)) {
    return { ok: false, status: 401, error: "Incorrect current password." };
  }
  if (!row.totp_enabled) {
    return { ok: true };
  }

  const second = await verifyAdminSecondFactor(code);
  if (!second.ok) {
    return { ok: false, status: second.status, error: second.error };
  }

  const pool = getPool();
  await pool.query(
    `UPDATE admin_security
     SET totp_secret_enc = NULL,
         totp_pending_enc = NULL,
         totp_enabled = FALSE,
         last_totp_step = NULL,
         recovery_codes_hash = '[]'::jsonb,
         updated_at = NOW()
     WHERE id = $1`,
    [OWNER_ID]
  );

  return { ok: true };
}
