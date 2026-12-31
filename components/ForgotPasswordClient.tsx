"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export function ForgotPasswordClient() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || "Could not send reset link.");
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
      <div className="mt-5 rounded-[3px] border border-[#bbf7d0] bg-[#f0fdf4] px-3.5 py-3 text-[13px] leading-relaxed text-[#14532d]">
        If an account exists for <strong>{email}</strong>, a password reset link has been sent. Please check your inbox.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
      <div>
        <label
          htmlFor="forgot-email"
          className="mb-1 block text-[12px] font-semibold text-[#334155]"
        >
          Email address
        </label>
        <input
          id="forgot-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] placeholder:text-[#94a3b8] focus:border-[#1e3a8a] focus:outline-none"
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
        <span>Send reset link</span>
      </button>
    </form>
  );
}
