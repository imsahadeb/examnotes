"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export function LearnShareButtons({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const whatsappText = encodeURIComponent(`${title}\n${url}`);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="border-b border-[#e5e7eb] pb-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#6b7280]">
        Share
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <a
          href={`https://wa.me/?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on WhatsApp"
          aria-label="Share on WhatsApp"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#e5e7eb] bg-white text-[#4b5563] transition hover:border-[#b91c1c] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 fill-none stroke-current"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </a>

        <a
          href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on Telegram"
          aria-label="Share on Telegram"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#e5e7eb] bg-white text-[#4b5563] transition hover:border-[#b91c1c] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 fill-none stroke-current"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 2 11 13" />
            <path d="m22 2-7 20-4-9-9-4 20-7z" />
          </svg>
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on X"
          aria-label="Share on X"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#e5e7eb] bg-white text-[12px] font-bold text-[#4b5563] transition hover:border-[#b91c1c] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
        >
          𝕏
        </a>

        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on LinkedIn"
          aria-label="Share on LinkedIn"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#e5e7eb] bg-white text-[12px] font-bold text-[#4b5563] transition hover:border-[#b91c1c] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
        >
          in
        </a>

        <button
          type="button"
          onClick={handleCopy}
          title={copied ? "Copied!" : "Copy chapter link"}
          aria-label="Copy chapter link"
          className="inline-flex h-8 items-center justify-center gap-1 rounded-[2px] border border-[#e5e7eb] bg-white px-2 text-[11px] font-semibold text-[#4b5563] transition hover:border-[#b91c1c] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#047857]" />
              <span className="text-[#047857]">Copied</span>
            </>
          ) : (
            <Link2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
