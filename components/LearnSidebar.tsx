"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  List,
  Lock,
  X,
} from "lucide-react";
import { useLearnCompleted } from "@/components/LearnHubClient";
import { MODULE_1_PLANNED_SYLLABUS } from "@/lib/learn-seed";
import type { LearningChapter, LearningModule } from "@/lib/types";
import { cn } from "@/lib/utils";

function SidebarInner({
  modules,
  chapters,
  activeModuleSlug,
  activeChapterSlug,
  completed,
  onNavigate,
}: {
  modules: LearningModule[];
  chapters: LearningChapter[];
  activeModuleSlug: string;
  activeChapterSlug?: string;
  completed: string[];
  onNavigate?: () => void;
}) {
  const [openModuleId, setOpenModuleId] = useState<string>(() => {
    const active = modules.find((m) => m.slug === activeModuleSlug);
    return active?.id ?? modules[0]?.id ?? "";
  });

  return (
    <div className="flex h-full flex-col bg-[#f8f9fa]">
      <div className="border-b border-[#e5e7eb] px-4 py-3">
        <Link
          href="/learn"
          onClick={onNavigate}
          className="text-[12px] font-semibold text-[#1e3a8a] hover:text-[#b91c1c] hover:underline"
        >
          ← All Modules
        </Link>
      </div>

      <div className="thin-scrollbar flex-1 divide-y divide-[#eceef1] overflow-y-auto">
        {modules.map((mod) => {
          const isOpen = openModuleId === mod.id;
          const isActiveMod = mod.slug === activeModuleSlug;
          const modChapters = chapters
            .filter((c) => c.moduleId === mod.id)
            .sort((a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber);
          const publishedNums = new Set(modChapters.map((c) => c.chapterNumber));
          const upcoming =
            mod.slug === "introduction-to-stock-markets"
              ? MODULE_1_PLANNED_SYLLABUS.filter(
                  (s) => !publishedNums.has(s.chapterNumber)
                )
              : [];

          return (
            <div key={mod.id}>
              <button
                type="button"
                onClick={() =>
                  setOpenModuleId((cur) => (cur === mod.id ? "" : mod.id))
                }
                className={cn(
                  "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-[13px] transition",
                  isActiveMod
                    ? "bg-white font-semibold text-[#111827]"
                    : "font-medium text-[#374151] hover:bg-[#f1f3f5]"
                )}
              >
                <span className="truncate">
                  {mod.moduleNumber}. {mod.title}
                </span>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#6b7280]" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#9ca3af]" />
                )}
              </button>

              {isOpen && (
                <div className="border-t border-[#eceef1] bg-white py-1">
                  {modChapters.map((ch) => {
                    const isActiveCh =
                      isActiveMod && ch.slug === activeChapterSlug;
                    const isDone = completed.includes(ch.id);
                    return (
                      <Link
                        key={ch.id}
                        href={`/learn/${mod.slug}/${ch.slug}`}
                        onClick={onNavigate}
                        className={cn(
                          "flex items-start gap-2 border-l-2 py-2 pl-5 pr-3 text-[12.5px] leading-snug transition",
                          isActiveCh
                            ? "border-l-[#b91c1c] bg-[#fef2f2] font-semibold text-[#b91c1c]"
                            : "border-l-transparent text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827]"
                        )}
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                        ) : (
                          <span
                            className={cn(
                              "mt-0.5 text-[11px] tabular-nums",
                              isActiveCh ? "text-[#b91c1c]" : "text-[#9ca3af]"
                            )}
                          >
                            {ch.chapterNumber}.
                          </span>
                        )}
                        <span>{ch.title}</span>
                      </Link>
                    );
                  })}

                  {upcoming.map((s) => (
                    <div
                      key={s.chapterNumber}
                      className="flex items-start gap-2 py-1.5 pl-5 pr-3 text-[12px] leading-snug text-[#9ca3af]"
                      title="Planned chapter — coming soon"
                    >
                      <Lock className="mt-0.5 h-3 w-3 shrink-0 opacity-60" />
                      <span>
                        {s.chapterNumber}. {s.title}
                      </span>
                    </div>
                  ))}

                  {modChapters.length === 0 && upcoming.length === 0 && (
                    <div className="py-2 pl-5 pr-3 text-[12px] text-[#9ca3af]">
                      {mod.plannedChapterCount} chapters coming soon
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LearnSidebar({
  modules,
  chapters,
  activeModuleSlug,
  activeChapterSlug,
}: {
  modules: LearningModule[];
  chapters: LearningChapter[];
  activeModuleSlug?: string;
  activeChapterSlug?: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const completed = useLearnCompleted();
  const params = useParams<{ moduleSlug?: string; chapterSlug?: string }>();
  const resolvedModuleSlug =
    activeModuleSlug ??
    (typeof params?.moduleSlug === "string" ? params.moduleSlug : "");
  const resolvedChapterSlug =
    activeChapterSlug ??
    (typeof params?.chapterSlug === "string" ? params.chapterSlug : undefined);

  return (
    <>
      {/* Mobile index trigger */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex items-center gap-2 rounded-md border border-[#d1d5db] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#1e3a8a] shadow-sm"
        >
          <List className="h-4 w-4" />
          <span>Browse Chapters &amp; Modules</span>
        </button>
      </div>

      {/* Desktop flat hairline left rail (GeeksforGeeks-style) */}
      <aside className="hidden lg:block lg:w-[264px] lg:shrink-0">
        <div className="sticky top-[108px] h-[calc(100vh-124px)] overflow-hidden border-r border-[#e5e7eb] bg-[#f8f9fa]">
          <SidebarInner
            modules={modules}
            chapters={chapters}
            activeModuleSlug={resolvedModuleSlug}
            activeChapterSlug={resolvedChapterSlug}
            completed={completed}
          />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/45 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-[85vw] max-w-[320px] flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e5e7eb] px-4 py-3">
              <span className="text-[13px] font-bold text-[#111827]">
                Course Index
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded p-1 text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <SidebarInner
                modules={modules}
                chapters={chapters}
                activeModuleSlug={resolvedModuleSlug}
                activeChapterSlug={resolvedChapterSlug}
                completed={completed}
                onNavigate={() => setMobileOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
