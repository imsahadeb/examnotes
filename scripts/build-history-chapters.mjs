import fs from "node:fs";
import path from "node:path";
import { HISTORY_CH_1_TO_5 } from "./history-sheets-1-to-5.mjs";
import { HISTORY_CH_6_TO_10 } from "./history-sheets-6-to-10.mjs";
import { HISTORY_CH_11_TO_15 } from "./history-sheets-11-to-15.mjs";
import { HISTORY_CH_16_TO_20 } from "./history-sheets-16-to-20.mjs";
import { HISTORY_CH_21_TO_24 } from "./history-sheets-21-to-24.mjs";

const quizzes = {
  ...JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "scripts", "history-quizzes.json"), "utf8")
  ),
  ...JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "scripts", "history-quizzes-6-10.json"), "utf8")
  ),
  ...JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "scripts", "history-quizzes-11-15.json"), "utf8")
  ),
  ...JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "scripts", "history-quizzes-16-20.json"), "utf8")
  ),
  ...JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "scripts", "history-quizzes-21-24.json"), "utf8")
  ),
};

const allSource = [
  ...HISTORY_CH_1_TO_5,
  ...HISTORY_CH_6_TO_10,
  ...HISTORY_CH_11_TO_15,
  ...HISTORY_CH_16_TO_20,
  ...HISTORY_CH_21_TO_24,
];

const FORBIDDEN = /\b(PDF|handwritten|DTL|cheat-sheet|revision sheet|notebook-style|pp\.)\b/i;

const generated = allSource.map((ch, idx) => {
  const chapterNumber = idx + 1;
  const quizLookupKey = ch.quizKey ?? String(ch.chapterNumber);
  const quiz = quizzes[quizLookupKey] ?? [];
  if (quiz.length < 3) {
    throw new Error(`Chapter ${chapterNumber} (key ${quizLookupKey}) expected at least 3 quiz items, got ${quiz.length}`);
  }
  const textBundle = `${ch.title}\n${ch.summary}\n${ch.contentHtml}\n${ch.keyTakeaways.join("\n")}`;
  const bad = textBundle.match(FORBIDDEN);
  if (bad) {
    throw new Error(`Chapter ${chapterNumber} contains forbidden term: ${bad[0]}`);
  }
  if (ch.contentHtml.includes("**")) {
    throw new Error(`Chapter ${chapterNumber} contains raw markdown **`);
  }
  return {
    id: ch.id ?? `ch-history-${String(ch.chapterNumber).padStart(2, "0")}`,
    moduleId: "mod-modern-history",
    slug: ch.slug,
    chapterNumber,
    title: ch.title,
    summary: ch.summary,
    readTimeMinutes: ch.readTimeMinutes,
    sortOrder: chapterNumber * 10,
    status: "published",
    contentHtml: ch.contentHtml,
    keyTakeaways: ch.keyTakeaways,
    quiz,
  };
});

const outPath = path.join(process.cwd(), "lib", "learn-history.ts");
const fileBody = `import type { LearningChapter } from "./types";

type SeedChapter = Omit<LearningChapter, "createdAt" | "updatedAt">;

export const HISTORY_CHAPTERS: SeedChapter[] = ${JSON.stringify(generated, null, 2)};
`;
fs.writeFileSync(outPath, fileBody, "utf8");
console.log(
  `Built ${generated.length} Modern History chapters (${generated.reduce((s, c) => s + c.quiz.length, 0)} MCQs) -> lib/learn-history.ts`
);
