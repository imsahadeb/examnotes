import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { AdminDashboard } from "@/components/AdminDashboard";
import { isServerSessionValid } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Panel — InvestingRadar",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  await connection();
  const valid = await isServerSessionValid().catch(() => false);
  if (!valid) {
    redirect("/admin/login");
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
