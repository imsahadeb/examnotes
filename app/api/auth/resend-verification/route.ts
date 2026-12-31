import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { sendVerificationEmail } from "@/lib/auth-email";
import { createAuthToken, getAuthUserById } from "@/lib/learn-progress-db";

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const user = await getAuthUserById(userId);
    if (!user || !user.email) {
      return NextResponse.json({ error: "No email on account" }, { status: 400 });
    }
    if (user.emailVerified) {
      return NextResponse.json({ ok: true, alreadyVerified: true });
    }
    const origin = new URL(req.url).origin;
    const token = await createAuthToken(user.id, "verify", 60 * 24);
    const result = await sendVerificationEmail(user.email, token, origin);
    return NextResponse.json({ ok: true, sent: result.sent });
  } catch (err) {
    console.error("[api/auth/resend-verification POST]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
