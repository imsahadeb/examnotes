import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArticleCard } from "@/components/ArticleCard";
import { AdSlot } from "@/components/AdSlot";
import {
  ArticleLiveTickers,
  ArticleShareBar,
  type ArticleTickerQuote,
} from "@/components/ArticleLiveTickers";
import { ArticleReaderShell } from "@/components/ArticleReaderShell";
import { ArticleViewCounter } from "@/components/ArticleViewCounter";
import { RichArticleBody, RichInlineText } from "@/components/RichArticleBody";
import { findAuthorInList, pickAuthorFromList } from "@/lib/authors";
import {
  getArticleBySlug,
  getAuthors,
  getPublishedArticleCards,
  getPublishedArticleNeighbors,
  getPublishedCategoryCounts,
  getSettings,
} from "@/lib/db";
import { injectHeadingAnchors, sanitizeRichHtml } from "@/lib/html-sanitize";
import { getMarketQuotes } from "@/lib/markets";
import { symbolToSlug } from "@/lib/tradingview";
import { NEWS_CATEGORIES } from "@/lib/types";
import { cn, formatPrice, formatShortDate, sanitizeUrl } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const CATEGORY_DEFAULT_TICKERS: Record<string, string[]> = {
  Markets: ["NIFTY", "SPX", "IXIC", "DXY"],
  Stocks: ["NIFTY", "SENSEX", "NVDA", "RELIANCE"],
  Commodities: ["XAU/USD", "WTI", "BRENT", "XAG/USD"],
  Currencies: ["USD/INR", "DXY", "EUR/USD", "USD/JPY"],
  Crypto: ["BTC", "ETH", "SOL", "XRP"],
  Economy: ["NIFTY", "USD/INR", "SPX", "XAU/USD"],
  Analysis: ["NIFTY", "SPX", "BTC", "XAU/USD"],
};

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  let ogImageUrl = article.imageUrl || "/og-image.png";
  if (ogImageUrl.includes("images.unsplash.com/")) {
    try {
      const u = new URL(ogImageUrl);
      u.searchParams.set("w", "1200");
      u.searchParams.set("h", "630");
      u.searchParams.set("fit", "crop");
      u.searchParams.set("fm", "jpg");
      u.searchParams.set("q", "80");
      ogImageUrl = u.toString();
    } catch {
      // Keep original URL
    }
  } else if (ogImageUrl.endsWith(".svg")) {
    ogImageUrl = "/og-image.png";
  }

  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.summary,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      publishedTime: article.publishedAt ?? article.createdAt,
      modifiedTime: article.updatedAt,
      images: [
        { url: ogImageUrl, width: 1200, height: 630, alt: article.imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [ogImageUrl],
    },
  };
}

async function ArticleDetailContent({ params }: ArticlePageProps) {
  await connection();
  const { slug } = await params;
  const [article, settings, recentCards, categoryCountEntries, marketData, dbAuthors] =
    await Promise.all([
      getArticleBySlug(slug),
      getSettings(),
      getPublishedArticleCards({ limit: 40 }),
      getPublishedCategoryCounts(),
      getMarketQuotes(),
      getAuthors(),
    ]);

  if (!article) {
    notFound();
  }

  const neighbors = await getPublishedArticleNeighbors(
    article.id,
    article.publishedAt ?? article.createdAt
  );
  const allPublished = recentCards;

  // Resolve real newspaper author persona from PostgreSQL (supports older articles gracefully!)
  const matchedAuthor =
    findAuthorInList(dbAuthors, article.authorSlug ?? article.authorLabel) ??
    pickAuthorFromList(dbAuthors, {
      category: article.category,
      title: article.title,
      summary: article.summary,
    });

  const authorSlug = matchedAuthor.slug;
  const authorName = article.authorSlug ? article.authorLabel : matchedAuthor.name;
  const authorRole = article.authorRole || matchedAuthor.role;
  const authorBio = article.authorBio || matchedAuthor.bio;
  const authorLocation = article.authorLocation || matchedAuthor.location;
  const authorInitials = article.authorAvatarInitials || matchedAuthor.avatarInitials;
  const authorColor = article.authorAvatarColor || matchedAuthor.avatarColor;

  // Previous / Next article ordered newest-first (via fast indexed SQL LIMIT 1 queries)
  const prevArticle = neighbors.prev;
  const nextArticle = neighbors.next;

  const articleCategories = Array.from(
    new Set([article.category, ...(article.categories ?? [])])
  );

  // Related articles (prefer shared categories + shared tickers)
  const related = allPublished
    .filter((a) => a.id !== article.id)
    .sort((a, b) => {
      const aCats = new Set([a.category, ...(a.categories ?? [])]);
      const bCats = new Set([b.category, ...(b.categories ?? [])]);
      const scoreA =
        articleCategories.filter((c) => aCats.has(c)).length * 3 +
        a.tickers.filter((t) => article.tickers.includes(t)).length * 2;
      const scoreB =
        articleCategories.filter((c) => bCats.has(c)).length * 3 +
        b.tickers.filter((t) => article.tickers.includes(t)).length * 2;
      return scoreB - scoreA;
    })
    .slice(0, 10);

  const sidebarRelated = related.slice(0, 10);
  const bottomRelated = related.slice(0, 3);
  const mostRead = allPublished
    .filter((a) => a.id !== article.id && !sidebarRelated.some((r) => r.id === a.id))
    .slice(0, 10);
  const readArticlesList = mostRead.length > 0 ? mostRead : related.slice(0, 10);

  // Category counts for sidebar navigation (from single fast SQL GROUP BY query)
  const categoryCounts = new Map<string, number>(categoryCountEntries);

  const benchmarks = marketData.quotes.filter((q) =>
    ["NIFTY", "SPX", "IXIC", "DJI", "XAU/USD", "WTI", "BTC"].includes(q.symbol)
  );

  // Build initial live quotes for "In this article" ticker strip + inline entity badges
  const fallbackSymbols =
    CATEGORY_DEFAULT_TICKERS[article.category] ?? CATEGORY_DEFAULT_TICKERS.Markets;
  const stripSymbols = Array.from(
    new Set(
      (article.tickers.length > 0 ? article.tickers : fallbackSymbols)
        .map((s) => s.toUpperCase().trim())
        .filter(Boolean)
    )
  ).slice(0, 5);

  const quotePool: ArticleTickerQuote[] = marketData.quotes.map((q) => ({
    symbol: q.symbol,
    slug: symbolToSlug(q.symbol),
    name: q.name,
    price: q.price,
    changePercent: q.changePercent,
    assetClass: q.assetClass,
  }));

  const initialStripQuotes: ArticleTickerQuote[] = stripSymbols
    .map((sym) =>
      quotePool.find(
        (q) =>
          q.symbol.toUpperCase() === sym ||
          q.symbol.toUpperCase().replace(/\//g, "-") === sym.replace(/\//g, "-")
      )
    )
    .filter((q): q is ArticleTickerQuote => Boolean(q));

  const customBody = article.bodyHtml?.trim()
    ? injectHeadingAnchors(sanitizeRichHtml(article.bodyHtml))
    : null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const canonicalUrl = `${siteUrl}/articles/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    image: [
      article.imageUrl.startsWith("http")
        ? article.imageUrl
        : `${siteUrl}${article.imageUrl}`,
    ],
    datePublished: article.publishedAt ?? article.createdAt,
    dateModified: article.updatedAt,
    articleSection: article.category,
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorRole,
      url: `${siteUrl}/authors/${authorSlug}`,
    },
    publisher: {
      "@type": "Organization",
      name: settings.siteName,
      url: siteUrl,
    },
    mainEntityOfPage: canonicalUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-gray-500">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" className="font-semibold text-[#b91c1c] hover:underline">
              News
            </Link>
            <span>/</span>
            {articleCategories.map((cat, idx) => (
              <span key={cat} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="text-gray-300">·</span>}
                <Link
                  href={`/?category=${encodeURIComponent(cat)}`}
                  className="font-semibold text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
                >
                  {cat}
                </Link>
              </span>
            ))}
          </div>
          {article.status !== "published" && (
            <span className="rounded bg-amber-100 px-2.5 py-0.5 font-bold uppercase tracking-wider text-amber-800">
              Preview ({article.status})
            </span>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <h1 className="font-serif text-[32px] font-medium leading-[1.15] tracking-tight text-gray-900 sm:text-[42px]">
              {article.title}
            </h1>
            <p className="mt-3 text-[17px] leading-relaxed text-gray-600">
              {article.subtitle}
            </p>

            {/* Newspaper Byline + Share Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-gray-200 py-3">
              <Link
                href={`/authors/${authorSlug}`}
                className="group flex items-center gap-3"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white transition group-hover:opacity-90"
                  style={{ backgroundColor: authorColor }}
                >
                  {authorInitials}
                </span>
                <div className="text-[12.5px] leading-tight">
                  <div className="font-bold text-gray-900 transition group-hover:text-[#b91c1c] group-hover:underline">
                    {authorName}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-1 text-[11.5px] text-gray-500">
                    <span>
                      {authorRole} · {authorLocation} ·{" "}
                      {formatShortDate(article.publishedAt ?? article.createdAt)} ·{" "}
                      {article.readTimeMinutes} min read
                    </span>
                    <ArticleViewCounter path={`/articles/${article.slug}`} />
                  </div>
                </div>
              </Link>
              <ArticleShareBar title={article.title} url={canonicalUrl} />
            </div>

            {/* Key Points */}
            {article.keyTakeaways.length > 0 && (
              <div className="mt-5 border-t-2 border-[#1e3a8a] border-b border-b-gray-200 bg-[#f8fafc] px-5 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                  <h2 className="shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] text-[#1e3a8a] sm:w-20 sm:pt-1">
                    Key Points
                  </h2>
                  <ul className="space-y-2 text-[15px] leading-relaxed text-gray-800">
                    {article.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
                        <span>
                          <RichInlineText
                            text={point}
                            quotes={quotePool}
                            articleTickers={stripSymbols}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Live "In this article" ticker strip */}
            <ArticleLiveTickers
              symbols={stripSymbols}
              initialQuotes={initialStripQuotes}
            />

            {/* Cover graphic */}
            <figure className="mt-6 overflow-hidden border border-gray-200 bg-[#f8fafc]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.imageUrl}
                alt={article.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              {article.imageCreditName && article.imageSourceName && (
                <figcaption className="border-t border-gray-200 bg-[#f8fafc] px-3 py-1.5 text-right text-[11.5px] text-gray-500">
                  Photo by{" "}
                  <a
                    href={sanitizeUrl(article.imageCreditUrl || "#")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gray-700 underline hover:text-[#1e3a8a]"
                  >
                    {article.imageCreditName}
                  </a>{" "}
                  on{" "}
                  <a
                    href={sanitizeUrl(article.imageSourceUrl || "#")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gray-700 underline hover:text-[#1e3a8a]"
                  >
                    {article.imageSourceName}
                  </a>
                </figcaption>
              )}
            </figure>

            {/* Reader Content Size Toolbar + Article Prose */}
            <ArticleReaderShell>
              {/* Lead paragraph */}
              <p
                className="mt-6 font-medium leading-[1.78] text-gray-900"
                style={{ fontSize: "calc(var(--article-font-size, 16.5px) + 1px)" }}
              >
                <RichInlineText
                  text={article.summary}
                  quotes={quotePool}
                  articleTickers={stripSymbols}
                />
              </p>

              <AdSlot
                enabled={settings.showAdSlots}
                label="Advertisement"
                clientId={
                  settings.adsenseClientId ||
                  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
                }
              />

              {/* Rich Article Body */}
              {customBody ? (
                <div
                  className="rich-prose mt-6 text-gray-800 leading-[1.8]"
                  style={{ fontSize: "var(--article-font-size, 16.5px)" }}
                  dangerouslySetInnerHTML={{ __html: customBody.html }}
                />
              ) : (
                <RichArticleBody
                  sections={article.sections}
                  sources={article.sources}
                  relatedArticles={related}
                  quotes={quotePool}
                  articleTickers={stripSymbols}
                />
              )}
            </ArticleReaderShell>

            {/* Looking Ahead */}
            {article.whatToWatch && (
              <div
                id="what-to-watch"
                className="mt-8 scroll-mt-24 border border-gray-200 border-l-4 border-l-[#b91c1c] bg-[#f8fafc] p-5"
              >
                <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
                  What to Watch Next
                </h2>
                <p className="mt-2 text-[15.5px] leading-relaxed text-gray-800">
                  <RichInlineText
                    text={article.whatToWatch}
                    quotes={quotePool}
                    articleTickers={stripSymbols}
                  />
                </p>
              </div>
            )}

            {/* Sources & References */}
            {settings.attributionDisplay === "full" &&
              article.sources.length > 0 && (
                <div
                  id="article-sources"
                  className="mt-8 scroll-mt-24 border-t-2 border-gray-200 pt-5"
                >
                  <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-700">
                    Article Sources
                  </h2>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[13.5px] text-gray-600">
                    {article.sources.map((src, idx) => (
                      <li key={idx}>
                        <span className="font-semibold text-gray-800">
                          {src.name}.
                        </span>{" "}
                        <a
                          href={sanitizeUrl(src.url)}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="inline-flex items-center gap-1 font-medium text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
                        >
                          &ldquo;{src.title}&rdquo;
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

            {settings.attributionDisplay === "minimal" &&
              article.sources.length > 0 && (
                <p
                  id="article-sources"
                  className="mt-8 border-t border-gray-200 pt-4 text-[12px] text-gray-500"
                >
                  Sources:{" "}
                  {Array.from(new Set(article.sources.map((s) => s.name))).join(
                    ", "
                  )}
                  .
                </p>
              )}

            {settings.attributionDisplay === "inline" &&
              article.sources.length > 0 && (
                <p
                  id="article-sources"
                  className="mt-8 border-t border-gray-200 pt-4 text-[12.5px] text-gray-500"
                >
                  References:{" "}
                  {article.sources.map((s, idx) => (
                    <span key={idx}>
                      {idx > 0 && ", "}
                      <a
                        href={sanitizeUrl(s.url)}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="font-medium text-[#1e3a8a] underline hover:text-[#b91c1c]"
                      >
                        {s.name}
                      </a>
                    </span>
                  ))}
                  .
                </p>
              )}

            {/* Bottom Topics + Share Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Topics:
                </span>
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/?q=${encodeURIComponent(tag)}`}
                    className="border border-gray-200 bg-[#f8fafc] px-2.5 py-1 text-[12px] font-medium text-gray-700 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
              <ArticleShareBar title={article.title} url={canonicalUrl} />
            </div>

            {/* Author Bio Box */}
            <Link
              href={`/authors/${authorSlug}`}
              className="group mt-6 flex flex-col gap-4 border border-gray-200 bg-[#f8fafc] p-5 transition hover:border-[#1e3a8a] sm:flex-row sm:items-start"
            >
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[16px] font-bold text-white"
                style={{ backgroundColor: authorColor }}
              >
                {authorInitials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-[18px] font-semibold text-gray-900 transition group-hover:text-[#b91c1c] group-hover:underline">
                    {authorName}
                  </h3>
                  <span className="text-[12px] font-semibold text-[#b91c1c]">
                    {authorRole}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-gray-500">
                  <MapPin className="h-3 w-3" />
                  {authorLocation}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-700">
                  {authorBio}
                </p>
                <span className="mt-2.5 inline-block text-[12px] font-semibold text-[#1e3a8a] group-hover:underline">
                  View all articles by {authorName} ›
                </span>
              </div>
            </Link>

            {/* Previous / Next Article Navigation */}
            {(prevArticle || nextArticle) && (
              <nav
                aria-label="Article navigation"
                className="mt-8 grid gap-4 sm:grid-cols-2"
              >
                {prevArticle ? (
                  <Link
                    href={`/articles/${prevArticle.slug}`}
                    className="group border border-gray-200 bg-white p-4 transition hover:border-[#1e3a8a] hover:bg-[#f8fafc]"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-[#b91c1c]">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Previous Article
                    </div>
                    <div className="mt-1.5 font-serif text-[15.5px] font-medium leading-snug text-gray-900 group-hover:text-[#1e3a8a] line-clamp-2">
                      {prevArticle.title}
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextArticle && (
                  <Link
                    href={`/articles/${nextArticle.slug}`}
                    className="group border border-gray-200 bg-white p-4 text-right transition hover:border-[#1e3a8a] hover:bg-[#f8fafc]"
                  >
                    <div className="flex items-center justify-end gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-[#b91c1c]">
                      Next Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                    <div className="mt-1.5 font-serif text-[15.5px] font-medium leading-snug text-gray-900 group-hover:text-[#1e3a8a] line-clamp-2">
                      {nextArticle.title}
                    </div>
                  </Link>
                )}
              </nav>
            )}

            {/* Bottom Related Articles Grid */}
            {bottomRelated.length > 0 && (
              <section className="mt-10 border-t-2 border-[#b91c1c] pt-5">
                <h2 className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#b91c1c]">
                  Related Articles
                </h2>
                <div className="mt-4 grid gap-5 sm:grid-cols-3">
                  {bottomRelated.map((item) => (
                    <ArticleCard key={item.id} article={item} variant="hotCard" />
                  ))}
                </div>
              </section>
            )}

            <p className="mt-8 border-t border-gray-100 pt-4 text-[12px] leading-relaxed text-gray-500">
              {settings.showAiDisclosure && (
                <>
                  Published under our{" "}
                  <Link href="/editorial-policy" className="text-[#1e3a8a] underline hover:text-[#b91c1c]">
                    Editorial Standards
                  </Link>
                  .{" "}
                </>
              )}
              For informational purposes only — not personalized investment advice.
            </p>
          </article>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Key Benchmarks */}
            <div className="border border-gray-200 bg-[#f8fafc] p-5">
              <div className="flex items-center justify-between border-b-2 border-[#b91c1c] pb-2">
                <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
                  Key Benchmarks
                </h3>
                <Link
                  href="/markets"
                  className="text-[11px] font-semibold text-[#1e3a8a] hover:underline"
                >
                  All Markets ›
                </Link>
              </div>
              <ul className="mt-1 divide-y divide-gray-200 text-[13px]">
                {benchmarks.map((q) => {
                  const pos = q.changePercent >= 0;
                  return (
                    <li key={q.symbol}>
                      <Link
                        href={`/markets/${encodeURIComponent(symbolToSlug(q.symbol))}`}
                        className="flex items-center justify-between py-2.5 transition hover:bg-white -mx-1.5 px-1.5"
                      >
                        <div>
                          <div className="font-semibold text-gray-900">{q.name}</div>
                          <div className="font-mono text-[11px] text-[#1e3a8a]">
                            {q.symbol}
                          </div>
                        </div>
                        <div className="text-right font-mono tabular-nums">
                          <div className="font-semibold text-gray-900">
                            {formatPrice(q.price, q.assetClass)}
                          </div>
                          <div
                            className={cn(
                              "text-[11px] font-semibold",
                              pos ? "text-[#047857]" : "text-[#b91c1c]"
                            )}
                          >
                            {pos ? "+" : ""}
                            {q.changePercent.toFixed(2)}%
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Categories */}
            <div className="border border-gray-200 bg-white p-5">
              <h3 className="border-b-2 border-[#1e3a8a] pb-2 text-[12px] font-bold uppercase tracking-wider text-gray-900">
                Categories
              </h3>
              <ul className="mt-2 divide-y divide-gray-100 text-[13.5px]">
                {NEWS_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <Link
                      href={`/?category=${encodeURIComponent(cat)}`}
                      className="flex items-center justify-between py-2 text-gray-700 transition hover:text-[#b91c1c]"
                    >
                      <span className="font-medium">{cat}</span>
                      <span className="font-mono text-[11.5px] text-gray-400">
                        {categoryCounts.get(cat) ?? 0}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Most Read / Latest Articles */}
            {readArticlesList.length > 0 && (
              <div className="border border-gray-200 bg-white p-5">
                <h3 className="border-b-2 border-[#b91c1c] pb-2 text-[12px] font-bold uppercase tracking-wider text-gray-900">
                  Read Next
                </h3>
                <div className="mt-1">
                  {readArticlesList.map((item) => (
                    <ArticleCard key={item.id} article={item} variant="compact" />
                  ))}
                </div>
              </div>
            )}

            {/* Related Articles Sidebar */}
            {sidebarRelated.length > 0 && (
              <div className="border border-gray-200 bg-[#f8fafc] p-5">
                <h3 className="border-b-2 border-[#1e3a8a] pb-2 text-[12px] font-bold uppercase tracking-wider text-gray-900">
                  Related Articles
                </h3>
                <div className="mt-1">
                  {sidebarRelated.map((item) => (
                    <ArticleCard key={item.id} article={item} variant="compact" />
                  ))}
                </div>
              </div>
            )}

            <AdSlot
              enabled={settings.showAdSlots}
              label="Advertisement"
              clientId={
                settings.adsenseClientId ||
                process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
              }
            />
          </aside>
        </div>
      </main>
    </>
  );
}

function ArticleSkeleton() {
  return (
    <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2">
        <div className="h-3.5 w-12 rounded bg-gray-200" />
        <div className="h-3.5 w-3 rounded bg-gray-100" />
        <div className="h-3.5 w-20 rounded bg-gray-200" />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Article body (8 cols) */}
        <div className="space-y-5 lg:col-span-8">
          <div className="space-y-3">
            <div className="h-5 w-24 rounded bg-red-100" />
            <div className="h-10 w-full rounded bg-gray-200" />
            <div className="h-10 w-4/5 rounded bg-gray-200" />
            <div className="h-5 w-11/12 rounded bg-gray-100" />
          </div>

          <div className="flex items-center gap-3 border-y border-gray-100 py-3">
            <div className="h-10 w-10 rounded-full bg-gray-200" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-36 rounded bg-gray-200" />
              <div className="h-3 w-48 rounded bg-gray-100" />
            </div>
          </div>

          <div className="aspect-[16/9] w-full rounded-[4px] bg-gray-200" />

          <div className="space-y-2 rounded border border-gray-100 bg-gray-50 p-5">
            <div className="h-3.5 w-28 rounded bg-gray-200" />
            <div className="h-4 w-full rounded bg-gray-100" />
            <div className="h-4 w-11/12 rounded bg-gray-100" />
            <div className="h-4 w-3/4 rounded bg-gray-100" />
          </div>

          <div className="space-y-3 pt-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={cn(
                  "h-4 rounded bg-gray-100",
                  i % 3 === 0 ? "w-4/5" : "w-full"
                )}
              />
            ))}
          </div>
        </div>

        {/* Right: Sidebar (4 cols) */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-gray-200 bg-[#f8fafc] p-5 space-y-3">
            <div className="h-4 w-32 rounded bg-red-100" />
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="h-12 rounded bg-white" />
            ))}
          </div>

          <div className="border border-gray-200 bg-white p-5 space-y-4">
            <div className="h-4 w-36 rounded bg-gray-200" />
            {[1, 2, 3, 4, 5].map((k) => (
              <div key={k} className="flex items-start gap-3">
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-16 rounded bg-red-100" />
                  <div className="h-3.5 w-full rounded bg-gray-100" />
                  <div className="h-3.5 w-4/5 rounded bg-gray-100" />
                </div>
                <div className="h-[62px] w-[88px] shrink-0 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function ArticlePage(props: ArticlePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <Suspense fallback={<ArticleSkeleton />}>
        <ArticleDetailContent {...props} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
