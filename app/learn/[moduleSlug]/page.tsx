import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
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
  if (!mod) return { title: "Subject Not Found" };
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/learn/${mod.slug}`;
  const fullTitle = mod.title;
  const ogImg = `${siteUrl}/api/learn/og?v=3&module=${encodeURIComponent(mod.slug)}`;

  return {
    title: fullTitle,
    description: mod.description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      siteName: "ExamNotes",
      url: pageUrl,
      title: `${fullTitle} | ExamNotes`,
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
      title: `${fullTitle} | ExamNotes`,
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

  return (
    <div className="min-w-0 max-w-3xl px-4 py-1 sm:px-0">
      <div className="flex items-end gap-3">
        <span className="text-[36px] font-normal leading-none text-[#171725] tabular-nums sm:text-[44px]">
          {mod.moduleNumber}
        </span>
        <div
          className="mb-1.5 h-[4px] w-24 sm:mb-2 sm:w-40"
          style={{ backgroundColor: mod.accentColor }}
        />
      </div>

      <div className="mt-3 text-[12px] text-[#64748b] tabular-nums sm:text-[12.5px]">
        {mod.level} · {modChapters.length} published
        {mod.plannedChapterCount > modChapters.length
          ? ` of ${mod.plannedChapterCount} chapters`
          : ` ${modChapters.length === 1 ? "chapter" : "chapters"}`}
      </div>

      <h1 className="mt-2 font-serif text-[26px] font-semibold leading-tight text-[#111827] sm:text-[38px]">
        {mod.title}
      </h1>
      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569] sm:mt-3 sm:text-[15.5px]">
        {mod.description}
      </p>

      {modChapters.length > 0 && (
        <div className="mt-5">
          <Link
            href={`/learn/${mod.slug}/${modChapters[0].slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#b91c1c] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#991b1b] sm:w-auto"
          >
            <span>Start Chapter {modChapters[0].chapterNumber}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      <div className="mt-6 divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] sm:mt-8">
        {modChapters.map((ch) => (
          <Link
            key={ch.id}
            href={`/learn/${mod.slug}/${ch.slug}`}
            className="group flex items-start justify-between gap-3 py-4 transition hover:bg-[#f8fafc] sm:gap-4 sm:px-3 sm:py-5"
          >
            <div className="min-w-0 flex-1">
              <h2 className="text-[15.5px] font-bold leading-snug text-[#111827] transition group-hover:text-[#b91c1c] sm:text-[17px]">
                {ch.chapterNumber}. {ch.title}
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-[#475569] sm:text-[13.5px]">
                {ch.summary}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#64748b] sm:text-[12px]">
                <Clock className="h-3.5 w-3.5" />
                <span>{ch.readTimeMinutes} min read</span>
              </div>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94a3b8] transition group-hover:translate-x-1 group-hover:text-[#b91c1c] sm:h-5 sm:w-5" />
          </Link>
        ))}

        {modChapters.length === 0 && (
          <div className="py-10 text-center text-[14px] text-[#64748b]">
            Notes for this subject are being prepared. Check back soon.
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
