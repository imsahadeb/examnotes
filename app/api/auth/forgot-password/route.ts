import { NextResponse } from "next/server";
import { z } from "zod";
import { sendPasswordResetEmail } from "@/lib/auth-email";
import { createAuthToken, getAuthUserByEmail } from "@/lib/learn-progress-db";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(160),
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
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const user = await getAuthUserByEmail(parsed.data.email);
    if (user) {
      const origin = new URL(req.url).origin;
      const token = await createAuthToken(user.id, "reset", 60);
      await sendPasswordResetEmail(user.email, token, origin);
    }
    // Always return generic OK to prevent account enumeration
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/auth/forgot-password POST]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
