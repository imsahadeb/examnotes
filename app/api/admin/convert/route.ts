import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { pickAuthorFromList } from "@/lib/authors";
import { saveEditorialSvgCover } from "@/lib/cover";
import {
  createArticle,
  createSitePage,
  getArticleByIdOrSlug,
  getArticleBySlug,
  getAuthors,
  getSitePageByIdOrSlug,
  getSitePageBySlug,
} from "@/lib/db";
import {
  countWordsInHtml,
  estimateReadTimeFromText,
  htmlToPlainText,
  sanitizeRichHtml,
} from "@/lib/html-sanitize";
import { sectionsToHtml } from "@/lib/html-utils";
import type { Article, NewsCategory } from "@/lib/types";
import { createId, slugify } from "@/lib/utils";

const ConvertSchema = z.object({
  direction: z.enum(["page_to_article", "article_to_page"]),
  id: z.string().min(1),
  category: z
    .enum([
      "Markets",
      "Stocks",
      "Commodities",
      "Currencies",
      "Crypto",
      "Economy",
      "Analysis",
    ])
    .optional()
    .default("Analysis"),
});

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = ConvertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid conversion request" }, { status: 400 });
  }

  const { direction, id, category } = parsed.data;

  try {
    if (direction === "page_to_article") {
      const page = await getSitePageByIdOrSlug(id);
      if (!page) {
        return NextResponse.json({ error: "Page not found" }, { status: 404 });
      }

      const baseSlug = slugify(page.slug || page.title) || createId("article");
      let slug = baseSlug;
      let i = 2;
      while (await getArticleBySlug(slug)) {
        slug = `${baseSlug}-${i++}`;
      }

      const cleanHtml = sanitizeRichHtml(page.contentHtml || `<p>${page.subtitle}</p>`);
      const plain = htmlToPlainText(cleanHtml);
      const summary =
        page.subtitle.trim() ||
        plain.slice(0, 220).trim() + (plain.length > 220 ? "…" : "");

      // Extract first embedded photo from the page if present
      const imgMatch = cleanHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
      const imageUrl =
        imgMatch?.[1] ||
        (await saveEditorialSvgCover({
          slug,
          title: page.title,
          category: category as NewsCategory,
          tickers: [],
          sentiment: "neutral",
        }));

      const dbAuthors = await getAuthors();
      const author = pickAuthorFromList(dbAuthors, {
        category: category as NewsCategory,
        title: page.title,
        summary,
      });

      const nowIso = new Date().toISOString();
      const article: Article = {
        id: createId("art"),
        slug,
        title: page.title,
        subtitle: page.subtitle || summary.slice(0, 160),
        category: category as NewsCategory,
        categories: [category as NewsCategory],
        tags: [category],
        tickers: [],
        summary,
        keyTakeaways: [],
        sections: [],
        bodyHtml: cleanHtml,
        whatToWatch: "",
        imageUrl,
        imageAlt: page.title,
        imagePrompt: "",
        imageProviderUsed: imgMatch ? "converted-from-page" : "editorial-svg",
        textProviderUsed: "converted-from-page",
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
        readTimeMinutes: estimateReadTimeFromText(`${summary} ${plain}`),
        sentiment: "neutral",
        authorLabel: author.name,
        authorSlug: author.slug,
        authorRole: author.role,
        authorBio: author.bio,
        authorLocation: author.location,
        authorAvatarInitials: author.avatarInitials,
        authorAvatarColor: author.avatarColor,
        seoTitle: page.seoTitle || page.title,
        seoDescription: page.seoDescription || summary.slice(0, 160),
        createdAt: nowIso,
        updatedAt: nowIso,
        publishedAt: null,
      };

      const saved = await createArticle(article);
      return NextResponse.json({ kind: "article", article: saved }, { status: 201 });
    }

    // article_to_page
    const art = await getArticleByIdOrSlug(id);
    if (!art) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    const baseSlug = slugify(art.slug || art.title) || createId("page");
    let slug = baseSlug;
    let i = 2;
    while (await getSitePageBySlug(slug, { includeDrafts: true })) {
      slug = `${baseSlug}-${i++}`;
    }

    const rawBody =
      art.bodyHtml && art.bodyHtml.trim()
        ? art.bodyHtml
        : sectionsToHtml(art.sections);
    const hasImg = /<img\b/i.test(rawBody);
    const heroHtml =
      art.imageUrl && !hasImg
        ? `<div class="ir-page-hero"><img src="${art.imageUrl.replace(
            /"/g,
            "&quot;"
          )}" alt="${(art.imageAlt || art.title).replace(/"/g, "&quot;")}" /></div>\n`
        : "";
    const contentHtml = sanitizeRichHtml(`${heroHtml}${rawBody}`);

    const saved = await createSitePage({
      id: createId("page"),
      slug,
      title: art.title,
      subtitle: art.subtitle || art.summary.slice(0, 200),
      contentHtml,
      seoTitle: art.seoTitle || art.title,
      seoDescription: art.seoDescription || art.summary.slice(0, 160),
      status: "draft",
      showInFooter: false,
      isSystem: false,
      sortOrder: 50,
    });

    return NextResponse.json({ kind: "page", page: saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Conversion failed" },
      { status: 500 }
    );
  }
}
