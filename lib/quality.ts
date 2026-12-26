import type {
  ArticleSection,
  QualityGateConfig,
  QualityReport,
  SourceReference,
} from "./types";
import { countWords } from "./utils";

const BANNED_HYPE_PHRASES = [
  "guaranteed profit",
  "surefire",
  "risk-free return",
  "get rich quick",
  "financial advice",
  "100% guaranteed",
  "buy now before",
  "secret trick",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

function makeNgrams(tokens: string[], n: number): Set<string> {
  const set = new Set<string>();
  if (tokens.length < n) return set;
  for (let i = 0; i <= tokens.length - n; i++) {
    set.add(tokens.slice(i, i + n).join(" "));
  }
  return set;
}

export function evaluateArticleQuality(input: {
  title: string;
  summary: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
  whatToWatch: string;
  sources: SourceReference[];
  rawSourceTexts: string[];
  config: QualityGateConfig;
  allowSingleSource?: boolean;
}): QualityReport {
  const fullBody = [
    input.summary,
    ...input.sections.map((s) => `${s.heading} ${s.body}`),
    ...input.keyTakeaways,
    input.whatToWatch,
  ].join(" ");

  const wordCount = countWords(fullBody);
  const sourceCount = input.sources.length;
  const hasPrimarySource = input.sources.some(
    (s) => Boolean(s.isPrimarySource) || s.type === "sec_edgar"
  );

  // Measure 5-gram overlap as a share of the GENERATED article (not the tiny RSS snippet),
  // so accurately referencing names, figures, and dates from a 2-sentence headline
  // does not artificially inflate overlap to 40%+.
  const generatedTokens = tokenize(fullBody);
  const generated5Grams = makeNgrams(generatedTokens, 5);
  let maxOverlapPct = 0;
  let maxCopiedSpans = 0;
  let maxCopiedWordShare = 0;

  if (generated5Grams.size > 0) {
    for (const raw of input.rawSourceTexts) {
      const srcTokens = tokenize(raw);
      if (srcTokens.length < 15) continue;
      const src5Grams = makeNgrams(srcTokens, 5);
      let shared = 0;
      for (const g of src5Grams) {
        if (generated5Grams.has(g)) shared++;
      }
      const pct = (shared / generated5Grams.size) * 100;
      if (pct > maxOverlapPct) maxOverlapPct = pct;

      // Count distinct NON-overlapping 12+ word verbatim spans (true copy-paste),
      // so one factual clause like an agency name + date never triggers 6 overlapping hits.
      if (srcTokens.length >= 20 && generatedTokens.length >= 24) {
        const src12Grams = makeNgrams(srcTokens, 12);
        let spans = 0;
        let i = 0;
        while (i <= generatedTokens.length - 12) {
          const slice = generatedTokens.slice(i, i + 12).join(" ");
          if (src12Grams.has(slice)) {
            spans++;
            i += 12; // jump past matched span so windows never double-count
          } else {
            i++;
          }
        }
        const share = (spans * 12 * 100) / generatedTokens.length;
        if (spans > maxCopiedSpans) maxCopiedSpans = spans;
        if (share > maxCopiedWordShare) maxCopiedWordShare = share;
      }
    }
  }

  const ngramOverlapPercent = Number(maxOverlapPct.toFixed(1));
  const originalityScore = Math.max(
    0,
    Math.min(100, Math.round(100 - ngramOverlapPercent * 2.0))
  );

  // Score quality (0-100) for AdSense / E-E-A-T readiness
  let score = 100;
  const flags: string[] = [];

  if (wordCount < input.config.minWordCount) {
    const deficit = Math.min(35, Math.round(((input.config.minWordCount - wordCount) / input.config.minWordCount) * 40));
    score -= deficit;
    flags.push(`Word count (${wordCount}) below minimum (${input.config.minWordCount})`);
  }

  if (input.sections.length < 2) {
    score -= 15;
    flags.push("Article has fewer than 2 structured analytical sections");
  }

  if (input.keyTakeaways.length < 2) {
    score -= 10;
    flags.push("Missing structured Key Takeaways bullets");
  }

  if (ngramOverlapPercent > input.config.maxNgramOverlapPercent) {
    score -= 30;
    flags.push(
      `Source phrasing overlap (${ngramOverlapPercent}%) exceeds threshold (${input.config.maxNgramOverlapPercent}%)`
    );
  }

  const hasExcessiveVerbatimCopy = maxCopiedSpans >= 2 || maxCopiedWordShare >= 15;
  if (hasExcessiveVerbatimCopy) {
    score -= 18;
    flags.push(
      `Contains ${maxCopiedSpans} verbatim 12+ word copied passage(s) from a source snippet`
    );
  }

  const needsMultiOrPrimary =
    input.config.requireMultipleSourcesOrPrimary &&
    !input.allowSingleSource &&
    sourceCount < 2 &&
    !hasPrimarySource;

  if (needsMultiOrPrimary) {
    score -= 18;
    flags.push(
      "Single secondary source (prefer 2+ sources or 1 primary regulatory source: RBI/SEBI/SEC)"
    );
  }

  const lowerAll = `${input.title} ${fullBody}`.toLowerCase();
  for (const phrase of BANNED_HYPE_PHRASES) {
    if (phrase === "financial advice") continue;
    if (lowerAll.includes(phrase)) {
      score -= 20;
      flags.push(`Contains hype/compliance-risk phrase: "${phrase}"`);
    }
  }

  if (input.title.length < 25 || input.title.length > 115) {
    score -= 6;
    flags.push("Headline length outside optimal SEO range (25–115 chars)");
  }

  const qualityScore = Math.max(0, Math.min(100, score));
  const passedGate =
    wordCount >= input.config.minWordCount &&
    qualityScore >= input.config.minQualityScore &&
    originalityScore >= input.config.minOriginalityScore &&
    ngramOverlapPercent <= input.config.maxNgramOverlapPercent &&
    !hasExcessiveVerbatimCopy &&
    !needsMultiOrPrimary &&
    !flags.some((f) => f.includes("compliance-risk"));

  return {
    qualityScore,
    originalityScore,
    wordCount,
    sourceCount,
    hasPrimarySource,
    ngramOverlapPercent,
    passedGate,
    flags,
  };
}
