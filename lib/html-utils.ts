import type { ArticleSection } from "./types";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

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

/**
 * Pure browser-safe converter from structured article sections[] to HTML
 * for pre-populating the rich text editor.
 */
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
