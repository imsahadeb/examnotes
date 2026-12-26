import { NEWS_CATEGORIES, type NewsCategory } from "./types";

const SLUG_TO_CATEGORY = new Map<string, NewsCategory>(
  NEWS_CATEGORIES.map((cat) => [cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), cat])
);

export function categoryToSlug(category: string | null | undefined): string {
  const cleaned = (category || "markets")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "markets";
}

export function slugToCategory(slug: string | null | undefined): NewsCategory | null {
  if (!slug) return null;
  const key = decodeURIComponent(slug).toLowerCase().trim();
  return SLUG_TO_CATEGORY.get(key) ?? null;
}

export function getCategoryPath(category: string | null | undefined): string {
  return `/category/${categoryToSlug(category)}`;
}

export function getArticlePath(
  category: string | null | undefined,
  slug: string
): string {
  return `/article/${categoryToSlug(category)}/${encodeURIComponent(slug)}`;
}

/**
 * Extracts article slug from both legacy (`/articles/:slug`) and canonical
 * (`/article/:category/:slug`) paths so view counts stay unified.
 */
export function extractArticleSlugFromPath(pathname: string): string | null {
  const clean = pathname.split("?")[0].replace(/\/+$/, "");
  const legacy = clean.match(/^\/articles\/([^/]+)$/);
  if (legacy) {
    try {
      return decodeURIComponent(legacy[1]);
    } catch {
      return legacy[1];
    }
  }
  const canonical = clean.match(/^\/article\/[^/]+\/([^/]+)$/);
  if (canonical) {
    try {
      return decodeURIComponent(canonical[1]);
    } catch {
      return canonical[1];
    }
  }
  return null;
}
