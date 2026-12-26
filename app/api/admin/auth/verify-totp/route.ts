import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_PENDING_COOKIE,
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  getCookieOptions,
  isRequestPendingChallengeValid,
  verifyAdminSecondFactor,
} from "@/lib/admin-auth";

const VerifySchema = z.object({
  code: z.string().min(4).max(32),
});

export async function POST(request: Request) {
  if (!isRequestPendingChallengeValid(request)) {
    return NextResponse.json(
      { error: "Password verification expired. Please sign in again." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = VerifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a 6-digit authenticator code or recovery code." },
      { status: 400 }
    );
  }

  const result = await verifyAdminSecondFactor(parsed.data.code);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, lockedUntil: result.lockedUntil ?? null },
      { status: result.status }
    );
  }

  const session = await createAdminSession();
  const res = NextResponse.json({
    ok: true,
    usedRecoveryCode: result.usedRecoveryCode,
    recoveryCodesRemaining: result.recoveryCodesRemaining,
  });
  res.cookies.set(
    ADMIN_SESSION_COOKIE,
    session.token,
    getCookieOptions(session.maxAgeSeconds)
  );
  res.cookies.set(ADMIN_PENDING_COOKIE, "", getCookieOptions(0));
  return res;
}
