import { NextResponse } from "next/server";
import { z } from "zod";
import {
  generateArticleFromPromptWithLlm,
  generateCmsPageWithLlm,
} from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { pickAuthorFromList } from "@/lib/authors";
import { saveEditorialSvgCover } from "@/lib/cover";
import {
  createArticle,
  createSitePage,
  getArticleBySlug,
  getAuthors,
  getSettings,
  getSitePageBySlug,
} from "@/lib/db";
import {
  countWordsInHtml,
  estimateReadTimeFromText,
  htmlToPlainText,
  sanitizeRichHtml,
} from "@/lib/html-sanitize";
import type { Article } from "@/lib/types";
import { createId, slugify } from "@/lib/utils";

export const maxDuration = 60;

const AiCreateSchema = z.object({
  prompt: z.string().trim().min(6, "Describe what you want to create.").max(2500),
  target: z.enum(["auto", "article", "page"]).optional().default("auto"),
  includeImages: z.boolean().optional().default(true),
  includeLiveStocks: z.boolean().optional().default(false),
});

function detectIntent(prompt: string): "article" | "page" {
  const s = prompt.toLowerCase();
  if (/\b(create|make|build|write|generate)\s+(?:a\s+|an\s+|new\s+)?page\b/.test(s)) {
    return "page";
  }
  if (/\b(about us|privacy policy|disclaimer|terms|editorial policy|contact page|landing page|faq page|glossary|directory|static page)\b/.test(s)) {
    return "page";
  }
  if (/\b(create|make|write|generate|draft)\s+(?:a\s+|an\s+|new\s+)?(article|news|story|report|analysis|blog post|post)\b/.test(s)) {
    return "article";
  }
  if (/\b(page|guide|comparison page|side by side)\b/.test(s) && !/\b(article|news|story)\b/.test(s)) {
    return "page";
  }
  return "article";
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

  const parsed = AiCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  const { prompt, target, includeImages, includeLiveStocks } = parsed.data;
  const kind = target === "auto" ? detectIntent(prompt) : target;

  try {
    const settings = await getSettings();

    if (kind === "page") {
      const gen = await generateCmsPageWithLlm({
        prompt,
        includeCoverImage: includeImages,
        includeLiveStocks,
        settings,
      });
      const baseSlug = slugify(gen.slug || gen.title) || createId("page");
      let slug = baseSlug;
      let i = 2;
      while (await getSitePageBySlug(slug, { includeDrafts: true })) {
        slug = `${baseSlug}-${i++}`;
      }
      const saved = await createSitePage({
        id: createId("page"),
        slug,
        title: gen.title,
        subtitle: gen.subtitle,
        contentHtml: sanitizeRichHtml(gen.contentHtml),
        seoTitle: gen.seoTitle || gen.title,
        seoDescription: gen.seoDescription || gen.subtitle,
        status: "draft",
        showInFooter: false,
        isSystem: false,
        sortOrder: 50,
      });
      return NextResponse.json({
        kind: "page",
        page: saved,
        providerUsed: gen.providerUsed,
      });
    }

    // Article flow
    const gen = await generateArticleFromPromptWithLlm({
      prompt,
      includeImages,
      includeLiveStocks,
      settings,
    });
    const baseSlug = slugify(gen.slug || gen.title) || createId("article");
    let slug = baseSlug;
    let i = 2;
    while (await getArticleBySlug(slug)) {
      slug = `${baseSlug}-${i++}`;
    }

    const cleanHtml = sanitizeRichHtml(gen.bodyHtml);
    const plain = htmlToPlainText(cleanHtml);
    const dbAuthors = await getAuthors();
    const author = pickAuthorFromList(dbAuthors, {
      category: gen.category,
      title: gen.title,
      summary: gen.summary,
    });

    const imageUrl =
      gen.imageUrl ||
      (await saveEditorialSvgCover({
        slug,
        title: gen.title,
        category: gen.category,
        tickers: gen.tickers,
        sentiment: gen.sentiment,
      }));

    const nowIso = new Date().toISOString();
    const article: Article = {
      id: createId("art"),
      slug,
      title: gen.title,
      subtitle: gen.subtitle,
      category: gen.category,
      categories: [gen.category],
      tags: gen.tags,
      tickers: gen.tickers,
      summary: gen.summary,
      keyTakeaways: gen.keyTakeaways,
      sections: [],
      bodyHtml: cleanHtml,
      whatToWatch: gen.whatToWatch,
      imageUrl,
      imageAlt: gen.imageAlt,
      imagePrompt: "",
      imageProviderUsed: gen.imageUrl ? "stock_photos" : "editorial-svg",
      textProviderUsed: gen.providerUsed,
      sources: [],
      quality: {
        qualityScore: 100,
        originalityScore: 100,
        wordCount: countWordsInHtml(cleanHtml),
        sourceCount: 0,
        hasPrimarySource: true,
        ngramOverlapPercent: 0,
        passedGate: true,
        flags: [],
      },
      status: "draft",
      featured: false,
      readTimeMinutes: estimateReadTimeFromText(`${gen.summary} ${plain}`),
      sentiment: gen.sentiment,
      authorLabel: author.name,
      authorSlug: author.slug,
      authorRole: author.role,
      authorBio: author.bio,
      authorLocation: author.location,
      authorAvatarInitials: author.avatarInitials,
      authorAvatarColor: author.avatarColor,
      seoTitle: gen.seoTitle || gen.title,
      seoDescription: gen.seoDescription || gen.summary.slice(0, 160),
      createdAt: nowIso,
      updatedAt: nowIso,
      publishedAt: null,
    };

    const saved = await createArticle(article);
    return NextResponse.json({
      kind: "article",
      article: saved,
      providerUsed: gen.providerUsed,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "AI generation failed" },
      { status: 500 }
    );
  }
}
