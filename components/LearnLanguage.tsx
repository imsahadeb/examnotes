"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export type NotesLang = "en" | "bn";

const LANG_KEY = "en_notes_lang_v1";

interface LearnLanguageContextValue {
  lang: NotesLang;
  setLang: (next: NotesLang) => void;
}

const LearnLanguageContext = createContext<LearnLanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LearnLanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<NotesLang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "bn" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = useCallback((next: NotesLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LearnLanguageContext.Provider value={value}>
      <div data-lang={lang} className="contents">
        {children}
      </div>
    </LearnLanguageContext.Provider>
  );
}

export function useLearnLanguage() {
  return useContext(LearnLanguageContext);
}

export function LearnLangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLearnLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex shrink-0 items-center overflow-hidden rounded-[3px] border border-[#cbd5e1] bg-white"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={cn(
          "font-semibold transition",
          compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-[12px]",
          lang === "en"
            ? "bg-[#1e3a8a] text-white"
            : "text-[#334155] hover:bg-[#f8fafc] hover:text-[#1e3a8a]"
        )}
      >
        EN
      </button>
      <span className="h-4 w-px bg-[#cbd5e1]" />
      <button
        type="button"
        onClick={() => setLang("bn")}
        className={cn(
          "font-semibold transition",
          compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-[12px]",
          lang === "bn"
            ? "bg-[#b91c1c] text-white"
            : "text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
        )}
      >
        বাংলা
      </button>
    </div>
  );
}
