"use client";

import { Suspense, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown, ClipboardCheck, Home, Loader2, Menu, Search, X } from "lucide-react";
import { HeaderAuthButton } from "@/components/HeaderAuthButton";
import { HeaderContactButton } from "@/components/HeaderContactButton";
import { HeaderHighlightsButton } from "@/components/HeaderHighlightsButton";
import {
  DrawerMetaSummary,
  HeaderMetaWidget,
} from "@/components/HeaderMetaWidget";
import { useNavItems } from "@/components/useNavItems";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

interface SiteHeaderProps {
  siteName?: string;
  activeCategory?: string;
  hideNavRow?: boolean;
}

interface SearchHitModule {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  level: string;
  plannedChapterCount: number;
}

interface SearchHitChapter {
  id: string;
  slug: string;
  chapterNumber: number;
  title: string;
  summary: string;
  readTimeMinutes: number;
  moduleSlug: string;
  moduleNumber: number;
  moduleTitle: string;
  sectionId?: string | null;
  matchedHeading?: string | null;
  snippet?: string;
}

interface SearchPayload {
  query: string;
  modules: SearchHitModule[];
  chapters: SearchHitChapter[];
}

function HeaderNavItems() {
  const pathname = usePathname();
  return <NavRow pathname={pathname} />;
}

function navHrefMatches(href: string, pathname: string): boolean {
  if (!href) return false;
  if (href === "/") return pathname === "/" || pathname === "/learn";
  if (/^https?:\/\//i.test(href)) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavRow({ pathname }: { pathname: string }) {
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

  const isHomeActive = pathname === "/" || pathname === "/learn";
  const activeChildren = openParentId ? childrenByParent.get(openParentId) ?? [] : [];
  const activeParent = openParentId ? topLevel.find((t) => t.id === openParentId) : null;

  return (
    <div className="no-scrollbar flex h-[38px] w-full items-center gap-3 overflow-x-auto px-4 text-[11.5px] font-semibold uppercase tracking-[0.025em] text-[#171725] whitespace-nowrap sm:px-6 lg:px-8">
      <Link
        href="/"
        aria-label="Home"
        className={cn(
          "relative flex h-full shrink-0 items-center transition hover:text-[#b91c1c]",
          isHomeActive ? "text-[#b91c1c]" : "text-[#171725]"
        )}
      >
        <Home className="h-3.5 w-3.5" strokeWidth={2.2} />
      </Link>

      {topLevel.map((item, idx) => {
        const children = childrenByParent.get(item.id) ?? [];
        const hasChildren = children.length > 0;
        const isItemActive =
          navHrefMatches(item.href, pathname) ||
          children.some((c) => navHrefMatches(c.href, pathname));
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
                    "relative flex h-full items-center gap-1 uppercase transition hover:text-[#b91c1c]",
                    isItemActive || openParentId === item.id
                      ? "text-[#b91c1c]"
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
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b91c1c]" />
                  )}
                </button>
              </div>
            ) : isExternal ? (
              <a
                href={item.href}
                target={item.openInNewTab ? "_blank" : undefined}
                rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                className="relative flex h-full items-center text-[#171725] transition hover:text-[#b91c1c]"
              >
                <span>{item.label}</span>
              </a>
            ) : (
              <Link
                href={item.href}
                aria-current={isItemActive ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center transition hover:text-[#b91c1c]",
                  isItemActive ? "text-[#b91c1c]" : "text-[#171725]"
                )}
              >
                <span>{item.label}</span>
                {isItemActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b91c1c]" />
                )}
              </Link>
            )}
          </span>
        );
      })}

      {openParentId && activeChildren.length > 0 && menuPos && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={`${activeParent?.label ?? "Sub"} menu`}
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          }}
          onMouseLeave={scheduleClose}
          style={{ top: menuPos.top, left: menuPos.left }}
          className="fixed z-50 w-[220px] overflow-hidden rounded-b-[4px] border border-gray-200 border-t-2 border-t-[#b91c1c] bg-white py-1 shadow-lg"
        >
          {activeChildren.map((child) => {
            const active = navHrefMatches(child.href, pathname);
            const isExt = /^https?:\/\//i.test(child.href) || child.openInNewTab;
            return isExt ? (
              <a
                key={child.id}
                role="menuitem"
                href={child.href}
                target={child.openInNewTab ? "_blank" : undefined}
                rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                onClick={() => setOpenParentId(null)}
                className="block px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.025em] text-[#171725] transition hover:bg-[#b91c1c] hover:text-white"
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
                    ? "bg-[#b91c1c] text-white"
                    : "text-[#171725] hover:bg-[#b91c1c] hover:text-white"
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

function MobileNavDrawer({
  open,
  onClose,
  siteName,
}: {
  open: boolean;
  onClose: () => void;
  siteName: string;
}) {
  const pathname = usePathname();
  const navItems = useNavItems();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prevPathRef = useRef(pathname);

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

  const isHomeActive = pathname === "/" || pathname === "/learn";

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
        <div className="flex h-[56px] shrink-0 items-center justify-between border-b border-[#e5e7eb] px-4">
          <BrandLogo siteName={siteName} size="sm" variant="light" responsiveCompact />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#475569] transition hover:bg-[#f8fafc] hover:text-[#171725]"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        <DrawerMetaSummary />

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
            <span>All Subjects</span>
          </Link>

          {topLevel
            .filter((item) => item.href !== "/")
            .map((item) => {
              const children = childrenByParent.get(item.id) ?? [];
              const hasChildren = children.length > 0;
              const isItemActive =
                navHrefMatches(item.href, pathname) ||
                children.some((c) => navHrefMatches(c.href, pathname));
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
                          const childActive = navHrefMatches(child.href, pathname);
                          return (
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

        <div className="shrink-0 border-t border-[#e5e7eb] bg-white p-3.5">
          <div className="flex items-center justify-center gap-2.5 text-[11px] text-[#64748b]">
            <Link href="/about" onClick={onClose} className="hover:text-[#171725]">
              About
            </Link>
            <span>&middot;</span>
            <Link href="/privacy-policy" onClick={onClose} className="hover:text-[#171725]">
              Privacy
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
  siteName = "ExamNotes",
  hideNavRow = false,
}: SiteHeaderProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<SearchPayload | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setDropdownOpen(false);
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
        (results.modules.length > 0 ||
          results.chapters.length > 0 ||
          !searching)));

  return (
    <header className="sticky top-0 z-40 w-full border-t border-b border-black/15 bg-white">
      <div className="flex h-[54px] w-full items-center justify-between gap-2 px-3 sm:h-[60px] sm:gap-3 sm:px-6 lg:gap-4 lg:px-8">
        <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen(false);
              setMobileMenuOpen(true);
            }}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#e5e7eb] text-[#171725] transition hover:border-[#b91c1c] hover:text-[#b91c1c] lg:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={2.2} />
          </button>
          <BrandLogo siteName={siteName} size="sm" variant="light" responsiveCompact />
          <HeaderMetaWidget />
        </div>

        {/* Desktop Search for Subjects & Chapters */}
        <div
          ref={searchBoxRef}
          className="relative hidden max-w-[420px] flex-1 md:block"
        >
          <form
            onSubmit={handleSearch}
            className="flex items-center overflow-hidden rounded-full border border-black/25 bg-white focus-within:border-[#b91c1c]"
          >
            <input
              ref={inputRef}
              type="search"
              value={query}
              onFocus={() => {
                if (query.trim().length >= 2 && results) setDropdownOpen(true);
              }}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search subjects, chapters, topics... (Ctrl+K)"
              className="h-[34px] w-full bg-transparent px-4 text-[12.5px] text-[#171725] placeholder:text-gray-400 focus:outline-none"
            />
            {searching ? (
              <span className="flex h-[34px] w-[38px] shrink-0 items-center justify-center text-[#b91c1c]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              </span>
            ) : (
              <button
                type="submit"
                aria-label="Search notes"
                className="flex h-[34px] w-[40px] shrink-0 items-center justify-center bg-[#b91c1c] text-white transition hover:bg-[#991b1b]"
              >
                <Search className="h-3.5 w-3.5" strokeWidth={2.3} />
              </button>
            )}
          </form>

          {hasDropdownContent && (
            <div className="absolute left-0 right-0 top-[40px] z-50 overflow-hidden rounded-md border border-gray-200 bg-white shadow-xl">
              {searching && !results && (
                <div className="px-4 py-4 text-center text-[12.5px] text-gray-500">
                  Searching study notes...
                </div>
              )}

              {results && results.modules.length > 0 && (
                <div className="border-b border-gray-100 p-2.5">
                  <div className="mb-1.5 px-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Subjects
                  </div>
                  <div className="space-y-0.5">
                    {results.modules.map((mod) => (
                      <Link
                        key={mod.id}
                        href={`/learn/${mod.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center justify-between gap-2 rounded px-2 py-1.5 transition hover:bg-gray-50"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] bg-[#f1f5f9] text-[11px] font-bold tabular-nums text-[#1e3a8a]">
                            {mod.moduleNumber}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-[12.5px] font-semibold text-[#171725]">
                              {mod.title}
                            </div>
                            <div className="text-[10.5px] text-gray-500">
                              {mod.level} · {mod.plannedChapterCount} chapters
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results && results.chapters.length > 0 && (
                <div className="p-2.5">
                  <div className="mb-1.5 px-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Notes &amp; Chapters
                  </div>
                  <div className="space-y-0.5">
                    {results.chapters.map((ch) => (
                      <Link
                        key={ch.id}
                        href={`/learn/${ch.moduleSlug}/${ch.slug}${ch.sectionId ? `#${ch.sectionId}` : ""}`}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-start gap-2.5 rounded px-2 py-1.5 transition hover:bg-gray-50"
                      >
                        <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b91c1c]" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[12.5px] font-semibold text-[#171725]">
                            {ch.chapterNumber}. {ch.title}
                          </div>
                          <div className="truncate text-[10.5px] text-gray-500">
                            {ch.moduleTitle} · {ch.readTimeMinutes} min read
                          </div>
                          {ch.matchedHeading ? (
                            <div className="mt-0.5 truncate text-[10.5px] font-medium text-[#1e3a8a]">
                              Section: {ch.matchedHeading}
                            </div>
                          ) : ch.snippet ? (
                            <div className="mt-0.5 line-clamp-1 text-[10.5px] text-[#64748b]">
                              {ch.snippet}
                            </div>
                          ) : null}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results &&
                results.modules.length === 0 &&
                results.chapters.length === 0 &&
                !searching && (
                  <div className="px-4 py-4 text-center text-[12.5px] text-gray-500">
                    No matching subjects or chapters for &ldquo;{query.trim()}&rdquo;.
                  </div>
                )}

              <button
                type="button"
                onClick={handleSearch}
                className="flex w-full items-center justify-between border-t border-gray-100 bg-[#f8fafc] px-4 py-2 text-[12px] font-semibold text-[#1e3a8a] transition hover:bg-gray-100"
              >
                <span>Filter subjects for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((o) => !o)}
            aria-label="Toggle search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#e5e7eb] text-gray-700 transition hover:border-[#b91c1c] md:hidden"
          >
            {mobileSearchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-3.5 w-3.5" strokeWidth={2.2} />
            )}
          </button>

          <Link
            href="/progress?tab=test_series"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[4px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#eff6ff] sm:px-3"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-[#b91c1c]" />
            <span className="hidden sm:inline">Test Series</span>
          </Link>

          <HeaderHighlightsButton />

          <HeaderContactButton />

          <HeaderAuthButton />
        </div>
      </div>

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
              placeholder="Search subjects & notes..."
              className="h-9 w-full px-4 text-[13px] outline-none"
            />
            <button
              type="submit"
              className="bg-[#b91c1c] px-4 text-[12px] font-bold text-white"
            >
              Go
            </button>
          </div>
        </form>
      )}

      {!hideNavRow && (
        <nav
          aria-label="Primary subjects"
          className="hidden border-t border-black/15 bg-white lg:block"
        >
          <Suspense fallback={<NavRow pathname="" />}>
            <HeaderNavItems />
          </Suspense>
        </nav>
      )}

      <Suspense fallback={null}>
        <MobileNavDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          siteName={siteName}
        />
      </Suspense>
    </header>
  );
}
