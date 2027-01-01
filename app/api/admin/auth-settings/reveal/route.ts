import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  revealAuthSetting,
  revealSsoProviderSecret,
  type AuthSettingKey,
  type SsoProviderId,
} from "@/lib/learn-progress-db";
import { getSecret } from "@/lib/llm-store";

const revealSchema = z.discriminatedUnion("scope", [
  z.object({
    scope: z.literal("core"),
    id: z.enum([
      "auth_secret",
      "admin_api_key",
      "cron_secret",
      "resend_api_key",
      "email_from",
      "site_url",
      "admin_emails",
      "gemini_api_key",
      "gemini_model",
    ]),
  }),
  z.object({
    scope: z.literal("sso"),
    provider: z.enum(["google", "github", "twitter", "facebook"]),
  }),
]);

export async function POST(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = revealSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  try {
    let value = "";
    if (parsed.data.scope === "core") {
      const { id } = parsed.data;
      if (id === "admin_api_key" || id === "cron_secret") {
        value = await getSecret(id);
      } else {
        value = await revealAuthSetting(id as AuthSettingKey);
      }
    } else {
      value = await revealSsoProviderSecret(parsed.data.provider as SsoProviderId);
    }

    return NextResponse.json(
      { value },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/admin/auth-settings/reveal POST]", err);
    return NextResponse.json({ error: "Could not reveal secret" }, { status: 500 });
  }
}
