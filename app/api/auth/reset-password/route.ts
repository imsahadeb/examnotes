import { NextResponse } from "next/server";
import { z } from "zod";
import { resetUserPasswordWithToken } from "@/lib/learn-progress-db";

const schema = z.object({
  token: z.string().min(10).max(256),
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
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message || "Invalid input";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  try {
    const ok = await resetUserPasswordWithToken(
      parsed.data.token,
      parsed.data.password
    );
    if (!ok) {
      return NextResponse.json(
        { error: "Reset link is invalid or has expired." },
        { status: 400 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/auth/reset-password POST]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
