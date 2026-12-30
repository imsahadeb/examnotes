import type { LearningVisual } from "./types";

export interface BookSectionChunk {
  label: string;
  html: string;
}

export interface BookFlowBlock {
  kind: "html" | "token";
  label: string;
  html?: string;
  tokenType?: "visual" | "calc";
  tokenId?: string;
  keepWithNext?: boolean;
  /** Identifies chunks originating from the same split <table> so same-page chunks merge back seamlessly */
  tableGroupId?: number;
  tableHeadHtml?: string;
  tableRowsHtml?: string[];
}

const TOKEN_RE = /\[\[(visual|calc):([a-z0-9-]+)\]\]/gi;

function cleanHeadingLabel(raw: string, fallback: string): string {
  const cleanTitle = raw
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleanTitle) return fallback;
  return cleanTitle.length > 34
    ? `${cleanTitle.slice(0, 32).trim()}…`
    : cleanTitle;
}

/**
 * Legacy section splitter (kept for SSR fallback).
 */
export function splitChapterHtmlIntoBookSections(
  html: string
): BookSectionChunk[] {
  const chunks: BookSectionChunk[] = [];
  const parts = html.split(/(?=<h2\b[^>]*>)/i);

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    if (!part) continue;

    const h2Match = part.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
    if (h2Match) {
      chunks.push({
        label: cleanHeadingLabel(h2Match[1], `Section ${i + 1}`),
        html: part,
      });
    } else {
      chunks.push({ label: "Introduction", html: part });
    }
  }

  return chunks;
}

/**
 * Breaks chapter HTML into atomic flow blocks (paragraphs, headings, list chunks,
 * header-repeating table row chunks, and [[visual:...]] / [[calc:...]] tokens)
 * so the Book E-Reader can pack exact zero-scroll pages like a real printed book.
 */
export function splitHtmlIntoFlowBlocks(
  html: string,
  opts?: { splitRows?: boolean }
): BookFlowBlock[] {
  const splitRows = Boolean(opts?.splitRows);
  if (typeof DOMParser === "undefined") {
    return splitChapterHtmlIntoBookSections(html).map((s) => ({
      kind: "html",
      label: s.label,
      html: s.html,
    }));
  }

  const blocks: BookFlowBlock[] = [];
  let currentLabel = "Introduction";
  let nextTableGroup = 1;

  // Split around [[visual:...]] / [[calc:...]] tokens first (stripping empty <p> wrappers around tokens)
  const cleaned = html.replace(
    /<p\b[^>]*>\s*(\[\[(?:visual|calc):[a-z0-9-]+\]\])\s*<\/p>/gi,
    "$1"
  );

  const segments: Array<{ kind: "html" | "token"; raw: string; tType?: "visual" | "calc"; tId?: string }> = [];
  let lastIdx = 0;
  for (const m of cleaned.matchAll(TOKEN_RE)) {
    const idx = m.index ?? 0;
    if (idx > lastIdx) {
      const piece = cleaned.slice(lastIdx, idx);
      if (piece.trim()) segments.push({ kind: "html", raw: piece });
    }
    segments.push({
      kind: "token",
      raw: m[0],
      tType: m[1].toLowerCase() as "visual" | "calc",
      tId: m[2].toLowerCase(),
    });
    lastIdx = idx + m[0].length;
  }
  if (lastIdx < cleaned.length) {
    const piece = cleaned.slice(lastIdx);
    if (piece.trim()) segments.push({ kind: "html", raw: piece });
  }

  const parser = new DOMParser();

  const pushElement = (el: Element) => {
    const tag = el.tagName.toLowerCase();

    if (tag === "h2" || tag === "h3") {
      if (tag === "h2") {
        currentLabel = cleanHeadingLabel(el.innerHTML, currentLabel);
      }
      blocks.push({
        kind: "html",
        label: currentLabel,
        html: el.outerHTML,
        keepWithNext: true,
      });
      return;
    }

    if (tag === "table") {
      const thead = el.querySelector("thead");
      const tbody = el.querySelector("tbody");
      const rows = Array.from(
        (tbody ?? el).querySelectorAll(":scope > tr")
      ).filter((r) => !thead?.contains(r));

      // Keep small tables intact; split large multi-row tables into individual row-pairs
      // with repeating <thead> so they flow cleanly across pages with ZERO inner scroll.
      if (thead && rows.length > 6) {
        const groupId = nextTableGroup++;
        const theadHtml = thead.outerHTML;
        const rowsPerChunk = 1; // pack exact row-by-row; same-page chunks merge cleanly back into 1 table!
        for (let i = 0; i < rows.length; i += rowsPerChunk) {
          const slice = rows.slice(i, i + rowsPerChunk).map((r) => r.outerHTML);
          blocks.push({
            kind: "html",
            label: currentLabel,
            tableGroupId: groupId,
            tableHeadHtml: theadHtml,
            tableRowsHtml: slice,
            html: `<table>${theadHtml}<tbody>${slice.join("")}</tbody></table>`,
          });
        }
        return;
      }

      blocks.push({
        kind: "html",
        label: currentLabel,
        html: el.outerHTML,
      });
      return;
    }

    // Split long lists gently so they don't leave giant empty gaps at the bottom of a page
    if (tag === "ul" || tag === "ol") {
      const items = Array.from(el.querySelectorAll(":scope > li"));
      const threshold = splitRows ? 2 : 3;
      if (items.length > threshold) {
        const startAttr = Number(el.getAttribute("start") || "1");
        const chunkSize = splitRows ? 1 : 2;
        const cls = el.getAttribute("class");
        const clsAttr = cls ? ` class="${cls}"` : "";
        for (let i = 0; i < items.length; i += chunkSize) {
          const slice = items.slice(i, i + chunkSize).map((li) => li.outerHTML);
          const extraStart = tag === "ol" ? ` start="${startAttr + i}"` : "";
          blocks.push({
            kind: "html",
            label: currentLabel,
            html: `<${tag}${clsAttr}${extraStart}>${slice.join("")}</${tag}>`,
          });
        }
        return;
      }
      blocks.push({
        kind: "html",
        label: currentLabel,
        html: el.outerHTML,
      });
      return;
    }

    // Keep compact handwritten blocks intact on wide pages; unwrap rows on narrow mobile pages
    // so tall stacked blocks NEVER get clipped inside a single phone screen!
    if (tag === "div") {
      const cls = el.getAttribute("class") || "";
      const isRowContainer = /\b(hand-row|hand-grid-2)\b/.test(cls);
      const isAtomicCard =
        /\b(hand-sticky|hand-oval|hand-oval-green|hand-oval-blue|hand-rev|hand-mcq|hand-sheet-head)\b/.test(
          cls
        );
      if (isAtomicCard || (isRowContainer && !splitRows)) {
        const headingEl = el.querySelector("h2.hand-sec");
        if (headingEl) {
          currentLabel = cleanHeadingLabel(headingEl.innerHTML, currentLabel);
        }
        blocks.push({
          kind: "html",
          label: currentLabel,
          html: el.outerHTML,
        });
        return;
      }
      const hasTableOrHead = el.querySelector("table, h2, h3, ul, ol, p, div");
      if (hasTableOrHead) {
        for (const child of Array.from(el.children)) {
          pushElement(child);
        }
        return;
      }
    }

    const outer = el.outerHTML.trim();
    if (!outer) return;
    // Keep bold "Table X — ..." captions glued to the table right underneath!
    const textOnly = (el.textContent || "").trim();
    const isTableCaption =
      tag === "p" && /^Table\s+\d+(\.\d+)?\b/i.test(textOnly) && textOnly.length < 140;

    blocks.push({
      kind: "html",
      label: currentLabel,
      html: outer,
      ...(isTableCaption ? { keepWithNext: true } : {}),
    });
  };

  for (const seg of segments) {
    if (seg.kind === "token" && seg.tType && seg.tId) {
      blocks.push({
        kind: "token",
        label: currentLabel,
        tokenType: seg.tType,
        tokenId: seg.tId,
      });
      continue;
    }
    const doc = parser.parseFromString(`<body>${seg.raw}</body>`, "text/html");
    for (const child of Array.from(doc.body.children)) {
      pushElement(child);
    }
  }

  return blocks;
}

/**
 * Merges consecutive chunks belonging to the same table into a single clean <table>,
 * so multi-row tables seamlessly recombine on the same page and repeat <thead> on splits.
 */
export function compileBlocksToPageHtml(blocks: BookFlowBlock[]): string {
  const parts: string[] = [];
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    if (b.kind === "token") {
      parts.push(`[[${b.tokenType}:${b.tokenId}]]`);
      i += 1;
      continue;
    }
    if (b.tableGroupId && b.tableHeadHtml && b.tableRowsHtml) {
      const gid = b.tableGroupId;
      const thead = b.tableHeadHtml;
      const rows: string[] = [...b.tableRowsHtml];
      let j = i + 1;
      while (j < blocks.length && blocks[j].tableGroupId === gid) {
        if (blocks[j].tableRowsHtml) {
          rows.push(...blocks[j].tableRowsHtml!);
        }
        j += 1;
      }
      parts.push(`<table>${thead}<tbody>${rows.join("")}</tbody></table>`);
      i = j;
      continue;
    }
    if (b.html) {
      parts.push(b.html);
    }
    i += 1;
  }
  return parts.join("\n");
}

/**
 * Conservative height estimate for embedded visual/calculator tokens so they never clip.
 */
export function estimateTokenHeight(
  tokenType: "visual" | "calc",
  tokenId: string,
  innerWidth: number,
  visuals?: Record<string, LearningVisual>
): number {
  if (tokenType === "calc") {
    return 470;
  }
  const dbVis = visuals?.[tokenId];
  if (dbVis && dbVis.width > 0 && dbVis.height > 0) {
    const renderedW = Math.min(innerWidth, Math.max(320, Math.min(dbVis.width, 760)));
    return Math.round(renderedW * (dbVis.height / dbVis.width)) + 115;
  }
  if (tokenId === "img-ch1-saving" || tokenId === "img-ch3-intermediaries") {
    // 16:9 image + caption + margins
    return Math.round(innerWidth * 0.5625) + 74;
  }
  if (tokenId === "polity-timeline-1773-1950") {
    // Vertical timeline (600x410) + title + caption + margins
    return Math.round(Math.min(innerWidth, 580) * (410 / 600)) + 115;
  }
  if (tokenId.startsWith("history-map-")) {
    return Math.round(Math.min(innerWidth, 620) * (400 / 640)) + 110;
  }
  if (tokenId === "history-timeline-1740-1856" || tokenId === "history-timeline-1857-1909" || tokenId === "history-timeline-1909-1927") {
    return Math.round(Math.min(innerWidth, 590) * (452 / 600)) + 115;
  }
  if (tokenId === "history-map-revolutionary-centres") {
    return Math.round(Math.min(innerWidth, 620) * (280 / 640)) + 110;
  }
  if (tokenId === "history-gandhi-early-satyagrahas") {
    return Math.round(Math.min(innerWidth, 620) * (205 / 640)) + 110;
  }
  if (tokenId === "history-rtc-and-pacts-matrix") {
    return Math.round(Math.min(innerWidth, 620) * (160 / 640)) + 110;
  }
  if (tokenId === "history-ina-campaign-map") {
    return Math.round(Math.min(innerWidth, 620) * (120 / 640)) + 110;
  }
  if (tokenId === "history-title-evolution-ladder") {
    return Math.round(Math.min(innerWidth, 590) * (220 / 600)) + 110;
  }
  if (tokenId === "history-timeline-1927-1947") {
    return Math.round(Math.min(innerWidth, 590) * (404 / 600)) + 115;
  }
  if (tokenId === "history-reforms-matrix") {
    return Math.round(Math.min(innerWidth, 620) * (288 / 640)) + 110;
  }
  if (tokenId === "history-princely-states-stages") {
    return Math.round(Math.min(innerWidth, 620) * (132 / 640)) + 115;
  }
  if (tokenId === "history-carnatic-wars-matrix" || tokenId === "history-dual-system-flow") {
    return Math.round(Math.min(innerWidth, 620) * (250 / 620)) + 110;
  }
  // SVG editorial diagrams + caption + margins
  return Math.max(250, Math.min(360, Math.round(innerWidth * 0.52) + 70));
}
