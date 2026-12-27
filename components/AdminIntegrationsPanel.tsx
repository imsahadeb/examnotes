"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Search,
  Shield,
  Trash2,
  X,
} from "lucide-react";
import type { AppSecretsStatus, SecretKey } from "@/lib/types";
import { cn } from "@/lib/utils";

type SecretGroup = "all" | "news" | "media" | "maps" | "security";

export interface SecretFieldMeta {
  key: SecretKey;
  label: string;
  group: Exclude<SecretGroup, "all">;
  placeholder: string;
  help: string;
  isPassword?: boolean;
}

export const INTEGRATION_SECRET_FIELDS: SecretFieldMeta[] = [
  {
    key: "finnhub_api_key",
    label: "Finnhub API Key",
    group: "news",
    placeholder: "Paste Finnhub token...",
    help: "Used by the Finnhub News API source for real-time financial news.",
    isPassword: true,
  },
  {
    key: "serpapi_api_key",
    label: "SerpApi Key (Finance Trends)",
    group: "news",
    placeholder: "Paste SerpApi key from serpapi.com/dashboard...",
    help: "Powers live Business & Finance trending keyword detection. Optional — falls back to free Google Trends RSS when unset.",
    isPassword: true,
  },
  {
    key: "sec_user_agent",
    label: "SEC EDGAR User-Agent",
    group: "news",
    placeholder: "InvestingRadar/1.0 (editorial@investingradar.in)",
    help: "Required by SEC fair-access policy when polling 8-K filings.",
    isPassword: false,
  },
  {
    key: "unsplash_access_key",
    label: "Unsplash Access Key",
    group: "media",
    placeholder: "Paste Unsplash Access Key...",
    help: "Fetches unique HD editorial photos with photographer credit (50/hr Demo, 1,000/hr Production).",
    isPassword: true,
  },
  {
    key: "pixabay_api_key",
    label: "Pixabay API Key",
    group: "media",
    placeholder: "Paste Pixabay API key from pixabay.com/api/docs/...",
    help: "Free backup stock photo provider (100 req/min, zero watermarks).",
    isPassword: true,
  },
  {
    key: "fal_api_key",
    label: "fal.ai Image Key (Fallback)",
    group: "media",
    placeholder: "key-id:key-secret",
    help: "Optional single fal.ai key (add multiple rotatable keys under LLM Rotation).",
    isPassword: true,
  },
  {
    key: "google_maps_api_key",
    label: "Google Maps API Key",
    group: "maps",
    placeholder: "AIzaSy...",
    help: "Powers the interactive Live Visitor Map in Analytics. Restrict by HTTP referrer to investingradar.in/* and localhost:3000/* in Google Cloud Console.",
    isPassword: true,
  },
  {
    key: "cron_secret",
    label: "Cron Endpoint Secret",
    group: "security",
    placeholder: "Long random secret for /api/cron/run",
    help: "Protects automated Vercel cron requests to /api/cron/run.",
    isPassword: true,
  },
  {
    key: "admin_api_key",
    label: "Admin API Key",
    group: "security",
    placeholder: "Long random token for headless scripts & setup",
    help: "Used for initial admin setup and headless API calls (browser login uses Password + TOTP 2FA).",
    isPassword: true,
  },
];

const GROUP_LABELS: Record<SecretGroup, string> = {
  all: "All Integrations",
  news: "News & Trends",
  media: "Stock Photos & Media",
  maps: "Maps & Analytics",
  security: "Core Security",
};

const GROUP_BADGE_MAP: Record<Exclude<SecretGroup, "all">, string> = {
  news: "News & Trends",
  media: "Media",
  maps: "Maps",
  security: "Security",
};

interface AdminIntegrationsPanelProps {
  secretsStatus: AppSecretsStatus | null;
  savingSecretKey: SecretKey | null;
  onSaveSecret: (key: SecretKey, value: string | null) => Promise<void>;
  onOpenLlmPool: () => void;
}

export function AdminIntegrationsPanel({
  secretsStatus,
  savingSecretKey,
  onSaveSecret,
  onOpenLlmPool,
}: AdminIntegrationsPanelProps) {
  const [group, setGroup] = useState<SecretGroup>("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<SecretFieldMeta | null>(null);
  const [draftValue, setDraftValue] = useState("");
  const [showValue, setShowValue] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTEGRATION_SECRET_FIELDS.filter((f) => {
      if (group !== "all" && f.group !== group) return false;
      if (!q) return true;
      return (
        f.label.toLowerCase().includes(q) ||
        f.help.toLowerCase().includes(q) ||
        f.key.toLowerCase().includes(q)
      );
    });
  }, [group, search]);

  const configuredCount = useMemo(
    () =>
      INTEGRATION_SECRET_FIELDS.filter((f) => secretsStatus?.[f.key]?.configured)
        .length,
    [secretsStatus]
  );

  function openEditor(field: SecretFieldMeta) {
    setEditing(field);
    setDraftValue("");
    setShowValue(false);
  }

  async function handleSaveModal(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !draftValue.trim()) return;
    await onSaveSecret(editing.key, draftValue.trim());
    setEditing(null);
    setDraftValue("");
  }

  return (
    <div className="space-y-5">
      {/* Header Summary Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#ebeef3] bg-white px-6 py-4 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f0ff] text-[#1e3a8a]">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-[16.5px] font-semibold text-[#111827]">
              Integration API Keys &amp; Secrets
            </h2>
            <p className="text-[13px] text-[#6b7280]">
              {configuredCount} of {INTEGRATION_SECRET_FIELDS.length} configured ·
              Encrypted with AES-256-GCM in PostgreSQL (overrides{" "}
              <code className="font-mono text-[12px]">.env.local</code>).
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenLlmPool}
          className="rounded-lg bg-[#171725] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-[#2a2a42]"
        >
          Open LLM Rotation Pool ›
        </button>
      </div>

      {/* Filter Tabs + Compact Search */}
      <div className="rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-5 py-3.5">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
            {(Object.keys(GROUP_LABELS) as SecretGroup[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[13px] font-medium transition",
                  group === g
                    ? "bg-[#1e3a8a] text-white"
                    : "text-[#4b5563] hover:bg-[#f1f5f9] hover:text-[#111827]"
                )}
              >
                {GROUP_LABELS[g]}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter keys..."
              className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8fafc] py-1.5 pl-9 pr-3 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Clean Grouped Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-[#ebeef3] bg-[#f8fafc] text-[12px] font-semibold uppercase tracking-wide text-[#6b7280]">
                <th className="px-6 py-3">Integration</th>
                <th className="px-4 py-3">Group</th>
                <th className="px-4 py-3">Status &amp; Source</th>
                <th className="px-4 py-3">Key Hint</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebeef3] text-[13.5px]">
              {filtered.map((field) => {
                const status = secretsStatus?.[field.key];
                const isDb = status?.source === "database";
                const isEnv = status?.source === "env";
                const isSaving = savingSecretKey === field.key;
                return (
                  <tr key={field.key} className="hover:bg-[#f8fafc]">
                    <td className="px-6 py-3.5">
                      <div className="font-semibold text-[#111827]">
                        {field.label}
                      </div>
                      <div className="mt-0.5 max-w-md text-[12px] text-[#6b7280] line-clamp-1">
                        {field.help}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-md bg-[#f1f5f9] px-2.5 py-0.5 text-[11.5px] font-medium text-[#475569]">
                        {GROUP_BADGE_MAP[field.group]}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold",
                          isDb
                            ? "bg-[#daf3e4] text-[#047857]"
                            : isEnv
                            ? "bg-[#e8f0ff] text-[#1e3a8a]"
                            : "bg-[#f1f5f9] text-[#64748b]"
                        )}
                      >
                        {isDb && <CheckCircle2 className="h-3 w-3" />}
                        {isDb ? "DB Encrypted" : isEnv ? ".env Active" : "Not Set"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[12px] text-[#475569]">
                      {status?.hint ? status.hint : "—"}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditor(field)}
                          disabled={isSaving}
                          className="rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#111827] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                        >
                          {status?.configured ? "Update" : "Add Key"}
                        </button>
                        {isDb && (
                          <button
                            type="button"
                            disabled={isSaving}
                            onClick={() => onSaveSecret(field.key, null)}
                            className="inline-flex items-center justify-center rounded-lg bg-[#ffe2e5] p-1.5 text-[#dc2626] transition hover:bg-[#ffd0d5]"
                            aria-label={`Clear ${field.label}`}
                            title="Clear DB override"
                          >
                            {isSaving ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-[13px] text-[#6b7280]"
                  >
                    No integrations match &ldquo;{search}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Focused Configure / Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Configure ${editing.label}`}
          onClick={() => setEditing(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[#ebeef3] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f0ff] text-[#1e3a8a]">
                  <Shield className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111827]">
                    {editing.label}
                  </h3>
                  <p className="font-mono text-[11.5px] text-[#6b7280]">
                    {editing.key}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f1f5f9]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-[13.5px] leading-relaxed text-[#4b5563]">
              {editing.help}
            </p>

            {secretsStatus?.[editing.key]?.configured && (
              <div className="mt-3 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-3.5 py-2 text-[12.5px] text-[#4b5563]">
                Current status:{" "}
                <strong className="text-[#111827]">
                  {secretsStatus[editing.key].source === "database"
                    ? "Saved in PostgreSQL"
                    : "Loaded from .env"}
                </strong>
                {secretsStatus[editing.key].hint && (
                  <span className="ml-2 font-mono text-[#1e3a8a]">
                    ({secretsStatus[editing.key].hint})
                  </span>
                )}
              </div>
            )}

            <form onSubmit={handleSaveModal} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                  New Value
                </label>
                <div className="relative">
                  <input
                    type={editing.isPassword !== false && !showValue ? "password" : "text"}
                    value={draftValue}
                    onChange={(e) => setDraftValue(e.target.value)}
                    placeholder={editing.placeholder}
                    autoFocus
                    required
                    className="w-full rounded-lg border border-[#d1d5db] px-3.5 py-2.5 pr-10 font-mono text-[13.5px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
                  />
                  {editing.isPassword !== false && (
                    <button
                      type="button"
                      onClick={() => setShowValue((v) => !v)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#6b7280] hover:text-[#111827]"
                      aria-label={showValue ? "Hide value" : "Show value"}
                    >
                      {showValue ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-[#d1d5db] px-4 py-2 text-[13.5px] font-medium text-[#374151] hover:bg-[#f8fafc]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingSecretKey === editing.key}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#be1f24] px-4 py-2 text-[13.5px] font-medium text-white transition hover:bg-[#9f191d] disabled:opacity-60"
                >
                  {savingSecretKey === editing.key && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  Save Encrypted Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
