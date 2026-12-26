import { NextResponse } from "next/server";
import {
  getAdminAuthStatus,
  isAdminConfigured,
  isRequestSessionValid,
  timingSafeEqualStr,
} from "./admin-auth";
import { getAllSecretsStatus, getSecret, listLlmKeysPublic } from "./llm-store";
import { checkDatabaseHealth } from "./pg";

export async function checkAdminAuth(request: Request): Promise<NextResponse | null> {
  // 1. Accept authenticated HttpOnly admin session cookie (password + TOTP verified)
  try {
    if (await isRequestSessionValid(request)) {
      return null;
    }
  } catch {
    // Fall through to header key check
  }

  // 2. Accept headless ADMIN_API_KEY header (timing-safe comparison)
  const expected = await getSecret("admin_api_key");
  const headerKey = (
    request.headers.get("x-admin-key") ||
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
    ""
  ).trim();

  if (expected && headerKey && timingSafeEqualStr(headerKey, expected)) {
    return null;
  }

  // 3. Fail closed in production or whenever admin password / key is configured
  if (process.env.NODE_ENV === "production" || expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    if (await isAdminConfigured()) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return null;
}

export async function checkCronAuth(request: Request): Promise<NextResponse | null> {
  const expected = await getSecret("cron_secret");
  if (!expected) return null;
  const auth = request.headers.get("authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "").trim();
  const url = new URL(request.url);
  const queryToken = url.searchParams.get("secret") || "";
  if (token !== expected && queryToken !== expected) {
    return NextResponse.json({ error: "Unauthorized cron trigger" }, { status: 401 });
  }
  return null;
}

export async function getEnvCapabilityFlags() {
  const [dbHealth, secrets, keys, adminSecurity] = await Promise.all([
    checkDatabaseHealth(),
    getAllSecretsStatus(),
    listLlmKeysPublic().catch(() => []),
    getAdminAuthStatus().catch(() => null),
  ]);

  const enabledTextKeys = keys.filter(
    (k) => k.enabled && (k.capability === "text" || k.capability === "both")
  );
  const enabledImageKeys = keys.filter(
    (k) => k.enabled && (k.capability === "image" || k.capability === "both")
  );
  const healthyTextKeys = enabledTextKeys.filter((k) => !k.isCoolingDown);

  const hasOpenAI =
    keys.some((k) => k.enabled && k.provider === "openai") ||
    Boolean(process.env.OPENAI_API_KEY?.trim());
  const hasGemini =
    keys.some((k) => k.enabled && k.provider === "gemini") ||
    Boolean(process.env.GEMINI_API_KEY?.trim());
  const hasFal =
    keys.some((k) => k.enabled && k.provider === "fal") ||
    secrets.fal_api_key.configured;

  return {
    dbConnected: dbHealth.connected,
    dbError: dbHealth.error ?? null,
    totalLlmKeys: keys.length,
    enabledTextKeyCount: enabledTextKeys.length,
    healthyTextKeyCount: healthyTextKeys.length,
    enabledImageKeyCount: enabledImageKeys.length,
    hasOpenAI,
    hasGemini,
    hasFal,
    hasFinnhub: secrets.finnhub_api_key.configured,
    hasSerpApi: secrets.serpapi_api_key.configured,
    hasAdminKey: secrets.admin_api_key.configured,
    hasCronSecret: secrets.cron_secret.configured,
    adminPasswordConfigured: Boolean(adminSecurity?.configured),
    adminTotpEnabled: Boolean(adminSecurity?.totpEnabled),
  };
}
