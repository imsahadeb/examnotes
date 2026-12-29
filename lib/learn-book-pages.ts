export interface BookSectionChunk {
  label: string;
  html: string;
}

/**
 * Splits chapter HTML cleanly at <h2> boundaries so every book page keeps
 * headings, prose, tables, and embedded [[visual:...]] / [[calc:...]] blocks intact.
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
      const cleanTitle = h2Match[1]
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&ldquo;|&rdquo;/g, '"')
        .replace(/&rsquo;|&lsquo;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
      const shortLabel =
        cleanTitle.length > 34 ? `${cleanTitle.slice(0, 32).trim()}…` : cleanTitle;
      chunks.push({ label: shortLabel || `Section ${i + 1}`, html: part });
    } else {
      chunks.push({ label: "Introduction", html: part });
    }
  }

  return chunks;
}
