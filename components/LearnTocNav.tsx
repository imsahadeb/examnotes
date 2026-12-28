"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface LearnTocItem {
  id: string;
  label: string;
  group?: "section" | "footer";
}

export function LearnTocNav({ items }: { items: LearnTocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const computeActive = () => {
      // Bottom-of-page safeguard so Quiz / Key Takeaways always highlight cleanly
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const threshold = 150;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= threshold) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      () => {
        computeActive();
      },
      {
        rootMargin: "-100px 0px -65% 0px",
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", computeActive, { passive: true });
    // Schedule initial active check asynchronously to avoid synchronous effect setState
    const raf = window.requestAnimationFrame(computeActive);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", computeActive);
      window.cancelAnimationFrame(raf);
    };
  }, [items]);

  if (items.length === 0) return null;

  const sectionItems = items.filter((i) => i.group !== "footer");
  const footerItems = items.filter((i) => i.group === "footer");

  return (
    <div>
      <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#6b7280]">
        On this page
      </div>
      <nav className="mt-2.5 border-l border-[#e5e7eb]">
        {sectionItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-3 text-[12.5px] leading-snug transition",
                isActive
                  ? "border-l-[#b91c1c] font-semibold text-[#b91c1c]"
                  : "border-l-transparent text-[#4b5563] hover:border-l-[#d1d5db] hover:text-[#111827]"
              )}
            >
              {item.label}
            </a>
          );
        })}

        {footerItems.length > 0 && (
          <div
            className={
              sectionItems.length > 0
                ? "mt-2 border-t border-[#e5e7eb] pt-2"
                : ""
            }
          >
            {footerItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "-ml-px block border-l-2 py-1.5 pl-3 text-[12.5px] leading-snug transition",
                    isActive
                      ? "border-l-[#b91c1c] font-semibold text-[#b91c1c]"
                      : "border-l-transparent font-medium text-[#374151] hover:border-l-[#d1d5db] hover:text-[#b91c1c]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );
}
