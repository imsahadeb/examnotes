"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Highlighter, Loader2, LocateFixed, MoreVertical, Sparkles, StickyNote, Trash2, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { DeleteHighlightConfirm } from "@/components/DeleteHighlightConfirm";
import { ExplainPopup } from "@/components/ExplainPopup";
import { HighlightNoteModal } from "@/components/HighlightNoteModal";
import { cn } from "@/lib/utils";

export type HighlightColor = "yellow" | "pink" | "blue" | "green";

export interface UserHighlightItem {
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
}

export const HIGHLIGHT_COLORS: Array<{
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
const COLORS = HIGHLIGHT_COLORS;

interface HighlightsCtxValue {
  chapterId: string;
  lang: "en" | "bn";
  isAuthed: boolean;
  highlights: UserHighlightItem[];
  loading: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  addHighlight: (input: {
    quote: string;
    prefix: string;
    suffix: string;
    color: HighlightColor;
    note?: string;
  }) => Promise<boolean>;
  updateHighlight: (
    id: string,
    patch: { color?: HighlightColor; note?: string }
  ) => Promise<void>;
  deleteHighlight: (id: string) => Promise<void>;
  jumpToHighlight: (id: string) => void;
  activeModalId: string | null;
  setActiveModalId: (id: string | null) => void;
}

const HighlightsCtx = createContext<HighlightsCtxValue | null>(null);

export function isIgnoredNode(node: Node): boolean {
  const el =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as Element)
      : node.parentElement;
  if (!el) return true;
  if (
    el.closest(
      "script, style, button, input, textarea, select, [data-hl-ui]"
    )
  ) {
    return true;
  }
  return false;
}

interface TextSeg {
  node: Text;
  start: number;
  end: number;
}

export function collectTextSegments(root: HTMLElement): {
  segments: TextSeg[];
  fullText: string;
} {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || isIgnoredNode(node)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const segments: TextSeg[] = [];
  let fullText = "";
  let current: Node | null;
  while ((current = walker.nextNode())) {
    const t = current as Text;
    const len = t.nodeValue?.length ?? 0;
    if (len === 0) continue;
    segments.push({ node: t, start: fullText.length, end: fullText.length + len });
    fullText += t.nodeValue;
  }
  return { segments, fullText };
}

export function unwrapAllHighlights(root: HTMLElement) {
  const marks = root.querySelectorAll("mark.ir-user-hl");
  if (marks.length === 0) return;
  const parents = new Set<Node>();
  marks.forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    parents.add(parent);
    while (mark.firstChild) {
      parent.insertBefore(mark.firstChild, mark);
    }
    parent.removeChild(mark);
  });
  parents.forEach((p) => {
    try {
      p.normalize();
    } catch {
      // ignore
    }
  });
}

export function findBestMatchOffset(
  fullText: string,
  item: UserHighlightItem
): number {
  const q = item.quote;
  if (!q) return -1;
  let idx = fullText.indexOf(q);
  if (idx === -1) return -1;
  if (fullText.indexOf(q, idx + 1) === -1) return idx;

  // Multiple occurrences — score by surrounding prefix & suffix match
  let bestIdx = idx;
  let bestScore = -1;
  while (idx !== -1) {
    let score = 0;
    if (item.prefix) {
      const before = fullText.slice(Math.max(0, idx - item.prefix.length), idx);
      for (let i = 1; i <= Math.min(before.length, item.prefix.length); i++) {
        if (before[before.length - i] === item.prefix[item.prefix.length - i]) {
          score++;
        } else {
          break;
        }
      }
    }
    if (item.suffix) {
      const afterStart = idx + q.length;
      const after = fullText.slice(afterStart, afterStart + item.suffix.length);
      for (let i = 0; i < Math.min(after.length, item.suffix.length); i++) {
        if (after[i] === item.suffix[i]) {
          score++;
        } else {
          break;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
    idx = fullText.indexOf(q, idx + 1);
  }
  return bestIdx;
}

export function wrapCharRange(
  segments: TextSeg[],
  start: number,
  end: number,
  id: string,
  color: HighlightColor,
  note: string
) {
  // Collect intersecting slices in reverse so DOM mutations don't disturb earlier offsets
  const slices: Array<{ node: Text; s: number; e: number }> = [];
  for (const seg of segments) {
    if (seg.end <= start || seg.start >= end) continue;
    const s = Math.max(0, start - seg.start);
    const e = Math.min(seg.end - seg.start, end - seg.start);
    if (e > s) slices.push({ node: seg.node, s, e });
  }
  for (let i = slices.length - 1; i >= 0; i--) {
    const { node, s, e } = slices[i];
    if (!node.parentNode) continue;
    const range = document.createRange();
    range.setStart(node, s);
    range.setEnd(node, e);
    const mark = document.createElement("mark");
    mark.className = "ir-user-hl";
    mark.dataset.hlId = id;
    mark.dataset.hlColor = color;
    if (note) mark.title = note;
    try {
      range.surroundContents(mark);
    } catch {
      const frag = range.extractContents();
      mark.appendChild(frag);
      range.insertNode(mark);
    }
  }
}

export function LearnHighlightsProvider({
  chapterId,
  lang,
  children,
}: {
  chapterId: string;
  lang: "en" | "bn";
  children: React.ReactNode;
}) {
  const { status } = useSession();
  const isAuthed = status === "authenticated";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [highlights, setHighlights] = useState<UserHighlightItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  // Load saved private highlights only for signed-in users
  useEffect(() => {
    if (!isAuthed) {
      setHighlights([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(
      `/api/learn/highlights?chapterId=${encodeURIComponent(chapterId)}&lang=${lang}`,
      { cache: "no-store" }
    )
      .then((r) => (r.ok ? r.json() : { highlights: [] }))
      .then((d: { highlights?: UserHighlightItem[] }) => {
        if (!cancelled) {
          setHighlights(Array.isArray(d.highlights) ? d.highlights : []);
        }
      })
      .catch(() => {
        if (!cancelled) setHighlights([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isAuthed, chapterId, lang]);

  const addHighlight = useCallback(
    async (input: {
      quote: string;
      prefix: string;
      suffix: string;
      color: HighlightColor;
      note?: string;
    }) => {
      if (!isAuthed) return false;
      const res = await fetch("/api/learn/highlights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterId,
          lang,
          quote: input.quote,
          prefix: input.prefix,
          suffix: input.suffix,
          color: input.color,
          note: input.note ?? "",
        }),
      });
      if (!res.ok) return false;
      const data = (await res.json()) as { highlight?: UserHighlightItem };
      if (data.highlight) {
        setHighlights((prev) => [...prev, data.highlight!]);
        return true;
      }
      return false;
    },
    [isAuthed, chapterId, lang]
  );

  const updateHighlight = useCallback(
    async (id: string, patch: { color?: HighlightColor; note?: string }) => {
      setHighlights((prev) =>
        prev.map((h) => (h.id === id ? { ...h, ...patch } : h))
      );
      await fetch("/api/learn/highlights", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      }).catch(() => {});
    },
    []
  );

  const deleteHighlight = useCallback(async (id: string) => {
    setHighlights((prev) => prev.filter((h) => h.id !== id));
    await fetch(`/api/learn/highlights?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
  }, []);

  const jumpToHighlight = useCallback((id: string) => {
    const root = containerRef.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(
      `mark.ir-user-hl[data-hl-id="${CSS.escape(id)}"]`
    );
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("ir-user-hl-flash");
    void el.offsetWidth;
    el.classList.add("ir-user-hl-flash");
    window.setTimeout(() => el.classList.remove("ir-user-hl-flash"), 1400);
  }, []);

  const value = useMemo(
    () => ({
      chapterId,
      lang,
      isAuthed,
      highlights,
      loading,
      containerRef,
      addHighlight,
      updateHighlight,
      deleteHighlight,
      jumpToHighlight,
      activeModalId,
      setActiveModalId,
    }),
    [
      chapterId,
      lang,
      isAuthed,
      highlights,
      loading,
      addHighlight,
      updateHighlight,
      deleteHighlight,
      jumpToHighlight,
      activeModalId,
    ]
  );

  return <HighlightsCtx.Provider value={value}>{children}</HighlightsCtx.Provider>;
}

export function LearnHighlightsButton() {
  const ctx = useContext(HighlightsCtx);
  const [open, setOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<UserHighlightItem | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!ctx) return null;

  return (
    <div ref={ref} className="relative shrink-0" data-hl-ui>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        title="My private highlights & notes"
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-[3px] border px-2.5 text-[12px] font-semibold transition",
          open
            ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
            : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
        )}
      >
        <Highlighter className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Highlights</span>
        {ctx.highlights.length > 0 && (
          <span className="rounded-full bg-[#1e3a8a] px-1.5 text-[10px] font-bold leading-4 text-white tabular-nums">
            {ctx.highlights.length}
          </span>
        )}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[139] bg-black/25 sm:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="My private highlights"
            className="fixed inset-x-3 top-20 z-[140] max-h-[75vh] overflow-y-auto rounded-[6px] border border-[#cbd5e1] bg-white p-3.5 shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+6px)] sm:z-40 sm:w-[340px] sm:max-h-[420px] sm:rounded-[4px] sm:p-3 sm:shadow-xl"
          >
          <div className="mb-2 flex items-center justify-between border-b border-[#e2e8f0] pb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
              My Highlights (Private)
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-0.5 text-[#64748b] hover:bg-[#f1f5f9]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {!ctx.isAuthed ? (
            <div className="py-3 text-center">
              <p className="text-[12px] text-[#475569]">
                Sign in to highlight text and keep private notes visible only to you.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new Event("ir-open-signin"));
                }}
                className="mt-2.5 inline-flex items-center rounded-[3px] bg-[#1e3a8a] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
              >
                Sign In
              </button>
            </div>
          ) : ctx.highlights.length === 0 ? (
            <p className="py-3 text-[12px] text-[#64748b]">
              Select any line in this chapter to mark it with your chosen color. Only you can see your highlights.
            </p>
          ) : (
            <ul className="space-y-2">
              {ctx.highlights.map((h) => {
                const c = COLORS.find((x) => x.id === h.color) ?? COLORS[0];
                return (
                  <li
                    key={h.id}
                    className="rounded-[3px] border border-[#e2e8f0] bg-[#f8fafc] p-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        ctx.jumpToHighlight(h.id);
                      }}
                      className="block w-full text-left"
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
                          {h.note.replace(/^(Meaning|অর্থ):\s*/i, "")}
                        </div>
                      )}
                    </button>
                    <div className="mt-1.5 flex items-center justify-between gap-1.5 border-t border-[#e2e8f0] pt-1">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            ctx.setActiveModalId(h.id);
                          }}
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                        >
                          <StickyNote className="h-3 w-3" />
                          {h.note ? "View Note" : "Add Note"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            ctx.jumpToHighlight(h.id);
                          }}
                          title="Jump to exact line in chapter"
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#475569] hover:bg-[#e2e8f0] hover:text-[#1e3a8a]"
                        >
                          <LocateFixed className="h-3 w-3" />
                          Locate
                        </button>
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
        </>
      )}
      {pendingDelete && (
        <DeleteHighlightConfirm
          quote={pendingDelete.quote}
          hasNote={Boolean(pendingDelete.note.trim())}
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            const targetId = pendingDelete.id;
            setPendingDelete(null);
            void ctx.deleteHighlight(targetId);
          }}
        />
      )}
    </div>
  );
}

interface PendingSelection {
  quote: string;
  prefix: string;
  suffix: string;
  top: number;
  left: number;
}

export function LearnHighlightsSurface({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useContext(HighlightsCtx);
  const [mounted, setMounted] = useState(false);
  const [pending, setPending] = useState<PendingSelection | null>(null);
  const [saving, setSaving] = useState(false);
  const [modalAltNote, setModalAltNote] = useState<{
    lang: "en" | "bn";
    note: string;
  } | null>(null);
  const [manualNoteReq, setManualNoteReq] = useState<{
    quote: string;
    prefix: string;
    suffix: string;
    existingId?: string;
    initialNote?: string;
    initialColor?: HighlightColor;
  } | null>(null);
  const [explainReq, setExplainReq] = useState<{
    text: string;
    context: string;
    prefix: string;
    suffix: string;
    openSettings?: boolean;
  } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeModalItem = ctx?.activeModalId
    ? ctx.highlights.find((h) => h.id === ctx.activeModalId) ?? null
    : null;

  useEffect(() => {
    if (!ctx || !activeModalItem) {
      setModalAltNote(null);
      return;
    }
    const otherLang: "en" | "bn" = activeModalItem.lang === "bn" ? "en" : "bn";
    let cancelled = false;
    setModalAltNote(null);
    fetch(
      `/api/learn/highlights?chapterId=${encodeURIComponent(
        ctx.chapterId
      )}&lang=${otherLang}`,
      { cache: "no-store" }
    )
      .then((r) => (r.ok ? r.json() : { highlights: [] }))
      .then((d: { highlights?: UserHighlightItem[] }) => {
        if (cancelled) return;
        const match = (d.highlights ?? []).find(
          (h) =>
            h.quote.trim() === activeModalItem.quote.trim() && h.note.trim()
        );
        setModalAltNote(
          match ? { lang: otherLang, note: match.note } : null
        );
      })
      .catch(() => {
        if (!cancelled) setModalAltNote(null);
      });
    return () => {
      cancelled = true;
    };
  }, [ctx, activeModalItem?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-apply private <mark class="ir-user-hl"> nodes whenever highlights or language/chapter changes
  useEffect(() => {
    if (!ctx) return;
    const root = ctx.containerRef.current;
    if (!root) return;

    const raf = window.requestAnimationFrame(() => {
      unwrapAllHighlights(root);
      if (ctx.highlights.length === 0) return;
      for (const h of ctx.highlights) {
        const { segments, fullText } = collectTextSegments(root);
        const start = findBestMatchOffset(fullText, h);
        if (start === -1) continue;
        wrapCharRange(segments, start, start + h.quote.length, h.id, h.color, h.note);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [ctx, ctx?.highlights, ctx?.lang, ctx?.chapterId]);

  // Listen for text selection inside chapter article
  useEffect(() => {
    if (!ctx) return;
    const root = ctx.containerRef.current;
    if (!root) return;

    const handleSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        return;
      }
      const range = sel.getRangeAt(0);
      if (!root.contains(range.commonAncestorContainer)) {
        return;
      }
      if (isIgnoredNode(range.commonAncestorContainer)) {
        return;
      }
      const raw = sel.toString().trim();
      if (raw.length < 2 || raw.length > 900) {
        return;
      }

      // Compute surrounding context from flattened text for resilient re-anchoring
      const { fullText } = collectTextSegments(root);
      let prefix = "";
      let suffix = "";
      try {
        const beforeRange = document.createRange();
        beforeRange.setStart(root, 0);
        beforeRange.setEnd(range.startContainer, range.startOffset);
        const beforeText = beforeRange.toString();
        prefix = beforeText.slice(-28);

        const afterRange = document.createRange();
        afterRange.setStart(range.endContainer, range.endOffset);
        afterRange.setEnd(root, root.childNodes.length);
        const afterText = afterRange.toString();
        suffix = afterText.slice(0, 28);
      } catch {
        const pos = fullText.indexOf(raw);
        if (pos !== -1) {
          prefix = fullText.slice(Math.max(0, pos - 28), pos);
          suffix = fullText.slice(pos + raw.length, pos + raw.length + 28);
        }
      }

      const rect = range.getBoundingClientRect();
      const top = Math.max(12, rect.top - 52);
      const left = Math.min(
        Math.max(12, rect.left + rect.width / 2 - 208),
        window.innerWidth - 432
      );
      setPending({ quote: raw, prefix, suffix, top, left });
    };

    const onMouseUp = () => window.setTimeout(handleSelection, 10);
    const onTouchEnd = () => window.setTimeout(handleSelection, 120);
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest("[data-hl-ui]")) return;
      setPending(null);
    };
    const onScroll = () => {
      setPending(null);
    };

    root.addEventListener("mouseup", onMouseUp);
    root.addEventListener("touchend", onTouchEnd, { passive: true });
    document.addEventListener("mousedown", onDocDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      root.removeEventListener("mouseup", onMouseUp);
      root.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("mousedown", onDocDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ctx]);

  const handleArticleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ctx) return;
    const mark = (e.target as Element | null)?.closest("mark.ir-user-hl") as HTMLElement | null;
    if (!mark) return;
    const id = mark.dataset.hlId;
    if (!id) return;
    const item = ctx.highlights.find((h) => h.id === id);
    if (!item) return;
    e.stopPropagation();
    setPending(null);
    ctx.setActiveModalId(item.id);
  };

  async function saveWithColor(color: HighlightColor) {
    if (!ctx || !pending) return;
    if (!ctx.isAuthed) {
      setPending(null);
      window.getSelection()?.removeAllRanges();
      window.dispatchEvent(new Event("ir-open-signin"));
      return;
    }
    setSaving(true);
    try {
      await ctx.addHighlight({
        quote: pending.quote,
        prefix: pending.prefix,
        suffix: pending.suffix,
        color,
        note: "",
      });
      setPending(null);
      window.getSelection()?.removeAllRanges();
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div
        ref={ctx?.containerRef}
        onClick={handleArticleClick}
        className={className}
      >
        {children}
      </div>

      {/* Selection Floating Highlighter Toolbar */}
      {mounted &&
        pending &&
        ctx &&
        createPortal(
          <div
            data-hl-ui
            style={{ top: pending.top, left: pending.left }}
            className="fixed z-[130] max-w-[calc(100vw-24px)] rounded-[8px] border border-[#cbd5e1] bg-white/95 px-2 py-1.5 shadow-[0_10px_28px_rgba(15,23,42,0.14)] backdrop-blur-md"
          >
            {ctx.isAuthed ? (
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
                  {COLORS.map((c) => (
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
                    const existing = ctx.highlights.find(
                      (h) => h.quote.trim() === pending.quote.trim()
                    );
                    const req = {
                      quote: pending.quote,
                      prefix: pending.prefix,
                      suffix: pending.suffix,
                      existingId: existing?.id,
                      initialNote: existing?.note ?? "",
                      initialColor: existing?.color ?? "yellow",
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
                  aria-label="Cancel highlight"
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

      {/* Clean View/Edit Highlight Note Modal */}
      {activeModalItem && ctx && (
        <HighlightNoteModal
          item={activeModalItem}
          context={`${activeModalItem.prefix} ${activeModalItem.quote} ${activeModalItem.suffix}`.trim()}
          primaryLang={activeModalItem.lang}
          altNote={modalAltNote}
          onChangeColor={(color) => {
            void ctx.updateHighlight(activeModalItem.id, { color });
          }}
          onSaveNote={async (note, color) => {
            await ctx.updateHighlight(activeModalItem.id, { note, color });
            return true;
          }}
          onDelete={() => {
            void ctx.deleteHighlight(activeModalItem.id);
            ctx.setActiveModalId(null);
          }}
          onClose={() => ctx.setActiveModalId(null)}
        />
      )}
      {/* Rich Manual Note Composer Modal */}
      {manualNoteReq && ctx && (
        <HighlightNoteModal
          isNew={!manualNoteReq.existingId}
          startInEdit
          item={{
            id: manualNoteReq.existingId ?? "__new__",
            quote: manualNoteReq.quote,
            color: manualNoteReq.initialColor ?? "yellow",
            note: manualNoteReq.initialNote ?? "",
          }}
          onChangeColor={() => {}}
          onSaveNote={async (note, color) => {
            if (manualNoteReq.existingId) {
              await ctx.updateHighlight(manualNoteReq.existingId, { note, color });
              return true;
            }
            return ctx.addHighlight({
              quote: manualNoteReq.quote,
              prefix: manualNoteReq.prefix,
              suffix: manualNoteReq.suffix,
              color,
              note,
            });
          }}
          onClose={() => setManualNoteReq(null)}
        />
      )}
      {explainReq && ctx && (
        <ExplainPopup
          text={explainReq.text}
          context={explainReq.context}
          lang={ctx.lang}
          initialSettingsOpen={Boolean(explainReq.openSettings)}
          onClose={() => setExplainReq(null)}
          onSaveNote={async (explanation, color, secondary) => {
            const cleanNote = explanation.slice(0, 5000);
            const existing = ctx.highlights.find(
              (h) => h.quote.trim() === explainReq.text.trim()
            );
            let ok = false;
            if (existing) {
              await ctx.updateHighlight(existing.id, { note: cleanNote, color });
              ok = true;
            } else {
              ok = await ctx.addHighlight({
                quote: explainReq.text,
                prefix: explainReq.prefix,
                suffix: explainReq.suffix,
                color,
                note: cleanNote,
              });
            }
            if (ok && secondary?.note) {
              const secNote = secondary.note.slice(0, 5000);
              const listRes = await fetch(
                `/api/learn/highlights?chapterId=${encodeURIComponent(
                  ctx.chapterId
                )}&lang=${secondary.lang}`,
                { cache: "no-store" }
              ).catch(() => null);
              const listJson = listRes?.ok
                ? ((await listRes.json().catch(() => ({}))) as {
                    highlights?: UserHighlightItem[];
                  })
                : {};
              const secMatch = (listJson.highlights ?? []).find(
                (h) => h.quote.trim() === explainReq.text.trim()
              );
              if (secMatch) {
                await fetch("/api/learn/highlights", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ id: secMatch.id, note: secNote, color }),
                }).catch(() => {});
              } else {
                await fetch("/api/learn/highlights", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    chapterId: ctx.chapterId,
                    lang: secondary.lang,
                    quote: explainReq.text,
                    prefix: explainReq.prefix,
                    suffix: explainReq.suffix,
                    color,
                    note: secNote,
                  }),
                }).catch(() => {});
              }
            }
            return ok;
          }}
        />
      )}
    </>
  );
}
