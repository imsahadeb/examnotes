export type ExplainLength = "short" | "medium" | "detailed";
export type ExplainLangMode = "en-only" | "single" | "both" | "auto";
export type ExplainDefaultTab = "summary" | "mnemonic" | "mcq";
export type ExplainHighlightStyle =
  | "navy-underline"
  | "soft-marker"
  | "bold-navy"
  | "plain-bold";
export type ExplainSaveColor = "yellow" | "pink" | "blue" | "green";

export interface ExplainPrefs {
  length: ExplainLength;
  langMode: ExplainLangMode;
  defaultTab: ExplainDefaultTab;
  highlightStyle: ExplainHighlightStyle;
  defaultColor: ExplainSaveColor;
  customPrompt: string;
}

export const EXPLAIN_PREFS_KEY = "ir_explain_prefs_v1";

export const DEFAULT_EXPLAIN_PREFS: ExplainPrefs = {
  length: "short",
  langMode: "en-only",
  defaultTab: "summary",
  highlightStyle: "navy-underline",
  defaultColor: "blue",
  customPrompt: "",
};

const VALID_LENGTHS: ExplainLength[] = ["short", "medium", "detailed"];
const VALID_LANG_MODES: ExplainLangMode[] = ["en-only", "single", "both", "auto"];
const VALID_TABS: ExplainDefaultTab[] = ["summary", "mnemonic", "mcq"];
const VALID_STYLES: ExplainHighlightStyle[] = [
  "navy-underline",
  "soft-marker",
  "bold-navy",
  "plain-bold",
];
const VALID_COLORS: ExplainSaveColor[] = ["yellow", "pink", "blue", "green"];

export function loadExplainPrefs(): ExplainPrefs {
  if (typeof window === "undefined") return DEFAULT_EXPLAIN_PREFS;
  try {
    const raw = window.localStorage.getItem(EXPLAIN_PREFS_KEY);
    if (!raw) return DEFAULT_EXPLAIN_PREFS;
    const p = JSON.parse(raw) as Partial<ExplainPrefs>;
    return {
      length: VALID_LENGTHS.includes(p.length as ExplainLength)
        ? (p.length as ExplainLength)
        : DEFAULT_EXPLAIN_PREFS.length,
      langMode: VALID_LANG_MODES.includes(p.langMode as ExplainLangMode)
        ? (p.langMode as ExplainLangMode)
        : DEFAULT_EXPLAIN_PREFS.langMode,
      defaultTab: VALID_TABS.includes(p.defaultTab as ExplainDefaultTab)
        ? (p.defaultTab as ExplainDefaultTab)
        : DEFAULT_EXPLAIN_PREFS.defaultTab,
      highlightStyle: VALID_STYLES.includes(
        p.highlightStyle as ExplainHighlightStyle
      )
        ? (p.highlightStyle as ExplainHighlightStyle)
        : DEFAULT_EXPLAIN_PREFS.highlightStyle,
      defaultColor: VALID_COLORS.includes(p.defaultColor as ExplainSaveColor)
        ? (p.defaultColor as ExplainSaveColor)
        : DEFAULT_EXPLAIN_PREFS.defaultColor,
      customPrompt:
        typeof p.customPrompt === "string"
          ? p.customPrompt.slice(0, 300)
          : "",
    };
  } catch {
    return DEFAULT_EXPLAIN_PREFS;
  }
}

export function saveExplainPrefs(prefs: ExplainPrefs): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      EXPLAIN_PREFS_KEY,
      JSON.stringify({
        ...prefs,
        customPrompt: prefs.customPrompt.slice(0, 300),
      })
    );
    window.dispatchEvent(new Event("ir-explain-prefs-updated"));
  } catch {
    // ignore quota errors
  }
}

export function resetExplainPrefs(): ExplainPrefs {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(EXPLAIN_PREFS_KEY);
      window.dispatchEvent(new Event("ir-explain-prefs-updated"));
    } catch {
      // ignore
    }
  }
  return DEFAULT_EXPLAIN_PREFS;
}

export function getTermHighlightClass(style: ExplainHighlightStyle): string {
  switch (style) {
    case "soft-marker":
      return "rounded-[2px] bg-[#fef9c3] px-1 py-px font-semibold text-[#1e293b]";
    case "bold-navy":
      return "font-bold text-[#1e3a8a]";
    case "plain-bold":
      return "font-bold text-[#0f172a]";
    case "navy-underline":
    default:
      return "font-semibold text-[#1e3a8a] underline decoration-[#f59e0b]/60 decoration-2 underline-offset-2";
  }
}
