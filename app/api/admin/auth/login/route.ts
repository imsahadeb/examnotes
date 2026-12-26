import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_PENDING_COOKIE,
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  createPendingChallengeToken,
  getCookieOptions,
  verifyAdminPasswordStep,
} from "@/lib/admin-auth";

const LoginSchema = z.object({
  password: z.string().min(1).max(128),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Password is required." }, { status: 400 });
  }

  const result = await verifyAdminPasswordStep(parsed.data.password);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, lockedUntil: result.lockedUntil ?? null },
      { status: result.status }
    );
  }

  if (result.totpEnabled) {
    const pendingToken = createPendingChallengeToken();
    const res = NextResponse.json({ ok: true, requireTotp: true });
    res.cookies.set(ADMIN_PENDING_COOKIE, pendingToken, getCookieOptions(300));
    return res;
  }

  const session = await createAdminSession();
  const res = NextResponse.json({ ok: true, requireTotp: false });
  res.cookies.set(
    ADMIN_SESSION_COOKIE,
    session.token,
    getCookieOptions(session.maxAgeSeconds)
  );
  res.cookies.set(ADMIN_PENDING_COOKIE, "", getCookieOptions(0));
  return res;
}
