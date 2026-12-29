"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { LearnChapterBody } from "@/components/LearnChapterBody";
import { LearnQuiz } from "@/components/LearnQuiz";
import { LearnChapterCoverGraphic } from "@/components/LearnVisuals";
import { splitChapterHtmlIntoBookSections } from "@/lib/learn-book-pages";
import type { LearnQuizItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type ReaderTheme = "paper" | "white" | "sepia";

const PREFS_KEY = "ir_book_reader_prefs_v1";
const REOPEN_KEY = "ir_book_reopen_v1";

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

function stopForInteractive(e: React.SyntheticEvent) {
  const target = e.target as HTMLElement | null;
  if (target?.closest("button, a, input, label, select, textarea")) {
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
  const [tocOpen, setTocOpen] = useState(false);
  const [expandedModuleSlug, setExpandedModuleSlug] = useState<string>(
    props.moduleSlug
  );

  const bookRootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundOnRef = useRef(soundOn);
  const wheelLockRef = useRef(0);
  const onCloseRef = useRef(onClose);
  const tocOpenRef = useRef(tocOpen);

  useEffect(() => {
    tocOpenRef.current = tocOpen;
  }, [tocOpen]);

  const markReopen = useCallback(() => {
    try {
      window.sessionStorage.setItem(REOPEN_KEY, "1");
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
    return props.contentHtml.includes(props.customCoverPath);
  }, [props.contentHtml, props.customCoverPath]);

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

    const sections = splitChapterHtmlIntoBookSections(props.contentHtml);
    sections.forEach((sec, idx) => {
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
  }, [props]);

  const flipPrev = useCallback(() => {
    pfRef.current?.flipPrev("bottom");
  }, []);

  const flipNext = useCallback(() => {
    pfRef.current?.flipNext("bottom");
  }, []);

  // Initialize StPageFlip with real hardcover front & back covers
  useEffect(() => {
    const root = bookRootRef.current;
    if (!root) return;

    const pageNodes = Array.from(
      root.querySelectorAll<HTMLElement>(".ir-stf-page")
    );
    if (pageNodes.length === 0) return;

    const pf = new PageFlip(root, {
      width: 560,
      height: 700,
      size: "stretch",
      minWidth: 300,
      maxWidth: 660,
      minHeight: 420,
      maxHeight: 820,
      drawShadow: true,
      maxShadowOpacity: 0.48,
      flippingTime: 680,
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
  }, [pages.length]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (tocOpenRef.current) setTocOpen(false);
        else onCloseRef.current();
      } else if (!tocOpenRef.current && e.key === "ArrowRight") {
        pfRef.current?.flipNext("bottom");
      } else if (!tocOpenRef.current && e.key === "ArrowLeft") {
        pfRef.current?.flipPrev("bottom");
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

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
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-[3px] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#991b1b] transition hover:bg-[#fef2f2]"
                >
                  <span>All Chapters</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              <button
                type="button"
                onClick={onClose}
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

            {/* Show cover graphic here only when NOT already embedded inside chapter HTML */}
            {!htmlHasCustomCover && (
              <div className="mt-5 overflow-hidden rounded-[2px] border border-black/10 bg-white">
                {props.customCoverPath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={props.customCoverPath}
                    alt={props.chapterTitle}
                    className="block max-h-[260px] w-full object-cover"
                  />
                ) : (
                  <div className="max-h-[260px] overflow-hidden [&>figure]:m-0 [&>figure]:border-0">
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
              onClick={onClose}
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
            onClick={onClose}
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
      {/* Top Reader Toolbar (with slim bottom progress rule) */}
      <header className="relative flex h-[50px] shrink-0 items-center justify-between gap-2 border-b border-black/10 bg-white/95 px-3 backdrop-blur sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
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
        </div>

        {/* Slim reading progress bar along bottom edge of header */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-[#b91c1c] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </header>

      {/* Slide-Over Modules & Chapters Drawer inside Book Mode */}
      {tocOpen && props.allModules && (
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
                onClick={onClose}
                className="font-semibold text-[#1e3a8a] hover:underline"
              >
                &larr; All Modules Overview
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Full-Height Book Stage (Zero bottom bar -> bigger pages!) */}
      <div
        ref={stageRef}
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 py-3 sm:px-14 sm:py-4"
      >
        {/* Floating Previous Page Button */}
        <button
          type="button"
          onClick={flipPrev}
          disabled={isAtStart}
          aria-label="Previous page"
          title="Previous page (←)"
          className="absolute left-2 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6d3d1] bg-white/90 text-[#1f2937] shadow-lg backdrop-blur transition hover:border-[#b91c1c] hover:bg-white hover:text-[#b91c1c] disabled:pointer-events-none disabled:opacity-25 sm:left-4 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Floating Next Page Button */}
        <button
          type="button"
          onClick={flipNext}
          disabled={isAtEnd}
          aria-label="Next page"
          title="Next page (→)"
          className="absolute right-2 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6d3d1] bg-white/90 text-[#1f2937] shadow-lg backdrop-blur transition hover:border-[#b91c1c] hover:bg-white hover:text-[#b91c1c] disabled:pointer-events-none disabled:opacity-25 sm:right-4 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          className="relative flex w-full max-w-[1320px] items-center justify-center"
          style={{
            height: "calc(100vh - 78px)",
            minHeight: "420px",
          }}
        >
          <div
            ref={bookRootRef}
            className="h-full w-full drop-shadow-[0_24px_42px_rgba(15,23,42,0.22)]"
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
                  <div className="flex h-full flex-col overflow-hidden px-5 pb-3.5 pt-5 sm:px-8 sm:pt-6">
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

                    {/* Inner Scrollable Content */}
                    <div
                      className="ir-book-page-scroll min-h-0 flex-1 overflow-y-auto pr-1 select-text"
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
      </div>
    </div>
  );
}

export function LearnBookReaderTrigger(props: LearnBookReaderProps) {
  const [open, setOpen] = useState(false);

  // Seamlessly stay/reopen in Book Mode when switching chapters (Strict-Mode safe:
  // remove flag ONLY inside requestAnimationFrame after state update runs).
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(REOPEN_KEY) === "1") {
        const raf = window.requestAnimationFrame(() => {
          try {
            window.sessionStorage.removeItem(REOPEN_KEY);
          } catch {
            // Ignore storage restrictions
          }
          setOpen(true);
        });
        return () => window.cancelAnimationFrame(raf);
      }
    } catch {
      // Ignore storage restrictions
    }
    return undefined;
  }, [props.chapterSlug]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#d1d5db] bg-white px-3.5 py-2 text-[13px] font-medium text-[#374151] transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
      >
        <BookOpen className="h-4 w-4" />
        <span>Read as Book</span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <BookReaderOverlay
            key={`${props.moduleSlug}/${props.chapterSlug}`}
            props={props}
            onClose={() => setOpen(false)}
          />,
          document.body
        )}
    </>
  );
}
