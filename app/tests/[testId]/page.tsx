import { Suspense } from "react";
import type { Metadata } from "next";
import type { Session } from "next-auth";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import { CbtExamClient } from "@/components/CbtExamClient";

export const metadata: Metadata = {
  title: "Mock Test — ExamNotes CBT",
  robots: { index: false, follow: false },
};

async function TestRunner({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  await connection();
  const [{ testId }, session] = await Promise.all([
    params,
    auth() as Promise<Session | null>,
  ]);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/tests/${testId}`)}`);
  }
  return <CbtExamClient testId={testId} />;
}

export default function TestPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] text-[13px] text-[#64748b]">
          Loading exam...
        </div>
      }
    >
      <TestRunner params={params} />
    </Suspense>
  );
}
