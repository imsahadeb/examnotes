import { NextResponse } from "next/server";
import { z } from "zod";
import { sendVerificationEmail } from "@/lib/auth-email";
import { createAuthToken, createEmailUser } from "@/lib/learn-progress-db";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(160),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message || "Invalid input";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  try {
    const result = await createEmailUser(parsed.data);
    if (!result.ok) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }
    try {
      const origin = new URL(req.url).origin;
      const token = await createAuthToken(result.id, "verify", 60 * 24);
      await sendVerificationEmail(parsed.data.email, token, origin);
    } catch {
      // Non-fatal: account is created; user can resend verification later
    }
    return NextResponse.json({ ok: true, id: result.id }, { status: 201 });
  } catch (err) {
    console.error("[api/auth/register POST]", err);
    return NextResponse.json(
      { error: "Could not create account. Please try again." },
      { status: 500 }
    );
  }
}
