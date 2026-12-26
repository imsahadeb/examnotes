import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-[12.5px] leading-none text-gray-500",
        className
      )}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={`${item.label}-${idx}`}
              className="inline-flex min-w-0 items-center gap-1.5"
            >
              {idx > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-gray-400"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-gray-600 transition hover:text-[#be1f24] hover:underline"
                >
                  {item.label}
                </Link>
              ) : isLast && item.href ? (
                <Link
                  href={item.href}
                  aria-current="page"
                  className="font-medium text-[#171725] underline decoration-[#be1f24]/60 underline-offset-4 transition hover:text-[#be1f24]"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "truncate max-w-[240px] sm:max-w-[360px]",
                    isLast ? "font-medium text-[#171725]" : "text-gray-600"
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
