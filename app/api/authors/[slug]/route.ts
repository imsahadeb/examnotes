import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  deleteAuthorBySlug,
  getAuthorBySlug,
  getPublishedArticles,
  patchAuthor,
} from "@/lib/db";

const CategoryEnum = z.enum([
  "Markets",
  "Stocks",
  "Commodities",
  "Currencies",
  "Crypto",
  "Economy",
  "Analysis",
]);

const PatchAuthorSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  role: z.string().min(2).max(100).optional(),
  bio: z.string().min(10).max(600).optional(),
  location: z.string().min(2).max(80).optional(),
  categories: z.array(CategoryEnum).min(1).max(7).optional(),
  keywords: z.array(z.string().min(1).max(40)).max(30).optional(),
  avatarInitials: z.string().min(1).max(3).optional(),
  avatarColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const author = await getAuthorBySlug(slug);
  if (!author) {
    return NextResponse.json({ error: "Author not found" }, { status: 404 });
  }
  const published = await getPublishedArticles();
  const articles = published.filter(
    (a) =>
      a.authorSlug === author.slug ||
      a.authorLabel?.toLowerCase() === author.name.toLowerCase()
  );
  return NextResponse.json({ author, articles });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { slug } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = PatchAuthorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updated = await patchAuthor(slug, {
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.role !== undefined ? { role: input.role.trim() } : {}),
    ...(input.bio !== undefined ? { bio: input.bio.trim() } : {}),
    ...(input.location !== undefined ? { location: input.location.trim() } : {}),
    ...(input.categories !== undefined
      ? { categories: Array.from(new Set(input.categories)) }
      : {}),
    ...(input.keywords !== undefined
      ? {
          keywords: input.keywords
            .map((k) => k.trim().toLowerCase())
            .filter(Boolean),
        }
      : {}),
    ...(input.avatarInitials !== undefined
      ? { avatarInitials: input.avatarInitials.trim().toUpperCase() }
      : {}),
    ...(input.avatarColor !== undefined ? { avatarColor: input.avatarColor } : {}),
  });

  if (!updated) {
    return NextResponse.json({ error: "Author not found" }, { status: 404 });
  }
  return NextResponse.json({ author: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { slug } = await context.params;
  const deleted = await deleteAuthorBySlug(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Author not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
