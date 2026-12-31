import { Suspense } from "react";
import { ResetPasswordClient } from "@/components/ResetPasswordClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center px-4 py-12">
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-6 py-7 sm:px-8 sm:py-8">
          <h1 className="text-[21px] font-bold tracking-[-0.01em] text-[#111827]">
            Choose a new password
          </h1>
          <p className="mt-1 text-[13px] text-[#64748b]">
            Set a new password for your ExamNotes account.
          </p>
          <Suspense
            fallback={<div className="mt-5 h-32 animate-pulse bg-[#f8fafc]" />}
          >
            <ResetPasswordClient />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
