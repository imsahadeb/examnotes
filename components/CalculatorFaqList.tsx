"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "./FaqAccordion";

export function CalculatorFaqList({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="mt-10 border-t border-[#e6e6e6] pt-8">
      <h2 className="mb-4 text-[22px] font-medium tracking-[-0.01em] text-[#222222]">
        Frequently Asked Questions
      </h2>
      <div className="divide-y divide-[#ececec] border-y border-[#ececec]">
        {items.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIdx(open ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[14.5px] font-medium text-[#171725] transition hover:text-[#be1f24]"
              >
                <span className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#be1f24]" />
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#777777] transition-transform",
                    open && "rotate-180 text-[#be1f24]"
                  )}
                />
              </button>
              {open && (
                <div className="pb-4 pl-4 pr-6 text-[14px] leading-[1.7] text-[#555555]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
