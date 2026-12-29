"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { PageFlip } from "page-flip";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  List,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { LearnChapterBody } from "@/components/LearnChapterBody";
import { LearnQuiz } from "@/components/LearnQuiz";
import { LearnChapterCoverGraphic } from "@/components/LearnVisuals";
import {
  compileBlocksToPageHtml,
  estimateTokenHeight,
  splitChapterHtmlIntoBookSections,
  splitHtmlIntoFlowBlocks,
  type BookFlowBlock,
} from "@/lib/learn-book-pages";
import type { LearnQuizItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type ReaderTheme = "paper" | "white" | "sepia";

const PREFS_KEY = "ir_book_reader_prefs_v1";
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
}

export interface LearnBookReaderProps {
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
  prevChapter: BookNavRef | null;
  nextChapter: BookNavRef | null;
  allModules?: BookCatalogModule[];
  allChapters?: BookCatalogChapter[];
}

interface BookPageModel {
  headLeft: string;
  headRight: string;
  folio: number | null;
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

function calcInitialBookBox(
  fullscreen: boolean,
  dockedSidebar: boolean
): { w: number; h: number } {
  if (typeof window === "undefined") return { w: 960, h: 570 };
  const sidebarW = dockedSidebar ? 288 : 0;
  const availW = Math.max(260, window.innerWidth - sidebarW - 48);
  const availH = Math.max(320, window.innerHeight - 50 - 40);
  const ratio = 640 / 760;
  if (availW < 720) {
    let h = Math.min(availH, 760);
    let w = h * ratio;
    if (w > availW) {
      w = availW;
      h = w / ratio;
    }
    return { w: Math.floor(w), h: Math.floor(h) };
  }
  const capPageH = fullscreen ? 940 : 800;
  let pageH = Math.min(availH, capPageH);
  let pageW = pageH * ratio;
  if (pageW * 2 > availW) {
    pageW = availW / 2;
    pageH = pageW / ratio;
  }
  return { w: Math.floor(pageW * 2), h: Math.floor(pageH) };
}

function stopForInteractive(e: React.SyntheticEvent) {
  const target = e.target as HTMLElement | null;
  if (target?.closest("button, a, input, label, select, textarea, table")) {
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
          parsed.fontSize >= 12 &&
          parsed.fontSize <= 19
        ) {
          return parsed.fontSize;
        }
      }
    } catch {}
    return 14.5;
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
    return calcInitialBookBox(fs, docked);
  });
  const [flowPages, setFlowPages] = useState<{
    key: string;
    items: Array<{ label: string; html: string }>;
  } | null>(null);
  const currentPageRef = useRef(0);
  const pageCountRef = useRef(0);
  const savedRatioRef = useRef<number | null>(null);

  const isDockedSidebar =
    isFullscreen &&
    isDesktop &&
    tocOpen &&
    Boolean(props.allModules && props.allModules.length > 0);
  const isOverlayDrawer =
    tocOpen &&
    !(isFullscreen && isDesktop) &&
    Boolean(props.allModules && props.allModules.length > 0);

  const bookRootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundOnRef = useRef(soundOn);
  const wheelLockRef = useRef(0);
  const onCloseRef = useRef(onClose);
  const tocOpenRef = useRef(tocOpen);
  const isDockedRef = useRef(isDockedSidebar);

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

  // Measure atomic HTML blocks in an offscreen clone at exact live page width & font size
  // and pack strictly to page height so there are ZERO inner vertical scrollbars!
  useEffect(() => {
    const runMeasure = () => {
      const blocks = splitHtmlIntoFlowBlocks(props.contentHtml);
      if (blocks.length === 0) {
        setFlowPages({ key: `${props.chapterSlug}-0`, items: [] });
        return;
      }

      const isSingle = bookBox.w < 720;
      const pageW = isSingle ? bookBox.w : bookBox.w / 2;
      const horizPad = isSingle ? 40 : 64; // px-5 vs sm:px-8
      const innerW = Math.max(200, Math.floor(pageW - horizPad - 4));
      // Vertical chrome: top pad (24) + running header (32) + bottom folio (30) + bottom pad (14) + safety (18)
      const maxH = Math.max(220, Math.floor(bookBox.h - 118));

      const measurer = document.createElement("div");
      measurer.className = "ir-book-prose rich-prose";
      measurer.style.position = "fixed";
      measurer.style.left = "-99999px";
      measurer.style.top = "0";
      measurer.style.width = `${innerW}px`;
      measurer.style.fontSize = `${fontSize}px`;
      measurer.style.lineHeight = "1.66";
      measurer.style.visibility = "hidden";
      measurer.style.pointerEvents = "none";
      measurer.style.boxSizing = "border-box";
      document.body.appendChild(measurer);

      const heights: number[] = [];
      const tableHeadHeights = new Map<number, number>();

      try {
        for (const b of blocks) {
          if (b.kind === "token" && b.tokenType && b.tokenId) {
            heights.push(estimateTokenHeight(b.tokenType, b.tokenId, innerW));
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
          // Include subtle vertical margin cushion for inter-block spacing
          heights.push(measurer.getBoundingClientRect().height + 8);
        }
      } finally {
        measurer.remove();
      }

      // Greedy exact-height packing with keepWithNext + table row merging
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

      const marginalHeight = (idx: number, prevBlock: BookFlowBlock | undefined): number => {
        const b = blocks[idx];
        if (
          b.tableGroupId &&
          prevBlock?.tableGroupId === b.tableGroupId
        ) {
          // Same table continuing on the same page: <thead> is already counted!
          const theadH = tableHeadHeights.get(b.tableGroupId) ?? 34;
          return Math.max(20, heights[idx] - theadH - 8);
        }
        return heights[idx];
      };

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const prev = curBlocks[curBlocks.length - 1];
        const addH = marginalHeight(i, prev);

        // Keep headings / table captions glued with the very next block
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

      // Remember proportional reading position before re-paginating on resize/font change
      if (pageCountRef.current > 2 && currentPageRef.current > 1) {
        savedRatioRef.current =
          currentPageRef.current / (pageCountRef.current - 1);
      }

      const nextKey = `${props.chapterSlug}-${bookBox.w}x${bookBox.h}-f${fontSize}-p${packed.length}`;
      setFlowPages((prev) => (prev?.key === nextKey ? prev : { key: nextKey, items: packed }));
    };

    // Measure synchronously on next frame (0ms delay after chapter opens — no double mount!)
    const raf = window.requestAnimationFrame(runMeasure);
    return () => window.cancelAnimationFrame(raf);
  }, [props.contentHtml, props.chapterSlug, bookBox.w, bookBox.h, fontSize]);

  const pages = useMemo<BookPageModel[]>(() => {
    const out: BookPageModel[] = [];
    const modShort = `Module ${props.moduleNumber} · ${props.moduleTitle}`;

    // Page 0: Hardcover Front Cover (solo right page with showCover: true)
    out.push({
      headLeft: modShort,
      headRight: `Chapter ${props.chapterNumber}`,
      folio: null,
      kind: "front-cover",
    });

    // Inside Title Page (Page 1 interior)
    out.push({
      headLeft: modShort,
      headRight: `Chapter ${props.chapterNumber}`,
      folio: 1,
      kind: "title",
    });

    const contentChunks =
      flowPages?.items ?? splitChapterHtmlIntoBookSections(props.contentHtml);
    contentChunks.forEach((sec, idx) => {
      out.push({
        headLeft: idx % 2 === 0 ? props.chapterTitle : modShort,
        headRight: sec.label,
        folio: out.length,
        kind: "section",
        sectionHtml: sec.html,
      });
    });

    if (props.keyTakeaways.length > 0) {
      out.push({
        headLeft: modShort,
        headRight: "Key Takeaways",
        folio: out.length,
        kind: "takeaways",
      });
    }

    if (props.quiz.length > 0) {
      out.push({
        headLeft: props.chapterTitle,
        headRight: "Quick Quiz",
        folio: out.length,
        kind: "quiz",
      });
    }

    // Closing interior page with Next/Prev Chapter actions
    out.push({
      headLeft: modShort,
      headRight: "End of Chapter",
      folio: out.length,
      kind: "end",
    });

    // Ensure total page count including Back Cover is EVEN so every interior spread pairs cleanly
    if (out.length % 2 === 0) {
      out.push({
        headLeft: props.chapterTitle,
        headRight: "Reader Notes",
        folio: out.length,
        kind: "endleaf",
      });
    }

    // Final page: Hardcover Back Cover (solo left page)
    out.push({
      headLeft: "InvestingRadar",
      headRight: `Module ${props.moduleNumber}`,
      folio: null,
      kind: "back-cover",
    });

    return out;
  }, [props, flowPages]);

  const pageInstanceKey = flowPages?.key ?? `${props.chapterSlug}-init`;

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    pageCountRef.current = pages.length;
  }, [pages.length]);

  const flipPrev = useCallback(() => {
    pfRef.current?.flipPrev("bottom");
  }, []);

  const flipNext = useCallback(() => {
    pfRef.current?.flipNext("bottom");
  }, []);

  // Exact viewport-fitted book dimensions locked to StPageFlip's exact 640:760 aspect ratio
  // so rendered height NEVER exceeds the container (zero bottom clipping) + equal top/bottom padding.
  const computeBookBox = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const isPhone = stage.clientWidth < 640;
    const availW = Math.max(260, stage.clientWidth - (isPhone ? 20 : 48));
    // stage uses symmetrical py-3 on phones (24px) and py-5 on desktop (40px)
    const availH = Math.max(320, stage.clientHeight - (isPhone ? 24 : 40));
    const portrait = availW < 720;
    const PAGE_W = 640;
    const PAGE_H = 760;
    const ratio = PAGE_W / PAGE_H;

    if (portrait) {
      if (isPhone) {
        // Fill mobile screen comfortably while keeping crisp card edges
        setBookBox({ w: Math.floor(availW), h: Math.floor(Math.min(availH, 760)) });
        return;
      }
      let h = Math.min(availH, 760);
      let w = h * ratio;
      if (w > availW) {
        w = availW;
        h = w / ratio;
      }
      setBookBox({ w: Math.floor(w), h: Math.floor(h) });
      return;
    }

    const capPageH = isFullscreen ? 940 : 800;
    let pageH = Math.min(availH, capPageH);
    let pageW = pageH * ratio;

    if (pageW * 2 > availW) {
      pageW = availW / 2;
      pageH = pageW / ratio;
    }

    setBookBox({
      w: Math.floor(pageW * 2),
      h: Math.floor(pageH),
    });
  }, [isFullscreen]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(computeBookBox);
    const onResize = () => computeBookBox();
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [computeBookBox, isDockedSidebar, isDesktop]);

  // Initialize StPageFlip ONCE per paginated layout (wait for flowPages so zero double-mount shake!)
  useEffect(() => {
    if (!flowPages) return;
    const root = bookRootRef.current;
    if (!root) return;

    const pageNodes = Array.from(
      root.querySelectorAll<HTMLElement>(".ir-stf-page")
    );
    if (pageNodes.length === 0) return;

    // When switching chapters inside Book Mode, open directly on the 1st readable spread (index 1);
    // when re-paginating on resize/font change, restore the user's approximate reading position.
    let startPage = 0;
    try {
      if (window.sessionStorage.getItem(START_FIRST_KEY) === "1" && pageNodes.length > 1) {
        startPage = 1;
      } else if (savedRatioRef.current !== null && pageNodes.length > 2) {
        const approx = Math.round(savedRatioRef.current * (pageNodes.length - 1));
        startPage = Math.max(0, Math.min(pageNodes.length - 1, approx));
        savedRatioRef.current = null;
      }
    } catch {
      // Ignore storage restrictions
    }

    const pf = new PageFlip(root, {
      startPage,
      width: 640,
      height: 760,
      size: "stretch",
      minWidth: 260,
      maxWidth: 900,
      minHeight: 320,
      maxHeight: 1000,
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
      setCurrentPage(pf.getCurrentPageIndex());
      setOrientation(pf.getOrientation());
      // Clear flag only after StPageFlip confirms initialization (Strict-Mode safe)
      if (startPage === 1) {
        try {
          window.sessionStorage.removeItem(START_FIRST_KEY);
        } catch {
          // Ignore storage restrictions
        }
      }
    });

    pf.on("flip", (e) => {
      const idx = typeof e.data === "number" ? e.data : pf.getCurrentPageIndex();
      setCurrentPage(idx);
      playPaperFlipSound(audioCtxRef, soundOnRef.current);
    });

    pf.on("changeOrientation", (e) => {
      if (e.data === "portrait" || e.data === "landscape") {
        setOrientation(e.data);
      }
    });

    pfRef.current = pf;

    return () => {
      try {
        pf.clear();
        pf.getUI()?.destroy();
      } catch {
        // Ignore cleanup edge cases
      }
      pfRef.current = null;
    };
  }, [pageInstanceKey, flowPages]);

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
    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      // Auto-open fixed Chapters sidebar when entering fullscreen on desktop
      if (active && window.innerWidth >= 1024) {
        setTocOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    // Do NOT exitFullscreen() on unmount so chapter switches stay in fullscreen!
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [handleClose]);

  const toggleFullscreen = useCallback(async () => {
    try {
      // Request fullscreen on documentElement so Next.js chapter switches stay in fullscreen!
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  }, []);

  // Recalculate & recenter StPageFlip directly (no synthetic resize event feedback loop!)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      pfRef.current?.update();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [bookBox.w, bookBox.h]);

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
    const next = Math.min(18, Math.max(12, Number((fontSize + delta).toFixed(1))));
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-investingradar.png"
                alt="InvestingRadar"
                className="h-5 w-auto sm:h-6"
              />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6b7280]">
                Learn Edition
              </span>
            </div>

            <div className="my-auto py-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b91c1c]">
                Module {props.moduleNumber} &middot; {props.moduleTitle}
              </div>
              <div className="mt-4 font-serif text-[52px] font-semibold leading-none tabular-nums text-[#b91c1c]/90 sm:text-[64px]">
                {String(props.chapterNumber).padStart(2, "0")}
              </div>
              <div className="my-4 h-[2px] w-14 bg-[#171725]" />
              <h1 className="font-serif text-[28px] font-semibold leading-[1.15] text-[#111827] sm:text-[34px]">
                {props.chapterTitle}
              </h1>
              <p className="mt-3 max-w-[380px] text-[13.5px] leading-relaxed text-[#4b5563]">
                {props.summary}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#d6d0c4] pt-3 text-[11px] text-[#6b7280]">
              <span>investingradar.in</span>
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-investingradar-dark.svg"
              alt="InvestingRadar"
              className="h-5 w-auto sm:h-6"
            />
          </div>

          <div className="my-auto py-6">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/75">
              Module {props.moduleNumber} &middot; {props.moduleLevel}
            </div>
            <h3 className="mt-2 font-serif text-[26px] font-semibold leading-tight text-white">
              {props.moduleTitle}
            </h3>
            <p className="mt-3 max-w-[340px] text-[13.5px] leading-relaxed text-white/80">
              Clear, story-driven stock market education built for Indian
              investors — covering fundamentals, market mechanics, and real
              illustrations.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {props.nextChapter ? (
                <Link
                  href={`/learn/${props.moduleSlug}/${props.nextChapter.slug}`}
                  onClick={markReopen}
                  className="inline-flex items-center gap-1.5 rounded-[3px] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#991b1b] transition hover:bg-[#fef2f2]"
                >
                  <span>Next: Ch. {props.nextChapter.chapterNumber}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <Link
                  href={`/learn/${props.moduleSlug}`}
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 rounded-[3px] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#991b1b] transition hover:bg-[#fef2f2]"
                >
                  <span>All Chapters</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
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
            Educational content only — not personalized investment advice.
            <div className="mt-1 font-semibold text-white/85">
              investingradar.in/learn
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
              Chapter {props.chapterNumber} &middot; {props.moduleLevel}
            </div>
            <h2
              className="mt-2 font-serif text-[27px] font-semibold leading-[1.18] sm:text-[31px]"
              style={{ color: "var(--ir-ink-strong)" }}
            >
              {props.chapterTitle}
            </h2>
            <p
              className="mt-3 text-[14.5px] leading-relaxed"
              style={{ color: "var(--ir-muted)" }}
            >
              {props.summary}
            </p>

            {/* Show FULL uncropped cover graphic when NOT already embedded inside chapter HTML */}
            {!htmlHasCustomCover && (
              <div className="mt-4 w-full overflow-hidden rounded-[2px] border border-black/10 bg-white">
                {props.customCoverPath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={props.customCoverPath}
                    alt={props.chapterTitle}
                    className="block h-auto w-full object-contain"
                  />
                ) : (
                  <div className="w-full [&>figure]:m-0 [&>figure]:border-0 [&_img]:block [&_img]:h-auto [&_img]:w-full [&_img]:object-contain">
                    <LearnChapterCoverGraphic
                      moduleSlug={props.moduleSlug}
                      chapterSlug={props.chapterSlug}
                      title={props.chapterTitle}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-2.5 border-t pt-3 text-[11.5px]"
            style={{ borderColor: "var(--ir-rule)", color: "var(--ir-muted)" }}
          >
            <span>{props.readTimeMinutes} min read</span>
            <span>&middot;</span>
            <span>Updated {props.updatedLabel}</span>
            <span>&middot;</span>
            <span>{props.quiz.length} quiz questions</span>
          </div>
        </div>
      );
    }

    if (page.kind === "section" && page.sectionHtml) {
      return (
        <div
          className="ir-book-prose rich-prose"
          style={{ fontSize: `${fontSize}px`, lineHeight: 1.68 }}
        >
          <LearnChapterBody html={page.sectionHtml} />
        </div>
      );
    }

    if (page.kind === "takeaways") {
      return (
        <div
          className="border-t-2 pt-3"
          style={{ borderColor: "var(--ir-accent)" }}
        >
          <div
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em]"
            style={{ color: "var(--ir-accent)" }}
          >
            Key Takeaways
          </div>
          <ol className="divide-y" style={{ borderColor: "var(--ir-rule)" }}>
            {props.keyTakeaways.map((pt, i) => (
              <li
                key={i}
                className="flex items-baseline gap-3 py-2.5 text-[13.5px] leading-relaxed"
                style={{
                  borderColor: "var(--ir-rule)",
                  color: "var(--ir-ink)",
                }}
              >
                <span
                  className="min-w-[22px] shrink-0 font-serif text-[13px] font-bold tabular-nums"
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
      return (
        <div className="[&>section]:mt-0 [&>section]:border-0 [&>section]:bg-transparent [&>section]:p-0">
          <LearnQuiz items={props.quiz} />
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
            &ldquo;The stock market is a device for transferring money from the
            impatient to the patient.&rdquo;
          </div>
          <div
            className="mt-2 text-[11px] font-bold uppercase tracking-[0.1em]"
            style={{ color: "var(--ir-muted)" }}
          >
            &mdash; Warren Buffett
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
          End of Chapter {props.chapterNumber}
        </div>
        <h3
          className="mt-2 font-serif text-[23px] font-semibold leading-snug"
          style={{ color: "var(--ir-ink-strong)" }}
        >
          {props.chapterTitle}
        </h3>
        <div className="mt-6 flex w-full max-w-[240px] flex-col gap-2.5">
          {props.nextChapter ? (
            <Link
              href={`/learn/${props.moduleSlug}/${props.nextChapter.slug}`}
              onClick={markReopen}
              className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#b91c1c] px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-[#991b1b]"
            >
              <span>Next: Ch. {props.nextChapter.chapterNumber}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <Link
              href={`/learn/${props.moduleSlug}`}
              onClick={handleClose}
              className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#b91c1c] px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-[#991b1b]"
            >
              <span>Back to Module {props.moduleNumber}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {props.prevChapter && (
            <Link
              href={`/learn/${props.moduleSlug}/${props.prevChapter.slug}`}
              onClick={markReopen}
              className="inline-flex items-center justify-center gap-2 rounded-[3px] border px-4 py-2 text-[12.5px] font-medium transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
              style={{
                borderColor: "var(--ir-rule)",
                color: "var(--ir-ink)",
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Prev: Ch. {props.prevChapter.chapterNumber}</span>
            </Link>
          )}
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
            Ch. {props.chapterNumber}: {props.chapterTitle}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 text-[12px] sm:gap-2">
          <span className="hidden rounded-[3px] bg-[#f8fafc] px-2 py-1 text-[11.5px] font-semibold tabular-nums text-[#334155] border border-[#e5e7eb] sm:inline">
            {pageLabel}
          </span>

          {/* Mobile/Tablet Aa Settings Trigger */}
          <button
            type="button"
            onClick={() => setAaMenuOpen((o) => !o)}
            aria-expanded={aaMenuOpen}
            aria-label="Reading settings"
            title="Font & paper theme"
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-[3px] border px-2.5 text-[12px] font-bold transition md:hidden",
              aaMenuOpen
                ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                : "border-[#d1d5db] bg-white text-[#374151]"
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

          <button
            type="button"
            onClick={toggleSound}
            className={cn(
              "inline-flex items-center gap-1 rounded-[3px] border px-2.5 py-1 font-semibold transition",
              soundOn
                ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a]"
                : "border-[#d1d5db] bg-white text-[#64748b]"
            )}
            title="Toggle page flip sound"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundOn ? "Sound" : "Muted"}
            </span>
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

      {/* Mobile/Tablet Aa Settings Popover */}
      {aaMenuOpen && (
        <div className="fixed inset-0 z-[85] md:hidden" onClick={() => setAaMenuOpen(false)}>
          <div
            className="absolute right-2.5 top-[52px] w-[240px] rounded-[6px] border border-[#e5e7eb] bg-white p-3.5 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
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
            <div>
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
            <div className="text-center text-[11px] text-[#64748b]">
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
                              c.slug === props.chapterSlug;
                            return (
                              <Link
                                key={c.id}
                                href={`/learn/${m.slug}/${c.slug}`}
                                onClick={() => {
                                  setTocOpen(false);
                                  if (!active) markReopen();
                                }}
                                className={cn(
                                  "flex items-baseline gap-2 border-l-[3px] px-4 py-2 text-[12.5px] leading-snug transition",
                                  active
                                    ? "border-[#b91c1c] bg-[#fef2f2] font-semibold text-[#b91c1c]"
                                    : "border-transparent text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                                )}
                              >
                                <span className="shrink-0 tabular-nums text-[11px] opacity-70">
                                  {c.chapterNumber}.
                                </span>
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
                href="/learn"
                onClick={handleClose}
                className="font-semibold text-[#1e3a8a] hover:underline"
              >
                &larr; All Modules Overview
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
                              c.slug === props.chapterSlug;
                            return (
                              <Link
                                key={c.id}
                                href={`/learn/${m.slug}/${c.slug}`}
                                onClick={() => {
                                  if (!active) markReopen();
                                }}
                                className={cn(
                                  "flex items-baseline gap-2 border-l-[3px] px-4 py-2 text-[12.5px] leading-snug transition",
                                  active
                                    ? "border-[#b91c1c] bg-[#fef2f2] font-semibold text-[#b91c1c]"
                                    : "border-transparent text-[#334155] hover:bg-[#f8fafc] hover:text-[#b91c1c]"
                                )}
                              >
                                <span className="shrink-0 tabular-nums text-[11px] opacity-70">
                                  {c.chapterNumber}.
                                </span>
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
                href="/learn"
                onClick={handleClose}
                className="font-semibold text-[#1e3a8a] hover:underline"
              >
                &larr; All Modules Overview
              </Link>
            </div>
          </aside>
        )}

      {/* Full-Height Centered Book Stage (tighter padding on phones for full-width pages) */}
      <div
        ref={stageRef}
        className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden px-2.5 py-3 sm:px-6 sm:py-5"
      >
        <div
          className="relative mx-auto flex shrink-0 items-center justify-center shadow-[0_18px_38px_rgba(15,23,42,0.18)]"
          style={{
            width: `${bookBox.w}px`,
            height: `${bookBox.h}px`,
            opacity: flowPages ? 1 : 0,
          }}
        >
          <div
            key={pageInstanceKey}
            ref={bookRootRef}
            className="h-full w-full"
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
                >
                  <div className="flex h-full flex-col overflow-hidden px-4 pb-3 pt-4 sm:px-8 sm:pb-3.5 sm:pt-6">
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
                      onMouseDown={stopForInteractive}
                      onPointerDown={stopForInteractive}
                      onTouchStart={stopForInteractive}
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
                      <span>InvestingRadar</span>
                      <span>{page.folio}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Floating Prev / Next Pill tucked neatly at bottom margin */}
        <div className="pointer-events-auto absolute bottom-2.5 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-[#d6d3d1] bg-white/92 px-1 py-0.5 shadow-lg backdrop-blur sm:flex">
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
            key={`${chapterProps.moduleSlug}/${chapterProps.chapterSlug}`}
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
        className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#d1d5db] bg-white px-3.5 py-2 text-[13px] font-medium text-[#374151] transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
      >
        <BookOpen className="h-4 w-4" />
        <span>Read as Book</span>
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
