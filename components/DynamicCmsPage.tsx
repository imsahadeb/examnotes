import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { TrustPageLayout } from "@/components/TrustPageLayout";
import { getSitePageBySlug } from "@/lib/db";
import { getDefaultPageBySlug, getPublicPagePath } from "@/lib/default-pages";
import { sanitizeRichHtml } from "@/lib/html-sanitize";
import { getSiteUrl } from "@/lib/site-url";
import { formatShortDate } from "@/lib/utils";

export async function buildCmsPageMetadata(slug: string): Promise<Metadata> {
  const page = await getSitePageBySlug(slug, { includeDrafts: false }).catch(() => null);
  const fallback = getDefaultPageBySlug(slug);
  if (!page && !fallback) {
    return { title: "Page Not Found" };
  }

  const rawTitle =
    page?.seoTitle || page?.title || fallback?.seoTitle || fallback?.title || "InvestingRadar";
  const description =
    page?.seoDescription ||
    page?.subtitle ||
    fallback?.seoDescription ||
    fallback?.subtitle;
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${getPublicPagePath(slug)}`;
  const hasBrand = /investingradar/i.test(rawTitle);

  return {
    title: hasBrand ? { absolute: rawTitle } : rawTitle,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: hasBrand ? rawTitle : `${rawTitle} | InvestingRadar`,
      description,
      siteName: "InvestingRadar",
    },
    twitter: {
      card: "summary_large_image",
      title: hasBrand ? rawTitle : `${rawTitle} | InvestingRadar`,
      description,
    },
  };
}

async function CmsPageInner({
  slug,
  allowDefaultFallback,
}: {
  slug: string;
  allowDefaultFallback: boolean;
}) {
  await connection();
  const page = await getSitePageBySlug(slug, { includeDrafts: false }).catch(() => null);
  const fallback = allowDefaultFallback ? getDefaultPageBySlug(slug) : undefined;

  if (!page && !fallback) {
    notFound();
  }

  const title = page?.title ?? fallback!.title;
  const subtitle = page?.subtitle ?? fallback!.subtitle;
  const html = sanitizeRichHtml(page?.contentHtml ?? fallback!.contentHtml);
  const updatedAt = page?.updatedAt ? formatShortDate(page.updatedAt) : "December 2026";

  return (
    <TrustPageLayout title={title} subtitle={subtitle} updatedAt={updatedAt}>
      <div
        className="rich-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </TrustPageLayout>
  );
}

export function DynamicCmsPage({
  slug,
  allowDefaultFallback = false,
}: {
  slug: string;
  allowDefaultFallback?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="h-10 w-1/2 animate-pulse bg-gray-100" />
            <div className="mt-4 h-5 w-3/4 animate-pulse bg-gray-100" />
            <div className="mt-8 h-64 animate-pulse bg-gray-100" />
          </div>
        </div>
      }
    >
      <CmsPageInner slug={slug} allowDefaultFallback={allowDefaultFallback} />
    </Suspense>
  );
}
