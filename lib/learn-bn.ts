import { HISTORY_BN_CHAPTERS } from "./learn-history-bn";
import { HISTORY_BN_QUIZZES } from "./learn-history-bn-quizzes";
import { HISTORY_BN_QUIZZES_6_10 } from "./learn-history-bn-quizzes-6-10";
import { POLITY_BN_CHAPTERS, type BengaliChapterOverlay } from "./learn-polity-bn";

const ALL_HISTORY_BN_QUIZZES = {
  ...HISTORY_BN_QUIZZES,
  ...HISTORY_BN_QUIZZES_6_10,
};

const BN_BY_MODULE: Record<string, Record<string, BengaliChapterOverlay>> = {
  "indian-polity-and-constitution": POLITY_BN_CHAPTERS,
  "modern-indian-history": HISTORY_BN_CHAPTERS,
};

export function hasBengaliSupport(moduleSlug: string): boolean {
  return moduleSlug in BN_BY_MODULE;
}

export function getBengaliChapter(
  moduleSlug: string,
  chapterSlug: string
): BengaliChapterOverlay | undefined {
  const base = BN_BY_MODULE[moduleSlug]?.[chapterSlug];
  if (!base) return undefined;
  if (moduleSlug === "modern-indian-history" && ALL_HISTORY_BN_QUIZZES[chapterSlug]) {
    return { ...base, quiz: ALL_HISTORY_BN_QUIZZES[chapterSlug] };
  }
  return base;
}
