"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Highlighter,
  Loader2,
  Search,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { HighlightNoteModal } from "@/components/HighlightNoteModal";
import { cn } from "@/lib/utils";

type HighlightColor = "yellow" | "pink" | "blue" | "green";

interface AllHighlightItem {
  id: string;
  chapterId: string;
  lang: "en" | "bn";
  quote: string;
  prefix: string;
  suffix: string;
  color: HighlightColor;
  note: string;
  createdAt: string;
  updatedAt: string;
  chapterTitle: string;
  chapterNumber: number | null;
  moduleTitle: string;
  href: string | null;
}

const COLOR_OPTIONS: Array<{
  id: HighlightColor;
  label: string;
  swatch: string;
  border: string;
}> = [
  { id: "yellow", label: "Important", swatch: "#fef08a", border: "#ca8a04" },
  { id: "pink", label: "Exam Trap", swatch: "#fbcfe8", border: "#be185d" },
  { id: "blue", label: "Concept", swatch: "#bfdbfe", border: "#1d4ed8" },
  { id: "green", label: "Revised", swatch: "#bbf7d0", border: "#15803d" },
];

export function HeaderHighlightsButton() {
  const { status } = useSession();
  const isAuthed = status === "authenticated";

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<AllHighlightItem[]>([]);
  const [loadedOnce, setLoadedOnce] = useState(false);
  const [colorFilter, setColorFilter] = useState<HighlightColor | "all">("all");
  const [langFilter, setLangFilter] = useState<"all" | "en" | "bn">("all");
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [activeItem, setActiveItem] = useState<AllHighlightItem | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchAll = useCallback(async () => {
    if (!isAuthed) {
      setItems([]);
      setLoadedOnce(true);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/learn/highlights?all=1", {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as { highlights?: AllHighlightItem[] };
      setItems(Array.isArray(data.highlights) ? data.highlights : []);
      setLoadedOnce(true);
    } finally {
      setLoading(false);
    }
  }, [isAuthed]);

  // Fetch lightly once signed in so badge count is ready
  useEffect(() => {
    if (isAuthed) {
      void fetchAll();
    } else {
      setItems([]);
      setLoadedOnce(false);
    }
  }, [isAuthed, fetchAll]);

  // Refresh every time user opens the Quick Revise drawer
  useEffect(() => {
    if (open && isAuthed) {
      void fetchAll();
    }
  }, [open, isAuthed, fetchAll]);

  useEffect(() => {
    if (!open || activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, activeItem]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((h) => {
      if (colorFilter !== "all" && h.color !== colorFilter) return false;
      if (langFilter !== "all" && h.lang !== langFilter) return false;
      if (q) {
        const hay = `${h.quote} ${h.note} ${h.chapterTitle} ${h.moduleTitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, colorFilter, langFilter, query]);

  const groups = useMemo(() => {
    const map = new Map<
      string,
      {
        chapterId: string;
        chapterTitle: string;
        chapterNumber: number | null;
        moduleTitle: string;
        href: string | null;
        rows: AllHighlightItem[];
      }
    >();
    for (const h of filtered) {
      let g = map.get(h.chapterId);
      if (!g) {
        g = {
          chapterId: h.chapterId,
          chapterTitle: h.chapterTitle,
          chapterNumber: h.chapterNumber,
          moduleTitle: h.moduleTitle,
          href: h.href,
          rows: [],
        };
        map.set(h.chapterId, g);
      }
      g.rows.push(h);
    }
    return Array.from(map.values()).sort((a, b) => {
      if (a.chapterNumber !== null && b.chapterNumber !== null) {
        return a.chapterNumber - b.chapterNumber;
      }
      return a.chapterTitle.localeCompare(b.chapterTitle);
    });
  }, [filtered]);

  const altNote = useMemo(() => {
    if (!activeItem) return null;
    const otherLang: "en" | "bn" = activeItem.lang === "bn" ? "en" : "bn";
    const match = items.find(
      (h) =>
        h.chapterId === activeItem.chapterId &&
        h.lang === otherLang &&
        h.quote.trim() === activeItem.quote.trim() &&
        h.note.trim()
    );
    return match ? { lang: otherLang, note: match.note } : null;
  }, [activeItem, items]);

  async function handleUpdate(
    id: string,
    patch: { color?: HighlightColor; note?: string }
  ) {
    setItems((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...patch } : h))
    );
    await fetch("/api/learn/highlights", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    }).catch(() => {});
  }

  async function handleDelete(id: string) {
    setItems((prev) => prev.filter((h) => h.id !== id));
    await fetch(`/api/learn/highlights?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Quick revise highlights & saved notes by chapter"
        aria-label="Open chapter highlights for quick revision"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[4px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#eff6ff] sm:px-3"
      >
        <Highlighter className="h-3.5 w-3.5 text-[#ca8a04]" />
        <span className="hidden md:inline">Highlights</span>
        {isAuthed && items.length > 0 && (
          <span className="rounded-full bg-[#1e3a8a] px-1.5 text-[10px] font-bold leading-4 text-white tabular-nums">
            {items.length}
          </span>
        )}
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            data-hl-ui
            role="dialog"
            aria-modal="true"
            aria-label="Chapter highlights quick revise"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-[#0f172a]/30 p-3 backdrop-blur-[4px] sm:p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[86vh] w-full max-w-[740px] flex-col overflow-hidden rounded-[10px] border border-white/75 bg-white/88 shadow-[0_24px_60px_rgba(15,23,42,0.24)] ring-1 ring-[#cbd5e1]/60 backdrop-blur-xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[#cbd5e1]/60 bg-white/60 px-5 py-3.5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                    <Highlighter className="h-3.5 w-3.5 text-[#b91c1c]" />
                    <span>Quick Revise · Chapter Highlights</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569]">
                    All your private highlights &amp; saved notes grouped by chapter
                    {isAuthed && items.length > 0
                      ? ` (${items.length} across ${new Set(items.map((i) => i.chapterId)).size} chapter${
                          new Set(items.map((i) => i.chapterId)).size === 1 ? "" : "s"
                        })`
                      : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close highlights"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-[#64748b] transition hover:bg-white/80 hover:text-[#111827]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!isAuthed ? (
                <div className="px-6 py-12 text-center">
                  <Highlighter className="mx-auto h-7 w-7 text-[#94a3b8]" />
                  <p className="mt-2.5 text-[13.5px] font-semibold text-[#111827]">
                    Sign in to revise your highlights &amp; notes
                  </p>
                  <p className="mt-1 text-[12px] text-[#64748b]">
                    Your highlights stay private to your account across every chapter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      window.dispatchEvent(new Event("ir-open-signin"));
                    }}
                    className="mt-4 inline-flex items-center rounded-[5px] bg-[#1e3a8a] px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#172e6e]"
                  >
                    Sign In
                  </button>
                </div>
              ) : (
                <>
                  {/* Filter Bar */}
                  <div className="space-y-2 border-b border-[#cbd5e1]/50 bg-white/45 px-5 py-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative min-w-[200px] flex-1">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
                        <input
                          type="text"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Search highlights, notes, or chapter..."
                          className="h-8 w-full rounded-[5px] border border-[#cbd5e1] bg-white/90 pl-8 pr-2.5 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                        />
                      </div>
                      <div className="inline-flex overflow-hidden rounded-[4px] border border-[#cbd5e1]/80 bg-white/80 text-[11px] font-bold">
                        {(
                          [
                            { id: "all", label: "All" },
                            { id: "en", label: "EN" },
                            { id: "bn", label: "বাংলা" },
                          ] as const
                        ).map((l, idx) => (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => setLangFilter(l.id)}
                            className={cn(
                              "px-2.5 py-1 transition",
                              idx > 0 && "border-l border-[#cbd5e1]/80",
                              langFilter === l.id
                                ? l.id === "bn"
                                  ? "bg-[#b91c1c] text-white"
                                  : "bg-[#1e3a8a] text-white"
                                : "text-[#475569] hover:bg-white"
                            )}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setColorFilter("all")}
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition",
                          colorFilter === "all"
                            ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                            : "border-[#cbd5e1] bg-white/80 text-[#334155] hover:border-[#1e3a8a]"
                        )}
                      >
                        All Colors
                      </button>
                      {COLOR_OPTIONS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setColorFilter(c.id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition",
                            colorFilter === c.id
                              ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a] ring-1 ring-[#1e3a8a]/30"
                              : "border-[#cbd5e1] bg-white/80 text-[#334155] hover:bg-white"
                          )}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full border"
                            style={{ background: c.swatch, borderColor: c.border }}
                          />
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grouped List */}
                  <div className="flex-1 overflow-y-auto px-5 py-3.5">
                    {loading && !loadedOnce ? (
                      <div className="flex items-center justify-center gap-2 py-12 text-[12.5px] text-[#64748b]">
                        <Loader2 className="h-4 w-4 animate-spin text-[#1e3a8a]" />
                        <span>Loading your highlights...</span>
                      </div>
                    ) : groups.length === 0 ? (
                      <div className="py-12 text-center text-[13px] text-[#64748b]">
                        {items.length === 0
                          ? "No highlights saved yet. Select any text inside a chapter to highlight or add a note."
                          : "No highlights match your current filter."}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {groups.map((g) => {
                          const isCollapsed = Boolean(collapsed[g.chapterId]);
                          return (
                            <div
                              key={g.chapterId}
                              className="overflow-hidden rounded-[6px] border border-[#cbd5e1]/80 bg-white/80"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] bg-[#f8fafc]/90 px-3.5 py-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setCollapsed((prev) => ({
                                      ...prev,
                                      [g.chapterId]: !prev[g.chapterId],
                                    }))
                                  }
                                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                                >
                                  {isCollapsed ? (
                                    <ChevronRight className="h-4 w-4 shrink-0 text-[#64748b]" />
                                  ) : (
                                    <ChevronDown className="h-4 w-4 shrink-0 text-[#64748b]" />
                                  )}
                                  <div className="min-w-0">
                                    <div className="truncate text-[12.5px] font-bold text-[#0f172a]">
                                      {g.chapterNumber ? `Ch. ${g.chapterNumber}: ` : ""}
                                      {g.chapterTitle}
                                    </div>
                                    {g.moduleTitle && (
                                      <div className="truncate text-[10.5px] text-[#64748b]">
                                        {g.moduleTitle}
                                      </div>
                                    )}
                                  </div>
                                  <span className="ml-auto shrink-0 rounded-full bg-[#1e3a8a]/10 px-2 py-0.5 text-[10.5px] font-bold text-[#1e3a8a] tabular-nums">
                                    {g.rows.length}
                                  </span>
                                </button>
                                {g.href && (
                                  <Link
                                    href={g.href}
                                    onClick={() => setOpen(false)}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-[4px] border border-[#cbd5e1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a] hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
                                  >
                                    <BookOpen className="h-3 w-3" />
                                    <span>Open</span>
                                  </Link>
                                )}
                              </div>

                              {!isCollapsed && (
                                <ul className="divide-y divide-[#e2e8f0]">
                                  {g.rows.map((h) => {
                                    const c =
                                      COLOR_OPTIONS.find((x) => x.id === h.color) ??
                                      COLOR_OPTIONS[0];
                                    return (
                                      <li key={h.id} className="px-3.5 py-2.5 hover:bg-[#f8fafc]/70">
                                        <div className="flex items-start justify-between gap-2">
                                          <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span
                                                className="h-2.5 w-2.5 shrink-0 rounded-full border"
                                                style={{
                                                  background: c.swatch,
                                                  borderColor: c.border,
                                                }}
                                              />
                                              <span className="text-[12.5px] font-semibold text-[#111827]">
                                                {h.quote}
                                              </span>
                                              <span className="rounded bg-[#f1f5f9] px-1.5 py-px text-[10px] font-bold uppercase text-[#475569]">
                                                {h.lang === "bn" ? "বাংলা" : "EN"}
                                              </span>
                                            </div>
                                            {h.note && (
                                              <p className="mt-1 line-clamp-2 whitespace-pre-line pl-4 text-[11.5px] leading-snug text-[#475569]">
                                                {h.note
                                                  .replace(/\*\*/g, "")
                                                  .replace(/^(Meaning|অর্থ):\s*/i, "")}
                                              </p>
                                            )}
                                          </div>
                                          <div className="flex shrink-0 items-center gap-1">
                                            <button
                                              type="button"
                                              onClick={() => setActiveItem(h)}
                                              className="inline-flex items-center gap-1 rounded-[4px] border border-[#cbd5e1] bg-white px-2 py-1 text-[11px] font-semibold text-[#1e3a8a] hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
                                            >
                                              <StickyNote className="h-3 w-3" />
                                              <span>{h.note ? "View Note" : "Add Note"}</span>
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => void handleDelete(h.id)}
                                              aria-label="Delete highlight"
                                              className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[#94a3b8] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
                                            >
                                              <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                          </div>
                                        </div>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>,
          document.body
        )}

      {activeItem && (
        <HighlightNoteModal
          item={activeItem}
          primaryLang={activeItem.lang}
          altNote={altNote}
          onChangeColor={(color) => {
            void handleUpdate(activeItem.id, { color });
            setActiveItem((prev) => (prev ? { ...prev, color } : null));
          }}
          onSaveNote={async (note, color) => {
            await handleUpdate(activeItem.id, { note, color });
            setActiveItem((prev) => (prev ? { ...prev, note, color } : null));
            return true;
          }}
          onDelete={() => {
            void handleDelete(activeItem.id);
            setActiveItem(null);
          }}
          onClose={() => setActiveItem(null)}
        />
      )}
    </>
  );
}
