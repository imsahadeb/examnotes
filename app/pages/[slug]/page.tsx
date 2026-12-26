import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicCmsPage, buildCmsPageMetadata } from "@/components/DynamicCmsPage";

interface CustomPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CustomPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildCmsPageMetadata(slug);
}

async function CustomPageResolver({ params }: CustomPageProps) {
  const { slug } = await params;
  return <DynamicCmsPage slug={slug} allowDefaultFallback={false} />;
}

export default function CustomSitePage(props: CustomPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="h-10 w-1/2 animate-pulse bg-gray-100" />
            <div className="mt-4 h-5 w-3/4 animate-pulse bg-gray-100" />
            <div className="mt-8 h-64 animate-pulse bg-gray-100" />
          </div>
        </div>
      }
    >
      <CustomPageResolver {...props} />
    </Suspense>
  );
}
