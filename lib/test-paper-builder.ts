import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";
import {
  buildTestSeriesCatalog,
  type TestSeriesCatalogItem,
} from "@/lib/test-series-catalog";

export interface BuiltExamQuestion {
  id: string;
  sectionIndex: number;
  sectionName: string;
  questionNumber: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  bnQuestion?: string;
  bnOptions?: string[];
  bnExplanation?: string;
  examTag?: string;
  chapterTitle: string;
}

export interface BuiltExamPaper {
  meta: TestSeriesCatalogItem;
  sections: { name: string; count: number }[];
  questions: BuiltExamQuestion[];
}

function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed<T>(arr: T[], seedStr: string): T[] {
  const out = [...arr];
  const rand = mulberry32(hashSeed(seedStr));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export async function buildExamPaperById(
  testId: string,
  seed?: string
): Promise<BuiltExamPaper | null> {
  const [modules, chapters] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
  ]);

  const lightweightModules = modules.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
  }));
  const lightweightChapters = chapters.map((c) => ({
    id: c.id,
    moduleId: c.moduleId,
    quizCount: Array.isArray(c.quiz) ? c.quiz.length : 0,
  }));

  const { subjectTests, fullLengthTests } = buildTestSeriesCatalog(
    lightweightModules,
    lightweightChapters
  );
  const meta = [...subjectTests, ...fullLengthTests].find((t) => t.id === testId);
  if (!meta) return null;

  const questions: BuiltExamQuestion[] = [];
  const sectionCounts: { name: string; count: number }[] = [];
  let qNum = 1;
  const cleanSeed = (seed || "").trim();

  meta.sections.forEach((sec, secIdx) => {
    const secChapters = chapters
      .filter((c) => !sec.moduleId || c.moduleId === sec.moduleId)
      .sort((a, b) => a.chapterNumber - b.chapterNumber);

    const pool: BuiltExamQuestion[] = [];
    for (const ch of secChapters) {
      const enQuiz = Array.isArray(ch.quiz) ? ch.quiz : [];
      const bnQuiz = Array.isArray(ch.bnContent?.quiz) ? ch.bnContent!.quiz : [];

      for (let i = 0; i < enQuiz.length; i++) {
        const q = enQuiz[i];
        const bq = bnQuiz[i];
        if (!q || !q.question || !Array.isArray(q.options) || q.options.length < 2) {
          continue;
        }
        pool.push({
          id: `${ch.id}__${i}`,
          sectionIndex: secIdx,
          sectionName: sec.name,
          questionNumber: 0,
          question: q.question,
          options: q.options,
          correctIndex: Number(q.correctIndex) || 0,
          explanation: q.explanation || "",
          bnQuestion: bq?.question,
          bnOptions: Array.isArray(bq?.options) ? bq.options : undefined,
          bnExplanation: bq?.explanation,
          examTag: q.examTag,
          chapterTitle: ch.title,
        });
      }
    }

    // Spread evenly across chapters first, then deterministically shuffle if seeded
    let picked: BuiltExamQuestion[] = [];
    const target = Math.min(sec.questions, pool.length);
    if (target > 0) {
      const workingPool = cleanSeed
        ? shuffleWithSeed(pool, `${testId}:${cleanSeed}:${secIdx}:pool`)
        : pool;
      const step = workingPool.length / target;
      const used = new Set<number>();
      for (let i = 0; i < target; i++) {
        const idx = Math.min(workingPool.length - 1, Math.floor(i * step));
        if (!used.has(idx)) {
          used.add(idx);
          picked.push(workingPool[idx]);
        }
      }
      if (picked.length < target) {
        for (let i = 0; i < workingPool.length && picked.length < target; i++) {
          if (!used.has(i)) {
            used.add(i);
            picked.push(workingPool[i]);
          }
        }
      }
      if (cleanSeed) {
        picked = shuffleWithSeed(picked, `${testId}:${cleanSeed}:${secIdx}:order`);
      }
    }

    for (const item of picked) {
      item.questionNumber = qNum++;
      questions.push(item);
    }
    sectionCounts.push({ name: sec.name, count: picked.length });
  });

  return {
    meta: {
      ...meta,
      questionCount: questions.length,
      maxMarks: questions.length * meta.positiveMark,
    },
    sections: sectionCounts,
    questions,
  };
}
