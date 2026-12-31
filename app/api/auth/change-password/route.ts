import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { changeUserPassword } from "@/lib/learn-progress-db";

const schema = z.object({
  currentPassword: z.string().min(1, "Enter your current password").max(128),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters")
    .max(128),
});

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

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
    const res = await changeUserPassword(
      userId,
      parsed.data.currentPassword,
      parsed.data.newPassword
    );
    if (!res.ok) {
      if (res.error === "wrong_password") {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      return NextResponse.json(
        { error: "Password change is not available for this account." },
        { status: 400 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/auth/change-password POST]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
