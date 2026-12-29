import { Suspense } from "react";
import { LearnBookProvider } from "@/components/LearnBookReader";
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

  return (
    <LearnBookProvider>
      <div className="flex min-h-screen flex-col bg-white">
        <SiteHeader siteName={settings.siteName} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            <LearnSidebar modules={modules} chapters={chapters} />
            <div className="min-w-0 flex-1">{children}</div>
          </div>
        </main>

        <SiteFooter siteName={settings.siteName} />
      </div>
    </LearnBookProvider>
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
          <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
            <div className="h-8 w-1/3 animate-pulse bg-gray-100" />
          </div>
        </div>
      }
    >
      <LearnModuleShell>{children}</LearnModuleShell>
    </Suspense>
  );
}
