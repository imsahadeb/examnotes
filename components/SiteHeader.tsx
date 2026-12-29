"use client";

import { Suspense, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Home, Loader2, Menu, Search, User, X } from "lucide-react";
import {
  DrawerMetaSummary,
  HeaderMetaWidget,
  MobileLiveBadge,
} from "@/components/HeaderMetaWidget";
import { StockBadge } from "@/components/StockBadge";
import { useNavItems } from "@/components/useNavItems";
import { categoryToSlug, getArticlePath } from "@/lib/routes";
import type { NavItem } from "@/lib/types";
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

function navHrefMatches(
  href: string,
  pathname: string,
  effectiveCategorySlug: string | null,
  isHomeActive: boolean
): boolean {
  if (!href) return false;
  if (href === "/") return isHomeActive;
  if (/^https?:\/\//i.test(href)) return false;
  if (href === "/markets") {
    return pathname === "/markets";
  }
  if (href === "/markets/stocks") {
    return (
      pathname.startsWith("/markets/stocks") ||
      pathname.startsWith("/category/stocks") ||
      pathname.startsWith("/article/stocks") ||
      (pathname.startsWith("/markets/") &&
        !["/markets/indices", "/markets/crypto", "/markets/forex", "/markets/ipo"].some(
          (x) => pathname.startsWith(x)
        ))
    );
  }
  if (href.startsWith("/category/")) {
    const slug = href.replace("/category/", "").split("/")[0].toLowerCase();
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      pathname.startsWith(`/article/${slug}/`) ||
      effectiveCategorySlug === slug
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavRow({
  pathname,
  activeCategory,
}: {
  pathname: string;
  activeCategory?: string;
}) {
  const navItems = useNavItems();
  const [openParentId, setOpenParentId] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);
  const triggerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mainItems = navItems.filter((n) => n.location === "main" && n.enabled);
  const topLevel = mainItems
    .filter((n) => !n.parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const childrenByParent = new Map<string, NavItem[]>();
  for (const item of mainItems) {
    if (!item.parentId) continue;
    const arr = childrenByParent.get(item.parentId) ?? [];
    arr.push(item);
    childrenByParent.set(item.parentId, arr);
  }
  for (const [, list] of childrenByParent) {
    list.sort((a, b) => a.sortOrder - b.sortOrder);
  }

  const openMenu = (parentId: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    const rect = triggerRefs.current[parentId]?.getBoundingClientRect();
    if (rect) {
      const clampedLeft = Math.min(
        Math.max(8, rect.left),
        Math.max(8, window.innerWidth - 220)
      );
      setMenuPos({ top: rect.bottom, left: clampedLeft });
    }
    setOpenParentId(parentId);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenParentId(null), 120);
  };

  useEffect(() => {
    if (!openParentId) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const triggerEl = triggerRefs.current[openParentId];
      if (!triggerEl?.contains(target) && !menuRef.current?.contains(target)) {
        setOpenParentId(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenParentId(null);
    };
    const onScroll = () => setOpenParentId(null);
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [openParentId]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const match = pathname.match(/^\/(?:category|article)\/([^/]+)/i);
  const pathCategorySlug = match ? match[1].toLowerCase() : null;
  const propCategorySlug = activeCategory ? categoryToSlug(activeCategory) : null;
  const effectiveCategorySlug = pathCategorySlug ?? propCategorySlug;
  const isHomeActive =
    pathname === "/" && (!activeCategory || activeCategory === "All");

  const activeChildren = openParentId ? childrenByParent.get(openParentId) ?? [] : [];
  const activeParent = openParentId ? topLevel.find((t) => t.id === openParentId) : null;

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

      {topLevel.map((item, idx) => {
        const children = childrenByParent.get(item.id) ?? [];
        const hasChildren = children.length > 0;
        const isItemActive =
          navHrefMatches(item.href, pathname, effectiveCategorySlug, isHomeActive) ||
          children.some((c) =>
            navHrefMatches(c.href, pathname, effectiveCategorySlug, isHomeActive)
          ) ||
          (item.href === "/markets" &&
            (pathname.startsWith("/markets/") ||
              ["markets", "stocks", "commodities", "currencies", "crypto"].includes(
                effectiveCategorySlug || ""
              )));
        const isExternal = /^https?:\/\//i.test(item.href) || item.openInNewTab;

        return (
          <span
            key={item.id}
            className="inline-flex h-full shrink-0 items-center gap-3"
          >
            {idx > 0 && <span className="font-normal text-black/20">|</span>}
            {hasChildren ? (
              <div
                ref={(el) => {
                  triggerRefs.current[item.id] = el;
                }}
                className="relative flex h-full items-center"
                onMouseEnter={() => openMenu(item.id)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openParentId === item.id}
                  onClick={() => {
                    if (openParentId === item.id) setOpenParentId(null);
                    else openMenu(item.id);
                  }}
                  className={cn(
                    "relative flex h-full items-center gap-1 uppercase transition hover:text-[#be1f24]",
                    isItemActive || openParentId === item.id
                      ? "text-[#be1f24]"
                      : "text-[#171725]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-150",
                      openParentId === item.id && "rotate-180"
                    )}
                    strokeWidth={2.3}
                  />
                  {isItemActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
                  )}
                </button>
              </div>
            ) : isExternal ? (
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
                aria-current={isItemActive ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center transition hover:text-[#be1f24]",
                  isItemActive ? "text-[#be1f24]" : "text-[#171725]"
                )}
              >
                <span>{item.label}</span>
                {isItemActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#be1f24]" />
                )}
              </Link>
            )}
          </span>
        );
      })}

      {/* Fixed dropdown avoids overflow-x clipping on mobile & desktop */}
      {openParentId && activeChildren.length > 0 && menuPos && (
        activeParent?.id === "nav-main-more" ||
        activeParent?.label.trim().toLowerCase() === "more" ? (
          <div
            ref={menuRef}
            role="menu"
            aria-label="Tools and Calculators menu"
            onMouseEnter={() => {
              if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
            }}
            onMouseLeave={scheduleClose}
            style={{
              top: menuPos.top,
              left: Math.max(
                16,
                Math.min(
                  menuPos.left - 220,
                  typeof window !== "undefined" ? window.innerWidth - 656 : menuPos.left
                )
              ),
            }}
            className="fixed z-50 w-[min(640px,calc(100vw-32px))] overflow-hidden rounded-b-[6px] border border-gray-200 border-t-2 border-t-[#be1f24] bg-white p-6 shadow-xl"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b]">
                  Tools &amp; Calculators
                </div>
                <ul className="space-y-2.5 text-[13px] font-medium normal-case tracking-normal">
                  {[
                    { label: "SIP Calculator", href: "/calculators/sip" },
                    { label: "Step up SIP", href: "/calculators/step-up-sip" },
                    { label: "Lumpsum Calculator", href: "/calculators/lumpsum" },
                    { label: "SWP Calculator", href: "/calculators/swp" },
                    { label: "FD Calculator", href: "/calculators/fd" },
                    { label: "EMI Calculator", href: "/calculators/emi" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        role="menuitem"
                        href={link.href}
                        onClick={() => setOpenParentId(null)}
                        className="text-[#171725] transition hover:text-[#be1f24]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  role="menuitem"
                  href="/calculators"
                  onClick={() => setOpenParentId(null)}
                  className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold normal-case text-[#be1f24] hover:underline"
                >
                  See all calculators ›
                </Link>
              </div>

              <div>
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b]">
                  Retirement &amp; Pension
                </div>
                <ul className="space-y-2.5 text-[13px] font-medium normal-case tracking-normal">
                  {[
                    { label: "NPS Calculator", href: "/calculators/nps" },
                    { label: "EPF Calculator", href: "/calculators/epf" },
                    { label: "EPS-95 Pension", href: "/calculators/eps" },
                    { label: "PPF Calculator", href: "/calculators/ppf" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        role="menuitem"
                        href={link.href}
                        onClick={() => setOpenParentId(null)}
                        className="text-[#171725] transition hover:text-[#be1f24]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748b]">
                  Explore
                </div>
                <ul className="space-y-2.5 text-[13px] font-medium normal-case tracking-normal">
                  {[
                    { label: "Personal Finance", href: "/personal-finance" },
                    { label: "Mutual Funds", href: "/mutual-funds" },
                    { label: "Brokers", href: "/brokers" },
                    { label: "Learn", href: "/learn" },
                    { label: "About Us", href: "/about" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        role="menuitem"
                        href={link.href}
                        onClick={() => setOpenParentId(null)}
                        className="text-[#171725] transition hover:text-[#be1f24]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={menuRef}
            role="menu"
            aria-label={`${activeParent?.label ?? "Sub"} menu`}
            onMouseEnter={() => {
              if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
            }}
            onMouseLeave={scheduleClose}
            style={{ top: menuPos.top, left: menuPos.left }}
            className="fixed z-50 w-[212px] overflow-hidden rounded-b-[6px] border border-gray-200 border-t-2 border-t-[#be1f24] bg-white py-1 shadow-xl"
          >
            {activeChildren.map((child) => {
              const active = navHrefMatches(
                child.href,
                pathname,
                effectiveCategorySlug,
                isHomeActive
              );
              const isExt = /^https?:\/\//i.test(child.href) || child.openInNewTab;
              return isExt ? (
                <a
                  key={child.id}
                  role="menuitem"
                  href={child.href}
                  target={child.openInNewTab ? "_blank" : undefined}
                  rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                  onClick={() => setOpenParentId(null)}
                  className="block px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.025em] text-[#171725] transition hover:bg-[#be1f24] hover:text-white"
                >
                  {child.label}
                </a>
              ) : (
                <Link
                  key={child.id}
                  role="menuitem"
                  href={child.href}
                  onClick={() => setOpenParentId(null)}
                  className={cn(
                    "block px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.025em] transition",
                    active
                      ? "bg-[#be1f24] text-white"
                      : "text-[#171725] hover:bg-[#be1f24] hover:text-white"
                  )}
                >
                  {child.label}
                </Link>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}

function MobileNavDrawer({
  open,
  onClose,
  onOpenSignIn,
  siteName,
  activeCategory,
}: {
  open: boolean;
  onClose: () => void;
  onOpenSignIn: () => void;
  siteName: string;
  activeCategory?: string;
}) {
  const pathname = usePathname();
  const navItems = useNavItems();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prevPathRef = useRef(pathname);

  // Close drawer automatically when navigating to a new route
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (open) onClose();
    }
  }, [pathname, open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const mainItems = navItems.filter((n) => n.location === "main" && n.enabled);
  const topLevel = mainItems
    .filter((n) => !n.parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const childrenByParent = new Map<string, NavItem[]>();
  for (const item of mainItems) {
    if (!item.parentId) continue;
    const arr = childrenByParent.get(item.parentId) ?? [];
    arr.push(item);
    childrenByParent.set(item.parentId, arr);
  }
  for (const [, list] of childrenByParent) {
    list.sort((a, b) => a.sortOrder - b.sortOrder);
  }

  const match = pathname.match(/^\/(?:category|article)\/([^/]+)/i);
  const pathCategorySlug = match ? match[1].toLowerCase() : null;
  const propCategorySlug = activeCategory ? categoryToSlug(activeCategory) : null;
  const effectiveCategorySlug = pathCategorySlug ?? propCategorySlug;
  const isHomeActive =
    pathname === "/" && (!activeCategory || activeCategory === "All");

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="absolute inset-0 bg-black/40 transition-opacity"
        onClick={onClose}
      />
      <aside className="absolute bottom-0 left-0 top-0 flex w-[280px] max-w-[85vw] flex-col border-r border-[#e5e7eb] bg-white shadow-2xl">
        {/* Top bar */}
        <div className="flex h-[56px] shrink-0 items-center justify-between border-b border-[#e5e7eb] px-4">
          <BrandLogo siteName={siteName} size="sm" variant="dark" surfaceBorder="light" responsiveCompact />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#475569] transition hover:bg-[#f8fafc] hover:text-[#171725]"
          >
            <X className="h-4.5 w-4.5" strokeWidth={2.2} />
          </button>
        </div>

        {/* Full Live/Visits + Date/Weather summary */}
        <DrawerMetaSummary />

        {/* Dynamic nav items synced with Admin -> Menus */}
        <nav aria-label="Mobile sections" className="flex-1 overflow-y-auto py-1">
          <Link
            href="/"
            onClick={onClose}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold transition",
              isHomeActive
                ? "border-l-[3px] border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                : "border-l-[3px] border-transparent text-[#171725] hover:bg-[#f8fafc]"
            )}
          >
            <Home className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Home</span>
          </Link>

          {topLevel.map((item) => {
            const children = childrenByParent.get(item.id) ?? [];
            const hasChildren = children.length > 0;
            const isItemActive =
              navHrefMatches(item.href, pathname, effectiveCategorySlug, isHomeActive) ||
              children.some((c) =>
                navHrefMatches(c.href, pathname, effectiveCategorySlug, isHomeActive)
              );
            const isExpanded = expandedId === item.id;
            const isExternal = /^https?:\/\//i.test(item.href) || item.openInNewTab;

            if (hasChildren) {
              return (
                <div key={item.id} className="border-t border-[#f1f5f9]">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId((prev) => (prev === item.id ? null : item.id))
                    }
                    className={cn(
                      "flex w-full items-center justify-between px-4 py-2.5 text-[13px] font-semibold transition",
                      isItemActive
                        ? "border-l-[3px] border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                        : "border-l-[3px] border-transparent text-[#171725] hover:bg-[#f8fafc]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#64748b] transition-transform duration-150",
                        isExpanded && "rotate-180"
                      )}
                      strokeWidth={2.2}
                    />
                  </button>
                  {isExpanded && (
                    <div className="border-t border-[#f1f5f9] bg-[#f8fafc] py-1">
                      {children.map((child) => {
                        const childActive = navHrefMatches(
                          child.href,
                          pathname,
                          effectiveCategorySlug,
                          isHomeActive
                        );
                        const childExt =
                          /^https?:\/\//i.test(child.href) || child.openInNewTab;
                        return childExt ? (
                          <a
                            key={child.id}
                            href={child.href}
                            target={child.openInNewTab ? "_blank" : undefined}
                            rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                            onClick={onClose}
                            className="block py-2 pl-7 pr-4 text-[12.5px] font-medium text-[#334155] transition hover:text-[#b91c1c]"
                          >
                            {child.label}
                          </a>
                        ) : (
                          <Link
                            key={child.id}
                            href={child.href}
                            onClick={onClose}
                            className={cn(
                              "block py-2 pl-7 pr-4 text-[12.5px] transition",
                              childActive
                                ? "font-semibold text-[#b91c1c]"
                                : "font-medium text-[#334155] hover:text-[#b91c1c]"
                            )}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return isExternal ? (
              <a
                key={item.id}
                href={item.href}
                target={item.openInNewTab ? "_blank" : undefined}
                rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                onClick={onClose}
                className="flex items-center border-t border-[#f1f5f9] border-l-[3px] border-l-transparent px-4 py-2.5 text-[13px] font-semibold text-[#171725] transition hover:bg-[#f8fafc] hover:text-[#b91c1c]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center border-t border-[#f1f5f9] px-4 py-2.5 text-[13px] font-semibold transition",
                  isItemActive
                    ? "border-l-[3px] border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                    : "border-l-[3px] border-transparent text-[#171725] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTA & links */}
        <div className="shrink-0 border-t border-[#e5e7eb] bg-white p-3.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSignIn();
            }}
            className="h-9 w-full rounded-[4px] bg-[#be1f24] text-[12.5px] font-semibold text-white transition hover:bg-[#9f191d]"
          >
            Reader Sign In
          </button>
          <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[11px] text-[#64748b]">
            <Link href="/about" onClick={onClose} className="hover:text-[#171725]">
              About
            </Link>
            <span>&middot;</span>
            <Link
              href="/editorial-policy"
              onClick={onClose}
              className="hover:text-[#171725]"
            >
              Editorial Policy
            </Link>
            <span>&middot;</span>
            <Link href="/contact" onClick={onClose} className="hover:text-[#171725]">
              Contact
            </Link>
          </div>
        </div>
      </aside>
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
      {/* Row 1: Single-row mobile (Hamburger + Logo + Live/Visits + Search + User) & full desktop */}
      <div className="mx-auto flex h-[54px] max-w-[1440px] items-center justify-between gap-1.5 px-2.5 sm:h-[60px] sm:gap-3 sm:px-6 lg:gap-4 lg:px-8">
        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen(false);
              setMobileMenuOpen(true);
            }}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#e5e7eb] text-[#171725] transition hover:border-[#be1f24] hover:text-[#be1f24] lg:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={2.2} />
          </button>
          <BrandLogo
            siteName={siteName}
            size="sm"
            variant="dark"
            surfaceBorder="light"
            responsiveCompact
          />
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

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <MobileLiveBadge />

          <button
            type="button"
            onClick={() => setMobileSearchOpen((o) => !o)}
            aria-label="Toggle search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#e5e7eb] text-gray-700 transition hover:border-[#be1f24] md:hidden"
          >
            {mobileSearchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-3.5 w-3.5" strokeWidth={2.2} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMemberSubmitted(false);
              setSignInOpen(true);
            }}
            aria-label="Sign in"
            className="inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-[4px] bg-[#be1f24] text-[12px] font-semibold text-white transition hover:bg-[#9f191d] sm:w-auto sm:px-3.5"
          >
            <User className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign In</span>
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

      {/* Row 2: Pipe-separated 36px navigation bar (desktop only; mobile uses slide-over drawer) */}
      {!hideNavRow && (
        <nav
          aria-label="Primary categories"
          className="hidden border-t border-black/20 bg-white lg:block"
        >
          <Suspense
            fallback={<NavRow pathname="" activeCategory={activeCategory} />}
          >
            <HeaderNavItems activeCategory={activeCategory} />
          </Suspense>
        </nav>
      )}

      {/* Slide-over Mobile Navigation Drawer */}
      <Suspense fallback={null}>
        <MobileNavDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          onOpenSignIn={() => {
            setMemberSubmitted(false);
            setSignInOpen(true);
          }}
          siteName={siteName}
          activeCategory={activeCategory}
        />
      </Suspense>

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
