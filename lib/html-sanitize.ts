import sanitizeHtml from "sanitize-html";
import type { ArticleSection } from "./types";
import { decodeHtmlEntities } from "./utils";

const ALLOWED_TAGS = [
  "h2",
  "h3",
  "h4",
  "p",
  "br",
  "hr",
  "strong",
  "b",
  "em",
  "i",
  "small",
  "u",
  "s",
  "del",
  "mark",
  "blockquote",
  "ul",
  "ol",
  "li",
  "a",
  "img",
  "code",
  "pre",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "div",
  "span",
  "figure",
  "figcaption",
];

export function sanitizeRichHtml(input: string): string {
  if (!input || !input.trim()) return "";
  return sanitizeHtml(input, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "target", "rel", "title"],
      img: ["src", "alt", "title", "width", "height", "class", "loading"],
      h2: ["id", "class"],
      h3: ["id", "class"],
      h4: ["id", "class"],
      p: ["class"],
      ul: ["class"],
      ol: ["class"],
      li: ["class"],
      table: ["class"],
      th: ["colspan", "rowspan", "class"],
      td: ["colspan", "rowspan", "class"],
      div: ["class"],
      span: ["class"],
      mark: ["class"],
      figure: ["class"],
      figcaption: ["class"],
      code: ["class"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: {
      img: ["http", "https", "data"],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = (attribs.href || "").trim();
        const isExternal = /^https?:\/\//i.test(href);
        if (isExternal) {
          return {
            tagName,
            attribs: {
              ...attribs,
              href,
              target: "_blank",
              rel: "noopener noreferrer",
            },
          };
        }
        return {
          tagName,
          attribs: {
            ...attribs,
            href: href || "#",
          },
        };
      },
    },
  }).trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Convert simple inline Markdown links [text](url) and bold **text** into HTML
 * when hydrating the rich text editor from an existing AI-generated article.
 */
function inlineMarkdownToHtml(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g,
    '<a href="$2">$1</a>'
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return out;
}

export function sectionsToHtml(sections: ArticleSection[]): string {
  if (!sections || sections.length === 0) return "";
  return sections
    .map((sec) => {
      const heading = sec.heading?.trim()
        ? `<h2>${escapeHtml(sec.heading.trim())}</h2>`
        : "";
      const paragraphs = (sec.body || "")
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${inlineMarkdownToHtml(p).replace(/\n/g, "<br />")}</p>`)
        .join("\n");
      return [heading, paragraphs].filter(Boolean).join("\n");
    })
    .filter(Boolean)
    .join("\n\n");
}

export function htmlToPlainText(html: string): string {
  if (!html) return "";
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
}

export function countWordsInHtml(html: string): number {
  const plain = htmlToPlainText(html);
  if (!plain) return 0;
  return plain.split(/\s+/).filter(Boolean).length;
}

export function estimateReadTimeFromText(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export interface HtmlHeadingItem {
  id: string;
  label: string;
}

/**
 * Adds deterministic anchor IDs to h2 tags and returns TOC entries.
 */
export function injectHeadingAnchors(html: string): {
  html: string;
  headings: HtmlHeadingItem[];
} {
  const headings: HtmlHeadingItem[] = [];
  let idx = 0;
  const updated = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_full, attrs, inner) => {
    idx += 1;
    const label = decodeHtmlEntities(
      sanitizeHtml(inner, { allowedTags: [], allowedAttributes: {} })
    )
      .replace(/\s+/g, " ")
      .trim();
    const idMatch = String(attrs).match(/id=["']([^"']+)["']/i);
    const id = idMatch ? idMatch[1] : `section-${idx}`;
    if (label) {
      headings.push({ id, label });
    }
    const cleanAttrs = String(attrs).replace(/\s*id=["'][^"']*["']/gi, "");
    return `<h2 id="${id}"${cleanAttrs}>${inner}</h2>`;
  });
  return { html: updated, headings };
}
