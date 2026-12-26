"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Image as ImageIcon, Loader2, Save, Send } from "lucide-react";
import { RichTextEditor } from "@/components/RichTextEditor";
import type {
  Article,
  ArticleStatus,
  AuthorProfile,
  NewsCategory,
  PageStatus,
  SitePage,
} from "@/lib/types";
import { getPublicPagePath } from "@/lib/default-pages";
import { categoryToSlug, getArticlePath } from "@/lib/routes";
import { sectionsToHtml } from "@/lib/html-utils";
import { NEWS_CATEGORIES } from "@/lib/types";
import { cn, slugify } from "@/lib/utils";

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15";

const LABEL_CLASS = "block text-[13.5px] font-medium text-[#374151]";

/* ==================== ARTICLE EDITOR ==================== */

interface ArticleEditorPanelProps {
  article: Article | null; // null = create new
  authors: AuthorProfile[];
  authHeaders: () => HeadersInit;
  onCancel: () => void;
  onSaved: (article: Article, isNew: boolean) => void;
  onError: (msg: string) => void;
}

export function ArticleEditorPanel({
  article,
  authors,
  authHeaders,
  onCancel,
  onSaved,
  onError,
}: ArticleEditorPanelProps) {
  const isNew = !article;
  const initialBody = article
    ? article.bodyHtml?.trim()
      ? article.bodyHtml
      : sectionsToHtml(article.sections)
    : "";

  const [title, setTitle] = useState(article?.title ?? "");
  const [subtitle, setSubtitle] = useState(article?.subtitle ?? "");
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(!isNew);
  const [category, setCategory] = useState<NewsCategory>(
    article?.category ?? "Markets"
  );
  const [categories, setCategories] = useState<NewsCategory[]>(() => {
    const initial = article?.categories?.length
      ? article.categories
      : [article?.category ?? "Markets"];
    return Array.from(new Set<NewsCategory>([article?.category ?? "Markets", ...initial]));
  });
  const [authorSlug, setAuthorSlug] = useState(
    article?.authorSlug ?? authors[0]?.slug ?? ""
  );
  const [sentiment, setSentiment] = useState<"bullish" | "bearish" | "neutral">(
    article?.sentiment ?? "neutral"
  );
  const [status, setStatus] = useState<ArticleStatus>(article?.status ?? "draft");
  const [featured, setFeatured] = useState(article?.featured ?? false);
  const [summary, setSummary] = useState(article?.summary ?? "");
  const [keyTakeawaysText, setKeyTakeawaysText] = useState(
    (article?.keyTakeaways ?? []).join("\n")
  );
  const [bodyHtml, setBodyHtml] = useState(initialBody);
  const [whatToWatch, setWhatToWatch] = useState(article?.whatToWatch ?? "");
  const [imageUrl, setImageUrl] = useState(article?.imageUrl ?? "");
  const [imageAlt, setImageAlt] = useState(article?.imageAlt ?? "");
  const [imageCreditName, setImageCreditName] = useState(
    article?.imageCreditName ?? ""
  );
  const [imageSourceName, setImageSourceName] = useState(
    article?.imageSourceName ?? ""
  );
  const [stockQuery, setStockQuery] = useState("");
  const [fetchingStock, setFetchingStock] = useState(false);
  const [tagsText, setTagsText] = useState((article?.tags ?? []).join(", "));
  const [tickersText, setTickersText] = useState(
    (article?.tickers ?? []).join(", ")
  );
  const [seoTitle, setSeoTitle] = useState(article?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    article?.seoDescription ?? ""
  );
  const [saving, setSaving] = useState(false);

  async function handleFetchStockCover() {
    if (!article) return;
    setFetchingStock(true);
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(article.id)}/cover`,
        {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ query: stockQuery.trim() || undefined }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not fetch stock photo");
      const updated = data.article as Article;
      setImageUrl(updated.imageUrl);
      setImageAlt(updated.imageAlt);
      setImageCreditName(updated.imageCreditName ?? "");
      setImageSourceName(updated.imageSourceName ?? "");
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not fetch stock photo.");
    } finally {
      setFetchingStock(false);
    }
  }

  async function save(targetStatus?: ArticleStatus) {
    if (title.trim().length < 5) {
      onError("Title must be at least 5 characters.");
      return;
    }
    const finalStatus = targetStatus ?? status;
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        subtitle: subtitle.trim(),
        slug: (slug.trim() || slugify(title)).trim(),
        category,
        categories: Array.from(new Set<NewsCategory>([category, ...categories])),
        authorSlug,
        sentiment,
        status: finalStatus,
        featured,
        summary: summary.trim(),
        keyTakeaways: keyTakeawaysText
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        bodyHtml,
        whatToWatch: whatToWatch.trim(),
        imageUrl: imageUrl.trim(),
        imageAlt: imageAlt.trim() || title.trim(),
        tags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        tickers: tickersText
          .split(",")
          .map((t) => t.trim().toUpperCase())
          .filter(Boolean),
        seoTitle: seoTitle.trim() || title.trim(),
        seoDescription: seoDescription.trim() || summary.trim().slice(0, 160),
      };

      const res = await fetch(
        isNew ? "/api/articles" : `/api/articles/${encodeURIComponent(article.id)}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed saving article");
      onSaved(data.article as Article, isNew);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not save article.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Sticky action header */}
      <div
        className={cn(
          CARD_CLASS,
          "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
        )}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13.5px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <span className="text-[15px] font-semibold text-[#111827]">
            {isNew ? "Create New Article" : "Edit Live Article"}
          </span>
          {!isNew && article.slug && (
            <Link
              href={getArticlePath(category, article.slug)}
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full bg-[#e8f0ff] px-3 py-1 text-[12.5px] font-medium text-[#487fff] hover:bg-[#d9e7ff]"
            >
              View Live
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void save()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[14px] font-medium text-[#111827] hover:bg-[#f5f6fa] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Changes
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void save("published")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            Save &amp; Publish
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Main content column */}
        <div className="space-y-5 lg:col-span-8">
          <div className={cn(CARD_CLASS, "p-6 space-y-4")}>
            <div>
              <label className={LABEL_CLASS}>Headline *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  const val = e.target.value;
                  setTitle(val);
                  if (!slugEdited) setSlug(slugify(val));
                }}
                placeholder="Write a clear, authoritative headline..."
                className={cn(INPUT_CLASS, "text-[16px] font-medium")}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Subtitle / Deck</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Short supporting line displayed under the headline"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Lead Summary</label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Opening summary paragraph (also used on homepage cards and previews)"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Article Body *</label>
              <div className="mt-1.5">
                <RichTextEditor
                  value={bodyHtml}
                  onChange={setBodyHtml}
                  placeholder="Write or paste formatted article content..."
                  minHeightClass="min-h-[420px]"
                />
              </div>
              {!isNew && !article.bodyHtml && article.sections.length > 0 && (
                <p className="mt-2 text-[12.5px] text-[#6b7280]">
                  Loaded from the generated sections. Once you save, this formatted rich text becomes the live article body.
                </p>
              )}
            </div>

            <div>
              <label className={LABEL_CLASS}>Key Points (one bullet per line)</label>
              <textarea
                rows={3}
                value={keyTakeawaysText}
                onChange={(e) => setKeyTakeawaysText(e.target.value)}
                placeholder={"First key takeaway...\nSecond key takeaway...\nThird key takeaway..."}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>What to Watch Next</label>
              <textarea
                rows={2}
                value={whatToWatch}
                onChange={(e) => setWhatToWatch(e.target.value)}
                placeholder="Upcoming catalysts, filings, or macro events to track..."
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>

        {/* Metadata sidebar column */}
        <div className="space-y-5 lg:col-span-4">
          <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
            <h3 className="text-[14.5px] font-semibold text-[#111827]">
              Publishing Details
            </h3>

            <div>
              <label className={LABEL_CLASS}>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                className={INPUT_CLASS}
              >
                <option value="published">Published Live</option>
                <option value="draft">Draft Queue</option>
                <option value="flagged">Flagged</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className={LABEL_CLASS}>URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="article-url-slug"
                className={cn(INPUT_CLASS, "font-mono text-[13px]")}
              />
              <p className="mt-1 text-[12px] text-[#6b7280] truncate">
                /article/{categoryToSlug(category)}/{slug || "..."}
              </p>
            </div>

            <div>
              <label className={LABEL_CLASS}>Primary Category</label>
              <select
                value={category}
                onChange={(e) => {
                  const next = e.target.value as NewsCategory;
                  setCategory(next);
                  setCategories((prev) =>
                    Array.from(new Set<NewsCategory>([next, ...prev]))
                  );
                }}
                className={INPUT_CLASS}
              >
                {NEWS_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <p className="mt-2.5 text-[12.5px] font-medium text-[#374151]">
                Show in Categories ({categories.length} selected)
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {NEWS_CATEGORIES.map((c) => {
                  const isPrimary = c === category;
                  const checked = isPrimary || categories.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        if (isPrimary) return;
                        setCategories((prev) =>
                          prev.includes(c)
                            ? prev.filter((item) => item !== c)
                            : [...prev, c]
                        );
                      }}
                      title={
                        isPrimary
                          ? "Primary category (always included)"
                          : checked
                          ? `Remove from ${c}`
                          : `Also show in ${c}`
                      }
                      className={cn(
                        "rounded-full border px-3 py-1 text-[12.5px] font-medium transition",
                        isPrimary
                          ? "border-[#487fff] bg-[#487fff] text-white cursor-default"
                          : checked
                          ? "border-[#487fff] bg-[#e8f0ff] text-[#1d4ed8]"
                          : "border-[#d1d5db] bg-white text-[#4b5563] hover:border-[#9ca3af]"
                      )}
                    >
                      {checked ? "✓ " : "+ "}
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={LABEL_CLASS}>Author</label>
              <select
                value={authorSlug}
                onChange={(e) => setAuthorSlug(e.target.value)}
                className={INPUT_CLASS}
              >
                {authors.map((a) => (
                  <option key={a.slug} value={a.slug}>
                    {a.name} — {a.location}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={LABEL_CLASS}>Sentiment</label>
              <select
                value={sentiment}
                onChange={(e) =>
                  setSentiment(e.target.value as "bullish" | "bearish" | "neutral")
                }
                className={INPUT_CLASS}
              >
                <option value="neutral">Neutral</option>
                <option value="bullish">Bullish</option>
                <option value="bearish">Bearish</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 pt-1 text-[14px] text-[#374151]">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
              />
              Feature as Lead Story on Homepage
            </label>
          </div>

          <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
            <h3 className="text-[14.5px] font-semibold text-[#111827]">
              Cover Image &amp; Tags
            </h3>
            {imageUrl.trim() && (
              <div className="overflow-hidden rounded-lg border border-[#ebeef3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={imageAlt || title || "Preview"}
                  className="aspect-[16/9] w-full object-cover"
                />
                {imageCreditName && imageSourceName && (
                  <div className="border-t border-[#ebeef3] bg-[#f8fafc] px-2.5 py-1 text-right text-[11px] text-[#6b7280]">
                    Photo by {imageCreditName} on {imageSourceName}
                  </div>
                )}
              </div>
            )}
            {!isNew && (
              <div className="rounded-lg border border-[#dbe4ff] bg-[#f0f5ff] p-3 space-y-2">
                <input
                  type="text"
                  value={stockQuery}
                  onChange={(e) => setStockQuery(e.target.value)}
                  placeholder="Optional photo keyword (e.g. gold bars, mumbai)"
                  className="w-full rounded-md border border-[#bfdbfe] bg-white px-2.5 py-1.5 text-[13px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={fetchingStock}
                  onClick={() => void handleFetchStockCover()}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#487fff] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
                >
                  {fetchingStock ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <ImageIcon className="h-3.5 w-3.5" />
                  )}
                  {fetchingStock ? "Searching..." : "Fetch Unique Stock Photo"}
                </button>
              </div>
            )}
            <div>
              <label className={LABEL_CLASS}>Cover Image URL</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Leave blank to auto-generate editorial cover"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Image Alt Text</label>
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Accessible description of the cover image"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Tickers (comma-separated)</label>
              <input
                type="text"
                value={tickersText}
                onChange={(e) => setTickersText(e.target.value)}
                placeholder="NIFTY, RELIANCE, SPX"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Tags (comma-separated)</label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="RBI, Banking, Inflation"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
            <h3 className="text-[14.5px] font-semibold text-[#111827]">SEO</h3>
            <div>
              <label className={LABEL_CLASS}>SEO Title</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Defaults to headline"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Meta Description</label>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Defaults to lead summary"
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== PAGE EDITOR ==================== */

interface PageEditorPanelProps {
  page: SitePage | null; // null = create new custom page
  authHeaders: () => HeadersInit;
  onCancel: () => void;
  onSaved: (page: SitePage, isNew: boolean) => void;
  onError: (msg: string) => void;
}

export function PageEditorPanel({
  page,
  authHeaders,
  onCancel,
  onSaved,
  onError,
}: PageEditorPanelProps) {
  const isNew = !page;
  const [title, setTitle] = useState(page?.title ?? "");
  const [slug, setSlug] = useState(page?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(!isNew);
  const [subtitle, setSubtitle] = useState(page?.subtitle ?? "");
  const [contentHtml, setContentHtml] = useState(page?.contentHtml ?? "");
  const [status, setStatus] = useState<PageStatus>(page?.status ?? "published");
  const [showInFooter, setShowInFooter] = useState(page?.showInFooter ?? true);
  const [sortOrder, setSortOrder] = useState(page?.sortOrder ?? 20);
  const [seoTitle, setSeoTitle] = useState(page?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    page?.seoDescription ?? ""
  );
  const [saving, setSaving] = useState(false);

  const previewPath = getPublicPagePath(slug || "your-page");

  async function save(targetStatus?: PageStatus) {
    if (title.trim().length < 2) {
      onError("Page title is required.");
      return;
    }
    const finalStatus = targetStatus ?? status;
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        ...(page?.isSystem ? {} : { slug: (slug.trim() || slugify(title)).trim() }),
        subtitle: subtitle.trim(),
        contentHtml,
        status: finalStatus,
        showInFooter,
        sortOrder: Number.isFinite(Number(sortOrder)) ? Number(sortOrder) : 50,
        seoTitle: seoTitle.trim() || title.trim(),
        seoDescription: seoDescription.trim() || subtitle.trim(),
      };
      const res = await fetch(
        isNew ? "/api/pages" : `/api/pages/${encodeURIComponent(page.id)}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed saving page");
      onSaved(data.page as SitePage, isNew);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not save page.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div
        className={cn(
          CARD_CLASS,
          "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
        )}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13.5px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <span className="text-[15px] font-semibold text-[#111827]">
            {isNew ? "Create New Page" : `Edit Page: ${page.title}`}
          </span>
          {!isNew && (
            <Link
              href={getPublicPagePath(page.slug)}
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full bg-[#e8f0ff] px-3 py-1 text-[12.5px] font-medium text-[#487fff] hover:bg-[#d9e7ff]"
            >
              View Live
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void save()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[14px] font-medium text-[#111827] hover:bg-[#f5f6fa] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Page
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void save("published")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            Save &amp; Publish
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className={cn(CARD_CLASS, "p-6 space-y-4")}>
            <div>
              <label className={LABEL_CLASS}>Page Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  const val = e.target.value;
                  setTitle(val);
                  if (!slugEdited && !page?.isSystem) setSlug(slugify(val));
                }}
                placeholder="e.g. Advertise With Us"
                className={cn(INPUT_CLASS, "text-[16px] font-medium")}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Subtitle</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Brief line shown directly under the page heading"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Page Content</label>
              <div className="mt-1.5">
                <RichTextEditor
                  value={contentHtml}
                  onChange={setContentHtml}
                  placeholder="Write formatted page sections, headings, lists, links, and images..."
                  minHeightClass="min-h-[420px]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
            <h3 className="text-[14.5px] font-semibold text-[#111827]">
              Page Settings
            </h3>

            <div>
              <label className={LABEL_CLASS}>URL Slug</label>
              <input
                type="text"
                disabled={Boolean(page?.isSystem)}
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="advertise-with-us"
                className={cn(
                  INPUT_CLASS,
                  "font-mono text-[13px]",
                  page?.isSystem && "bg-[#f5f6fa] text-[#6b7280] cursor-not-allowed"
                )}
              />
              <p className="mt-1 text-[12px] text-[#6b7280] truncate">
                Live URL: <span className="font-mono">{previewPath}</span>
              </p>
              {page?.isSystem && (
                <p className="mt-1 text-[11.5px] text-[#6b7280]">
                  Core site route slug is locked so existing links never break.
                </p>
              )}
            </div>

            <div>
              <label className={LABEL_CLASS}>Visibility</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PageStatus)}
                className={INPUT_CLASS}
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 pt-1 text-[14px] text-[#374151]">
              <input
                type="checkbox"
                checked={showInFooter}
                onChange={(e) => setShowInFooter(e.target.checked)}
                className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
              />
              Show link in Website Footer
            </label>

            <div>
              <label className={LABEL_CLASS}>Footer Sort Order</label>
              <input
                type="number"
                min={0}
                max={999}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
            <h3 className="text-[14.5px] font-semibold text-[#111827]">SEO</h3>
            <div>
              <label className={LABEL_CLASS}>SEO Title</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Defaults to page title"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Meta Description</label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Defaults to subtitle"
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
