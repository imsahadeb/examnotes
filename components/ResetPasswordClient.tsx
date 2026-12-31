"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export function ResetPasswordClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!token) {
    return (
      <div className="mt-5 rounded-[3px] border border-[#fca5a5] bg-[#fef2f2] px-3.5 py-3 text-[13px] text-[#991b1b]">
        Missing or invalid reset token. Please request a new password reset link.
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not reset password.");
        setSubmitting(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mt-5 space-y-4">
        <div className="rounded-[3px] border border-[#bbf7d0] bg-[#f0fdf4] px-3.5 py-3 text-[13px] text-[#14532d]">
          Your password has been updated. You can now sign in with your new password.
        </div>
        <Link
          href="/login"
          className="flex h-10 w-full items-center justify-center rounded-[3px] bg-[#1e3a8a] text-[13.5px] font-semibold text-white transition hover:bg-[#172e6e]"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
      <div>
        <label
          htmlFor="reset-password"
          className="mb-1 block text-[12px] font-semibold text-[#334155]"
        >
          New password
        </label>
        <input
          id="reset-password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="reset-confirm"
          className="mb-1 block text-[12px] font-semibold text-[#334155]"
        >
          Confirm new password
        </label>
        <input
          id="reset-confirm"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Re-enter password"
          className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
        />
      </div>

      {error && (
        <div className="rounded-[3px] border border-[#fca5a5] bg-[#fef2f2] px-3 py-2 text-[12.5px] font-medium text-[#991b1b]">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-[3px] bg-[#1e3a8a] text-[13.5px] font-semibold text-white transition hover:bg-[#172e6e] disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Update password</span>
      </button>
    </form>
  );
}
