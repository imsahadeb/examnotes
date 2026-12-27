"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Loader2, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

type Mode = "loading" | "bootstrap" | "password" | "totp";

interface AuthStatusResponse {
  configured: boolean;
  totpEnabled: boolean;
  authenticated: boolean;
  pendingTotp: boolean;
  lockedUntil: string | null;
}

export function AdminLoginClient() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("loading");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Bootstrap state
  const [adminKey, setAdminKey] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Login state
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [useRecovery, setUseRecovery] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/auth/status", { cache: "no-store" });
        const data = (await res.json()) as AuthStatusResponse;
        if (cancelled) return;
        if (!res.ok) {
          setError("Could not reach authentication service. Check DATABASE_URL.");
          setMode("password");
          return;
        }
        if (data.authenticated) {
          router.replace("/admin");
          return;
        }
        if (!data.configured) {
          setMode("bootstrap");
        } else if (data.pendingTotp) {
          setMode("totp");
        } else {
          setMode("password");
        }
      } catch {
        if (!cancelled) {
          setError("Network error while checking admin status.");
          setMode("password");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function handleBootstrap(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 10) {
      setError("Password must be at least 10 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth/bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminKey: adminKey.trim(), password: newPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Setup failed.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error during setup.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        requireTotp?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      if (data.requireTotp) {
        setPassword("");
        setCode("");
        setMode("totp");
        setNotice("Password verified. Enter the 6-digit code from your authenticator app.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleTotpVerify(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth/verify-totp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim() }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        usedRecoveryCode?: boolean;
        recoveryCodesRemaining?: number;
      };
      if (!res.ok) {
        if (res.status === 401 && data.error?.toLowerCase().includes("expired")) {
          setMode("password");
        }
        setError(data.error || "Invalid verification code.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error while verifying code.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8fafc] px-4 py-10 font-sans text-[#171725]">
      <div className="mb-6">
        <BrandLogo siteName="InvestingRadar" size="md" />
      </div>

      <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-7 shadow-sm">
        {mode === "loading" && (
          <div className="flex items-center justify-center py-10 text-[14px] text-gray-500">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#be1f24]" />
            Checking security status...
          </div>
        )}

        {mode === "bootstrap" && (
          <>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-[#be1f24]">
              <KeyRound className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-[24px] font-semibold text-[#171725]">
              One-Time Admin Setup
            </h1>
            <p className="mt-1 text-[13.5px] leading-relaxed text-gray-500">
              Create your owner password using{" "}
              <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[12px] text-[#171725]">
                ADMIN_API_KEY
              </code>{" "}
              from <code className="font-mono text-[12px]">.env.local</code>. This screen
              permanently locks once completed.
            </p>

            {error && (
              <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-[#b91c1c]">
                {error}
              </div>
            )}

            <form onSubmit={handleBootstrap} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-gray-600">
                  Admin API Key
                </label>
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Paste ADMIN_API_KEY from .env.local"
                  required
                  className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-[14px] focus:border-[#be1f24] focus:outline-none focus:ring-2 focus:ring-[#be1f24]/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-gray-600">
                  New Admin Password (min 10 chars)
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={10}
                  className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-[14px] focus:border-[#be1f24] focus:outline-none focus:ring-2 focus:ring-[#be1f24]/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-gray-600">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={10}
                  className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-[14px] focus:border-[#be1f24] focus:outline-none focus:ring-2 focus:ring-[#be1f24]/15"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#be1f24] px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#9f191d] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Create Admin Account &amp; Lock Setup
              </button>
            </form>
          </>
        )}

        {mode === "password" && (
          <>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-[#be1f24]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-[24px] font-semibold text-[#171725]">
              Admin Sign In
            </h1>
            <p className="mt-1 text-[13.5px] text-gray-500">
              Restricted editorial dashboard. Enter your owner password to continue.
            </p>

            {error && (
              <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-[#b91c1c]">
                {error}
              </div>
            )}

            <form onSubmit={handlePasswordLogin} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-gray-600">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  autoFocus
                  required
                  className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-[14px] focus:border-[#be1f24] focus:outline-none focus:ring-2 focus:ring-[#be1f24]/15"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#be1f24] px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#9f191d] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Continue
              </button>
            </form>
          </>
        )}

        {mode === "totp" && (
          <>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#1e3a8a]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-[24px] font-semibold text-[#171725]">
              Two-Factor Verification
            </h1>
            <p className="mt-1 text-[13.5px] text-gray-500">
              {useRecovery
                ? "Enter one of your single-use offline recovery codes."
                : "Open Google Authenticator, Authy, or 1Password and enter the 6-digit code."}
            </p>

            {notice && !error && (
              <div className="mt-4 rounded-md border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[13px] text-[#1e3a8a]">
                {notice}
              </div>
            )}

            {error && (
              <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-[#b91c1c]">
                {error}
              </div>
            )}

            <form onSubmit={handleTotpVerify} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-gray-600">
                  {useRecovery ? "Recovery Code" : "6-Digit Code"}
                </label>
                <input
                  type="text"
                  inputMode={useRecovery ? "text" : "numeric"}
                  autoComplete="one-time-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={useRecovery ? "XXXXX-XXXXX" : "123456"}
                  autoFocus
                  required
                  className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-center font-mono text-[18px] font-bold tracking-[0.2em] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1e3a8a] px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#172554] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Verify &amp; Enter Admin
              </button>
            </form>

            <div className="mt-4 flex items-center justify-between text-[12.5px]">
              <button
                type="button"
                onClick={() => {
                  setUseRecovery((r) => !r);
                  setCode("");
                  setError(null);
                }}
                className="font-medium text-[#1e3a8a] hover:underline"
              >
                {useRecovery ? "Use 6-digit app code" : "Use a recovery code"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("password");
                  setCode("");
                  setError(null);
                }}
                className="text-gray-500 hover:text-[#171725]"
              >
                Start over
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
