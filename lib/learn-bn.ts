import { HISTORY_BN_CHAPTERS } from "./learn-history-bn";
import { HISTORY_BN_QUIZZES } from "./learn-history-bn-quizzes";
import { HISTORY_BN_QUIZZES_6_10 } from "./learn-history-bn-quizzes-6-10";
import { HISTORY_BN_QUIZZES_11_15 } from "./learn-history-bn-quizzes-11-15";
import { HISTORY_BN_QUIZZES_16_20 } from "./learn-history-bn-quizzes-16-20";
import { HISTORY_BN_QUIZZES_21_24 } from "./learn-history-bn-quizzes-21-24";
import { POLITY_BN_CHAPTERS, type BengaliChapterOverlay } from "./learn-polity-bn";
import { POLITY_BN_QUIZZES_1_10 } from "./learn-polity-bn-quizzes-1-10";
import { POLITY_BN_QUIZZES_11_20 } from "./learn-polity-bn-quizzes-11-20";
import { POLITY_BN_QUIZZES_21_30 } from "./learn-polity-bn-quizzes-21-30";

const ALL_HISTORY_BN_QUIZZES = {
  ...HISTORY_BN_QUIZZES,
  ...HISTORY_BN_QUIZZES_6_10,
  ...HISTORY_BN_QUIZZES_11_15,
  ...HISTORY_BN_QUIZZES_16_20,
  ...HISTORY_BN_QUIZZES_21_24,
};

const ALL_POLITY_BN_QUIZZES = {
  ...POLITY_BN_QUIZZES_1_10,
  ...POLITY_BN_QUIZZES_11_20,
  ...POLITY_BN_QUIZZES_21_30,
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
  if (moduleSlug === "indian-polity-and-constitution" && ALL_POLITY_BN_QUIZZES[chapterSlug]) {
    return { ...base, quiz: ALL_POLITY_BN_QUIZZES[chapterSlug] };
  }
  return base;
}
