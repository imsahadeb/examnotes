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

const MD_LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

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
  return (
    <span
      className={cn(
        "ml-1 inline-flex items-center rounded-[2px] px-1 py-px font-mono text-[10.5px] font-semibold tabular-nums leading-tight align-baseline",
        pos
          ? "bg-emerald-50 text-[#047857]"
          : "bg-red-50 text-[#b91c1c]"
      )}
    >
      {pos ? "+" : ""}
      {q.changePercent.toFixed(2)}%
    </span>
  );
}

function autoLinkPlainText(
  text: string,
  usedSymbols: Set<string>,
  quoteMap: Map<string, ArticleTickerQuote>,
  articleTickers: string[],
  keyPrefix: string
): React.ReactNode[] {
  const extraRules: EntityRule[] = articleTickers
    .filter((t) => t.length >= 2 && t.length <= 6)
    .map((t) => ({ pattern: t, symbol: t }));

  const rules = [...ENTITY_RULES, ...extraRules];
  const segments: Array<{ text: string; symbol?: string }> = [{ text }];

  for (const rule of rules) {
    if (usedSymbols.has(rule.symbol)) continue;
    const regex = new RegExp(`(^|[^A-Za-z0-9/])(${escapeRegex(rule.pattern)})(?=$|[^A-Za-z0-9/])`);
    let matched = false;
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
      matched = true;
      break;
    }
    if (matched) continue;
  }

  return segments.map((seg, idx) => {
    if (!seg.symbol) {
      return <React.Fragment key={`${keyPrefix}_${idx}`}>{seg.text}</React.Fragment>;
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
  MD_LINK_RE.lastIndex = 0;

  while ((match = MD_LINK_RE.exec(text)) !== null) {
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

    lastIndex = MD_LINK_RE.lastIndex;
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
  const hasAnyInlineLink = sections.some((s) => /\[[^\]]+\]\([^)]+\)/.test(s.body));

  return (
    <div className="mt-8 space-y-8">
      {sections.map((section, idx) => {
        const paragraphs = section.body
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);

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
                {paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>
                    {renderRichText(
                      para,
                      usedSymbols,
                      quoteMap,
                      articleTickers,
                      `s${idx}_p${pIdx}`
                    )}
                    {/* Add contextual outbound reference link on first section if article lacks inline links */}
                    {idx === 0 &&
                      pIdx === 0 &&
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
                ))}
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
