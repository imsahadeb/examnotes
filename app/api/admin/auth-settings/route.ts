import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  listAuthSettingsPublic,
  regenerateAuthSecret,
  saveAuthSetting,
  type AuthSettingKey,
} from "@/lib/learn-progress-db";
import { getAllSecretsStatus, updateSecrets } from "@/lib/llm-store";

export type CoreKeyId =
  | "auth_secret"
  | "session_days"
  | "admin_api_key"
  | "cron_secret"
  | "resend_api_key"
  | "email_from"
  | "site_url"
  | "admin_emails"
  | "gemini_api_key"
  | "gemini_model";

interface CoreKeyItem {
  id: CoreKeyId;
  env: string;
  label: string;
  help: string;
  configured: boolean;
  displayValue: string;
  source: "db" | "env" | "none";
  isSecret: boolean;
  canRegenerate: boolean;
}

const META: Record<
  CoreKeyId,
  { env: string; label: string; help: string; isSecret: boolean; canRegenerate: boolean }
> = {
  auth_secret: {
    env: "AUTH_SECRET",
    label: "Auth Session Secret",
    help: "Signs Auth.js JWT cookies. Auto-generated in PostgreSQL if missing in .env.",
    isSecret: true,
    canRegenerate: true,
  },
  session_days: {
    env: "AUTH_SESSION_DAYS",
    label: "Login Session Duration (Days)",
    help: "Default 7 days (minimum 7). Auto-renews every 24h on active visits.",
    isSecret: false,
    canRegenerate: false,
  },
  admin_api_key: {
    env: "ADMIN_API_KEY",
    label: "Admin API Key",
    help: "Headless Bearer / x-admin-key token for scripts (stored encrypted).",
    isSecret: true,
    canRegenerate: true,
  },
  cron_secret: {
    env: "CRON_SECRET",
    label: "Cron Secret",
    help: "Optional secret header required for scheduled API routes.",
    isSecret: true,
    canRegenerate: true,
  },
  resend_api_key: {
    env: "RESEND_API_KEY",
    label: "Resend API Key",
    help: "Used to send verification, welcome, and password reset emails.",
    isSecret: true,
    canRegenerate: false,
  },
  email_from: {
    env: "EMAIL_FROM",
    label: "Sender Email",
    help: "Must use a verified sender domain in Resend (e.g. ExamNotes <supports@...>).",
    isSecret: false,
    canRegenerate: false,
  },
  site_url: {
    env: "NEXT_PUBLIC_SITE_URL",
    label: "Public Site URL",
    help: "Canonical base URL used in email links, logos, and metadata.",
    isSecret: false,
    canRegenerate: false,
  },
  admin_emails: {
    env: "ADMIN_EMAILS",
    label: "Fallback Admin Emails",
    help: "Comma-separated bootstrap admin emails.",
    isSecret: false,
    canRegenerate: false,
  },
  gemini_api_key: {
    env: "GEMINI_API_KEY",
    label: "Gemini API Key (Study Explain)",
    help: "Used server-side when signed-in readers select text and click Explain.",
    isSecret: true,
    canRegenerate: false,
  },
  gemini_model: {
    env: "GEMINI_MODEL",
    label: "Gemini Models (Round-Robin)",
    help: "One or more API model IDs sharing the same Gemini API key. Rotates in round-robin order with automatic fallback on 429/503/404.",
    isSecret: false,
    canRegenerate: false,
  },
};

const ORDER: CoreKeyId[] = [
  "auth_secret",
  "session_days",
  "admin_api_key",
  "cron_secret",
  "resend_api_key",
  "email_from",
  "site_url",
  "admin_emails",
  "gemini_api_key",
  "gemini_model",
];

async function buildCoreKeys(): Promise<CoreKeyItem[]> {
  const [authList, appSecrets] = await Promise.all([
    listAuthSettingsPublic(),
    getAllSecretsStatus().catch(() => null),
  ]);
  const authMap = new Map(authList.map((a) => [a.key, a]));

  return ORDER.map((id) => {
    const meta = META[id];
    if (id === "admin_api_key" || id === "cron_secret") {
      const entry = appSecrets?.[id];
      const src =
        entry?.source === "database"
          ? "db"
          : entry?.source === "env"
          ? "env"
          : "none";
      return {
        id,
        ...meta,
        configured: Boolean(entry?.configured),
        displayValue: entry?.hint || "",
        source: src,
      };
    }
    const row = authMap.get(id as AuthSettingKey);
    return {
      id,
      ...meta,
      configured: Boolean(row?.configured),
      displayValue: row?.displayValue || "",
      source: row?.source ?? "none",
    };
  });
}

const putSchema = z.object({
  id: z.enum([
    "auth_secret",
    "session_days",
    "admin_api_key",
    "cron_secret",
    "resend_api_key",
    "email_from",
    "site_url",
    "admin_emails",
    "gemini_api_key",
    "gemini_model",
  ]),
  action: z.enum(["save", "clear", "regenerate"]).default("save"),
  value: z.string().max(1000).optional(),
});

export async function GET(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  try {
    const keys = await buildCoreKeys();
    return NextResponse.json({ keys });
  } catch (err) {
    console.error("[api/admin/auth-settings GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = putSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { id, action, value } = parsed.data;

  try {
    if (action === "regenerate") {
      if (id === "auth_secret") {
        await regenerateAuthSecret();
      } else if (id === "admin_api_key") {
        const nextKey = `exm_${crypto.randomBytes(24).toString("base64url")}`;
        await updateSecrets({ admin_api_key: nextKey });
      } else if (id === "cron_secret") {
        const nextKey = `crn_${crypto.randomBytes(24).toString("base64url")}`;
        await updateSecrets({ cron_secret: nextKey });
      } else {
        return NextResponse.json({ error: "Key cannot be regenerated" }, { status: 400 });
      }
    } else if (action === "clear") {
      if (id === "admin_api_key" || id === "cron_secret") {
        await updateSecrets({ [id]: null });
      } else {
        await saveAuthSetting(id as AuthSettingKey, "");
      }
    } else {
      const trimmed = (value ?? "").trim();
      if (!trimmed) {
        return NextResponse.json({ error: "Value cannot be empty" }, { status: 400 });
      }
      if (id === "session_days") {
        const n = Math.floor(Number(trimmed));
        if (!Number.isFinite(n) || n < 7 || n > 365) {
          return NextResponse.json(
            { error: "Session duration must be between 7 and 365 days." },
            { status: 400 }
          );
        }
        await saveAuthSetting("session_days", String(n));
      } else if (id === "gemini_model") {
        const seen = new Set<string>();
        const cleaned: string[] = [];
        const invalid: string[] = [];
        for (const part of trimmed.split(/[\s,;]+/)) {
          const item = part.trim().replace(/^models\//i, "");
          if (!item) continue;
          if (!/^[a-zA-Z0-9._-]+$/.test(item)) {
            invalid.push(item);
            continue;
          }
          const key = item.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          cleaned.push(item);
        }
        if (invalid.length > 0) {
          return NextResponse.json(
            { error: `Invalid model ID(s): ${invalid.slice(0, 3).join(", ")}` },
            { status: 400 }
          );
        }
        if (cleaned.length === 0) {
          return NextResponse.json(
            { error: "Enter at least one valid Gemini model ID." },
            { status: 400 }
          );
        }
        await saveAuthSetting("gemini_model", cleaned.join(", "));
      } else if (id === "admin_api_key" || id === "cron_secret") {
        await updateSecrets({ [id]: trimmed });
      } else {
        await saveAuthSetting(id as AuthSettingKey, trimmed);
      }
    }

    const keys = await buildCoreKeys();
    return NextResponse.json({ ok: true, keys });
  } catch (err) {
    console.error("[api/admin/auth-settings PUT]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
