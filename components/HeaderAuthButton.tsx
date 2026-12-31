"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { BarChart3, Loader2, LogIn, LogOut, Settings, Shield, User, X } from "lucide-react";
import { LoginCardClient } from "@/components/LoginCardClient";

type ProviderId = "google" | "github" | "twitter" | "facebook";
let cachedProviders: ProviderId[] | null = null;

export function HeaderAuthButton() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [providers, setProviders] = useState<ProviderId[]>(cachedProviders ?? []);
  const [loadingProviders, setLoadingProviders] = useState(false);
  const [callbackUrl, setCallbackUrl] = useState("/learn");
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open && !loginOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (open && !menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setLoginOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, loginOpen]);

  useEffect(() => {
    if (!loginOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [loginOpen]);

  function openSignInModal() {
    if (typeof window !== "undefined") {
      setCallbackUrl(window.location.pathname + window.location.search);
    }
    setLoginOpen(true);
    if (cachedProviders !== null) {
      setProviders(cachedProviders);
      return;
    }
    setLoadingProviders(true);
    void fetch("/api/auth/providers-enabled", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { providers?: ProviderId[] }) => {
        const list = Array.isArray(d.providers) ? d.providers : [];
        cachedProviders = list;
        setProviders(list);
      })
      .catch(() => {
        setProviders([]);
      })
      .finally(() => setLoadingProviders(false));
  }

  useEffect(() => {
    const onTrigger = () => openSignInModal();
    window.addEventListener("ir-open-signin", onTrigger);
    return () => window.removeEventListener("ir-open-signin", onTrigger);
  }, []);

  if (status !== "authenticated" || !session?.user) {
    return (
      <>
        <button
          type="button"
          onClick={openSignInModal}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[4px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#eff6ff] sm:px-3"
        >
          <LogIn className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign In</span>
        </button>

        {mounted &&
          loginOpen &&
          createPortal(
            <div
              className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0f172a]/50 p-4 backdrop-blur-[1px]"
              role="dialog"
              aria-modal="true"
              aria-label="Sign in to ExamNotes"
              onClick={() => setLoginOpen(false)}
            >
              <div
                className="relative w-full max-w-[420px] border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-6 py-6 shadow-2xl sm:px-7 sm:py-7"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setLoginOpen(false)}
                  aria-label="Close sign in dialog"
                  className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-[3px] text-[#64748b] transition hover:bg-[#f1f5f9] hover:text-[#111827]"
                >
                  <X className="h-4 w-4" />
                </button>
                <h2 className="pr-8 text-[20px] font-bold tracking-[-0.01em] text-[#111827]">
                  ExamNotes Account
                </h2>
                <p className="mt-1 text-[12.5px] text-[#64748b]">
                  Save chapter progress and quiz scores across devices.
                </p>

                <div className="mt-5">
                  {loadingProviders ? (
                    <div className="flex h-[200px] items-center justify-center">
                      <Loader2 className="h-5 w-5 animate-spin text-[#1e3a8a]" />
                    </div>
                  ) : (
                    <LoginCardClient
                      enabledProviders={providers}
                      callbackUrl={callbackUrl}
                      onSuccess={() => setLoginOpen(false)}
                      onNavigate={() => setLoginOpen(false)}
                    />
                  )}
                </div>
              </div>
            </div>,
            document.body
          )}
      </>
    );
  }

  const name = session.user.name || session.user.email || "Account";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex h-8 items-center gap-2 rounded-[4px] border border-[#cbd5e1] bg-white px-2 text-[12px] font-semibold text-[#111827] transition hover:border-[#1e3a8a]"
      >
        {session.user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={session.user.image}
            alt={name}
            className="h-5 w-5 rounded-full object-cover"
          />
        ) : (
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1e3a8a] text-[10px] font-bold text-white">
            {initials || <User className="h-3 w-3" />}
          </span>
        )}
        <span className="hidden max-w-[110px] truncate md:inline">
          {name.split(" ")[0]}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+6px)] z-50 w-52 rounded-[4px] border border-[#cbd5e1] bg-white py-1 shadow-lg"
        >
          <div className="border-b border-[#e2e8f0] px-3 py-2">
            <div className="truncate text-[12.5px] font-bold text-[#111827]">
              {session.user.name || "Learner"}
            </div>
            {session.user.email && (
              <div className="truncate text-[11px] text-[#64748b]">
                {session.user.email}
              </div>
            )}
          </div>
          <Link
            href="/progress"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium text-[#334155] transition hover:bg-[#f8fafc] hover:text-[#1e3a8a]"
          >
            <BarChart3 className="h-3.5 w-3.5 text-[#1e3a8a]" />
            My Progress
          </Link>
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium text-[#334155] transition hover:bg-[#f8fafc] hover:text-[#1e3a8a]"
          >
            <Settings className="h-3.5 w-3.5 text-[#64748b]" />
            Account &amp; Password
          </Link>
          {(session.user as { role?: string }).role === "admin" && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium text-[#1e3a8a] transition hover:bg-[#eff6ff]"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin Panel
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              void signOut({ callbackUrl: "/" });
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] font-medium text-[#b91c1c] transition hover:bg-[#fef2f2]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
