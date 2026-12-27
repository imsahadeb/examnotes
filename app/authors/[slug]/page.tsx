import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAuthorBySlug } from "@/lib/db";
import {
  getCachedAuthors,
  getCachedPublishedArticleCards,
  getCachedSettings,
} from "@/lib/public-cache";
import { getSiteUrl } from "@/lib/site-url";
import { cn, formatShortDate } from "@/lib/utils";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ category?: string }>;
}

export async function generateMetadata({
  params,
}: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug).catch(() => null);
  if (!author) return { title: "Reporter Not Found" };
  const siteUrl = getSiteUrl();
  return {
    title: `${author.name} — ${author.role}`,
    description: author.bio,
    alternates: {
      canonical: `${siteUrl}/authors/${author.slug}`,
    },
  };
}

async function AuthorProfileInner({ params, searchParams }: AuthorPageProps) {
  await connection();
  const { slug } = await params;
  const sp = await searchParams;
  const activeCategory = sp.category?.trim() || "All";

  const [author, allAuthors, allPublished, settings] = await Promise.all([
    getAuthorBySlug(slug),
    getCachedAuthors(),
    getCachedPublishedArticleCards("All", "", 200),
    getCachedSettings(),
  ]);

  if (!author) {
    notFound();
  }

  // All published articles written by this reporter
  const authorArticles = allPublished.filter(
    (art) =>
      art.authorSlug === author.slug ||
      art.authorLabel?.toLowerCase().trim() === author.name.toLowerCase().trim()
  );

  // Beat filter tabs derived from articles + assigned categories
  const coveredSet = new Set<string>(author.categories);
  for (const art of authorArticles) {
    coveredSet.add(art.category);
    for (const c of art.categories ?? []) coveredSet.add(c);
  }
  const coveredCategories = Array.from(coveredSet);

  const filteredArticles =
    activeCategory === "All"
      ? authorArticles
      : authorArticles.filter(
          (art) =>
            art.category.toLowerCase() === activeCategory.toLowerCase() ||
            (art.categories ?? []).some(
              (c) => c.toLowerCase() === activeCategory.toLowerCase()
            )
        );

  const latestPublished = authorArticles[0]?.publishedAt ?? authorArticles[0]?.createdAt ?? null;

  // Article counts per colleague for "More from the Newsroom"
  const counts = new Map<string, number>();
  for (const art of allPublished) {
    const slugKey = art.authorSlug?.toLowerCase().trim();
    const nameKey = art.authorLabel?.toLowerCase().trim();
    if (slugKey) counts.set(slugKey, (counts.get(slugKey) ?? 0) + 1);
    else if (nameKey) counts.set(nameKey, (counts.get(nameKey) ?? 0) + 1);
  }

  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      homeLocation: author.location,
      url: `${siteUrl}/authors/${author.slug}`,
      worksFor: {
        "@type": "NewsMediaOrganization",
        name: settings.siteName,
        url: siteUrl,
      },
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader siteName={settings.siteName} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-[12px] text-gray-500">
          <Link href="/" className="font-semibold text-[#b91c1c] hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/authors" className="font-semibold text-[#1e3a8a] hover:underline">
            Reporters
          </Link>
          <span>/</span>
          <span className="text-gray-700">{author.name}</span>
        </div>

        {/* Reporter Hero Card */}
        <section className="border-t-2 border-[#b91c1c] border-b border-b-gray-200 bg-[#f8fafc] px-6 py-7 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-[26px] font-bold text-white shadow-sm ring-4 ring-white"
              style={{ backgroundColor: author.avatarColor }}
            >
              {author.avatarInitials}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-[#1e3a8a] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  Staff Reporter
                </span>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-gray-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {author.location}
                </span>
              </div>

              <h1 className="font-serif mt-2 text-[32px] font-medium tracking-tight text-gray-900 sm:text-[40px]">
                {author.name}
              </h1>
              <p className="mt-1 text-[14.5px] font-semibold text-[#b91c1c]">
                {author.role}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-700">
                {author.bio}
              </p>

              {/* Coverage Beats */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Covers:
                </span>
                {author.categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/?category=${encodeURIComponent(cat)}`}
                    className="rounded-full border border-[#bfdbfe] bg-white px-3 py-0.5 text-[12px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-200 pt-5 sm:max-w-lg">
            <div>
              <div className="text-[24px] font-bold tabular-nums text-gray-900">
                {authorArticles.length}
              </div>
              <div className="text-[12px] text-gray-500">Articles Published</div>
            </div>
            <div>
              <div className="text-[24px] font-bold tabular-nums text-[#1e3a8a]">
                {coveredCategories.length}
              </div>
              <div className="text-[12px] text-gray-500">Beat Categories</div>
            </div>
            <div>
              <div className="pt-1.5 text-[14px] font-bold text-gray-900">
                {latestPublished ? formatShortDate(latestPublished).split(",")[0] : "—"}
              </div>
              <div className="text-[12px] text-gray-500">Latest Dispatch</div>
            </div>
          </div>
        </section>

        {/* Main Articles Archive + Colleagues Sidebar */}
        <div className="mt-9 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1e3a8a] pb-2.5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.08em] text-gray-900">
                Articles by {author.name} ({filteredArticles.length})
              </h2>
              <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
                {["All", ...coveredCategories].map((tab) => {
                  const isActive =
                    activeCategory.toLowerCase() === tab.toLowerCase();
                  return (
                    <Link
                      key={tab}
                      href={
                        tab === "All"
                          ? `/authors/${author.slug}`
                          : `/authors/${author.slug}?category=${encodeURIComponent(tab)}`
                      }
                      className={cn(
                        "rounded px-2.5 py-1 font-semibold transition",
                        isActive
                          ? "bg-[#1e3a8a] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      )}
                    >
                      {tab}
                    </Link>
                  );
                })}
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="mt-6 border border-dashed border-gray-300 bg-[#f8fafc] px-6 py-12 text-center text-[14.5px] text-gray-500">
                No published articles in this category yet.
              </div>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {filteredArticles.map((art) => (
                  <ArticleCard key={art.id} article={art} variant="grid" />
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar: More from the Newsroom */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between border-b-2 border-[#b91c1c] pb-2">
                <h3 className="text-[12px] font-bold uppercase tracking-wider text-gray-900">
                  More from the Newsroom
                </h3>
                <Link
                  href="/authors"
                  className="text-[11px] font-semibold text-[#1e3a8a] hover:underline"
                >
                  All ›
                </Link>
              </div>
              <div className="mt-2 divide-y divide-gray-100">
                {allAuthors.map((col) => {
                  const total =
                    (counts.get(col.slug.toLowerCase()) ?? 0) +
                    (counts.get(col.name.toLowerCase()) ?? 0);
                  const isCurrent = col.slug === author.slug;
                  return (
                    <Link
                      key={col.slug}
                      href={`/authors/${col.slug}`}
                      className={cn(
                        "flex items-center gap-3 py-2.5 px-1.5 -mx-1.5 transition hover:bg-[#f8fafc]",
                        isCurrent && "bg-[#f8fafc]"
                      )}
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white"
                        style={{ backgroundColor: col.avatarColor }}
                      >
                        {col.avatarInitials}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block truncate text-[13.5px] font-semibold",
                            isCurrent ? "text-[#b91c1c]" : "text-gray-900"
                          )}
                        >
                          {col.name}
                        </span>
                        <span className="block truncate text-[11.5px] text-gray-500">
                          {col.role}
                        </span>
                      </span>
                      <span className="font-mono text-[11.5px] text-gray-400 tabular-nums">
                        {total}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border border-gray-200 border-l-4 border-l-[#1e3a8a] bg-[#f8fafc] p-5">
              <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                Editorial Standards
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-gray-600">
                Every InvestingRadar dispatch is verified against official filings, central bank releases, and trusted public market feeds.
              </p>
              <Link
                href="/editorial-policy"
                className="mt-2.5 inline-block text-[12.5px] font-semibold text-[#b91c1c] hover:underline"
              >
                Read Editorial Policy ›
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function AuthorProfilePage(props: AuthorPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="h-44 animate-pulse bg-gray-100" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="h-64 animate-pulse bg-gray-100" />
              <div className="h-64 animate-pulse bg-gray-100" />
            </div>
          </div>
        </div>
      }
    >
      <AuthorProfileInner {...props} />
    </Suspense>
  );
}
