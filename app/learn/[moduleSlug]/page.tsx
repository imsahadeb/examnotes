import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Lock } from "lucide-react";
import { MODULE_1_PLANNED_SYLLABUS } from "@/lib/learn-seed";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";
import { getSiteUrl } from "@/lib/site-url";

interface Props {
  params: Promise<{ moduleSlug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { moduleSlug } = await params;
  const modules = await getCachedLearningModules();
  const mod = modules.find((m) => m.slug === moduleSlug);
  if (!mod) return { title: "Module Not Found" };
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/learn/${mod.slug}`;
  const fullTitle = `Module ${mod.moduleNumber}: ${mod.title} — Learn`;
  const ogImg = `${siteUrl}/api/learn/og?v=2&module=${encodeURIComponent(mod.slug)}`;

  return {
    title: fullTitle,
    description: mod.description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      siteName: "InvestingRadar",
      url: pageUrl,
      title: `${fullTitle} | InvestingRadar`,
      description: mod.description,
      images: [
        {
          url: ogImg,
          secureUrl: ogImg,
          width: 1200,
          height: 630,
          alt: fullTitle,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${fullTitle} | InvestingRadar`,
      description: mod.description,
      images: [ogImg],
    },
  };
}

async function ModuleDetailContent({ moduleSlug }: { moduleSlug: string }) {
  const [modules, chapters] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
  ]);

  const mod = modules.find((m) => m.slug === moduleSlug);
  if (!mod) notFound();

  const modChapters = chapters
    .filter((c) => c.moduleId === mod.id)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber);
  const publishedNums = new Set(modChapters.map((c) => c.chapterNumber));
  const upcoming =
    mod.slug === "introduction-to-stock-markets"
      ? MODULE_1_PLANNED_SYLLABUS.filter((s) => !publishedNums.has(s.chapterNumber))
      : [];

  return (
    <div className="min-w-0 max-w-3xl py-1">
      <div className="flex items-end gap-3">
        <span className="text-[44px] font-normal leading-none text-[#171725] tabular-nums">
          {mod.moduleNumber}
        </span>
        <div
          className="mb-2 h-[5px] w-40 rounded-full"
          style={{ backgroundColor: mod.accentColor }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11.5px] font-bold uppercase tracking-wide">
        <span className="rounded bg-[#eff6ff] px-2 py-0.5 text-[#1e3a8a]">
          {mod.level}
        </span>
        <span className="text-[#64748b]">
          {modChapters.length} Published · {mod.plannedChapterCount} Planned
        </span>
      </div>

      <h1 className="mt-2 font-serif text-[32px] font-semibold leading-tight text-[#111827] sm:text-[38px]">
        {mod.title}
      </h1>
      <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
        {mod.description}
      </p>

      {modChapters.length > 0 && (
        <div className="mt-5">
          <Link
            href={`/learn/${mod.slug}/${modChapters[0].slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#b91c1c] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#991b1b]"
          >
            <span>Start Chapter {modChapters[0].chapterNumber}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      <div className="mt-8 divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
        {modChapters.map((ch) => (
          <Link
            key={ch.id}
            href={`/learn/${mod.slug}/${ch.slug}`}
            className="group flex items-start justify-between gap-4 py-5 transition hover:bg-[#f8fafc] sm:px-3"
          >
            <div>
              <h2 className="text-[17px] font-bold text-[#111827] transition group-hover:text-[#b91c1c]">
                {ch.chapterNumber}. {ch.title}
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                {ch.summary}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#64748b]">
                <Clock className="h-3.5 w-3.5" />
                <span>{ch.readTimeMinutes} min read</span>
              </div>
            </div>
            <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#94a3b8] transition group-hover:translate-x-1 group-hover:text-[#b91c1c]" />
          </Link>
        ))}

        {upcoming.map((s) => (
          <div
            key={s.chapterNumber}
            className="flex items-start justify-between gap-4 py-4 opacity-70 sm:px-3"
          >
            <div>
              <div className="flex items-center gap-2 text-[15.5px] font-semibold text-[#475569]">
                <span>
                  {s.chapterNumber}. {s.title}
                </span>
                <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-[10px] font-bold uppercase text-[#64748b]">
                  Planned
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[#64748b]">
                {s.summary}
              </p>
            </div>
            <Lock className="mt-1 h-4 w-4 shrink-0 text-[#94a3b8]" />
          </div>
        ))}

        {modChapters.length === 0 && upcoming.length === 0 && (
          <div className="py-10 text-center text-[14px] text-[#64748b]">
            Chapters for this module are being prepared. Check back soon or generate them from Admin → Learn.
          </div>
        )}
      </div>
    </div>
  );
}

export default function LearnModulePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl space-y-4 py-2">
          <div className="h-10 w-1/2 animate-pulse bg-gray-100" />
          <div className="h-4 w-3/4 animate-pulse bg-gray-100" />
          <div className="h-24 w-full animate-pulse bg-gray-50" />
        </div>
      }
    >
      <ModuleResolver params={params} />
    </Suspense>
  );
}

async function ModuleResolver({ params }: Props) {
  const { moduleSlug } = await params;
  return <ModuleDetailContent moduleSlug={moduleSlug} />;
}
