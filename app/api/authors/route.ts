import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  createAuthor,
  getAuthorBySlug,
  getAuthors,
  getPublishedArticles,
} from "@/lib/db";
import { slugify } from "@/lib/utils";

const CategoryEnum = z.enum([
  "Markets",
  "Stocks",
  "Commodities",
  "Currencies",
  "Crypto",
  "Economy",
  "Analysis",
]);

const CreateAuthorSchema = z.object({
  name: z.string().min(2).max(80),
  slug: z.string().max(80).optional(),
  role: z.string().min(2).max(100),
  bio: z.string().min(10).max(600),
  location: z.string().min(2).max(80),
  categories: z.array(CategoryEnum).min(1).max(7),
  keywords: z.array(z.string().min(1).max(40)).max(30).optional().default([]),
  avatarInitials: z.string().min(1).max(3).optional(),
  avatarColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional()
    .default("#1e3a8a"),
});

function buildInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "MD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export async function GET() {
  const [authors, published] = await Promise.all([
    getAuthors(),
    getPublishedArticles(),
  ]);

  const counts = new Map<string, number>();
  for (const art of published) {
    const key = (art.authorSlug || art.authorLabel || "").toLowerCase().trim();
    if (!key) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const enriched = authors.map((a) => ({
    ...a,
    articleCount:
      (counts.get(a.slug.toLowerCase()) ?? 0) +
      (counts.get(a.name.toLowerCase()) ?? 0),
  }));

  return NextResponse.json({ authors: enriched });
}

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = CreateAuthorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const slug = slugify(input.slug?.trim() || input.name);
  if (!slug) {
    return NextResponse.json({ error: "Invalid author slug." }, { status: 400 });
  }

  const existing = await getAuthorBySlug(slug);
  if (existing) {
    return NextResponse.json(
      { error: `An author with slug "${slug}" already exists.` },
      { status: 409 }
    );
  }

  try {
    const author = await createAuthor({
      slug,
      name: input.name.trim(),
      role: input.role.trim(),
      bio: input.bio.trim(),
      location: input.location.trim(),
      categories: Array.from(new Set(input.categories)),
      keywords: input.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean),
      avatarInitials: (input.avatarInitials?.trim() || buildInitials(input.name)).toUpperCase(),
      avatarColor: input.avatarColor,
    });
    return NextResponse.json({ author: { ...author, articleCount: 0 } }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create author" },
      { status: 500 }
    );
  }
}
