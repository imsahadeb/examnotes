"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Loader2, StickyNote, Trash2, X } from "lucide-react";
import { useSession } from "next-auth/react";
import {
  HIGHLIGHT_COLORS,
  collectTextSegments,
  findBestMatchOffset,
  isIgnoredNode,
  unwrapAllHighlights,
  wrapCharRange,
  type HighlightColor,
  type UserHighlightItem,
} from "@/components/LearnHighlightsLayer";
import { cn } from "@/lib/utils";

interface BookHighlightsOverlayProps {
  bookRootRef: React.RefObject<HTMLDivElement | null>;
  activeChapterId: string | undefined;
  lang: "en" | "bn";
  /** Re-apply trigger (e.g. pages.length, fontEn, fontBn, fontSize, currentPage) */
  renderKey: string;
  onFlipPrev: () => void;
  onFlipNext: () => void;
}

interface PendingSel {
  chapterId: string;
  quote: string;
  prefix: string;
  suffix: string;
  top: number;
  left: number;
}

interface ActiveEdit {
  item: UserHighlightItem;
  top: number;
  left: number;
}

export function BookHighlightsOverlay({
  bookRootRef,
  activeChapterId,
  lang,
  renderKey,
  onFlipPrev,
  onFlipNext,
}: BookHighlightsOverlayProps) {
  const { status } = useSession();
  const isAuthed = status === "authenticated";
  const [byChapter, setByChapter] = useState<Record<string, UserHighlightItem[]>>({});
  const fetchedKeysRef = useRef<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);
  const [pending, setPending] = useState<PendingSel | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [draftNote, setDraftNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<ActiveEdit | null>(null);
  const [editNote, setEditNote] = useState("");
  const touchStartRef = useRef<{ x: number; y: number; t: number } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch private highlights for the currently active chapter + language (once per pair)
  useEffect(() => {
    if (!isAuthed || !activeChapterId) return;
    const key = `${activeChapterId}::${lang}`;
    if (fetchedKeysRef.current.has(key)) return;
    fetchedKeysRef.current.add(key);

    let cancelled = false;
    fetch(
      `/api/learn/highlights?chapterId=${encodeURIComponent(activeChapterId)}&lang=${lang}`,
      { cache: "no-store" }
    )
      .then((r) => (r.ok ? r.json() : { highlights: [] }))
      .then((d: { highlights?: UserHighlightItem[] }) => {
        if (cancelled) return;
        const list = Array.isArray(d.highlights) ? d.highlights : [];
        setByChapter((prev) => ({ ...prev, [key]: list }));
      })
      .catch(() => {
        fetchedKeysRef.current.delete(key);
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthed, activeChapterId, lang]);

  // Apply private highlights inside all rendered Book Mode pages matching their chapterId
  useEffect(() => {
    const root = bookRootRef.current;
    if (!root) return;

    const raf = window.requestAnimationFrame(() => {
      const pageBodies = root.querySelectorAll<HTMLElement>(
        ".ir-book-page-scroll[data-book-chapter-id]"
      );
      pageBodies.forEach((body) => {
        unwrapAllHighlights(body);
        const cid = body.dataset.bookChapterId;
        if (!cid) return;
        const list = byChapter[`${cid}::${lang}`];
        if (!list || list.length === 0) return;
        for (const h of list) {
          const { segments, fullText } = collectTextSegments(body);
          const start = findBestMatchOffset(fullText, h);
          if (start === -1) continue;
          wrapCharRange(segments, start, start + h.quote.length, h.id, h.color, h.note);
        }
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [bookRootRef, byChapter, lang, renderKey]);

  const findItemById = useCallback(
    (id: string): UserHighlightItem | undefined => {
      for (const list of Object.values(byChapter)) {
        const hit = list.find((h) => h.id === id);
        if (hit) return hit;
      }
      return undefined;
    },
    [byChapter]
  );

  // Native capture-phase guard (runs BEFORE page-flip's native listeners on .stf__block!)
  // + selection toolbar + click-to-edit + touch horizontal swipe-to-flip.
  useEffect(() => {
    const root = bookRootRef.current;
    if (!root) return;

    const shouldBlockFlip = (target: Element | null, clientX: number | null, isTouch: boolean): boolean => {
      if (!target || !root.contains(target)) return false;
      if (
        target.closest(
          "button, a, input, label, select, textarea, table, #quick-quiz, [data-quiz-interactive], mark.ir-user-hl, [data-hl-ui]"
        )
      ) {
        return true;
      }
      const pageEl = target.closest(".ir-stf-page") as HTMLElement | null;
      const bodyEl = target.closest(".ir-book-page-scroll") as HTMLElement | null;
      if (!pageEl || !bodyEl) return false;
      // On desktop mouse, outer 10% left/right edge zone passes through to page-flip corner/edge drag
      if (!isTouch && clientX !== null) {
        const rect = pageEl.getBoundingClientRect();
        const rel = (clientX - rect.left) / Math.max(1, rect.width);
        if (rel <= 0.1 || rel >= 0.9) return false;
      }
      return true;
    };

    const onMouseDownCapture = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest("[data-hl-ui]")) {
        setPending(null);
        if (!target?.closest("mark.ir-user-hl")) setEditing(null);
      }
      if (shouldBlockFlip(target, e.clientX, false)) {
        // Stop page-flip's native mousedown (which calls preventDefault & flips pages!)
        // Deliberately DO NOT call e.preventDefault() so native text selection works!
        e.stopPropagation();
      }
    };

    const onTouchStartCapture = (e: TouchEvent) => {
      const target = e.target as Element | null;
      if (e.touches.length === 1) {
        const t = e.touches[0];
        touchStartRef.current = { x: t.clientX, y: t.clientY, t: Date.now() };
      }
      if (shouldBlockFlip(target, e.touches[0]?.clientX ?? null, true)) {
        e.stopPropagation();
      }
    };

    const handleSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      const startEl =
        range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
          ? (range.commonAncestorContainer as Element)
          : range.commonAncestorContainer.parentElement;
      const pageBody = startEl?.closest(
        ".ir-book-page-scroll[data-book-chapter-id]"
      ) as HTMLElement | null;
      if (!pageBody || !root.contains(pageBody)) return;
      if (isIgnoredNode(range.commonAncestorContainer)) return;

      const raw = sel.toString().trim();
      if (raw.length < 2 || raw.length > 900) return;
      const chapterId = pageBody.dataset.bookChapterId;
      if (!chapterId) return;

      const { fullText } = collectTextSegments(pageBody);
      let prefix = "";
      let suffix = "";
      try {
        const beforeRange = document.createRange();
        beforeRange.setStart(pageBody, 0);
        beforeRange.setEnd(range.startContainer, range.startOffset);
        prefix = beforeRange.toString().slice(-28);

        const afterRange = document.createRange();
        afterRange.setStart(range.endContainer, range.endOffset);
        afterRange.setEnd(pageBody, pageBody.childNodes.length);
        suffix = afterRange.toString().slice(0, 28);
      } catch {
        const pos = fullText.indexOf(raw);
        if (pos !== -1) {
          prefix = fullText.slice(Math.max(0, pos - 28), pos);
          suffix = fullText.slice(pos + raw.length, pos + raw.length + 28);
        }
      }

      const rect = range.getBoundingClientRect();
      setEditing(null);
      setNoteOpen(false);
      setDraftNote("");
      setPending({
        chapterId,
        quote: raw,
        prefix,
        suffix,
        top: Math.max(58, rect.top - 52),
        left: Math.min(
          Math.max(12, rect.left + rect.width / 2 - 120),
          window.innerWidth - 260
        ),
      });
    };

    const onMouseUpCapture = () => window.setTimeout(handleSelection, 15);
    const onTouchEndCapture = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const sel = window.getSelection();
      const hasSel = Boolean(sel && !sel.isCollapsed && sel.toString().trim().length >= 2);
      if (hasSel) {
        window.setTimeout(handleSelection, 120);
        return;
      }
      if (!start || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const dt = Date.now() - start.t;
      // Crisp horizontal swipe on tablet/phone flips page when not selecting text
      if (dt < 700 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) onFlipNext();
        else onFlipPrev();
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      const mark = (e.target as Element | null)?.closest(
        "mark.ir-user-hl"
      ) as HTMLElement | null;
      if (!mark || !root.contains(mark)) return;
      const id = mark.dataset.hlId;
      if (!id) return;
      const item = findItemById(id);
      if (!item) return;
      e.stopPropagation();
      const rect = mark.getBoundingClientRect();
      setPending(null);
      setEditNote(item.note || "");
      setEditing({
        item,
        top: Math.max(58, Math.min(rect.bottom + 8, window.innerHeight - 190)),
        left: Math.min(Math.max(12, rect.left), window.innerWidth - 275),
      });
    };

    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest("[data-hl-ui]")) return;
      if (!target?.closest("mark.ir-user-hl")) setEditing(null);
      // Clear pending toolbar when clicking outside the toolbar (selection starts fresh)
      setPending(null);
    };

    // Attach mousedown & touchstart in CAPTURE phase on root (parent of page-flip's .stf__block!)
    root.addEventListener("mousedown", onMouseDownCapture, true);
    root.addEventListener("touchstart", onTouchStartCapture, true);
    root.addEventListener("mouseup", onMouseUpCapture, true);
    root.addEventListener("touchend", onTouchEndCapture, true);
    root.addEventListener("click", onClickCapture, true);
    document.addEventListener("mousedown", onDocDown);
    return () => {
      root.removeEventListener("mousedown", onMouseDownCapture, true);
      root.removeEventListener("touchstart", onTouchStartCapture, true);
      root.removeEventListener("mouseup", onMouseUpCapture, true);
      root.removeEventListener("touchend", onTouchEndCapture, true);
      root.removeEventListener("click", onClickCapture, true);
      document.removeEventListener("mousedown", onDocDown);
    };
  }, [bookRootRef, findItemById, onFlipNext, onFlipPrev]);

  async function saveWithColor(color: HighlightColor) {
    if (!pending) return;
    if (!isAuthed) {
      setPending(null);
      window.getSelection()?.removeAllRanges();
      window.dispatchEvent(new Event("ir-open-signin"));
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/learn/highlights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterId: pending.chapterId,
          lang,
          quote: pending.quote,
          prefix: pending.prefix,
          suffix: pending.suffix,
          color,
          note: draftNote.trim(),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { highlight?: UserHighlightItem };
        if (data.highlight) {
          const key = `${pending.chapterId}::${lang}`;
          setByChapter((prev) => ({
            ...prev,
            [key]: [...(prev[key] ?? []), data.highlight!],
          }));
        }
      }
      setPending(null);
      setNoteOpen(false);
      setDraftNote("");
      window.getSelection()?.removeAllRanges();
    } finally {
      setSaving(false);
    }
  }

  async function updateHighlight(
    item: UserHighlightItem,
    patch: { color?: HighlightColor; note?: string }
  ) {
    const key = `${item.chapterId}::${item.lang}`;
    setByChapter((prev) => ({
      ...prev,
      [key]: (prev[key] ?? []).map((h) =>
        h.id === item.id ? { ...h, ...patch } : h
      ),
    }));
    await fetch("/api/learn/highlights", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, ...patch }),
    }).catch(() => {});
  }

  async function deleteHighlight(item: UserHighlightItem) {
    const key = `${item.chapterId}::${item.lang}`;
    setByChapter((prev) => ({
      ...prev,
      [key]: (prev[key] ?? []).filter((h) => h.id !== item.id),
    }));
    await fetch(`/api/learn/highlights?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
    }).catch(() => {});
  }

  if (!mounted) return null;

  return (
    <>
      {pending &&
        createPortal(
          <div
            data-hl-ui
            style={{ top: pending.top, left: pending.left }}
            className="fixed z-[160] w-[248px] rounded-[4px] border border-[#cbd5e1] bg-white p-2 shadow-2xl"
          >
            {isAuthed ? (
              <>
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5">
                    {HIGHLIGHT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        disabled={saving}
                        onClick={() => void saveWithColor(c.id)}
                        title={`Highlight: ${c.label}`}
                        aria-label={`Highlight ${c.label}`}
                        className="h-6 w-6 rounded-full border-2 transition hover:scale-110 disabled:opacity-60"
                        style={{ background: c.swatch, borderColor: c.border }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setNoteOpen((v) => !v)}
                    title="Add optional note"
                    className={cn(
                      "inline-flex h-6 w-6 items-center justify-center rounded border transition",
                      noteOpen
                        ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a]"
                        : "border-[#cbd5e1] text-[#475569] hover:border-[#1e3a8a]"
                    )}
                  >
                    <StickyNote className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPending(null)}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[#64748b] hover:bg-[#f1f5f9]"
                    aria-label="Cancel"
                  >
                    {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />}
                  </button>
                </div>
                {noteOpen && (
                  <div className="mt-2 border-t border-[#e2e8f0] pt-2">
                    <input
                      type="text"
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      placeholder="Short note (then click a color)"
                      maxLength={300}
                      className="h-8 w-full rounded-[3px] border border-[#cbd5e1] px-2 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-[11.5px] text-[#475569]">Sign in to highlight</span>
                <button
                  type="button"
                  onClick={() => {
                    setPending(null);
                    window.dispatchEvent(new Event("ir-open-signin"));
                  }}
                  className="rounded-[3px] bg-[#1e3a8a] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#172e6e]"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>,
          document.body
        )}

      {editing &&
        createPortal(
          <div
            data-hl-ui
            style={{ top: editing.top, left: editing.left }}
            className="fixed z-[160] w-[262px] rounded-[4px] border border-[#cbd5e1] bg-white p-3 shadow-2xl space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748b]">
                Edit Highlight
              </span>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded p-0.5 text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {HIGHLIGHT_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    void updateHighlight(editing.item, { color: c.id });
                    setEditing((prev) =>
                      prev ? { ...prev, item: { ...prev.item, color: c.id } } : null
                    );
                  }}
                  title={c.label}
                  className={cn(
                    "h-6 w-6 rounded-full border-2 transition",
                    editing.item.color === c.id ? "scale-110 ring-2 ring-[#1e3a8a]/30" : ""
                  )}
                  style={{ background: c.swatch, borderColor: c.border }}
                />
              ))}
            </div>
            <input
              type="text"
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              placeholder="Optional personal note..."
              maxLength={300}
              className="h-8 w-full rounded-[3px] border border-[#cbd5e1] px-2 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  void deleteHighlight(editing.item);
                  setEditing(null);
                }}
                className="inline-flex items-center gap-1 rounded-[3px] px-2 py-1 text-[11.5px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
              <button
                type="button"
                onClick={() => {
                  void updateHighlight(editing.item, { note: editNote.trim() });
                  setEditing(null);
                }}
                className="rounded-[3px] bg-[#1e3a8a] px-3 py-1 text-[11.5px] font-semibold text-white hover:bg-[#172e6e]"
              >
                Save Note
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
