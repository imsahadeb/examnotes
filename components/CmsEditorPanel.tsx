"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Image as ImageIcon, Loader2, MessageSquare, Save, Send, Sparkles, Undo2 } from "lucide-react";
import { RichTextEditor } from "@/components/RichTextEditor";
import { broadcastNavUpdate } from "@/components/useNavItems";
import type {
  Article,
  ArticleStatus,
  AuthorProfile,
  NavItem,
  NavLocation,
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
  onConvertToPage?: (article: Article) => void;
  onError: (msg: string) => void;
}

export function ArticleEditorPanel({
  article,
  authors,
  authHeaders,
  onCancel,
  onSaved,
  onConvertToPage,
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
          {!isNew && onConvertToPage && (
            <button
              type="button"
              disabled={saving}
              onClick={() => onConvertToPage(article)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbeafe] bg-[#eff6ff] px-3 py-2 text-[13px] font-medium text-[#1e3a8a] hover:bg-[#dbeafe]"
              title="Create a CMS Page copy of this article"
            >
              Convert to Page
            </button>
          )}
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
  navItems?: NavItem[];
  authHeaders: () => HeadersInit;
  onCancel: () => void;
  onSaved: (page: SitePage, isNew: boolean) => void;
  onNavUpdated?: (nextNav: NavItem[]) => void;
  onConvertToArticle?: (page: SitePage) => void;
  onError: (msg: string) => void;
}

const AI_PAGE_STARTERS = [
  "Create a beginner-friendly SIP vs Lump Sum guide for Indian mutual fund investors with a comparison table, KPI highlights, pros/cons, and FAQs.",
  "Create a comprehensive guide explaining P/E ratio, P/B ratio, ROE, and Dividend Yield for evaluating Indian stocks.",
  "Create a practical guide to High Dividend Yield Indian PSU stocks with key selection criteria, risks, and live market comparison.",
];

export function PageEditorPanel({
  page,
  navItems = [],
  authHeaders,
  onCancel,
  onSaved,
  onNavUpdated,
  onConvertToArticle,
  onError,
}: PageEditorPanelProps) {
  const isNew = !page;
  const [mode, setMode] = useState<"manual" | "ai">("manual");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiIncludeCover, setAiIncludeCover] = useState(true);
  const [aiIncludeLiveStocks, setAiIncludeLiveStocks] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiProviderUsed, setAiProviderUsed] = useState<string | null>(null);
  const [menuTarget, setMenuTarget] = useState<string>("none"); // "none" | "main" | "sub_markets" | "parent:<id>"
  const [menuLabel, setMenuLabel] = useState("");
  const [contentView, setContentView] = useState<"visual" | "preview" | "html">(
    () => (page?.contentHtml?.includes("ir-") ? "preview" : "visual")
  );

  // Contextual AI Chat Agent state
  const [chatInput, setChatInput] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const [chatMessages, setChatMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string; provider?: string }>
  >([]);
  const [undoStack, setUndoStack] = useState<
    Array<{
      title: string;
      subtitle: string;
      slug: string;
      seoTitle: string;
      seoDescription: string;
      contentHtml: string;
    }>
  >([]);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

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

  const mainParentMenus = navItems
    .filter((n) => n.location === "main" && !n.parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const previewPath = getPublicPagePath(slug || "your-page");

  async function handleGenerateWithAi() {
    if (aiPrompt.trim().length < 8) {
      onError("Please describe the page you want to generate.");
      return;
    }
    setGeneratingAi(true);
    setAiProviderUsed(null);
    try {
      const res = await fetch("/api/pages/generate", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          prompt: aiPrompt.trim(),
          titleHint: title.trim() || undefined,
          includeCoverImage: aiIncludeCover,
          includeLiveStocks: aiIncludeLiveStocks,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI page generation failed");
      const gen = data.page as {
        title: string;
        subtitle: string;
        slug: string;
        seoTitle: string;
        seoDescription: string;
        contentHtml: string;
        providerUsed: string;
      };
      setTitle(gen.title);
      if (!page?.isSystem) {
        setSlug(gen.slug);
        setSlugEdited(true);
      }
      setSubtitle(gen.subtitle);
      setContentHtml(gen.contentHtml);
      setSeoTitle(gen.seoTitle);
      setSeoDescription(gen.seoDescription);
      setAiProviderUsed(gen.providerUsed);
      setContentView("preview");
      setMode("manual");
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not generate page.");
    } finally {
      setGeneratingAi(false);
    }
  }

  async function handleChatSend(overrideText?: string) {
    const msg = (overrideText ?? chatInput).trim();
    if (!msg || chatBusy) return;
    setChatInput("");
    const nextHistory = [...chatMessages, { role: "user" as const, content: msg }];
    setChatMessages(nextHistory);
    setChatBusy(true);
    try {
      const snapshot = {
        title,
        subtitle,
        slug,
        seoTitle,
        seoDescription,
        contentHtml,
      };
      const res = await fetch("/api/pages/chat", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          message: msg,
          currentPage: snapshot,
          history: chatMessages.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI chat failed");
      setUndoStack((prev) => [...prev.slice(-9), snapshot]);
      setTitle(data.page.title);
      setSubtitle(data.page.subtitle);
      if (!page?.isSystem && data.page.slug) {
        setSlug(data.page.slug);
        setSlugEdited(true);
      }
      setSeoTitle(data.page.seoTitle);
      setSeoDescription(data.page.seoDescription);
      setContentHtml(data.page.contentHtml);
      setAiProviderUsed(data.providerUsed);
      setContentView("preview");
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          provider: data.providerUsed,
        },
      ]);
      setTimeout(() => {
        chatScrollRef.current?.scrollTo({
          top: chatScrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      }, 60);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Could not apply chat edit.";
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Error: ${errMsg}` },
      ]);
      onError(errMsg);
    } finally {
      setChatBusy(false);
    }
  }

  function handleUndoLastChat() {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setTitle(last.title);
      setSubtitle(last.subtitle);
      setSlug(last.slug);
      setSeoTitle(last.seoTitle);
      setSeoDescription(last.seoDescription);
      setContentHtml(last.contentHtml);
      setContentView("preview");
      return prev.slice(0, -1);
    });
  }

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
      const savedPage = data.page as SitePage;

      // Optional one-click wire-up into Main Header, Dropdown Parent, or Markets Sub-Header
      if (menuTarget !== "none") {
        const location: NavLocation =
          menuTarget === "sub_markets" ? "sub_markets" : "main";
        const parentId = menuTarget.startsWith("parent:")
          ? menuTarget.replace("parent:", "")
          : null;
        const navRes = await fetch("/api/nav-items", {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({
            label: (menuLabel.trim() || savedPage.title).slice(0, 60),
            href: getPublicPagePath(savedPage.slug),
            location,
            parentId,
            sortOrder: 90,
            enabled: finalStatus === "published",
            openInNewTab: false,
          }),
        });
        if (navRes.ok) {
          const allRes = await fetch("/api/nav-items?scope=admin", {
            headers: authHeaders(),
            cache: "no-store",
          });
          if (allRes.ok) {
            const allJson = (await allRes.json()) as { items?: NavItem[] };
            if (Array.isArray(allJson.items)) {
              onNavUpdated?.(allJson.items);
              broadcastNavUpdate();
            }
          }
        }
      }

      onSaved(savedPage, isNew);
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
          {!isNew && !page.isSystem && onConvertToArticle && (
            <button
              type="button"
              disabled={saving}
              onClick={() => onConvertToArticle(page)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbeafe] bg-[#eff6ff] px-3 py-2 text-[13px] font-medium text-[#1e3a8a] hover:bg-[#dbeafe]"
              title="Create a Draft Article copy of this page"
            >
              Convert to Article
            </button>
          )}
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
          {/* Manual vs AI Prompt Switcher */}
          <div className={cn(CARD_CLASS, "p-4")}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-0.5 text-[13px] font-semibold">
                <button
                  type="button"
                  onClick={() => setMode("manual")}
                  className={cn(
                    "rounded-md px-3.5 py-1.5 transition",
                    mode === "manual"
                      ? "bg-white text-[#111827] shadow-sm"
                      : "text-[#6b7280] hover:text-[#111827]"
                  )}
                >
                  Write Manually
                </button>
                <button
                  type="button"
                  onClick={() => setMode("ai")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 transition",
                    mode === "ai"
                      ? "bg-[#1e3a8a] text-white shadow-sm"
                      : "text-[#1e3a8a] hover:bg-white"
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Generate with AI Prompt
                </button>
              </div>
              {aiProviderUsed && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11.5px] font-semibold text-[#047857]">
                  Generated via {aiProviderUsed}
                </span>
              )}
            </div>

            {mode === "ai" && (
              <div className="mt-4 space-y-3 border-t border-[#f1f5f9] pt-4">
                <label className={LABEL_CLASS}>
                  Describe the page you want to create *
                </label>
                <textarea
                  rows={4}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Write an Investopedia-style guide comparing SIP vs Lump Sum investing in India with a comparison table, KPI cards, pros & cons, and FAQs."
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5">
                  {AI_PAGE_STARTERS.map((sample, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAiPrompt(sample)}
                      className="rounded-full border border-[#dbeafe] bg-[#eff6ff] px-2.5 py-1 text-[11.5px] font-medium text-[#1e3a8a] transition hover:bg-[#dbeafe]"
                    >
                      Example {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#374151]">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={aiIncludeCover}
                        onChange={(e) => setAiIncludeCover(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#1e3a8a]"
                      />
                      Include cover photo
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={aiIncludeLiveStocks}
                        onChange={(e) => setAiIncludeLiveStocks(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#1e3a8a]"
                      />
                      Include live NSE/BSE stock data
                    </label>
                  </div>
                  <button
                    type="button"
                    disabled={generatingAi}
                    onClick={() => void handleGenerateWithAi()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#be1f24] px-4 py-2 text-[13.5px] font-semibold text-white transition hover:bg-[#9f191d] disabled:opacity-60"
                  >
                    {generatingAi ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    {generatingAi ? "Generating Page..." : "Generate Page"}
                  </button>
                </div>
              </div>
            )}
          </div>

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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className={LABEL_CLASS}>Page Content</label>
                <div className="inline-flex rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-0.5 text-[12px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setContentView("preview")}
                    className={cn(
                      "rounded-md px-2.5 py-1 transition",
                      contentView === "preview"
                        ? "bg-white text-[#1e3a8a] shadow-sm"
                        : "text-[#6b7280] hover:text-[#111827]"
                    )}
                  >
                    Live Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setContentView("html")}
                    className={cn(
                      "rounded-md px-2.5 py-1 transition",
                      contentView === "html"
                        ? "bg-white text-[#1e3a8a] shadow-sm"
                        : "text-[#6b7280] hover:text-[#111827]"
                    )}
                  >
                    HTML Code
                  </button>
                  <button
                    type="button"
                    onClick={() => setContentView("visual")}
                    className={cn(
                      "rounded-md px-2.5 py-1 transition",
                      contentView === "visual"
                        ? "bg-white text-[#1e3a8a] shadow-sm"
                        : "text-[#6b7280] hover:text-[#111827]"
                    )}
                  >
                    Visual Edit
                  </button>
                </div>
              </div>

              {contentView === "preview" && (
                <div className="mt-2 min-h-[420px] rounded-xl border border-[#d1d5db] bg-white p-6">
                  {contentHtml.trim() ? (
                    <div
                      className="rich-prose overflow-x-auto text-[15.5px] leading-[1.75] text-[#1f2937]"
                      dangerouslySetInnerHTML={{ __html: contentHtml }}
                    />
                  ) : (
                    <p className="text-[14px] text-[#9ca3af]">
                      No content yet. Generate with AI Prompt above or switch to Visual Edit / HTML Code.
                    </p>
                  )}
                </div>
              )}

              {contentView === "html" && (
                <textarea
                  rows={18}
                  value={contentHtml}
                  onChange={(e) => setContentHtml(e.target.value)}
                  placeholder="<h2>Section Heading</h2><p>...</p>"
                  className={cn(
                    INPUT_CLASS,
                    "min-h-[420px] font-mono text-[12.5px] leading-relaxed"
                  )}
                />
              )}

              {contentView === "visual" && (
                <div className="mt-1.5 space-y-2">
                  {contentHtml.includes("ir-") && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] text-amber-800">
                      This page contains custom styled layout blocks (KPI cards, callouts, or pros/cons). Use <strong>Live Preview</strong> or <strong>HTML Code</strong> to preserve their exact styling when saving.
                    </div>
                  )}
                  <RichTextEditor
                    value={contentHtml}
                    onChange={setContentHtml}
                    placeholder="Write formatted page sections, headings, lists, links, tables, and images..."
                    minHeightClass="min-h-[420px]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-4">
          {/* Contextual AI Chat Editor */}
          <div className={cn(CARD_CLASS, "flex flex-col overflow-hidden")}>
            <div className="flex items-center justify-between gap-2 border-b border-[#ebeef3] bg-[#f8fafc] px-4 py-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#1e3a8a]" />
                <h3 className="text-[13.5px] font-semibold text-[#111827]">
                  AI Page Editor Chat
                </h3>
              </div>
              {undoStack.length > 0 && (
                <button
                  type="button"
                  onClick={handleUndoLastChat}
                  className="inline-flex items-center gap-1 rounded border border-[#d1d5db] bg-white px-2 py-1 text-[11px] font-medium text-[#374151] hover:bg-[#f1f5f9]"
                  title="Revert last AI edit"
                >
                  <Undo2 className="h-3 w-3" />
                  Undo
                </button>
              )}
            </div>

            <div
              ref={chatScrollRef}
              className="max-h-[260px] min-h-[120px] space-y-2.5 overflow-y-auto px-4 py-3 text-[12.5px]"
            >
              {chatMessages.length === 0 ? (
                <p className="leading-relaxed text-[#6b7280]">
                  Ask changes using full context of this page — e.g. update years, add a table column, insert another photo, rewrite sections, or tighten tone.
                </p>
              ) : (
                chatMessages.map((m, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-lg px-3 py-2 leading-relaxed",
                      m.role === "user"
                        ? "ml-6 bg-[#1e3a8a] text-white"
                        : "mr-4 border border-[#e5e7eb] bg-[#f8fafc] text-[#1f2937]"
                    )}
                  >
                    <div>{m.content}</div>
                  </div>
                ))
              )}
              {chatBusy && (
                <div className="mr-4 inline-flex items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-3 py-2 text-[#475569]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1e3a8a]" />
                  Editing page...
                </div>
              )}
            </div>

            <div className="border-t border-[#ebeef3] px-4 py-2.5 space-y-2 bg-white">
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Add another photo",
                  "Update year to 2026",
                  "Add FAQs section",
                  "Make table more detailed",
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={chatBusy}
                    onClick={() => void handleChatSend(chip)}
                    className="rounded-full border border-[#e5e7eb] bg-[#f8fafc] px-2.5 py-0.5 text-[11px] font-medium text-[#374151] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a] disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void handleChatSend();
                    }
                  }}
                  placeholder="Tell the agent what to change..."
                  disabled={chatBusy}
                  className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-[12.5px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15 disabled:opacity-60"
                />
                <button
                  type="button"
                  disabled={chatBusy || !chatInput.trim()}
                  onClick={() => void handleChatSend()}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#be1f24] text-white transition hover:bg-[#9f191d] disabled:opacity-50"
                  aria-label="Send chat instruction"
                >
                  {chatBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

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

            {isNew && (
              <div className="border-t border-[#f1f5f9] pt-4 space-y-3">
                <label className={LABEL_CLASS}>Add to Header / Sub-Header Menu</label>
                <select
                  value={menuTarget}
                  onChange={(e) => setMenuTarget(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="none">Do not add automatically</option>
                  <option value="main">Main Header (Top-Level Menu)</option>
                  <option value="sub_markets">Markets Sub-Header</option>
                  {mainParentMenus.length > 0 && (
                    <optgroup label="Inside Dropdown Menu">
                      {mainParentMenus.map((m) => (
                        <option key={m.id} value={`parent:${m.id}`}>
                          Under &ldquo;{m.label}&rdquo;
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>
                {menuTarget !== "none" && (
                  <input
                    type="text"
                    value={menuLabel}
                    onChange={(e) => setMenuLabel(e.target.value)}
                    placeholder="Menu label (defaults to page title)"
                    className={INPUT_CLASS}
                  />
                )}
              </div>
            )}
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
