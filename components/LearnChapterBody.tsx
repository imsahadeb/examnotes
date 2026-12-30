import { LearnSipCalculator } from "@/components/LearnCalculators";
import { LearnVisualBlock } from "@/components/LearnVisuals";
import type { LearningVisual } from "@/lib/types";

const TOKEN_RE = /\[\[(visual|calc):([a-z0-9-]+)\]\]/gi;

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

/**
 * Adds deterministic anchor IDs to <h2> tags and returns extracted TOC headings.
 */
export function extractChapterHeadings(html: string): {
  htmlWithIds: string;
  headings: Array<{ id: string; text: string }>;
} {
  const headings: Array<{ id: string; text: string }> = [];
  const used = new Set<string>();
  const htmlWithIds = html.replace(
    /<h2([^>]*)>([\s\S]*?)<\/h2>/gi,
    (full, attrs: string, inner: string) => {
      const text = inner
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&ldquo;/g, "“")
        .replace(/&rdquo;/g, "”")
        .replace(/&lsquo;/g, "‘")
        .replace(/&rsquo;/g, "’")
        .replace(/&ndash;/g, "–")
        .replace(/&mdash;/g, "—")
        .replace(/&rarr;/g, "→")
        .replace(/&nbsp;/g, " ")
        .trim();
      if (!text) return full;
      let id = slugifyHeading(text) || `sec-${headings.length + 1}`;
      let n = 2;
      while (used.has(id)) {
        id = `${slugifyHeading(text)}-${n++}`;
      }
      used.add(id);
      headings.push({ id, text });
      if (/id\s*=/i.test(attrs)) return full;
      if (/class\s*=\s*"([^"]*)"/i.test(attrs)) {
        const mergedAttrs = attrs.replace(
          /class\s*=\s*"([^"]*)"/i,
          (_, cls: string) =>
            cls.includes("scroll-mt-24")
              ? `class="${cls}"`
              : `class="${cls} scroll-mt-24"`
        );
        return `<h2${mergedAttrs} id="${id}">${inner}</h2>`;
      }
      return `<h2${attrs} id="${id}" class="scroll-mt-24">${inner}</h2>`;
    }
  );
  return { htmlWithIds, headings };
}

export function LearnChapterBody({
  html,
  visuals,
  lang = "en",
}: {
  html: string;
  visuals?: Record<string, LearningVisual>;
  lang?: "en" | "bn";
}) {
  // Unwrap a single outer <div class="hand-sheet">...</div> when tokens split inside it,
  // preventing unbalanced raw HTML chunks from triggering React hydration mismatches.
  const wrappedSheetMatch = html.match(
    /^\s*<div\s+class="hand-sheet">([\s\S]*)<\/div>\s*$/i
  );
  const hasToken = TOKEN_RE.test(html);
  TOKEN_RE.lastIndex = 0;

  const isUnwrappedSheet = Boolean(wrappedSheetMatch && hasToken);
  const workingHtml = isUnwrappedSheet ? wrappedSheetMatch![1] : html;

  const parts: Array<
    | { kind: "html"; content: string }
    | { kind: "token"; tokenType: string; tokenId: string }
  > = [];

  let lastIndex = 0;
  for (const m of workingHtml.matchAll(TOKEN_RE)) {
    const idx = m.index ?? 0;
    if (idx > lastIndex) {
      parts.push({ kind: "html", content: workingHtml.slice(lastIndex, idx) });
    }
    parts.push({
      kind: "token",
      tokenType: m[1].toLowerCase(),
      tokenId: m[2].toLowerCase(),
    });
    lastIndex = idx + m[0].length;
  }
  if (lastIndex < workingHtml.length) {
    parts.push({ kind: "html", content: workingHtml.slice(lastIndex) });
  }

  return (
    <div className={isUnwrappedSheet ? "hand-sheet space-y-1" : "space-y-1"}>
      {parts.map((part, idx) => {
        if (part.kind === "token") {
          if (part.tokenType === "visual") {
            return (
              <LearnVisualBlock
                key={idx}
                id={part.tokenId}
                dbVisual={visuals?.[part.tokenId]}
                lang={lang}
              />
            );
          }
          if (part.tokenType === "calc" && part.tokenId === "sip") {
            return <LearnSipCalculator key={idx} />;
          }
          return null;
        }
        if (!part.content.trim()) return null;
        return (
          <div
            key={idx}
            className="rich-prose overflow-x-auto text-[15.5px] leading-[1.8] text-[#1f2937]"
            dangerouslySetInnerHTML={{ __html: part.content }}
          />
        );
      })}
    </div>
  );
}
