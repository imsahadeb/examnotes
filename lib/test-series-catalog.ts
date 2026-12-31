export interface TestSeriesCatalogItem {
  id: string;
  kind: "subject" | "full_length";
  title: string;
  subtitle: string;
  examTag: string;
  questionCount: number;
  maxMarks: number;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  languages: string[];
  sections: { name: string; moduleId?: string; questions: number }[];
  ready: boolean;
}

interface ModuleSummary {
  id: string;
  slug: string;
  title: string;
}

interface ChapterSummary {
  id: string;
  moduleId: string;
  quizCount: number;
}

export function buildTestSeriesCatalog(
  modules: ModuleSummary[],
  chapters: ChapterSummary[]
): {
  subjectTests: TestSeriesCatalogItem[];
  fullLengthTests: TestSeriesCatalogItem[];
} {
  const subjectTests: TestSeriesCatalogItem[] = [];
  const totalByModule = new Map<string, number>();

  for (const mod of modules) {
    const modChapters = chapters.filter((c) => c.moduleId === mod.id);
    const totalMcqs = modChapters.reduce((sum, c) => sum + c.quizCount, 0);
    totalByModule.set(mod.id, totalMcqs);
    if (totalMcqs <= 0) continue;

    // Curate 2 clean subject-wise mock tiers when enough questions exist
    const miniCount = Math.min(25, totalMcqs);
    subjectTests.push({
      id: `subj-${mod.slug}-mini`,
      kind: "subject",
      title: `${mod.title} — Practice Mock 01`,
      subtitle: `Curated sectional test across ${modChapters.length} chapters`,
      examTag: "Subject Test",
      questionCount: miniCount,
      maxMarks: miniCount,
      durationMinutes: Math.max(15, Math.round(miniCount * 0.75)),
      positiveMark: 1,
      negativeMark: 0.25,
      languages: ["EN", "BN"],
      sections: [{ name: mod.title, moduleId: mod.id, questions: miniCount }],
      ready: true,
    });

    if (totalMcqs >= 50) {
      const fullSubj = Math.min(50, totalMcqs);
      subjectTests.push({
        id: `subj-${mod.slug}-full`,
        kind: "subject",
        title: `${mod.title} — Full Subject Mock`,
        subtitle: `Comprehensive high-yield test (${fullSubj} MCQs)`,
        examTag: "Full Sectional",
        questionCount: fullSubj,
        maxMarks: fullSubj,
        durationMinutes: Math.max(30, Math.round(fullSubj * 0.8)),
        positiveMark: 1,
        negativeMark: 0.25,
        languages: ["EN", "BN"],
        sections: [{ name: mod.title, moduleId: mod.id, questions: fullSubj }],
        ready: true,
      });
    }
  }

  const activeModules = modules.filter((m) => (totalByModule.get(m.id) ?? 0) > 0);
  const grandTotal = activeModules.reduce(
    (s, m) => s + (totalByModule.get(m.id) ?? 0),
    0
  );

  const fullLengthTests: TestSeriesCatalogItem[] = [];

  if (activeModules.length >= 2 && grandTotal >= 40) {
    const sections = activeModules.slice(0, 4).map((m) => ({
      name: m.title,
      moduleId: m.id,
      questions: Math.min(25, totalByModule.get(m.id) ?? 0),
    }));
    const qCount = sections.reduce((s, sec) => s + sec.questions, 0);

    fullLengthTests.push({
      id: "full-gs-mock-01",
      kind: "full_length",
      title: "GS Paper I — Full Length Mock 01",
      subtitle: "Multi-section exam simulation with negative marking & live palette",
      examTag: "UPSC / State PSC",
      questionCount: qCount,
      maxMarks: qCount,
      durationMinutes: Math.max(45, Math.round(qCount * 0.8)),
      positiveMark: 1,
      negativeMark: 0.25,
      languages: ["EN", "BN"],
      sections,
      ready: true,
    });
  }

  const historyMods = activeModules.filter((m) =>
    /history/i.test(m.title)
  );
  if (historyMods.length >= 2) {
    const sections = historyMods.map((m) => ({
      name: m.title,
      moduleId: m.id,
      questions: Math.min(30, totalByModule.get(m.id) ?? 0),
    }));
    const qCount = sections.reduce((s, sec) => s + sec.questions, 0);
    fullLengthTests.push({
      id: "full-history-marathon-01",
      kind: "full_length",
      title: "History Combined — Full Mock 01",
      subtitle: "Modern & Medieval Indian History combined timed paper",
      examTag: "SSC / Railways",
      questionCount: qCount,
      maxMarks: qCount,
      durationMinutes: Math.max(40, Math.round(qCount * 0.8)),
      positiveMark: 1,
      negativeMark: 0.25,
      languages: ["EN", "BN"],
      sections,
      ready: true,
    });
  }

  if (activeModules.length >= 1 && grandTotal >= 60) {
    const sections = activeModules.slice(0, 4).map((m) => ({
      name: m.title,
      moduleId: m.id,
      questions: Math.min(40, totalByModule.get(m.id) ?? 0),
    }));
    const qCount = sections.reduce((s, sec) => s + sec.questions, 0);
    fullLengthTests.push({
      id: "full-gs-grand-mock-02",
      kind: "full_length",
      title: "All-Subject GS Grand Mock 02",
      subtitle: "High-difficulty timed paper with full sectional analysis",
      examTag: "Full Length",
      questionCount: qCount,
      maxMarks: qCount,
      durationMinutes: Math.max(60, Math.round(qCount * 0.85)),
      positiveMark: 1,
      negativeMark: 0.25,
      languages: ["EN", "BN"],
      sections,
      ready: true,
    });
  }

  return { subjectTests, fullLengthTests };
}
