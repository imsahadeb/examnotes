import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { AdSlot } from "@/components/AdSlot";
import {
  ArticleLiveTickers,
  ArticleShareBar,
  type ArticleTickerQuote,
} from "@/components/ArticleLiveTickers";
import { ArticleReaderShell } from "@/components/ArticleReaderShell";
import { ArticleViewCounter } from "@/components/ArticleViewCounter";
import { Breadcrumb } from "@/components/Breadcrumb";
import { RichArticleBody, RichInlineText } from "@/components/RichArticleBody";
import { ArticleStockComparisonTable } from "@/components/ArticleStockComparisonTable";
import { fetchIndianStocksBatch } from "@/lib/market-research";
import { findAuthorInList, pickAuthorFromList } from "@/lib/authors";
import {
  getCachedArticleBySlug,
  getCachedArticleNeighbors,
  getCachedAuthors,
  getCachedMarketQuotes,
  getCachedPublishedArticleCards,
  getCachedSettings,
} from "@/lib/public-cache";
import { injectHeadingAnchors, sanitizeRichHtml } from "@/lib/html-sanitize";
import { categoryToSlug, getArticlePath, getCategoryPath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";
import { symbolToSlug } from "@/lib/tradingview";
import { formatShortDate, sanitizeUrl } from "@/lib/utils";

function clampMetaDescription(text: string, max = 158): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trimEnd()}…`;
}

interface ArticlePageProps {
  params: Promise<{ category: string; slug: string }>;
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
  const article = await getCachedArticleBySlug(slug).catch(() => null);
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

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${getArticlePath(article.category, article.slug)}`;
  const metaDesc = clampMetaDescription(article.seoDescription || article.summary);
  const authorUrl = article.authorSlug
    ? `${siteUrl}/authors/${article.authorSlug}`
    : `${siteUrl}/authors`;

  return {
    title: article.seoTitle || article.title,
    description: metaDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: metaDesc,
      publishedTime: article.publishedAt ?? article.createdAt,
      modifiedTime: article.updatedAt,
      section: article.category,
      authors: [authorUrl],
      tags: article.tags,
      images: [
        { url: ogImageUrl, width: 1200, height: 630, alt: article.imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: metaDesc,
      images: [ogImageUrl],
    },
  };
}

/* Stage 2: Independent live ticker strip (never blocks title or body) */
async function InThisArticleTickers({
  stripSymbols,
}: {
  stripSymbols: string[];
}) {
  const marketData = await getCachedMarketQuotes();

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

  return (
    <ArticleLiveTickers
      symbols={stripSymbols}
      initialQuotes={initialStripQuotes}
    />
  );
}

/* Stage 3: Below-the-fold prev/next + related articles (never blocks reading) */
async function ArticleBottomSection({
  articleId,
  refIso,
  articleCategories,
  articleTickers,
}: {
  articleId: string;
  refIso: string;
  articleCategories: string[];
  articleTickers: string[];
}) {
  const [neighbors, recentCards] = await Promise.all([
    getCachedArticleNeighbors(articleId, refIso),
    getCachedPublishedArticleCards("All", "", 24).catch(() => []),
  ]);

  const related = recentCards
    .filter((a) => a.id !== articleId)
    .sort((a, b) => {
      const aCats = new Set<string>([a.category, ...(a.categories ?? [])]);
      const bCats = new Set<string>([b.category, ...(b.categories ?? [])]);
      const scoreA =
        articleCategories.filter((c) => aCats.has(c)).length * 3 +
        a.tickers.filter((t) => articleTickers.includes(t)).length * 2;
      const scoreB =
        articleCategories.filter((c) => bCats.has(c)).length * 3 +
        b.tickers.filter((t) => articleTickers.includes(t)).length * 2;
      return scoreB - scoreA;
    })
    .slice(0, 3);

  return (
    <>
      {(neighbors.prev || neighbors.next) && (
        <nav
          aria-label="Article navigation"
          className="mt-8 grid gap-4 sm:grid-cols-2"
        >
          {neighbors.prev ? (
            <Link
              href={getArticlePath(neighbors.prev.category, neighbors.prev.slug)}
              className="group border border-gray-200 bg-white p-4 transition hover:border-[#1e3a8a] hover:bg-[#f8fafc]"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-[#b91c1c]">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Article
              </div>
              <div className="mt-1.5 font-serif text-[15.5px] font-medium leading-snug text-gray-900 group-hover:text-[#1e3a8a] line-clamp-2">
                {neighbors.prev.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {neighbors.next && (
            <Link
              href={getArticlePath(neighbors.next.category, neighbors.next.slug)}
              className="group border border-gray-200 bg-white p-4 text-right transition hover:border-[#1e3a8a] hover:bg-[#f8fafc]"
            >
              <div className="flex items-center justify-end gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-[#b91c1c]">
                Next Article
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <div className="mt-1.5 font-serif text-[15.5px] font-medium leading-snug text-gray-900 group-hover:text-[#1e3a8a] line-clamp-2">
                {neighbors.next.title}
              </div>
            </Link>
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section className="mt-10 border-t-2 border-[#b91c1c] pt-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#b91c1c]">
            Related Articles
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} variant="hotCard" />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/* Stage 1: Streams Title, Subtitle, Byline, Key Points, Cover, and Full Description FIRST */
async function ArticleDetailContent({ params }: ArticlePageProps) {
  await connection();
  const { category, slug } = await params;

  const [article, settings, dbAuthors] = await Promise.all([
    getCachedArticleBySlug(slug),
    getCachedSettings(),
    getCachedAuthors(),
  ]);

  if (!article) {
    notFound();
  }

  // Always enforce single canonical URL matching the primary category
  const canonicalCategorySlug = categoryToSlug(article.category);
  const canonicalPath = getArticlePath(article.category, article.slug);
  if (category.toLowerCase() !== canonicalCategorySlug) {
    permanentRedirect(canonicalPath);
  }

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

  const primaryCategory = article.category;
  const allCategories = Array.from(
    new Set([primaryCategory, ...(article.categories ?? [])])
  );
  const extraCategories = allCategories.filter(
    (c) => c.toLowerCase() !== primaryCategory.toLowerCase()
  );

  const fallbackSymbols =
    CATEGORY_DEFAULT_TICKERS[primaryCategory] ?? CATEGORY_DEFAULT_TICKERS.Markets;
  const stripSymbols = Array.from(
    new Set(
      (article.tickers.length > 0 ? article.tickers : fallbackSymbols)
        .map((s) => s.toUpperCase().trim())
        .filter(Boolean)
    )
  ).slice(0, 5);

  const customBody = article.bodyHtml?.trim()
    ? injectHeadingAnchors(sanitizeRichHtml(article.bodyHtml))
    : null;

  const inlineStockMap = await fetchIndianStocksBatch(
    article.tickers.slice(0, 10),
    true
  ).catch(() => new Map());
  const inlineQuotes: ArticleTickerQuote[] = Array.from(
    inlineStockMap.values()
  )
    .filter((r) => r.price !== null && r.changePct !== null)
    .map((r) => ({
      symbol: r.symbol,
      slug: symbolToSlug(r.symbol),
      name: r.name,
      price: r.price as number,
      changePercent: r.changePct as number,
      assetClass: "equity_in",
    }));

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${canonicalPath}`;

  const citationUrls = (article.sources ?? [])
    .map((s) => sanitizeUrl(s.url))
    .filter((u): u is string => Boolean(u));

  const aboutEntities = Array.from(
    new Set(article.tickers.map((t) => t.toUpperCase().trim()).filter(Boolean))
  ).map((ticker) => ({
    "@type": "Thing",
    name: ticker,
    url: `${siteUrl}/markets/${symbolToSlug(ticker)}`,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: clampMetaDescription(article.seoDescription || article.summary),
    image: [
      article.imageUrl.startsWith("http")
        ? article.imageUrl
        : `${siteUrl}${article.imageUrl}`,
    ],
    datePublished: article.publishedAt ?? article.createdAt,
    dateModified: article.updatedAt,
    articleSection: primaryCategory,
    keywords: article.tags.join(", "),
    ...(aboutEntities.length > 0 ? { about: aboutEntities } : {}),
    ...(citationUrls.length > 0
      ? { citation: citationUrls, isBasedOn: citationUrls }
      : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "article > p"],
    },
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorRole,
      url: `${siteUrl}/authors/${authorSlug}`,
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: settings.siteName,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo-investingradar.png`,
        width: 1224,
        height: 192,
      },
    },
    mainEntityOfPage: canonicalUrl,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: primaryCategory,
        item: `${siteUrl}${getCategoryPath(primaryCategory)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: primaryCategory, href: getCategoryPath(primaryCategory) },
          ]}
        />
        {article.status !== "published" && (
          <span className="rounded bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
            Preview ({article.status})
          </span>
        )}
      </div>

      <article>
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
                <ArticleViewCounter path={canonicalPath} />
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
                        quotes={[]}
                        articleTickers={stripSymbols}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Stage 2: Independent Live "In this article" ticker strip */}
        <Suspense
          fallback={
            <div className="mt-5 h-[44px] animate-pulse rounded border border-gray-100 bg-gray-50" />
          }
        >
          <InThisArticleTickers stripSymbols={stripSymbols} />
        </Suspense>

        {/* Non-blocking Cover Graphic */}
        <figure className="mt-6 overflow-hidden border border-gray-200 bg-[#f8fafc]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.imageUrl}
            alt={article.imageAlt}
            loading="lazy"
            decoding="async"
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
          <p
            className="mt-6 font-medium leading-[1.78] text-gray-900"
            style={{ fontSize: "calc(var(--article-font-size, 16.5px) + 1px)" }}
          >
            <RichInlineText
              text={article.summary}
              quotes={[]}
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

          <Suspense fallback={null}>
            <ArticleStockComparisonTable article={article} />
          </Suspense>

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
              relatedArticles={[]}
              quotes={inlineQuotes}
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
                quotes={[]}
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

        {/* Bottom Extra Categories + Topics + Share Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {extraCategories.length > 0 && (
              <>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Also in:
                </span>
                {extraCategories.map((cat) => (
                  <Link
                    key={cat}
                    href={getCategoryPath(cat)}
                    className="border border-[#be1f24]/25 bg-[#fef2f2] px-2.5 py-1 text-[12px] font-semibold text-[#be1f24] transition hover:border-[#be1f24] hover:bg-[#be1f24] hover:text-white"
                  >
                    {cat}
                  </Link>
                ))}
              </>
            )}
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

        {/* Stage 3: Independent Prev/Next + Related Articles */}
        <Suspense
          fallback={
            <div className="mt-8 grid gap-4 sm:grid-cols-2 animate-pulse">
              <div className="h-24 rounded border border-gray-100 bg-gray-50" />
              <div className="h-24 rounded border border-gray-100 bg-gray-50" />
            </div>
          }
        >
          <ArticleBottomSection
            articleId={article.id}
            refIso={article.publishedAt ?? article.createdAt}
            articleCategories={allCategories}
            articleTickers={article.tickers}
          />
        </Suspense>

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
    </>
  );
}

function ArticleColumnSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="flex items-center gap-2">
        <div className="h-3.5 w-12 rounded bg-gray-200" />
        <div className="h-3.5 w-3 rounded bg-gray-100" />
        <div className="h-3.5 w-20 rounded bg-gray-200" />
      </div>
      <div className="space-y-3">
        <div className="h-10 w-full rounded bg-gray-200" />
        <div className="h-10 w-4/5 rounded bg-gray-200" />
        <div className="h-5 w-11/12 rounded bg-gray-100" />
      </div>
      <div className="flex items-center gap-3 border-y border-gray-100 py-3">
        <div className="h-10 w-10 rounded-full bg-gray-200" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-32 rounded bg-gray-200" />
          <div className="h-3 w-48 rounded bg-gray-100" />
        </div>
      </div>
      <div className="aspect-[16/9] w-full rounded bg-gray-200" />
      <div className="space-y-3 pt-2">
        <div className="h-4 w-full rounded bg-gray-100" />
        <div className="h-4 w-full rounded bg-gray-100" />
        <div className="h-4 w-5/6 rounded bg-gray-100" />
      </div>
    </div>
  );
}

export default function CanonicalArticlePage(props: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticleColumnSkeleton />}>
      <ArticleDetailContent {...props} />
    </Suspense>
  );
}
