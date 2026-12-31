"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export function VerifyEmailClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [status, setStatus] = useState<"loading" | "ok" | "error">(
    token ? "loading" : "error"
  );
  const [message, setMessage] = useState(
    token ? "" : "Missing verification token."
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    void fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
          email?: string | null;
        };
        if (cancelled) return;
        if (!res.ok) {
          setStatus("error");
          setMessage(data.error || "Verification link is invalid or expired.");
        } else {
          setStatus("ok");
          setMessage(
            data.email
              ? `${data.email} has been verified.`
              : "Your email address has been verified."
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
          setMessage("Could not verify email right now. Please try again.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (status === "loading") {
    return (
      <div className="mt-5 flex items-center gap-2 text-[13.5px] text-[#475569]">
        <Loader2 className="h-4 w-4 animate-spin text-[#1e3a8a]" />
        <span>Verifying your email...</span>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-4">
      <div
        className={`rounded-[3px] border px-3.5 py-3 text-[13px] ${
          status === "ok"
            ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#14532d]"
            : "border-[#fca5a5] bg-[#fef2f2] text-[#991b1b]"
        }`}
      >
        {message}
      </div>
      <Link
        href={status === "ok" ? "/learn" : "/login"}
        className="flex h-10 w-full items-center justify-center rounded-[3px] bg-[#1e3a8a] text-[13.5px] font-semibold text-white transition hover:bg-[#172e6e]"
      >
        {status === "ok" ? "Continue to Study Notes" : "Back to sign in"}
      </Link>
    </div>
  );
}
