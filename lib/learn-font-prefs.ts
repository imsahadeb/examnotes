"use client";

import { useCallback, useEffect, useState } from "react";

export type EnFontKey =
  | "kalam"
  | "patrick"
  | "caveat"
  | "handlee"
  | "inter"
  | "serif";
export type BnFontKey = "hind" | "noto-sans" | "noto-serif";

export const EN_FONT_STORAGE_KEY = "ir_learn_font_en_v1";
export const BN_FONT_STORAGE_KEY = "ir_learn_font_bn_v1";
const FONT_EVENT = "ir-learn-font-change";

export interface FontOption<T extends string> {
  id: T;
  label: string;
  shortLabel: string;
  group?: "handwritten" | "standard";
  preview: string;
  cssFamily: string;
}

export const EN_FONT_OPTIONS: FontOption<EnFontKey>[] = [
  {
    id: "kalam",
    label: "Kalam",
    shortLabel: "Kalam",
    group: "handwritten",
    preview: "Classic notebook pen ink",
    cssFamily: 'var(--font-kalam), "Segoe Print", cursive',
  },
  {
    id: "patrick",
    label: "Patrick Hand",
    shortLabel: "Patrick",
    group: "handwritten",
    preview: "Neat student print notes",
    cssFamily: 'var(--font-patrick-hand), "Segoe Print", cursive',
  },
  {
    id: "caveat",
    label: "Caveat",
    shortLabel: "Caveat",
    group: "handwritten",
    preview: "Natural flowing cursive",
    cssFamily: 'var(--font-caveat), "Segoe Print", cursive',
  },
  {
    id: "handlee",
    label: "Handlee",
    shortLabel: "Handlee",
    group: "handwritten",
    preview: "Soft rounded handwriting",
    cssFamily: 'var(--font-handlee), "Segoe Print", cursive',
  },
  {
    id: "inter",
    label: "Clean Sans",
    shortLabel: "Sans",
    group: "standard",
    preview: "Inter — crisp digital reading",
    cssFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  },
  {
    id: "serif",
    label: "Book Serif",
    shortLabel: "Serif",
    group: "standard",
    preview: "Source Serif — printed textbook",
    cssFamily: "var(--font-source-serif), Georgia, serif",
  },
];

export const BN_FONT_OPTIONS: FontOption<BnFontKey>[] = [
  {
    id: "hind",
    label: "Hind Siliguri",
    shortLabel: "Hind",
    preview: "সহজ ও স্পষ্ট পাঠ",
    cssFamily: "var(--font-bengali), sans-serif",
  },
  {
    id: "noto-sans",
    label: "Noto Sans",
    shortLabel: "Noto Sans",
    preview: "আধুনিক ও পরিচ্ছন্ন",
    cssFamily: "var(--font-bn-sans), var(--font-bengali), sans-serif",
  },
  {
    id: "noto-serif",
    label: "Noto Serif",
    shortLabel: "Noto Serif",
    preview: "বইয়ের মতো ছাপা",
    cssFamily: "var(--font-bn-serif), var(--font-bengali), serif",
  },
];

function isEnFont(v: string | null): v is EnFontKey {
  return (
    v === "kalam" ||
    v === "patrick" ||
    v === "caveat" ||
    v === "handlee" ||
    v === "inter" ||
    v === "serif"
  );
}

function isBnFont(v: string | null): v is BnFontKey {
  return v === "hind" || v === "noto-sans" || v === "noto-serif";
}

export function readEnFont(): EnFontKey {
  if (typeof window === "undefined") return "kalam";
  try {
    const v = window.localStorage.getItem(EN_FONT_STORAGE_KEY);
    return isEnFont(v) ? v : "kalam";
  } catch {
    return "kalam";
  }
}

export function readBnFont(): BnFontKey {
  if (typeof window === "undefined") return "hind";
  try {
    const v = window.localStorage.getItem(BN_FONT_STORAGE_KEY);
    return isBnFont(v) ? v : "hind";
  } catch {
    return "hind";
  }
}

export function applyFontPrefsToDocument(en?: EnFontKey, bn?: BnFontKey) {
  if (typeof document === "undefined") return;
  const resolvedEn = en ?? readEnFont();
  const resolvedBn = bn ?? readBnFont();
  document.documentElement.dataset.fontEn = resolvedEn;
  document.documentElement.dataset.fontBn = resolvedBn;
}

export function setEnFont(next: EnFontKey) {
  try {
    window.localStorage.setItem(EN_FONT_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  applyFontPrefsToDocument(next, undefined);
  window.dispatchEvent(new Event(FONT_EVENT));
}

export function setBnFont(next: BnFontKey) {
  try {
    window.localStorage.setItem(BN_FONT_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  applyFontPrefsToDocument(undefined, next);
  window.dispatchEvent(new Event(FONT_EVENT));
}

export function useLearnFontPrefs() {
  const [en, setEnState] = useState<EnFontKey>("kalam");
  const [bn, setBnState] = useState<BnFontKey>("hind");

  useEffect(() => {
    const sync = () => {
      const nextEn = readEnFont();
      const nextBn = readBnFont();
      setEnState(nextEn);
      setBnState(nextBn);
      applyFontPrefsToDocument(nextEn, nextBn);
    };
    sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === EN_FONT_STORAGE_KEY || e.key === BN_FONT_STORAGE_KEY) {
        sync();
      }
    };
    window.addEventListener(FONT_EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(FONT_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setEn = useCallback((next: EnFontKey) => {
    setEnState(next);
    setEnFont(next);
  }, []);

  const setBn = useCallback((next: BnFontKey) => {
    setBnState(next);
    setBnFont(next);
  }, []);

  return { en, bn, setEn, setBn };
}
