import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { listUserTestAttempts } from "@/lib/learn-progress-db";

export async function GET() {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to view test history." },
      { status: 401 }
    );
  }

  try {
    const attempts = await listUserTestAttempts(userId);
    return NextResponse.json({ attempts });
  } catch (err) {
    console.error("[api/tests/history GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
