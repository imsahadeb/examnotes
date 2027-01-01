import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getLearningChapters, getLearningModules } from "@/lib/db";
import {
  createUserHighlight,
  deleteUserHighlight,
  listAllUserHighlights,
  listUserHighlights,
  updateUserHighlight,
} from "@/lib/learn-progress-db";

const colorSchema = z.enum(["yellow", "pink", "blue", "green"]);
const langSchema = z.enum(["en", "bn"]);

const createSchema = z.object({
  chapterId: z.string().min(1).max(160),
  lang: langSchema.default("en"),
  quote: z.string().min(1).max(1000),
  prefix: z.string().max(120).default(""),
  suffix: z.string().max(120).default(""),
  color: colorSchema.default("yellow"),
  note: z.string().max(5000).optional(),
});

const patchSchema = z
  .object({
    id: z.string().min(1).max(120),
    color: colorSchema.optional(),
    note: z.string().max(5000).optional(),
  })
  .refine((v) => v.color !== undefined || v.note !== undefined, {
    message: "Nothing to update",
  });

async function getAuthedUserId(): Promise<string | null> {
  const session: Session | null = await auth();
  return (session?.user as { id?: string } | undefined)?.id ?? null;
}

export async function GET(req: Request) {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ highlights: [] }, { headers: { "Cache-Control": "no-store" } });
  }
  const url = new URL(req.url);
  if (url.searchParams.get("all") === "1") {
    try {
      const [rows, modules, chapters] = await Promise.all([
        listAllUserHighlights(userId),
        getLearningModules({ includeDrafts: false }).catch(() => []),
        getLearningChapters({ includeDrafts: false }).catch(() => []),
      ]);
      const modMap = new Map(modules.map((m) => [m.id, m]));
      const chMap = new Map(chapters.map((c) => [c.id, c]));
      const highlights = rows.map((h) => {
        const ch = chMap.get(h.chapterId);
        const mod = ch ? modMap.get(ch.moduleId) : undefined;
        return {
          ...h,
          chapterTitle: ch?.title || h.chapterId,
          chapterNumber: ch?.chapterNumber ?? null,
          moduleTitle: mod?.title || "",
          href: ch && mod ? `/learn/${mod.slug}/${ch.slug}` : null,
        };
      });
      return NextResponse.json(
        { highlights },
        { headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      console.error("[api/learn/highlights GET all]", err);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }
  }
  const chapterId = url.searchParams.get("chapterId")?.trim() || "";
  const rawLang = url.searchParams.get("lang");
  const lang = rawLang === "bn" ? "bn" : "en";
  if (!chapterId) {
    return NextResponse.json({ error: "chapterId is required" }, { status: 400 });
  }
  try {
    const highlights = await listUserHighlights(userId, chapterId, lang);
    return NextResponse.json(
      { highlights },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/learn/highlights GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Please sign in to save highlights." }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid highlight data" }, { status: 400 });
  }
  try {
    const highlight = await createUserHighlight(userId, parsed.data);
    return NextResponse.json({ highlight }, { status: 201 });
  } catch (err) {
    console.error("[api/learn/highlights POST]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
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
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update data" }, { status: 400 });
  }
  try {
    const highlight = await updateUserHighlight(userId, parsed.data.id, {
      color: parsed.data.color,
      note: parsed.data.note,
    });
    if (!highlight) {
      return NextResponse.json({ error: "Highlight not found" }, { status: 404 });
    }
    return NextResponse.json({ highlight });
  } catch (err) {
    console.error("[api/learn/highlights PATCH]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(req.url);
  const id = url.searchParams.get("id")?.trim() || "";
  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }
  try {
    const removed = await deleteUserHighlight(userId, id);
    if (!removed) {
      return NextResponse.json({ error: "Highlight not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/learn/highlights DELETE]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
