"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  Bold,
  BookOpen,
  CheckCircle2,
  Eye,
  Lightbulb,
  List,
  Loader2,
  Pencil,
  RefreshCw,
  Sparkles,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { FormattedStudyNote } from "@/components/ExplainPopup";
import { DeleteHighlightConfirm } from "@/components/DeleteHighlightConfirm";
import { loadExplainPrefs } from "@/lib/explain-prefs";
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
  /** True when composing a brand-new manual note before saving to DB */
  isNew?: boolean;
  startInEdit?: boolean;
  /** Optional saved translation note for viewing both BN & EN inside the same modal */
  primaryLang?: "en" | "bn";
  context?: string;
  altNote?: { lang: "en" | "bn"; note: string } | null;
  onChangeColor: (color: HighlightColor) => void;
  onSaveNote: (note: string, color: HighlightColor) => void | boolean | Promise<void | boolean>;
  onDelete?: () => void;
  onClose: () => void;
}

export function HighlightNoteModal({
  item,
  isNew = false,
  startInEdit = false,
  primaryLang = "en",
  context,
  altNote = null,
  onChangeColor,
  onSaveNote,
  onDelete,
  onClose,
}: HighlightNoteModalProps) {
  const [mounted, setMounted] = useState(false);
  const [viewLang, setViewLang] = useState<"en" | "bn">(primaryLang);
  const [isEditing, setIsEditing] = useState(
    isNew || startInEdit || !item.note.trim()
  );
  const [previewMode, setPreviewMode] = useState(false);
  const [draft, setDraft] = useState(item.note || "");
  const [color, setColor] = useState<HighlightColor>(item.color);
  const [saving, setSaving] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setDraft(item.note || "");
    setColor(item.color);
    setViewLang(primaryLang);
    setPreviewMode(false);
    setError(null);
    setIsEditing(isNew || startInEdit || !item.note.trim());
  }, [item.id, isNew, startInEdit, primaryLang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  const activeColor = MODAL_COLORS.find((c) => c.id === color) ?? MODAL_COLORS[0];

  function applySelectionWrap(prefix: string, suffix: string, placeholder: string) {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? draft.length;
    const end = el.selectionEnd ?? draft.length;
    const selected = draft.slice(start, end) || placeholder;
    const next = draft.slice(0, start) + prefix + selected + suffix + draft.slice(end);
    setDraft(next.slice(0, 5000));
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    });
  }

  function insertBulletLines() {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? draft.length;
    const end = el.selectionEnd ?? draft.length;
    if (start === end) {
      const needsNl = start > 0 && draft[start - 1] !== "\n";
      const snippet = `${needsNl ? "\n" : ""}• `;
      const next = draft.slice(0, start) + snippet + draft.slice(end);
      setDraft(next.slice(0, 5000));
      window.requestAnimationFrame(() => {
        el.focus();
        const pos = start + snippet.length;
        el.setSelectionRange(pos, pos);
      });
      return;
    }
    const block = draft
      .slice(start, end)
      .split("\n")
      .map((line) => (line.trim().startsWith("•") ? line : `• ${line.trim()}`))
      .join("\n");
    const next = draft.slice(0, start) + block + draft.slice(end);
    setDraft(next.slice(0, 5000));
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, start + block.length);
    });
  }

  function insertSectionTemplate(template: string) {
    const el = textareaRef.current;
    const sep = draft.trim().length > 0 && !draft.endsWith("\n") ? "\n" : "";
    const next = (draft + sep + template).slice(0, 5000);
    setDraft(next);
    window.requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const pos = next.length;
      el.setSelectionRange(pos, pos);
    });
  }

  async function handleGenerateAi(isRegenerate: boolean) {
    setGeneratingAi(true);
    setError(null);
    try {
      const prefs = loadExplainPrefs();
      const targetLang: "en" | "bn" =
        prefs.langMode === "en-only" ? "en" : primaryLang;
      const requestLangMode =
        prefs.langMode === "en-only" && targetLang === "bn"
          ? "single"
          : prefs.langMode;

      const res = await fetch("/api/learn/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: item.quote.slice(0, 400),
          context: context?.slice(0, 350),
          lang: targetLang,
          length: prefs.length,
          langMode: requestLangMode,
          customPrompt: prefs.customPrompt.trim() || undefined,
          fresh: isRegenerate,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        overview?: string;
        mnemonic?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not generate note with AI.");
        setIsEditing(true);
        return;
      }
      const generated = (data.overview || data.mnemonic || "").trim();
      if (!generated) {
        setError("AI returned an empty note. Please try again.");
        setIsEditing(true);
        return;
      }
      setDraft(generated.slice(0, 5000));
      setIsEditing(true);
      setPreviewMode(true);
    } catch {
      setError("Network error while contacting AI.");
      setIsEditing(true);
    } finally {
      setGeneratingAi(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await onSaveNote(draft.trim(), color);
      if (res === false) {
        setError("Could not save note. Please try again.");
        return;
      }
      if (isNew) {
        onClose();
      } else {
        setPreviewMode(false);
        setIsEditing(false);
      }
    } catch {
      setError("Could not save note. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return createPortal(
    <div
      data-hl-ui
      role="dialog"
      aria-modal="true"
      aria-label={isNew ? "Add manual note" : "Saved highlight note"}
      onClick={onClose}
      className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0f172a]/30 p-4 backdrop-blur-[4px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] overflow-hidden rounded-[10px] border border-white/75 bg-white/85 shadow-[0_24px_60px_rgba(15,23,42,0.22)] ring-1 ring-[#cbd5e1]/60 backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#cbd5e1]/60 bg-white/55 px-5 py-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                <StickyNote className="h-3.5 w-3.5 text-[#b91c1c]" />
                <span>{isNew ? "Add Personal Note" : "Saved Note"}</span>
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold text-[#111827]"
                style={{ background: activeColor.swatch, borderColor: activeColor.border }}
              >
                {activeColor.label}
              </span>
              {!isEditing && altNote && altNote.note.trim() && (
                <div className="inline-flex overflow-hidden rounded-[4px] border border-[#cbd5e1]/80 bg-white/80 text-[10.5px] font-bold">
                  <button
                    type="button"
                    onClick={() => setViewLang("en")}
                    className={cn(
                      "px-2 py-0.5 transition",
                      viewLang === "en"
                        ? "bg-[#1e3a8a] text-white"
                        : "text-[#475569] hover:bg-white"
                    )}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewLang("bn")}
                    className={cn(
                      "border-l border-[#cbd5e1]/80 px-2 py-0.5 transition",
                      viewLang === "bn"
                        ? "bg-[#b91c1c] text-white"
                        : "text-[#475569] hover:bg-white"
                    )}
                  >
                    বাংলা
                  </button>
                </div>
              )}
            </div>
            <p className="mt-1.5 line-clamp-2 text-[14px] font-semibold leading-snug text-[#111827]">
              &ldquo;{item.quote}&rdquo;
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close note"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-[#64748b] transition hover:bg-white/80 hover:text-[#111827]"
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
                onClick={() => {
                  setColor(c.id);
                  if (!isNew) onChangeColor(c.id);
                }}
                title={c.label}
                aria-label={`Change highlight color to ${c.label}`}
                className={cn(
                  "h-5 w-5 rounded-full border-2 transition",
                  color === c.id ? "scale-110 ring-2 ring-[#1e3a8a]/35" : "hover:scale-105"
                )}
                style={{ background: c.swatch, borderColor: c.border }}
              />
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[58vh] overflow-y-auto px-5 py-4">
          {isEditing ? (
            <div className="space-y-2">
              {/* Rich Formatting Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-[6px] border border-[#cbd5e1]/80 bg-white/75 px-2 py-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => applySelectionWrap("**", "**", "key term")}
                    title="Highlight / Bold (**text**)"
                    className="inline-flex h-6 items-center gap-1 rounded border border-[#cbd5e1] bg-[#fef9c3] px-1.5 text-[11px] font-bold text-[#0f172a] hover:border-[#ca8a04]"
                  >
                    <Bold className="h-3 w-3" />
                    <span>Mark</span>
                  </button>
                  <button
                    type="button"
                    onClick={insertBulletLines}
                    title="Add bullet point"
                    className="inline-flex h-6 items-center gap-1 rounded border border-[#cbd5e1] bg-white px-1.5 text-[11px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                  >
                    <List className="h-3 w-3" />
                    <span>List</span>
                  </button>
                  <span className="mx-0.5 h-4 w-px bg-[#cbd5e1]" />
                  <button
                    type="button"
                    onClick={() => insertSectionTemplate("Meaning: ")}
                    title="Insert blue Meaning card"
                    className="inline-flex h-6 items-center gap-1 rounded border border-[#bfdbfe] bg-[#eff6ff] px-1.5 text-[10.5px] font-semibold text-[#1e3a8a] hover:bg-[#dbeafe]"
                  >
                    <BookOpen className="h-3 w-3" />
                    <span>Meaning</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSectionTemplate("Key Exam Facts:\n• ")}
                    title="Insert green Key Exam Facts card"
                    className="inline-flex h-6 items-center gap-1 rounded border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 text-[10.5px] font-semibold text-[#166534] hover:bg-[#dcfce7]"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Facts</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSectionTemplate("Memory Trick: ")}
                    title="Insert amber Memory Trick card"
                    className="inline-flex h-6 items-center gap-1 rounded border border-[#fde68a] bg-[#fffbeb] px-1.5 text-[10.5px] font-semibold text-[#b45309] hover:bg-[#fef3c7]"
                  >
                    <Lightbulb className="h-3 w-3" />
                    <span>Trick</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSectionTemplate("Exam Tip / Trap: ")}
                    title="Insert red Exam Trap card"
                    className="inline-flex h-6 items-center gap-1 rounded border border-[#fecaca] bg-[#fef2f2] px-1.5 text-[10.5px] font-semibold text-[#b91c1c] hover:bg-[#fee2e2]"
                  >
                    <AlertTriangle className="h-3 w-3" />
                    <span>Trap</span>
                  </button>
                </div>

                {/* Right toolbar controls: Generate/Regenerate + Write/Preview */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={generatingAi}
                    onClick={() => void handleGenerateAi(Boolean(draft.trim()))}
                    className={cn(
                      "inline-flex h-6 items-center gap-1 rounded border px-2 text-[11px] font-semibold transition disabled:opacity-60",
                      draft.trim()
                        ? "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                        : "border-[#991b1b] bg-[#b91c1c] text-white hover:bg-[#991b1b]"
                    )}
                  >
                    {generatingAi ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : draft.trim() ? (
                      <RefreshCw className="h-3 w-3" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    <span>
                      {generatingAi
                        ? "Generating..."
                        : draft.trim()
                        ? "Regenerate"
                        : "Generate with AI"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode((v) => !v)}
                    className={cn(
                      "inline-flex h-6 items-center gap-1 rounded border px-2 text-[11px] font-semibold transition",
                      previewMode
                        ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                        : "border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                    )}
                  >
                    {previewMode ? <Pencil className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    <span>{previewMode ? "Edit" : "Preview"}</span>
                  </button>
                </div>
              </div>

              {previewMode ? (
                <div className="min-h-[190px] rounded-[6px] border border-[#cbd5e1]/80 bg-white/75 p-3.5">
                  {draft.trim() ? (
                    <FormattedStudyNote text={draft} />
                  ) : (
                    <p className="text-[13px] italic text-[#94a3b8]">
                      Nothing to preview yet. Click Edit to write your note.
                    </p>
                  )}
                </div>
              ) : (
                <textarea
                  ref={textareaRef}
                  rows={8}
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                      e.preventDefault();
                      void handleSave();
                    }
                  }}
                  placeholder={
                    "Write your personal study note...\n\nTip: Use the toolbar above to add **highlighted terms**, bullet lists, or color-coded Meaning / Facts / Trick / Trap cards."
                  }
                  maxLength={5000}
                  className="w-full resize-y rounded-[6px] border border-[#cbd5e1] bg-white/90 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748b]">
                <span>Private (visible only to you) · Ctrl+Enter to save</span>
                <span className="tabular-nums">{draft.length} / 5000</span>
              </div>
              {error && (
                <div className="rounded-[4px] border border-[#fecaca] bg-[#fef2f2] px-2.5 py-1.5 text-[12px] text-[#991b1b]">
                  {error}
                </div>
              )}
            </div>
          ) : (
            <FormattedStudyNote
              text={
                altNote && altNote.note.trim() && viewLang === altNote.lang
                  ? altNote.note
                  : item.note
              }
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#cbd5e1]/60 bg-white/55 px-5 py-2.5 text-[12px]">
          {onDelete && !isNew ? (
            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(true)}
              className="inline-flex items-center gap-1 rounded-[5px] px-2 py-1 font-semibold text-[#b91c1c] transition hover:bg-[#fef2f2]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete Highlight</span>
            </button>
          ) : (
            <span className="text-[11px] text-[#64748b]">
              Supports <code className="rounded bg-[#fef08a]/70 px-1">**highlight**</code> &amp; years
            </span>
          )}

          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (isNew || !item.note.trim()) {
                      onClose();
                    } else {
                      setDraft(item.note);
                      setPreviewMode(false);
                      setIsEditing(false);
                    }
                  }}
                  className="rounded-[5px] border border-[#cbd5e1]/80 bg-white/80 px-3 py-1 font-semibold text-[#475569] hover:border-[#1e3a8a] hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSave()}
                  className="inline-flex items-center gap-1 rounded-[5px] bg-[#1e3a8a] px-3.5 py-1 font-semibold text-white hover:bg-[#172e6e] disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3 w-3 animate-spin" />}
                  <span>Save Note</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={generatingAi}
                  onClick={() => void handleGenerateAi(true)}
                  className="inline-flex items-center gap-1 rounded-[5px] border border-[#fecaca] bg-[#fef2f2] px-3 py-1 font-semibold text-[#b91c1c] transition hover:bg-[#b91c1c] hover:text-white disabled:opacity-60"
                >
                  {generatingAi ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3 w-3" />
                  )}
                  <span>{generatingAi ? "Generating..." : "Regenerate"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(item.note);
                    setPreviewMode(false);
                    setIsEditing(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-[5px] border border-[#1e3a8a] bg-white/85 px-3 py-1 font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white"
                >
                  <Pencil className="h-3 w-3" />
                  <span>Edit Note</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[5px] border border-[#cbd5e1]/80 bg-white/80 px-3 py-1 font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:bg-white hover:text-[#1e3a8a]"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      {confirmDeleteOpen && onDelete && (
        <DeleteHighlightConfirm
          quote={item.quote}
          hasNote={Boolean(item.note.trim())}
          onCancel={() => setConfirmDeleteOpen(false)}
          onConfirm={() => {
            setConfirmDeleteOpen(false);
            onDelete();
          }}
        />
      )}
    </div>,
    document.body
  );
}
