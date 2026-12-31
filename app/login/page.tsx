import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getEnabledAuthProviders } from "@/auth";
import { LoginCardClient } from "@/components/LoginCardClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

async function LoginProvidersSection({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const safeCallback =
    params.callbackUrl && params.callbackUrl.startsWith("/")
      ? params.callbackUrl
      : "/learn";
  const enabledProviders = await getEnabledAuthProviders();

  return (
    <LoginCardClient
      enabledProviders={enabledProviders}
      callbackUrl={safeCallback}
    />
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center px-4 py-12">
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-6 py-7 sm:px-8 sm:py-8">
          <h1 className="text-[22px] font-bold tracking-[-0.01em] text-[#111827]">
            ExamNotes Account
          </h1>
          <p className="mt-1 text-[13px] text-[#64748b]">
            Save chapter progress and quiz scores across devices.
          </p>

          <div className="mt-6">
            <Suspense
              fallback={
                <div className="h-[220px] animate-pulse bg-[#f8fafc]" />
              }
            >
              <LoginProvidersSection searchParams={searchParams} />
            </Suspense>
          </div>
        </div>

        <p className="mt-4 text-center text-[12px] text-[#64748b]">
          <Link href="/learn" className="font-medium text-[#1e3a8a] hover:underline">
            Continue reading without an account
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
