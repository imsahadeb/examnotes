import { Suspense } from "react";
import { LearnBookProvider } from "@/components/LearnBookReader";
import { LearnLanguageProvider } from "@/components/LearnLanguage";
import { LearnSidebar } from "@/components/LearnSidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
  getCachedSettings,
} from "@/lib/public-cache";

async function LearnModuleShell({ children }: { children: React.ReactNode }) {
  const [settings, modules, chapters] = await Promise.all([
    getCachedSettings(),
    getCachedLearningModules(),
    getCachedLearningChapters(),
  ]);

  const siteName =
    !settings.siteName ||
    /investing\s*radar|markets\s*daily|market\s*desk|share\s*markets/i.test(
      settings.siteName
    )
      ? "ExamNotes"
      : settings.siteName;

  return (
    <LearnLanguageProvider>
      <LearnBookProvider>
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader siteName={siteName} />

          <main className="w-full flex-1 px-0 py-4 sm:px-6 sm:py-7 lg:px-8">
            <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
              <LearnSidebar modules={modules} chapters={chapters} />
              <div className="min-w-0 flex-1">{children}</div>
            </div>
          </main>

          <SiteFooter siteName={siteName} />
        </div>
      </LearnBookProvider>
    </LearnLanguageProvider>
  );
}

export default function LearnModuleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
            <div className="h-8 w-1/3 animate-pulse bg-gray-100" />
          </div>
        </div>
      }
    >
      <LearnModuleShell>{children}</LearnModuleShell>
    </Suspense>
  );
}
