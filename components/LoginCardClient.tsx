"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Loader2 } from "lucide-react";

type ProviderId = "google" | "github" | "twitter" | "facebook";
type Mode = "signin" | "signup";

const PROVIDER_META: Array<{
  id: ProviderId;
  label: string;
}> = [
  { id: "google", label: "Google" },
  { id: "github", label: "GitHub" },
  { id: "twitter", label: "X" },
  { id: "facebook", label: "Facebook" },
];

function ProviderIcon({ id }: { id: ProviderId }) {
  if (id === "google") {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
        />
      </svg>
    );
  }
  if (id === "github") {
    return (
      <svg className="h-4 w-4 shrink-0 fill-[#111827]" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  }
  if (id === "twitter") {
    return (
      <svg className="h-3.5 w-3.5 shrink-0 fill-[#111827]" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4 shrink-0 fill-[#1877F2]" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function LoginCardClient({
  enabledProviders,
  callbackUrl = "/learn",
  onSuccess,
  onNavigate,
}: {
  enabledProviders: ProviderId[];
  callbackUrl?: string;
  onSuccess?: () => void;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [verifyNotice, setVerifyNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<ProviderId | null>(null);

  const visibleOAuth = PROVIDER_META.filter((p) => enabledProviders.includes(p.id));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setVerifyNotice(null);
    setSubmitting(true);

    try {
      if (mode === "signup") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          setError(data.error || "Could not create account.");
          setSubmitting(false);
          return;
        }
        setVerifyNotice(
          `Account created! We sent a verification link to ${email}. Please verify your email before signing in.`
        );
        setPassword("");
        setMode("signin");
        setSubmitting(false);
        return;
      }

      const signInRes = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (signInRes?.error) {
        const code = (signInRes as { code?: string }).code || "";
        if (code === "email_not_verified") {
          setError("Please verify your email address before signing in. Check your inbox for the verification link.");
        } else if (code === "account_blocked") {
          setError("Your account has been suspended. Please contact support.");
        } else {
          setError("Invalid email or password.");
        }
        setSubmitting(false);
        return;
      }

      if (onSuccess) {
        onSuccess();
        router.refresh();
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* Underline tabs */}
      <div className="mb-5 flex border-b border-[#e5e7eb]">
        {(
          [
            { id: "signin", label: "Sign in" },
            { id: "signup", label: "Create account" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setMode(tab.id);
              setError(null);
            }}
            className={`-mb-px border-b-2 px-1 pb-2.5 mr-6 text-[13.5px] font-semibold transition ${
              mode === tab.id
                ? "border-[#b91c1c] text-[#111827]"
                : "border-transparent text-[#64748b] hover:text-[#111827]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {mode === "signup" && (
          <div>
            <label
              htmlFor="auth-name"
              className="mb-1 block text-[12px] font-semibold text-[#334155]"
            >
              Full name
            </label>
            <input
              id="auth-name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] placeholder:text-[#94a3b8] focus:border-[#1e3a8a] focus:outline-none"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className="mb-1 block text-[12px] font-semibold text-[#334155]"
          >
            Email address
          </label>
          <input
            id="auth-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] placeholder:text-[#94a3b8] focus:border-[#1e3a8a] focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <label
              htmlFor="auth-password"
              className="block text-[12px] font-semibold text-[#334155]"
            >
              Password
            </label>
            {mode === "signin" && (
              <Link
                href="/forgot-password"
                onClick={() => onNavigate?.()}
                className="text-[11.5px] font-medium text-[#1e3a8a] hover:underline"
              >
                Forgot password?
              </Link>
            )}
          </div>
          <input
            id="auth-password"
            type="password"
            required
            minLength={mode === "signup" ? 8 : 1}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === "signup" ? "At least 8 characters" : "Enter password"}
            className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] placeholder:text-[#94a3b8] focus:border-[#1e3a8a] focus:outline-none"
          />
        </div>

        {verifyNotice && (
          <div className="rounded-[3px] border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-2.5 text-[12.5px] font-medium leading-relaxed text-[#14532d]">
            {verifyNotice}
          </div>
        )}

        {error && (
          <div className="rounded-[3px] border border-[#fca5a5] bg-[#fef2f2] px-3 py-2 text-[12.5px] font-medium text-[#991b1b]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting || loadingProvider !== null}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-[3px] bg-[#1e3a8a] text-[13.5px] font-semibold text-white transition hover:bg-[#172e6e] disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{mode === "signup" ? "Create account" : "Sign in"}</span>
        </button>
      </form>

      {visibleOAuth.length > 0 && (
        <>
          <div className="my-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94a3b8]">
            <span className="h-px flex-1 bg-[#e5e7eb]" />
            <span>or continue with</span>
            <span className="h-px flex-1 bg-[#e5e7eb]" />
          </div>

          <div
            className={`grid gap-2 ${
              visibleOAuth.length === 1 ? "grid-cols-1" : "grid-cols-2"
            }`}
          >
            {visibleOAuth.map((p) => {
              const isLoading = loadingProvider === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={submitting || loadingProvider !== null}
                  onClick={() => {
                    setLoadingProvider(p.id);
                    void signIn(p.id, { callbackUrl });
                  }}
                  className="flex h-9.5 items-center justify-center gap-2 rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13px] font-semibold text-[#111827] transition hover:border-[#1e3a8a] hover:bg-[#f8fafc] disabled:opacity-60"
                >
                  {isLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1e3a8a]" />
                  ) : (
                    <ProviderIcon id={p.id} />
                  )}
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
