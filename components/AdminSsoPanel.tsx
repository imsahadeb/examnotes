"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Loader2, Save } from "lucide-react";

type SsoProviderId = "google" | "github" | "twitter" | "facebook";

interface SsoProviderRow {
  provider: SsoProviderId;
  enabled: boolean;
  clientId: string;
  hasSecret: boolean;
  secretMask: string;
  source: "db" | "env" | "none";
}

const PROVIDER_LABELS: Record<
  SsoProviderId,
  { name: string; idLabel: string; secretLabel: string; docs: string }
> = {
  google: {
    name: "Google",
    idLabel: "OAuth Client ID",
    secretLabel: "OAuth Client Secret",
    docs: "Use only openid, email, profile scopes for zero verification warning.",
  },
  github: {
    name: "GitHub",
    idLabel: "Client ID",
    secretLabel: "Client Secret",
    docs: "Create an OAuth App under GitHub Developer Settings.",
  },
  twitter: {
    name: "X (Twitter)",
    idLabel: "OAuth 2.0 Client ID",
    secretLabel: "OAuth 2.0 Client Secret",
    docs: "Use OAuth 2.0 credentials (not API v1.1 keys).",
  },
  facebook: {
    name: "Facebook",
    idLabel: "App ID",
    secretLabel: "App Secret",
    docs: "Enable Facebook Login and add the redirect URI below.",
  },
};

export function AdminSsoPanel({
  onToast,
}: {
  onToast?: (message: string, kind?: "success" | "error") => void;
}) {
  const [providers, setProviders] = useState<SsoProviderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [drafts, setDrafts] = useState<
    Record<string, { enabled: boolean; clientId: string; clientSecret: string }>
  >({});
  const [savingId, setSavingId] = useState<SsoProviderId | null>(null);
  const [copiedId, setCopiedId] = useState<SsoProviderId | null>(null);
  const [origin, setOrigin] = useState("http://localhost:3000");
  const onToastRef = useRef(onToast);
  useEffect(() => {
    onToastRef.current = onToast;
  }, [onToast]);

  useEffect(() => {
    if (typeof window !== "undefined") setOrigin(window.location.origin);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/sso");
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { providers?: SsoProviderRow[] };
      const list = Array.isArray(data.providers) ? data.providers : [];
      setProviders(list);
      const nextDrafts: Record<
        string,
        { enabled: boolean; clientId: string; clientSecret: string }
      > = {};
      for (const p of list) {
        nextDrafts[p.provider] = {
          enabled: p.enabled,
          clientId: p.clientId,
          clientSecret: "",
        };
      }
      setDrafts(nextDrafts);
    } catch {
      onToastRef.current?.("Could not load SSO settings.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function saveProvider(provider: SsoProviderId) {
    const draft = drafts[provider];
    if (!draft) return;
    setSavingId(provider);
    try {
      const res = await fetch("/api/admin/sso", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          enabled: draft.enabled,
          clientId: draft.clientId,
          clientSecret: draft.clientSecret || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        providers?: SsoProviderRow[];
      };
      if (!res.ok) {
        onToast?.(data.error || "Could not save provider.", "error");
        return;
      }
      if (Array.isArray(data.providers)) {
        setProviders(data.providers);
        const updated = data.providers.find((p) => p.provider === provider);
        if (updated) {
          setDrafts((prev) => ({
            ...prev,
            [provider]: {
              enabled: updated.enabled,
              clientId: updated.clientId,
              clientSecret: "",
            },
          }));
        }
      }
      onToast?.(`${PROVIDER_LABELS[provider].name} settings saved (live immediately).`, "success");
    } catch {
      onToast?.("Network error.", "error");
    } finally {
      setSavingId(null);
    }
  }

  function copyCallback(provider: SsoProviderId) {
    const url = `${origin}/api/auth/callback/${provider}`;
    void navigator.clipboard?.writeText(url);
    setCopiedId(provider);
    setTimeout(() => setCopiedId(null), 1600);
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-[#ebeef3] bg-white p-10 text-center">
        <Loader2 className="mx-auto h-5 w-5 animate-spin text-[#1e3a8a]" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white p-4 text-[13px] text-[#475569]">
        Configure and enable/disable OAuth SSO providers directly in PostgreSQL. Changes take effect immediately on <strong className="text-[#111827]">/login</strong> — no server restart or <code className="rounded bg-[#f1f5f9] px-1 py-0.5 text-[12px]">.env.local</code> edit needed. Existing secrets stay saved when left blank.
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {providers.map((p) => {
          const meta = PROVIDER_LABELS[p.provider];
          const draft = drafts[p.provider] ?? {
            enabled: p.enabled,
            clientId: p.clientId,
            clientSecret: "",
          };
          const callbackUrl = `${origin}/api/auth/callback/${p.provider}`;
          const isSaving = savingId === p.provider;

          return (
            <div
              key={p.provider}
              className="flex flex-col rounded-xl border border-[#ebeef3] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#f1f5f9] pb-3">
                <div>
                  <h3 className="text-[15px] font-bold text-[#111827]">
                    {meta.name}
                  </h3>
                  <p className="text-[12px] text-[#64748b]">{meta.docs}</p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[12px] font-semibold">
                  <span className={draft.enabled ? "text-[#047857]" : "text-[#64748b]"}>
                    {draft.enabled ? "Enabled" : "Disabled"}
                  </span>
                  <input
                    type="checkbox"
                    checked={draft.enabled}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [p.provider]: { ...draft, enabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-[#1e3a8a]"
                  />
                </label>
              </div>

              <div className="mt-3.5 space-y-3">
                <div>
                  <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                    {meta.idLabel}
                  </label>
                  <input
                    type="text"
                    value={draft.clientId}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [p.provider]: { ...draft, clientId: e.target.value },
                      }))
                    }
                    placeholder={`Enter ${meta.idLabel}`}
                    className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-3 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center justify-between text-[11.5px] font-semibold text-[#334155]">
                    <span>{meta.secretLabel}</span>
                    {p.hasSecret && (
                      <span className="font-mono text-[11px] font-normal text-[#047857]">
                        Saved ({p.secretMask})
                      </span>
                    )}
                  </label>
                  <input
                    type="password"
                    value={draft.clientSecret}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [p.provider]: { ...draft, clientSecret: e.target.value },
                      }))
                    }
                    placeholder={
                      p.hasSecret
                        ? "Leave blank to keep existing secret"
                        : `Enter ${meta.secretLabel}`
                    }
                    className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-3 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                  />
                </div>

                <div className="rounded border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-2">
                  <div className="mb-1 text-[10.5px] font-bold uppercase tracking-wider text-[#64748b]">
                    Callback URL
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <code className="truncate text-[11.5px] text-[#1e3a8a]">
                      {callbackUrl}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyCallback(p.provider)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#334155] hover:border-[#1e3a8a]"
                    >
                      {copiedId === p.provider ? (
                        <>
                          <Check className="h-3 w-3 text-[#047857]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#f1f5f9] pt-3">
                <span className="text-[11px] text-[#94a3b8]">
                  Source: <strong className="uppercase">{p.source}</strong>
                </span>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void saveProvider(p.provider)}
                  className="inline-flex h-8 items-center gap-1.5 rounded bg-[#1e3a8a] px-3.5 text-[12.5px] font-semibold text-white transition hover:bg-[#172e6e] disabled:opacity-60"
                >
                  {isSaving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Save className="h-3.5 w-3.5" />
                  )}
                  Save {meta.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
