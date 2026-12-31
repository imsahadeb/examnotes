import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import type { Session } from "next-auth";
import { auth } from "@/auth";
import { AccountClient } from "@/components/AccountClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAuthUserById } from "@/lib/learn-progress-db";

async function AccountContent() {
  await connection();
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;

  if (!userId) {
    return (
      <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-6 text-center">
        <p className="text-[14px] text-[#334155]">
          Please sign in to manage your account and password.
        </p>
        <Link
          href="/login?callbackUrl=/account"
          className="mt-4 inline-flex h-9 items-center justify-center rounded-[3px] bg-[#1e3a8a] px-5 text-[13px] font-semibold text-white transition hover:bg-[#172e6e]"
        >
          Sign in
        </Link>
      </div>
    );
  }

  const user = await getAuthUserById(userId);
  if (!user) {
    return (
      <div className="border border-[#cbd5e1] bg-white p-6 text-center text-[13.5px] text-[#64748b]">
        Account not found. Please sign in again.
      </div>
    );
  }

  return (
    <AccountClient
      name={user.name}
      email={user.email}
      provider={user.provider}
      hasPassword={user.hasPassword}
      emailVerified={user.emailVerified}
    />
  );
}

export default function AccountPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[600px] flex-1 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.01em] text-[#111827]">
              Account &amp; Password
            </h1>
            <p className="mt-1 text-[13px] text-[#64748b]">
              Manage your profile, email verification, and password.
            </p>
          </div>
          <Link
            href="/progress"
            className="inline-flex h-8 items-center rounded border border-[#1e3a8a] bg-white px-3 text-[12px] font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white"
          >
            My Progress &rarr;
          </Link>
        </div>
        <div className="mt-6">
          <Suspense
            fallback={<div className="h-48 animate-pulse border border-[#cbd5e1] bg-white" />}
          >
            <AccountContent />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
