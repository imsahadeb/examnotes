"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Pencil, StickyNote, Trash2, X } from "lucide-react";
import { FormattedStudyNote } from "@/components/ExplainPopup";
import { cn } from "@/lib/utils";

type HighlightColor = "yellow" | "pink" | "blue" | "green";

export interface HighlightModalItem {
  id: string;
  quote: string;
  color: HighlightColor;
  note: string;
}

const MODAL_COLORS: Array<{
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

interface HighlightNoteModalProps {
  item: HighlightModalItem;
  startInEdit?: boolean;
  onChangeColor: (color: HighlightColor) => void;
  onSaveNote: (note: string) => void;
  onDelete: () => void;
  onClose: () => void;
}

export function HighlightNoteModal({
  item,
  startInEdit = false,
  onChangeColor,
  onSaveNote,
  onDelete,
  onClose,
}: HighlightNoteModalProps) {
  const [mounted, setMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(startInEdit || !item.note.trim());
  const [draft, setDraft] = useState(item.note || "");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setDraft(item.note || "");
    setIsEditing(startInEdit || !item.note.trim());
  }, [item.id, startInEdit]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  const activeColor = MODAL_COLORS.find((c) => c.id === item.color) ?? MODAL_COLORS[0];

  return createPortal(
    <div
      data-hl-ui
      role="dialog"
      aria-modal="true"
      aria-label="Saved highlight note"
      onClick={onClose}
      className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0f172a]/30 p-4 backdrop-blur-[4px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] overflow-hidden rounded-[10px] border border-white/75 bg-white/82 shadow-[0_24px_60px_rgba(15,23,42,0.22)] ring-1 ring-[#cbd5e1]/60 backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#cbd5e1]/60 bg-white/55 px-5 py-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                <StickyNote className="h-3.5 w-3.5 text-[#b91c1c]" />
                <span>Saved Note</span>
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold text-[#111827]"
                style={{ background: activeColor.swatch, borderColor: activeColor.border }}
              >
                {activeColor.label}
              </span>
            </div>
            <p className="mt-1.5 line-clamp-2 text-[14px] font-semibold leading-snug text-[#111827]">
              &ldquo;{item.quote}&rdquo;
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close note"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] text-[#64748b] transition hover:bg-[#f1f5f9] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Highlight Color Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#cbd5e1]/50 bg-white/40 px-5 py-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748b]">
            Highlight Color
          </span>
          <div className="flex items-center gap-2">
            {MODAL_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onChangeColor(c.id)}
                title={c.label}
                aria-label={`Change highlight color to ${c.label}`}
                className={cn(
                  "h-5 w-5 rounded-full border-2 transition",
                  item.color === c.id ? "scale-110 ring-2 ring-[#1e3a8a]/35" : "hover:scale-105"
                )}
                style={{ background: c.swatch, borderColor: c.border }}
              />
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[55vh] overflow-y-auto px-5 py-4">
          {isEditing ? (
            <div className="space-y-1.5">
              <textarea
                rows={7}
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a personal note for this highlight..."
                maxLength={2500}
                className="w-full resize-y rounded-[3px] border border-[#cbd5e1] bg-white px-3 py-2 text-[13.5px] leading-relaxed text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
              />
              <div className="flex items-center justify-between text-[11px] text-[#64748b]">
                <span>Visible only to you</span>
                <span className="tabular-nums">{draft.length} / 2500</span>
              </div>
            </div>
          ) : (
            <FormattedStudyNote text={item.note} />
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#cbd5e1]/60 bg-white/55 px-5 py-2.5 text-[12px]">
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex items-center gap-1 rounded-[3px] px-2 py-1 font-semibold text-[#b91c1c] transition hover:bg-[#fef2f2]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete Highlight</span>
          </button>

          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                {item.note.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(item.note);
                      setIsEditing(false);
                    }}
                    className="rounded-[3px] border border-[#cbd5e1] bg-white px-3 py-1 font-semibold text-[#475569] hover:border-[#1e3a8a]"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onSaveNote(draft.trim());
                    setIsEditing(false);
                  }}
                  className="rounded-[3px] bg-[#1e3a8a] px-3.5 py-1 font-semibold text-white hover:bg-[#172e6e]"
                >
                  Save Note
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(item.note);
                    setIsEditing(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-[3px] border border-[#1e3a8a] bg-white px-3 py-1 font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white"
                >
                  <Pencil className="h-3 w-3" />
                  <span>Edit Note</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[3px] border border-[#cbd5e1] bg-white px-3 py-1 font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
