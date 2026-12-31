import Link from "next/link";
import { ForgotPasswordClient } from "@/components/ForgotPasswordClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center px-4 py-12">
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-6 py-7 sm:px-8 sm:py-8">
          <h1 className="text-[21px] font-bold tracking-[-0.01em] text-[#111827]">
            Reset your password
          </h1>
          <p className="mt-1 text-[13px] text-[#64748b]">
            Enter the email address for your account and we&rsquo;ll send a reset link.
          </p>
          <ForgotPasswordClient />
        </div>
        <p className="mt-4 text-center text-[12px] text-[#64748b]">
          <Link href="/login" className="font-medium text-[#1e3a8a] hover:underline">
            Back to sign in
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
