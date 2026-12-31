"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { BarChart3, LogIn, LogOut, Settings, Shield, User } from "lucide-react";

export function HeaderAuthButton() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (status !== "authenticated" || !session?.user) {
    return (
      <Link
        href="/login"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[4px] border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#eff6ff] sm:px-3"
      >
        <LogIn className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Sign In</span>
      </Link>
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
