import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { findAuthorInList } from "@/lib/authors";
import {
  deleteArticleById,
  getArticleByIdOrSlug,
  getArticleBySlug,
  getAuthors,
  patchArticle,
} from "@/lib/db";
import {
  estimateReadTimeFromText,
  htmlToPlainText,
  sanitizeRichHtml,
} from "@/lib/html-sanitize";
import type { NewsCategory } from "@/lib/types";
import { slugify } from "@/lib/utils";

const PatchArticleSchema = z.object({
  status: z.enum(["published", "draft", "flagged", "rejected"]).optional(),
  featured: z.boolean().optional(),
  slug: z.string().min(2).max(180).optional(),
  title: z.string().min(5).max(180).optional(),
  subtitle: z.string().max(320).optional(),
  summary: z.string().max(1000).optional(),
  category: z
    .enum(["Markets", "Stocks", "Commodities", "Currencies", "Crypto", "Economy", "Analysis"])
    .optional(),
  categories: z
    .array(
      z.enum(["Markets", "Stocks", "Commodities", "Currencies", "Crypto", "Economy", "Analysis"])
    )
    .max(7)
    .optional(),
  tags: z.array(z.string().min(1).max(60)).max(12).optional(),
  tickers: z.array(z.string().min(1).max(20)).max(12).optional(),
  keyTakeaways: z.array(z.string().min(1).max(300)).max(8).optional(),
  bodyHtml: z.string().optional(),
  whatToWatch: z.string().max(800).optional(),
  imageUrl: z.string().max(500).optional(),
  imageAlt: z.string().max(240).optional(),
  authorSlug: z.string().max(80).optional(),
  seoTitle: z.string().max(180).optional(),
  seoDescription: z.string().max(320).optional(),
  sentiment: z.enum(["bullish", "bearish", "neutral"]).optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const article = await getArticleByIdOrSlug(id);
  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = PatchArticleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const patch: Parameters<typeof patchArticle>[1] = {
    ...(input.status !== undefined ? { status: input.status } : {}),
    ...(input.featured !== undefined ? { featured: input.featured } : {}),
    ...(input.title !== undefined ? { title: input.title.trim() } : {}),
    ...(input.subtitle !== undefined ? { subtitle: input.subtitle.trim() } : {}),
    ...(input.summary !== undefined ? { summary: input.summary.trim() } : {}),
    ...(input.category !== undefined ? { category: input.category } : {}),
    ...(input.tags !== undefined ? { tags: input.tags.map((t) => t.trim()).filter(Boolean) } : {}),
    ...(input.tickers !== undefined
      ? { tickers: input.tickers.map((t) => t.trim().toUpperCase()).filter(Boolean) }
      : {}),
    ...(input.keyTakeaways !== undefined
      ? { keyTakeaways: input.keyTakeaways.map((k) => k.trim()).filter(Boolean) }
      : {}),
    ...(input.whatToWatch !== undefined ? { whatToWatch: input.whatToWatch.trim() } : {}),
    ...(input.imageUrl !== undefined && input.imageUrl.trim()
      ? { imageUrl: input.imageUrl.trim() }
      : {}),
    ...(input.imageAlt !== undefined ? { imageAlt: input.imageAlt.trim() } : {}),
    ...(input.seoTitle !== undefined ? { seoTitle: input.seoTitle.trim() } : {}),
    ...(input.seoDescription !== undefined
      ? { seoDescription: input.seoDescription.trim() }
      : {}),
    ...(input.sentiment !== undefined ? { sentiment: input.sentiment } : {}),
  };

  if (input.slug !== undefined) {
    const cleanSlug = slugify(input.slug);
    if (!cleanSlug) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }
    const existingBySlug = await getArticleBySlug(cleanSlug);
    if (existingBySlug && existingBySlug.id !== id) {
      return NextResponse.json(
        { error: "Another article already uses this slug." },
        { status: 409 }
      );
    }
    patch.slug = cleanSlug;
  }

  if (input.bodyHtml !== undefined) {
    const cleanHtml = sanitizeRichHtml(input.bodyHtml);
    patch.bodyHtml = cleanHtml;
    const plain = htmlToPlainText(cleanHtml);
    patch.readTimeMinutes = estimateReadTimeFromText(`${input.summary ?? ""} ${plain}`);
  }

  if (input.authorSlug !== undefined && input.authorSlug.trim()) {
    const dbAuthors = await getAuthors();
    const author = findAuthorInList(dbAuthors, input.authorSlug.trim());
    if (author) {
      patch.authorLabel = author.name;
      patch.authorSlug = author.slug;
      patch.authorRole = author.role;
      patch.authorBio = author.bio;
      patch.authorLocation = author.location;
      patch.authorAvatarInitials = author.avatarInitials;
      patch.authorAvatarColor = author.avatarColor;
    }
  }

  if (input.categories !== undefined || input.category !== undefined) {
    const existing = await getArticleByIdOrSlug(id);
    if (!existing) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    const primaryCat: NewsCategory = input.category ?? existing.category;
    const baseList = input.categories ?? existing.categories ?? [existing.category];
    const normalized = Array.from(
      new Set<NewsCategory>([primaryCat, ...baseList])
    );
    patch.category = primaryCat;
    patch.categories = normalized;
  }

  const updated = await patchArticle(id, patch);
  if (!updated) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  return NextResponse.json({ article: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  const deleted = await deleteArticleById(id);
  if (!deleted) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
