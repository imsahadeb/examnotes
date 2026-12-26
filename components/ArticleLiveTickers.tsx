"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Link2, Mail, TrendingDown, TrendingUp } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";

export interface ArticleTickerQuote {
  symbol: string;
  slug: string;
  name: string;
  price: number;
  changePercent: number;
  assetClass: string;
}

export function ArticleLiveTickers({
  symbols,
  initialQuotes,
}: {
  symbols: string[];
  initialQuotes: ArticleTickerQuote[];
}) {
  const [quotes, setQuotes] = useState<ArticleTickerQuote[]>(initialQuotes);

  useEffect(() => {
    if (symbols.length === 0) return;
    let cancelled = false;
    const query = encodeURIComponent(symbols.join(","));

    async function refresh() {
      try {
        const res = await fetch(`/api/article-quotes?symbols=${query}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { quotes?: ArticleTickerQuote[] };
        if (!cancelled && Array.isArray(data.quotes) && data.quotes.length > 0) {
          setQuotes(data.quotes);
        }
      } catch {
        // Keep last rendered prices silently
      }
    }

    // Fetch fresh prices shortly after mount, then every 30s
    const initialTimer = setTimeout(refresh, 500);
    const interval = setInterval(refresh, 30_000);
    return () => {
      cancelled = true;
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [symbols]);

  if (quotes.length === 0 && symbols.length === 0) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2 border-y border-gray-200 py-3">
      <span className="mr-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-gray-500">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857]" />
        </span>
        In this article
      </span>

      {quotes.length > 0
        ? quotes.map((q) => {
            const pos = q.changePercent >= 0;
            return (
              <Link
                key={q.symbol}
                href={`/markets/${encodeURIComponent(q.slug)}`}
                className="group inline-flex items-center gap-2 border border-gray-200 bg-[#f8fafc] px-2.5 py-1 text-[12px] transition hover:border-[#1e3a8a] hover:bg-white"
              >
                <span className="font-bold tracking-tight text-gray-900 group-hover:text-[#1e3a8a]">
                  {q.symbol}
                </span>
                <span className="font-mono tabular-nums text-gray-700">
                  {formatPrice(q.price, q.assetClass)}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 font-mono text-[11px] font-semibold tabular-nums",
                    pos ? "text-[#047857]" : "text-[#b91c1c]"
                  )}
                >
                  {pos ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {pos ? "+" : ""}
                  {q.changePercent.toFixed(2)}%
                </span>
              </Link>
            );
          })
        : symbols.map((sym) => (
            <Link
              key={sym}
              href={`/markets/${encodeURIComponent(sym.replace(/\//g, "-"))}`}
              className="inline-flex items-center gap-1.5 border border-gray-200 bg-[#f8fafc] px-2.5 py-1 text-[12px] font-bold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-white"
            >
              {sym}
            </Link>
          ))}
    </div>
  );
}

export function ArticleShareBar({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-[11px] font-bold uppercase tracking-wider text-gray-400 sm:inline">
        Share
      </span>
      <button
        type="button"
        onClick={handleCopy}
        title="Copy article link"
        className="inline-flex h-7 items-center gap-1 border border-gray-200 bg-white px-2 text-[11px] font-semibold text-gray-600 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#047857]" />
            Copied
          </>
        ) : (
          <Link2 className="h-3.5 w-3.5" />
        )}
      </button>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on X"
        className="inline-flex h-7 w-7 items-center justify-center border border-gray-200 bg-white text-[11px] font-bold text-gray-600 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      >
        𝕏
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on LinkedIn"
        className="inline-flex h-7 w-7 items-center justify-center border border-gray-200 bg-white text-[11px] font-bold text-gray-600 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      >
        in
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        title="Share via email"
        className="inline-flex h-7 w-7 items-center justify-center border border-gray-200 bg-white text-gray-600 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
      >
        <Mail className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
