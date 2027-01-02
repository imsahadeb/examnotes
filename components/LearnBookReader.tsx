"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { PageFlip } from "page-flip";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Highlighter,
  List,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { BookHighlightsOverlay } from "@/components/BookHighlightsOverlay";
import { LearnChapterBody } from "@/components/LearnChapterBody";
import { useLearnCompleted } from "@/components/LearnHubClient";
import { LearnLangToggle, useLearnLanguage } from "@/components/LearnLanguage";
import { LearnQuiz, clearChapterSessionAnswers } from "@/components/LearnQuiz";
import { LearnChapterCoverGraphic } from "@/components/LearnVisuals";
import {
  compileBlocksToPageHtml,
  estimateTokenHeight,
  splitChapterHtmlIntoBookSections,
  splitHtmlIntoFlowBlocks,
  type BookFlowBlock,
} from "@/lib/learn-book-pages";
import { getBengaliChapter, hasBengaliSupport } from "@/lib/learn-bn";
import {
  BN_FONT_OPTIONS,
  EN_FONT_OPTIONS,
  useLearnFontPrefs,
} from "@/lib/learn-font-prefs";
import { markLearnChapterComplete, useLearnQuizStats } from "@/lib/learn-tracking";
import type {
  LearnQuizItem,
  LearningChapterBnContent,
  LearningVisual,
} from "@/lib/types";
import { cn, formatShortDate } from "@/lib/utils";

type ReaderTheme = "paper" | "white" | "sepia";

const PREFS_KEY = "ir_book_reader_prefs_v2";
const REOPEN_KEY = "ir_book_reopen_v1";
const TOC_KEY = "ir_book_toc_open_v1";
const START_FIRST_KEY = "ir_book_start_first_v1";

interface BookNavRef {
  slug: string;
  chapterNumber: number;
  title: string;
}

export interface BookCatalogModule {
  id: string;
  moduleNumber: number;
  slug: string;
  title: string;
}

export interface BookCatalogChapter {
  id: string;
  moduleId: string;
  chapterNumber: number;
  slug: string;
  title: string;
  bnTitle?: string;
}

export interface LearnBookReaderProps {
  moduleId?: string;
  moduleSlug: string;
  moduleNumber: number;
  moduleTitle: string;
  moduleLevel: string;
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  summary: string;
  readTimeMinutes: number;
  updatedLabel: string;
  contentHtml: string;
  customCoverPath?: string;
  keyTakeaways: string[];
  quiz: LearnQuizItem[];
  bnContent?: LearningChapterBnContent | null;
  visuals?: Record<string, LearningVisual>;
  prevChapter: BookNavRef | null;
  nextChapter: BookNavRef | null;
  allModules?: BookCatalogModule[];
  allChapters?: BookCatalogChapter[];
}

interface LoadedBookChapter {
  slug: string;
  chapterNumber: number;
  title: string;
  summary: string;
  readTimeMinutes: number;
  updatedLabel: string;
  contentHtml: string;
  keyTakeaways: string[];
  quiz: LearnQuizItem[];
  bnContent?: LearningChapterBnContent | null;
}

interface BookPageModel {
  headLeft: string;
  headRight: string;
  folio: number | null;
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  chapterSummary: string;
  chapterReadTime: number;
  chapterUpdatedLabel: string;
  chapterTakeaways: string[];
  chapterQuiz: LearnQuizItem[];
  quizSlice?: LearnQuizItem[];
  quizStart?: number;
  kind:
    | "front-cover"
    | "title"
    | "section"
    | "takeaways"
    | "quiz"
    | "end"
    | "endleaf"
    | "back-cover";
  sectionHtml?: string;
}

function playPaperFlipSound(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  enabled: boolean
) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtor();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const duration = 0.28;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      const t = i / length;
      const env =
        Math.pow(Math.sin(t * Math.PI), 1.4) *
        (0.45 + 0.55 * Math.sin(t * Math.PI * 0.8));
      data[i] = (b0 + b1 + b2 + white * 0.14) * env * 0.55;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    const baseFreq = 1350 + Math.random() * 320;
    filter.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      baseFreq * 1.8,
      ctx.currentTime + duration * 0.45
    );
    filter.frequency.exponentialRampToValueAtTime(860, ctx.currentTime + duration);
    filter.Q.value = 0.85;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.42, ctx.currentTime);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  } catch {
    // Ignore restricted autoplay contexts
  }
}

function savePrefs(theme: ReaderTheme, soundOn: boolean, fontSize: number) {
  try {
    window.localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({ theme, soundOn, fontSize })
    );
  } catch {
    // Ignore storage errors
  }
}

function calcDynamicBookBox(
  containerW: number,
  containerH: number,
  isPhone: boolean
): { w: number; h: number } {
  const horizMargin = isPhone ? 8 : 48;
  const vertMargin = isPhone ? 10 : 64;
  const availW = Math.max(260, Math.floor(containerW - horizMargin));
  const availH = Math.max(300, Math.floor(containerH - vertMargin));
  const portrait = availW < 780;

  if (portrait) {
    return { w: availW, h: availH };
  }

  const pageW = Math.min(Math.floor(availW / 2), 920);
  const pageH = Math.min(availH, 1020);
  return { w: pageW * 2, h: pageH };
}

function calcInitialBookBox(dockedSidebar: boolean): { w: number; h: number } {
  if (typeof window === "undefined") return { w: 960, h: 600 };
  const isPhone = window.innerWidth < 640;
  const sidebarW = dockedSidebar ? 288 : 0;
  const headerH = isPhone ? 46 : 50;
  const mobileFooterH = isPhone ? 46 : 0;
  return calcDynamicBookBox(
    window.innerWidth - sidebarW,
    window.innerHeight - headerH - mobileFooterH,
    isPhone
  );
}

function stopForInteractive(e: React.SyntheticEvent) {
  const target = e.target as HTMLElement | null;
  if (
    target?.closest(
      "button, a, input, label, select, textarea, table, #quick-quiz, [data-quiz-interactive], mark.ir-user-hl, [data-hl-ui]"
    )
  ) {
    e.stopPropagation();
    return;
  }

  // Always-on highlighting: never flip when clicking or selecting text in the content area.
  // Outer 12% left/right edge zones on desktop mouse still pass through to page-flip corner/edge drag.
  const pageEl = target?.closest(".ir-stf-page") as HTMLElement | null;
  if (pageEl && target?.closest(".ir-book-page-scroll")) {
    const clientX =
      "clientX" in e.nativeEvent
        ? (e.nativeEvent as MouseEvent | PointerEvent).clientX
        : "touches" in e.nativeEvent && (e.nativeEvent as TouchEvent).touches[0]
          ? (e.nativeEvent as TouchEvent).touches[0].clientX
          : null;
    if (clientX !== null && e.type !== "touchstart" && e.type !== "touchend") {
      const rect = pageEl.getBoundingClientRect();
      const rel = (clientX - rect.left) / Math.max(1, rect.width);
      // Let outer 12% left/right edges drag-flip with mouse!
      if (rel <= 0.12 || rel >= 0.88) {
        return;
      }
    }
    e.stopPropagation();
  }
}

function BookReaderOverlay({
  props,
  onClose,
}: {
  props: LearnBookReaderProps;
  onClose: () => void;
}) {
  const { lang } = useLearnLanguage();
  const hasCodeBn = hasBengaliSupport(props.moduleSlug);
  const prevLangRef = useRef(lang);
  const bookQuizStats = useLearnQuizStats();
  const completedArr = useLearnCompleted();
  const [hlListOpen, setHlListOpen] = useState(false);
  const [hlCount, setHlCount] = useState(0);
  const completedSet = useMemo(() => new Set(completedArr), [completedArr]);
  const activeBookChapterId = useMemo(() => {
    const found = props.allChapters?.find((c) => c.slug === props.chapterSlug);
    return found?.id;
  }, [props.allChapters, props.chapterSlug]);
  const activeBookAttempt = activeBookChapterId ? bookQuizStats[activeBookChapterId] : undefined;

  // Auto-clear visual quiz selections when switching chapters in Book Mode (keeps saved score intact)
  useEffect(() => {
    if (activeBookChapterId) {
      clearChapterSessionAnswers(activeBookChapterId);
    }
  }, [activeBookChapterId]);

  const [theme, setTheme] = useState<ReaderTheme>(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { theme?: ReaderTheme };
        if (
          parsed.theme === "paper" ||
          parsed.theme === "white" ||
          parsed.theme === "sepia"
        ) {
          return parsed.theme;
        }
      }
    } catch {}
    return "paper";
  });
  const [soundOn, setSoundOn] = useState<boolean>(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { soundOn?: boolean };
        if (typeof parsed.soundOn === "boolean") return parsed.soundOn;
      }
    } catch {}
    return true;
  });
  const [fontSize, setFontSize] = useState<number>(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { fontSize?: number };
        if (
          typeof parsed.fontSize === "number" &&
          parsed.fontSize >= 14 &&
          parsed.fontSize <= 24
        ) {
          return parsed.fontSize;
        }
      }
    } catch {}
    return typeof window !== "undefined" && window.innerWidth < 640 ? 15.5 : 17.5;
  });

  const [currentPage, setCurrentPage] = useState(0);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "landscape"
  );
  const [tocOpen, setTocOpen] = useState<boolean>(() => {
    try {
      const saved = window.sessionStorage.getItem(TOC_KEY);
      if (saved === "1") return true;
      if (saved === "0") return false;
      return Boolean(document.fullscreenElement) && window.innerWidth >= 1024;
    } catch {
      return false;
    }
  });
  const [aaMenuOpen, setAaMenuOpen] = useState(false);
  const { en: fontEn, bn: fontBn, setEn: setFontEn, setBn: setFontBn } = useLearnFontPrefs();
  const [expandedModuleSlug, setExpandedModuleSlug] = useState<string>(
    props.moduleSlug
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== "undefined" ? Boolean(document.fullscreenElement) : false
  );
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [bookBox, setBookBox] = useState<{ w: number; h: number }>(() => {
    const fs =
      typeof document !== "undefined" ? Boolean(document.fullscreenElement) : false;
    const desktop = typeof window !== "undefined" ? window.innerWidth >= 1024 : true;
    let docked = false;
    if (fs && desktop && props.allModules && props.allModules.length > 0) {
      try {
        docked = window.sessionStorage.getItem(TOC_KEY) !== "0";
      } catch {
        docked = true;
      }
    }
    return calcInitialBookBox(docked);
  });
  const initialChapter = useMemo<LoadedBookChapter>(
    () => ({
      slug: props.chapterSlug,
      chapterNumber: props.chapterNumber,
      title: props.chapterTitle,
      summary: props.summary,
      readTimeMinutes: props.readTimeMinutes,
      updatedLabel: props.updatedLabel,
      contentHtml: props.contentHtml,
      keyTakeaways: props.keyTakeaways,
      quiz: props.quiz,
      bnContent: props.bnContent ?? null,
    }),
    [
      props.chapterSlug,
      props.chapterNumber,
      props.chapterTitle,
      props.summary,
      props.readTimeMinutes,
      props.updatedLabel,
      props.contentHtml,
      props.keyTakeaways,
      props.quiz,
      props.bnContent,
    ]
  );

  const [bookChapters, setBookChapters] = useState<LoadedBookChapter[]>([
    initialChapter,
  ]);
  const supportsBn =
    hasCodeBn || bookChapters.some((c) => Boolean(c.bnContent));
  const displayChapters = useMemo<LoadedBookChapter[]>(() => {
    if (lang !== "bn" || !supportsBn) return bookChapters;
    return bookChapters.map((ch) => {
      const bn = ch.bnContent ?? getBengaliChapter(props.moduleSlug, ch.slug);
      if (!bn) return ch;
      return {
        ...ch,
        title: bn.title,
        summary: bn.summary,
        contentHtml: bn.contentHtml,
        keyTakeaways: bn.keyTakeaways,
        quiz: bn.quiz,
      };
    });
  }, [bookChapters, lang, supportsBn, props.moduleSlug]);

  useEffect(() => {
    if (prevLangRef.current !== lang) {
      prevLangRef.current = lang;
      targetChapterSlugRef.current = activeChapterSlugRef.current;
    }
  }, [lang]);

  const [flowPages, setFlowPages] = useState<{
    key: string;
    bySlug: Record<string, Array<{ label: string; html: string }>>;
  } | null>(null);
  const currentPageRef = useRef(0);
  const pageCountRef = useRef(0);
  const pagesRef = useRef<BookPageModel[]>([]);
  const readingAnchorRef = useRef<{ slug: string; fraction: number } | null>(null);
  const targetChapterSlugRef = useRef<string | null>(props.chapterSlug);
  const activeChapterSlugRef = useRef<string>(props.chapterSlug);
  const chapterStartPagesRef = useRef<Record<string, number>>({});
  const chapterCountsRef = useRef<Record<string, number>>({});
  const bookChaptersCountRef = useRef<number>(1);
  const [bookReady, setBookReady] = useState(false);
  const [isReflowing, setIsReflowing] = useState(false);
  const reflowFallbackTimerRef = useRef<number | null>(null);
  const soundArmedRef = useRef(false);
  const soundArmTimerRef = useRef<number | null>(null);
  const lastFlipSoundAtRef = useRef(0);

  const isDockedSidebar =
    isFullscreen &&
    isDesktop &&
    tocOpen &&
    Boolean(props.allModules && props.allModules.length > 0);
  const isOverlayDrawer =
    tocOpen &&
    !(isFullscreen && isDesktop) &&
    Boolean(props.allModules && props.allModules.length > 0);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const bookRootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundOnRef = useRef(soundOn);
  const wheelLockRef = useRef(0);
  const onCloseRef = useRef(onClose);
  const tocOpenRef = useRef(tocOpen);
  const isDockedRef = useRef(isDockedSidebar);
  const autoOpenedTocForFsRef = useRef(false);

  useEffect(() => {
    tocOpenRef.current = tocOpen;
    isDockedRef.current = isDockedSidebar;
    try {
      window.sessionStorage.setItem(TOC_KEY, tocOpen ? "1" : "0");
    } catch {
      // Ignore storage restrictions
    }
  }, [tocOpen, isDockedSidebar]);

  const handleClose = useCallback(() => {
    try {
      window.sessionStorage.removeItem(REOPEN_KEY);
      window.sessionStorage.removeItem(TOC_KEY);
      window.sessionStorage.removeItem(START_FIRST_KEY);
    } catch {
      // Ignore storage restrictions
    }
    if (document.fullscreenElement && document.exitFullscreen) {
      void document.exitFullscreen().catch(() => undefined);
    }
    onCloseRef.current();
  }, []);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const markReopen = useCallback(() => {
    try {
      window.sessionStorage.setItem(REOPEN_KEY, "1");
      window.sessionStorage.setItem(START_FIRST_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const htmlHasCustomCover = useMemo(() => {
    if (!props.customCoverPath) return false;
    return (
      props.contentHtml.includes(props.customCoverPath) ||
      (props.chapterSlug === "why-you-should-invest" &&
        props.contentHtml.includes("img-ch1-saving")) ||
      (props.chapterSlug === "stock-market-intermediaries-explained" &&
        props.contentHtml.includes("img-ch3-intermediaries"))
    );
  }, [props.contentHtml, props.customCoverPath, props.chapterSlug]);

  // Load ALL published chapters of the current module so Book Mode reads continuously
  useEffect(() => {
    if (!props.moduleId) return;
    let cancelled = false;
    fetch(`/api/learn/chapters?moduleId=${encodeURIComponent(props.moduleId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || !Array.isArray(data.chapters)) return;
        const loaded: LoadedBookChapter[] = data.chapters
          .filter((c: { status?: string }) => c.status !== "draft")
          .sort(
            (
              a: { sortOrder?: number; chapterNumber?: number },
              b: { sortOrder?: number; chapterNumber?: number }
            ) =>
              (a.sortOrder ?? 0) - (b.sortOrder ?? 0) ||
              (a.chapterNumber ?? 0) - (b.chapterNumber ?? 0)
          )
          .map(
            (c: {
              slug: string;
              chapterNumber: number;
              title: string;
              summary?: string;
              readTimeMinutes?: number;
              updatedAt?: string;
              contentHtml?: string;
              keyTakeaways?: string[];
              quiz?: LearnQuizItem[];
              bnContent?: LearningChapterBnContent | null;
            }) => ({
              slug: c.slug,
              chapterNumber: c.chapterNumber,
              title: c.title,
              summary: c.summary ?? "",
              readTimeMinutes: c.readTimeMinutes ?? 6,
              updatedLabel: c.updatedAt
                ? formatShortDate(c.updatedAt)
                : props.updatedLabel,
              contentHtml: c.contentHtml ?? "",
              keyTakeaways: Array.isArray(c.keyTakeaways) ? c.keyTakeaways : [],
              quiz: Array.isArray(c.quiz) ? c.quiz : [],
              bnContent: c.bnContent ?? null,
            })
          );
        if (loaded.length > 0) {
          bookChaptersCountRef.current = loaded.length;
          targetChapterSlugRef.current = activeChapterSlugRef.current;
          setBookChapters(loaded);
        }
      })
      .catch(() => {
        // Keep single-chapter fallback silently
      });
    return () => {
      cancelled = true;
    };
  }, [props.moduleId, props.updatedLabel]);

  // Measure atomic HTML blocks across ALL loaded chapters in one offscreen pass
  useEffect(() => {
    const runMeasure = () => {
      const isSingle = bookBox.w < 780;
      const isPhoneBox = bookBox.w < 640;
      const pageW = isSingle ? bookBox.w : Math.floor(bookBox.w / 2);
      // Matches real CSS .ir-book-inner-pad: mobile (14px L + 10px R = 24px), desktop (35px L + 28px R = 63px)
      const horizPad = isPhoneBox ? 24 : 63;
      const innerW = Math.max(200, Math.floor(pageW - horizPad - 4));
      const maxH = Math.max(220, Math.floor(bookBox.h - (isPhoneBox ? 116 : 134)));
      const imgMaxH = Math.max(220, maxH - 72);
      const splitRows = innerW < 460;

      const measurer = document.createElement("div");
      measurer.className = "ir-book-prose rich-prose";
      measurer.setAttribute("data-lang", lang);
      measurer.style.position = "fixed";
      measurer.style.left = "-99999px";
      measurer.style.top = "0";
      measurer.style.width = `${innerW}px`;
      measurer.style.setProperty("--nb-fs", `${fontSize}px`);
      measurer.style.setProperty("--ir-book-img-max-h", `${imgMaxH}px`);
      measurer.style.fontSize =
        lang === "en" && fontEn === "caveat"
          ? `${(fontSize * 1.14).toFixed(2)}px`
          : `${fontSize}px`;
      measurer.style.fontFamily = "var(--nb-font)";
      measurer.style.lineHeight =
        lang === "bn" ? "1.58" : fontEn === "caveat" ? "1.42" : "1.46";
      measurer.style.visibility = "hidden";
      measurer.style.pointerEvents = "none";
      measurer.style.boxSizing = "border-box";
      document.body.appendChild(measurer);

      const bySlug: Record<string, Array<{ label: string; html: string }>> = {};
      let totalMeasuredPages = 0;

      try {
        const esc = (s: string) =>
          s
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

        for (const ch of displayChapters) {
          const blocks = splitHtmlIntoFlowBlocks(ch.contentHtml, { splitRows });
          if (ch.keyTakeaways.length > 0) {
            const itemsHtml = ch.keyTakeaways
              .map(
                (pt, i) =>
                  `<li style="display:flex;align-items:baseline;gap:0.55rem;padding:0.26rem 0;border-bottom:1px solid var(--ir-rule);color:var(--nb-ink);line-height:1.38;"><span style="min-width:1.4rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ir-accent);">${String(
                    i + 1
                  ).padStart(2, "0")}</span><span>${esc(pt)}</span></li>`
              )
              .join("");
            blocks.push({
              kind: "html",
              label: `Ch. ${ch.chapterNumber} · Takeaways`,
              html: `<div style="margin-top:0.5rem;border-top:2px solid #1e3a8a;background:rgba(254,249,195,0.45);padding:0.45rem 0.7rem;border-radius:3px;"><h2 class="hand-sec" style="margin-top:0;margin-bottom:0.3rem;">Key Takeaways</h2><ol style="list-style:none;margin:0;padding:0;">${itemsHtml}</ol></div>`,
            });
          }
          if (blocks.length === 0) {
            bySlug[ch.slug] = [];
            continue;
          }

          const heights: number[] = [];
          const tableHeadHeights = new Map<number, number>();

          for (const b of blocks) {
            if (b.kind === "token" && b.tokenType && b.tokenId) {
              const est = estimateTokenHeight(b.tokenType, b.tokenId, innerW, props.visuals);
              heights.push(b.tokenType === "visual" ? Math.min(est, maxH - 8) : est);
              continue;
            }
            if (b.tableGroupId && b.tableHeadHtml && !tableHeadHeights.has(b.tableGroupId)) {
              measurer.innerHTML = `<table>${b.tableHeadHtml}<tbody></tbody></table>`;
              tableHeadHeights.set(
                b.tableGroupId,
                measurer.getBoundingClientRect().height
              );
            }
            measurer.innerHTML = b.html || "";
            let measuredH = measurer.getBoundingClientRect().height;
            const imgs = measurer.querySelectorAll("img");
            if (imgs.length > 0) {
              for (const img of Array.from(imgs)) {
                if (img.naturalWidth === 0 && img.getBoundingClientRect().height < 20) {
                  const attrW = Number(img.getAttribute("width") || 0);
                  const attrH = Number(img.getAttribute("height") || 0);
                  const ratio = attrW > 0 && attrH > 0 ? attrH / attrW : 0.75;
                  measuredH += Math.min(imgMaxH, Math.round(innerW * ratio));
                }
              }
              measuredH = Math.min(measuredH, maxH - 4);
            }
            heights.push(measuredH + 8);
          }

          const packed: Array<{ label: string; html: string }> = [];
          let curBlocks: BookFlowBlock[] = [];
          let curH = 0;
          let curLabel = blocks[0].label;

          const flush = () => {
            if (curBlocks.length === 0) return;
            packed.push({
              label: curLabel,
              html: compileBlocksToPageHtml(curBlocks),
            });
            curBlocks = [];
            curH = 0;
          };

          const marginalHeight = (
            idx: number,
            prevBlock: BookFlowBlock | undefined
          ): number => {
            const b = blocks[idx];
            if (b.tableGroupId && prevBlock?.tableGroupId === b.tableGroupId) {
              const theadH = tableHeadHeights.get(b.tableGroupId) ?? 34;
              return Math.max(20, heights[idx] - theadH - 8);
            }
            return heights[idx];
          };

          for (let i = 0; i < blocks.length; i++) {
            const b = blocks[i];
            const prev = curBlocks[curBlocks.length - 1];
            const addH = marginalHeight(i, prev);
            let requiredH = addH;
            if (b.keepWithNext && i + 1 < blocks.length) {
              requiredH += marginalHeight(i + 1, b);
            }

            if (curBlocks.length > 0 && curH + requiredH > maxH) {
              flush();
              curLabel = b.label;
            }
            if (curBlocks.length === 0) {
              curLabel = b.label;
            }
            const effectiveAdd = marginalHeight(i, curBlocks[curBlocks.length - 1]);
            curBlocks.push(b);
            curH += effectiveAdd;
          }
          flush();
          bySlug[ch.slug] = packed;
          totalMeasuredPages += packed.length;
        }
      } finally {
        measurer.remove();
      }

      // Keep live reading anchor synced (never wiped until user flips to another page!)
      if (!targetChapterSlugRef.current && pagesRef.current.length > 0 && !readingAnchorRef.current) {
        const idx = Math.max(0, Math.min(pagesRef.current.length - 1, currentPageRef.current));
        const active = pagesRef.current[idx];
        if (active?.chapterSlug) {
          const chStart = chapterStartPagesRef.current[active.chapterSlug] ?? 0;
          const chCount = chapterCountsRef.current[active.chapterSlug] ?? 1;
          const offset = Math.max(0, idx - chStart);
          const fraction = chCount > 1 ? Math.min(1, offset / (chCount - 1)) : 0;
          readingAnchorRef.current = { slug: active.chapterSlug, fraction };
        }
      }

      const nextKey = `${props.moduleSlug}-l${lang}-n${displayChapters.length}-${bookBox.w}x${bookBox.h}-f${fontSize}-en${fontEn}-bn${fontBn}-p${totalMeasuredPages}`;
      setFlowPages((prev) =>
        prev?.key === nextKey ? prev : { key: nextKey, bySlug }
      );
    };

    const raf = window.requestAnimationFrame(runMeasure);
    return () => window.cancelAnimationFrame(raf);
  }, [displayChapters, lang, props.moduleSlug, bookBox.w, bookBox.h, fontSize, fontEn, fontBn, props.visuals]);

  const { pages, chapterStartPages } = useMemo<{
    pages: BookPageModel[];
    chapterStartPages: Record<string, number>;
  }>(() => {
    const out: BookPageModel[] = [];
    const startMap: Record<string, number> = {};
    const modShort = `Module ${props.moduleNumber} · ${props.moduleTitle}`;
    const firstCh = displayChapters[0] ?? initialChapter;
    const lastCh = displayChapters[displayChapters.length - 1] ?? initialChapter;

    const makeMeta = (ch: LoadedBookChapter) => ({
      chapterSlug: ch.slug,
      chapterNumber: ch.chapterNumber,
      chapterTitle: ch.title,
      chapterSummary: ch.summary,
      chapterReadTime: ch.readTimeMinutes,
      chapterUpdatedLabel: ch.updatedLabel,
      chapterTakeaways: ch.keyTakeaways,
      chapterQuiz: ch.quiz,
    });

    // Page 0: Hardcover Front Cover for the complete continuous book
    out.push({
      headLeft: modShort,
      headRight: `${displayChapters.length} Chapters`,
      folio: null,
      ...makeMeta(firstCh),
      kind: "front-cover",
    });

    for (const ch of displayChapters) {
      startMap[ch.slug] = out.length;

      // Chapter opener title page (carry full chapter HTML in sectionHtml solely to build "In This Chapter" outline)
      out.push({
        headLeft: modShort,
        headRight: `Chapter ${ch.chapterNumber}`,
        folio: out.length,
        ...makeMeta(ch),
        kind: "title",
        sectionHtml: ch.contentHtml,
      });

      const contentChunks =
        flowPages?.bySlug[ch.slug] ??
        splitChapterHtmlIntoBookSections(ch.contentHtml);
      contentChunks.forEach((sec, idx) => {
        out.push({
          headLeft: idx % 2 === 0 ? ch.title : modShort,
          headRight: sec.label,
          folio: out.length,
          ...makeMeta(ch),
          kind: "section",
          sectionHtml: sec.html,
        });
      });

      // Key Takeaways now flows inline into the chapter's measured pages above to avoid orphan blank pages.
      // Only fall back to a dedicated Takeaways page before client measurement completes.
      if (ch.keyTakeaways.length > 0 && !flowPages?.bySlug[ch.slug]?.length) {
        out.push({
          headLeft: modShort,
          headRight: `Ch. ${ch.chapterNumber} · Takeaways`,
          folio: out.length,
          ...makeMeta(ch),
          kind: "takeaways",
        });
      }

      if (ch.quiz.length > 0) {
        const perPage = bookBox.w < 640 ? 2 : 3;
        const totalQuizPages = Math.ceil(ch.quiz.length / perPage);
        for (let qi = 0; qi < ch.quiz.length; qi += perPage) {
          const pageNo = Math.floor(qi / perPage) + 1;
          out.push({
            headLeft: ch.title,
            headRight:
              totalQuizPages > 1
                ? `Ch. ${ch.chapterNumber} · Quiz ${pageNo}/${totalQuizPages}`
                : `Ch. ${ch.chapterNumber} · Quiz`,
            folio: out.length,
            ...makeMeta(ch),
            quizSlice: ch.quiz.slice(qi, qi + perPage),
            quizStart: qi + 1,
            kind: "quiz",
          });
        }
      }
    }

    // Closing page ONLY at the end of the entire module book
    out.push({
      headLeft: modShort,
      headRight: "End of Book",
      folio: out.length,
      ...makeMeta(lastCh),
      kind: "end",
    });

    if (out.length % 2 === 0) {
      out.push({
        headLeft: props.moduleTitle,
        headRight: "Reader Notes",
        folio: out.length,
        ...makeMeta(lastCh),
        kind: "endleaf",
      });
    }

    out.push({
      headLeft: "ExamNotes",
      headRight: `Module ${props.moduleNumber}`,
      folio: null,
      ...makeMeta(lastCh),
      kind: "back-cover",
    });

    return { pages: out, chapterStartPages: startMap };
  }, [props.moduleNumber, props.moduleTitle, displayChapters, flowPages, initialChapter, bookBox.w]);

  useEffect(() => {
    chapterStartPagesRef.current = chapterStartPages;
    pagesRef.current = pages;
    const counts: Record<string, number> = {};
    for (const p of pages) {
      if (!p.chapterSlug || p.kind === "front-cover" || p.kind === "back-cover") continue;
      counts[p.chapterSlug] = (counts[p.chapterSlug] ?? 0) + 1;
    }
    chapterCountsRef.current = counts;
  }, [chapterStartPages, pages]);

  const activePageModel =
    pages[Math.max(0, Math.min(pages.length - 1, currentPage))] ?? pages[0];
  const activeChapterNumber =
    activePageModel?.chapterNumber ?? props.chapterNumber;
  const activeChapterTitle =
    activePageModel?.chapterTitle ?? props.chapterTitle;
  const activeChapterSlug = activePageModel?.chapterSlug ?? props.chapterSlug;

  useEffect(() => {
    if (activeChapterSlug) {
      activeChapterSlugRef.current = activeChapterSlug;
    }
  }, [activeChapterSlug]);

  const jumpToChapterInBook = useCallback((slug: string) => {
    const idx = chapterStartPagesRef.current[slug];
    if (typeof idx === "number" && pfRef.current) {
      // Suppress phantom flip sound on programmatic chapter jump
      lastFlipSoundAtRef.current = Date.now();
      pfRef.current.turnToPage(idx);
      setCurrentPage(idx);
      activeChapterSlugRef.current = slug;
      readingAnchorRef.current = { slug, fraction: 0 };
      return true;
    }
    return false;
  }, []);

  const jumpToHighlightInBook = useCallback((id: string, quote: string) => {
    const root = bookRootRef.current;
    if (!root || !pfRef.current) return;
    const pageNodes = Array.from(root.querySelectorAll<HTMLElement>(".stf__item"));
    let targetIdx = pageNodes.findIndex((p) =>
      Boolean(p.querySelector(`mark.ir-user-hl[data-hl-id="${CSS.escape(id)}"]`))
    );
    if (targetIdx === -1 && quote.trim()) {
      const q = quote.trim().replace(/\s+/g, " ");
      targetIdx = pageNodes.findIndex((p) =>
        (p.textContent || "").replace(/\s+/g, " ").includes(q)
      );
    }
    if (targetIdx >= 0) {
      lastFlipSoundAtRef.current = Date.now();
      pfRef.current.turnToPage(targetIdx);
      setCurrentPage(targetIdx);
      window.setTimeout(() => {
        const mark = root.querySelector<HTMLElement>(
          `mark.ir-user-hl[data-hl-id="${CSS.escape(id)}"]`
        );
        if (mark) {
          mark.classList.remove("ir-user-hl-flash");
          void mark.offsetWidth;
          mark.classList.add("ir-user-hl-flash");
          window.setTimeout(() => mark.classList.remove("ir-user-hl-flash"), 1600);
        }
      }, 380);
    }
  }, []);

  const pageInstanceKey = flowPages?.key ?? `${props.chapterSlug}-init`;

  useEffect(() => {
    currentPageRef.current = currentPage;
    if (!bookReady) return;
    const model = pages[Math.max(0, Math.min(pages.length - 1, currentPage))];
    if (!model || !model.chapterSlug) return;
    // Integrity guard: only auto-mark complete after 1.5s dwell on takeaways/quiz (never on transient reflow!)
    if (model.kind === "takeaways" || model.kind === "quiz") {
      const chId =
        props.allChapters?.find((c) => c.slug === model.chapterSlug)?.id ??
        model.chapterSlug;
      if (!chId) return;
      const timer = window.setTimeout(() => {
        markLearnChapterComplete(chId);
      }, 1500);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [currentPage, pages, props.allChapters, bookReady]);

  useEffect(() => {
    pageCountRef.current = pages.length;
  }, [pages.length]);

  const flipPrev = useCallback(() => {
    pfRef.current?.flipPrev("bottom");
  }, []);

  const flipNext = useCallback(() => {
    pfRef.current?.flipNext("bottom");
  }, []);

  // True dynamic sizing: fills the actual live stage on EVERY phone, tablet, laptop & monitor
  // with ZERO hardcoded aspect ratios!
  const computeBookBox = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const isPhone = stage.clientWidth < 640;
    const next = calcDynamicBookBox(stage.clientWidth, stage.clientHeight, isPhone);
    setBookBox((prev) =>
      Math.abs(prev.w - next.w) <= 1 && Math.abs(prev.h - next.h) <= 1
        ? prev
        : next
    );
  }, []);

  // Single debounced ResizeObserver on stageRef (240ms) so OS fullscreen animation
  // and docked sidebar mount coalesce into ONE single re-measurement + PageFlip init.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let timer: number | null = null;
    const schedule = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(computeBookBox, 240);
    };
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    if (ro) ro.observe(stage);
    window.addEventListener("resize", schedule);
    // Initial immediate measure once mounted
    const raf = window.requestAnimationFrame(computeBookBox);
    return () => {
      window.cancelAnimationFrame(raf);
      if (timer) window.clearTimeout(timer);
      ro?.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [computeBookBox]);

  // Initialize StPageFlip ONCE per paginated layout with the exact dynamic page dimensions
  useEffect(() => {
    if (!flowPages) return;
    const root = bookRootRef.current;
    if (!root) return;

    const pageNodes = Array.from(
      root.querySelectorAll<HTMLElement>(".ir-stf-page")
    );
    if (pageNodes.length === 0) return;

    const isPortraitBox = bookBox.w < 780;
    const dynamicPageW = isPortraitBox ? bookBox.w : Math.floor(bookBox.w / 2);
    const dynamicPageH = bookBox.h;

    // Restore EXACT chapter + in-chapter fraction from persistent readingAnchorRef
    // (never wiped prematurely if 2–3 resizes fire back-to-back during fullscreen animation!)
    let startPage = 0;
    const targetSlug = targetChapterSlugRef.current;
    const anchor = readingAnchorRef.current;
    if (targetSlug && typeof chapterStartPagesRef.current[targetSlug] === "number") {
      startPage = chapterStartPagesRef.current[targetSlug];
    } else if (anchor && typeof chapterStartPagesRef.current[anchor.slug] === "number") {
      const chStart = chapterStartPagesRef.current[anchor.slug];
      const chCount = chapterCountsRef.current[anchor.slug] ?? 1;
      const offset = chCount > 1 ? Math.round(anchor.fraction * (chCount - 1)) : 0;
      startPage = Math.max(0, Math.min(pageNodes.length - 1, chStart + offset));
    } else {
      try {
        if (window.sessionStorage.getItem(START_FIRST_KEY) === "1" && pageNodes.length > 1) {
          startPage = 1;
        }
      } catch {
        // Ignore storage restrictions
      }
    }

    // Set header label to restored startPage synchronously (prevents Cover · 1 / N flash!)
    currentPageRef.current = startPage;
    setCurrentPage(startPage);

    // Hide inner raw DOM stack until PageFlip finishes init (outer white book frame stays visible!)
    soundArmedRef.current = false;
    setBookReady(false);
    if (soundArmTimerRef.current) {
      window.clearTimeout(soundArmTimerRef.current);
      soundArmTimerRef.current = null;
    }

    const pf = new PageFlip(root, {
      startPage,
      width: dynamicPageW,
      height: dynamicPageH,
      size: "fixed",
      drawShadow: true,
      maxShadowOpacity: 0.34,
      flippingTime: 520,
      usePortrait: true,
      showCover: true,
      showPageCorners: true,
      clickEventForward: true,
      useMouseEvents: true,
      mobileScrollSupport: false,
      swipeDistance: 30,
      autoSize: true,
    });

    pf.loadFromHTML(pageNodes);

    pf.on("init", () => {
      const initIdx = pf.getCurrentPageIndex();
      currentPageRef.current = initIdx;
      setCurrentPage(initIdx);
      setOrientation(pf.getOrientation());
      setBookReady(true);
      setIsReflowing(false);
      if (reflowFallbackTimerRef.current) {
        window.clearTimeout(reflowFallbackTimerRef.current);
        reflowFallbackTimerRef.current = null;
      }
      // Only clear targetChapterSlugRef once full module chapters have loaded (or fallback stays single-chapter)
      if (bookChaptersCountRef.current > 1) {
        targetChapterSlugRef.current = null;
      }
      soundArmTimerRef.current = window.setTimeout(() => {
        soundArmedRef.current = true;
      }, 350);
      try {
        window.sessionStorage.removeItem(START_FIRST_KEY);
      } catch {
        // Ignore storage restrictions
      }
    });

    pf.on("flip", (e) => {
      const idx = typeof e.data === "number" ? e.data : pf.getCurrentPageIndex();
      currentPageRef.current = idx;
      setCurrentPage(idx);
      // Persist exact user reading anchor across any number of fullscreen/resize reflows
      const flippedModel = pagesRef.current[Math.max(0, Math.min(pagesRef.current.length - 1, idx))];
      if (flippedModel?.chapterSlug) {
        const chStart = chapterStartPagesRef.current[flippedModel.chapterSlug] ?? 0;
        const chCount = chapterCountsRef.current[flippedModel.chapterSlug] ?? 1;
        const offset = Math.max(0, idx - chStart);
        const fraction = chCount > 1 ? Math.min(1, offset / (chCount - 1)) : 0;
        readingAnchorRef.current = { slug: flippedModel.chapterSlug, fraction };
      }
      const now = Date.now();
      // Only play flip sound for real user flips after init settles (never on fullscreen/re-measure/turnToPage!)
      if (soundArmedRef.current && now - lastFlipSoundAtRef.current > 250) {
        lastFlipSoundAtRef.current = now;
        playPaperFlipSound(audioCtxRef, soundOnRef.current);
      }
    });

    pf.on("changeOrientation", (e) => {
      if (e.data === "portrait" || e.data === "landscape") {
        setOrientation(e.data);
      }
    });

    pfRef.current = pf;

    return () => {
      soundArmedRef.current = false;
      if (soundArmTimerRef.current) {
        window.clearTimeout(soundArmTimerRef.current);
        soundArmTimerRef.current = null;
      }
      try {
        pf.clear();
        pf.getUI()?.destroy();
      } catch {
        // Ignore cleanup edge cases
      }
      pfRef.current = null;
    };
  }, [pageInstanceKey, flowPages, bookBox.w, bookBox.h]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Let the browser exit fullscreen first without immediately closing Book Mode
        if (document.fullscreenElement) return;
        if (tocOpenRef.current && !isDockedRef.current) setTocOpen(false);
        else handleClose();
      } else if ((!tocOpenRef.current || isDockedRef.current) && e.key === "ArrowRight") {
        pfRef.current?.flipNext("bottom");
      } else if ((!tocOpenRef.current || isDockedRef.current) && e.key === "ArrowLeft") {
        pfRef.current?.flipPrev("bottom");
      }
    };
    const readFsEl = () => {
      const d = document as Document & { webkitFullscreenElement?: Element | null };
      return document.fullscreenElement ?? d.webkitFullscreenElement ?? null;
    };
    const onFullscreenChange = () => {
      const active = Boolean(readFsEl());
      // Cover the stage immediately on frame 0 with the open-book skeleton so the old-size
      // spread never flickers during the browser fullscreen animation or ResizeObserver settle.
      setIsReflowing(true);
      if (reflowFallbackTimerRef.current) {
        window.clearTimeout(reflowFallbackTimerRef.current);
      }
      reflowFallbackTimerRef.current = window.setTimeout(() => {
        setIsReflowing(false);
        reflowFallbackTimerRef.current = null;
      }, 650);
      setIsFullscreen(active);
      if (active) {
        // Option B: auto-dock Chapters sidebar on desktop in fullscreen
        if (window.innerWidth >= 1024 && !tocOpenRef.current) {
          autoOpenedTocForFsRef.current = true;
          setTocOpen(true);
        }
      } else if (autoOpenedTocForFsRef.current) {
        // Clean exit: auto-close so dimmed modal overlay never traps the screen
        autoOpenedTocForFsRef.current = false;
        setTocOpen(false);
      }
    };
    const onFullscreenError = (ev: Event) => {
      console.warn("[BookMode] Browser rejected fullscreen request:", ev);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);
    document.addEventListener("fullscreenerror", onFullscreenError);

    // Do NOT exitFullscreen() on unmount so chapter switches stay in fullscreen!
    return () => {
      document.body.style.overflow = prevOverflow;
      if (reflowFallbackTimerRef.current) {
        window.clearTimeout(reflowFallbackTimerRef.current);
        reflowFallbackTimerRef.current = null;
      }
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", onFullscreenChange);
      document.removeEventListener("fullscreenerror", onFullscreenError);
    };
  }, [handleClose]);

  const toggleFullscreen = useCallback(async () => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const fsEl = document.fullscreenElement ?? doc.webkitFullscreenElement ?? null;

    if (fsEl) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
        setIsFullscreen(Boolean(document.fullscreenElement ?? doc.webkitFullscreenElement));
      } catch (err) {
        console.warn("[BookMode] exitFullscreen failed:", err);
      }
      return;
    }

    const request = async (el: HTMLElement | null) => {
      if (!el) return false;
      const anyEl = el as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
      };
      if (el.requestFullscreen) {
        await el.requestFullscreen({ navigationUI: "hide" });
        return true;
      }
      if (anyEl.webkitRequestFullscreen) {
        await anyEl.webkitRequestFullscreen();
        return true;
      }
      return false;
    };

    try {
      await request(document.documentElement);
      setIsFullscreen(Boolean(document.fullscreenElement ?? doc.webkitFullscreenElement));
      return;
    } catch (err) {
      console.warn("[BookMode] documentElement.requestFullscreen failed, trying overlay:", err);
    }

    try {
      await request(overlayRef.current);
      setIsFullscreen(Boolean(document.fullscreenElement ?? doc.webkitFullscreenElement));
    } catch (err) {
      console.warn("[BookMode] overlay.requestFullscreen failed:", err);
    }
  }, []);

  // (Removed redundant pfRef.current.update() effect — single PageFlip init owns exact bookBox sizing cleanly.)

  // Scroll inside long pages first; flip cleanly when hitting top/bottom boundary
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 12) return;
      const target = e.target as HTMLElement | null;
      const scrollBox = target?.closest?.(
        ".ir-book-page-scroll"
      ) as HTMLElement | null;

      if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight + 2) {
        const atBottom =
          scrollBox.scrollTop + scrollBox.clientHeight >=
          scrollBox.scrollHeight - 2;
        const atTop = scrollBox.scrollTop <= 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          return;
        }
      }

      const now = Date.now();
      if (now - wheelLockRef.current < 700) return;
      e.preventDefault();
      wheelLockRef.current = now;
      if (e.deltaY > 0) pfRef.current?.flipNext("bottom");
      else pfRef.current?.flipPrev("bottom");
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const updateTheme = (next: ReaderTheme) => {
    setTheme(next);
    savePrefs(next, soundOn, fontSize);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    savePrefs(theme, next, fontSize);
    if (next) playPaperFlipSound(audioCtxRef, true);
  };

  const changeFontSize = (delta: number) => {
    const next = Math.min(24, Math.max(14, Number((fontSize + delta).toFixed(1))));
    setFontSize(next);
    savePrefs(theme, soundOn, next);
  };

  const renderPageContent = (page: BookPageModel) => {
    if (page.kind === "front-cover") {
      return (
        <div className="relative flex h-full w-full overflow-hidden">
          {/* Crimson cloth hardcover spine */}
          <div className="flex w-7 shrink-0 flex-col items-center justify-between bg-gradient-to-b from-[#991b1b] via-[#b91c1c] to-[#7f1d1d] py-6 sm:w-9">
            <span className="h-6 w-px bg-white/30" />
            <span className="font-serif text-[10px] font-bold tracking-[0.22em] text-white/80 [writing-mode:vertical-rl] rotate-180">
              {props.moduleTitle.toUpperCase()}
            </span>
            <span className="h-6 w-px bg-white/30" />
          </div>

          {/* Right hinge crease */}
          <div className="w-2.5 shrink-0 bg-gradient-to-r from-black/15 via-black/5 to-transparent" />

          {/* Main Hardcover Face */}
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
            <div className="flex items-center justify-between gap-2 border-b border-[#d6d0c4] pb-3">
              <span className="font-display rounded-[2px] bg-[#b91c1c] px-2.5 py-1 text-[16px] font-bold uppercase tracking-[0.04em] text-white">
                ExamNotes
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6b7280]">
                Study Edition
              </span>
            </div>

            <div className="my-auto py-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b91c1c]">
                Module {props.moduleNumber} &middot; {props.moduleTitle}
              </div>
              <div className="mt-4 font-serif text-[52px] font-semibold leading-none tabular-nums text-[#b91c1c]/90 sm:text-[64px]">
                {String(bookChapters.length).padStart(2, "0")}
              </div>
              <div className="my-4 h-[2px] w-14 bg-[#171725]" />
              <h1 className="font-serif text-[28px] font-semibold leading-[1.15] text-[#111827] sm:text-[34px]">
                {props.moduleTitle}
              </h1>
              <p className="mt-3 max-w-[380px] text-[13.5px] leading-relaxed text-[#4b5563]">
                Complete continuous study edition — {bookChapters.length}{" "}
                {bookChapters.length === 1 ? "chapter" : "chapters"} in sequence,
                with exam tables, revision notes, and quick-check quizzes.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#d6d0c4] pt-3 text-[11px] text-[#6b7280]">
              <span>Government Exam Notes</span>
              <span className="font-semibold text-[#b91c1c]">
                Click or drag corner &rarr;
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (page.kind === "back-cover") {
      return (
        <div className="flex h-full flex-col justify-between p-7 sm:p-10">
          <div className="border-b border-white/20 pb-3">
            <span className="font-display inline-flex rounded-[2px] border border-white/30 bg-[#991b1b] px-2.5 py-1 text-[16px] font-bold uppercase tracking-[0.04em] text-white">
              ExamNotes
            </span>
          </div>

          <div className="my-auto py-6">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/75">
              Module {props.moduleNumber} &middot; {props.moduleLevel}
            </div>
            <h3 className="mt-2 font-serif text-[26px] font-semibold leading-tight text-white">
              {props.moduleTitle}
            </h3>
            <p className="mt-3 max-w-[340px] text-[13.5px] leading-relaxed text-white/80">
              Structured, high-yield study notes and quick-check quizzes tailored
              for UPSC, SSC, Banking, Railways, and State PSC preparation.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href={`/learn/${props.moduleSlug}`}
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 rounded-[3px] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#991b1b] transition hover:bg-[#fef2f2]"
              >
                <span>All Chapters</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-[3px] border border-white/40 px-4 py-2 text-[12.5px] font-medium text-white transition hover:bg-white/10"
              >
                Exit Book Mode
              </button>
            </div>
          </div>

          <div className="border-t border-white/20 pt-3 text-[10.5px] leading-relaxed text-white/65">
            For educational and exam-preparation reference only.
            <div className="mt-1 font-semibold text-white/85">
              ExamNotes Study Reader
            </div>
          </div>
        </div>
      );
    }

    if (page.kind === "title") {
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div
              className="mb-3 h-[3px] w-10"
              style={{ backgroundColor: "var(--ir-accent)" }}
            />
            <div
              className="text-[10.5px] font-bold uppercase tracking-[0.12em]"
              style={{ color: "var(--ir-muted)" }}
            >
              Chapter {page.chapterNumber} &middot; {props.moduleLevel}
            </div>
            <h2
              className="mt-2 font-serif text-[27px] font-semibold leading-[1.18] sm:text-[31px]"
              style={{ color: "var(--nb-navy)" }}
            >
              {page.chapterTitle}
            </h2>
            <p
              className="mt-3 text-[14.5px] leading-relaxed"
              style={{ color: "var(--nb-ink)" }}
            >
              {page.chapterSummary}
            </p>

            {/* Clean non-repetitive chapter outline instead of repeating title inside OG card */}
            {(() => {
              const headings = Array.from(
                (page.sectionHtml ?? "").matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)
              )
                .map((m) =>
                  m[1]
                    .replace(/<[^>]+>/g, "")
                    .replace(/&amp;/g, "&")
                    .replace(/&ndash;/g, "–")
                    .replace(/\s+/g, " ")
                    .trim()
                )
                .filter(Boolean)
                .slice(0, 8);
              if (headings.length === 0) return null;
              return (
                <div
                  className="mt-6 border-t-2 border-b pt-3 pb-3"
                  style={{
                    borderTopColor: "var(--nb-navy)",
                    borderBottomColor: "var(--ir-rule)",
                  }}
                >
                  <div
                    className="mb-2.5 text-[0.78em] font-bold uppercase tracking-[0.1em]"
                    style={{ color: "var(--nb-red)" }}
                  >
                    In This Chapter
                  </div>
                  <ol className="space-y-1.5">
                    {headings.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-baseline gap-2.5 text-[0.95em] leading-snug"
                        style={{ color: "var(--nb-ink)" }}
                      >
                        <span
                          className="shrink-0 font-bold tabular-nums"
                          style={{ color: "var(--nb-red)" }}
                        >
                          {String(i + 1).padStart(2, "0")}.
                        </span>
                        <span>{h.replace(/^\d+\.\s*/, "")}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })()}
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-2.5 border-t pt-3 text-[11.5px]"
            style={{ borderColor: "var(--ir-rule)", color: "var(--ir-muted)" }}
          >
            <span>{page.chapterReadTime} min read</span>
            <span>&middot;</span>
            <span>Updated {page.chapterUpdatedLabel}</span>
            {page.chapterQuiz.length > 0 && (
              <>
                <span>&middot;</span>
                <span>{page.chapterQuiz.length} quiz questions</span>
              </>
            )}
          </div>
        </div>
      );
    }

    if (page.kind === "section" && page.sectionHtml) {
      const chData = bookChapters.find((c) => c.slug === page.chapterSlug);
      const useBnLh =
        lang === "bn" &&
        supportsBn &&
        Boolean(chData?.bnContent ?? getBengaliChapter(props.moduleSlug, page.chapterSlug));
      const isPhoneRender = bookBox.w < 640;
      const renderMaxH = Math.max(220, Math.floor(bookBox.h - (isPhoneRender ? 116 : 134)));
      const renderImgMaxH = Math.max(220, renderMaxH - 72);
      return (
        <div
          className="ir-book-prose rich-prose"
          style={
            {
              "--nb-fs": `${fontSize}px`,
              "--ir-book-img-max-h": `${renderImgMaxH}px`,
              fontSize: `${fontSize}px`,
              lineHeight: useBnLh ? 1.58 : 1.46,
            } as React.CSSProperties
          }
        >
          <LearnChapterBody
            html={page.sectionHtml}
            visuals={props.visuals}
            lang={lang}
          />
        </div>
      );
    }

    if (page.kind === "takeaways") {
      return (
        <div>
          <h2 className="hand-sec" style={{ marginTop: 0, marginBottom: "0.75rem" }}>Key Takeaways</h2>
          <ol className="ir-nb-takeaways divide-y" style={{ borderColor: "var(--ir-rule)" }}>
            {page.chapterTakeaways.map((pt, i) => (
              <li
                key={i}
                className="flex items-baseline gap-3 py-2.5 leading-snug"
                style={{
                  borderColor: "var(--ir-rule)",
                  color: "var(--nb-ink)",
                }}
              >
                <span
                  className="min-w-[24px] shrink-0 text-[0.95em] font-bold tabular-nums"
                  style={{ color: "var(--ir-accent)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    }

    if (page.kind === "quiz") {
      const chId =
        props.allChapters?.find((c) => c.slug === page.chapterSlug)?.id ??
        page.chapterSlug;
      return (
        <div className="[&>section]:mt-0 [&>section]:border-0 [&>section]:bg-transparent [&>section]:p-0">
          <LearnQuiz
            key={`${lang}-${page.chapterSlug}-${page.quizStart ?? 1}`}
            chapterId={chId}
            items={page.quizSlice ?? page.chapterQuiz}
            allItems={page.chapterQuiz}
            startNumber={page.quizStart ?? 1}
            totalCount={page.chapterQuiz.length}
            compact
          />
        </div>
      );
    }

    if (page.kind === "endleaf") {
      return (
        <div className="flex h-full flex-col justify-center px-4 text-center">
          <div
            className="mx-auto mb-3 h-px w-16"
            style={{ backgroundColor: "var(--ir-rule)" }}
          />
          <div
            className="font-serif text-[15px] italic"
            style={{ color: "var(--ir-muted)" }}
          >
            &ldquo;The Constitution is not a mere lawyer&rsquo;s document; it is
            a vehicle of life, and its spirit is always the spirit of age.&rdquo;
          </div>
          <div
            className="mt-2 text-[11px] font-bold uppercase tracking-[0.1em]"
            style={{ color: "var(--ir-muted)" }}
          >
            &mdash; Dr. B. R. Ambedkar
          </div>
          <div
            className="mx-auto mt-3 h-px w-16"
            style={{ backgroundColor: "var(--ir-rule)" }}
          />
        </div>
      );
    }

    return (
      <div className="flex h-full flex-col items-center justify-center px-4 text-center">
        <div
          className="mb-3 h-[2px] w-10"
          style={{ backgroundColor: "var(--ir-accent)" }}
        />
        <div
          className="text-[11px] font-bold uppercase tracking-[0.1em]"
          style={{ color: "var(--ir-muted)" }}
        >
          End of Book
        </div>
        <h3
          className="mt-2 font-serif text-[23px] font-semibold leading-snug"
          style={{ color: "var(--ir-ink-strong)" }}
        >
          {props.moduleTitle}
        </h3>
        <div className="mt-6 flex w-full max-w-[240px] flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              pfRef.current?.turnToPage(0);
              setCurrentPage(0);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#b91c1c] px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-[#991b1b]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Front Cover</span>
          </button>
          <Link
            href={`/learn/${props.moduleSlug}`}
            onClick={handleClose}
            className="inline-flex items-center justify-center gap-2 rounded-[3px] border px-4 py-2 text-[12.5px] font-medium transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
            style={{
              borderColor: "var(--ir-rule)",
              color: "var(--ir-ink)",
            }}
          >
            <span>All Chapters</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleClose}
            className="mt-1 text-[12px] font-medium underline-offset-2 hover:underline"
            style={{ color: "var(--ir-muted)" }}
          >
            Return to normal view
          </button>
        </div>
      </div>
    );
  };

  const isLandscape = orientation === "landscape";
  const lastIndex = pages.length - 1;
  const isAtStart = currentPage <= 0;
  const isAtEnd = currentPage >= lastIndex;

  let pageLabel: string;
  if (currentPage === 0) {
    pageLabel = `Cover · 1 / ${pages.length}`;
  } else if (currentPage >= lastIndex) {
    pageLabel = `Back Cover · ${pages.length} / ${pages.length}`;
  } else if (isLandscape) {
    const right = Math.min(currentPage + 2, pages.length);
    pageLabel = `Pages ${currentPage + 1}–${right} of ${pages.length}`;
  } else {
    pageLabel = `Page ${currentPage + 1} of ${pages.length}`;
  }

  const progressPct = Math.min(
    100,
    Math.round(((currentPage + 1) / pages.length) * 100)
  );

  const themeClass =
    theme === "white"
      ? "ir-book-theme-white"
      : theme === "sepia"
        ? "ir-book-theme-sepia"
        : "ir-book-theme-paper";

  return (
    <div
      ref={overlayRef}
      data-lang={lang}
      className={cn(
        themeClass,
        "fixed inset-0 z-[80] flex flex-col select-none"
      )}
      style={{ backgroundColor: "var(--ir-desk-bg)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`Book reader: ${props.chapterTitle}`}
    >
      {/* Top Reader Toolbar (compact 46px on phones, 50px on desktop) */}
      <header className="relative flex h-[46px] shrink-0 items-center justify-between gap-2 border-b border-black/10 bg-white/95 px-2.5 backdrop-blur sm:h-[50px] sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-[#e5e7eb] text-[#374151] transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
            aria-label="Close book reader"
            title="Close (Esc)"
          >
            <X className="h-4 w-4" />
          </button>
          {props.allModules && props.allModules.length > 0 && (
            <button
              type="button"
              onClick={() => setTocOpen((o) => !o)}
              aria-expanded={tocOpen}
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[3px] border px-2.5 text-[12px] font-semibold transition",
                tocOpen
                  ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                  : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#b91c1c] hover:text-[#b91c1c]"
              )}
              title="Browse all modules and chapters"
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Chapters</span>
            </button>
          )}
          <span className="hidden shrink-0 rounded-[2px] border border-[#b91c1c] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#b91c1c] sm:inline">
            Book Mode
          </span>
          <div className="truncate text-[13px] font-semibold text-[#171725]">
            <span className="hidden font-normal text-[#64748b] lg:inline">
              Module {props.moduleNumber} &middot;{" "}
            </span>
            Ch. {activeChapterNumber}: {activeChapterTitle}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 text-[12px] sm:gap-2">
          {supportsBn && <LearnLangToggle compact />}
          <span className="hidden rounded-[3px] bg-[#f8fafc] px-2 py-1 text-[11.5px] font-semibold tabular-nums text-[#334155] border border-[#e5e7eb] sm:inline">
            {pageLabel}
          </span>

          {/* Font & Reading Settings Trigger (mobile + desktop) */}
          <button
            type="button"
            onClick={() => setAaMenuOpen((o) => !o)}
            aria-expanded={aaMenuOpen}
            aria-label="Reading settings"
            title="Fonts, size & paper theme"
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-[3px] border px-2.5 text-[12px] font-bold transition",
              aaMenuOpen
                ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#b91c1c] hover:text-[#b91c1c]"
            )}
          >
            Aa
          </button>

          <div className="hidden items-center overflow-hidden rounded-[3px] border border-[#d1d5db] bg-white sm:flex">
            <button
              type="button"
              onClick={() => changeFontSize(-1)}
              className="px-2 py-1 font-semibold text-[#374151] hover:bg-[#f8fafc]"
              title="Smaller text"
            >
              A-
            </button>
            <span className="h-4 w-px bg-[#e5e7eb]" />
            <button
              type="button"
              onClick={() => changeFontSize(1)}
              className="px-2 py-1 font-semibold text-[#374151] hover:bg-[#f8fafc]"
              title="Larger text"
            >
              A+
            </button>
          </div>

          <div className="hidden items-center overflow-hidden rounded-[3px] border border-[#d1d5db] bg-white md:flex">
            {(
              [
                { id: "paper", label: "Paper", bg: "bg-[#faf8f3]" },
                { id: "white", label: "White", bg: "bg-white" },
                { id: "sepia", label: "Sepia", bg: "bg-[#f3e8d2]" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => updateTheme(t.id)}
                className={cn(
                  "px-2.5 py-1 font-medium transition",
                  theme === t.id
                    ? `${t.bg} font-semibold text-[#b91c1c]`
                    : "text-[#475569] hover:bg-[#f8fafc]"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeBookAttempt && activeBookAttempt.answered > 0 && (
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center rounded-[3px] border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-1 text-[11.5px] font-bold tabular-nums text-[#166534]">
                Best: {activeBookAttempt.correct} / {activeBookAttempt.answered}
              </span>
              <button
                type="button"
                onClick={() => activeBookChapterId && clearChapterSessionAnswers(activeBookChapterId)}
                title="Clear on-screen answers to practice again (keeps your saved score)"
                className="inline-flex items-center rounded-[3px] border border-[#cbd5e1] bg-white px-2 py-1 text-[11px] font-semibold text-[#475569] hover:border-[#b91c1c] hover:text-[#b91c1c]"
              >
                Clear
              </button>
            </span>
          )}

          <button
            type="button"
            onClick={() => setHlListOpen((v) => !v)}
            title="My private highlights & notes"
            aria-expanded={hlListOpen}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-[3px] border px-2.5 text-[11.5px] font-semibold transition",
              hlListOpen
                ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            )}
          >
            <Highlighter className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Highlights</span>
            {hlCount > 0 && (
              <span className="rounded-full bg-[#1e3a8a] px-1.5 text-[10px] font-bold leading-4 text-white tabular-nums">
                {hlCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className={cn(
              "hidden h-8 w-8 items-center justify-center rounded-[3px] border transition sm:inline-flex",
              isFullscreen
                ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#b91c1c] hover:text-[#b91c1c]"
            )}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Slim reading progress bar along bottom edge of header */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-[#b91c1c] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </header>

      {/* Aa Font & Reading Settings Popover */}
      {aaMenuOpen && (
        <div className="fixed inset-0 z-[85]" onClick={() => setAaMenuOpen(false)}>
          <div
            className="absolute right-2.5 top-[52px] w-[264px] rounded-[6px] border border-[#cbd5e1] bg-white p-3.5 shadow-2xl space-y-3 md:right-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                English Font
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {EN_FONT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFontEn(opt.id)}
                    style={{ fontFamily: opt.cssFamily }}
                    className={cn(
                      "rounded-[3px] border px-2 py-1.5 text-[12px] leading-tight transition",
                      fontEn === opt.id
                        ? "border-[#b91c1c] bg-[#fef2f2] font-bold text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-white font-medium text-[#334155] hover:border-[#1e3a8a]"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                Bengali Font (বাংলা)
              </div>
              <div className="grid grid-cols-3 gap-1">
                {BN_FONT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFontBn(opt.id)}
                    style={{ fontFamily: opt.cssFamily }}
                    className={cn(
                      "rounded-[3px] border px-1 py-1.5 text-[11px] leading-tight transition",
                      fontBn === opt.id
                        ? "border-[#b91c1c] bg-[#fef2f2] font-bold text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-white font-medium text-[#334155] hover:border-[#1e3a8a]"
                    )}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:hidden">
              <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                Text Size
              </div>
              <div className="flex items-center overflow-hidden rounded-[4px] border border-[#d1d5db]">
                <button
                  type="button"
                  onClick={() => changeFontSize(-1)}
                  className="flex-1 py-1.5 text-[13px] font-semibold text-[#374151] hover:bg-[#f8fafc]"
                >
                  A&minus;
                </button>
                <span className="border-x border-[#e5e7eb] px-3 text-[11.5px] font-semibold tabular-nums text-[#64748b]">
                  {fontSize.toFixed(1)}
                </span>
                <button
                  type="button"
                  onClick={() => changeFontSize(1)}
                  className="flex-1 py-1.5 text-[13px] font-semibold text-[#374151] hover:bg-[#f8fafc]"
                >
                  A+
                </button>
              </div>
            </div>
            <div className="md:hidden">
              <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
                Paper Theme
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "paper", label: "Paper", bg: "bg-[#faf8f3]" },
                    { id: "white", label: "White", bg: "bg-white" },
                    { id: "sepia", label: "Sepia", bg: "bg-[#f3e8d2]" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => updateTheme(t.id)}
                    className={cn(
                      "rounded-[4px] border py-1.5 text-[11.5px] transition",
                      t.bg,
                      theme === t.id
                        ? "border-[#b91c1c] font-semibold text-[#b91c1c]"
                        : "border-[#d1d5db] font-medium text-[#475569]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#f1f5f9] pt-2.5 text-[12px]">
              <span className="font-medium text-[#374151]">Page Flip Sound</span>
              <button
                type="button"
                onClick={toggleSound}
                className={cn(
                  "rounded-[3px] px-2.5 py-0.5 text-[10.5px] font-bold",
                  soundOn
                    ? "bg-[#eff6ff] text-[#1e3a8a]"
                    : "bg-[#f1f5f9] text-[#64748b]"
                )}
              >
                {soundOn ? "ON" : "OFF"}
              </button>
            </div>
            <div className="text-center text-[11px] text-[#64748b] md:hidden">
              Swipe left or right to turn pages
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Modules & Chapters Drawer (outside fullscreen or on smaller screens) */}
      {isOverlayDrawer && props.allModules && (
        <div className="fixed inset-0 z-[90] flex" role="dialog" aria-modal="true" aria-label="Modules and chapters">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"
            onClick={() => setTocOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-[308px] max-w-[88vw] flex-col border-r border-[#e5e7eb] bg-[#f8f9fa] shadow-2xl">
            <div className="flex h-[50px] shrink-0 items-center justify-between border-b border-[#e5e7eb] bg-white px-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#b91c1c]">
                  Contents
                </div>
                <div className="text-[12px] font-semibold text-[#171725]">
                  Modules &amp; Chapters
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                aria-label="Close contents"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              {props.allModules.map((m) => {
                const modChapters = (props.allChapters ?? []).filter(
                  (c) => c.moduleId === m.id
                );
                const isExpanded = expandedModuleSlug === m.slug;
                const isCurrentMod = m.slug === props.moduleSlug;

                return (
                  <div key={m.id} className="border-b border-[#e5e7eb]/80">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedModuleSlug((prev) =>
                          prev === m.slug ? "" : m.slug
                        )
                      }
                      aria-expanded={isExpanded}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left transition hover:bg-white",
                        isCurrentMod ? "text-[#111827]" : "text-[#374151]"
                      )}
                    >
                      <span className="min-w-0 text-[12.5px] font-semibold leading-snug">
                        {m.moduleNumber}. {m.title}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 text-[#64748b] transition-transform duration-150",
                          isExpanded && "rotate-180"
                        )}
                      />
                    </button>

                    {isExpanded && (
                      <div className="bg-white py-1">
                        {modChapters.length === 0 ? (
                          <div className="px-6 py-2 text-[12px] italic text-[#94a3b8]">
                            Coming soon
                          </div>
                        ) : (
                          modChapters.map((c) => {
                            const active =
                              m.slug === props.moduleSlug &&
                              c.slug === activeChapterSlug;
                            const isSameMod = m.slug === props.moduleSlug;
                            const tocLabel =
                              lang === "bn" && isSameMod && supportsBn
                                ? c.bnTitle ??
                                  getBengaliChapter(m.slug, c.slug)?.title ??
                                  c.title
                                : c.title;
                            const isDone = completedSet.has(c.id);
                            if (isSameMod) {
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => {
                                    setTocOpen(false);
                                    jumpToChapterInBook(c.slug);
                                  }}
                                  className={cn(
                                    "flex w-full items-start gap-2 border-l-[3px] px-4 py-2 text-left text-[12.5px] leading-snug transition",
                                    active
                                      ? "border-[#b91c1c] bg-[#fef2f2] font-semibold text-[#b91c1c]"
                                      : "border-transparent text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                                  )}
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#15803d]" aria-label="Completed" />
                                  ) : (
                                    <span className="shrink-0 tabular-nums text-[11px] opacity-70">
                                      {c.chapterNumber}.
                                    </span>
                                  )}
                                  <span>{tocLabel}</span>
                                </button>
                              );
                            }
                            return (
                              <Link
                                key={c.id}
                                href={`/learn/${m.slug}/${c.slug}`}
                                onClick={() => {
                                  setTocOpen(false);
                                  markReopen();
                                }}
                                className={cn(
                                  "flex items-start gap-2 border-l-[3px] px-4 py-2 text-[12.5px] leading-snug transition",
                                  "border-transparent text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                                )}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#15803d]" aria-label="Completed" />
                                ) : (
                                  <span className="shrink-0 tabular-nums text-[11px] opacity-70">
                                    {c.chapterNumber}.
                                  </span>
                                )}
                                <span>{c.title}</span>
                              </Link>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="shrink-0 border-t border-[#e5e7eb] bg-white px-4 py-2.5 text-[11.5px]">
              <Link
                href="/"
                onClick={handleClose}
                className="font-semibold text-[#1e3a8a] hover:underline"
              >
                &larr; All Subjects Overview
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Row: Optional Docked Sidebar (Fullscreen) + Centered Auto-Sized Book Stage */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {isDockedSidebar && props.allModules && (
          <aside className="flex h-full w-[288px] shrink-0 flex-col border-r border-black/10 bg-[#f8f9fa]">
            <div className="flex items-center justify-between border-b border-[#e5e7eb] bg-white px-4 py-2.5">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#b91c1c]">
                  Contents
                </div>
                <div className="text-[12px] font-semibold text-[#171725]">
                  Modules &amp; Chapters
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                aria-label="Hide chapters sidebar"
                title="Hide sidebar"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] text-[#64748b] transition hover:bg-[#f1f5f9] hover:text-[#111827]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-1.5">
              {props.allModules.map((m) => {
                const modChapters = (props.allChapters ?? []).filter(
                  (c) => c.moduleId === m.id
                );
                const isExpanded = expandedModuleSlug === m.slug;
                const isCurrentMod = m.slug === props.moduleSlug;

                return (
                  <div key={m.id} className="border-b border-[#e5e7eb]/80">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedModuleSlug((prev) =>
                          prev === m.slug ? "" : m.slug
                        )
                      }
                      aria-expanded={isExpanded}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left transition hover:bg-white",
                        isCurrentMod ? "text-[#111827]" : "text-[#374151]"
                      )}
                    >
                      <span className="min-w-0 text-[12.5px] font-semibold leading-snug">
                        {m.moduleNumber}. {m.title}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 text-[#64748b] transition-transform duration-150",
                          isExpanded && "rotate-180"
                        )}
                      />
                    </button>

                    {isExpanded && (
                      <div className="bg-white py-1">
                        {modChapters.length === 0 ? (
                          <div className="px-6 py-2 text-[12px] italic text-[#94a3b8]">
                            Coming soon
                          </div>
                        ) : (
                          modChapters.map((c) => {
                            const active =
                              m.slug === props.moduleSlug &&
                              c.slug === activeChapterSlug;
                            const isSameMod = m.slug === props.moduleSlug;
                            const tocLabel =
                              lang === "bn" && isSameMod && supportsBn
                                ? c.bnTitle ??
                                  getBengaliChapter(m.slug, c.slug)?.title ??
                                  c.title
                                : c.title;
                            const isDone = completedSet.has(c.id);
                            if (isSameMod) {
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => jumpToChapterInBook(c.slug)}
                                  className={cn(
                                    "flex w-full items-start gap-2 border-l-[3px] px-4 py-2 text-left text-[12.5px] leading-snug transition",
                                    active
                                      ? "border-[#b91c1c] bg-[#fef2f2] font-semibold text-[#b91c1c]"
                                      : "border-transparent text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                                  )}
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#15803d]" aria-label="Completed" />
                                  ) : (
                                    <span className="shrink-0 tabular-nums text-[11px] opacity-70">
                                      {c.chapterNumber}.
                                    </span>
                                  )}
                                  <span>{tocLabel}</span>
                                </button>
                              );
                            }
                            return (
                              <Link
                                key={c.id}
                                href={`/learn/${m.slug}/${c.slug}`}
                                onClick={() => {
                                  markReopen();
                                }}
                                className={cn(
                                  "flex items-start gap-2 border-l-[3px] px-4 py-2 text-[12.5px] leading-snug transition",
                                  "border-transparent text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                                )}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#15803d]" aria-label="Completed" />
                                ) : (
                                  <span className="shrink-0 tabular-nums text-[11px] opacity-70">
                                    {c.chapterNumber}.
                                  </span>
                                )}
                                <span>{c.title}</span>
                              </Link>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="shrink-0 border-t border-[#e5e7eb] bg-white px-4 py-2.5 text-[11.5px]">
              <Link
                href="/"
                onClick={handleClose}
                className="font-semibold text-[#1e3a8a] hover:underline"
              >
                &larr; All Subjects Overview
              </Link>
            </div>
          </aside>
        )}

      {/* Full-Height Centered Book Stage (tighter padding on phones for full-width pages) */}
      <div
        ref={stageRef}
        className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden px-1 py-1.5 sm:px-6 sm:pb-11 sm:pt-4"
      >
        {/* Keep outer book spread frame + realistic open-book skeleton visible during init/fullscreen reflow */}
        <div
          className="relative mx-auto flex shrink-0 items-center justify-center shadow-[0_18px_38px_rgba(15,23,42,0.18)]"
          style={{
            width: `${bookBox.w}px`,
            height: `${bookBox.h}px`,
            backgroundColor:
              theme === "sepia"
                ? "#f8f1e1"
                : theme === "paper"
                  ? "#faf8f3"
                  : "#ffffff",
          }}
        >
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-20 flex overflow-hidden border transition-opacity duration-150",
              theme === "sepia"
                ? "border-[#e2d3b3] bg-[#f8f1e1]"
                : theme === "paper"
                  ? "border-[#e5e1d5] bg-[#faf8f3]"
                  : "border-[#e2e8f0] bg-white",
              !flowPages || !bookReady || isReflowing
                ? "opacity-100"
                : "opacity-0"
            )}
          >
            {(bookBox.w >= 780 ? [0, 1] : [0]).map((side) => (
              <div
                key={side}
                className={cn(
                  "flex h-full flex-1 flex-col justify-between p-5 sm:p-8",
                  side === 0 && bookBox.w >= 780
                    ? "border-r border-[#cbd5e1]/80 shadow-[inset_-12px_0_18px_-14px_rgba(15,23,42,0.18)]"
                    : side === 1
                      ? "shadow-[inset_12px_0_18px_-14px_rgba(15,23,42,0.14)]"
                      : ""
                )}
              >
                <div className="space-y-4 animate-pulse">
                  {/* Running header bar */}
                  <div className="flex items-center justify-between border-b border-[#cbd5e1]/60 pb-2">
                    <div className="h-2.5 w-32 rounded bg-[#cbd5e1]/60" />
                    <div className="h-2.5 w-16 rounded bg-[#cbd5e1]/50" />
                  </div>
                  {/* Chapter / section heading */}
                  <div className="space-y-2 pt-2">
                    <div className="h-5 w-3/4 rounded bg-[#1e3a8a]/15" />
                    <div className="h-3 w-full rounded bg-[#cbd5e1]/55" />
                    <div className="h-3 w-5/6 rounded bg-[#cbd5e1]/45" />
                  </div>
                  {/* Note lines */}
                  <div className="space-y-2.5 pt-3">
                    <div className="h-2.5 w-11/12 rounded bg-[#cbd5e1]/45" />
                    <div className="h-2.5 w-4/5 rounded bg-[#cbd5e1]/45" />
                    <div className="h-2.5 w-full rounded bg-[#cbd5e1]/40" />
                    <div className="h-2.5 w-3/4 rounded bg-[#cbd5e1]/45" />
                    <div className="h-2.5 w-10/12 rounded bg-[#cbd5e1]/40" />
                    <div className="h-2.5 w-2/3 rounded bg-[#cbd5e1]/45" />
                  </div>
                  {/* Subtle callout box skeleton */}
                  <div className="mt-4 h-20 w-full rounded-[4px] border border-[#cbd5e1]/50 bg-[#f1f5f9]/70" />
                  <div className="space-y-2.5 pt-2">
                    <div className="h-2.5 w-5/6 rounded bg-[#cbd5e1]/40" />
                    <div className="h-2.5 w-11/12 rounded bg-[#cbd5e1]/45" />
                    <div className="h-2.5 w-3/5 rounded bg-[#cbd5e1]/40" />
                  </div>
                </div>
                {/* Footer folio skeleton */}
                <div className="flex items-center justify-between border-t border-[#cbd5e1]/60 pt-2 animate-pulse">
                  <div className="h-2 w-14 rounded bg-[#cbd5e1]/50" />
                  <div className="h-2 w-6 rounded bg-[#cbd5e1]/50" />
                </div>
              </div>
            ))}
          </div>
          <div
            key={pageInstanceKey}
            ref={bookRootRef}
            className="h-full w-full"
            style={{
              visibility: flowPages && bookReady && !isReflowing ? "visible" : "hidden",
            }}
          >
            {pages.map((page, idx) => {
              const isCover =
                page.kind === "front-cover" || page.kind === "back-cover";

              if (isCover) {
                return (
                  <div
                    key={idx}
                    data-density="hard"
                    className={cn(
                      "ir-stf-page",
                      page.kind === "front-cover"
                        ? "ir-stf-cover-front"
                        : "ir-stf-cover-back"
                    )}
                    onMouseDown={stopForInteractive}
                    onPointerDown={stopForInteractive}
                    onTouchStart={stopForInteractive}
                  >
                    {renderPageContent(page)}
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  data-density="soft"
                  className="ir-stf-page"
                  style={{ "--nb-fs": `${fontSize}px` } as React.CSSProperties}
                >
                  <div className="ir-book-inner-pad flex h-full flex-col overflow-hidden pb-2.5 pt-3 sm:pb-3.5 sm:pt-5">
                    {/* Running Header */}
                    <div
                      className="mb-3 flex shrink-0 items-center justify-between gap-3 border-b pb-1.5 text-[10px] font-bold uppercase tracking-[0.07em]"
                      style={{
                        borderColor: "var(--ir-rule)",
                        color: "var(--ir-muted)",
                      }}
                    >
                      <span className="truncate">{page.headLeft}</span>
                      <span className="shrink-0">{page.headRight}</span>
                    </div>

                    {/* Clean zero-scroll book page body (overflow-hidden — content flows to next page!) */}
                    <div
                      className="ir-book-page-scroll min-h-0 flex-1 overflow-hidden select-text"
                      data-book-chapter-id={
                        props.allChapters?.find((c) => c.slug === page.chapterSlug)?.id ??
                        activeBookChapterId ??
                        ""
                      }
                      onClick={stopForInteractive}
                      onMouseDown={stopForInteractive}
                      onMouseUp={stopForInteractive}
                      onPointerDown={stopForInteractive}
                      onPointerUp={stopForInteractive}
                      onTouchStart={stopForInteractive}
                      onTouchEnd={stopForInteractive}
                    >
                      {renderPageContent(page)}
                    </div>

                    {/* Bottom Folio */}
                    <div
                      className="mt-2 flex shrink-0 items-center justify-between border-t pt-1.5 text-[11px] tabular-nums"
                      style={{
                        borderColor: "var(--ir-rule)",
                        color: "var(--ir-muted)",
                      }}
                    >
                      <span>ExamNotes</span>
                      <span>{page.folio}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Floating Prev / Next Pill tucked neatly at bottom margin */}
        <BookHighlightsOverlay
          bookRootRef={bookRootRef}
          activeChapterId={
            props.allChapters?.find((c) => c.slug === activeChapterSlug)?.id ??
            activeBookChapterId
          }
          lang={supportsBn ? lang : "en"}
          renderKey={`${pageInstanceKey}-${pages.length}-${currentPage}-${fontSize}-${fontEn}-${fontBn}-${supportsBn ? lang : "en"}`}
          onFlipPrev={flipPrev}
          onFlipNext={flipNext}
          onJumpToHighlight={jumpToHighlightInBook}
          listOpen={hlListOpen}
          onCloseList={() => setHlListOpen(false)}
          onCountChange={setHlCount}
        />
        <div className="pointer-events-auto absolute bottom-1.5 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-[#d6d3d1] bg-white/95 px-1 py-0.5 shadow-md backdrop-blur sm:flex">
          <button
            type="button"
            onClick={flipPrev}
            disabled={isAtStart}
            aria-label="Previous page"
            title="Previous page (←)"
            className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold text-[#1f2937] transition hover:bg-[#fef2f2] hover:text-[#b91c1c] disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>
          <span className="h-3.5 w-px bg-[#e5e7eb]" />
          <button
            type="button"
            onClick={flipNext}
            disabled={isAtEnd}
            aria-label="Next page"
            title="Next page (→)"
            className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold text-[#1f2937] transition hover:bg-[#fef2f2] hover:text-[#b91c1c] disabled:pointer-events-none disabled:opacity-30"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      </div>

      {/* Mobile Thumb-Zone Bottom Bar (never overlaps page text on phones) */}
      <footer className="flex h-[46px] shrink-0 items-center justify-between border-t border-black/10 bg-white px-3 sm:hidden">
        <button
          type="button"
          onClick={flipPrev}
          disabled={isAtStart}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#d6d3d1] px-3 text-[12px] font-semibold text-[#1f2937] transition hover:border-[#b91c1c] hover:text-[#b91c1c] disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Prev</span>
        </button>
        <span className="text-[11.5px] font-semibold tabular-nums text-[#475569]">
          {currentPage + 1} / {pages.length}
        </span>
        <button
          type="button"
          onClick={flipNext}
          disabled={isAtEnd}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#d6d3d1] px-3 text-[12px] font-semibold text-[#1f2937] transition hover:border-[#b91c1c] hover:text-[#b91c1c] disabled:pointer-events-none disabled:opacity-35"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </footer>
    </div>
  );
}

interface LearnBookContextValue {
  open: boolean;
  openBook: (props: LearnBookReaderProps) => void;
  syncChapter: (props: LearnBookReaderProps) => void;
  closeBook: () => void;
}

const LearnBookContext = createContext<LearnBookContextValue | null>(null);

/**
 * Persistent Book Mode provider mounted in app/learn/[moduleSlug]/layout.tsx.
 * Keeps the Book Reader overlay mounted across chapter switches so the website
 * header and Suspense skeleton NEVER flash between chapters!
 */
export function LearnBookProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [chapterProps, setChapterProps] = useState<LearnBookReaderProps | null>(null);

  const openBook = useCallback((next: LearnBookReaderProps) => {
    setChapterProps(next);
    setOpen(true);
  }, []);

  const syncChapter = useCallback((next: LearnBookReaderProps) => {
    setChapterProps((prev) => {
      if (
        prev &&
        prev.moduleSlug === next.moduleSlug &&
        prev.chapterSlug === next.chapterSlug &&
        prev.contentHtml === next.contentHtml
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  const closeBook = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(
    () => ({ open, openBook, syncChapter, closeBook }),
    [open, openBook, syncChapter, closeBook]
  );

  return (
    <LearnBookContext.Provider value={value}>
      {children}
      {open &&
        chapterProps &&
        typeof document !== "undefined" &&
        createPortal(
          <BookReaderOverlay
            key={chapterProps.moduleSlug}
            props={chapterProps}
            onClose={closeBook}
          />,
          document.body
        )}
    </LearnBookContext.Provider>
  );
}

export function LearnBookReaderTrigger(props: LearnBookReaderProps) {
  const ctx = useContext(LearnBookContext);
  const [localOpen, setLocalOpen] = useState(false);

  // When inside LearnBookProvider, keep active book updated seamlessly as chapters switch
  useEffect(() => {
    if (!ctx) return;
    if (ctx.open) {
      ctx.syncChapter(props);
      return;
    }
    try {
      if (window.sessionStorage.getItem(REOPEN_KEY) === "1") {
        const raf = window.requestAnimationFrame(() => {
          try {
            window.sessionStorage.removeItem(REOPEN_KEY);
          } catch {
            // Ignore storage restrictions
          }
          ctx.openBook(props);
        });
        return () => window.cancelAnimationFrame(raf);
      }
    } catch {
      // Ignore storage restrictions
    }
    return undefined;
  }, [ctx, props]);

  // Fallback for standalone usage outside LearnBookProvider
  useEffect(() => {
    if (ctx) return;
    try {
      if (window.sessionStorage.getItem(REOPEN_KEY) === "1") {
        const raf = window.requestAnimationFrame(() => {
          try {
            window.sessionStorage.removeItem(REOPEN_KEY);
          } catch {
            // Ignore storage restrictions
          }
          setLocalOpen(true);
        });
        return () => window.cancelAnimationFrame(raf);
      }
    } catch {
      // Ignore storage restrictions
    }
    return undefined;
  }, [ctx, props.chapterSlug]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (ctx) ctx.openBook(props);
          else setLocalOpen(true);
        }}
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[3px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#334155] transition hover:border-[#b91c1c] hover:text-[#b91c1c] sm:px-3"
      >
        <BookOpen className="h-3.5 w-3.5" />
        <span className="sm:hidden">Book</span>
        <span className="hidden sm:inline">Read as Book</span>
      </button>

      {!ctx &&
        localOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <BookReaderOverlay
            key={`${props.moduleSlug}/${props.chapterSlug}`}
            props={props}
            onClose={() => setLocalOpen(false)}
          />,
          document.body
        )}
    </>
  );
}
