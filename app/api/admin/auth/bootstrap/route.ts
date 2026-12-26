import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  bootstrapAdminPassword,
  createAdminSession,
  getCookieOptions,
  isAdminConfigured,
  timingSafeEqualStr,
} from "@/lib/admin-auth";
import { getSecret } from "@/lib/llm-store";

const BootstrapSchema = z.object({
  adminKey: z.string().min(1),
  password: z.string().min(10, "Password must be at least 10 characters").max(128),
});

export async function POST(request: Request) {
  if (await isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin account is already configured and locked." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = BootstrapSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  const expectedKey = await getSecret("admin_api_key");
  if (!expectedKey) {
    return NextResponse.json(
      { error: "ADMIN_API_KEY must be set in environment variables before setup." },
      { status: 403 }
    );
  }

  if (!timingSafeEqualStr(parsed.data.adminKey.trim(), expectedKey)) {
    return NextResponse.json({ error: "Invalid Admin API Key." }, { status: 401 });
  }

  try {
    await bootstrapAdminPassword(parsed.data.password);
    const session = await createAdminSession();
    const res = NextResponse.json({ ok: true, totpEnabled: false });
    res.cookies.set(
      ADMIN_SESSION_COOKIE,
      session.token,
      getCookieOptions(session.maxAgeSeconds)
    );
    return res;
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Setup failed" },
      { status: 403 }
    );
  }
}
