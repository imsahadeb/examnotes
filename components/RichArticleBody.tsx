import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Article, ArticleSection, SourceReference } from "@/lib/types";
import type { ArticleTickerQuote } from "./ArticleLiveTickers";
import { getArticlePath } from "@/lib/routes";
import { symbolToSlug } from "@/lib/tradingview";
import { cn, sanitizeUrl } from "@/lib/utils";

interface EntityRule {
  pattern: string;
  symbol: string;
}

// Known financial entities auto-linked to internal /markets/[slug] pages on first mention
const ENTITY_RULES: EntityRule[] = [
  { pattern: "S&P 500", symbol: "SPX" },
  { pattern: "Nasdaq Composite", symbol: "IXIC" },
  { pattern: "Nasdaq", symbol: "IXIC" },
  { pattern: "Dow Jones", symbol: "DJI" },
  { pattern: "Russell 2000", symbol: "RUT" },
  { pattern: "FTSE 100", symbol: "FTSE" },
  { pattern: "Nifty 50", symbol: "NIFTY" },
  { pattern: "Nifty Bank", symbol: "BANKNIFTY" },
  { pattern: "Sensex", symbol: "SENSEX" },
  { pattern: "Reliance Industries", symbol: "RELIANCE" },
  { pattern: "Reliance", symbol: "RELIANCE" },
  { pattern: "HDFC Bank", symbol: "HDFCBANK" },
  { pattern: "ICICI Bank", symbol: "ICICIBANK" },
  { pattern: "State Bank of India", symbol: "SBIN" },
  { pattern: "Coal India", symbol: "COALINDIA" },
  { pattern: "Indian Oil", symbol: "IOC" },
  { pattern: "REC Ltd", symbol: "RECLTD" },
  { pattern: "REC", symbol: "RECLTD" },
  { pattern: "Infosys", symbol: "INFY" },
  { pattern: "TCS", symbol: "TCS" },
  { pattern: "Wipro", symbol: "WIPRO" },
  { pattern: "Bharti Airtel", symbol: "BHARTIARTL" },
  { pattern: "Tata Motors", symbol: "TATAMOTORS" },
  { pattern: "Kotak Mahindra", symbol: "KOTAKBANK" },
  { pattern: "Nvidia", symbol: "NVDA" },
  { pattern: "NVIDIA", symbol: "NVDA" },
  { pattern: "Apple", symbol: "AAPL" },
  { pattern: "Microsoft", symbol: "MSFT" },
  { pattern: "Amazon", symbol: "AMZN" },
  { pattern: "Alphabet", symbol: "GOOGL" },
  { pattern: "Google", symbol: "GOOGL" },
  { pattern: "Meta Platforms", symbol: "META" },
  { pattern: "Netflix", symbol: "NFLX" },
  { pattern: "Tesla", symbol: "TSLA" },
  { pattern: "Disney", symbol: "DIS" },
  { pattern: "AMD", symbol: "AMD" },
  { pattern: "Intel", symbol: "INTC" },
  { pattern: "JPMorgan", symbol: "JPM" },
  { pattern: "Bitcoin", symbol: "BTC" },
  { pattern: "Ethereum", symbol: "ETH" },
  { pattern: "Solana", symbol: "SOL" },
  { pattern: "XRP", symbol: "XRP" },
  { pattern: "crude oil", symbol: "WTI" },
  { pattern: "Brent", symbol: "BRENT" },
  { pattern: "WTI", symbol: "WTI" },
  { pattern: "Natural gas", symbol: "NG" },
  { pattern: "natural gas", symbol: "NG" },
  { pattern: "gold", symbol: "XAU/USD" },
  { pattern: "Gold", symbol: "XAU/USD" },
  { pattern: "silver", symbol: "XAG/USD" },
  { pattern: "Silver", symbol: "XAG/USD" },
  { pattern: "EUR/USD", symbol: "EUR/USD" },
  { pattern: "GBP/USD", symbol: "GBP/USD" },
  { pattern: "USD/JPY", symbol: "USD/JPY" },
  { pattern: "USD/INR", symbol: "USD/INR" },
  { pattern: "U.S. dollar", symbol: "DXY" },
  { pattern: "dollar index", symbol: "DXY" },
];

const INLINE_TOKEN_RE =
  /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isSafeInternalHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

function renderInlineTickerBadge(
  symbol: string,
  quoteMap: Map<string, ArticleTickerQuote>
): React.ReactNode {
  const q =
    quoteMap.get(symbol.toUpperCase()) ??
    quoteMap.get(symbol.toUpperCase().replace(/\//g, "-"));
  if (!q) return null;
  const pos = q.changePercent >= 0;
  const isInr =
    q.assetClass === "equity_in" ||
    q.assetClass === "stock" ||
    q.assetClass === "index_in";
  const priceLabel =
    q.price > 0
      ? isInr
        ? `₹${q.price.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`
        : q.price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })
      : "";
  return (
    <span
      className={cn(
        "ml-1.5 inline-flex items-center gap-1 rounded-[3px] border px-1.5 py-px font-mono text-[10.5px] font-semibold tabular-nums leading-tight align-baseline no-underline",
        pos
          ? "border-emerald-200 bg-emerald-50 text-[#047857]"
          : "border-red-200 bg-red-50 text-[#b91c1c]"
      )}
    >
      {priceLabel && <span className="text-[#171725]">{priceLabel}</span>}
      <span>
        {pos ? "▲" : "▼"}
        {Math.abs(q.changePercent).toFixed(2)}%
      </span>
    </span>
  );
}

function getBoldMetricClass(raw: string): string {
  const s = raw.trim();
  if (/^[-−]\s*\d[\d,]*(?:\.\d+)?%$/.test(s)) {
    return "rounded-[3px] bg-red-50 px-1 py-px font-mono text-[0.94em] font-semibold tabular-nums text-[#b91c1c]";
  }
  if (/^\+\s*\d[\d,]*(?:\.\d+)?%$/.test(s)) {
    return "rounded-[3px] bg-emerald-50 px-1 py-px font-mono text-[0.94em] font-semibold tabular-nums text-[#047857]";
  }
  if (/^\d[\d,]*(?:\.\d+)?%$/.test(s)) {
    return "font-mono text-[0.94em] font-semibold tabular-nums text-[#047857]";
  }
  if (/^(?:₹|\$|€|£|Rs\.?\s*)\s*[\d,]+(?:\.\d+)?(?:\s*(?:L|Lakh|Cr|Crore|B|Bn|M|Mn|T))?(?:\s*Cr)?$/i.test(s)) {
    return "font-mono text-[0.94em] font-semibold tabular-nums text-[#1e3a8a]";
  }
  if (/^[\d,]+(?:\.\d+)?x?$/i.test(s)) {
    return "font-mono text-[0.94em] font-semibold tabular-nums text-[#171725]";
  }
  return "font-semibold text-gray-900";
}

function autoLinkPlainText(
  text: string,
  usedSymbols: Set<string>,
  quoteMap: Map<string, ArticleTickerQuote>,
  articleTickers: string[],
  keyPrefix: string
): React.ReactNode[] {
  const dynamicCompanyRules: EntityRule[] = [];
  for (const q of quoteMap.values()) {
    if (q.name && q.name.length >= 4 && q.name.toUpperCase() !== q.symbol.toUpperCase()) {
      dynamicCompanyRules.push({ pattern: q.name, symbol: q.symbol });
      const shortName = q.name
        .replace(/\s+(Limited|Ltd\.?|Corporation|Corp\.?|India|Industries|Enterprises|Holdings|Inc\.?|PLC)$/i, "")
        .trim();
      if (shortName.length >= 4 && shortName !== q.name) {
        dynamicCompanyRules.push({ pattern: shortName, symbol: q.symbol });
      }
    }
  }
  const extraRules: EntityRule[] = articleTickers
    .filter((t) => t.length >= 2 && t.length <= 12)
    .map((t) => ({ pattern: t, symbol: t }));

  // Prefer full/short company names first so pills attach to readable names rather than bare codes
  const rules = [...dynamicCompanyRules, ...ENTITY_RULES, ...extraRules];
  const segments: Array<{ text: string; symbol?: string }> = [{ text }];

  for (const rule of rules) {
    if (usedSymbols.has(rule.symbol)) continue;
    const regex = new RegExp(
      `(^|[^A-Za-z0-9/])(${escapeRegex(rule.pattern)})(?=$|[^A-Za-z0-9/])`
    );
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (seg.symbol) continue;
      const m = regex.exec(seg.text);
      if (!m) continue;
      const matchStart = m.index + m[1].length;
      const matchEnd = matchStart + m[2].length;
      const before = seg.text.slice(0, matchStart);
      const exact = seg.text.slice(matchStart, matchEnd);
      const after = seg.text.slice(matchEnd);
      segments.splice(
        i,
        1,
        ...(before ? [{ text: before }] : []),
        { text: exact, symbol: rule.symbol },
        ...(after ? [{ text: after }] : [])
      );
      usedSymbols.add(rule.symbol);
      break;
    }
  }

  return segments.map((seg, idx) => {
    if (!seg.symbol) {
      return (
        <React.Fragment key={`${keyPrefix}_${idx}`}>{seg.text}</React.Fragment>
      );
    }
    const slug = symbolToSlug(seg.symbol);
    return (
      <Link
        key={`${keyPrefix}_${idx}`}
        href={`/markets/${encodeURIComponent(slug)}`}
        className="font-medium text-[#1e3a8a] underline decoration-[#1e3a8a]/35 underline-offset-2 transition hover:text-[#b91c1c] hover:decoration-[#b91c1c]"
      >
        {seg.text}
        {renderInlineTickerBadge(seg.symbol, quoteMap)}
      </Link>
    );
  });
}

function renderRichText(
  text: string,
  usedSymbols: Set<string>,
  quoteMap: Map<string, ArticleTickerQuote>,
  articleTickers: string[],
  keyPrefix: string
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  INLINE_TOKEN_RE.lastIndex = 0;

  while ((match = INLINE_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plainChunk = text.slice(lastIndex, match.index);
      nodes.push(
        ...autoLinkPlainText(
          plainChunk,
          usedSymbols,
          quoteMap,
          articleTickers,
          `${keyPrefix}_p${lastIndex}`
        )
      );
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const label = match[1];
      const rawHref = match[2];
      if (isSafeInternalHref(rawHref)) {
        nodes.push(
          <Link
            key={`${keyPrefix}_in_${match.index}`}
            href={rawHref}
            className="font-medium text-[#1e3a8a] underline decoration-[#1e3a8a]/35 underline-offset-2 transition hover:text-[#b91c1c] hover:decoration-[#b91c1c]"
          >
            {label}
          </Link>
        );
      } else {
        const safeHref = sanitizeUrl(rawHref);
        if (safeHref === "#") {
          nodes.push(label);
        } else {
          nodes.push(
            <a
              key={`${keyPrefix}_ext_${match.index}`}
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-baseline gap-0.5 font-medium text-[#1e3a8a] underline decoration-[#1e3a8a]/35 underline-offset-2 transition hover:text-[#b91c1c] hover:decoration-[#b91c1c]"
            >
              {label}
              <ExternalLink className="inline h-3 w-3 shrink-0 translate-y-[1px] opacity-70" />
            </a>
          );
        }
      }
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong
          key={`${keyPrefix}_b_${match.index}`}
          className={getBoldMetricClass(match[3])}
        >
          {autoLinkPlainText(
            match[3],
            usedSymbols,
            quoteMap,
            articleTickers,
            `${keyPrefix}_bi${match.index}`
          )}
        </strong>
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <em key={`${keyPrefix}_i_${match.index}`} className="italic">
          {match[4]}
        </em>
      );
    }

    lastIndex = INLINE_TOKEN_RE.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(
      ...autoLinkPlainText(
        text.slice(lastIndex),
        usedSymbols,
        quoteMap,
        articleTickers,
        `${keyPrefix}_tail`
      )
    );
  }

  return nodes;
}

type SectionBlock =
  | { type: "paragraph"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "blockquote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

function isTableSeparatorLine(line: string): boolean {
  const cells = splitTableRow(line);
  return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function isNumericCell(val: string): boolean {
  const stripped = val.replace(/\*\*/g, "").trim();
  return /^[+-]?[₹$€£]?[\d,]+(?:\.\d+)?%?(?:\s*(?:Cr|Lakh|B|M|x))?$/i.test(
    stripped
  );
}

function parseSectionBlocks(body: string): SectionBlock[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks: SectionBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i++;
      continue;
    }

    // Markdown table: header row + separator row (| --- | --- |)
    if (
      line.includes("|") &&
      i + 1 < lines.length &&
      lines[i + 1].trim().includes("|") &&
      isTableSeparatorLine(lines[i + 1])
    ) {
      const headers = splitTableRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length) {
        const rowLine = lines[i].trim();
        if (!rowLine || !rowLine.includes("|")) break;
        const cells = splitTableRow(rowLine);
        if (cells.length >= 2) {
          rows.push(cells.slice(0, headers.length));
        }
        i++;
      }
      if (headers.length >= 2 && rows.length > 0) {
        blocks.push({ type: "table", headers, rows });
        continue;
      }
    }

    // Blockquote / pull-quote callout (> ...)
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    // Unordered list (- ... or * ... or • ...)
    if (/^[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list (1. ... / 2. ...)
    if (/^\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Paragraph (gather contiguous non-special lines)
    const paraLines: string[] = [line];
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith(">") ||
        /^[-*•]\s+/.test(next) ||
        /^\d+[.)]\s+/.test(next) ||
        (next.includes("|") &&
          i + 1 < lines.length &&
          isTableSeparatorLine(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(next);
      i++;
    }
    blocks.push({ type: "paragraph", text: paraLines.join(" ") });
  }

  return blocks;
}

export function RichInlineText({
  text,
  quotes,
  articleTickers,
}: {
  text: string;
  quotes: ArticleTickerQuote[];
  articleTickers: string[];
}) {
  const quoteMap = new Map(quotes.map((q) => [q.symbol.toUpperCase(), q]));
  const used = new Set<string>();
  return <>{renderRichText(text, used, quoteMap, articleTickers, "inline")}</>;
}

export function RichArticleBody({
  sections,
  sources,
  relatedArticles,
  quotes,
  articleTickers,
}: {
  sections: ArticleSection[];
  sources: SourceReference[];
  relatedArticles: Article[];
  quotes: ArticleTickerQuote[];
  articleTickers: string[];
}) {
  const quoteMap = new Map(quotes.map((q) => [q.symbol.toUpperCase(), q]));
  const usedSymbols = new Set<string>();
  const primarySource = sources[0];
  const inlineRelated = relatedArticles.slice(0, 2);

  // Check if any section already contains a Markdown external link
  const hasAnyInlineLink = sections.some((s) =>
    /\[[^\]]+\]\([^)]+\)/.test(s.body)
  );

  return (
    <div className="mt-8 space-y-8">
      {sections.map((section, idx) => {
        const blocks = parseSectionBlocks(section.body);

        return (
          <React.Fragment key={idx}>
            <section id={`section-${idx + 1}`} className="scroll-mt-24">
              <h2 className="font-serif text-[25px] font-medium tracking-tight text-gray-900">
                {section.heading}
              </h2>
              <div
                className="mt-3 space-y-4 leading-[1.82] text-[#1f2937]"
                style={{ fontSize: "var(--article-font-size, 16.5px)" }}
              >
                {blocks.map((block, bIdx) => {
                  if (block.type === "table") {
                    const numericCols = block.headers.map((_, colIdx) => {
                      const vals = block.rows
                        .map((r) => r[colIdx] ?? "")
                        .filter(Boolean);
                      return (
                        vals.length > 0 &&
                        vals.filter(isNumericCell).length >=
                          Math.ceil(vals.length * 0.6)
                      );
                    });

                    return (
                      <div
                        key={bIdx}
                        className="my-5 overflow-x-auto rounded-[6px] border border-[#e5e7eb] bg-white"
                      >
                        <table className="w-full min-w-[460px] border-collapse text-left text-[13.5px]">
                          <thead className="bg-[#171725] text-white">
                            <tr>
                              {block.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  className={cn(
                                    "whitespace-nowrap px-3.5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.04em]",
                                    numericCols[hIdx] && "text-right"
                                  )}
                                >
                                  {h.replace(/\*\*/g, "")}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#f1f5f9]">
                            {block.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className={cn(
                                  "transition hover:bg-[#fef2f2]/45",
                                  rIdx % 2 === 1 ? "bg-[#f8fafc]" : "bg-white"
                                )}
                              >
                                {block.headers.map((_, cIdx) => {
                                  const cell = row[cIdx] ?? "—";
                                  return (
                                    <td
                                      key={cIdx}
                                      className={cn(
                                        "px-3.5 py-2.5 align-middle text-[#1f2937]",
                                        cIdx === 0 && "font-medium text-gray-900",
                                        numericCols[cIdx] &&
                                          "whitespace-nowrap text-right font-mono text-[13px] tabular-nums"
                                      )}
                                    >
                                      {renderRichText(
                                        cell,
                                        usedSymbols,
                                        quoteMap,
                                        articleTickers,
                                        `s${idx}_t${bIdx}_r${rIdx}_c${cIdx}`
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }

                  if (block.type === "ul") {
                    return (
                      <ul
                        key={bIdx}
                        className="my-4 space-y-2 rounded-[4px] border border-[#f1f5f9] bg-[#f8fafc] px-5 py-4 text-[15.5px] leading-[1.65]"
                      >
                        {block.items.map((item, liIdx) => (
                          <li key={liIdx} className="flex items-start gap-2.5">
                            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
                            <span className="min-w-0 flex-1">
                              {renderRichText(
                                item,
                                usedSymbols,
                                quoteMap,
                                articleTickers,
                                `s${idx}_ul${bIdx}_${liIdx}`
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  if (block.type === "ol") {
                    return (
                      <ol
                        key={bIdx}
                        className="my-4 space-y-2.5 text-[15.5px] leading-[1.68]"
                      >
                        {block.items.map((item, liIdx) => (
                          <li key={liIdx} className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] bg-[#1e3a8a] font-mono text-[12px] font-bold text-white">
                              {liIdx + 1}
                            </span>
                            <span className="min-w-0 flex-1">
                              {renderRichText(
                                item,
                                usedSymbols,
                                quoteMap,
                                articleTickers,
                                `s${idx}_ol${bIdx}_${liIdx}`
                              )}
                            </span>
                          </li>
                        ))}
                      </ol>
                    );
                  }

                  if (block.type === "blockquote") {
                    return (
                      <blockquote
                        key={bIdx}
                        className="my-5 border-l-4 border-[#b91c1c] bg-[#fef2f2]/55 px-5 py-3.5 font-serif text-[17px] italic leading-[1.6] text-[#171725]"
                      >
                        {renderRichText(
                          block.text,
                          usedSymbols,
                          quoteMap,
                          articleTickers,
                          `s${idx}_bq${bIdx}`
                        )}
                      </blockquote>
                    );
                  }

                  return (
                    <p key={bIdx}>
                      {renderRichText(
                        block.text,
                        usedSymbols,
                        quoteMap,
                        articleTickers,
                        `s${idx}_p${bIdx}`
                      )}
                      {idx === 0 &&
                        bIdx === 0 &&
                        !hasAnyInlineLink &&
                        primarySource &&
                        sanitizeUrl(primarySource.url) !== "#" && (
                          <>
                            {" "}
                            <span className="text-gray-600">
                              (Background reported by{" "}
                              <a
                                href={sanitizeUrl(primarySource.url)}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="inline-flex items-baseline gap-0.5 font-medium text-[#1e3a8a] underline decoration-[#1e3a8a]/35 underline-offset-2 hover:text-[#b91c1c]"
                              >
                                {primarySource.name}
                                <ExternalLink className="inline h-3 w-3 shrink-0 translate-y-[1px] opacity-70" />
                              </a>
                              .)
                            </span>
                          </>
                        )}
                    </p>
                  );
                })}
              </div>
            </section>

            {/* Inline internal cross-link box after first section */}
            {idx === 0 && inlineRelated.length > 0 && (
              <aside className="border-y border-gray-200 bg-[#f8fafc] px-5 py-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#b91c1c]">
                  Read Also on InvestingRadar
                </div>
                <ul className="mt-2.5 space-y-2">
                  {inlineRelated.map((rel) => (
                    <li key={rel.id}>
                      <Link
                        href={getArticlePath(rel.category, rel.slug)}
                        className="group inline-flex items-start gap-2 text-[14.5px] font-medium text-[#1e3a8a] transition hover:text-[#b91c1c]"
                      >
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="underline decoration-[#1e3a8a]/25 underline-offset-2 group-hover:decoration-[#b91c1c]">
                          {rel.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
