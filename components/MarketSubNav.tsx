"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { getCategoryPath } from "@/lib/routes";
import { cn } from "@/lib/utils";

const MARKET_LINKS = [
  { label: "Market News", href: getCategoryPath("Markets"), match: "/category/markets" },
  { label: "Stocks", href: "/markets/stocks", match: "/markets/stocks" },
  { label: "Indices", href: "/markets/indices", match: "/markets/indices" },
  { label: "Commodities", href: getCategoryPath("Commodities"), match: "/category/commodities" },
  { label: "Forex", href: "/markets/forex", match: "/markets/forex" },
  { label: "Crypto", href: "/markets/crypto", match: "/markets/crypto" },
  { label: "IPO", href: "/markets/ipo", match: "/markets/ipo" },
];

function MarketSubNavRow({ pathname }: { pathname: string }) {
  const isOverview = pathname === "/markets";
  const isStockDetail =
    pathname.startsWith("/markets/") &&
    !MARKET_LINKS.some((l) => l.match.startsWith("/markets/") && pathname.startsWith(l.match));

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
      <span className="font-normal text-black/20">|</span>
      <Link
        href="/markets"
        aria-current={isOverview ? "page" : undefined}
        className={cn(
          "relative flex h-full shrink-0 items-center gap-1 transition hover:text-[#be1f24]",
          isOverview ? "text-[#be1f24]" : "text-[#171725]"
        )}
      >
        <span>Market Overview</span>
        <ChevronRight className="h-3.5 w-3.5" />
        {isOverview && (
          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
        )}
      </Link>
      {MARKET_LINKS.map((item) => {
        const isActive =
          pathname === item.match ||
          pathname.startsWith(`${item.match}/`) ||
          (item.match === "/markets/stocks" && isStockDetail);
        return (
          <span
            key={item.href}
            className="inline-flex h-full shrink-0 items-center gap-3"
          >
            <span className="font-normal text-black/20">|</span>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex h-full items-center transition hover:text-[#be1f24]",
                isActive ? "text-[#be1f24]" : "text-[#171725]"
              )}
            >
              <span>{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
              )}
            </Link>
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
