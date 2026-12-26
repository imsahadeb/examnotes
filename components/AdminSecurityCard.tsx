"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  Loader2,
  LogOut,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

interface StatusData {
  configured: boolean;
  totpEnabled: boolean;
  recoveryCodesRemaining: number;
}

export function AdminSecurityCard({
  onToast,
}: {
  onToast?: (kind: "ok" | "err", text: string) => void;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);

  // Setup state
  const [setupPassword, setSetupPassword] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [manualSecret, setManualSecret] = useState<string | null>(null);
  const [verifyCode, setVerifyCode] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);

  // Disable state
  const [disableOpen, setDisableOpen] = useState(false);
  const [disablePassword, setDisablePassword] = useState("");
  const [disableCode, setDisableCode] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/auth/status", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as StatusData;
      setStatus(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  async function handleStartSetup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setRecoveryCodes(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/auth/totp/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: setupPassword }),
      });
      const data = (await res.json()) as {
        qrDataUrl?: string;
        secret?: string;
        error?: string;
      };
      if (!res.ok || !data.qrDataUrl || !data.secret) {
        setError(data.error || "Could not start 2FA setup.");
        return;
      }
      setQrDataUrl(data.qrDataUrl);
      setManualSecret(data.secret);
      setSetupPassword("");
      setVerifyCode("");
    } catch {
      setError("Network error while starting 2FA setup.");
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmEnable(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/auth/totp/enable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: verifyCode.trim() }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        recoveryCodes?: string[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Invalid 6-digit code.");
        return;
      }
      setQrDataUrl(null);
      setManualSecret(null);
      setVerifyCode("");
      setRecoveryCodes(data.recoveryCodes ?? []);
      await loadStatus();
      onToast?.("ok", "TOTP 2FA enabled! Save your recovery codes offline.");
    } catch {
      setError("Network error while enabling 2FA.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDisable(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/auth/totp/disable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: disablePassword,
          code: disableCode.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Could not disable 2FA.");
        return;
      }
      setDisableOpen(false);
      setDisablePassword("");
      setDisableCode("");
      setRecoveryCodes(null);
      await loadStatus();
      onToast?.("ok", "TOTP 2FA disabled.");
    } catch {
      setError("Network error while disabling 2FA.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    sessionStorage.removeItem("marketdesk_admin_key");
    router.replace("/admin/login");
    router.refresh();
  }

  function copyText(text: string, label: string) {
    navigator.clipboard.writeText(text).then(
      () => onToast?.("ok", `Copied ${label}.`),
      () => {}
    );
  }

  return (
    <div className="mb-6 rounded-xl border border-[#ebeef3] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
        <div className="flex items-center gap-3">
          {status?.totpEnabled ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#daf3e4] text-[#15803d]">
              <ShieldCheck className="h-5 w-5" />
            </div>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
              <ShieldAlert className="h-5 w-5" />
            </div>
          )}
          <div>
            <h2 className="text-[17px] font-semibold text-[#111827]">
              Admin Two-Factor Authentication (TOTP)
            </h2>
            <p className="text-[13.5px] text-[#6b7280]">
              {loading
                ? "Checking status..."
                : status?.totpEnabled
                ? `Enabled — ${status.recoveryCodesRemaining} recovery code${
                    status.recoveryCodesRemaining === 1 ? "" : "s"
                  } remaining.`
                : "Not enabled yet. Protect /admin with Google Authenticator, Authy, or 1Password."}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-[13.5px] font-medium text-[#374151] hover:border-red-200 hover:bg-red-50 hover:text-[#dc2626]"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      <div className="p-6">
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[13.5px] text-[#b91c1c]">
            {error}
          </div>
        )}

        {/* Newly generated recovery codes (shown once) */}
        {recoveryCodes && recoveryCodes.length > 0 && (
          <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-[#15803d]">
                <CheckCircle2 className="h-4 w-4" />
                Save these 8 single-use recovery codes now
              </div>
              <button
                type="button"
                onClick={() => copyText(recoveryCodes.join("\n"), "recovery codes")}
                className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-[12px] font-semibold text-[#15803d] hover:bg-emerald-100"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy all
              </button>
            </div>
            <p className="mt-1 text-[12.5px] text-emerald-900/80">
              They will not be shown again. Store them safely in a password manager in case you lose your phone.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {recoveryCodes.map((c) => (
                <div
                  key={c}
                  className="rounded border border-emerald-200 bg-white px-2.5 py-1.5 text-center font-mono text-[13px] font-bold text-[#171725]"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pending QR confirmation step */}
        {qrDataUrl && manualSecret ? (
          <div className="grid gap-6 md:grid-cols-12">
            <div className="flex flex-col items-center rounded-lg border border-[#ebeef3] bg-[#f8fafc] p-4 md:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt="Scan this QR code in your authenticator app"
                width={200}
                height={200}
                className="rounded-md border border-gray-200 bg-white p-2"
              />
              <div className="mt-3 w-full">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                  Or enter key manually
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <code className="flex-1 truncate rounded border border-gray-200 bg-white px-2 py-1 font-mono text-[12px] text-[#171725]">
                    {manualSecret}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText(manualSecret, "setup key")}
                    className="rounded border border-gray-200 bg-white p-1.5 text-gray-600 hover:bg-gray-50"
                    aria-label="Copy setup key"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleConfirmEnable}
              className="flex flex-col justify-center space-y-4 md:col-span-7"
            >
              <div>
                <h3 className="text-[15px] font-semibold text-[#111827]">
                  Step 2: Confirm your authenticator app
                </h3>
                <p className="mt-1 text-[13.5px] text-[#6b7280]">
                  Scan the QR code with Google Authenticator, Authy, or 1Password, then enter the 6-digit code shown.
                </p>
              </div>
              <input
                type="text"
                inputMode="numeric"
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                placeholder="123456"
                required
                className="w-full max-w-[220px] rounded-lg border border-gray-300 px-4 py-2.5 text-center font-mono text-[18px] font-bold tracking-[0.2em] focus:border-[#487fff] focus:outline-none"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2.5 text-[14px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-50"
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  Confirm &amp; Enable 2FA
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQrDataUrl(null);
                    setManualSecret(null);
                    setVerifyCode("");
                  }}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <form
              onSubmit={handleStartSetup}
              className="flex flex-wrap items-end gap-3"
            >
              <div>
                <label className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-gray-500">
                  {status?.totpEnabled
                    ? "Replace Authenticator (Enter Password)"
                    : "Enable 2FA (Enter Current Password)"}
                </label>
                <input
                  type="password"
                  value={setupPassword}
                  onChange={(e) => setSetupPassword(e.target.value)}
                  placeholder="Current admin password"
                  required
                  className="w-64 rounded-lg border border-gray-300 px-3.5 py-2 text-[14px] focus:border-[#487fff] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#171725] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#2a2a40] disabled:opacity-50"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                {status?.totpEnabled ? "Re-enroll QR Code" : "Generate QR Code"}
              </button>
            </form>

            {status?.totpEnabled && !disableOpen && (
              <button
                type="button"
                onClick={() => {
                  setDisableOpen(true);
                  setError(null);
                }}
                className="rounded-lg bg-[#ffe2e5] px-3.5 py-2 text-[13.5px] font-medium text-[#dc2626] hover:bg-[#ffd0d5]"
              >
                Disable 2FA
              </button>
            )}
          </div>
        )}

        {disableOpen && status?.totpEnabled && (
          <form
            onSubmit={handleDisable}
            className="mt-5 flex flex-wrap items-end gap-3 rounded-lg border border-red-200 bg-red-50/60 p-4"
          >
            <div>
              <label className="mb-1 block text-[11.5px] font-semibold uppercase text-red-900">
                Current Password
              </label>
              <input
                type="password"
                value={disablePassword}
                onChange={(e) => setDisablePassword(e.target.value)}
                required
                className="w-52 rounded-lg border border-red-200 bg-white px-3 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11.5px] font-semibold uppercase text-red-900">
                6-Digit Code or Recovery Code
              </label>
              <input
                type="text"
                value={disableCode}
                onChange={(e) => setDisableCode(e.target.value)}
                placeholder="123456"
                required
                className="w-48 rounded-lg border border-red-200 bg-white px-3 py-2 font-mono text-[13.5px]"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-[#dc2626] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#b91c1c] disabled:opacity-50"
            >
              Confirm Disable
            </button>
            <button
              type="button"
              onClick={() => setDisableOpen(false)}
              className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-[13.5px] text-gray-700"
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
