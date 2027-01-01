import { NextResponse } from "next/server";
import { getLearningChapters, getLearningModules } from "@/lib/db";
import { getBengaliChapter } from "@/lib/learn-bn";

interface IndexedSection {
  id: string;
  heading: string;
  headingLower: string;
}

interface IndexedChapter {
  id: string;
  slug: string;
  chapterNumber: number;
  title: string;
  titleLower: string;
  summary: string;
  summaryLower: string;
  readTimeMinutes: number;
  moduleId: string;
  moduleSlug: string;
  moduleNumber: number;
  moduleTitle: string;
  takeawaysLower: string;
  bodyText: string;
  bodyLower: string;
  quizLower: string;
  bnTitle: string;
  bnTitleLower: string;
  bnSummaryLower: string;
  bnBodyText: string;
  bnBodyLower: string;
  sections: IndexedSection[];
}

interface SearchIndexCache {
  builtAt: number;
  modules: Array<{
    id: string;
    slug: string;
    moduleNumber: number;
    title: string;
    titleLower: string;
    descLower: string;
    level: string;
    levelLower: string;
    plannedChapterCount: number;
  }>;
  chapters: IndexedChapter[];
}

const INDEX_TTL_MS = 5 * 60 * 1000;
const globalForSearch = globalThis as unknown as {
  __examNotesSearchIndex?: SearchIndexCache | null;
};

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rarr;/g, "→")
    .replace(/&middot;/g, "·")
    .replace(/&times;/g, "×")
    .replace(/&nbsp;/g, " ")
    .replace(/&#x2713;/g, "✓");
}

function stripHtml(html: string): string {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/\[\[(?:visual|calc):[^\]]+\]\]/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

function extractSections(html: string): IndexedSection[] {
  const sections: IndexedSection[] = [];
  const used = new Set<string>();
  for (const m of html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)) {
    const text = stripHtml(m[1]);
    if (!text) continue;
    const base = slugifyHeading(text) || `sec-${sections.length + 1}`;
    let id = base;
    let n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    sections.push({ id, heading: text, headingLower: text.toLowerCase() });
  }
  return sections;
}

function buildSnippet(text: string, queryLower: string): string {
  if (!text) return "";
  const lower = text.toLowerCase();
  let idx = lower.indexOf(queryLower);
  if (idx === -1) {
    const firstWord = queryLower.split(/\s+/).find((w) => w.length >= 2);
    if (firstWord) idx = lower.indexOf(firstWord);
  }
  if (idx === -1) return text.slice(0, 105).trim();
  const start = Math.max(0, idx - 36);
  const end = Math.min(text.length, idx + queryLower.length + 74);
  let out = text.slice(start, end).trim();
  if (start > 0) out = `…${out}`;
  if (end < text.length) out = `${out}…`;
  return out;
}

async function getSearchIndex(): Promise<SearchIndexCache> {
  const existing = globalForSearch.__examNotesSearchIndex;
  if (existing && Date.now() - existing.builtAt < INDEX_TTL_MS) {
    return existing;
  }

  const [allModules, allChapters] = await Promise.all([
    getLearningModules({ includeDrafts: false }).catch(() => []),
    getLearningChapters({ includeDrafts: false }).catch(() => []),
  ]);

  const modById = new Map(allModules.map((m) => [m.id, m]));
  const modules = allModules.map((m) => ({
    id: m.id,
    slug: m.slug,
    moduleNumber: m.moduleNumber,
    title: m.title,
    titleLower: m.title.toLowerCase(),
    descLower: (m.description || "").toLowerCase(),
    level: m.level,
    levelLower: (m.level || "").toLowerCase(),
    plannedChapterCount: m.plannedChapterCount,
  }));

  const chapters: IndexedChapter[] = [];
  for (const c of allChapters) {
    const mod = modById.get(c.moduleId);
    if (!mod) continue;
    const bodyText = stripHtml(c.contentHtml || "");
    const bn = getBengaliChapter(mod.slug, c.slug);
    const bnTitle = bn?.title || "";
    const bnSummary = bn?.summary || "";
    const bnBodyText = bn?.contentHtml ? stripHtml(bn.contentHtml) : "";
    const takeawaysLower = (c.keyTakeaways || []).join(" ").toLowerCase();
    const quizLower = (c.quiz || [])
      .map((q) => `${q.question} ${q.explanation || ""}`)
      .join(" ")
      .toLowerCase();

    chapters.push({
      id: c.id,
      slug: c.slug,
      chapterNumber: c.chapterNumber,
      title: c.title,
      titleLower: c.title.toLowerCase(),
      summary: c.summary || "",
      summaryLower: (c.summary || "").toLowerCase(),
      readTimeMinutes: c.readTimeMinutes,
      moduleId: mod.id,
      moduleSlug: mod.slug,
      moduleNumber: mod.moduleNumber,
      moduleTitle: mod.title,
      takeawaysLower,
      bodyText,
      bodyLower: bodyText.toLowerCase(),
      quizLower,
      bnTitle,
      bnTitleLower: bnTitle.toLowerCase(),
      bnSummaryLower: bnSummary.toLowerCase(),
      bnBodyText,
      bnBodyLower: bnBodyText.toLowerCase(),
      sections: extractSections(c.contentHtml || ""),
    });
  }

  const cache: SearchIndexCache = {
    builtAt: Date.now(),
    modules,
    chapters,
  };
  globalForSearch.__examNotesSearchIndex = cache;
  return cache;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = (searchParams.get("q") || "").trim();
  const q = raw.toLowerCase();

  if (q.length < 2) {
    return NextResponse.json({
      query: raw,
      modules: [],
      chapters: [],
    });
  }

  const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
  const index = await getSearchIndex();

  const modules = index.modules
    .filter(
      (m) =>
        m.titleLower.includes(q) ||
        m.descLower.includes(q) ||
        m.levelLower.includes(q)
    )
    .slice(0, 5)
    .map((m) => ({
      id: m.id,
      slug: m.slug,
      moduleNumber: m.moduleNumber,
      title: m.title,
      level: m.level,
      plannedChapterCount: m.plannedChapterCount,
    }));

  const scored: Array<{
    score: number;
    ch: IndexedChapter;
    sectionId?: string;
    matchedHeading?: string;
    snippet: string;
  }> = [];

  for (const ch of index.chapters) {
    const combined = `${ch.titleLower} ${ch.summaryLower} ${ch.takeawaysLower} ${ch.bodyLower} ${ch.quizLower} ${ch.bnTitleLower} ${ch.bnSummaryLower} ${ch.bnBodyLower}`;
    const allTokensMatch = tokens.every((t) => combined.includes(t));
    if (!allTokensMatch) continue;

    let score = 0;
    let sectionId: string | undefined;
    let matchedHeading: string | undefined;
    let snippet = "";

    // Title match (highest priority)
    if (ch.titleLower.includes(q) || ch.bnTitleLower.includes(q)) {
      score += 120;
    }

    // Exact section heading match (enables direct jump to #section-id!)
    const hitSection =
      ch.sections.find((s) => s.headingLower.includes(q)) ??
      ch.sections.find((s) => tokens.every((t) => s.headingLower.includes(t)));
    if (hitSection) {
      score += 80;
      sectionId = hitSection.id;
      matchedHeading = hitSection.heading;
    }

    if (ch.summaryLower.includes(q) || ch.bnSummaryLower.includes(q)) {
      score += 45;
      if (!snippet) snippet = buildSnippet(ch.summary, q);
    }

    if (ch.takeawaysLower.includes(q)) {
      score += 35;
    }

    if (ch.bodyLower.includes(q)) {
      score += 25;
      if (!snippet) snippet = buildSnippet(ch.bodyText, q);
    } else if (ch.bnBodyLower.includes(q)) {
      score += 25;
      if (!snippet) snippet = buildSnippet(ch.bnBodyText, q);
    } else if (tokens.every((t) => ch.bodyLower.includes(t))) {
      score += 15;
      if (!snippet) snippet = buildSnippet(ch.bodyText, q);
    } else if (tokens.every((t) => ch.bnBodyLower.includes(t))) {
      score += 15;
      if (!snippet) snippet = buildSnippet(ch.bnBodyText, q);
    }

    if (ch.quizLower.includes(q)) {
      score += 15;
    }

    if (score === 0) score = 5;
    if (!snippet) snippet = ch.summary.slice(0, 110);

    scored.push({ score, ch, sectionId, matchedHeading, snippet });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score || a.ch.chapterNumber - b.ch.chapterNumber
  );

  const chapters = scored.slice(0, 10).map(({ ch, sectionId, matchedHeading, snippet }) => ({
    id: ch.id,
    slug: ch.slug,
    chapterNumber: ch.chapterNumber,
    title: ch.title,
    summary: ch.summary,
    readTimeMinutes: ch.readTimeMinutes,
    moduleSlug: ch.moduleSlug,
    moduleNumber: ch.moduleNumber,
    moduleTitle: ch.moduleTitle,
    sectionId: sectionId ?? null,
    matchedHeading: matchedHeading ?? null,
    snippet,
  }));

  return NextResponse.json({
    query: raw,
    modules,
    chapters,
  });
}
