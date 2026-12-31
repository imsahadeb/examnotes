"use client";

import { useEffect, useState } from "react";
import { Loader2, Volume2, VolumeX } from "lucide-react";
import {
  isQuizSoundEnabled,
  playQuizSound,
  setQuizSoundEnabled,
} from "@/lib/learn-tracking";
import {
  BN_FONT_OPTIONS,
  EN_FONT_OPTIONS,
  useLearnFontPrefs,
} from "@/lib/learn-font-prefs";

interface AccountClientProps {
  name: string | null;
  email: string | null;
  provider: string;
  hasPassword: boolean;
  emailVerified: boolean;
}

export function AccountClient({
  name,
  email,
  provider,
  hasPassword,
  emailVerified,
}: AccountClientProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [resending, setResending] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const { en: fontEn, bn: fontBn, setEn: setFontEn, setBn: setFontBn } = useLearnFontPrefs();

  useEffect(() => {
    setSoundOn(isQuizSoundEnabled());
  }, []);

  function handleSoundToggle() {
    const next = !soundOn;
    setSoundOn(next);
    setQuizSoundEnabled(next);
    if (next) playQuizSound("correct");
  }

  async function handleResend() {
    setVerifyMsg(null);
    setResending(true);
    try {
      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        alreadyVerified?: boolean;
      };
      if (!res.ok) {
        setVerifyMsg(data.error || "Could not send verification email.");
      } else if (data.alreadyVerified) {
        setVerifyMsg("Your email is already verified.");
      } else {
        setVerifyMsg("Verification link sent. Please check your inbox.");
      }
    } catch {
      setVerifyMsg("Network error. Please try again.");
    } finally {
      setResending(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    if (newPassword !== confirm) {
      setPwMsg({ ok: false, text: "New passwords do not match." });
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setPwMsg({ ok: false, text: data.error || "Could not change password." });
      } else {
        setPwMsg({ ok: true, text: "Password changed successfully." });
        setCurrentPassword("");
        setNewPassword("");
        setConfirm("");
      }
    } catch {
      setPwMsg({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-6">
        <h2 className="text-[15px] font-bold text-[#111827]">Profile</h2>
        <dl className="mt-4 divide-y divide-[#e2e8f0] text-[13.5px]">
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#64748b]">Name</dt>
            <dd className="font-medium text-[#111827]">{name || "—"}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#64748b]">Email</dt>
            <dd className="font-medium text-[#111827]">{email || "—"}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#64748b]">Sign-in method</dt>
            <dd className="capitalize font-medium text-[#111827]">
              {provider === "credentials" ? "Email & Password" : provider}
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 py-2.5">
            <dt className="text-[#64748b]">Quiz sound effects</dt>
            <dd>
              <button
                type="button"
                role="switch"
                aria-checked={soundOn}
                onClick={handleSoundToggle}
                className={`inline-flex items-center gap-2 rounded-[3px] border px-3 py-1 text-[12px] font-semibold transition ${
                  soundOn
                    ? "border-[#1e3a8a] bg-[#eff6ff] text-[#1e3a8a]"
                    : "border-[#cbd5e1] bg-[#f8fafc] text-[#64748b]"
                }`}
              >
                {soundOn ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" /> On
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" /> Muted
                  </>
                )}
              </button>
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 py-2.5">
            <dt className="text-[#64748b]">Email verification</dt>
            <dd className="flex items-center gap-3">
              <span
                className={`text-[12.5px] font-semibold ${
                  emailVerified ? "text-[#047857]" : "text-[#b91c1c]"
                }`}
              >
                {emailVerified ? "Verified" : "Not verified"}
              </span>
              {!emailVerified && email && (
                <button
                  type="button"
                  disabled={resending}
                  onClick={handleResend}
                  className="rounded-[3px] border border-[#cbd5e1] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] disabled:opacity-60"
                >
                  {resending ? "Sending..." : "Resend link"}
                </button>
              )}
            </dd>
          </div>
        </dl>
        {verifyMsg && (
          <p className="mt-3 rounded-[3px] border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2 text-[12.5px] text-[#334155]">
            {verifyMsg}
          </p>
        )}
      </div>

      <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-6">
        <h2 className="text-[15px] font-bold text-[#111827]">Reading fonts</h2>
        <p className="mt-1 text-[12.5px] text-[#64748b]">
          Applies across Page Mode, Dashboard Reader, and Book Mode. Saved automatically in this browser.
        </p>

        <div className="mt-4 space-y-4">
          <div>
            <div className="mb-2 text-[12px] font-semibold text-[#334155]">
              English font &middot; Handwritten
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {EN_FONT_OPTIONS.filter((o) => o.group === "handwritten").map((opt) => {
                const active = fontEn === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFontEn(opt.id)}
                    aria-pressed={active}
                    className={`rounded-[3px] border px-3 py-2.5 text-left transition ${
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-[#cbd5e1] bg-white hover:border-[#1e3a8a]"
                    }`}
                  >
                    <div
                      className={`text-[12.5px] font-semibold ${
                        active ? "text-[#b91c1c]" : "text-[#111827]"
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div
                      style={{ fontFamily: opt.cssFamily }}
                      className="mt-1 text-[15px] leading-snug text-[#172e6e]"
                    >
                      {opt.preview}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mb-2 mt-3.5 text-[12px] font-semibold text-[#334155]">
              English font &middot; Standard
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {EN_FONT_OPTIONS.filter((o) => o.group === "standard").map((opt) => {
                const active = fontEn === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFontEn(opt.id)}
                    aria-pressed={active}
                    className={`rounded-[3px] border px-3 py-2.5 text-left transition ${
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-[#cbd5e1] bg-white hover:border-[#1e3a8a]"
                    }`}
                  >
                    <div
                      className={`text-[12.5px] font-semibold ${
                        active ? "text-[#b91c1c]" : "text-[#111827]"
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div
                      style={{ fontFamily: opt.cssFamily }}
                      className="mt-1 text-[14px] leading-snug text-[#172e6e]"
                    >
                      {opt.preview}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#e2e8f0] pt-4">
            <div className="mb-2 text-[12px] font-semibold text-[#334155]">
              Bengali font (বাংলা)
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {BN_FONT_OPTIONS.map((opt) => {
                const active = fontBn === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFontBn(opt.id)}
                    aria-pressed={active}
                    className={`rounded-[3px] border px-3 py-2.5 text-left transition ${
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-[#cbd5e1] bg-white hover:border-[#1e3a8a]"
                    }`}
                  >
                    <div
                      className={`text-[13px] font-semibold ${
                        active ? "text-[#b91c1c]" : "text-[#111827]"
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div
                      style={{ fontFamily: opt.cssFamily }}
                      className="mt-1 text-[14px] leading-snug text-[#172e6e]"
                    >
                      {opt.preview}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[3px] border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-[14px] leading-relaxed text-[#172e6e]">
            <div className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748b]">
              Live preview
            </div>
            <p
              style={{
                fontFamily: EN_FONT_OPTIONS.find((o) => o.id === fontEn)?.cssFamily,
              }}
            >
              The Regulating Act of 1773 laid the foundation of central administration in India.
            </p>
            <p
              className="mt-1"
              style={{
                fontFamily: BN_FONT_OPTIONS.find((o) => o.id === fontBn)?.cssFamily,
              }}
            >
              ১৭৭৩ সালের রেগুলেটিং অ্যাক্ট ভারতে কেন্দ্রীয় প্রশাসনের ভিত্তি স্থাপন করেছিল।
            </p>
          </div>
        </div>
      </div>

      {hasPassword && (
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-6">
          <h2 className="text-[15px] font-bold text-[#111827]">Change password</h2>
          <form onSubmit={handlePasswordChange} className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="cur-pw"
                className="mb-1 block text-[12px] font-semibold text-[#334155]"
              >
                Current password
              </label>
              <input
                id="cur-pw"
                type="password"
                required
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="new-pw"
                className="mb-1 block text-[12px] font-semibold text-[#334155]"
              >
                New password
              </label>
              <input
                id="new-pw"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="conf-pw"
                className="mb-1 block text-[12px] font-semibold text-[#334155]"
              >
                Confirm new password
              </label>
              <input
                id="conf-pw"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="h-10 w-full rounded-[3px] border border-[#cbd5e1] bg-white px-3 text-[13.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            {pwMsg && (
              <div
                className={`rounded-[3px] border px-3 py-2 text-[12.5px] font-medium ${
                  pwMsg.ok
                    ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#14532d]"
                    : "border-[#fca5a5] bg-[#fef2f2] text-[#991b1b]"
                }`}
              >
                {pwMsg.text}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[3px] bg-[#1e3a8a] px-5 text-[13.5px] font-semibold text-white transition hover:bg-[#172e6e] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Update password</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
