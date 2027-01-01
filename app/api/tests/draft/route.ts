import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import {
  deleteTestDraft,
  getTestDraft,
  upsertTestDraft,
} from "@/lib/learn-progress-db";

const draftSchema = z.object({
  testId: z.string().min(1).max(200),
  seed: z.string().max(120).default(""),
  answers: z.record(z.string(), z.number().int().min(0).max(10)).default({}),
  marked: z.record(z.string(), z.boolean()).default({}),
  visited: z.record(z.string(), z.boolean()).default({}),
  currentIdx: z.number().int().min(0).max(1000).default(0),
  timeLeftSec: z.number().int().min(0).max(36000).default(0),
  sectionTimes: z.record(z.string(), z.number().min(0)).default({}),
  questionTimes: z.record(z.string(), z.number().min(0)).default({}),
  paused: z.boolean().default(false),
  lang: z.enum(["en", "bn"]).default("en"),
});

export async function GET(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to access test drafts." },
      { status: 401 }
    );
  }

  const testId = (new URL(req.url).searchParams.get("testId") || "").trim();
  if (!testId) return NextResponse.json({ draft: null });

  try {
    const draft = await getTestDraft(userId, testId);
    return NextResponse.json(
      { draft },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/tests/draft GET]", err);
    return NextResponse.json({ draft: null });
  }
}

export async function POST(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to save test drafts." },
      { status: 401 }
    );
  }

  let rawBody: unknown;
  try {
    // Support both application/json fetch and navigator.sendBeacon text/plain
    const text = await req.text();
    rawBody = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = draftSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid draft" }, { status: 400 });
  }

  try {
    await upsertTestDraft(userId, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/tests/draft POST]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in to manage test drafts." },
      { status: 401 }
    );
  }

  const testId = (new URL(req.url).searchParams.get("testId") || "").trim();
  if (!testId) return NextResponse.json({ ok: true });

  try {
    await deleteTestDraft(userId, testId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/tests/draft DELETE]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
