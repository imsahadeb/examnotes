"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ChevronsRight, Eye, Flame } from "lucide-react";
import { StockBadge } from "@/components/StockBadge";
import type { NseEventItem, NseIpoItem, NseLiveSnapshot } from "@/lib/nse-live";
import { symbolToSlug } from "@/lib/tradingview";
import type { CompactHomeCard } from "@/lib/public-cache";
import { getArticlePath } from "@/lib/routes";
import type { MarketQuote, NewsCategory } from "@/lib/types";
import { NEWS_CATEGORIES } from "@/lib/types";
import { cn, formatPrice, formatRelativeTime, optimizeImageUrl } from "@/lib/utils";

/* ==================== 1. TRENDING STRIP ==================== */

export function TrendingStrip({ articles }: { articles: CompactHomeCard[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || articles.length <= 1) return;
    const el = scrollRef.current;
    if (!el) return;
    const timer = setInterval(() => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 260, behavior: "smooth" });
      }
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, articles.length]);

  if (articles.length === 0) return null;

  function scrollBy(delta: number) {
    const el = scrollRef.current;
    if (!el) return;
    if (delta > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (delta < 0 && el.scrollLeft <= 4) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: delta, behavior: "smooth" });
    }
  }

  return (
    <div
      className="w-full bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 border-b border-black/10 py-1.5 text-[12px]">
        <span className="inline-flex shrink-0 items-center gap-1 pr-1 font-bold uppercase text-[#171725]">
          <Flame className="h-3.5 w-3.5 text-[#be1f24]" />
          Trending :
        </span>
        <div
          ref={scrollRef}
          className="no-scrollbar flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto whitespace-nowrap"
        >
          {articles.map((art, idx) => (
            <span key={art.id} className="inline-flex shrink-0 items-center gap-2.5">
              {idx > 0 && <span className="text-black/25">|</span>}
              <Link
                href={getArticlePath(art.category, art.slug)}
                className="max-w-[190px] truncate text-[#171725] transition hover:text-[#be1f24] sm:max-w-[230px]"
                title={art.title}
              >
                {art.title}
              </Link>
            </span>
          ))}
        </div>
        <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => scrollBy(-260)}
            aria-label="Scroll trending left"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-black/30 text-[#171725] transition hover:border-[#be1f24] hover:text-[#be1f24]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(260)}
            aria-label="Scroll trending right"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-black/70 text-[#171725] transition hover:border-[#be1f24] hover:text-[#be1f24]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== 1A. HERO LEAD AUTO-SLIDING CAROUSEL ==================== */

export function HeroLeadCarousel({ articles }: { articles: CompactHomeCard[] }) {
  const slides = articles.slice(0, 5);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;
  const current = slides[active % slides.length];

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <div
      className="group relative min-h-[240px] w-full overflow-hidden rounded-[6px] bg-gray-900 sm:min-h-[350px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, idx) => {
        const isCurrent = idx === active % slides.length;
        return (
          <Link
            key={slide.id}
            href={getArticlePath(slide.category, slide.slug)}
            aria-hidden={!isCurrent}
            tabIndex={isCurrent ? 0 : -1}
            className={cn(
              "absolute inset-0 block transition-opacity duration-500",
              isCurrent ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={optimizeImageUrl(slide.imageUrl, 1200)}
              alt={slide.imageAlt}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "low"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
              <span className="rounded-[2px] bg-[#be1f24] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                {slide.category}
              </span>
              <span className="rounded-[2px] bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-xs">
                {formatRelativeTime(slide.publishedAt ?? slide.createdAt)} ·{" "}
                {slide.readTimeMinutes}m read
              </span>
              <span className="inline-flex items-center gap-1 rounded-[2px] bg-black/55 px-2 py-0.5 font-mono text-[10px] font-medium text-white/95 backdrop-blur-xs tabular-nums">
                <Eye className="h-2.5 w-2.5" />
                {(slide.viewCount ?? 0).toLocaleString("en-IN")}
              </span>
            </div>
            <span className="absolute right-3 top-3 rounded-[2px] bg-[#be1f24] px-2 py-0.5 text-[10px] font-black tracking-wide text-white">
              MD
            </span>
            <div className="absolute bottom-0 left-0 right-0 p-4 pb-9 sm:p-5 sm:pb-10">
              {idx === 0 ? (
                <h1 className="font-serif text-[19px] font-semibold leading-[1.24] text-white transition group-hover:text-red-100 sm:text-[28px]">
                  {slide.title}
                </h1>
              ) : (
                <h2 className="font-serif text-[19px] font-semibold leading-[1.24] text-white transition group-hover:text-red-100 sm:text-[28px]">
                  {slide.title}
                </h2>
              )}
            </div>
          </Link>
        );
      })}

      {/* Controls */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous story"
            className="absolute left-2.5 top-1/2 z-20 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition hover:bg-[#be1f24] group-hover:opacity-100 sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next story"
            className="absolute right-2.5 top-1/2 z-20 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition hover:bg-[#be1f24] group-hover:opacity-100 sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between sm:left-5 sm:right-5">
            <div className="flex items-center gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={`dot-${s.id}`}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    idx === active % slides.length
                      ? "w-6 bg-[#be1f24]"
                      : "w-1.5 bg-white/55 hover:bg-white"
                  )}
                />
              ))}
            </div>
            <span className="font-mono text-[10.5px] font-semibold text-white/85">
              {(active % slides.length) + 1} / {slides.length} ·{" "}
              {current.category}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/* ==================== 1B. LIVE 3-SLOT VERTICAL MARKET PULSE BAR ==================== */

function PulseSlot({
  items,
  label,
  paused,
  initialDelayMs,
  className,
}: {
  items: MarketQuote[];
  label: string;
  paused: boolean;
  initialDelayMs: number;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    let intervalId: ReturnType<typeof setInterval> | null = null;
    const timeoutId = setTimeout(() => {
      setIdx((prev) => (prev + 1) % items.length);
      intervalId = setInterval(() => {
        setIdx((prev) => (prev + 1) % items.length);
      }, 3600);
    }, 3600 + initialDelayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [paused, items.length, initialDelayMs]);

  if (items.length === 0) return null;
  const q = items[idx % items.length];
  const pos = q.changePercent >= 0;

  return (
    <div
      className={cn(
        "relative h-[38px] min-w-0 overflow-hidden bg-white sm:h-[34px]",
        className
      )}
    >
      <Link
        key={`${label}-${q.symbol}-${idx}`}
        href={`/markets/${symbolToSlug(q.symbol)}`}
        className="animate-pulse-reveal-up flex h-[38px] items-center justify-center gap-1.5 px-2.5 text-[11.5px] transition-colors hover:bg-gray-50 hover:text-[#be1f24] sm:h-[34px] sm:px-3 sm:text-[12px]"
      >
        <span className="shrink-0 rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-[#475569]">
          {label}
        </span>
        <span className="truncate font-bold text-[#171725]">{q.name}:</span>
        <span className="shrink-0 font-mono font-bold tabular-nums text-[#171725]">
          {formatPrice(q.price, q.assetClass, q.currency)}
        </span>
        <span
          className={cn(
            "shrink-0 font-mono text-[11px] font-bold tabular-nums sm:text-[11.5px]",
            pos ? "text-[#047857]" : "text-[#be1f24]"
          )}
        >
          ({pos ? "+" : ""}
          {q.changePercent.toFixed(2)}%)
        </span>
      </Link>
    </div>
  );
}

function resolvePulseList(
  quotes: MarketQuote[],
  syms: string[],
  fallbackExchange: "NSE" | "BSE" | "GLOBAL"
): MarketQuote[] {
  const ordered = syms
    .map((s) => quotes.find((q) => q.symbol.toUpperCase() === s.toUpperCase()))
    .filter((q): q is MarketQuote => Boolean(q));
  if (ordered.length > 0) return ordered.slice(0, 10);
  return quotes
    .filter((q) => q.assetClass === "Indices" && q.exchange === fallbackExchange)
    .slice(0, 10);
}

export function MarketPulseBar({
  quotes: initialQuotes,
  groups,
}: {
  quotes: MarketQuote[];
  groups: { nse: string[]; bse: string[]; world: string[] };
}) {
  const [quotes, setQuotes] = useState<MarketQuote[]>(initialQuotes);
  const [paused, setPaused] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<"nse" | "bse" | "world">("nse");

  // Quietly refresh live market prices every 45 seconds
  useEffect(() => {
    const timer = setInterval(async () => {
      try {
        const res = await fetch("/api/markets", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { quotes?: MarketQuote[] };
        if (Array.isArray(data.quotes) && data.quotes.length > 0) {
          setQuotes(data.quotes);
        }
      } catch {
        // Keep last rendered prices smoothly
      }
    }, 45_000);
    return () => clearInterval(timer);
  }, []);

  const nseList = useMemo(
    () => resolvePulseList(quotes, groups.nse, "NSE"),
    [quotes, groups.nse]
  );
  const bseList = useMemo(
    () => resolvePulseList(quotes, groups.bse, "BSE"),
    [quotes, groups.bse]
  );
  const worldList = useMemo(
    () => resolvePulseList(quotes, groups.world, "GLOBAL"),
    [quotes, groups.world]
  );

  if (nseList.length === 0 && bseList.length === 0 && worldList.length === 0) {
    return null;
  }

  const activeMobileItems =
    mobileGroup === "bse"
      ? bseList
      : mobileGroup === "world"
      ? worldList
      : nseList;
  const activeMobileLabel =
    mobileGroup === "bse" ? "BSE" : mobileGroup === "world" ? "World" : "NSE";

  return (
    <div
      className="mx-auto mt-2.5 max-w-[1440px] px-4 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Mobile (< sm): stacked 2-row strip with NSE | BSE | World switcher */}
      <div className="overflow-hidden border border-black/20 bg-white sm:hidden">
        <div className="flex items-center justify-between gap-2 bg-[#2d2d55] px-2.5 py-1.5 text-white">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Market Pulse
          </span>
          <div className="flex items-center gap-1">
            {(
              [
                ["nse", "NSE", nseList.length],
                ["bse", "BSE", bseList.length],
                ["world", "World", worldList.length],
              ] as const
            )
              .filter(([, , len]) => len > 0)
              .map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMobileGroup(id)}
                  className={cn(
                    "rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide transition",
                    mobileGroup === id
                      ? "bg-white text-[#2d2d55]"
                      : "bg-white/15 text-white/85 hover:bg-white/25"
                  )}
                >
                  {label}
                </button>
              ))}
          </div>
        </div>
        <PulseSlot
          key={`mobile-${mobileGroup}`}
          items={activeMobileItems.length > 0 ? activeMobileItems : nseList}
          label={activeMobileItems.length > 0 ? activeMobileLabel : "NSE"}
          paused={paused}
          initialDelayMs={0}
        />
      </div>

      {/* Tablet & Desktop (sm+): single-row 3-slot staggered bar */}
      <div className="hidden items-stretch overflow-hidden border border-black/20 bg-white text-[12px] sm:flex">
        <span className="flex h-[34px] shrink-0 items-center gap-1.5 bg-[#2d2d55] px-3 text-[10.5px] font-bold uppercase tracking-wider text-white">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Market Pulse
        </span>

        <div className="grid min-w-0 flex-1 grid-cols-2 divide-x divide-black/15 md:grid-cols-3">
          <PulseSlot
            items={nseList}
            label="NSE"
            paused={paused}
            initialDelayMs={0}
          />
          <PulseSlot
            items={bseList}
            label="BSE"
            paused={paused}
            initialDelayMs={1100}
          />
          <PulseSlot
            items={worldList}
            label="World"
            paused={paused}
            initialDelayMs={2200}
            className="hidden md:block"
          />
        </div>
      </div>
    </div>
  );
}

/* ==================== 2. NEWS AT A GLANCE (4×4 WIRE GRID) ==================== */

export function NewsAtAGlanceBand({ articles }: { articles: CompactHomeCard[] }) {
  const [activeCat, setActiveCat] = useState<"All" | NewsCategory>("All");
  const [page, setPage] = useState(1);
  const pageSize = 16;

  const filtered = useMemo(() => {
    if (activeCat === "All") return articles;
    return articles.filter(
      (a) =>
        a.category === activeCat || (a.categories ?? []).includes(activeCat)
    );
  }, [articles, activeCat]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <h2 className="text-[28px] font-bold tracking-tight text-[#171725] sm:text-[32px]">
          News at <span className="font-serif italic font-normal">a Glance</span>
        </h2>
        <div className="h-px flex-1 bg-black/45" />
      </div>

      {/* Category tabs */}
      <div className="no-scrollbar mt-4 flex items-center gap-5 overflow-x-auto border-b border-black/15 text-[11.5px] font-bold uppercase tracking-wide whitespace-nowrap">
        {(["All", ...NEWS_CATEGORIES] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setActiveCat(tab);
              setPage(1);
            }}
            className={cn(
              "shrink-0 border-b-2 pb-2.5 transition",
              activeCat === tab
                ? "border-[#be1f24] text-[#be1f24]"
                : "border-transparent text-gray-600 hover:text-[#171725]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 4×4 dense wire grid */}
      {pageItems.length === 0 ? (
        <div className="mt-6 border border-dashed border-gray-300 bg-[#f8fafc] py-10 text-center text-[13.5px] text-gray-500">
          No published dispatches in {activeCat} yet.
        </div>
      ) : (
        <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {pageItems.map((art, i) => (
            <Link
              key={art.id}
              href={getArticlePath(art.category, art.slug)}
              className={cn(
                "group block border-b border-gray-200 pb-3.5",
                i % 4 !== 3 && "lg:border-r lg:border-r-gray-200 lg:pr-4"
              )}
            >
              <h3 className="text-[13.5px] font-bold leading-[19px] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                {art.title}
              </h3>
              <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[11px] text-gray-400">
                <span>{(art.publishedAt ?? art.createdAt).slice(0, 10)}</span>
                <span className="inline-flex items-center gap-1 font-medium text-gray-400 tabular-nums">
                  <Eye className="h-3 w-3" />
                  {(art.viewCount ?? 0).toLocaleString("en-IN")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-1.5 text-[12px]">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage(safePage - 1)}
            className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 text-gray-600 transition hover:border-gray-400 disabled:opacity-40"
            aria-label="Previous page"
          >
            ‹
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
            const num = idx + 1;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded font-semibold transition",
                  safePage === num
                    ? "bg-[#171725] text-white"
                    : "border border-gray-200 text-gray-700 hover:bg-gray-100"
                )}
              >
                {num}
              </button>
            );
          })}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage(safePage + 1)}
            className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 text-gray-600 transition hover:border-gray-400 disabled:opacity-40"
            aria-label="Next page"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

/* ==================== 3. ECONOMY TABBED QUOTE CARDS ==================== */

export function EconomyQuotesPanel({ quotes }: { quotes: MarketQuote[] }) {
  const [tab, setTab] = useState<"FX" | "METALS" | "INDICES">("FX");

  const list = useMemo(() => {
    if (tab === "FX") {
      return quotes.filter((q) => q.assetClass === "Currencies").slice(0, 3);
    }
    if (tab === "METALS") {
      return quotes.filter((q) => q.assetClass === "Commodities").slice(0, 3);
    }
    const idxPreferred = ["NIFTY", "SENSEX", "SPX"]
      .map((sym) => quotes.find((q) => q.symbol === sym))
      .filter((q): q is MarketQuote => Boolean(q));
    return idxPreferred.length > 0
      ? idxPreferred
      : quotes.filter((q) => q.assetClass === "Indices").slice(0, 3);
  }, [quotes, tab]);

  const fallback = quotes.slice(0, 3);
  const items = list.length > 0 ? list : fallback;

  return (
    <div>
      <Link
        href="/markets"
        className="text-[14px] font-semibold uppercase tracking-wide text-[#be1f24] hover:underline"
      >
        Market Snapshot »
      </Link>
      <div className="mt-2 flex gap-4 border-b border-black/15 pb-1 text-[11px] font-bold">
        {(["FX", "METALS", "INDICES"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "pb-1 transition",
              tab === t
                ? "border-b-2 border-[#be1f24] text-[#171725]"
                : "text-gray-500 hover:text-[#171725]"
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-2.5 space-y-2.5">
        {items.map((q) => {
          const pos = q.changePercent >= 0;
          return (
            <Link
              key={q.symbol}
              href={`/markets/${symbolToSlug(q.symbol)}`}
              className="block rounded-[6px] bg-[#e8e8e9] p-3 transition hover:bg-[#dcdcdf]"
            >
              <div className="truncate text-[13px] font-bold text-[#171725]">
                {q.name}
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1 text-[11px]">
                <div>
                  <div className="text-gray-500">Price</div>
                  <div className="font-mono font-bold tabular-nums text-[#171725]">
                    {formatPrice(q.price, q.assetClass, q.currency)}
                  </div>
                </div>
                <div>
                  <div className="text-gray-500">Net Chg</div>
                  <div
                    className={cn(
                      "font-mono font-bold tabular-nums",
                      pos ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {q.change >= 0 ? "+" : ""}
                    {q.change.toFixed(2)}
                  </div>
                </div>
                <div>
                  <div className="text-gray-500">Chg (%)</div>
                  <div
                    className={cn(
                      "font-mono font-bold tabular-nums",
                      pos ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {pos ? "+" : ""}
                    {q.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 4. DARK-NAVY INSIGHTS + WEEKLY BRIEFING ==================== */

export function InsightsDarkBand({
  siteName,
  quotes,
  articles,
  weeklyBriefings,
}: {
  siteName: string;
  quotes: MarketQuote[];
  articles: CompactHomeCard[];
  weeklyBriefings: CompactHomeCard[];
}) {
  const pillQuotes = useMemo(() => {
    const preferred = ["RELIANCE", "NIFTY", "SENSEX", "TCS", "HDFCBANK", "SPX", "XAU/USD"];
    const found = preferred
      .map((sym) => quotes.find((q) => q.symbol.toUpperCase() === sym))
      .filter((q): q is MarketQuote => Boolean(q));
    return (found.length >= 3 ? found : quotes).slice(0, 5);
  }, [quotes]);

  const [selectedSymbol, setSelectedSymbol] = useState(
    pillQuotes[0]?.symbol ?? ""
  );

  const matchingArticles = useMemo(() => {
    if (!selectedSymbol) return articles;
    const hit = articles.filter(
      (a) =>
        a.tickers.some((t) => t.toUpperCase() === selectedSymbol.toUpperCase()) ||
        a.title.toLowerCase().includes(selectedSymbol.toLowerCase().split("/")[0])
    );
    return hit.length >= 2 ? hit : articles;
  }, [articles, selectedSymbol]);

  const leftList = matchingArticles.slice(1, 4);
  const feature = matchingArticles[0] ?? articles[0] ?? null;

  return (
    <section className="relative">
      <div className="bg-[#171725] pt-6 pb-5 text-white lg:pt-7 lg:pb-14">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <h2 className="inline-flex min-w-0 shrink-0 items-center gap-1.5 text-[21px] font-bold leading-none sm:text-[26px] lg:text-[28px]">
                <span className="truncate">
                  {siteName} <span className="font-serif italic font-normal">insights</span>
                </span>
                <ChevronsRight className="h-5 w-5 shrink-0 translate-y-[1px] text-[#be1f24]" strokeWidth={2.5} />
              </h2>
              <div className="h-px flex-1 bg-white/25" />
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0">
              {pillQuotes.map((q) => {
                const pos = q.changePercent >= 0;
                const active = q.symbol === selectedSymbol;
                return (
                  <button
                    key={q.symbol}
                    type="button"
                    onClick={() => setSelectedSymbol(q.symbol)}
                    className={cn(
                      "flex min-w-[116px] shrink-0 items-center gap-2 rounded-[6px] px-2.5 py-2 text-left transition sm:min-w-[138px] sm:gap-2.5 sm:px-3 lg:min-w-[142px] lg:rounded-t-[6px] lg:rounded-b-none",
                      active
                        ? "bg-white text-[#171725]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    )}
                  >
                    <StockBadge symbol={q.symbol} size="sm" />
                    <div className="min-w-0">
                      <div className="truncate text-[11.5px] font-bold sm:text-[12px]">
                        {q.symbol}
                      </div>
                      <div
                        className={cn(
                          "font-mono text-[10.5px] font-semibold tabular-nums sm:text-[11px]",
                          pos ? "text-[#16a34a]" : "text-[#ef4444]"
                        )}
                      >
                        {pos ? "▲" : "▼"} {pos ? "+" : ""}
                        {q.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden items-center lg:col-span-4 lg:flex">
            <h3 className="text-[14px] font-bold uppercase tracking-[0.08em] text-white">
              Your Weekly Briefing
            </h3>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-4 pb-8 sm:px-6 lg:-mt-10 lg:px-8 lg:pt-0">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-b-[6px] bg-white lg:col-span-8 lg:pt-4">
            <div className="grid gap-4 md:grid-cols-12">
              <div className="order-2 divide-y divide-black/15 md:order-1 md:col-span-4">
                {leftList.map((item) => (
                  <Link
                    key={item.id}
                    href={getArticlePath(item.category, item.slug)}
                    className="group block py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span>
                        <span className="font-medium text-[#BF1F24]">
                          {item.category}
                        </span>
                        <span className="mx-1.5 text-gray-300">·</span>
                        <span className="text-gray-400">
                          {formatRelativeTime(item.publishedAt ?? item.createdAt)}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-mono font-medium text-gray-400 tabular-nums">
                        <Eye className="h-3 w-3" />
                        {(item.viewCount ?? 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <h4 className="mt-1 text-[13.5px] font-medium leading-[19px] text-[#171725] transition group-hover:text-[#be1f24] line-clamp-3">
                      {item.title}
                    </h4>
                  </Link>
                ))}
              </div>

              {feature && (
                <Link
                  href={getArticlePath(feature.category, feature.slug)}
                  className="group relative order-1 min-h-[210px] overflow-hidden rounded-[6px] bg-gray-900 sm:min-h-[250px] md:order-2 md:col-span-8"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={optimizeImageUrl(feature.imageUrl, 960)}
                    alt={feature.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[2px] bg-black/55 px-2 py-0.5 font-mono text-[10px] font-medium text-white/95 backdrop-blur-xs tabular-nums">
                    <Eye className="h-2.5 w-2.5" />
                    {(feature.viewCount ?? 0).toLocaleString("en-IN")}
                  </span>
                  <h3 className="font-serif absolute bottom-0 left-0 right-0 p-4 text-[18px] font-semibold leading-snug text-white group-hover:text-red-100 sm:text-[21px]">
                    {feature.title}
                  </h3>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Your Weekly Briefing (1, 2, 3) */}
          <div className="space-y-3 border-t border-gray-200 pt-5 lg:col-span-4 lg:border-t-0 lg:pt-0">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#171725] lg:hidden">
              Your Weekly Briefing
            </h3>
            {weeklyBriefings.slice(0, 3).map((item, idx) => (
              <Link
                key={item.id}
                href={getArticlePath(item.category, item.slug)}
                className="group relative block h-[78px] overflow-hidden rounded-[6px] bg-slate-900 sm:h-[88px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={optimizeImageUrl(item.imageUrl, 480)}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/35" />
                <div className="relative z-10 flex h-full items-center gap-3 px-4">
                  <span className="font-serif text-[34px] font-bold leading-none text-white/95 sm:text-[42px]">
                    {idx + 1}
                  </span>
                  <p className="text-[12.5px] font-semibold leading-snug text-white line-clamp-2 group-hover:text-red-100">
                    {item.title}
                  </p>
                  <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white/95 backdrop-blur-xs tabular-nums">
                    <Eye className="h-2.5 w-2.5" />
                    {(item.viewCount ?? 0).toLocaleString("en-IN")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== 5. DYNAMIC NSE MARKET MOVERS ZEBRA TABLE ==================== */

export function MarketMoversTable({
  quotes,
  nse,
}: {
  quotes: MarketQuote[];
  nse?: NseLiveSnapshot;
}) {
  const [tab, setTab] = useState<"active" | "gainers" | "losers" | "high52">("active");

  const rows = useMemo(() => {
    if (nse) {
      const picked =
        tab === "gainers"
          ? nse.gainers
          : tab === "losers"
          ? nse.losers
          : tab === "high52"
          ? nse.high52
          : nse.mostActive;
      if (picked.length > 0) {
        return picked.slice(0, 7).map((item) => ({
          symbol: item.symbol,
          name: item.name,
          price: item.price,
          change: item.change,
          changePercent: item.changePercent,
          meta: item.turnover || (item.high52 ? `52W: ₹${item.high52.toFixed(0)}` : ""),
          isInr: true,
          assetClass: "Stocks" as const,
        }));
      }
    }
    const copy = [...quotes];
    const list =
      tab === "gainers"
        ? copy.sort((a, b) => b.changePercent - a.changePercent)
        : tab === "losers"
        ? copy.sort((a, b) => a.changePercent - b.changePercent)
        : copy;
    return list.slice(0, 7).map((q) => ({
      symbol: q.symbol,
      name: q.name,
      price: q.price,
      change: q.change,
      changePercent: q.changePercent,
      meta: "",
      isInr: q.currency === "INR",
      assetClass: q.assetClass,
    }));
  }, [quotes, nse, tab]);

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-2">
        <Link
          href="/markets"
          className="text-[14px] font-semibold uppercase tracking-wide text-[#be1f24] hover:underline"
        >
          NSE Market Movers »
        </Link>
        <div className="no-scrollbar flex max-w-full gap-3 overflow-x-auto whitespace-nowrap text-[11px] font-bold uppercase">
          {(
            [
              ["active", "Active"],
              ["gainers", "Gainers"],
              ["losers", "Losers"],
              ["high52", "52W High"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "shrink-0 pb-1 transition",
                tab === id
                  ? "border-b-2 border-[#be1f24] text-[#171725]"
                  : "text-gray-500 hover:text-[#171725]"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="mt-1 w-full min-w-0 text-left text-[12px] sm:min-w-[460px] sm:text-[12.5px]">
          <thead>
            <tr className="border-b border-gray-200 text-[11px] text-gray-500">
              <th className="py-2 font-medium">Stock</th>
              <th className="py-2 text-right font-medium sm:text-left">Price</th>
              <th className="hidden py-2 font-medium sm:table-cell">Change</th>
              <th className="py-2 text-right font-medium">Chg %</th>
            </tr>
          </thead>
          <tbody key={tab} className="divide-y divide-gray-100">
            {rows.map((q, i) => {
              const pos = q.changePercent >= 0;
              return (
                <tr key={`${tab}-${q.symbol}`} className={i % 2 === 1 ? "bg-[#f8f9fa]" : "bg-white"}>
                  <td className="max-w-[175px] py-2 pr-2 font-semibold text-[#171725] sm:max-w-none">
                    <Link
                      href={`/markets/${symbolToSlug(q.symbol)}`}
                      className="flex min-w-0 items-center gap-2 hover:text-[#be1f24]"
                    >
                      <StockBadge symbol={q.symbol} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate leading-tight">{q.name}</div>
                        {q.meta && (
                          <div className="truncate font-mono text-[10px] font-normal text-gray-400">
                            {q.meta}
                          </div>
                        )}
                      </div>
                    </Link>
                  </td>
                  <td className="whitespace-nowrap py-2 text-right font-mono tabular-nums sm:text-left">
                    {formatPrice(q.price, q.assetClass, q.isInr ? "INR" : undefined)}
                  </td>
                  <td
                    className={cn(
                      "hidden whitespace-nowrap py-2 font-mono tabular-nums sm:table-cell",
                      pos ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {q.change >= 0 ? "+" : ""}
                    {q.change.toFixed(2)}
                  </td>
                  <td
                    className={cn(
                      "whitespace-nowrap py-2 pl-2 text-right font-mono font-bold tabular-nums",
                      pos ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {pos ? "+" : ""}
                    {q.changePercent.toFixed(2)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ==================== 7. HERO SIDEBAR TABBED MARKET WATCH ==================== */

export function HeroMarketSidebar({
  quotes,
  nse,
}: {
  quotes: MarketQuote[];
  nse: NseLiveSnapshot;
}) {
  const [tab, setTab] = useState<
    "indices" | "gainers" | "losers" | "high52" | "low52"
  >("gainers");

  const items = useMemo(() => {
    if (tab === "indices") {
      return quotes
        .filter((q) => q.assetClass === "Indices")
        .slice(0, 10)
        .map((q) => ({
          symbol: q.symbol,
          name: q.name,
          sub: q.exchange || q.region || "Index",
          price: q.price,
          change: q.change,
          changePercent: q.changePercent,
          assetClass: "Indices" as const,
          currency: q.currency,
        }));
    }
    const source =
      tab === "gainers"
        ? nse.gainers
        : tab === "losers"
        ? nse.losers
        : tab === "high52"
        ? nse.high52
        : nse.low52;

    if (source.length > 0) {
      return source.slice(0, 10).map((m) => ({
        symbol: m.symbol,
        name: m.name,
        sub:
          (tab === "high52" || tab === "low52") && m.high52
            ? `52W: ₹${m.high52.toFixed(0)}`
            : m.turnover || m.volume || "NSE",
        price: m.price,
        change: m.change,
        changePercent: m.changePercent,
        assetClass: "Stocks" as const,
        currency: "INR" as const,
      }));
    }

    const fallback = [...quotes].filter((q) => q.assetClass === "Stocks");
    if (tab === "losers" || tab === "low52") {
      fallback.sort((a, b) => a.changePercent - b.changePercent);
    } else {
      fallback.sort((a, b) => b.changePercent - a.changePercent);
    }
    return fallback.slice(0, 10).map((q) => ({
      symbol: q.symbol,
      name: q.name,
      sub: q.symbol,
      price: q.price,
      change: q.change,
      changePercent: q.changePercent,
      assetClass: q.assetClass,
      currency: q.currency,
    }));
  }, [quotes, nse, tab]);

  const tabHeading =
    tab === "indices"
      ? "Indices"
      : tab === "gainers"
      ? "Top Gainers"
      : tab === "losers"
      ? "Top Losers"
      : tab === "high52"
      ? "52-Week High"
      : "52-Week Low";

  return (
    <div className="overflow-hidden rounded-[6px] border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 bg-[#f8fafc] px-3 py-2.5">
        <Link
          href="/markets"
          className="inline-flex items-center gap-1 text-[13.5px] font-bold uppercase tracking-[0.05em] text-[#be1f24] hover:underline"
        >
          {tabHeading}
          <ChevronsRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </Link>
        <span className="font-mono text-[10px] font-semibold uppercase text-gray-400">
          Top {items.length}
        </span>
      </div>

      {/* 5 compact tabs */}
      <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-gray-200 bg-white px-2 py-1.5 text-[10.5px] font-bold uppercase whitespace-nowrap">
        {(
          [
            ["indices", "Indices"],
            ["gainers", "Gainers"],
            ["losers", "Losers"],
            ["high52", "52W High"],
            ["low52", "52W Low"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "shrink-0 rounded px-2 py-1 transition",
              tab === id
                ? "bg-[#171725] text-white"
                : "text-gray-600 hover:bg-gray-100 hover:text-[#171725]"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Up to 10 live items with real SVG logos */}
      <div
        key={tab}
        className="divide-y divide-gray-100"
      >
        {items.map((item) => {
          const pos = item.changePercent >= 0;
          return (
            <Link
              key={`${tab}-${item.symbol}`}
              href={`/markets/${symbolToSlug(item.symbol)}`}
              className="group flex items-center justify-between gap-2 px-3 py-2 transition hover:bg-[#f8fafc]"
            >
              <div className="flex min-w-0 items-center gap-2">
                <StockBadge symbol={item.symbol} size="sm" />
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-bold text-[#171725] group-hover:text-[#be1f24]">
                    {item.name}
                  </div>
                  <div className="truncate font-mono text-[10px] text-gray-400">
                    {item.sub}
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-right font-mono tabular-nums">
                <div className="text-[11.5px] font-bold text-[#171725]">
                  {formatPrice(item.price, item.assetClass, item.currency)}
                </div>
                <div
                  className={cn(
                    "text-[10px] font-bold",
                    pos ? "text-[#047857]" : "text-[#be1f24]"
                  )}
                >
                  {pos ? "+" : ""}
                  {item.changePercent.toFixed(2)}%
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 6. UPCOMING IPOS & CORPORATE EVENTS ==================== */

export function IpoAndEventsPanel({
  ipos,
  events,
}: {
  ipos: NseIpoItem[];
  events: NseEventItem[];
}) {
  const [tab, setTab] = useState<"ipo" | "results" | "all">("ipo");

  const filteredEvents = useMemo(() => {
    if (tab === "results") {
      const hits = events.filter((e) =>
        /result|earning|quarter|financial/i.test(`${e.purpose} ${e.description}`)
      );
      return hits.length > 0 ? hits.slice(0, 6) : events.slice(0, 6);
    }
    return events.slice(0, 6);
  }, [events, tab]);

  if (ipos.length === 0 && events.length === 0) return null;

  return (
    <div className="mt-8 min-w-0 overflow-hidden rounded-[6px] border border-gray-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-[#f8fafc] px-4 py-3">
        <div className="text-[14px] font-bold uppercase tracking-wide text-[#be1f24]">
          IPO &amp; Event Watch »
        </div>
        <div className="no-scrollbar flex max-w-full gap-3 overflow-x-auto whitespace-nowrap text-[11px] font-bold uppercase">
          {(
            [
              ["ipo", `Upcoming IPOs (${ipos.length})`],
              ["results", "Results"],
              ["all", "Board Meetings"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "shrink-0 pb-1 transition",
                tab === id
                  ? "border-b-2 border-[#be1f24] text-[#171725]"
                  : "text-gray-500 hover:text-[#171725]"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "ipo" ? (
        ipos.length === 0 ? (
          <div className="p-6 text-center text-[13px] text-gray-500">
            No upcoming NSE IPOs currently listed.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-gray-200 text-[11px] uppercase text-gray-500">
                  <th className="px-4 py-2.5 font-semibold">Company</th>
                  <th className="px-3 py-2.5 font-semibold">Dates</th>
                  <th className="px-3 py-2.5 font-semibold">Price Band</th>
                  <th className="px-3 py-2.5 font-semibold">Type</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody key={tab} className="divide-y divide-gray-100">
                {ipos.slice(0, 6).map((ipo, i) => (
                  <tr
                    key={`${ipo.companyName}-${i}`}
                    className={i % 2 === 1 ? "bg-[#f8f9fa]" : "bg-white"}
                  >
                    <td className="px-4 py-2.5 font-semibold text-[#171725]">
                      {ipo.companyName}
                      {ipo.symbol && (
                        <span className="ml-2 font-mono text-[10.5px] font-normal text-gray-400">
                          {ipo.symbol}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11.5px] text-gray-600">
                      {ipo.issueStartDate} → {ipo.issueEndDate}
                    </td>
                    <td className="px-3 py-2.5 font-mono font-semibold text-[#171725]">
                      {ipo.issuePrice}
                    </td>
                    <td className="px-3 py-2.5 text-[11.5px] text-gray-600">
                      {ipo.issueType || "Mainboard"}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        {ipo.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        <div className="divide-y divide-gray-100">
          {filteredEvents.map((ev, i) => (
            <div
              key={`${ev.symbol}-${ev.date}-${i}`}
              className={cn(
                "flex flex-wrap items-start justify-between gap-3 px-4 py-3 text-[12.5px]",
                i % 2 === 1 && "bg-[#f8f9fa]"
              )}
            >
              <Link
                href={`/markets/${symbolToSlug(ev.symbol)}`}
                className="flex min-w-0 flex-1 items-start gap-2.5 group"
              >
                <StockBadge symbol={ev.symbol} size="sm" />
                <div className="min-w-0">
                  <div className="font-semibold text-[#171725] group-hover:text-[#be1f24]">
                    {ev.company}{" "}
                    <span className="font-mono text-[11px] font-normal text-[#1e3a8a]">
                      {ev.symbol}
                    </span>
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-[11.5px] text-gray-500">
                    {ev.description}
                  </div>
                </div>
              </Link>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="rounded bg-blue-50 px-2 py-0.5 text-[10.5px] font-bold text-[#1e3a8a]">
                  {ev.purpose}
                </span>
                <span className="font-mono text-[11px] font-semibold text-gray-600">
                  {ev.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
