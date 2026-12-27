"use client";

import { useState } from "react";
import { Loader2, Send, Sparkles, X } from "lucide-react";
import type { Article, SitePage } from "@/lib/types";
import { cn } from "@/lib/utils";

function guessTarget(prompt: string): "article" | "page" {
  const s = prompt.toLowerCase();
  if (/\b(create|make|build|write|generate)\s+(?:a\s+|an\s+|new\s+)?page\b/.test(s)) {
    return "page";
  }
  if (/\b(about|policy|disclaimer|terms|faq|glossary|directory|landing)\b/.test(s)) {
    return "page";
  }
  if (/\b(page|side by side|comparison page)\b/.test(s) && !/\b(article|news|story)\b/.test(s)) {
    return "page";
  }
  return "article";
}

const STARTERS = [
  "Write an article analyzing India's top PSU dividend stocks with a comparison table and outlook.",
  "Create a page comparing India's top 10 zero brokerage discount brokers side by side with a table.",
  "Write an article explaining Nifty 50 valuation trends and what investors should track next.",
];

export function AdminAiFab({
  authHeaders,
  onCreatedArticle,
  onCreatedPage,
  onError,
}: {
  authHeaders: () => HeadersInit;
  onCreatedArticle: (article: Article, providerUsed: string) => void;
  onCreatedPage: (page: SitePage, providerUsed: string) => void;
  onError: (msg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [target, setTarget] = useState<"auto" | "article" | "page">("auto");
  const [includeImages, setIncludeImages] = useState(true);
  const [includeLiveStocks, setIncludeLiveStocks] = useState(false);
  const [busy, setBusy] = useState(false);

  const detected = target === "auto" ? guessTarget(prompt) : target;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (prompt.trim().length < 6 || busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/ai-create", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          prompt: prompt.trim(),
          target,
          includeImages,
          includeLiveStocks,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI creation failed");
      if (data.kind === "page" && data.page) {
        onCreatedPage(data.page as SitePage, data.providerUsed || "LLM");
      } else if (data.kind === "article" && data.article) {
        onCreatedArticle(data.article as Article, data.providerUsed || "LLM");
      }
      setPrompt("");
      setOpen(false);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not generate content.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#1e3a8a] px-4 py-3 text-[13.5px] font-semibold text-white shadow-xl ring-2 ring-white transition hover:bg-[#be1f24]"
        aria-label="Open AI Studio"
      >
        {open ? <X className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        <span>{open ? "Close AI" : "AI Studio"}</span>
      </button>

      {/* Floating Prompt Drawer */}
      {open && (
        <div
          className="fixed bottom-20 right-6 z-50 w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
          role="dialog"
          aria-label="AI Studio Prompt Generator"
        >
          <div className="flex items-center justify-between border-b border-[#ebeef3] bg-[#f8fafc] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1e3a8a] text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-[14px] font-semibold text-[#111827]">
                  AI Studio
                </h3>
                <p className="text-[11px] text-[#6b7280]">
                  Ask to create any Article or CMS Page
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-[#6b7280] hover:bg-[#e5e7eb]"
              aria-label="Close AI Studio"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-0.5 text-[12px] font-semibold">
                {(["auto", "article", "page"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTarget(t)}
                    className={cn(
                      "rounded-md px-2.5 py-1 capitalize transition",
                      target === t
                        ? "bg-white text-[#1e3a8a] shadow-sm"
                        : "text-[#6b7280] hover:text-[#111827]"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {prompt.trim().length > 0 && (
                <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
                  Will create: {detected === "page" ? "Page" : "Article"}
                </span>
              )}
            </div>

            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={busy}
              placeholder='e.g. "Create a page comparing India top 10 brokers with table" or "Write an article on RBI repo rate impact on banks"'
              className="w-full rounded-xl border border-[#d1d5db] px-3 py-2.5 text-[13px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15 disabled:opacity-60"
            />

            <div className="flex flex-wrap gap-1.5">
              {STARTERS.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={busy}
                  onClick={() => setPrompt(s)}
                  className="rounded-full border border-[#e5e7eb] bg-[#f8fafc] px-2.5 py-0.5 text-[11px] font-medium text-[#374151] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                >
                  {idx === 0 ? "Article Example" : idx === 1 ? "Page Example" : "Market Example"}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#374151]">
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={includeImages}
                  onChange={(e) => setIncludeImages(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[#1e3a8a]"
                />
                Photos (up to 3)
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={includeLiveStocks}
                  onChange={(e) => setIncludeLiveStocks(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[#1e3a8a]"
                />
                Live NSE/BSE data
              </label>
            </div>

            <button
              type="submit"
              disabled={busy || prompt.trim().length < 6}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#be1f24] px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#9f191d] disabled:opacity-60"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating {detected === "page" ? "Page" : "Article"}...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Create Draft &amp; Open Editor
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
