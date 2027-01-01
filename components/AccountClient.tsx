"use client";

import { useEffect, useState } from "react";
import { KeyRound, Loader2, Trash2, Volume2, VolumeX } from "lucide-react";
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

  const [pyqCanUseSiteKey, setPyqCanUseSiteKey] = useState(false);
  const [hasOwnKey, setHasOwnKey] = useState(false);
  const [ownKeyMask, setOwnKeyMask] = useState("");
  const [keyInput, setKeyInput] = useState("");
  const [savingKey, setSavingKey] = useState(false);
  const [keyMsg, setKeyMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setSoundOn(isQuizSoundEnabled());
    fetch("/api/account/gemini-key", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then(
        (
          d: {
            canUseSiteKey?: boolean;
            hasOwnKey?: boolean;
            keyMask?: string;
          } | null
        ) => {
          if (!d) return;
          setPyqCanUseSiteKey(Boolean(d.canUseSiteKey));
          setHasOwnKey(Boolean(d.hasOwnKey));
          setOwnKeyMask(d.keyMask || "");
        }
      )
      .catch(() => {});
  }, []);

  async function handleSaveGeminiKey(e: React.FormEvent) {
    e.preventDefault();
    setKeyMsg(null);
    if (!keyInput.trim()) return;
    setSavingKey(true);
    try {
      const res = await fetch("/api/account/gemini-key", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: keyInput.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        hasOwnKey?: boolean;
        keyMask?: string;
        error?: string;
      };
      if (!res.ok) {
        setKeyMsg({ ok: false, text: data.error || "Could not save API key." });
      } else {
        setHasOwnKey(Boolean(data.hasOwnKey));
        setOwnKeyMask(data.keyMask || "");
        setKeyInput("");
        setKeyMsg({ ok: true, text: "Personal Gemini API key saved (encrypted)." });
      }
    } catch {
      setKeyMsg({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSavingKey(false);
    }
  }

  async function handleRemoveGeminiKey() {
    setKeyMsg(null);
    setSavingKey(true);
    try {
      const res = await fetch("/api/account/gemini-key", { method: "DELETE" });
      if (res.ok) {
        setHasOwnKey(false);
        setOwnKeyMask("");
        setKeyMsg({ ok: true, text: "Personal Gemini API key removed." });
      } else {
        setKeyMsg({ ok: false, text: "Could not remove API key." });
      }
    } catch {
      setKeyMsg({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSavingKey(false);
    }
  }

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

      <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#b91c1c]" />
            <h2 className="text-[15px] font-bold text-[#111827]">
              Personal Gemini API Key (PYQ Generator)
            </h2>
          </div>
          {pyqCanUseSiteKey ? (
            <span className="rounded border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-0.5 text-[11px] font-semibold text-[#166534]">
              Approved for Site Key
            </span>
          ) : hasOwnKey ? (
            <span className="rounded border border-[#bfdbfe] bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
              Own Key Active
            </span>
          ) : (
            <span className="rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[11px] font-semibold text-[#64748b]">
              Not Configured
            </span>
          )}
        </div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64748b]">
          Add your own Google AI Studio Gemini API key to generate new subject PYQ test sets
          (stored encrypted and never shown in plain text). Generated PYQ tests are saved globally
          so all signed-in learners can practice them.
          {pyqCanUseSiteKey
            ? " Your account is already approved by admin to use the site key."
            : ""}
        </p>

        {hasOwnKey && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[12.5px]">
            <span className="font-mono font-semibold text-[#111827]">
              Saved key: {ownKeyMask}
            </span>
            <button
              type="button"
              disabled={savingKey}
              onClick={() => void handleRemoveGeminiKey()}
              className="inline-flex items-center gap-1 rounded-[3px] border border-[#fecaca] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2] disabled:opacity-60"
            >
              <Trash2 className="h-3 w-3" />
              Remove Key
            </button>
          </div>
        )}

        <form onSubmit={handleSaveGeminiKey} className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder={
              hasOwnKey
                ? "Paste a new key to replace existing..."
                : "Paste your Gemini API key (from Google AI Studio)"
            }
            autoComplete="off"
            className="h-9 min-w-[240px] flex-1 rounded-[3px] border border-[#cbd5e1] bg-white px-3 font-mono text-[12.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
          />
          <button
            type="submit"
            disabled={savingKey || !keyInput.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-[#1e3a8a] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#172e6e] disabled:opacity-60"
          >
            {savingKey && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{hasOwnKey ? "Update Key" : "Save Key"}</span>
          </button>
        </form>

        {keyMsg && (
          <div
            className={`mt-3 rounded-[3px] border px-3 py-2 text-[12.5px] font-medium ${
              keyMsg.ok
                ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#14532d]"
                : "border-[#fca5a5] bg-[#fef2f2] text-[#991b1b]"
            }`}
          >
            {keyMsg.text}
          </div>
        )}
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
