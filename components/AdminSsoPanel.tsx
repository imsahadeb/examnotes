"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Eye, EyeOff, Loader2, Plus, RefreshCw, Search, Trash2, X } from "lucide-react";

type SsoProviderId = "google" | "github" | "twitter" | "facebook";
type CoreKeyId =
  | "auth_secret"
  | "session_days"
  | "admin_api_key"
  | "cron_secret"
  | "resend_api_key"
  | "email_from"
  | "site_url"
  | "admin_emails"
  | "gemini_api_key"
  | "gemini_model";
type SourceType = "db" | "env" | "none";

interface CoreKeyRow {
  id: CoreKeyId;
  env: string;
  label: string;
  help: string;
  configured: boolean;
  displayValue: string;
  source: SourceType;
  isSecret: boolean;
  canRegenerate: boolean;
}

interface SsoProviderRow {
  provider: SsoProviderId;
  enabled: boolean;
  clientId: string;
  hasSecret: boolean;
  secretMask: string;
  source: SourceType;
}

interface OfficialGeminiModel {
  id: string;
  displayName: string;
  description: string;
  inputTokenLimit: number | null;
  outputTokenLimit: number | null;
}

interface GeminiModelUsageItem {
  model: string;
  requestsToday: number;
  inputTokensToday: number;
  outputTokensToday: number;
  thoughtTokensToday: number;
  errorsToday: number;
  rateLimitedToday: number;
  requestsTotal: number;
  inputTokensTotal: number;
  outputTokensTotal: number;
  thoughtTokensTotal: number;
  errorsTotal: number;
  rateLimitedTotal: number;
  lastUsedAt: string | null;
  dailyLimit: number | null;
  remainingToday: number | null;
}

function fmtNum(n: number): string {
  return n.toLocaleString("en-IN");
}

const PROVIDER_LABELS: Record<
  SsoProviderId,
  { name: string; idLabel: string; secretLabel: string; hint: string }
> = {
  google: {
    name: "Google",
    idLabel: "OAuth Client ID",
    secretLabel: "OAuth Client Secret",
    hint: "Scopes: openid email profile",
  },
  github: {
    name: "GitHub",
    idLabel: "Client ID",
    secretLabel: "Client Secret",
    hint: "GitHub OAuth App credentials",
  },
  twitter: {
    name: "X (Twitter)",
    idLabel: "OAuth 2.0 Client ID",
    secretLabel: "OAuth 2.0 Client Secret",
    hint: "OAuth 2.0 Client ID & Secret",
  },
  facebook: {
    name: "Facebook",
    idLabel: "App ID",
    secretLabel: "App Secret",
    hint: "Meta App ID & App Secret",
  },
};

function SourceBadge({ source }: { source: SourceType }) {
  if (source === "db") {
    return (
      <span className="inline-flex rounded border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-[#166534]">
        DB
      </span>
    );
  }
  if (source === "env") {
    return (
      <span className="inline-flex rounded border border-[#bfdbfe] bg-[#eff6ff] px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-[#1e3a8a]">
        ENV
      </span>
    );
  }
  return (
    <span className="inline-flex rounded border border-[#e2e8f0] bg-[#f8fafc] px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-[#64748b]">
      NONE
    </span>
  );
}

export function AdminSsoPanel({
  onToast,
}: {
  onToast?: (message: string, kind?: "success" | "error") => void;
}) {
  const [coreKeys, setCoreKeys] = useState<CoreKeyRow[]>([]);
  const [providers, setProviders] = useState<SsoProviderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [expandedCore, setExpandedCore] = useState<CoreKeyId | null>(null);
  const [coreDraft, setCoreDraft] = useState<Record<string, string>>({});
  const [modelInput, setModelInput] = useState("");
  const [officialModels, setOfficialModels] = useState<OfficialGeminiModel[]>([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [modelsError, setModelsError] = useState<string | null>(null);
  const [modelSearch, setModelSearch] = useState("");
  const [usageRows, setUsageRows] = useState<GeminiModelUsageItem[]>([]);
  const [usageDate, setUsageDate] = useState("");
  const [loadingUsage, setLoadingUsage] = useState(false);
  const [limitDrafts, setLimitDrafts] = useState<Record<string, string>>({});
  const [savingLimitModel, setSavingLimitModel] = useState<string | null>(null);
  const [deletingUsageModel, setDeletingUsageModel] = useState<string | null>(null);
  const [busyCoreId, setBusyCoreId] = useState<CoreKeyId | null>(null);
  const [revealedCore, setRevealedCore] = useState<Record<string, string>>({});
  const [revealingCoreId, setRevealingCoreId] = useState<CoreKeyId | null>(null);

  const [expandedSso, setExpandedSso] = useState<SsoProviderId | null>(null);
  const [ssoDrafts, setSsoDrafts] = useState<
    Record<string, { enabled: boolean; clientId: string; clientSecret: string }>
  >({});
  const [busySsoId, setBusySsoId] = useState<SsoProviderId | null>(null);
  const [revealedSso, setRevealedSso] = useState<Record<string, string>>({});
  const [revealingSsoId, setRevealingSsoId] = useState<SsoProviderId | null>(null);

  const [revealedInputs, setRevealedInputs] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<SsoProviderId | null>(null);
  const [origin, setOrigin] = useState("https://notes.investingradar.in");

  const onToastRef = useRef(onToast);
  useEffect(() => {
    onToastRef.current = onToast;
  }, [onToast]);

  useEffect(() => {
    if (typeof window !== "undefined") setOrigin(window.location.origin);
  }, []);

  const loadUsage = useCallback(async () => {
    setLoadingUsage(true);
    try {
      const res = await fetch("/api/admin/gemini-usage", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        usageDate?: string;
        models?: GeminiModelUsageItem[];
      };
      const rows = Array.isArray(data.models) ? data.models : [];
      setUsageDate(data.usageDate || "");
      setUsageRows(rows);
      setLimitDrafts((prev) => {
        const next = { ...prev };
        for (const r of rows) {
          if (next[r.model] === undefined) {
            next[r.model] = r.dailyLimit !== null ? String(r.dailyLimit) : "";
          }
        }
        return next;
      });
    } finally {
      setLoadingUsage(false);
    }
  }, []);

  const loadAll = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const [coreRes, ssoRes] = await Promise.all([
        fetch("/api/admin/auth-settings"),
        fetch("/api/admin/sso"),
      ]);
      if (!coreRes.ok || !ssoRes.ok) throw new Error("Failed");

      const coreJson = (await coreRes.json()) as { keys?: CoreKeyRow[] };
      const ssoJson = (await ssoRes.json()) as { providers?: SsoProviderRow[] };

      const nextKeys = Array.isArray(coreJson.keys) ? coreJson.keys : [];
      const nextProviders = Array.isArray(ssoJson.providers) ? ssoJson.providers : [];

      setCoreKeys(nextKeys);
      setProviders(nextProviders);

      const drafts: Record<
        string,
        { enabled: boolean; clientId: string; clientSecret: string }
      > = {};
      for (const p of nextProviders) {
        drafts[p.provider] = {
          enabled: p.enabled,
          clientId: p.clientId,
          clientSecret: "",
        };
      }
      setSsoDrafts(drafts);
      void loadUsage();
      if (isRefresh) {
        setRevealedCore({});
        setRevealedSso({});
        onToastRef.current?.("Reloaded settings from PostgreSQL.", "success");
      }
    } catch {
      onToastRef.current?.("Could not load keys & SSO settings.", "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [loadUsage]);

  async function saveModelLimit(model: string, raw: string) {
    const trimmed = raw.trim();
    const dailyLimit =
      trimmed === "" ? null : Math.floor(Number(trimmed));
    if (
      dailyLimit !== null &&
      (!Number.isFinite(dailyLimit) || dailyLimit < 1 || dailyLimit > 1_000_000)
    ) {
      onToastRef.current?.("Enter a positive RPD limit (or leave blank to clear).", "error");
      return;
    }
    setSavingLimitModel(model);
    try {
      const res = await fetch("/api/admin/gemini-usage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, dailyLimit }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        usageDate?: string;
        models?: GeminiModelUsageItem[];
        error?: string;
      };
      if (!res.ok) {
        onToastRef.current?.(data.error || "Could not save daily limit.", "error");
        return;
      }
      setUsageDate(data.usageDate || "");
      setUsageRows(Array.isArray(data.models) ? data.models : []);
      onToastRef.current?.(
        dailyLimit === null
          ? `Cleared daily limit for ${model}.`
          : `Saved daily limit (${dailyLimit}/day) for ${model}.`,
        "success"
      );
    } catch {
      onToastRef.current?.("Network error.", "error");
    } finally {
      setSavingLimitModel(null);
    }
  }

  async function deleteUsageModel(model: string) {
    setDeletingUsageModel(model);
    try {
      const res = await fetch(
        `/api/admin/gemini-usage?model=${encodeURIComponent(model)}`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => ({}))) as {
        usageDate?: string;
        models?: GeminiModelUsageItem[];
        error?: string;
      };
      if (!res.ok) {
        onToastRef.current?.(data.error || "Could not remove model usage.", "error");
        return;
      }
      setUsageDate(data.usageDate || "");
      setUsageRows(Array.isArray(data.models) ? data.models : []);
      setLimitDrafts((prev) => {
        const next = { ...prev };
        delete next[model];
        return next;
      });
      onToastRef.current?.(`Removed usage record for ${model}.`, "success");
    } catch {
      onToastRef.current?.("Network error.", "error");
    } finally {
      setDeletingUsageModel(null);
    }
  }

  useEffect(() => {
    void loadAll(false);
  }, [loadAll]);

  async function mutateCore(
    id: CoreKeyId,
    action: "save" | "clear" | "regenerate",
    value?: string
  ) {
    setBusyCoreId(id);
    try {
      const res = await fetch("/api/admin/auth-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action, value }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        keys?: CoreKeyRow[];
      };
      if (!res.ok) {
        onToastRef.current?.(data.error || "Could not update key.", "error");
        return;
      }
      if (Array.isArray(data.keys)) setCoreKeys(data.keys);
      setRevealedCore((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      if (action === "save") {
        setCoreDraft((prev) => ({ ...prev, [id]: "" }));
        setExpandedCore(null);
        if (id === "gemini_model") void loadUsage();
        onToastRef.current?.("Key saved to PostgreSQL (live immediately).", "success");
      } else if (action === "clear") {
        setCoreDraft((prev) => ({ ...prev, [id]: "" }));
        setExpandedCore(null);
        if (id === "gemini_model") void loadUsage();
        onToastRef.current?.("Key cleared from DB (falls back to .env if set).", "success");
      } else {
        onToastRef.current?.("Generated new secret and saved to PostgreSQL.", "success");
      }
    } catch {
      onToastRef.current?.("Network error.", "error");
    } finally {
      setBusyCoreId(null);
    }
  }

  async function toggleRevealCore(id: CoreKeyId) {
    if (revealedCore[id] !== undefined) {
      setRevealedCore((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      return;
    }
    setRevealingCoreId(id);
    try {
      const res = await fetch("/api/admin/auth-settings/reveal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scope: "core", id }),
      });
      const data = (await res.json().catch(() => ({}))) as { value?: string; error?: string };
      if (!res.ok) {
        onToastRef.current?.(data.error || "Could not reveal secret.", "error");
        return;
      }
      setRevealedCore((prev) => ({ ...prev, [id]: data.value || "" }));
    } catch {
      onToastRef.current?.("Network error.", "error");
    } finally {
      setRevealingCoreId(null);
    }
  }

  async function toggleRevealSso(provider: SsoProviderId) {
    if (revealedSso[provider] !== undefined) {
      setRevealedSso((prev) => {
        const next = { ...prev };
        delete next[provider];
        return next;
      });
      return;
    }
    setRevealingSsoId(provider);
    try {
      const res = await fetch("/api/admin/auth-settings/reveal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scope: "sso", provider }),
      });
      const data = (await res.json().catch(() => ({}))) as { value?: string; error?: string };
      if (!res.ok) {
        onToastRef.current?.(data.error || "Could not reveal secret.", "error");
        return;
      }
      setRevealedSso((prev) => ({ ...prev, [provider]: data.value || "" }));
    } catch {
      onToastRef.current?.("Network error.", "error");
    } finally {
      setRevealingSsoId(null);
    }
  }

  async function saveSso(
    provider: SsoProviderId,
    override?: { enabled?: boolean }
  ) {
    const draft = ssoDrafts[provider];
    if (!draft) return;
    const nextEnabled = override?.enabled !== undefined ? override.enabled : draft.enabled;
    setBusySsoId(provider);
    try {
      const res = await fetch("/api/admin/sso", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          enabled: nextEnabled,
          clientId: draft.clientId,
          clientSecret: draft.clientSecret || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        providers?: SsoProviderRow[];
      };
      if (!res.ok) {
        onToastRef.current?.(data.error || "Could not save provider.", "error");
        return;
      }
      if (Array.isArray(data.providers)) {
        setProviders(data.providers);
        const updated = data.providers.find((p) => p.provider === provider);
        if (updated) {
          setSsoDrafts((prev) => ({
            ...prev,
            [provider]: {
              enabled: updated.enabled,
              clientId: updated.clientId,
              clientSecret: "",
            },
          }));
        }
      }
      setRevealedSso((prev) => {
        const next = { ...prev };
        delete next[provider];
        return next;
      });
      if (override?.enabled === undefined) {
        setExpandedSso(null);
      }
      onToastRef.current?.(
        `${PROVIDER_LABELS[provider].name} ${
          override?.enabled !== undefined
            ? nextEnabled
              ? "enabled"
              : "disabled"
            : "saved"
        } (live immediately).`,
        "success"
      );
    } catch {
      onToastRef.current?.("Network error.", "error");
    } finally {
      setBusySsoId(null);
    }
  }

  function parseModelList(raw: string): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const part of raw.split(/[\s,;]+/)) {
      const cleaned = part.trim().replace(/^models\//i, "");
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(cleaned);
    }
    return out;
  }

  const loadOfficialModels = useCallback(async () => {
    setLoadingModels(true);
    setModelsError(null);
    try {
      const res = await fetch("/api/admin/gemini-models", { cache: "no-store" });
      const data = (await res.json().catch(() => ({}))) as {
        models?: OfficialGeminiModel[];
        error?: string;
      };
      if (!res.ok) {
        setOfficialModels([]);
        setModelsError(data.error || "Could not load models from Google API.");
        return;
      }
      setOfficialModels(Array.isArray(data.models) ? data.models : []);
    } catch {
      setOfficialModels([]);
      setModelsError("Network error while loading official Gemini models.");
    } finally {
      setLoadingModels(false);
    }
  }, []);

  function addModelsToDraft(raw: string, fallbackCurrent = "") {
    const incoming = parseModelList(raw);
    if (incoming.length === 0) return;
    setCoreDraft((prev) => {
      const base = prev.gemini_model !== undefined ? prev.gemini_model : fallbackCurrent;
      const current = parseModelList(base);
      const merged = parseModelList([...current, ...incoming].join(","));
      return { ...prev, gemini_model: merged.join(", ") };
    });
    setModelInput("");
  }

  function removeModelFromDraft(modelToRemove: string, fallbackCurrent = "") {
    setCoreDraft((prev) => {
      const base = prev.gemini_model !== undefined ? prev.gemini_model : fallbackCurrent;
      const next = parseModelList(base).filter(
        (m) => m.toLowerCase() !== modelToRemove.toLowerCase()
      );
      return { ...prev, gemini_model: next.join(", ") };
    });
  }

  function copyCallback(provider: SsoProviderId) {
    const url = `${origin}/api/auth/callback/${provider}`;
    void navigator.clipboard?.writeText(url);
    setCopiedId(provider);
    onToastRef.current?.(`Copied callback URI for ${PROVIDER_LABELS[provider].name}.`, "success");
    setTimeout(() => setCopiedId(null), 1600);
  }

  if (loading) {
    return (
      <div className="border border-[#cbd5e1] bg-white p-10 text-center">
        <Loader2 className="mx-auto h-5 w-5 animate-spin text-[#1e3a8a]" />
      </div>
    );
  }

  const coreConfigured = coreKeys.filter((k) => k.configured).length;
  const ssoEnabled = providers.filter((p) => p.enabled).length;
  const authSecretRow = coreKeys.find((k) => k.id === "auth_secret");

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbd5e1] pb-2.5">
        <p className="text-[12.5px] text-[#64748b]">
          PostgreSQL-backed runtime settings with optional{" "}
          <code className="rounded bg-[#e2e8f0] px-1 py-0.5 text-[11.5px] text-[#1e3a8a]">
            .env
          </code>{" "}
          fallback. Click any row to edit inline.
        </p>
        <div className="flex items-center gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 rounded border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-1 font-semibold text-[#166534]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
            DATABASE_URL Connected
          </span>
          <button
            type="button"
            disabled={refreshing}
            onClick={() => void loadAll(true)}
            className="inline-flex items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a] disabled:opacity-60"
          >
            <RefreshCw className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Compact summary strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-3.5 py-2.5">
          <div className="text-[11.5px] font-semibold text-[#64748b]">Core Keys</div>
          <div className="mt-0.5 text-[18px] font-bold tabular-nums text-[#111827]">
            {coreConfigured} / {coreKeys.length}{" "}
            <span className="text-[11.5px] font-normal text-[#64748b]">configured</span>
          </div>
        </div>
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#1e3a8a] bg-white px-3.5 py-2.5">
          <div className="text-[11.5px] font-semibold text-[#64748b]">OAuth Providers</div>
          <div className="mt-0.5 text-[18px] font-bold tabular-nums text-[#111827]">
            {ssoEnabled} / {providers.length}{" "}
            <span className="text-[11.5px] font-normal text-[#64748b]">enabled</span>
          </div>
        </div>
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#16a34a] bg-white px-3.5 py-2.5">
          <div className="text-[11.5px] font-semibold text-[#64748b]">Auth Secret</div>
          <div className="mt-1 text-[13.5px] font-bold text-[#166534]">
            {authSecretRow?.configured ? "Active" : "Auto-generated"}
          </div>
        </div>
        <div className="border border-[#cbd5e1] border-t-2 border-t-[#b91c1c] bg-white px-3.5 py-2.5">
          <div className="text-[11.5px] font-semibold text-[#64748b]">Required in .env</div>
          <div className="mt-1 font-mono text-[12px] font-bold text-[#111827]">
            DATABASE_URL
          </div>
        </div>
      </div>

      {/* Section 1: Core Keys & Secrets */}
      <section className="border border-[#cbd5e1] bg-white">
        <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5">
          <div>
            <h2 className="text-[13.5px] font-bold text-[#111827]">Core Keys &amp; Secrets</h2>
            <p className="text-[11.5px] text-[#64748b]">
              Session encryption, API access, email delivery, and site identity
            </p>
          </div>
          <span className="rounded bg-[#e2e8f0] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#334155]">
            {coreKeys.length} keys
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#e2e8f0] bg-white text-[#64748b]">
                <th className="px-4 py-2 font-semibold">Key</th>
                <th className="px-4 py-2 font-semibold">Value</th>
                <th className="px-4 py-2 font-semibold">Source</th>
                <th className="px-4 py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {coreKeys.map((item) => {
                const isOpen = expandedCore === item.id;
                const isBusy = busyCoreId === item.id;
                const isRevealed = revealedCore[item.id] !== undefined;
                const isRevealing = revealingCoreId === item.id;
                const inputKey = `core-${item.id}`;
                const inputShown = Boolean(revealedInputs[inputKey]);
                const draftVal =
                  coreDraft[item.id] !== undefined
                    ? coreDraft[item.id]
                    : item.isSecret
                    ? ""
                    : item.displayValue;

                return (
                  <FragmentRow key={item.id}>
                    <tr className={isOpen ? "bg-[#f8fafc]" : "hover:bg-[#f8fafc]"}>
                      <td className="px-4 py-2.5">
                        <div className="font-semibold text-[#111827]">{item.label}</div>
                        <div className="font-mono text-[11px] text-[#64748b]">{item.env}</div>
                      </td>
                      <td className="max-w-[300px] px-4 py-2.5">
                        {item.configured ? (
                          item.id === "gemini_model" ? (
                            <div className="flex flex-wrap gap-1">
                              {parseModelList(item.displayValue).map((m, idx) => (
                                <span
                                  key={m}
                                  className="inline-flex items-center gap-1 rounded border border-[#cbd5e1] bg-[#f8fafc] px-1.5 py-0.5 font-mono text-[11px] text-[#111827]"
                                >
                                  <span className="text-[10px] font-semibold text-[#64748b]">
                                    #{idx + 1}
                                  </span>
                                  {m}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <div className="inline-flex max-w-full items-center gap-1.5">
                              <span
                                className={`font-mono text-[#111827] ${
                                  isRevealed ? "break-all" : "truncate"
                                }`}
                              >
                                {isRevealed ? revealedCore[item.id] : item.displayValue}
                              </span>
                              {item.isSecret && (
                                <button
                                  type="button"
                                  disabled={isRevealing}
                                  onClick={() => void toggleRevealCore(item.id)}
                                  title={isRevealed ? "Hide secret" : "Reveal secret"}
                                  className="shrink-0 rounded p-0.5 text-[#64748b] hover:bg-[#e2e8f0] hover:text-[#1e3a8a]"
                                >
                                  {isRevealing ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : isRevealed ? (
                                    <EyeOff className="h-3.5 w-3.5" />
                                  ) : (
                                    <Eye className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              )}
                            </div>
                          )
                        ) : (
                          <span className="italic text-[#94a3b8]">Not set</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <SourceBadge source={item.source} />
                      </td>
                      <td className="space-x-1.5 whitespace-nowrap px-4 py-2.5 text-right">
                        {item.canRegenerate && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void mutateCore(item.id, "regenerate")}
                            className="rounded border border-[#cbd5e1] bg-white px-2 py-1 font-semibold text-[#334155] hover:border-[#b91c1c] hover:text-[#b91c1c] disabled:opacity-50"
                          >
                            Regenerate
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) {
                              setExpandedCore(null);
                              setModelInput("");
                              setModelSearch("");
                            } else {
                              setExpandedCore(item.id);
                              setModelInput("");
                              setModelSearch("");
                              setCoreDraft((prev) => ({
                                ...prev,
                                [item.id]: item.isSecret ? "" : item.displayValue,
                              }));
                              if (item.id === "gemini_model") {
                                void loadOfficialModels();
                              }
                            }
                          }}
                          className="rounded border border-[#1e3a8a] bg-white px-2.5 py-1 font-semibold text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
                        >
                          {isOpen ? "Close" : "Edit"}
                        </button>
                      </td>
                    </tr>
                    {isOpen && (
                      <tr className="bg-[#f8fafc]">
                        <td colSpan={4} className="border-t border-[#e2e8f0] px-4 py-3">
                          {item.id === "gemini_model" ? (
                            (() => {
                              const draftModels = parseModelList(draftVal);
                              const selectedSet = new Set(
                                draftModels.map((m) => m.toLowerCase())
                              );
                              const q = modelSearch.trim().toLowerCase();
                              const filteredModels = officialModels.filter((m) => {
                                if (!q) return true;
                                return (
                                  m.id.toLowerCase().includes(q) ||
                                  m.displayName.toLowerCase().includes(q) ||
                                  m.description.toLowerCase().includes(q)
                                );
                              });
                              const saveModels = () => {
                                const merged = parseModelList(
                                  [...draftModels, ...parseModelList(modelInput)].join(",")
                                );
                                setModelInput("");
                                void mutateCore(item.id, "save", merged.join(", "));
                              };
                              return (
                                <div className="space-y-3">
                                  <div>
                                    <label className="mb-1.5 block text-[11.5px] font-semibold text-[#334155]">
                                      Selected Models — Round-Robin Order ({draftModels.length})
                                    </label>
                                    {draftModels.length > 0 ? (
                                      <div className="flex flex-wrap gap-1.5">
                                        {draftModels.map((m, idx) => (
                                          <span
                                            key={m}
                                            className="inline-flex items-center gap-1.5 rounded border border-[#1e3a8a]/30 bg-white px-2 py-1 font-mono text-[11.5px] text-[#111827]"
                                          >
                                            <span className="text-[10.5px] font-bold text-[#1e3a8a]">
                                              #{idx + 1}
                                            </span>
                                            <span>{m}</span>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                removeModelFromDraft(m, item.displayValue)
                                              }
                                              aria-label={`Remove ${m}`}
                                              className="rounded p-0.5 text-[#64748b] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
                                            >
                                              <X className="h-3 w-3" />
                                            </button>
                                          </span>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="text-[11.5px] italic text-[#94a3b8]">
                                        No models selected. Click &ldquo;Add&rdquo; on any official
                                        model below.
                                      </p>
                                    )}
                                  </div>

                                  {/* Live Official Google Gemini Models List */}
                                  <div className="border border-[#cbd5e1] bg-white">
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] bg-[#f8fafc] px-3 py-2">
                                      <div className="relative min-w-[200px] flex-1 max-w-[340px]">
                                        <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
                                        <input
                                          type="text"
                                          value={modelSearch}
                                          onChange={(e) => setModelSearch(e.target.value)}
                                          placeholder="Search official Gemini models..."
                                          className="h-7 w-full rounded border border-[#cbd5e1] bg-white pl-7 pr-2 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                                        />
                                      </div>
                                      <div className="flex items-center gap-2">
                                        {!loadingModels && officialModels.length > 0 && (
                                          <span className="font-mono text-[11px] text-[#64748b]">
                                            {filteredModels.length} / {officialModels.length} models
                                          </span>
                                        )}
                                        <button
                                          type="button"
                                          disabled={loadingModels}
                                          onClick={() => void loadOfficialModels()}
                                          className="inline-flex h-7 items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2 text-[11.5px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a] disabled:opacity-60"
                                        >
                                          <RefreshCw
                                            className={`h-3 w-3 ${
                                              loadingModels ? "animate-spin" : ""
                                            }`}
                                          />
                                          Refresh List
                                        </button>
                                      </div>
                                    </div>

                                    {loadingModels ? (
                                      <div className="flex items-center justify-center gap-2 px-4 py-6 text-[12px] text-[#64748b]">
                                        <Loader2 className="h-4 w-4 animate-spin text-[#1e3a8a]" />
                                        <span>Fetching official models from Google API...</span>
                                      </div>
                                    ) : modelsError ? (
                                      <div className="px-3 py-3 text-[12px] text-[#b91c1c]">
                                        {modelsError}
                                      </div>
                                    ) : filteredModels.length === 0 ? (
                                      <div className="px-3 py-4 text-center text-[12px] text-[#64748b]">
                                        No matching models found.
                                      </div>
                                    ) : (
                                      <div className="max-h-[260px] overflow-y-auto divide-y divide-[#e2e8f0]">
                                        {filteredModels.map((m) => {
                                          const isAdded = selectedSet.has(m.id.toLowerCase());
                                          return (
                                            <div
                                              key={m.id}
                                              className="flex items-center justify-between gap-3 px-3 py-2 hover:bg-[#f8fafc]"
                                            >
                                              <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                  <span className="text-[12px] font-semibold text-[#111827]">
                                                    {m.displayName}
                                                  </span>
                                                  <code className="rounded bg-[#f1f5f9] px-1.5 py-0.5 font-mono text-[11px] text-[#1e3a8a]">
                                                    {m.id}
                                                  </code>
                                                </div>
                                                {m.description && (
                                                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[#64748b]">
                                                    {m.description}
                                                  </p>
                                                )}
                                              </div>
                                              {isAdded ? (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    removeModelFromDraft(m.id, item.displayValue)
                                                  }
                                                  className="inline-flex h-7 shrink-0 items-center gap-1 rounded border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 text-[11.5px] font-semibold text-[#166534] hover:border-[#fecaca] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
                                                  title="Click to remove"
                                                >
                                                  <Check className="h-3 w-3" />
                                                  Added
                                                </button>
                                              ) : (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    addModelsToDraft(m.id, item.displayValue)
                                                  }
                                                  className="inline-flex h-7 shrink-0 items-center gap-1 rounded border border-[#1e3a8a] bg-white px-2.5 text-[11.5px] font-semibold text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
                                                >
                                                  <Plus className="h-3 w-3" />
                                                  Add
                                                </button>
                                              )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>

                                  {/* Optional custom ID fallback */}
                                  <div className="flex flex-wrap items-center gap-2">
                                    <input
                                      type="text"
                                      value={modelInput}
                                      onChange={(e) => setModelInput(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.preventDefault();
                                          addModelsToDraft(modelInput, item.displayValue);
                                        }
                                      }}
                                      onPaste={(e) => {
                                        const pasted = e.clipboardData.getData("text");
                                        if (/[\n,;]/.test(pasted)) {
                                          e.preventDefault();
                                          addModelsToDraft(pasted, item.displayValue);
                                        }
                                      }}
                                      placeholder="Optional: add custom model ID manually..."
                                      className="h-7 min-w-[240px] flex-1 rounded border border-[#cbd5e1] bg-white px-2.5 font-mono text-[11.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        addModelsToDraft(modelInput, item.displayValue)
                                      }
                                      className="inline-flex h-7 items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2 text-[11.5px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                                    >
                                      <Plus className="h-3 w-3" />
                                      Add ID
                                    </button>
                                  </div>

                                  <p className="text-[11.5px] text-[#64748b]">{item.help}</p>

                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={isBusy}
                                      onClick={saveModels}
                                      className="inline-flex h-8 items-center gap-1 rounded bg-[#1e3a8a] px-3 text-[12px] font-semibold text-white hover:bg-[#172e6e] disabled:opacity-60"
                                    >
                                      {isBusy && <Loader2 className="h-3 w-3 animate-spin" />}
                                      Save
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isBusy}
                                      onClick={() => {
                                        setModelInput("");
                                        void mutateCore(item.id, "clear");
                                      }}
                                      className="h-8 rounded border border-[#fecaca] bg-white px-2.5 text-[12px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2] disabled:opacity-60"
                                    >
                                      Clear
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setModelInput("");
                                        setModelSearch("");
                                        setExpandedCore(null);
                                      }}
                                      className="h-8 rounded border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#475569]"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              );
                            })()
                          ) : (
                          <div className="flex flex-wrap items-end gap-3">
                            <div className="min-w-[240px] flex-1">
                              <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                                {item.label} ({item.env})
                              </label>
                              <div className="relative flex items-center">
                                <input
                                  type={item.isSecret && !inputShown ? "password" : "text"}
                                  value={draftVal}
                                  onChange={(e) =>
                                    setCoreDraft((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value,
                                    }))
                                  }
                                  placeholder={
                                    item.isSecret
                                      ? "Enter new value (leave blank to keep existing)"
                                      : `Enter ${item.env}`
                                  }
                                  className={`h-8 w-full rounded border border-[#cbd5e1] bg-white pl-2.5 ${
                                    item.isSecret ? "pr-8" : "pr-2.5"
                                  } text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none`}
                                />
                                {item.isSecret && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedInputs((prev) => ({
                                        ...prev,
                                        [inputKey]: !prev[inputKey],
                                      }))
                                    }
                                    title={inputShown ? "Hide input" : "Show input"}
                                    className="absolute right-2 text-[#64748b] hover:text-[#1e3a8a]"
                                  >
                                    {inputShown ? (
                                      <EyeOff className="h-3.5 w-3.5" />
                                    ) : (
                                      <Eye className="h-3.5 w-3.5" />
                                    )}
                                  </button>
                                )}
                              </div>
                              <p className="mt-1 text-[11.5px] text-[#64748b]">{item.help}</p>
                            </div>
                            <div className="flex items-center gap-1.5 pb-4">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void mutateCore(item.id, "save", draftVal)}
                                className="inline-flex h-8 items-center gap-1 rounded bg-[#1e3a8a] px-3 text-[12px] font-semibold text-white hover:bg-[#172e6e] disabled:opacity-60"
                              >
                                {isBusy && <Loader2 className="h-3 w-3 animate-spin" />}
                                Save
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void mutateCore(item.id, "clear")}
                                className="h-8 rounded border border-[#fecaca] bg-white px-2.5 text-[12px] font-semibold text-[#b91c1c] hover:bg-[#fef2f2] disabled:opacity-60"
                              >
                                Clear
                              </button>
                              <button
                                type="button"
                                onClick={() => setExpandedCore(null)}
                                className="h-8 rounded border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#475569]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                          )}
                        </td>
                      </tr>
                    )}
                  </FragmentRow>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 1b: Gemini Model Usage & Token Quota */}
      <section className="border border-[#cbd5e1] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5">
          <div>
            <h2 className="text-[13.5px] font-bold text-[#111827]">
              Gemini Model Usage &amp; Tokens
            </h2>
            <p className="text-[11.5px] text-[#64748b]">
              Tracked from live API responses
              {usageDate ? ` · Quota day: ${usageDate} (Pacific Time)` : ""}. Google does not
              expose remaining quota via API — enter your AI Studio RPD limit below to calculate
              Remaining Today.
            </p>
          </div>
          <button
            type="button"
            disabled={loadingUsage}
            onClick={() => void loadUsage()}
            className="inline-flex items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a] disabled:opacity-60"
          >
            <RefreshCw className={`h-3 w-3 ${loadingUsage ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#e2e8f0] bg-white text-[#64748b]">
                <th className="px-4 py-2 font-semibold">Model</th>
                <th className="px-3 py-2 text-right font-semibold">Calls (Today / Total)</th>
                <th className="px-3 py-2 text-right font-semibold">Input Tokens</th>
                <th className="px-3 py-2 text-right font-semibold">Output Tokens</th>
                <th className="px-3 py-2 text-right font-semibold">429 / Err</th>
                <th className="px-3 py-2 text-right font-semibold">RPD Limit</th>
                <th className="px-4 py-2 text-right font-semibold">Remaining Today</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {usageRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-5 text-center text-[12px] text-[#64748b]">
                    {loadingUsage ? "Loading usage..." : "No Gemini usage recorded yet."}
                  </td>
                </tr>
              ) : (
                (() => {
                  const activeModelRow = coreKeys.find((k) => k.id === "gemini_model");
                  const activeSet = new Set(
                    parseModelList(activeModelRow?.displayValue || "").map((m) =>
                      m.toLowerCase()
                    )
                  );
                  return usageRows.map((row) => {
                  const isActiveModel = activeSet.has(row.model.toLowerCase());
                  const isDeletingUsage = deletingUsageModel === row.model;
                  const limitDraft =
                    limitDrafts[row.model] !== undefined
                      ? limitDrafts[row.model]
                      : row.dailyLimit !== null
                      ? String(row.dailyLimit)
                      : "";
                  const isSavingLimit = savingLimitModel === row.model;
                  const pctLeft =
                    row.dailyLimit && row.remainingToday !== null
                      ? row.remainingToday / row.dailyLimit
                      : null;
                  const remTone =
                    pctLeft === null
                      ? "text-[#94a3b8]"
                      : row.remainingToday === 0
                      ? "text-[#b91c1c] font-bold"
                      : pctLeft <= 0.2
                      ? "text-[#b45309] font-bold"
                      : "text-[#166534] font-bold";

                  return (
                    <tr key={row.model} className="hover:bg-[#f8fafc]">
                      <td className="px-4 py-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[11.5px] font-semibold text-[#1e3a8a]">
                            {row.model}
                          </span>
                          {!isActiveModel && (
                            <span className="rounded border border-[#e2e8f0] bg-[#f1f5f9] px-1.5 py-px text-[10px] font-semibold uppercase text-[#64748b]">
                              Inactive
                            </span>
                          )}
                        </div>
                        {row.lastUsedAt && (
                          <div className="text-[10.5px] text-[#64748b]">
                            Last: {new Date(row.lastUsedAt).toLocaleString()}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">
                        <span className="font-semibold text-[#111827]">
                          {fmtNum(row.requestsToday)}
                        </span>
                        <span className="text-[#94a3b8]"> / {fmtNum(row.requestsTotal)}</span>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">
                        <div className="font-semibold text-[#111827]">
                          {fmtNum(row.inputTokensToday)}
                        </div>
                        <div className="text-[10.5px] text-[#64748b]">
                          total {fmtNum(row.inputTokensTotal)}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">
                        <div className="font-semibold text-[#111827]">
                          {fmtNum(row.outputTokensToday)}
                        </div>
                        <div className="text-[10.5px] text-[#64748b]">
                          total {fmtNum(row.outputTokensTotal)}
                          {row.thoughtTokensTotal > 0
                            ? ` · +${fmtNum(row.thoughtTokensTotal)} think`
                            : ""}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">
                        <span
                          className={
                            row.rateLimitedToday > 0 ? "font-semibold text-[#b91c1c]" : "text-[#64748b]"
                          }
                        >
                          {row.rateLimitedToday}
                        </span>
                        <span className="text-[#94a3b8]"> / {row.errorsToday}</span>
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <input
                            type="number"
                            min={1}
                            max={1000000}
                            value={limitDraft}
                            onChange={(e) =>
                              setLimitDrafts((prev) => ({
                                ...prev,
                                [row.model]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                void saveModelLimit(row.model, limitDraft);
                              }
                            }}
                            placeholder="RPD"
                            className="h-7 w-[72px] rounded border border-[#cbd5e1] bg-white px-1.5 text-right font-mono text-[11.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={isSavingLimit}
                            onClick={() => void saveModelLimit(row.model, limitDraft)}
                            className="h-7 rounded border border-[#cbd5e1] bg-white px-2 text-[11px] font-semibold text-[#1e3a8a] hover:border-[#1e3a8a] hover:bg-[#eff6ff] disabled:opacity-60"
                          >
                            {isSavingLimit ? "..." : "Set"}
                          </button>
                        </div>
                      </td>
                      <td className={`px-4 py-2.5 text-right tabular-nums ${remTone}`}>
                        <div className="inline-flex items-center justify-end gap-2">
                          {row.remainingToday !== null ? (
                            <span>{fmtNum(row.remainingToday)}</span>
                          ) : (
                            <span className="text-[11px] font-normal italic">Set RPD</span>
                          )}
                          <button
                            type="button"
                            disabled={isDeletingUsage}
                            onClick={() => void deleteUsageModel(row.model)}
                            title={
                              isActiveModel
                                ? `Reset usage stats for ${row.model}`
                                : `Remove inactive model ${row.model}`
                            }
                            aria-label={`Remove ${row.model}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded border border-transparent text-[#94a3b8] transition hover:border-[#fecaca] hover:bg-[#fef2f2] hover:text-[#b91c1c] disabled:opacity-50"
                          >
                            {isDeletingUsage ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                  });
                })()
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: OAuth SSO Providers */}
      <section className="border border-[#cbd5e1] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5">
          <div>
            <h2 className="text-[13.5px] font-bold text-[#111827]">OAuth SSO Providers</h2>
            <p className="text-[11.5px] text-[#64748b]">
              Enabled providers appear instantly on{" "}
              <code className="rounded bg-[#e2e8f0] px-1 py-0.5 text-[#1e3a8a]">/login</code>;
              disabled providers are hidden
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#64748b]">
            origin: {origin.replace(/^https?:\/\//, "")}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#e2e8f0] bg-white text-[#64748b]">
                <th className="px-4 py-2 font-semibold">Provider</th>
                <th className="px-4 py-2 font-semibold">Status</th>
                <th className="px-4 py-2 font-semibold">Credentials</th>
                <th className="px-4 py-2 font-semibold">Source</th>
                <th className="px-4 py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {providers.map((p) => {
                const meta = PROVIDER_LABELS[p.provider];
                const draft = ssoDrafts[p.provider] ?? {
                  enabled: p.enabled,
                  clientId: p.clientId,
                  clientSecret: "",
                };
                const isOpen = expandedSso === p.provider;
                const isBusy = busySsoId === p.provider;
                const callbackUrl = `${origin}/api/auth/callback/${p.provider}`;
                const savedRevealed = revealedSso[p.provider] !== undefined;
                const isRevealingSaved = revealingSsoId === p.provider;
                const inputKey = `sso-${p.provider}`;
                const inputShown = Boolean(revealedInputs[inputKey]);

                const shortClientId = p.clientId
                  ? p.clientId.length > 26
                    ? `${p.clientId.slice(0, 10)}••••${p.clientId.slice(-12)}`
                    : p.clientId
                  : "";

                return (
                  <FragmentRow key={p.provider}>
                    <tr className={isOpen ? "bg-[#f8fafc]" : "hover:bg-[#f8fafc]"}>
                      <td className="px-4 py-2.5">
                        <div className="font-semibold text-[#111827]">{meta.name}</div>
                        <div className="text-[11px] text-[#64748b]">{meta.hint}</div>
                      </td>
                      <td className="px-4 py-2.5">
                        <label className="inline-flex cursor-pointer items-center gap-2">
                          <input
                            type="checkbox"
                            disabled={isBusy}
                            checked={p.enabled}
                            onChange={(e) =>
                              void saveSso(p.provider, { enabled: e.target.checked })
                            }
                            className="h-3.5 w-3.5 accent-[#1e3a8a]"
                          />
                          <span
                            className={`font-semibold ${
                              p.enabled ? "text-[#166534]" : "text-[#64748b]"
                            }`}
                          >
                            {p.enabled ? "Enabled" : "Disabled"}
                          </span>
                        </label>
                      </td>
                      <td className="px-4 py-2.5">
                        {p.clientId ? (
                          <span className="font-mono text-[#111827]">
                            {shortClientId} ·{" "}
                            <span
                              className={
                                p.hasSecret ? "text-[#166534]" : "text-[#b91c1c]"
                              }
                            >
                              {p.hasSecret ? "secret saved" : "no secret"}
                            </span>
                          </span>
                        ) : (
                          <span className="italic text-[#94a3b8]">Not configured</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <SourceBadge source={p.source} />
                      </td>
                      <td className="space-x-1.5 whitespace-nowrap px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => copyCallback(p.provider)}
                          className="inline-flex items-center gap-1 rounded border border-[#cbd5e1] bg-white px-2 py-1 font-semibold text-[#334155] hover:border-[#1e3a8a]"
                        >
                          {copiedId === p.provider ? (
                            <>
                              <Check className="h-3 w-3 text-[#166534]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy URI
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSso(isOpen ? null : p.provider)
                          }
                          className="rounded border border-[#1e3a8a] bg-white px-2.5 py-1 font-semibold text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
                        >
                          {isOpen ? "Close" : "Configure"}
                        </button>
                      </td>
                    </tr>
                    {isOpen && (
                      <tr className="bg-[#f8fafc]">
                        <td colSpan={5} className="border-t border-[#e2e8f0] px-4 py-3">
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                                {meta.idLabel}
                              </label>
                              <input
                                type="text"
                                value={draft.clientId}
                                onChange={(e) =>
                                  setSsoDrafts((prev) => ({
                                    ...prev,
                                    [p.provider]: { ...draft, clientId: e.target.value },
                                  }))
                                }
                                placeholder={`Enter ${meta.idLabel}`}
                                className="h-8 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="mb-1 flex items-center justify-between gap-2 text-[11.5px] font-semibold text-[#334155]">
                                <span>{meta.secretLabel}</span>
                                {p.hasSecret && (
                                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-normal text-[#166534]">
                                    <span className={savedRevealed ? "break-all" : ""}>
                                      ({savedRevealed ? revealedSso[p.provider] : p.secretMask})
                                    </span>
                                    <button
                                      type="button"
                                      disabled={isRevealingSaved}
                                      onClick={() => void toggleRevealSso(p.provider)}
                                      title={savedRevealed ? "Hide secret" : "Reveal saved secret"}
                                      className="rounded p-0.5 text-[#64748b] hover:bg-[#e2e8f0] hover:text-[#1e3a8a]"
                                    >
                                      {isRevealingSaved ? (
                                        <Loader2 className="h-3 w-3 animate-spin" />
                                      ) : savedRevealed ? (
                                        <EyeOff className="h-3 w-3" />
                                      ) : (
                                        <Eye className="h-3 w-3" />
                                      )}
                                    </button>
                                  </span>
                                )}
                              </label>
                              <div className="relative flex items-center">
                                <input
                                  type={inputShown ? "text" : "password"}
                                  value={draft.clientSecret}
                                  onChange={(e) =>
                                    setSsoDrafts((prev) => ({
                                      ...prev,
                                      [p.provider]: { ...draft, clientSecret: e.target.value },
                                    }))
                                  }
                                  placeholder={
                                    p.hasSecret
                                      ? "Leave blank to keep existing secret"
                                      : `Enter ${meta.secretLabel}`
                                  }
                                  className="h-8 w-full rounded border border-[#cbd5e1] bg-white pl-2.5 pr-8 text-[12px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedInputs((prev) => ({
                                      ...prev,
                                      [inputKey]: !prev[inputKey],
                                    }))
                                  }
                                  title={inputShown ? "Hide input" : "Show input"}
                                  className="absolute right-2 text-[#64748b] hover:text-[#1e3a8a]"
                                >
                                  {inputShown ? (
                                    <EyeOff className="h-3.5 w-3.5" />
                                  ) : (
                                    <Eye className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                            <code className="rounded border border-[#e2e8f0] bg-white px-2 py-1 text-[11px] text-[#1e3a8a]">
                              {callbackUrl}
                            </code>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void saveSso(p.provider)}
                                className="inline-flex h-8 items-center gap-1 rounded bg-[#1e3a8a] px-3 text-[12px] font-semibold text-white hover:bg-[#172e6e] disabled:opacity-60"
                              >
                                {isBusy && <Loader2 className="h-3 w-3 animate-spin" />}
                                Save {meta.name}
                              </button>
                              <button
                                type="button"
                                onClick={() => setExpandedSso(null)}
                                className="h-8 rounded border border-[#cbd5e1] bg-white px-2.5 text-[12px] font-semibold text-[#475569]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </FragmentRow>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function FragmentRow({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
