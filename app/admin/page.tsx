import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { Session } from "next-auth";
import { auth } from "@/auth";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getAuthUserById } from "@/lib/learn-progress-db";

export const metadata: Metadata = {
  title: "Admin Panel — ExamNotes",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  await connection();
  const session: Session | null = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;

  if (!userId) {
    redirect("/login?callbackUrl=/admin");
  }

  const dbUser = await getAuthUserById(userId).catch(() => null);
  if (!dbUser || dbUser.isBlocked || dbUser.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4">
        <div className="w-full max-w-md border border-[#cbd5e1] border-t-2 border-t-[#b91c1c] bg-white p-6 text-center">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#b91c1c]">
            403 · Access Denied
          </div>
          <h1 className="mt-2 text-[20px] font-bold text-[#111827]">
            Admin access required
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#64748b]">
            Your account does not have administrator privileges.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/learn"
              className="rounded-[3px] bg-[#1e3a8a] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#172e6e]"
            >
              Go to Study Notes
            </Link>
            <Link
              href="/login?callbackUrl=/admin"
              className="rounded-[3px] border border-[#cbd5e1] bg-white px-4 py-2 text-[13px] font-semibold text-[#334155] transition hover:border-[#1e3a8a]"
            >
              Switch account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa] text-[15px] font-medium text-[#4b5563]">
          Checking admin session...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
