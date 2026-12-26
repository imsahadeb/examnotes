import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { getArticleByIdOrSlug, patchArticle } from "@/lib/db";
import { fetchUniqueStockCover } from "@/lib/stock-photos";

const BodySchema = z.object({
  query: z.string().max(120).optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  const article = await getArticleByIdOrSlug(id);
  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  let customQuery: string | undefined;
  try {
    const body = await request.json();
    const parsed = BodySchema.safeParse(body);
    if (parsed.success) customQuery = parsed.data.query?.trim() || undefined;
  } catch {
    // Empty body is valid
  }

  const stock = await fetchUniqueStockCover({
    slug: article.slug,
    title: article.title,
    category: article.category,
    customQuery,
    extraExcludeKeys: [article.stockPhotoId ?? "", article.imageUrl],
  });

  if (!stock) {
    return NextResponse.json(
      {
        error:
          "No unused stock photo found (or Unsplash/Pixabay API key is missing). Add UNSPLASH_ACCESS_KEY or try another keyword.",
      },
      { status: 404 }
    );
  }

  const updated = await patchArticle(article.id, {
    imageUrl: stock.url,
    imageAlt: stock.altText || article.title,
    imageProviderUsed: stock.providerUsed,
    stockPhotoId: stock.stockPhotoId,
    imageCreditName: stock.imageCreditName,
    imageCreditUrl: stock.imageCreditUrl,
    imageSourceName: stock.imageSourceName,
    imageSourceUrl: stock.imageSourceUrl,
  });

  return NextResponse.json({ article: updated, photo: stock });
}
