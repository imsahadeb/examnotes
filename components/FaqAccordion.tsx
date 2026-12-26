"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({
  title = "FAQs",
  items,
}: {
  title?: string;
  items: FaqItem[];
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="mt-10 border-t border-gray-200 pt-6">
      <h2 className="mb-4 font-serif italic text-[24px] font-bold text-[#171725]">
        {title}
      </h2>
      <div className="divide-y divide-gray-200 border-y border-gray-200">
        {items.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIdx(open ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-[14.5px] font-semibold text-[#171725] transition hover:text-[#be1f24]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-gray-500 transition-transform",
                    open && "rotate-180 text-[#be1f24]"
                  )}
                />
              </button>
              {open && (
                <div className="mb-3 rounded-[4px] bg-[#f8fafc] px-4 py-3 text-[13.5px] leading-relaxed text-gray-700">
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
