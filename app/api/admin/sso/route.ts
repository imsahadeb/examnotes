import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  listSsoProvidersPublic,
  saveSsoProviderSetting,
} from "@/lib/learn-progress-db";

const putSchema = z.object({
  provider: z.enum(["google", "github", "twitter", "facebook"]),
  enabled: z.boolean(),
  clientId: z.string().max(300),
  clientSecret: z.string().max(500).optional(),
});

export async function GET(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  try {
    const providers = await listSsoProvidersPublic();
    return NextResponse.json({ providers });
  } catch (err) {
    console.error("[api/admin/sso GET]", err);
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

  try {
    await saveSsoProviderSetting(parsed.data);
    const providers = await listSsoProvidersPublic();
    return NextResponse.json({ ok: true, providers });
  } catch (err) {
    console.error("[api/admin/sso PUT]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
