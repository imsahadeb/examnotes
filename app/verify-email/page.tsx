import { Suspense } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VerifyEmailClient } from "@/components/VerifyEmailClient";

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center px-4 py-12">
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-6 py-7 sm:px-8 sm:py-8">
          <h1 className="text-[21px] font-bold tracking-[-0.01em] text-[#111827]">
            Email Verification
          </h1>
          <Suspense
            fallback={<div className="mt-5 h-20 animate-pulse bg-[#f8fafc]" />}
          >
            <VerifyEmailClient />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
