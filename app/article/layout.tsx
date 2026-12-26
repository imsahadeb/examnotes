import { Suspense } from "react";
import { ArticleSidebar, ArticleSidebarSkeleton } from "@/components/ArticleSidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function ArticleSectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">{children}</div>
          <Suspense fallback={<ArticleSidebarSkeleton />}>
            <ArticleSidebar />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
