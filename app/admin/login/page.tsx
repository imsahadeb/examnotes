import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { AdminLoginClient } from "@/components/AdminLoginClient";
import { isServerSessionValid } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Sign In — InvestingRadar",
  robots: { index: false, follow: false },
};

async function LoginGate() {
  await connection();
  const valid = await isServerSessionValid().catch(() => false);
  if (valid) {
    redirect("/admin");
  }
  return <AdminLoginClient />;
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] text-[14px] text-gray-500">
          Loading sign-in...
        </div>
      }
    >
      <LoginGate />
    </Suspense>
  );
}
