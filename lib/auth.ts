import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { timingSafeEqualStr } from "./admin-auth";
import { getAuthUserById } from "./learn-progress-db";
import { getAllSecretsStatus, getSecret, listLlmKeysPublic } from "./llm-store";
import { checkDatabaseHealth } from "./pg";

export async function checkAdminAuth(request: Request): Promise<NextResponse | null> {
  // 1. Accept authenticated Auth.js session with role === 'admin' and not blocked
  try {
    const session: Session | null = await auth();
    const userId = (session?.user as { id?: string } | undefined)?.id;
    if (userId) {
      const dbUser = await getAuthUserById(userId);
      if (dbUser && dbUser.role === "admin" && !dbUser.isBlocked) {
        return null;
      }
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  } catch {
    // Fall through to header key check
  }

  // 2. Accept headless ADMIN_API_KEY header (timing-safe comparison) for scripts/automation
  const expected = await getSecret("admin_api_key");
  const headerKey = (
    request.headers.get("x-admin-key") ||
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
    ""
  ).trim();

  if (expected && headerKey && timingSafeEqualStr(headerKey, expected)) {
    return null;
  }

  // 3. Fail closed
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function checkCronAuth(request: Request): Promise<NextResponse | null> {
  const expected = await getSecret("cron_secret");
  if (!expected) return null;
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  const url = new URL(request.url);
  const queryToken = url.searchParams.get("secret") || "";
  if (token !== expected && queryToken !== expected) {
    return NextResponse.json({ error: "Unauthorized cron trigger" }, { status: 401 });
  }
  return null;
}

export async function getEnvCapabilityFlags() {
  const [dbHealth, secrets, keys] = await Promise.all([
    checkDatabaseHealth(),
    getAllSecretsStatus(),
    listLlmKeysPublic().catch(() => []),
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
    adminPasswordConfigured: true,
    adminTotpEnabled: false,
  };
}
