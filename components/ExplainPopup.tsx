"use client";

import { useEffect, useState } from "react";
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
  Sparkles,
  StickyNote,
  X,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

type HighlightColor = "yellow" | "pink" | "blue" | "green";
type ExplainMode = "summary" | "mnemonic" | "mcq";

interface ExplainMcq {
  question: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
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

const YEAR_RE = /(\b(?:1[0-9]{3}|20[0-9]{2})\b|[১][০-৯]{3}|[২][০][০-৯]{2})/g;

function highlightYears(text: string): React.ReactNode {
  const parts = text.split(YEAR_RE);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <span
          key={i}
          className="mx-0.5 inline-block rounded bg-[#fef3c7] px-1 py-px text-[12.5px] font-bold tabular-nums text-[#92400e]"
        >
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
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
  if (/^(key exam facts|মূল তথ্য|quick cue|দ্রুত সূত্র)$/.test(lower)) return "facts";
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
    const match = line.match(
      /^(Meaning|Key Exam Facts|Exam Tip \/ Trap|Exam Tip|Memory Trick|Quick Cue|Avoid Confusion|অর্থ|মূল তথ্য|পরীক্ষার টিপস|পরীক্ষার টিপ|মনে রাখার কৌশল|দ্রুত সূত্র|সতর্কতা):\s*(.*)$/i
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

export function FormattedStudyNote({ text }: { text: string }) {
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
                <span>{highlightYears(line.replace(/^[•\-]\s*/, ""))}</span>
              </div>
            ) : (
              <p key={i}>{highlightYears(line)}</p>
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
              className="rounded-[3px] border border-[#bfdbfe] border-l-[3px] border-l-[#1e3a8a] bg-[#eff6ff] px-3.5 py-2.5"
            >
              <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="text-[#0f172a]">
                  {highlightYears(b)}
                </p>
              ))}
            </div>
          );
        }

        if (sec.tone === "mnemonic") {
          return (
            <div
              key={idx}
              className="rounded-[3px] border border-[#fde68a] border-l-[3px] border-l-[#d97706] bg-[#fffbeb] px-3.5 py-2.5"
            >
              <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#b45309]">
                <Lightbulb className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="font-medium text-[#78350f]">
                  {highlightYears(b)}
                </p>
              ))}
              {sec.bullets.length > 0 && (
                <ul className="mt-1.5 space-y-1">
                  {sec.bullets.map((bl, bi) => (
                    <li key={bi} className="flex items-start gap-2 text-[#78350f]">
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#fde68a] text-[10px] font-bold text-[#92400e]">
                        {bi + 1}
                      </span>
                      <span>{highlightYears(bl)}</span>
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
              className="rounded-[3px] border border-[#bbf7d0] border-l-[3px] border-l-[#15803d] bg-[#f0fdf4]/75 px-3.5 py-2.5"
            >
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#166534]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="mb-1 text-[#14532d]">
                  {highlightYears(b)}
                </p>
              ))}
              {sec.bullets.length > 0 && (
                <ul className="space-y-1.5">
                  {sec.bullets.map((bl, bi) => (
                    <li key={bi} className="flex items-start gap-2 text-[#1e293b]">
                      <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#15803d] text-[10px] font-bold text-white">
                        {bi + 1}
                      </span>
                      <span>{highlightYears(bl)}</span>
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
              className="rounded-[3px] border border-[#fecaca] border-l-[3px] border-l-[#b91c1c] bg-[#fef2f2] px-3.5 py-2.5"
            >
              <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#b91c1c]">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{sec.heading}</span>
              </div>
              {sec.body.map((b, i) => (
                <p key={i} className="font-medium text-[#7f1d1d]">
                  {highlightYears(b)}
                </p>
              ))}
              {sec.bullets.map((bl, bi) => (
                <div key={bi} className="flex gap-2 text-[#7f1d1d]">
                  <span className="font-bold text-[#b91c1c]">&bull;</span>
                  <span>{highlightYears(bl)}</span>
                </div>
              ))}
            </div>
          );
        }

        return (
          <div key={idx} className="space-y-1">
            {sec.body.map((b, i) => (
              <p key={i}>{highlightYears(b)}</p>
            ))}
            {sec.bullets.map((bl, bi) => (
              <div key={bi} className="flex gap-2 pl-1">
                <span className="font-bold text-[#b91c1c]">&bull;</span>
                <span>{highlightYears(bl)}</span>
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
  onClose: () => void;
  onSaveNote?: (explanation: string, color: HighlightColor) => Promise<boolean>;
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function ExplainPopup({
  text,
  context,
  lang,
  onClose,
  onSaveNote,
}: ExplainPopupProps) {
  const [mounted, setMounted] = useState(false);
  const [activeLang, setActiveLang] = useState<"en" | "bn">(lang);
  const [mode, setMode] = useState<ExplainMode>("summary");
  const [loading, setLoading] = useState(true);
  const [explanation, setExplanation] = useState("");
  const [mcq, setMcq] = useState<ExplainMcq | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [saveColor, setSaveColor] = useState<HighlightColor>("blue");
  const [savingNote, setSavingNote] = useState(false);
  const [savedNote, setSavedNote] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveLang(lang);
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setExplanation("");
    setMcq(null);
    setSelectedOpt(null);
    setSavedNote(false);
    setSaveError(null);

    fetch("/api/learn/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text.slice(0, 400),
        context: context?.slice(0, 350),
        lang: activeLang,
        mode,
      }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          mode?: ExplainMode;
          explanation?: string;
          mcq?: ExplainMcq;
          error?: string;
        };
        if (cancelled) return;
        if (!res.ok) {
          setError(data.error || "Could not explain this text right now.");
          return;
        }
        if (data.mode === "mcq" && data.mcq) {
          setMcq(data.mcq);
        } else {
          setExplanation(data.explanation || "");
        }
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
  }, [text, context, activeLang, mode]);

  if (!mounted) return null;

  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `${text.slice(0, 140)} indian history exam`
  )}`;

  const copyContent =
    mode === "mcq" && mcq
      ? `${mcq.question}\n${mcq.options
          .map((o, i) => `${OPTION_LETTERS[i]}. ${o}`)
          .join("\n")}\nAnswer: ${OPTION_LETTERS[mcq.answerIndex]}. ${
          mcq.options[mcq.answerIndex]
        }\n${mcq.explanation}`
      : explanation;

  const canSave = Boolean(onSaveNote && !loading && !error && mode !== "mcq" && explanation);

  return createPortal(
    <div
      data-hl-ui
      role="dialog"
      aria-modal="true"
      aria-label="Quick topic explanation"
      onClick={onClose}
      className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0f172a]/45 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] border border-[#cbd5e1] border-t-[3px] border-t-[#1e3a8a] bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#e2e8f0] px-5 py-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                <BookOpen className="h-3.5 w-3.5 text-[#b91c1c]" />
                <span>Quick Explain</span>
              </span>
              {/* Live EN | বাংলা Switcher */}
              <div className="inline-flex overflow-hidden rounded-[3px] border border-[#cbd5e1] text-[10.5px] font-bold">
                <button
                  type="button"
                  onClick={() => setActiveLang("en")}
                  className={cn(
                    "px-2 py-0.5 transition",
                    activeLang === "en"
                      ? "bg-[#1e3a8a] text-white"
                      : "bg-white text-[#475569] hover:bg-[#f1f5f9]"
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLang("bn")}
                  className={cn(
                    "border-l border-[#cbd5e1] px-2 py-0.5 transition",
                    activeLang === "bn"
                      ? "bg-[#b91c1c] text-white"
                      : "bg-white text-[#475569] hover:bg-[#f1f5f9]"
                  )}
                >
                  বাংলা
                </button>
              </div>
            </div>
            <p className="mt-1 line-clamp-2 text-[14px] font-bold leading-snug text-[#111827]">
              &ldquo;{text}&rdquo;
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close explanation"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] text-[#64748b] transition hover:bg-[#f1f5f9] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Mode Tabs */}
        <div className="flex items-center gap-1 border-b border-[#e2e8f0] bg-[#f8fafc] px-5 py-2">
          {[
            { id: "summary" as const, label: "Overview", icon: Sparkles, active: "border-[#1e3a8a] bg-[#1e3a8a] text-white" },
            { id: "mnemonic" as const, label: "Memory Trick", icon: Lightbulb, active: "border-[#b45309] bg-[#b45309] text-white" },
            { id: "mcq" as const, label: "Quick MCQ", icon: HelpCircle, active: "border-[#15803d] bg-[#15803d] text-white" },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-[11.5px] font-semibold transition",
                  isActive
                    ? tab.active
                    : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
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
              <div className="rounded-[3px] border border-[#bfdbfe] bg-[#eff6ff] p-3 animate-pulse">
                <div className="h-3 w-1/4 rounded bg-[#bfdbfe]" />
                <div className="mt-2 h-3 w-full rounded bg-[#dbeafe]" />
                <div className="mt-1.5 h-3 w-4/5 rounded bg-[#dbeafe]" />
              </div>
              <div className="rounded-[3px] border border-[#bbf7d0] bg-[#f0fdf4] p-3 animate-pulse">
                <div className="h-3 w-1/3 rounded bg-[#bbf7d0]" />
                <div className="mt-2 h-3 w-11/12 rounded bg-[#dcfce7]" />
                <div className="mt-1.5 h-3 w-3/4 rounded bg-[#dcfce7]" />
              </div>
              <div className="rounded-[3px] border border-[#fecaca] bg-[#fef2f2] p-3 animate-pulse">
                <div className="h-3 w-1/3 rounded bg-[#fecaca]" />
                <div className="mt-2 h-3 w-5/6 rounded bg-[#fee2e2]" />
              </div>
            </div>
          ) : error ? (
            <div className="rounded-[3px] border border-[#fecaca] border-l-[3px] border-l-[#b91c1c] bg-[#fef2f2] px-3.5 py-2.5 text-[13px] text-[#991b1b]">
              {error}
            </div>
          ) : mode === "mcq" && mcq ? (
            <div className="space-y-3">
              <div className="rounded-[3px] border border-[#bfdbfe] border-l-[3px] border-l-[#1e3a8a] bg-[#eff6ff] px-3.5 py-2.5">
                <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1e3a8a]">
                  Practice Question
                </div>
                <p className="text-[13.5px] font-semibold leading-snug text-[#0f172a]">
                  {mcq.question}
                </p>
              </div>
              <div className="space-y-2">
                {mcq.options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isPicked = selectedOpt === idx;
                  const isRight = idx === mcq.answerIndex;
                  const style = !answered
                    ? "border-[#cbd5e1] bg-white text-[#1e293b] hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
                    : isRight
                    ? "border-[#15803d] bg-[#f0fdf4] text-[#14532d]"
                    : isPicked
                    ? "border-[#b91c1c] bg-[#fef2f2] text-[#7f1d1d]"
                    : "border-[#e2e8f0] bg-[#f8fafc] text-[#64748b]";
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (selectedOpt === null) setSelectedOpt(idx);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-[3px] border px-3 py-2 text-left text-[13px] font-medium transition",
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
                    "rounded-[3px] border px-3.5 py-2.5 text-[13px] leading-relaxed",
                    selectedOpt === mcq.answerIndex
                      ? "border-[#bbf7d0] border-l-[3px] border-l-[#15803d] bg-[#f0fdf4] text-[#14532d]"
                      : "border-[#fecaca] border-l-[3px] border-l-[#b91c1c] bg-[#fef2f2] text-[#7f1d1d]"
                  )}
                >
                  <span className="font-bold">
                    {selectedOpt === mcq.answerIndex ? "Correct! " : "Not quite. "}
                  </span>
                  {mcq.explanation}
                </div>
              )}
            </div>
          ) : (
            <FormattedStudyNote text={explanation} />
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-2.5 text-[12px]">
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
                  <div className="flex items-center gap-1" title="Pick highlight color">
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
                        style={{ background: c.swatch, borderColor: c.border }}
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
                      const ok = await onSaveNote(explanation, saveColor);
                      if (ok) setSavedNote(true);
                      else setSaveError("Could not save note.");
                    } catch {
                      setSaveError("Could not save note.");
                    } finally {
                      setSavingNote(false);
                    }
                  }}
                  className={
                    savedNote
                      ? "inline-flex items-center gap-1 rounded-[3px] border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-1 font-semibold text-[#166534]"
                      : "inline-flex items-center gap-1 rounded-[3px] border border-[#1e3a8a] bg-white px-3 py-1 font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white disabled:opacity-60"
                  }
                >
                  {savingNote ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : savedNote ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <StickyNote className="h-3 w-3" />
                  )}
                  <span>{savedNote ? "Saved to Note" : "Save as Note"}</span>
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-[3px] border border-[#cbd5e1] bg-white px-3 py-1 font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
