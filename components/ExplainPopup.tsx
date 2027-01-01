"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Loader2,
  MoreVertical,
  RotateCcw,
  Sparkles,
  StickyNote,
  X,
  XCircle,
} from "lucide-react";
import {
  DEFAULT_EXPLAIN_PREFS,
  getTermHighlightClass,
  loadExplainPrefs,
  resetExplainPrefs,
  saveExplainPrefs,
  type ExplainDefaultTab,
  type ExplainHighlightStyle,
  type ExplainLangMode,
  type ExplainLength,
  type ExplainPrefs,
  type ExplainSaveColor,
} from "@/lib/explain-prefs";
import { cn } from "@/lib/utils";

type HighlightColor = ExplainSaveColor;
type ExplainMode = ExplainDefaultTab;

interface ExplainMcq {
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
}

interface ExplainBundle {
  overview: string;
  mnemonic: string;
  mcq: ExplainMcq | null;
}

const SAVE_COLORS: Array<{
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

// Auto-highlights 4-digit years (English/Bengali) & ordinal centuries
const DATE_CENTURY_RE =
  /(\b(?:[1-9]|1[0-9]|2[0-1])(?:st|nd|rd|th)[\s-]+century\b|\b(?:1[0-9]{3}|20[0-9]{2})\b|[১-২][০-৯]শ\s+(?:শতাব্দী|শতক)|[১][০-৯]{3}|[২][০][০-৯]{2})/gi;

function renderDatesAndCenturies(
  text: string,
  keyPrefix: string
): React.ReactNode {
  const parts = text.split(DATE_CENTURY_RE);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <span
          key={`${keyPrefix}-d${i}`}
          className="mx-0.5 inline-block rounded-[3px] border border-[#cbd5e1] bg-[#f1f5f9] px-1 py-px text-[12px] font-bold tabular-nums text-[#1e3a8a]"
        >
          {part}
        </span>
      );
    }
    return <span key={`${keyPrefix}-t${i}`}>{part}</span>;
  });
}

function renderRichText(
  text: string,
  highlightStyle: ExplainHighlightStyle = "navy-underline"
): React.ReactNode {
  const hlClass = getTermHighlightClass(highlightStyle);
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
      const inner = seg.slice(2, -2).trim();
      return (
        <span key={idx} className={hlClass}>
          {inner}
        </span>
      );
    }
    return <span key={idx}>{renderDatesAndCenturies(seg, `s${idx}`)}</span>;
  });
}

type SectionTone = "meaning" | "facts" | "tip" | "mnemonic" | "plain";

interface ParsedSection {
  tone: SectionTone;
  heading: string;
  body: string[];
  bullets: string[];
}

function classifyHeading(h: string): SectionTone {
  const lower = h.toLowerCase();
  if (/^(meaning|অর্থ)$/.test(lower)) return "meaning";
  if (/^(key exam facts|মূল তথ্য|quick cue|দ্রুত সূত্র)$/.test(lower))
    return "facts";
  if (/^(memory trick|মনে রাখার কৌশল)$/.test(lower)) return "mnemonic";
  if (
    /^(exam tip \/ trap|exam tip|avoid confusion|পরীক্ষার টিপস|পরীক্ষার টিপ|সতর্কতা)$/.test(
      lower
    )
  ) {
    return "tip";
  }
  return "plain";
}

function parseStudySections(raw: string): ParsedSection[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const sections: ParsedSection[] = [];
  let current: ParsedSection | null = null;

  for (const line of lines) {
    const cleanForMatch = line.replace(/^\*\*|\*\*$/g, "");
    const match = cleanForMatch.match(
      /^(Meaning|Key Exam Facts|Exam Tip \/ Trap|Exam Tip|Memory Trick|Quick Cue|Avoid Confusion|অর্থ|মূল তথ্য|পরীক্ষার টিপস|পরীক্ষার টিপ|মনে রাখার কৌশল|দ্রুত সূত্র|সতর্কতা)\*?\*?:\*?\*?\s*(.*)$/i
    );
    if (match) {
      const heading = match[1].trim();
      const rest = match[2].trim();
      current = {
        tone: classifyHeading(heading),
        heading,
        body: rest ? [rest] : [],
        bullets: [],
      };
      sections.push(current);
      continue;
    }

    if (!current) {
      current = { tone: "plain", heading: "", body: [], bullets: [] };
      sections.push(current);
    }

    if (line.startsWith("•") || line.startsWith("-")) {
      current.bullets.push(line.replace(/^[•\-]\s*/, ""));
    } else {
      current.body.push(line);
    }
  }

  return sections;
}

export function FormattedStudyNote({
  text,
  highlightStyle,
}: {
  text: string;
  highlightStyle?: ExplainHighlightStyle;
}) {
  const [storedStyle, setStoredStyle] = useState<ExplainHighlightStyle>(
    DEFAULT_EXPLAIN_PREFS.highlightStyle
  );

  useEffect(() => {
    const sync = () => setStoredStyle(loadExplainPrefs().highlightStyle);
    sync();
    window.addEventListener("ir-explain-prefs-updated", sync);
    return () => window.removeEventListener("ir-explain-prefs-updated", sync);
  }, []);

  const effectiveStyle = highlightStyle ?? storedStyle;
  const sections = parseStudySections(text);
  const hasStructured = sections.some((s) => s.tone !== "plain");

  if (!hasStructured) {
    return (
      <div className="space-y-2 text-[13.5px] leading-relaxed text-[#1e293b]">
        {text
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((line, i) =>
            line.startsWith("•") || line.startsWith("-") ? (
              <div key={i} className="flex gap-2 pl-1">
                <span className="font-bold text-[#b91c1c]">&bull;</span>
                <span>
                  {renderRichText(line.replace(/^[•\-]\s*/, ""), effectiveStyle)}
                </span>
              </div>
            ) : (
              <p key={i}>{renderRichText(line, effectiveStyle)}</p>
            )
          )}
      </div>
    );
  }

  return (
    <div className="space-y-2.5 text-[13.5px] leading-relaxed text-[#1e293b]">
      {sections.map((sec, idx) => {
        if (sec.tone === "meaning") {
          return (
            <div
              key={idx}
              className="rounded-[6px] border border-[#bfdbfe]/90 bg-[#eff6ff]/85 px-3.5 py-2.5 backdrop-blur-sm"
            >
              <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="text-[#0f172a]">
                  {renderRichText(b, effectiveStyle)}
                </p>
              ))}
            </div>
          );
        }

        if (sec.tone === "mnemonic") {
          return (
            <div
              key={idx}
              className="rounded-[6px] border border-[#fde68a]/90 bg-[#fffbeb]/85 px-3.5 py-2.5 backdrop-blur-sm"
            >
              <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#b45309]">
                <Lightbulb className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="font-medium text-[#78350f]">
                  {renderRichText(b, effectiveStyle)}
                </p>
              ))}
              {sec.bullets.length > 0 && (
                <ul className="mt-1.5 space-y-1">
                  {sec.bullets.map((bl, bi) => (
                    <li
                      key={bi}
                      className="flex items-start gap-2 text-[#78350f]"
                    >
                      <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#fde68a] text-[10px] font-bold text-[#92400e]">
                        {bi + 1}
                      </span>
                      <span>{renderRichText(bl, effectiveStyle)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        if (sec.tone === "facts") {
          return (
            <div
              key={idx}
              className="rounded-[6px] border border-[#bbf7d0]/90 bg-[#f0fdf4]/85 px-3.5 py-2.5 backdrop-blur-sm"
            >
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#166534]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="mb-1 text-[#14532d]">
                  {renderRichText(b, effectiveStyle)}
                </p>
              ))}
              {sec.bullets.length > 0 && (
                <ul className="space-y-1.5">
                  {sec.bullets.map((bl, bi) => (
                    <li
                      key={bi}
                      className="flex items-start gap-2 text-[#1e293b]"
                    >
                      <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#15803d] text-[10px] font-bold text-white">
                        {bi + 1}
                      </span>
                      <span>{renderRichText(bl, effectiveStyle)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        if (sec.tone === "tip") {
          return (
            <div
              key={idx}
              className="rounded-[6px] border border-[#fecaca]/90 bg-[#fef2f2]/85 px-3.5 py-2.5 backdrop-blur-sm"
            >
              <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="font-medium text-[#7f1d1d]">
                  {renderRichText(b, effectiveStyle)}
                </p>
              ))}
              {sec.bullets.map((bl, bi) => (
                <div key={bi} className="flex gap-2 text-[#7f1d1d]">
                  <span className="font-bold text-[#b91c1c]">&bull;</span>
                  <span>{renderRichText(bl, effectiveStyle)}</span>
                </div>
              ))}
            </div>
          );
        }

        return (
          <div key={idx} className="space-y-1">
            {sec.body.map((b, i) => (
              <p key={i}>{renderRichText(b, effectiveStyle)}</p>
            ))}
            {sec.bullets.map((bl, bi) => (
              <div key={bi} className="flex gap-2 pl-1">
                <span className="font-bold text-[#b91c1c]">&bull;</span>
                <span>{renderRichText(bl, effectiveStyle)}</span>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

interface ExplainPopupProps {
  text: string;
  context?: string;
  lang: "en" | "bn";
  /** Open directly in the settings view without firing a Gemini API call */
  initialSettingsOpen?: boolean;
  onClose: () => void;
  onSaveNote?: (
    explanation: string,
    color: HighlightColor,
    secondary?: { lang: "en" | "bn"; note: string }
  ) => Promise<boolean>;
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function ExplainPopup({
  text,
  context,
  lang,
  initialSettingsOpen = false,
  onClose,
  onSaveNote,
}: ExplainPopupProps) {
  const [mounted, setMounted] = useState(false);
  const [prefs, setPrefs] = useState<ExplainPrefs>(DEFAULT_EXPLAIN_PREFS);
  const [prefsLoaded, setPrefsLoaded] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(initialSettingsOpen);
  const [draftPrefs, setDraftPrefs] = useState<ExplainPrefs>(
    DEFAULT_EXPLAIN_PREFS
  );

  const [activeLang, setActiveLang] = useState<"en" | "bn">("en");
  const [mode, setMode] = useState<ExplainMode>("summary");
  const [loading, setLoading] = useState(!initialSettingsOpen);
  const [bundlesByLang, setBundlesByLang] = useState<
    Partial<Record<"en" | "bn", ExplainBundle>>
  >({});
  const bundlesRef = useRef<Partial<Record<"en" | "bn", ExplainBundle>>>({});
  bundlesRef.current = bundlesByLang;
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [saveColor, setSaveColor] = useState<HighlightColor>("blue");
  const [savingNote, setSavingNote] = useState(false);
  const [savedBoth, setSavedBoth] = useState(false);
  const [savedNote, setSavedNote] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const loaded = loadExplainPrefs();
    setPrefs(loaded);
    setDraftPrefs(loaded);
    setMode(loaded.defaultTab);
    setSaveColor(loaded.defaultColor);
    setActiveLang(loaded.langMode === "en-only" ? "en" : lang);
    setPrefsLoaded(true);
    setMounted(true);
  }, [lang]);

  useEffect(() => {
    bundlesRef.current = {};
    setBundlesByLang({});
    setSelectedOpt(null);
    setSavedNote(false);
    setSavedBoth(false);
  }, [text, context, prefs.length, prefs.langMode, prefs.customPrompt]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (settingsOpen) setSettingsOpen(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, settingsOpen]);

  const bundle = bundlesByLang[activeLang] ?? null;

  useEffect(() => {
    if (!prefsLoaded) return;
    // Skip API call when opened solely to edit preferences before generation
    if (settingsOpen && Object.keys(bundlesRef.current).length === 0) {
      setLoading(false);
      return;
    }
    if (bundlesRef.current[activeLang]) {
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setSelectedOpt(null);
    setSavedNote(false);
    setSavedBoth(false);
    setSaveError(null);

    const requestLangMode =
      prefs.langMode === "en-only" && activeLang === "bn"
        ? "single"
        : prefs.langMode;

    fetch("/api/learn/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text.slice(0, 400),
        context: context?.slice(0, 350),
        lang: activeLang,
        length: prefs.length,
        langMode: requestLangMode,
        customPrompt: prefs.customPrompt.trim() || undefined,
      }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          overview?: string;
          mnemonic?: string;
          mcq?: ExplainMcq | null;
          altEn?: ExplainBundle | null;
          altBn?: ExplainBundle | null;
          error?: string;
        };
        if (cancelled) return;
        if (!res.ok) {
          setError(data.error || "Could not explain this text right now.");
          return;
        }
        const primaryBundle: ExplainBundle = {
          overview: data.overview || "",
          mnemonic: data.mnemonic || "",
          mcq: data.mcq ?? null,
        };
        const next: Partial<Record<"en" | "bn", ExplainBundle>> = {
          ...bundlesRef.current,
          [activeLang]: primaryBundle,
          ...(data.altEn?.overview ? { en: data.altEn } : {}),
          ...(data.altBn?.overview ? { bn: data.altBn } : {}),
        };
        bundlesRef.current = next;
        setBundlesByLang(next);
      })
      .catch(() => {
        if (!cancelled) setError("Network error. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [text, context, activeLang, prefsLoaded, settingsOpen, prefs.length, prefs.langMode, prefs.customPrompt]);

  if (!mounted) return null;

  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `${text.slice(0, 140)} indian history exam`
  )}`;

  const activeText =
    mode === "summary"
      ? bundle?.overview ?? ""
      : mode === "mnemonic"
      ? bundle?.mnemonic ?? ""
      : "";

  const mcq = bundle?.mcq ?? null;

  const otherLang: "en" | "bn" = lang === "bn" ? "en" : "bn";
  const hasBothLoaded = Boolean(
    bundlesByLang.en?.overview && bundlesByLang.bn?.overview
  );

  const copyContent =
    mode === "mcq" && mcq
      ? `${mcq.question}\n${mcq.options
          .map((o, i) => `${OPTION_LETTERS[i]}. ${o}`)
          .join("\n")}\nAnswer: ${OPTION_LETTERS[mcq.answerIndex]}. ${
          mcq.options[mcq.answerIndex]
        }\n${mcq.explanation}`
      : activeText.replace(/\*\*/g, "");

  const canSave = Boolean(
    onSaveNote && !settingsOpen && !loading && !error && mode !== "mcq" && activeText
  );

  return createPortal(
    <div
      data-hl-ui
      role="dialog"
      aria-modal="true"
      aria-label="AI Explain"
      onClick={onClose}
      className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0f172a]/30 p-4 backdrop-blur-[4px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] overflow-hidden rounded-[10px] border border-white/75 bg-white/82 shadow-[0_24px_60px_rgba(15,23,42,0.22)] ring-1 ring-[#cbd5e1]/60 backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#cbd5e1]/60 bg-white/55 px-5 py-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                <Sparkles className="h-3.5 w-3.5 text-[#b91c1c]" />
                <span>{settingsOpen ? "AI Explain Settings" : "AI Explain"}</span>
              </span>
              {!settingsOpen && (
                <div className="inline-flex overflow-hidden rounded-[4px] border border-[#cbd5e1]/80 bg-white/80 text-[10.5px] font-bold">
                  <button
                    type="button"
                    onClick={() => setActiveLang("en")}
                    className={cn(
                      "px-2 py-0.5 transition",
                      activeLang === "en"
                        ? "bg-[#1e3a8a] text-white"
                        : "text-[#475569] hover:bg-white"
                    )}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLang("bn")}
                    className={cn(
                      "border-l border-[#cbd5e1]/80 px-2 py-0.5 transition",
                      activeLang === "bn"
                        ? "bg-[#b91c1c] text-white"
                        : "text-[#475569] hover:bg-white"
                    )}
                  >
                    বাংলা
                  </button>
                </div>
              )}
            </div>
            <p className="mt-1 line-clamp-2 text-[14px] font-bold leading-snug text-[#0f172a]">
              {settingsOpen ? "Customize how explanations are generated & styled" : `\u201C${text}\u201D`}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => {
                if (!settingsOpen) setDraftPrefs(prefs);
                setSettingsOpen((v) => !v);
              }}
              aria-label="AI Explain settings"
              title="Preferences (length, prompt, language, highlight)"
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-[4px] transition",
                settingsOpen
                  ? "bg-[#1e3a8a] text-white"
                  : "text-[#475569] hover:bg-white/80 hover:text-[#1e3a8a]"
              )}
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close explanation"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[#64748b] transition hover:bg-white/80 hover:text-[#111827]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {settingsOpen ? (
          <>
            <div className="max-h-[60vh] space-y-4 overflow-y-auto px-5 py-4 text-[12px]">
              {/* Note Length */}
              <div>
                <div className="mb-1.5 font-semibold text-[#334155]">
                  Default Note Length
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "short", label: "Short", sub: "1 screen" },
                      { id: "medium", label: "Medium", sub: "4–5 bullets" },
                      { id: "detailed", label: "Detailed", sub: "5–6 bullets" },
                    ] as Array<{ id: ExplainLength; label: string; sub: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDraftPrefs((p) => ({ ...p, length: opt.id }))
                      }
                      className={cn(
                        "rounded-[5px] border px-2.5 py-2 text-left transition",
                        draftPrefs.length === opt.id
                          ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a]"
                          : "border-[#cbd5e1] bg-white/80 text-[#334155] hover:border-[#1e3a8a]/60"
                      )}
                    >
                      <div className="font-bold">{opt.label}</div>
                      <div className="text-[10.5px] opacity-75">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Fetch Option */}
              <div>
                <div className="mb-1.5 font-semibold text-[#334155]">
                  Language Fetch Mode
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "en-only", label: "English Only", sub: "Default" },
                      { id: "single", label: "Primary Lang", sub: "EN or বাংলা" },
                      { id: "both", label: "Both", sub: "EN + বাংলা" },
                    ] as Array<{
                      id: ExplainLangMode;
                      label: string;
                      sub: string;
                    }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDraftPrefs((p) => ({ ...p, langMode: opt.id }))
                      }
                      className={cn(
                        "rounded-[5px] border px-2.5 py-2 text-left transition",
                        draftPrefs.langMode === opt.id
                          ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a]"
                          : "border-[#cbd5e1] bg-white/80 text-[#334155] hover:border-[#1e3a8a]/60"
                      )}
                    >
                      <div className="font-bold">{opt.label}</div>
                      <div className="text-[10.5px] opacity-75">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Default Tab */}
              <div>
                <div className="mb-1.5 font-semibold text-[#334155]">
                  Preferred Opening Tab
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "summary", label: "Overview" },
                      { id: "mnemonic", label: "Memory Trick" },
                      { id: "mcq", label: "Quick MCQ" },
                    ] as Array<{ id: ExplainDefaultTab; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDraftPrefs((p) => ({ ...p, defaultTab: opt.id }))
                      }
                      className={cn(
                        "rounded-[5px] border px-3 py-1.5 font-semibold transition",
                        draftPrefs.defaultTab === opt.id
                          ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                          : "border-[#cbd5e1] bg-white/80 text-[#334155] hover:border-[#1e3a8a]"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Highlight Style */}
              <div>
                <div className="mb-1.5 font-semibold text-[#334155]">
                  Key Term Highlight Style
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: "navy-underline", label: "Navy Underline" },
                      { id: "soft-marker", label: "Soft Marker" },
                      { id: "bold-navy", label: "Bold Navy" },
                      { id: "plain-bold", label: "Plain Bold" },
                    ] as Array<{
                      id: ExplainHighlightStyle;
                      label: string;
                    }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDraftPrefs((p) => ({ ...p, highlightStyle: opt.id }))
                      }
                      className={cn(
                        "flex items-center justify-between rounded-[5px] border px-3 py-1.5 text-left transition",
                        draftPrefs.highlightStyle === opt.id
                          ? "border-[#1e3a8a] bg-[#eff6ff]"
                          : "border-[#cbd5e1] bg-white/80 hover:border-[#1e3a8a]/60"
                      )}
                    >
                      <span className="font-medium text-[#334155]">
                        {opt.label}
                      </span>
                      <span className={getTermHighlightClass(opt.id)}>
                        Sample
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Default Save Color */}
              <div>
                <div className="mb-1.5 font-semibold text-[#334155]">
                  Default Save Highlight Color
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {SAVE_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() =>
                        setDraftPrefs((p) => ({ ...p, defaultColor: c.id }))
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition",
                        draftPrefs.defaultColor === c.id
                          ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a] ring-1 ring-[#1e3a8a]/30"
                          : "border-[#cbd5e1] bg-white/80 text-[#334155]"
                      )}
                    >
                      <span
                        className="h-3 w-3 rounded-full border"
                        style={{ background: c.swatch, borderColor: c.border }}
                      />
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Prompt */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="ir-explain-custom-prompt"
                    className="font-semibold text-[#334155]"
                  >
                    Custom Prompt Instruction
                  </label>
                  <span className="text-[10.5px] tabular-nums text-[#64748b]">
                    {draftPrefs.customPrompt.length} / 300
                  </span>
                </div>
                <textarea
                  id="ir-explain-custom-prompt"
                  rows={3}
                  maxLength={300}
                  value={draftPrefs.customPrompt}
                  onChange={(e) =>
                    setDraftPrefs((p) => ({
                      ...p,
                      customPrompt: e.target.value,
                    }))
                  }
                  placeholder="Optional: e.g. Focus on WBCS Prelims dates and Bengal connections, or explain very simply for beginners..."
                  className="w-full resize-y rounded-[5px] border border-[#cbd5e1] bg-white/90 px-3 py-2 text-[12.5px] leading-snug text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                />
              </div>
            </div>

            {/* Settings Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#cbd5e1]/60 bg-white/55 px-5 py-2.5 text-[12px]">
              <button
                type="button"
                onClick={() => {
                  const fresh = resetExplainPrefs();
                  setDraftPrefs(fresh);
                  setPrefs(fresh);
                  setMode(fresh.defaultTab);
                  setSaveColor(fresh.defaultColor);
                  setActiveLang("en");
                  if (initialSettingsOpen && Object.keys(bundlesRef.current).length === 0) {
                    onClose();
                  } else {
                    setSettingsOpen(false);
                  }
                }}
                className="inline-flex items-center gap-1 rounded-[5px] px-2 py-1 font-semibold text-[#b91c1c] hover:bg-[#fef2f2]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Defaults</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (initialSettingsOpen && Object.keys(bundlesRef.current).length === 0) {
                      onClose();
                    } else {
                      setSettingsOpen(false);
                    }
                  }}
                  className="rounded-[5px] border border-[#cbd5e1]/80 bg-white/80 px-3 py-1 font-semibold text-[#475569] hover:border-[#1e3a8a]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveExplainPrefs(draftPrefs);
                    const needsRefetch =
                      draftPrefs.length !== prefs.length ||
                      draftPrefs.langMode !== prefs.langMode ||
                      draftPrefs.customPrompt.trim() !==
                        prefs.customPrompt.trim();
                    setPrefs(draftPrefs);
                    setMode(draftPrefs.defaultTab);
                    setSaveColor(draftPrefs.defaultColor);
                    if (draftPrefs.langMode === "en-only") {
                      setActiveLang("en");
                    } else if (prefs.langMode === "en-only") {
                      setActiveLang(lang);
                    }
                    if (initialSettingsOpen && Object.keys(bundlesRef.current).length === 0) {
                      onClose();
                      return;
                    }
                    if (needsRefetch) {
                      bundlesRef.current = {};
                      setBundlesByLang({});
                    }
                    setSettingsOpen(false);
                  }}
                  className="rounded-[5px] bg-[#1e3a8a] px-3.5 py-1 font-semibold text-white hover:bg-[#172e6e]"
                >
                  Save &amp; Apply
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Interactive Mode Tabs */}
            <div className="flex items-center gap-1.5 border-b border-[#cbd5e1]/50 bg-white/40 px-5 py-2">
              {[
                {
                  id: "summary" as const,
                  label: "Overview",
                  icon: Sparkles,
                  active: "border-[#1e3a8a] bg-[#1e3a8a] text-white",
                },
                {
                  id: "mnemonic" as const,
                  label: "Memory Trick",
                  icon: Lightbulb,
                  active: "border-[#b45309] bg-[#b45309] text-white",
                },
                {
                  id: "mcq" as const,
                  label: "Quick MCQ",
                  icon: HelpCircle,
                  active: "border-[#15803d] bg-[#15803d] text-white",
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-[5px] border px-2.5 py-1 text-[11.5px] font-semibold transition",
                      isActive
                        ? tab.active
                        : "border-[#cbd5e1]/80 bg-white/75 text-[#334155] hover:border-[#1e3a8a] hover:bg-white hover:text-[#1e3a8a]"
                    )}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="max-h-[58vh] overflow-y-auto px-5 py-4">
              {loading ? (
                <div className="space-y-2.5">
                  <div className="rounded-[6px] border border-[#bfdbfe] bg-[#eff6ff]/80 p-3 animate-pulse">
                    <div className="h-3 w-1/4 rounded bg-[#bfdbfe]" />
                    <div className="mt-2 h-3 w-full rounded bg-[#dbeafe]" />
                    <div className="mt-1.5 h-3 w-4/5 rounded bg-[#dbeafe]" />
                  </div>
                  <div className="rounded-[6px] border border-[#bbf7d0] bg-[#f0fdf4]/80 p-3 animate-pulse">
                    <div className="h-3 w-1/3 rounded bg-[#bbf7d0]" />
                    <div className="mt-2 h-3 w-11/12 rounded bg-[#dcfce7]" />
                    <div className="mt-1.5 h-3 w-3/4 rounded bg-[#dcfce7]" />
                  </div>
                  <div className="rounded-[6px] border border-[#fecaca] bg-[#fef2f2]/80 p-3 animate-pulse">
                    <div className="h-3 w-1/3 rounded bg-[#fecaca]" />
                    <div className="mt-2 h-3 w-5/6 rounded bg-[#fee2e2]" />
                  </div>
                </div>
              ) : error ? (
                <div className="rounded-[6px] border border-[#fecaca] bg-[#fef2f2]/90 px-3.5 py-2.5 text-[13px] text-[#991b1b]">
                  {error}
                </div>
              ) : mode === "mcq" ? (
                mcq ? (
                  <div className="space-y-3">
                    <div className="rounded-[6px] border border-[#bfdbfe]/90 bg-[#eff6ff]/85 px-3.5 py-2.5">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                        Practice Question
                      </div>
                      <p className="text-[13.5px] font-semibold leading-snug text-[#0f172a]">
                        {renderRichText(mcq.question, prefs.highlightStyle)}
                      </p>
                    </div>
                    <div className="space-y-2">
                      {mcq.options.map((opt, idx) => {
                        const answered = selectedOpt !== null;
                        const isPicked = selectedOpt === idx;
                        const isRight = idx === mcq.answerIndex;
                        const style = !answered
                          ? "border-[#cbd5e1]/80 bg-white/80 text-[#1e293b] hover:border-[#1e3a8a] hover:bg-[#eff6ff]/90"
                          : isRight
                          ? "border-[#15803d] bg-[#f0fdf4]/90 text-[#14532d]"
                          : isPicked
                          ? "border-[#b91c1c] bg-[#fef2f2]/90 text-[#7f1d1d]"
                          : "border-[#e2e8f0]/80 bg-white/50 text-[#64748b]";
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              if (selectedOpt === null) setSelectedOpt(idx);
                            }}
                            className={cn(
                              "flex w-full items-center gap-2.5 rounded-[6px] border px-3 py-2 text-left text-[13px] font-medium transition",
                              style
                            )}
                          >
                            <span
                              className={cn(
                                "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                                !answered
                                  ? "bg-[#e2e8f0] text-[#1e3a8a]"
                                  : isRight
                                  ? "bg-[#15803d] text-white"
                                  : isPicked
                                  ? "bg-[#b91c1c] text-white"
                                  : "bg-[#e2e8f0] text-[#64748b]"
                              )}
                            >
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {answered && isRight && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
                            )}
                            {answered && isPicked && !isRight && (
                              <XCircle className="h-4 w-4 shrink-0 text-[#b91c1c]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {selectedOpt !== null && (
                      <div
                        className={cn(
                          "rounded-[6px] border px-3.5 py-2.5 text-[13px] leading-relaxed",
                          selectedOpt === mcq.answerIndex
                            ? "border-[#bbf7d0] bg-[#f0fdf4]/90 text-[#14532d]"
                            : "border-[#fecaca] bg-[#fef2f2]/90 text-[#7f1d1d]"
                        )}
                      >
                        <span className="font-bold">
                          {selectedOpt === mcq.answerIndex
                            ? "Correct! "
                            : "Not quite. "}
                        </span>
                        {renderRichText(mcq.explanation, prefs.highlightStyle)}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-[6px] border border-[#cbd5e1] bg-white/75 px-3.5 py-3 text-[13px] text-[#475569]">
                    No practice question returned for this phrase.
                  </div>
                )
              ) : (
                <FormattedStudyNote
                  text={activeText}
                  highlightStyle={prefs.highlightStyle}
                />
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#cbd5e1]/60 bg-white/55 px-5 py-2.5 text-[12px]">
              <div className="flex items-center gap-3">
                <a
                  href={googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1e3a8a] hover:underline"
                >
                  <span>Search Google</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                {!loading && !error && copyContent && (
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText(copyContent);
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1500);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#475569] hover:text-[#1e3a8a]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#166534]" />
                        <span className="text-[#166534]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {saveError && (
                  <span className="text-[11px] font-medium text-[#b91c1c]">
                    {saveError}
                  </span>
                )}
                {canSave && (
                  <div className="flex items-center gap-1.5">
                    {!savedNote && (
                      <div
                        className="flex items-center gap-1"
                        title="Pick highlight color"
                      >
                        {SAVE_COLORS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setSaveColor(c.id)}
                            title={c.label}
                            aria-label={`Color ${c.label}`}
                            className={cn(
                              "h-4 w-4 rounded-full border transition",
                              saveColor === c.id
                                ? "scale-110 ring-2 ring-[#1e3a8a]/40"
                                : "opacity-75 hover:opacity-100"
                            )}
                            style={{
                              background: c.swatch,
                              borderColor: c.border,
                            }}
                          />
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      disabled={savingNote || savedNote}
                      onClick={async () => {
                        if (!onSaveNote) return;
                        setSavingNote(true);
                        setSaveError(null);
                        try {
                          const primaryBundle = bundlesByLang[lang];
                          const otherBundle = bundlesByLang[otherLang];
                          const primaryNote =
                            (mode === "mnemonic"
                              ? primaryBundle?.mnemonic
                              : primaryBundle?.overview) || activeText;
                          const otherNote =
                            mode === "mnemonic"
                              ? otherBundle?.mnemonic
                              : otherBundle?.overview;
                          const secondary =
                            otherNote && hasBothLoaded
                              ? { lang: otherLang, note: otherNote }
                              : undefined;
                          const ok = await onSaveNote(
                            primaryNote,
                            saveColor,
                            secondary
                          );
                          if (ok) {
                            setSavedNote(true);
                            setSavedBoth(Boolean(secondary));
                          } else {
                            setSaveError("Could not save note.");
                          }
                        } catch {
                          setSaveError("Could not save note.");
                        } finally {
                          setSavingNote(false);
                        }
                      }}
                      className={
                        savedNote
                          ? "inline-flex items-center gap-1 rounded-[5px] border border-[#bbf7d0] bg-[#f0fdf4]/90 px-3 py-1 font-semibold text-[#166534]"
                          : "inline-flex items-center gap-1 rounded-[5px] border border-[#1e3a8a] bg-white/85 px-3 py-1 font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white disabled:opacity-60"
                      }
                    >
                      {savingNote ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : savedNote ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <StickyNote className="h-3 w-3" />
                      )}
                      <span>
                        {savedNote
                          ? savedBoth
                            ? "Saved (BN + EN)"
                            : "Saved to Note"
                          : hasBothLoaded
                          ? "Save Both (BN + EN)"
                          : "Save as Note"}
                      </span>
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[5px] border border-[#cbd5e1]/80 bg-white/80 px-3 py-1 font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:bg-white hover:text-[#1e3a8a]"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
