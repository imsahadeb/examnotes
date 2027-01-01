"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Highlighter, Loader2, LocateFixed, MoreVertical, Sparkles, StickyNote, Trash2, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { DeleteHighlightConfirm } from "@/components/DeleteHighlightConfirm";
import { ExplainPopup } from "@/components/ExplainPopup";
import { HighlightNoteModal } from "@/components/HighlightNoteModal";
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
  onJumpToHighlight?: (id: string, quote: string) => void;
  listOpen?: boolean;
  onCloseList?: () => void;
  onCountChange?: (count: number) => void;
}

interface PendingSel {
  chapterId: string;
  quote: string;
  prefix: string;
  suffix: string;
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
  onJumpToHighlight,
  listOpen = false,
  onCloseList,
  onCountChange,
}: BookHighlightsOverlayProps) {
  const { status } = useSession();
  const isAuthed = status === "authenticated";
  const [byChapter, setByChapter] = useState<Record<string, UserHighlightItem[]>>({});
  const fetchedKeysRef = useRef<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);
  const [pending, setPending] = useState<PendingSel | null>(null);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<UserHighlightItem | null>(null);
  const [editingItem, setEditingItem] = useState<UserHighlightItem | null>(null);
  const [editingAltNote, setEditingAltNote] = useState<{
    lang: "en" | "bn";
    note: string;
  } | null>(null);
  const [manualNoteReq, setManualNoteReq] = useState<{
    chapterId: string;
    quote: string;
    prefix: string;
    suffix: string;
    existing?: UserHighlightItem;
  } | null>(null);
  const [explainReq, setExplainReq] = useState<{
    chapterId: string;
    text: string;
    context: string;
    prefix: string;
    suffix: string;
    openSettings?: boolean;
  } | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const isDraggingFlipRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!editingItem) {
      setEditingAltNote(null);
      return;
    }
    const otherLang: "en" | "bn" = editingItem.lang === "bn" ? "en" : "bn";
    const otherKey = `${editingItem.chapterId}::${otherLang}`;
    const cachedMatch = (byChapter[otherKey] ?? []).find(
      (h) => h.quote.trim() === editingItem.quote.trim() && h.note.trim()
    );
    if (cachedMatch) {
      setEditingAltNote({ lang: otherLang, note: cachedMatch.note });
      return;
    }
    let cancelled = false;
    setEditingAltNote(null);
    fetch(
      `/api/learn/highlights?chapterId=${encodeURIComponent(
        editingItem.chapterId
      )}&lang=${otherLang}`,
      { cache: "no-store" }
    )
      .then((r) => (r.ok ? r.json() : { highlights: [] }))
      .then((d: { highlights?: UserHighlightItem[] }) => {
        if (cancelled) return;
        const list = Array.isArray(d.highlights) ? d.highlights : [];
        if (list.length > 0) {
          setByChapter((prev) => ({ ...prev, [otherKey]: list }));
        }
        const match = list.find(
          (h) => h.quote.trim() === editingItem.quote.trim() && h.note.trim()
        );
        setEditingAltNote(match ? { lang: otherLang, note: match.note } : null);
      })
      .catch(() => {
        if (!cancelled) setEditingAltNote(null);
      });
    return () => {
      cancelled = true;
    };
  }, [editingItem?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const activeList = activeChapterId ? byChapter[`${activeChapterId}::${lang}`] ?? [] : [];

  useEffect(() => {
    onCountChange?.(activeList.length);
  }, [activeList.length, onCountChange]);

  useEffect(() => {
    if (!listOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseList?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [listOpen, onCloseList]);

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

  // Native capture-phase guard on `document` (survives `key={pageInstanceKey}` remounts!)
  // Runs BEFORE page-flip's native listeners on .stf__block!
  useEffect(() => {
    const getRoot = () => bookRootRef.current;

    const shouldBlockFlip = (
      target: Element | null,
      clientX: number | null,
      isTouch: boolean
    ): boolean => {
      const root = getRoot();
      if (!root || !target || !root.contains(target)) return false;
      if (
        target.closest(
          "button, a, input, label, select, textarea, table, mark.ir-user-hl, [data-hl-ui]"
        )
      ) {
        return true;
      }
      // Keep quiz container interactive without flipping on tap/drag inside questions
      if (target.closest("#quick-quiz, [data-quiz-interactive]")) {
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

    const endDragFlip = (clientX?: number, clientY?: number, synthesizeMouseUp = false) => {
      if (!isDraggingFlipRef.current) return;
      isDraggingFlipRef.current = false;
      document.body.classList.remove("ir-book-flipping");
      if (synthesizeMouseUp) {
        window.dispatchEvent(
          new MouseEvent("mouseup", {
            bubbles: true,
            cancelable: true,
            clientX: clientX ?? 0,
            clientY: clientY ?? 0,
          })
        );
      }
    };

    const onMouseDownCapture = (e: MouseEvent) => {
      const root = getRoot();
      const target = e.target as Element | null;
      if (!target?.closest("[data-hl-ui]")) {
        setPending(null);
      }
      if (!root || !target || !root.contains(target)) return;
      if (shouldBlockFlip(target, e.clientX, false)) {
        // Stop page-flip's native mousedown (which calls preventDefault & flips pages!)
        // Deliberately DO NOT call e.preventDefault() so native text selection works!
        isDraggingFlipRef.current = false;
        e.stopPropagation();
      } else {
        // Allowed edge/corner drag — lock text selection until release so page-flip never gets stuck mid-air
        isDraggingFlipRef.current = true;
        document.body.classList.add("ir-book-flipping");
        window.getSelection()?.removeAllRanges();
      }
    };

    const onTouchStartCapture = (e: TouchEvent) => {
      const root = getRoot();
      const target = e.target as Element | null;
      if (!root || !target || !root.contains(target)) return;
      if (e.touches.length === 1) {
        const t = e.touches[0];
        touchStartRef.current = { x: t.clientX, y: t.clientY, t: Date.now() };
      }
      if (shouldBlockFlip(target, e.touches[0]?.clientX ?? null, true)) {
        e.stopPropagation();
      }
    };

    const onDragStart = (e: DragEvent) => {
      if (isDraggingFlipRef.current) {
        e.preventDefault();
      }
    };

    const onWindowMouseMove = (e: MouseEvent) => {
      // If mouse button was released outside browser or swallowed by a drag, force-finish the flip
      if (isDraggingFlipRef.current && e.buttons === 0) {
        endDragFlip(e.clientX, e.clientY, true);
      }
    };

    const onWindowMouseUp = () => {
      if (isDraggingFlipRef.current) {
        // page-flip's own window mouseup runs cleanly; just release the selection lock
        endDragFlip(undefined, undefined, false);
      }
    };

    const onWindowPointerCancel = (e: PointerEvent) => {
      endDragFlip(e.clientX, e.clientY, true);
    };

    const onWindowBlur = () => {
      endDragFlip(0, 0, true);
    };

    const handleSelection = () => {
      const root = getRoot();
      if (!root) return;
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
      setPending({
        chapterId,
        quote: raw,
        prefix,
        suffix,
        top: Math.max(58, rect.top - 52),
        left: Math.min(
          Math.max(12, rect.left + rect.width / 2 - 208),
          window.innerWidth - 432
        ),
      });
    };

    const onMouseUpCapture = () => {
      if (isDraggingFlipRef.current) return;
      window.setTimeout(handleSelection, 15);
    };

    const onTouchEndCapture = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const root = getRoot();
      if (!root) return;
      const target = e.target as Element | null;
      if (!target || !root.contains(target)) return;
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
      const root = getRoot();
      if (!root) return;
      const mark = (e.target as Element | null)?.closest(
        "mark.ir-user-hl"
      ) as HTMLElement | null;
      if (!mark || !root.contains(mark)) return;
      const id = mark.dataset.hlId;
      if (!id) return;
      const item = findItemById(id);
      if (!item) return;
      e.stopPropagation();
      setPending(null);
      setEditingItem(item);
    };

    // Attach on `document` in CAPTURE phase so remounting `key={pageInstanceKey}` never drops the guard!
    document.addEventListener("mousedown", onMouseDownCapture, true);
    document.addEventListener("touchstart", onTouchStartCapture, true);
    document.addEventListener("mouseup", onMouseUpCapture, true);
    document.addEventListener("touchend", onTouchEndCapture, true);
    document.addEventListener("click", onClickCapture, true);
    document.addEventListener("dragstart", onDragStart, true);
    window.addEventListener("mousemove", onWindowMouseMove, true);
    window.addEventListener("mouseup", onWindowMouseUp, false);
    window.addEventListener("pointercancel", onWindowPointerCancel, true);
    window.addEventListener("blur", onWindowBlur);
    return () => {
      endDragFlip(undefined, undefined, false);
      document.removeEventListener("mousedown", onMouseDownCapture, true);
      document.removeEventListener("touchstart", onTouchStartCapture, true);
      document.removeEventListener("mouseup", onMouseUpCapture, true);
      document.removeEventListener("touchend", onTouchEndCapture, true);
      document.removeEventListener("click", onClickCapture, true);
      document.removeEventListener("dragstart", onDragStart, true);
      window.removeEventListener("mousemove", onWindowMouseMove, true);
      window.removeEventListener("mouseup", onWindowMouseUp, false);
      window.removeEventListener("pointercancel", onWindowPointerCancel, true);
      window.removeEventListener("blur", onWindowBlur);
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
          note: "",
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
      {listOpen &&
        createPortal(
          <div
            data-hl-ui
            onClick={() => onCloseList?.()}
            className="fixed inset-0 z-[155]"
          >
            <div
              role="dialog"
              aria-label="My private highlights"
              onClick={(e) => e.stopPropagation()}
              className="fixed right-3 top-14 max-h-[70vh] w-[340px] max-w-[calc(100vw-24px)] overflow-y-auto rounded-[6px] border border-[#cbd5e1] bg-white/95 p-3 shadow-2xl backdrop-blur-md"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[#e2e8f0] pb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                  My Highlights (Private)
                </span>
                <button
                  type="button"
                  onClick={() => onCloseList?.()}
                  aria-label="Close highlights"
                  className="rounded p-0.5 text-[#64748b] hover:bg-[#f1f5f9]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {!isAuthed ? (
                <div className="py-3 text-center">
                  <p className="text-[12px] text-[#475569]">
                    Sign in to highlight text and keep private notes visible only to you.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onCloseList?.();
                      window.dispatchEvent(new Event("ir-open-signin"));
                    }}
                    className="mt-2.5 inline-flex items-center rounded-[3px] bg-[#1e3a8a] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
                  >
                    Sign In
                  </button>
                </div>
              ) : activeList.length === 0 ? (
                <p className="py-3 text-[12px] text-[#64748b]">
                  Select any text on a page to highlight it, write a personal note, or use AI Explain. Only you can see your highlights.
                </p>
              ) : (
                <ul className="space-y-2">
                  {activeList.map((h) => {
                    const c =
                      HIGHLIGHT_COLORS.find((x) => x.id === h.color) ??
                      HIGHLIGHT_COLORS[0];
                    return (
                      <li
                        key={h.id}
                        className="rounded-[4px] border border-[#e2e8f0] bg-[#f8fafc] p-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onCloseList?.();
                            onJumpToHighlight?.(h.id, h.quote);
                          }}
                          title="Jump to exact page & highlight"
                          className="block w-full rounded px-0.5 py-0.5 text-left transition hover:bg-[#eff6ff]/70"
                        >
                          <div className="flex items-start gap-2">
                            <span
                              className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border"
                              style={{ background: c.swatch, borderColor: c.border }}
                            />
                            <span className="line-clamp-2 text-[12px] font-medium leading-snug text-[#111827]">
                              {h.quote}
                            </span>
                          </div>
                          {h.note && (
                            <div className="mt-1 line-clamp-2 whitespace-pre-line pl-4 text-[11px] leading-snug text-[#475569]">
                              {h.note.replace(/\*\*/g, "").replace(/^(Meaning|অর্থ):\s*/i, "")}
                            </div>
                          )}
                        </button>
                        <div className="mt-1.5 flex items-center justify-between gap-1.5 border-t border-[#e2e8f0] pt-1">
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onCloseList?.();
                                setEditingItem(h);
                              }}
                              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                            >
                              <StickyNote className="h-3 w-3" />
                              {h.note ? "View Note" : "Add Note"}
                            </button>
                            {onJumpToHighlight && (
                              <button
                                type="button"
                                onClick={() => {
                                  onCloseList?.();
                                  onJumpToHighlight(h.id, h.quote);
                                }}
                                title="Jump to exact page"
                                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#475569] hover:bg-[#e2e8f0] hover:text-[#1e3a8a]"
                              >
                                <LocateFixed className="h-3 w-3" />
                                Locate
                              </button>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => setPendingDelete(h)}
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2]"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>,
          document.body
        )}
      {pendingDelete && (
        <DeleteHighlightConfirm
          quote={pendingDelete.quote}
          hasNote={Boolean(pendingDelete.note.trim())}
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            const target = pendingDelete;
            setPendingDelete(null);
            void deleteHighlight(target);
          }}
        />
      )}
      {pending &&
        createPortal(
          <div
            data-hl-ui
            style={{ top: pending.top, left: pending.left }}
            className="fixed z-[160] max-w-[calc(100vw-24px)] rounded-[8px] border border-[#cbd5e1] bg-white/95 px-2 py-1.5 shadow-[0_10px_28px_rgba(15,23,42,0.14)] backdrop-blur-md"
          >
            {isAuthed ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void saveWithColor("yellow")}
                  title="Quick highlight (Yellow)"
                  className="inline-flex h-7 items-center gap-1 rounded-[5px] border border-[#f59e0b] bg-[#fef9c3] px-2 text-[11.5px] font-semibold text-[#78350f] transition hover:bg-[#fef08a] disabled:opacity-60"
                >
                  <Highlighter className="h-3.5 w-3.5" />
                  <span>Highlight</span>
                </button>
                <div className="flex items-center gap-1 px-0.5">
                  {HIGHLIGHT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      disabled={saving}
                      onClick={() => void saveWithColor(c.id)}
                      title={`Highlight: ${c.label}`}
                      aria-label={`Highlight ${c.label}`}
                      className="h-[18px] w-[18px] rounded-full border-2 transition hover:scale-115 disabled:opacity-60"
                      style={{ background: c.swatch, borderColor: c.border }}
                    />
                  ))}
                </div>
                <span className="h-5 w-px bg-[#e2e8f0]" />
                <button
                  type="button"
                  onClick={() => {
                    const key = `${pending.chapterId}::${lang}`;
                    const existing = (byChapter[key] ?? []).find(
                      (h) => h.quote.trim() === pending.quote.trim()
                    );
                    const req = {
                      chapterId: pending.chapterId,
                      quote: pending.quote,
                      prefix: pending.prefix,
                      suffix: pending.suffix,
                      existing,
                    };
                    setPending(null);
                    window.getSelection()?.removeAllRanges();
                    setManualNoteReq(req);
                  }}
                  title="Write a personal note"
                  aria-label="Add personal note"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-[#fdba74] bg-gradient-to-b from-[#fff7ed] to-[#ffedd5] text-[#c2410c] transition hover:border-[#ea580c] hover:from-[#ffedd5] hover:to-[#fed7aa]"
                >
                  <StickyNote className="h-3.5 w-3.5 fill-[#fde68a]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const req = {
                      chapterId: pending.chapterId,
                      text: pending.quote,
                      context: `${pending.prefix} ${pending.quote} ${pending.suffix}`.trim(),
                      prefix: pending.prefix,
                      suffix: pending.suffix,
                    };
                    setPending(null);
                    window.getSelection()?.removeAllRanges();
                    setExplainReq(req);
                  }}
                  title="Explain selected text with AI"
                  className="inline-flex h-7 items-center gap-1 rounded-[5px] border border-[#991b1b] bg-[#b91c1c] px-2.5 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-[#991b1b]"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>AI Explain</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const req = {
                      chapterId: pending.chapterId,
                      text: pending.quote,
                      context: `${pending.prefix} ${pending.quote} ${pending.suffix}`.trim(),
                      prefix: pending.prefix,
                      suffix: pending.suffix,
                      openSettings: true,
                    };
                    setPending(null);
                    window.getSelection()?.removeAllRanges();
                    setExplainReq(req);
                  }}
                  title="AI Explain settings"
                  aria-label="AI Explain settings"
                  className="inline-flex h-7 w-6 items-center justify-center rounded-[5px] text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#1e3a8a]"
                >
                  <MoreVertical className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPending(null)}
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
                  aria-label="Cancel"
                >
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />}
                </button>
              </div>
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

      {editingItem && (
        <HighlightNoteModal
          item={editingItem}
          context={`${editingItem.prefix} ${editingItem.quote} ${editingItem.suffix}`.trim()}
          primaryLang={editingItem.lang}
          altNote={editingAltNote}
          onChangeColor={(color) => {
            void updateHighlight(editingItem, { color });
            setEditingItem((prev) => (prev ? { ...prev, color } : null));
          }}
          onSaveNote={async (note, color) => {
            await updateHighlight(editingItem, { note, color });
            setEditingItem((prev) => (prev ? { ...prev, note, color } : null));
            return true;
          }}
          onDelete={() => {
            void deleteHighlight(editingItem);
            setEditingItem(null);
          }}
          onClose={() => setEditingItem(null)}
        />
      )}
      {manualNoteReq && (
        <HighlightNoteModal
          isNew={!manualNoteReq.existing}
          startInEdit
          item={{
            id: manualNoteReq.existing?.id ?? "__new__",
            quote: manualNoteReq.quote,
            color: manualNoteReq.existing?.color ?? "yellow",
            note: manualNoteReq.existing?.note ?? "",
          }}
          onChangeColor={() => {}}
          onSaveNote={async (note, color) => {
            if (!isAuthed) return false;
            if (manualNoteReq.existing) {
              await updateHighlight(manualNoteReq.existing, { note, color });
              return true;
            }
            const res = await fetch("/api/learn/highlights", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chapterId: manualNoteReq.chapterId,
                lang,
                quote: manualNoteReq.quote,
                prefix: manualNoteReq.prefix,
                suffix: manualNoteReq.suffix,
                color,
                note,
              }),
            });
            if (!res.ok) return false;
            const data = (await res.json()) as { highlight?: UserHighlightItem };
            if (data.highlight) {
              const key = `${manualNoteReq.chapterId}::${lang}`;
              setByChapter((prev) => ({
                ...prev,
                [key]: [...(prev[key] ?? []), data.highlight!],
              }));
              return true;
            }
            return false;
          }}
          onClose={() => setManualNoteReq(null)}
        />
      )}
      {explainReq && (
        <ExplainPopup
          text={explainReq.text}
          context={explainReq.context}
          lang={lang}
          initialSettingsOpen={Boolean(explainReq.openSettings)}
          onClose={() => setExplainReq(null)}
          onSaveNote={async (explanation, color, secondary) => {
            if (!isAuthed) return false;
            const cleanNote = explanation.slice(0, 5000);
            const key = `${explainReq.chapterId}::${lang}`;
            const existing = (byChapter[key] ?? []).find(
              (h) => h.quote.trim() === explainReq.text.trim()
            );
            let ok = false;
            if (existing) {
              await updateHighlight(existing, { note: cleanNote, color });
              ok = true;
            } else {
              const res = await fetch("/api/learn/highlights", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  chapterId: explainReq.chapterId,
                  lang,
                  quote: explainReq.text,
                  prefix: explainReq.prefix,
                  suffix: explainReq.suffix,
                  color,
                  note: cleanNote,
                }),
              });
              if (res.ok) {
                const data = (await res.json()) as { highlight?: UserHighlightItem };
                if (data.highlight) {
                  setByChapter((prev) => ({
                    ...prev,
                    [key]: [...(prev[key] ?? []), data.highlight!],
                  }));
                  ok = true;
                }
              }
            }
            if (ok && secondary?.note) {
              const secNote = secondary.note.slice(0, 5000);
              const secKey = `${explainReq.chapterId}::${secondary.lang}`;
              const secRes = await fetch(
                `/api/learn/highlights?chapterId=${encodeURIComponent(
                  explainReq.chapterId
                )}&lang=${secondary.lang}`,
                { cache: "no-store" }
              ).catch(() => null);
              const secJson = secRes?.ok
                ? ((await secRes.json().catch(() => ({}))) as {
                    highlights?: UserHighlightItem[];
                  })
                : {};
              const secMatch = (secJson.highlights ?? []).find(
                (h) => h.quote.trim() === explainReq.text.trim()
              );
              if (secMatch) {
                await updateHighlight(secMatch, { note: secNote, color });
              } else {
                const postRes = await fetch("/api/learn/highlights", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    chapterId: explainReq.chapterId,
                    lang: secondary.lang,
                    quote: explainReq.text,
                    prefix: explainReq.prefix,
                    suffix: explainReq.suffix,
                    color,
                    note: secNote,
                  }),
                }).catch(() => null);
                if (postRes?.ok) {
                  const postJson = (await postRes.json().catch(() => ({}))) as {
                    highlight?: UserHighlightItem;
                  };
                  if (postJson.highlight) {
                    setByChapter((prev) => ({
                      ...prev,
                      [secKey]: [...(prev[secKey] ?? []), postJson.highlight!],
                    }));
                  }
                }
              }
            }
            return ok;
          }}
        />
      )}
    </>
  );
}
