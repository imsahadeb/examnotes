import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function TrustPageLayout({
  title,
  subtitle,
  updatedAt = "December 2026",
  children,
}: {
  title: string;
  subtitle: string;
  updatedAt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#b91c1c] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to InvestingRadar
        </Link>
        <div className="mt-5 border-b-2 border-[#b91c1c] pb-5">
          <h1 className="font-serif text-[34px] font-medium tracking-tight text-gray-900 sm:text-[40px]">
            {title}
          </h1>
          <p className="mt-2 text-[16px] text-gray-600">{subtitle}</p>
          <p className="mt-2 text-[12px] text-gray-400">Last updated: {updatedAt}</p>
        </div>
        <div className="mt-8 space-y-6 text-[15px] leading-[1.75] text-gray-700">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
