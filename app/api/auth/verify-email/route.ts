import { NextResponse } from "next/server";
import { z } from "zod";
import { sendWelcomeEmail } from "@/lib/auth-email";
import { consumeVerifyEmailToken } from "@/lib/learn-progress-db";

const schema = z.object({
  token: z.string().min(10).max(256),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid token" }, { status: 400 });
  }
  try {
    const res = await consumeVerifyEmailToken(parsed.data.token);
    if (!res.ok) {
      return NextResponse.json(
        { error: "Verification link is invalid or has expired." },
        { status: 400 }
      );
    }
    if (!res.wasAlreadyVerified && res.email) {
      const origin = new URL(req.url).origin;
      await sendWelcomeEmail(res.email, res.name, origin).catch(() => {});
    }
    return NextResponse.json({ ok: true, email: res.email });
  } catch (err) {
    console.error("[api/auth/verify-email POST]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
