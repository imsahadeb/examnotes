import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getUserPyqAccess, saveUserGeminiKey } from "@/lib/learn-progress-db";

const putSchema = z.object({
  apiKey: z.string().trim().min(12).max(240),
});

async function getAuthedUserId(): Promise<string | null> {
  const session: Session | null = await auth();
  return (session?.user as { id?: string } | undefined)?.id ?? null;
}

export async function GET() {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const access = await getUserPyqAccess(userId);
    if (!access) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json(
      {
        canUseSiteKey: access.canUseSiteKey,
        hasOwnKey: access.hasOwnKey,
        keyMask: access.ownKeyMask,
        canGenerate: access.canUseSiteKey || access.hasOwnKey,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/account/gemini-key GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = putSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid Gemini API key." },
      { status: 400 }
    );
  }
  try {
    const saved = await saveUserGeminiKey(userId, parsed.data.apiKey);
    const access = await getUserPyqAccess(userId);
    return NextResponse.json({
      ok: true,
      hasOwnKey: saved.hasOwnKey,
      keyMask: saved.ownKeyMask,
      canUseSiteKey: Boolean(access?.canUseSiteKey),
      canGenerate: Boolean(access?.canUseSiteKey || saved.hasOwnKey),
    });
  } catch (err) {
    console.error("[api/account/gemini-key PUT]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function DELETE() {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    await saveUserGeminiKey(userId, null);
    const access = await getUserPyqAccess(userId);
    return NextResponse.json({
      ok: true,
      hasOwnKey: false,
      keyMask: "",
      canUseSiteKey: Boolean(access?.canUseSiteKey),
      canGenerate: Boolean(access?.canUseSiteKey),
    });
  } catch (err) {
    console.error("[api/account/gemini-key DELETE]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
