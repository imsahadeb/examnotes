"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";
import {
  CALCULATOR_CATEGORIES,
  CALCULATORS,
  type CalculatorCategory,
} from "@/lib/calculators";
import { cn } from "@/lib/utils";
import { CalculatorIcon } from "./CalculatorIcon";

export function CalculatorsHubClient() {
  const [collapsed, setCollapsed] = useState<Partial<Record<CalculatorCategory, boolean>>>({});

  return (
    <div className="space-y-10">
      {CALCULATOR_CATEGORIES.map((category) => {
        const items = CALCULATORS.filter((c) => c.category === category);
        const isClosed = Boolean(collapsed[category]);
        return (
          <section key={category}>
            <button
              type="button"
              onClick={() =>
                setCollapsed((prev) => ({ ...prev, [category]: !prev[category] }))
              }
              className="mb-4 flex w-full items-center justify-between border-b border-[#efefef] pb-2.5 text-left"
            >
              <h2 className="text-[20px] font-medium tracking-[-0.01em] text-[#171725]">
                {category}
              </h2>
              <ChevronUp
                className={cn(
                  "h-4 w-4 text-[#777777] transition-transform",
                  isClosed && "rotate-180"
                )}
              />
            </button>

            {!isClosed && (
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((calc) => (
                  <Link
                    key={calc.slug}
                    href={`/calculators/${calc.slug}`}
                    className="group flex items-center gap-3 rounded-[4px] border border-[#e6e6e6] bg-white p-1.5 pr-4 transition hover:border-[#be1f24]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-[#fef2f2] text-[#be1f24] transition group-hover:bg-[#be1f24] group-hover:text-white">
                      <CalculatorIcon name={calc.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="text-[14px] font-medium text-[#171725] group-hover:text-[#be1f24]">
                      {calc.shortLabel}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
