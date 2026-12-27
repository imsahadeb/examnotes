import Link from "next/link";
import { Eye } from "lucide-react";
import { getArticlePath } from "@/lib/routes";
import type { Article } from "@/lib/types";
import { formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

function ViewPill({ count, light = false }: { count?: number; light?: boolean }) {
  const n = count ?? 0;
  if (light) {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white/95 backdrop-blur-xs tabular-nums">
        <Eye className="h-2.5 w-2.5" />
        {n.toLocaleString("en-IN")}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-gray-500 tabular-nums">
      <Eye className="h-3 w-3" />
      {n.toLocaleString("en-IN")}
    </span>
  );
}

export function ArticleCard({
  article,
  variant = "grid",
}: {
  article: Article;
  variant?: "editorialRow" | "featureOverlay" | "hotCard" | "grid" | "compact";
}) {
  const categoryLabel = Array.from(
    new Set([article.category, ...(article.categories ?? [])])
  ).join(" · ");
  const authorName = article.authorLabel?.trim() || "InvestingRadar Desk";

  // News5 signature: serif headline left + crisp square thumbnail right
  if (variant === "editorialRow") {
    return (
      <Link
        href={getArticlePath(article.category, article.slug)}
        className="group flex items-start justify-between gap-3.5 border-b border-gray-200 py-4 first:pt-2 last:border-b-0"
      >
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-[15px] font-medium leading-[1.35] text-gray-900 transition group-hover:text-[#b91c1c] line-clamp-3">
            {article.title}
          </h3>
          <div className="mt-2 flex items-center gap-2 text-[11px] font-medium text-gray-500">
            <span>{formatRelativeTime(article.publishedAt ?? article.createdAt)}</span>
            <ViewPill count={article.viewCount} />
          </div>
        </div>
        <div className="h-[68px] w-[68px] shrink-0 overflow-hidden bg-[#f1f5f9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={optimizeImageUrl(article.imageUrl, 240)}
            alt={article.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
    );
  }

  // News5 signature large feature card with subtle bottom scrim for legible white serif headline
  if (variant === "featureOverlay") {
    return (
      <Link
        href={getArticlePath(article.category, article.slug)}
        className="group relative flex min-h-[340px] w-full flex-col justify-end overflow-hidden border border-gray-200 bg-[#b91c1c] sm:min-h-[400px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={optimizeImageUrl(article.imageUrl, 1200)}
          alt={article.imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/35 to-transparent" />
        <div className="relative z-10 p-6 sm:p-8">
          <div className="text-[11px] font-semibold text-white/85">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#dc2626] align-middle" />
            {article.category} · {formatRelativeTime(article.publishedAt ?? article.createdAt)}
          </div>
          <h2 className="mt-2 font-serif text-[26px] font-medium leading-[1.2] text-white transition group-hover:text-red-100 sm:text-[32px]">
            {article.title}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] font-medium text-white/85">
            <span>{article.authorLabel} · {article.readTimeMinutes} min read</span>
            <ViewPill count={article.viewCount} light />
          </div>
        </div>
      </Link>
    );
  }

  // News5 5-column HOT NOW horizontal strip card
  if (variant === "hotCard") {
    return (
      <Link href={getArticlePath(article.category, article.slug)} className="group block">
        <div className="overflow-hidden border border-gray-200 bg-[#f1f5f9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={optimizeImageUrl(article.imageUrl, 480)}
            alt={article.imageAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <h3 className="mt-2.5 font-serif text-[14.5px] font-medium leading-[1.35] text-gray-900 transition group-hover:text-[#b91c1c] line-clamp-3">
          {article.title}
        </h3>
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-gray-500">
          <span className="truncate">
            By {authorName} · {formatRelativeTime(article.publishedAt ?? article.createdAt)}
          </span>
          <ViewPill count={article.viewCount} />
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={getArticlePath(article.category, article.slug)}
        className="group flex items-start justify-between gap-3 border-b border-gray-200 py-3 last:border-b-0"
      >
        <div className="min-w-0 flex-1">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#dc2626]">
            {article.category}
          </div>
          <h3 className="mt-0.5 font-serif text-[14.5px] font-medium leading-[1.32] text-gray-900 transition group-hover:text-[#b91c1c] line-clamp-3">
            {article.title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-[11px] text-gray-500">
            <span>{formatRelativeTime(article.publishedAt ?? article.createdAt)}</span>
            <ViewPill count={article.viewCount} />
          </div>
        </div>
        <div className="mt-0.5 h-[62px] w-[88px] shrink-0 overflow-hidden border border-gray-200 bg-[#f1f5f9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={optimizeImageUrl(article.imageUrl, 280)}
            alt={article.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={getArticlePath(article.category, article.slug)}
      className="group flex flex-col bg-white"
    >
      <div className="overflow-hidden border border-gray-200 bg-[#f1f5f9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={optimizeImageUrl(article.imageUrl, 640)}
          alt={article.imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="font-bold uppercase tracking-wider text-[#dc2626]">
            {categoryLabel}
          </span>
          <span className="text-gray-300">·</span>
          <span className="text-gray-500">
            {formatRelativeTime(article.publishedAt ?? article.createdAt)}
          </span>
        </div>

        <h3 className="mt-1.5 font-serif text-[18px] font-medium leading-[1.3] text-gray-900 transition group-hover:text-[#b91c1c] line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-gray-600 line-clamp-2">
          {article.summary}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11.5px] text-gray-500">
          <span className="truncate font-medium text-gray-700">
            By {authorName}
          </span>
          <span className="inline-flex shrink-0 items-center gap-2">
            <span>{article.readTimeMinutes} min read</span>
            <ViewPill count={article.viewCount} />
          </span>
        </div>
      </div>
    </Link>
  );
}
