"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { playWarningSound } from "@/lib/learn-tracking";

interface DeleteHighlightConfirmProps {
  quote: string;
  hasNote?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteHighlightConfirm({
  quote,
  hasNote = false,
  onCancel,
  onConfirm,
}: DeleteHighlightConfirmProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    playWarningSound();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  if (!mounted) return null;

  return createPortal(
    <div
      data-hl-ui
      role="alertdialog"
      aria-modal="true"
      aria-label="Confirm delete highlight"
      onClick={onCancel}
      className="fixed inset-0 z-[210] flex items-center justify-center bg-[#0f172a]/35 p-4 backdrop-blur-[4px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] overflow-hidden rounded-[10px] border border-white/75 bg-white/90 shadow-[0_24px_60px_rgba(15,23,42,0.28)] ring-1 ring-[#fecaca] backdrop-blur-xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#fecaca]/70 bg-[#fef2f2]/80 px-4 py-3">
          <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.05em] text-[#b91c1c]">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Delete Highlight?</span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel delete"
            className="inline-flex h-6 w-6 items-center justify-center rounded text-[#64748b] hover:bg-white/80 hover:text-[#0f172a]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-2.5 px-4 py-3.5 text-[13px] text-[#334155]">
          <p className="font-medium text-[#0f172a]">
            Are you sure you want to permanently remove this highlight
            {hasNote ? " and its saved note" : ""}?
          </p>
          <p className="line-clamp-2 rounded-[5px] border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1.5 text-[12.5px] italic text-[#475569]">
            &ldquo;{quote}&rdquo;
          </p>
          {hasNote && (
            <p className="text-[11.5px] font-medium text-[#b91c1c]">
              This action cannot be undone.
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#e2e8f0] bg-white/60 px-4 py-2.5 text-[12px]">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-[5px] border border-[#cbd5e1] bg-white px-3 py-1 font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-1 rounded-[5px] border border-[#991b1b] bg-[#b91c1c] px-3 py-1 font-semibold text-white transition hover:bg-[#991b1b]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Yes, Delete</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
