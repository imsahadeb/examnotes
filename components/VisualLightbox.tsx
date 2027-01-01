"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

interface VisualLightboxProps {
  title: string;
  caption?: string;
  children: ReactNode;
}

export function VisualLightbox({
  title,
  caption,
  children,
}: VisualLightboxProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <figure className="my-5 rounded-[6px] border-2 border-[#1e3a8a]/25 bg-white/95 p-3 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#cbd5e1] pb-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#b91c1c]" />
            <div className="truncate text-[12px] font-bold uppercase tracking-[0.05em] text-[#b91c1c]">
              {title}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            title="Expand graphic to full screen"
            aria-label={`Expand ${title}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-[4px] border border-[#cbd5e1] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
          >
            <Maximize2 className="h-3 w-3" />
            <span className="hidden sm:inline">Full View</span>
          </button>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen(true);
            }
          }}
          title="Click to view full screen"
          className="cursor-zoom-in overflow-x-auto"
        >
          {children}
        </div>

        {caption && (
          <figcaption className="mt-2.5 border-t border-dashed border-[#cbd5e1] pt-2 text-[12px] leading-relaxed text-[#26418f]">
            {caption}
          </figcaption>
        )}
      </figure>

      {mounted &&
        open &&
        createPortal(
          <div
            data-hl-ui
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0f172a]/55 p-3 backdrop-blur-[4px] sm:p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[94vh] w-[96vw] max-w-[1280px] flex-col overflow-hidden rounded-[10px] border border-white/75 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#cbd5e1] bg-[#f8fafc] px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#b91c1c]" />
                  <span className="truncate text-[12.5px] font-bold uppercase tracking-[0.05em] text-[#b91c1c]">
                    {title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close full view"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#b91c1c] hover:text-[#b91c1c]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-1 items-center justify-center overflow-auto p-3 sm:p-5 [&_svg]:h-auto [&_svg]:max-h-[80vh] [&_svg]:w-full [&_svg]:max-w-full">
                {children}
              </div>
              {caption && (
                <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-2 text-[12px] text-[#26418f]">
                  {caption}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
