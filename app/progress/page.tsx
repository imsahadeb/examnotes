import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ProgressDashboardClient } from "@/components/ProgressDashboardClient";
import { SiteHeader } from "@/components/SiteHeader";
import { getTestAttemptCountsByTestId } from "@/lib/learn-progress-db";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";
import {
  buildTestSeriesCatalog,
  buildTestSeriesCollections,
} from "@/lib/test-series-catalog";

export const metadata: Metadata = {
  title: "Study Dashboard — ExamNotes",
  description:
    "Track enrolled subjects, favorite topics, chapter progress, curated subject tests, and full-length mock test series.",
  robots: { index: false, follow: false },
};

async function ProgressContent() {
  await connection();
  const [modules, chapters, testCounts] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
    getTestAttemptCountsByTestId(),
  ]);

  const lightweightModules = modules.map((m) => ({
    id: m.id,
    slug: m.slug,
    moduleNumber: m.moduleNumber,
    title: m.title,
    plannedChapterCount: m.plannedChapterCount,
  }));

  const lightweightChapters = chapters.map((c) => ({
    id: c.id,
    moduleId: c.moduleId,
    slug: c.slug,
    chapterNumber: c.chapterNumber,
    title: c.title,
    readTimeMinutes: c.readTimeMinutes,
    quizCount: Array.isArray(c.quiz) ? c.quiz.length : 0,
  }));

  const { subjectTests, fullLengthTests } = buildTestSeriesCatalog(
    lightweightModules,
    lightweightChapters
  );
  const testSeries = buildTestSeriesCollections(
    lightweightModules,
    lightweightChapters
  );

  return (
    <ProgressDashboardClient
      modules={lightweightModules}
      chapters={lightweightChapters}
      subjectTests={subjectTests}
      fullLengthTests={fullLengthTests}
      testSeries={testSeries}
      testCounts={testCounts}
    />
  );
}

export default function ProgressPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <SiteHeader hideNavRow />
      <main className="w-full flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[calc(100vh-60px)] w-full">
              <div className="hidden w-[232px] shrink-0 border-r border-[#cbd5e1] bg-white lg:block" />
              <div className="flex-1 p-6">
                <div className="h-8 w-56 animate-pulse bg-[#e2e8f0]" />
                <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {[1, 2, 3, 4].map((k) => (
                    <div
                      key={k}
                      className="h-20 animate-pulse border border-[#cbd5e1] bg-white"
                    />
                  ))}
                </div>
              </div>
            </div>
          }
        >
          <ProgressContent />
        </Suspense>
      </main>
    </div>
  );
}
