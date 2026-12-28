import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { LearnHubClient } from "@/components/LearnHubClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
  getCachedSettings,
} from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Learn Stock Market & Personal Finance",
  description:
    "Free, visual, step-by-step Indian stock market learning modules covering equity investing, mutual funds, technical & fundamental analysis, taxation, F&O, and risk management.",
};

async function LearnHubContent() {
  await connection();
  const [settings, modules, chapters] = await Promise.all([
    getCachedSettings(),
    getCachedLearningModules(),
    getCachedLearningChapters(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader siteName={settings.siteName} />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-6">
          <h1 className="font-sans text-[36px] font-bold leading-tight tracking-tight text-[#111827] sm:text-[42px]">
            Modules
          </h1>
          <p className="mt-2 text-[15.5px] leading-relaxed text-[#4b5563]">
            Structured, free lessons on Indian stock markets, mutual funds, fundamental and technical analysis, taxation, and derivatives.
          </p>
        </div>

        <LearnHubClient modules={modules} chapters={chapters} />
      </main>
      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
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
      <LearnHubContent />
    </Suspense>
  );
}
