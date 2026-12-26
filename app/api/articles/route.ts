import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { findAuthorInList, pickAuthorFromList } from "@/lib/authors";
import { saveEditorialSvgCover } from "@/lib/cover";
import {
  createArticle,
  getArticleBySlug,
  getArticles,
  getAuthors,
  getPublishedArticlesPaginated,
} from "@/lib/db";
import {
  countWordsInHtml,
  estimateReadTimeFromText,
  htmlToPlainText,
  sanitizeRichHtml,
} from "@/lib/html-sanitize";
import type { Article, NewsCategory } from "@/lib/types";
import { createId, slugify } from "@/lib/utils";

const CreateArticleSchema = z.object({
  title: z.string().min(5).max(180),
  subtitle: z.string().max(320).optional().default(""),
  slug: z.string().max(180).optional(),
  category: z.enum([
    "Markets",
    "Stocks",
    "Commodities",
    "Currencies",
    "Crypto",
    "Economy",
    "Analysis",
  ]),
  categories: z
    .array(
      z.enum([
        "Markets",
        "Stocks",
        "Commodities",
        "Currencies",
        "Crypto",
        "Economy",
        "Analysis",
      ])
    )
    .max(7)
    .optional(),
  summary: z.string().max(1000).optional().default(""),
  bodyHtml: z.string().min(10, "Article content is required"),
  keyTakeaways: z.array(z.string().min(1).max(300)).max(8).optional().default([]),
  whatToWatch: z.string().max(800).optional().default(""),
  tags: z.array(z.string().min(1).max(60)).max(12).optional().default([]),
  tickers: z.array(z.string().min(1).max(20)).max(12).optional().default([]),
  imageUrl: z.string().max(500).optional().default(""),
  imageAlt: z.string().max(240).optional().default(""),
  authorSlug: z.string().max(80).optional(),
  seoTitle: z.string().max(180).optional().default(""),
  seoDescription: z.string().max(320).optional().default(""),
  sentiment: z.enum(["bullish", "bearish", "neutral"]).optional().default("neutral"),
  status: z.enum(["published", "draft", "flagged", "rejected"]).optional().default("draft"),
  featured: z.boolean().optional().default(false),
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const includeAll = url.searchParams.get("scope") === "admin";
  if (includeAll) {
    const denied = await checkAdminAuth(request);
    if (denied) return denied;
  }

  const category = url.searchParams.get("category") ?? undefined;
  const status = url.searchParams.get("status") ?? undefined;
  const query = url.searchParams.get("q") ?? undefined;
  const pageParam = Number(url.searchParams.get("page") || "1");
  const limitParam = Number(url.searchParams.get("limit") || (includeAll ? "200" : "30"));

  if (!includeAll) {
    const paginated = await getPublishedArticlesPaginated({
      category,
      query,
      page: Number.isFinite(pageParam) ? pageParam : 1,
      limit: Number.isFinite(limitParam) ? limitParam : 30,
    });
    return NextResponse.json(paginated, {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
      },
    });
  }

  const items = await getArticles({ includeAll, category, status, query });
  return NextResponse.json({ articles: items, total: items.length });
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

  const parsed = CreateArticleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const cleanHtml = sanitizeRichHtml(data.bodyHtml);
  const plainText = htmlToPlainText(cleanHtml);
  if (plainText.length < 10) {
    return NextResponse.json(
      { error: "Article body cannot be empty." },
      { status: 400 }
    );
  }

  const baseSlug = slugify(data.slug?.trim() || data.title) || createId("article");
  let slug = baseSlug;
  let suffix = 2;
  while (await getArticleBySlug(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const dbAuthors = await getAuthors();
  const author =
    (data.authorSlug ? findAuthorInList(dbAuthors, data.authorSlug) : null) ??
    pickAuthorFromList(dbAuthors, {
      category: data.category,
      title: data.title,
      summary: data.summary || plainText.slice(0, 200),
    });

  let imageUrl = data.imageUrl.trim();
  let imageProviderUsed = "manual-url";
  if (!imageUrl) {
    imageUrl = await saveEditorialSvgCover({
      slug,
      title: data.title,
      category: data.category,
      tickers: data.tickers,
      sentiment: data.sentiment,
    });
    imageProviderUsed = "editorial-svg";
  }

  const nowIso = new Date().toISOString();
  const wordCount = countWordsInHtml(cleanHtml);
  const summary =
    data.summary.trim() ||
    plainText.slice(0, 240).trim() + (plainText.length > 240 ? "…" : "");

  const normalizedCategories: NewsCategory[] = Array.from(
    new Set<NewsCategory>([data.category, ...(data.categories ?? [])])
  );

  const article: Article = {
    id: createId("art"),
    slug,
    title: data.title.trim(),
    subtitle: data.subtitle.trim() || summary.slice(0, 160),
    category: data.category,
    categories: normalizedCategories,
    tags: data.tags.length > 0 ? data.tags : [data.category],
    tickers: data.tickers.map((t) => t.trim().toUpperCase()).filter(Boolean),
    summary,
    keyTakeaways: data.keyTakeaways.map((k) => k.trim()).filter(Boolean),
    sections: [],
    bodyHtml: cleanHtml,
    whatToWatch: data.whatToWatch.trim(),
    imageUrl,
    imageAlt: data.imageAlt.trim() || data.title.trim(),
    imagePrompt: "",
    imageProviderUsed,
    textProviderUsed: "manual-editor",
    sources: [],
    quality: {
      qualityScore: 100,
      originalityScore: 100,
      wordCount,
      sourceCount: 0,
      hasPrimarySource: true,
      ngramOverlapPercent: 0,
      passedGate: true,
      flags: [],
    },
    status: data.status,
    featured: data.featured,
    readTimeMinutes: estimateReadTimeFromText(`${summary} ${plainText}`),
    sentiment: data.sentiment,
    authorLabel: author.name,
    authorSlug: author.slug,
    authorRole: author.role,
    authorBio: author.bio,
    authorLocation: author.location,
    authorAvatarInitials: author.avatarInitials,
    authorAvatarColor: author.avatarColor,
    seoTitle: data.seoTitle.trim() || data.title.trim(),
    seoDescription: data.seoDescription.trim() || summary.slice(0, 160),
    createdAt: nowIso,
    updatedAt: nowIso,
    publishedAt: data.status === "published" ? nowIso : null,
  };

  try {
    const saved = await createArticle(article);
    return NextResponse.json({ article: saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create article" },
      { status: 500 }
    );
  }
}
