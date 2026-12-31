import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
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
  const { testId } = await params;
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
