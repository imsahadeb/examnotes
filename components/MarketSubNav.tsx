"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { useNavItems } from "@/components/useNavItems";
import { cn } from "@/lib/utils";

function MarketSubNavRow({ pathname }: { pathname: string }) {
  const navItems = useNavItems();
  const subLinks = navItems
    .filter((n) => n.location === "sub_markets" && n.enabled && !n.parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const isStockDetail =
    pathname.startsWith("/markets/") &&
    !subLinks.some(
      (l) =>
        l.href !== "/markets" &&
        l.href.startsWith("/markets/") &&
        pathname.startsWith(l.href)
    );

  return (
    <nav
      aria-label="Market overview navigation"
      className="no-scrollbar mx-auto flex h-[38px] max-w-[1440px] items-center gap-3 overflow-x-auto px-4 text-[11.5px] font-semibold uppercase tracking-[0.025em] whitespace-nowrap sm:px-6 lg:px-8"
    >
      <Link
        href="/"
        aria-label="Home"
        className="flex h-full shrink-0 items-center text-[#171725] transition hover:text-[#be1f24]"
      >
        <Home className="h-3.5 w-3.5" strokeWidth={2.2} />
      </Link>
      {subLinks.map((item) => {
        const isOverview = item.href === "/markets";
        const isActive = isOverview
          ? pathname === "/markets"
          : pathname === item.href ||
            pathname.startsWith(`${item.href}/`) ||
            (item.href === "/markets/stocks" && isStockDetail);
        const isExt = /^https?:\/\//i.test(item.href) || item.openInNewTab;

        return (
          <span
            key={item.id}
            className="inline-flex h-full shrink-0 items-center gap-3"
          >
            <span className="font-normal text-black/20">|</span>
            {isExt ? (
              <a
                href={item.href}
                target={item.openInNewTab ? "_blank" : undefined}
                rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                className="relative flex h-full items-center text-[#171725] transition hover:text-[#be1f24]"
              >
                <span>{item.label}</span>
              </a>
            ) : (
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center gap-1 transition hover:text-[#be1f24]",
                  isActive ? "text-[#be1f24]" : "text-[#171725]"
                )}
              >
                <span>{item.label}</span>
                {isOverview && <ChevronRight className="h-3.5 w-3.5" />}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
                )}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

function MarketSubNavInner() {
  const pathname = usePathname();
  return <MarketSubNavRow pathname={pathname} />;
}

export function MarketSubNav() {
  return (
    <div className="border-b border-black/20 bg-white">
      <Suspense fallback={<MarketSubNavRow pathname="" />}>
        <MarketSubNavInner />
      </Suspense>
    </div>
  );
}
