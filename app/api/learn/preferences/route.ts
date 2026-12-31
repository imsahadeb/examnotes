import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import {
  getUserSubjectPreferences,
  upsertUserSubjectPreference,
} from "@/lib/learn-progress-db";

const postSchema = z.object({
  moduleId: z.string().min(1).max(120),
  enrolled: z.boolean(),
  favorite: z.boolean(),
});

export async function GET() {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ preferences: [] });
  }

  try {
    const preferences = await getUserSubjectPreferences(userId);
    return NextResponse.json({ preferences });
  } catch (err) {
    console.error("[api/learn/preferences GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ ok: true, localOnly: true });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  try {
    await upsertUserSubjectPreference(userId, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/learn/preferences POST]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
