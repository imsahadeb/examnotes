"use client";

import { useEffect, useRef, useState } from "react";
import { Type } from "lucide-react";
import {
  BN_FONT_OPTIONS,
  EN_FONT_OPTIONS,
  useLearnFontPrefs,
} from "@/lib/learn-font-prefs";
import { cn } from "@/lib/utils";

export function LearnFontButton() {
  const { en, bn, setEn, setBn } = useLearnFontPrefs();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handwritten = EN_FONT_OPTIONS.filter((o) => o.group === "handwritten");
  const standard = EN_FONT_OPTIONS.filter((o) => o.group === "standard");

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        title="Change English & Bengali reading fonts"
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-[3px] border px-2.5 text-[12px] font-semibold transition",
          open
            ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
            : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
        )}
      >
        <Type className="h-3.5 w-3.5" />
        <span>Font</span>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[139] bg-black/25 sm:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Reading font selector"
            className="fixed inset-x-3 top-20 z-[140] max-h-[75vh] overflow-y-auto rounded-[6px] border border-[#cbd5e1] bg-white p-3.5 shadow-2xl space-y-3 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+6px)] sm:z-40 sm:w-[280px] sm:max-h-none sm:rounded-[4px] sm:p-3 sm:shadow-xl"
          >
          <div>
            <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
              English &middot; Handwritten
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {handwritten.map((opt) => {
                const active = en === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEn(opt.id)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-[3px] border px-2 py-1.5 text-left transition",
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-white text-[#172e6e] hover:border-[#1e3a8a]"
                    )}
                  >
                    <div
                      style={{ fontFamily: opt.cssFamily }}
                      className="text-[14.5px] font-bold leading-tight"
                    >
                      {opt.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
              English &middot; Standard
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {standard.map((opt) => {
                const active = en === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEn(opt.id)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-[3px] border px-2 py-1.5 text-left transition",
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-white text-[#172e6e] hover:border-[#1e3a8a]"
                    )}
                  >
                    <div
                      style={{ fontFamily: opt.cssFamily }}
                      className="text-[13px] font-semibold leading-tight"
                    >
                      {opt.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#e2e8f0] pt-2.5">
            <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#64748b]">
              Bengali Font (বাংলা)
            </div>
            <div className="grid grid-cols-3 gap-1">
              {BN_FONT_OPTIONS.map((opt) => {
                const active = bn === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBn(opt.id)}
                    aria-pressed={active}
                    style={{ fontFamily: opt.cssFamily }}
                    className={cn(
                      "rounded-[3px] border px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight transition",
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2] text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-white text-[#172e6e] hover:border-[#1e3a8a]"
                    )}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        </>
      )}
    </div>
  );
}
