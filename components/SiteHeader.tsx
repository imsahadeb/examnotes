"use client";

import { Suspense, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Home, Loader2, Search, User, X } from "lucide-react";
import { HeaderMetaWidget } from "@/components/HeaderMetaWidget";
import { StockBadge } from "@/components/StockBadge";
import { categoryToSlug, getArticlePath, getCategoryPath } from "@/lib/routes";
import { cn, formatPrice, optimizeImageUrl } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

interface SiteHeaderProps {
  siteName?: string;
  activeCategory?: string;
  hideNavRow?: boolean;
}

interface SearchHitInstrument {
  symbol: string;
  slug: string;
  name: string;
  assetClass: string;
  currency?: string;
  price: number | null;
  changePercent: number | null;
}

interface SearchHitArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  readTimeMinutes: number;
}

interface SearchPayload {
  query: string;
  instruments: SearchHitInstrument[];
  articles: SearchHitArticle[];
  tags: string[];
}

function HeaderNavItems({ activeCategory }: { activeCategory?: string }) {
  const pathname = usePathname();
  return <NavRow pathname={pathname} activeCategory={activeCategory} />;
}

const MARKETS_DROPDOWN_ITEMS = [
  { label: "Market Overview", href: "/markets", match: (p: string) => p === "/markets" },
  {
    label: "Market News",
    href: getCategoryPath("Markets"),
    match: (p: string) =>
      p.startsWith("/category/markets") || p.startsWith("/article/markets"),
  },
  {
    label: "Stocks",
    href: "/markets/stocks",
    match: (p: string) =>
      p.startsWith("/markets/stocks") ||
      p.startsWith("/category/stocks") ||
      p.startsWith("/article/stocks") ||
      (p.startsWith("/markets/") &&
        !["/markets/indices", "/markets/crypto", "/markets/forex", "/markets/ipo"].some(
          (x) => p.startsWith(x)
        )),
  },
  {
    label: "Indices",
    href: "/markets/indices",
    match: (p: string) => p.startsWith("/markets/indices"),
  },
  {
    label: "Commodities",
    href: getCategoryPath("Commodities"),
    match: (p: string) =>
      p.startsWith("/category/commodities") || p.startsWith("/article/commodities"),
  },
  {
    label: "Forex",
    href: "/markets/forex",
    match: (p: string) =>
      p.startsWith("/markets/forex") ||
      p.startsWith("/category/currencies") ||
      p.startsWith("/article/currencies"),
  },
  {
    label: "Crypto",
    href: "/markets/crypto",
    match: (p: string) =>
      p.startsWith("/markets/crypto") ||
      p.startsWith("/category/crypto") ||
      p.startsWith("/article/crypto"),
  },
  {
    label: "IPO",
    href: "/markets/ipo",
    match: (p: string) => p.startsWith("/markets/ipo"),
  },
];

const PRIMARY_EXTRA_LINKS = [
  { label: "Mutual Funds", href: "/mutual-funds", matchPrefix: "/mutual-funds" },
  { label: "Personal Finance", href: "/personal-finance", matchPrefix: "/personal-finance" },
  { label: "Brokers", href: "/brokers", matchPrefix: "/brokers" },
  { label: "Economy", href: getCategoryPath("Economy"), matchPrefix: "/category/economy", altPrefix: "/article/economy" },
  { label: "Analysis", href: getCategoryPath("Analysis"), matchPrefix: "/category/analysis", altPrefix: "/article/analysis" },
];

function NavRow({
  pathname,
  activeCategory,
}: {
  pathname: string;
  activeCategory?: string;
}) {
  const [marketsOpen, setMarketsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const clampedLeft = Math.min(
        Math.max(8, rect.left),
        Math.max(8, window.innerWidth - 220)
      );
      setMenuPos({ top: rect.bottom, left: clampedLeft });
    }
    setMarketsOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMarketsOpen(false), 120);
  };

  useEffect(() => {
    if (!marketsOpen) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setMarketsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMarketsOpen(false);
    };
    const onScroll = () => setMarketsOpen(false);
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [marketsOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Derive active category directly from pathname so header highlights instantly
  // on /category/<slug>, /article/<slug>/..., AND /markets/*
  const match = pathname.match(/^\/(?:category|article)\/([^/]+)/i);
  const pathCategorySlug = match ? match[1].toLowerCase() : null;
  const propCategorySlug = activeCategory ? categoryToSlug(activeCategory) : null;
  const effectiveCategorySlug = pathCategorySlug ?? propCategorySlug;
  const isMarketsSection =
    pathname === "/markets" ||
    pathname.startsWith("/markets/") ||
    MARKETS_DROPDOWN_ITEMS.some((item) => item.match(pathname)) ||
    ["markets", "stocks", "commodities", "currencies", "crypto"].includes(
      effectiveCategorySlug || ""
    );
  const isHomeActive =
    pathname === "/" && (!activeCategory || activeCategory === "All");

  return (
    <div className="no-scrollbar mx-auto flex h-[38px] max-w-[1440px] items-center gap-3 overflow-x-auto px-4 text-[11.5px] font-semibold uppercase tracking-[0.025em] text-[#171725] whitespace-nowrap sm:px-6 lg:px-8">
      <Link
        href="/"
        aria-label="Home"
        className={cn(
          "relative flex h-full shrink-0 items-center transition hover:text-[#be1f24]",
          isHomeActive ? "text-[#be1f24]" : "text-[#171725]"
        )}
      >
        <Home className="h-3.5 w-3.5" strokeWidth={2.2} />
      </Link>
      <Link
        href="/"
        className={cn(
          "relative flex h-full shrink-0 items-center transition hover:text-[#be1f24]",
          isHomeActive ? "text-[#be1f24]" : "text-[#171725]"
        )}
      >
        <span>Latest</span>
        {isHomeActive && (
          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
        )}
      </Link>

      {/* Markets Dropdown (Market Overview, Market News, Stocks, Indices, Commodities, Forex, Crypto, IPO) */}
      <span className="inline-flex h-full shrink-0 items-center gap-3">
        <span className="font-normal text-black/20">|</span>
        <div
          ref={triggerRef}
          className="relative flex h-full items-center"
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
        >
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={marketsOpen}
            onClick={() => {
              if (marketsOpen) setMarketsOpen(false);
              else openMenu();
            }}
            className={cn(
              "relative flex h-full items-center gap-1 uppercase transition hover:text-[#be1f24]",
              isMarketsSection || marketsOpen ? "text-[#be1f24]" : "text-[#171725]"
            )}
          >
            <span>Markets</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-150",
                marketsOpen && "rotate-180"
              )}
              strokeWidth={2.3}
            />
            {isMarketsSection && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
            )}
          </button>
        </div>
      </span>

      {/* Zero-duplicate primary sections */}
      {PRIMARY_EXTRA_LINKS.map((link) => {
        const linkCatSlug = link.matchPrefix.startsWith("/category/")
          ? link.matchPrefix.replace("/category/", "")
          : null;
        const isActive =
          pathname === link.matchPrefix ||
          pathname.startsWith(`${link.matchPrefix}/`) ||
          (link.altPrefix ? pathname.startsWith(link.altPrefix) : false) ||
          (linkCatSlug !== null && effectiveCategorySlug === linkCatSlug);

        return (
          <span
            key={link.href}
            className="inline-flex h-full shrink-0 items-center gap-3"
          >
            <span className="font-normal text-black/20">|</span>
            <Link
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex h-full items-center transition hover:text-[#be1f24]",
                isActive ? "text-[#be1f24]" : "text-[#171725]"
              )}
            >
              <span>{link.label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
              )}
            </Link>
          </span>
        );
      })}

      {/* Fixed dropdown avoids overflow-x clipping on mobile & desktop */}
      {marketsOpen && menuPos && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Markets menu"
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          }}
          onMouseLeave={scheduleClose}
          style={{ top: menuPos.top, left: menuPos.left }}
          className="fixed z-50 w-[208px] overflow-hidden rounded-b-[6px] border border-gray-200 border-t-2 border-t-[#be1f24] bg-white py-1 shadow-xl"
        >
          {MARKETS_DROPDOWN_ITEMS.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                role="menuitem"
                href={item.href}
                onClick={() => setMarketsOpen(false)}
                className={cn(
                  "block px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.025em] transition",
                  active
                    ? "bg-[#be1f24] text-white"
                    : "text-[#171725] hover:bg-[#be1f24] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function SiteHeader({
  siteName = "InvestingRadar",
  activeCategory,
  hideNavRow = false,
}: SiteHeaderProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<SearchPayload | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [memberEmail, setMemberEmail] = useState("");
  const [memberSubmitted, setMemberSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setDropdownOpen(false);
        setSignInOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Debounced instant search against /api/search
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as SearchPayload;
        setResults(data);
        setDropdownOpen(true);
      } catch {
        // Aborted or network blip
      } finally {
        setSearching(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function handleQueryChange(nextVal: string) {
    setQuery(nextVal);
    if (nextVal.trim().length < 2) {
      setResults(null);
      setSearching(false);
      setDropdownOpen(false);
    }
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileSearchOpen(false);
    setDropdownOpen(false);
    if (!trimmed) {
      router.push("/");
      return;
    }
    router.push(`/?q=${encodeURIComponent(trimmed)}`);
  }

  const hasDropdownContent =
    dropdownOpen &&
    query.trim().length >= 2 &&
    (searching ||
      (results &&
        (results.instruments.length > 0 ||
          results.articles.length > 0 ||
          results.tags.length > 0 ||
          !searching)));

  return (
    <header className="sticky top-0 z-40 w-full border-t border-b border-black/25 bg-white">
      {/* Row 1: Option E Brand + Date/Time/Weather + Pill Search + Sign In (60px) */}
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <BrandLogo siteName={siteName} size="sm" variant="dark" surfaceBorder="light" />
          <HeaderMetaWidget />
        </div>

        {/* Desktop Pill Search with Instant Autocomplete Dropdown */}
        <div
          ref={searchBoxRef}
          className="relative hidden max-w-[420px] flex-1 md:block"
        >
          <form
            onSubmit={handleSearch}
            className="flex items-center overflow-hidden rounded-full border border-black/25 bg-white focus-within:border-[#be1f24]"
          >
            <input
              ref={inputRef}
              type="search"
              value={query}
              onFocus={() => {
                if (query.trim().length >= 2 && results) setDropdownOpen(true);
              }}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search articles, stocks, NIFTY, gold... (Ctrl+K)"
              className="h-[34px] w-full bg-transparent px-4 text-[12.5px] text-[#171725] placeholder:text-gray-400 focus:outline-none"
            />
            {searching ? (
              <span className="flex h-[34px] w-[38px] shrink-0 items-center justify-center text-[#be1f24]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              </span>
            ) : (
              <button
                type="submit"
                aria-label="Search"
                className="flex h-[34px] w-[40px] shrink-0 items-center justify-center bg-[#be1f24] text-white transition hover:bg-[#9f191d]"
              >
                <Search className="h-3.5 w-3.5" strokeWidth={2.3} />
              </button>
            )}
          </form>

          {/* Instant Search Dropdown */}
          {hasDropdownContent && (
            <div className="absolute left-0 right-0 top-[40px] z-50 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl">
              {searching && !results && (
                <div className="px-4 py-4 text-center text-[12.5px] text-gray-500">
                  Searching markets &amp; news...
                </div>
              )}

              {results && results.instruments.length > 0 && (
                <div className="border-b border-gray-100 p-2.5">
                  <div className="mb-1.5 px-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Stocks &amp; Indices
                  </div>
                  <div className="space-y-0.5">
                    {results.instruments.map((inst) => {
                      const pos = (inst.changePercent ?? 0) >= 0;
                      return (
                        <Link
                          key={inst.symbol}
                          href={`/markets/${inst.slug}`}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 transition hover:bg-gray-50"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <StockBadge symbol={inst.symbol} size="sm" />
                            <div className="min-w-0">
                              <div className="truncate text-[12.5px] font-semibold text-[#171725]">
                                {inst.name}
                              </div>
                              <div className="font-mono text-[10.5px] text-gray-500">
                                {inst.symbol}
                              </div>
                            </div>
                          </div>
                          {inst.price !== null && (
                            <div className="shrink-0 text-right font-mono tabular-nums">
                              <div className="text-[12px] font-bold text-[#171725]">
                                {formatPrice(
                                  inst.price,
                                  inst.assetClass,
                                  inst.currency
                                )}
                              </div>
                              {inst.changePercent !== null && (
                                <div
                                  className={cn(
                                    "text-[10.5px] font-semibold",
                                    pos ? "text-[#047857]" : "text-[#be1f24]"
                                  )}
                                >
                                  {pos ? "+" : ""}
                                  {inst.changePercent.toFixed(2)}%
                                </div>
                              )}
                            </div>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {results && results.articles.length > 0 && (
                <div className="p-2.5">
                  <div className="mb-1.5 px-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Articles
                  </div>
                  <div className="space-y-1">
                    {results.articles.map((art) => (
                      <Link
                        key={art.id}
                        href={getArticlePath(art.category, art.slug)}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 rounded-md px-2 py-1.5 transition hover:bg-gray-50"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={optimizeImageUrl(art.imageUrl, 160)}
                          alt={art.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-10 w-14 shrink-0 rounded object-cover bg-gray-100"
                        />
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase text-[#be1f24]">
                            {art.category} · {art.readTimeMinutes}m
                          </div>
                          <div className="truncate text-[12.5px] font-medium text-[#171725]">
                            {art.title}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results && results.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 border-t border-gray-100 px-3 py-2">
                  <span className="text-[10px] font-bold uppercase text-gray-400">
                    Topics:
                  </span>
                  {results.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/?q=${encodeURIComponent(tag)}`}
                      onClick={() => setDropdownOpen(false)}
                      className="rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] font-medium text-gray-700 hover:border-[#be1f24] hover:text-[#be1f24]"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}

              {results &&
                results.instruments.length === 0 &&
                results.articles.length === 0 &&
                !searching && (
                  <div className="px-4 py-4 text-center text-[12.5px] text-gray-500">
                    No direct matches for &ldquo;{query.trim()}&rdquo;.
                  </div>
                )}

              <button
                type="button"
                onClick={handleSearch}
                className="flex w-full items-center justify-between border-t border-gray-100 bg-[#f8fafc] px-4 py-2 text-[12px] font-semibold text-[#1e3a8a] transition hover:bg-gray-100"
              >
                <span>See all results for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((o) => !o)}
            aria-label="Toggle search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-700 md:hidden"
          >
            {mobileSearchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMemberSubmitted(false);
              setSignInOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#be1f24] px-2.5 py-1.5 text-[12px] font-semibold text-white transition hover:bg-[#9f191d] sm:px-3.5"
          >
            <User className="h-3.5 w-3.5" />
            <span>Sign In</span>
          </button>
        </div>
      </div>

      {/* Mobile expandable search bar */}
      {mobileSearchOpen && (
        <form
          onSubmit={handleSearch}
          className="border-t border-gray-200 bg-[#f8fafc] px-4 py-2 md:hidden"
        >
          <div className="flex overflow-hidden rounded-full border border-black/25 bg-white">
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search articles, tickers..."
              className="h-9 w-full px-4 text-[13px] outline-none"
            />
            <button
              type="submit"
              className="bg-[#be1f24] px-4 text-[12px] font-bold text-white"
            >
              Go
            </button>
          </div>
        </form>
      )}

      {/* Row 2: Pipe-separated 36px navigation bar */}
      {!hideNavRow && (
        <nav
          aria-label="Primary categories"
          className="border-t border-black/20 bg-white"
        >
          <Suspense
            fallback={<NavRow pathname="" activeCategory={activeCategory} />}
          >
            <HeaderNavItems activeCategory={activeCategory} />
          </Suspense>
        </nav>
      )}

      {/* Clean Reader Sign-In Modal */}
      {signInOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Sign in to InvestingRadar"
          onClick={() => setSignInOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <BrandLogo siteName={siteName} size="sm" variant="dark" surfaceBorder="light" />
              <button
                type="button"
                onClick={() => setSignInOpen(false)}
                aria-label="Close sign in dialog"
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2 className="font-serif text-[22px] font-semibold text-[#171725]">
              Reader Sign In
            </h2>
            <p className="mt-1 text-[13px] text-gray-500">
              Free reader accounts for saved articles and custom NSE watchlists are launching soon.
            </p>
            {memberSubmitted ? (
              <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-[13px] font-medium text-[#047857]">
                Thanks! We&apos;ll notify <strong>{memberEmail}</strong> when reader sign-in opens.
              </div>
            ) : (
              <form
                className="mt-4 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (memberEmail.trim()) setMemberSubmitted(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  placeholder="Enter your email for early access"
                  className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13.5px] focus:border-[#be1f24] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 w-full rounded-md bg-[#be1f24] text-[13.5px] font-semibold text-white transition hover:bg-[#9f191d]"
                >
                  Notify Me at Launch
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
