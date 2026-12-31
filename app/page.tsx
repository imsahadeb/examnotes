import { Suspense } from "react";
import type { Metadata } from "next";
import { LearnHubClient } from "@/components/LearnHubClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
  getCachedSettings,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Government Exam Notes — Subject-Wise Study Reader",
  description:
    "Structured, distraction-free government exam notes for UPSC, SSC, Banking, Railways, and State PSC covering Polity, History, Geography, Economy, Science, Aptitude, Reasoning, and Current Affairs.",
  alternates: {
    canonical: "/",
  },
};

interface HomePageProps {
  searchParams: Promise<{ q?: string }>;
}

async function NotesHubContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [settings, modules, chapters, resolvedParams] = await Promise.all([
    getCachedSettings().catch(() => ({ siteName: "ExamNotes" })),
    getCachedLearningModules(),
    getCachedLearningChapters(),
    searchParams,
  ]);

  const siteName =
    !settings.siteName ||
    /investing\s*radar|markets\s*daily|market\s*desk|share\s*markets/i.test(
      settings.siteName
    )
      ? "ExamNotes"
      : settings.siteName;
  const initialQuery = resolvedParams?.q?.trim() ?? "";

  const lightweightChapters = chapters.map((c) => ({
    id: c.id,
    moduleId: c.moduleId,
    slug: c.slug,
    chapterNumber: c.chapterNumber,
    title: c.title,
    summary: c.summary,
  }));

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader siteName={siteName} />
      <main className="w-full flex-1 px-4 py-9 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-6">
          <h1 className="font-sans text-[36px] font-bold leading-tight tracking-tight text-[#111827] sm:text-[42px]">
            Government Exam Notes
          </h1>
          <p className="mt-2 text-[15.5px] leading-relaxed text-[#4b5563]">
            Structured, subject-wise study notes and practice quizzes for UPSC, SSC, Banking, Railways, and State PSC exams.
          </p>
        </div>

        <LearnHubClient
          modules={modules}
          chapters={lightweightChapters}
          initialQuery={initialQuery}
        />
      </main>
      <SiteFooter siteName={siteName} />
    </div>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
            <div className="h-10 w-1/2 animate-pulse bg-gray-100" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-44 animate-pulse rounded bg-gray-100" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <NotesHubContent searchParams={searchParams} />
    </Suspense>
  );
}
