"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Eye } from "lucide-react";
import type { CompactHomeCard } from "@/lib/public-cache";
import { getArticlePath } from "@/lib/routes";
import { cn, formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

interface CategoryStoryListProps {
  category: string;
  stories: CompactHomeCard[];
  initialCount?: number;
}

export function CategoryStoryList({
  category,
  stories,
  initialCount = 12,
}: CategoryStoryListProps) {
  const [visible, setVisible] = useState(initialCount);
  const shown = stories.slice(0, visible);
  const remaining = Math.max(0, stories.length - visible);

  if (stories.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="grid border-t border-gray-200 md:grid-cols-2">
        {shown.map((story, idx) => (
          <Link
            key={story.id}
            href={getArticlePath(story.category, story.slug)}
            className={cn(
              "group flex items-start justify-between gap-3.5 border-b border-gray-200 py-4 transition hover:bg-[#f8fafc]/70",
              idx % 2 === 0
                ? "md:border-r md:border-r-gray-200 md:pr-5"
                : "md:pl-5"
            )}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px] font-medium text-gray-400">
                <span>{formatRelativeTime(story.publishedAt ?? story.createdAt)}</span>
                <span className="text-gray-300">·</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                  <Eye className="h-3 w-3" />
                  {(story.viewCount ?? 0).toLocaleString("en-IN")}
                </span>
              </div>
              <h3 className="mt-1.5 text-[14px] font-semibold leading-[1.38] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                {story.title}
              </h3>
            </div>
            <div className="h-[68px] w-[108px] shrink-0 overflow-hidden rounded-[5px] bg-[#f1f5f9] sm:h-[72px] sm:w-[116px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={optimizeImageUrl(story.imageUrl, 320)}
                alt={story.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>

      {remaining > 0 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + 12)}
            className="inline-flex items-center gap-1.5 rounded-[5px] border border-gray-300 bg-white px-5 py-2 text-[12.5px] font-semibold text-[#171725] transition hover:border-[#be1f24] hover:text-[#be1f24]"
          >
            Load More {category} Stories
            <span className="font-mono text-[11px] text-gray-400">
              ({remaining} more)
            </span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
