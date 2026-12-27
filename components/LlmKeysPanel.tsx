"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CopyPlus,
  KeyRound,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { LLM_PROVIDER_LIST, LLM_PROVIDER_PRESETS } from "@/lib/llm-presets";
import type {
  AutomationSettings,
  CustomLlmModel,
  LlmCapability,
  LlmKeyPublic,
  LlmProvider,
  LlmRotationStrategy,
} from "@/lib/types";
import {
  SortableTh,
  compareValues,
  parseDateMs,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import { cn, formatRelativeTime } from "@/lib/utils";

export type LlmSection = "pool" | "add" | "policy";

interface LlmKeysPanelProps {
  section: LlmSection;
  onSectionChange: (section: LlmSection) => void;
  keys: LlmKeyPublic[];
  dbModels: CustomLlmModel[];
  onModelsChange: (models: CustomLlmModel[]) => void;
  searchQuery?: string;
  settings: AutomationSettings;
  authHeaders: () => HeadersInit;
  onKeysChange: (keys: LlmKeyPublic[]) => void;
  onSaveSettings: (patch: Partial<AutomationSettings>) => Promise<void>;
  savingSettings: boolean;
  showToast: (type: "ok" | "err", text: string) => void;
}

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";

const INPUT_CLASS =
  "mt-2 w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15";

export function LlmKeysPanel({
  section,
  onSectionChange,
  keys,
  dbModels,
  onModelsChange,
  searchQuery = "",
  settings,
  authHeaders,
  onKeysChange,
  onSaveSettings,
  savingSettings,
  showToast,
}: LlmKeysPanelProps) {
  const [strategy, setStrategy] = useState<LlmRotationStrategy>(
    settings.llmRotationStrategy ?? "balanced_round_robin"
  );
  const [cooldownMinutes, setCooldownMinutes] = useState<number>(
    settings.llmCooldownMinutes ?? 5
  );
  const [allowCrossFallback, setAllowCrossFallback] = useState<boolean>(
    settings.llmAllowCrossProviderFallback ?? true
  );
  const [preferredProvider, setPreferredProvider] = useState<
    AutomationSettings["textProvider"]
  >(settings.textProvider ?? "auto");

  // Helper to resolve default model for a provider strictly from DB settings / DB models
  function getDefaultModelFromDb(p: LlmProvider): string {
    const fromSettings =
      settings.defaultModels?.[p] ||
      (p === "openai" ? settings.openaiModel : "") ||
      (p === "gemini" ? settings.geminiModel : "");
    if (fromSettings) return fromSettings;
    const firstDb = dbModels.find((m) => m.provider === p);
    return firstDb?.modelId || LLM_PROVIDER_PRESETS[p].defaultModel;
  }

  // Add / Edit form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [provider, setProvider] = useState<LlmProvider>("gemini");
  const [label, setLabel] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState(() => getDefaultModelFromDb("gemini"));
  const [baseUrl, setBaseUrl] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
  const [capability, setCapability] = useState<LlmCapability>("text");
  const [priority, setPriority] = useState(10);
  const [weight, setWeight] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Custom model dropdown state (sourced centrally from PostgreSQL llm_models)
  const [liveFetchedModels, setLiveFetchedModels] = useState<
    Partial<Record<LlmProvider, string[]>>
  >({});
  const [fetchingModels, setFetchingModels] = useState(false);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [showAddModelInline, setShowAddModelInline] = useState(false);
  const [newModelId, setNewModelId] = useState("");
  const [savingModel, setSavingModel] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Live prompt test state
  const [testPrompt, setTestPrompt] = useState(
    "Explain in 2 short sentences why U.S. Treasury yields affect stock market valuations."
  );
  const [testingPrompt, setTestingPrompt] = useState(false);
  const [previewResult, setPreviewResult] = useState<{
    ok: boolean;
    latencyMs: number;
    output?: string;
    error?: string;
  } | null>(null);

  const [testingId, setTestingId] = useState<string | null>(null);
  const [resettingAll, setResettingAll] = useState(false);

  const preset = LLM_PROVIDER_PRESETS[provider];

  // Close custom model dropdown when clicking outside
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setModelMenuOpen(false);
        setShowAddModelInline(false);
      }
    }
    if (modelMenuOpen) {
      document.addEventListener("mousedown", handleOutside);
    }
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [modelMenuOpen]);

  // All saved models for this provider sourced straight from PostgreSQL llm_models
  const providerDbSystemModels = dbModels.filter(
    (m) => m.provider === provider && m.isSystem
  );
  const providerDbCustomModels = dbModels.filter(
    (m) => m.provider === provider && !m.isSystem
  );
  const providerLiveModels = (liveFetchedModels[provider] ?? []).filter(
    (m) => !dbModels.some((d) => d.provider === provider && d.modelId === m)
  );

  const hasSelectedInList =
    dbModels.some((d) => d.provider === provider && d.modelId === model) ||
    providerLiveModels.includes(model);

  const totalRequests = keys.reduce((sum, k) => sum + k.requestCount, 0);
  const healthyCount = keys.filter((k) => k.enabled && !k.isCoolingDown).length;
  const coolingCount = keys.filter((k) => k.enabled && k.isCoolingDown).length;

  const [keySort, setKeySort] = useState<SortState | null>(null);
  const q = searchQuery.trim().toLowerCase();
  const baseFilteredKeys = q
    ? keys.filter(
        (k) =>
          k.label.toLowerCase().includes(q) ||
          k.provider.toLowerCase().includes(q) ||
          k.model.toLowerCase().includes(q) ||
          k.capability.toLowerCase().includes(q)
      )
    : keys;
  const filteredKeys = keySort
    ? [...baseFilteredKeys].sort((a, b) => {
        const { key, dir } = keySort;
        if (key === "label") return compareValues(a.label, b.label, dir);
        if (key === "capability") return compareValues(a.capability, b.capability, dir);
        if (key === "status") {
          const rank = (x: typeof a) => (!x.enabled ? 0 : x.isCoolingDown ? 1 : 2);
          return compareValues(rank(a), rank(b), dir);
        }
        if (key === "usage") return compareValues(a.requestCount, b.requestCount, dir);
        if (key === "lastUsed") return compareValues(parseDateMs(a.lastUsedAt), parseDateMs(b.lastUsedAt), dir);
        return 0;
      })
    : baseFilteredKeys;

  function resetForm(nextProvider: LlmProvider = "gemini") {
    const p = LLM_PROVIDER_PRESETS[nextProvider];
    setEditingId(null);
    setProvider(nextProvider);
    setLabel("");
    setApiKey("");
    setModel(getDefaultModelFromDb(nextProvider));
    setBaseUrl("");
    setCustomPrompt("");
    setCapability(p.defaultCapability);
    setPriority(10);
    setWeight(1);
    setPreviewResult(null);
    setModelMenuOpen(false);
    setShowAddModelInline(false);
    setNewModelId("");
  }

  function handleProviderChange(next: LlmProvider) {
    const p = LLM_PROVIDER_PRESETS[next];
    setProvider(next);
    setModelMenuOpen(false);
    setShowAddModelInline(false);
    setNewModelId("");
    setPreviewResult(null);
    if (!editingId) {
      setModel(getDefaultModelFromDb(next));
      setCapability(p.defaultCapability);
      setBaseUrl("");
    }
  }

  function handleDuplicateForSameProvider(existing: LlmKeyPublic) {
    const sameCount = keys.filter((k) => k.provider === existing.provider).length;
    setEditingId(null);
    setProvider(existing.provider);
    setLabel(`${LLM_PROVIDER_PRESETS[existing.provider].label} #${sameCount + 1}`);
    setApiKey("");
    setModel(existing.model);
    setBaseUrl(existing.baseUrl || "");
    setCustomPrompt(existing.customPrompt || "");
    setCapability(existing.capability);
    setPriority(existing.priority);
    setWeight(existing.weight);
    setPreviewResult(null);
    onSectionChange("add");
    showToast(
      "ok",
      `Prefilled ${LLM_PROVIDER_PRESETS[existing.provider].label}. Paste your new API key and save.`
    );
  }

  function handleStartEdit(existing: LlmKeyPublic) {
    setEditingId(existing.id);
    setProvider(existing.provider);
    setLabel(existing.label);
    setApiKey("");
    setModel(existing.model);
    setBaseUrl(existing.baseUrl || "");
    setCustomPrompt(existing.customPrompt || "");
    setCapability(existing.capability);
    setPriority(existing.priority);
    setWeight(existing.weight);
    setPreviewResult(null);
    onSectionChange("add");
  }

  async function handleAddCustomModel() {
    const trimmed = newModelId.trim();
    if (trimmed.length < 2) {
      showToast("err", "Enter a valid model ID (at least 2 characters).");
      return;
    }
    setSavingModel(true);
    try {
      const res = await fetch("/api/llm-models", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ provider, modelId: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed saving model");
      if (Array.isArray(data.models)) onModelsChange(data.models);
      setModel(trimmed);
      setNewModelId("");
      setShowAddModelInline(false);
      setModelMenuOpen(false);
      showToast("ok", `Added "${trimmed}" to PostgreSQL model catalog.`);
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Could not add model.");
    } finally {
      setSavingModel(false);
    }
  }

  async function handleDeleteCustomModel(m: CustomLlmModel, e: React.MouseEvent) {
    e.stopPropagation();
    try {
      const res = await fetch(`/api/llm-models?id=${encodeURIComponent(m.id)}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      if (Array.isArray(data.models)) onModelsChange(data.models);
      if (model === m.modelId) setModel(getDefaultModelFromDb(provider));
      showToast("ok", `Removed custom model "${m.modelId}".`);
    } catch {
      showToast("err", "Could not remove custom model.");
    }
  }

  async function handleFetchLiveModels() {
    if (!apiKey.trim() && !editingId) {
      showToast("err", "Paste your API key first to fetch live models.");
      return;
    }
    setFetchingModels(true);
    try {
      const res = await fetch("/api/llm-models/fetch", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          provider,
          apiKey: apiKey.trim() || undefined,
          keyId: !apiKey.trim() && editingId ? editingId : undefined,
          baseUrl: baseUrl.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not fetch models");
      const list = Array.isArray(data.models) ? (data.models as string[]) : [];
      setLiveFetchedModels((prev) => ({ ...prev, [provider]: list }));
      setModelMenuOpen(true);
      showToast("ok", `Loaded ${list.length} live model(s) from ${preset.label}.`);
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Live fetch failed.");
    } finally {
      setFetchingModels(false);
    }
  }

  async function handleRunPromptPreview() {
    if (!apiKey.trim() && !editingId) {
      showToast("err", "Paste an API key first to generate with a prompt.");
      return;
    }
    if (!testPrompt.trim()) {
      showToast("err", "Enter a test prompt first.");
      return;
    }
    setTestingPrompt(true);
    setPreviewResult(null);
    try {
      const res = await fetch("/api/llm-keys/preview", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          provider,
          apiKey: apiKey.trim() || undefined,
          keyId: !apiKey.trim() && editingId ? editingId : undefined,
          model,
          baseUrl: baseUrl.trim() || null,
          systemPrompt: customPrompt.trim() || null,
          userPrompt: testPrompt.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setPreviewResult(data.result);
      if (data.result?.ok) {
        showToast("ok", `Generated in ${data.result.latencyMs}ms using ${model}.`);
      } else {
        showToast("err", data.result?.error || "Generation failed.");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Preview failed.";
      setPreviewResult({ ok: false, latencyMs: 0, error: msg });
      showToast("err", msg);
    } finally {
      setTestingPrompt(false);
    }
  }

  async function handleSubmitKey(e: React.FormEvent) {
    e.preventDefault();
    if (!label.trim()) return;
    if (!editingId && !apiKey.trim()) {
      showToast("err", "API key is required when adding a new entry.");
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        const payload: Record<string, unknown> = {
          label: label.trim(),
          provider,
          model: model.trim() || preset.defaultModel,
          baseUrl: baseUrl.trim() || null,
          customPrompt: customPrompt.trim() || null,
          capability,
          priority: Number(priority) || 10,
          weight: Number(weight) || 1,
        };
        if (apiKey.trim()) payload.apiKey = apiKey.trim();

        const res = await fetch(`/api/llm-keys/${editingId}`, {
          method: "PATCH",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Update failed");
        onKeysChange(keys.map((k) => (k.id === editingId ? data.key : k)));
        showToast("ok", `Updated "${data.key.label}" in PostgreSQL.`);
        resetForm(provider);
        onSectionChange("pool");
      } else {
        const res = await fetch("/api/llm-keys", {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({
            label: label.trim(),
            provider,
            apiKey: apiKey.trim(),
            model: model.trim() || preset.defaultModel,
            baseUrl: baseUrl.trim() || null,
            customPrompt: customPrompt.trim() || null,
            capability,
            enabled: true,
            priority: Number(priority) || 10,
            weight: Number(weight) || 1,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed saving key");
        onKeysChange([...keys, data.key]);
        showToast("ok", `Saved "${data.key.label}" encrypted in PostgreSQL.`);
        resetForm(provider);
        onSectionChange("pool");
      }
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Could not save API key.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleEnabled(k: LlmKeyPublic) {
    try {
      const res = await fetch(`/api/llm-keys/${k.id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ enabled: !k.enabled }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      onKeysChange(keys.map((item) => (item.id === k.id ? data.key : item)));
      showToast("ok", `${k.label} ${data.key.enabled ? "enabled" : "paused"}.`);
    } catch {
      showToast("err", "Could not toggle key.");
    }
  }

  async function handleResetKeyHealth(k: LlmKeyPublic) {
    try {
      const res = await fetch(`/api/llm-keys/${k.id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ resetHealth: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reset failed");
      onKeysChange(keys.map((item) => (item.id === k.id ? data.key : item)));
      showToast("ok", `Cleared cooldown & errors for ${k.label}.`);
    } catch {
      showToast("err", "Could not reset key health.");
    }
  }

  async function handleTestKey(k: LlmKeyPublic) {
    setTestingId(k.id);
    try {
      const res = await fetch(`/api/llm-keys/${k.id}/test`, {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Test failed");
      if (Array.isArray(data.keys)) onKeysChange(data.keys);
      if (data.result?.ok) {
        showToast(
          "ok",
          `${k.label} OK (${data.result.latencyMs}ms): ${data.result.message}`
        );
      } else {
        showToast("err", `${k.label} failed: ${data.result?.message || "Unknown error"}`);
      }
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Test request failed.");
    } finally {
      setTestingId(null);
    }
  }

  async function handleDeleteKey(k: LlmKeyPublic) {
    try {
      const res = await fetch(`/api/llm-keys/${k.id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error("Delete failed");
      onKeysChange(keys.filter((item) => item.id !== k.id));
      if (editingId === k.id) resetForm(provider);
      showToast("ok", `Deleted "${k.label}".`);
    } catch {
      showToast("err", "Could not delete key.");
    }
  }

  async function handleResetAllStats() {
    setResettingAll(true);
    try {
      const res = await fetch("/api/llm-keys/reset-stats", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ resetCounters: true, clearCooldowns: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error("Reset failed");
      if (Array.isArray(data.keys)) onKeysChange(data.keys);
      showToast("ok", "Reset all rotation counters and cleared cooldowns.");
    } catch {
      showToast("err", "Could not reset rotation stats.");
    } finally {
      setResettingAll(false);
    }
  }

  // ROTATION POLICY SUB-VIEW
  if (section === "policy") {
    return (
      <div className={CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
          <div>
            <h2 className="text-[17px] font-semibold text-[#111827]">
              Auto-Rotation &amp; Failover Policy
            </h2>
            <p className="mt-0.5 text-[14px] text-[#6b7280]">
              Balance requests across every enabled key and fail over automatically on quota or network errors.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#daf3e4] px-3.5 py-1.5 text-[13px] font-medium text-[#16a34a]">
            <ShieldCheck className="h-4 w-4" />
            AES-256-GCM Encrypted
          </span>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Rotation Strategy
              </span>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value as LlmRotationStrategy)}
                className={INPUT_CLASS}
              >
                <option value="balanced_round_robin">
                  Balanced Round-Robin (Recommended)
                </option>
                <option value="least_used">Least Used (Weighted Ratio)</option>
                <option value="priority">Priority First, Then Rotate</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Preferred Starting Provider
              </span>
              <select
                value={preferredProvider}
                onChange={(e) =>
                  setPreferredProvider(e.target.value as AutomationSettings["textProvider"])
                }
                className={INPUT_CLASS}
              >
                <option value="auto">Auto (Rotate All Providers Evenly)</option>
                <option value="gemini">Prefer Google Gemini</option>
                <option value="groq">Prefer Groq</option>
                <option value="openrouter">Prefer OpenRouter</option>
                <option value="mistral">Prefer Mistral AI</option>
                <option value="deepseek">Prefer DeepSeek</option>
                <option value="openai">Prefer OpenAI</option>
                <option value="openai_compatible">Prefer Custom Compatible</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Rate-Limit Cooldown (minutes)
              </span>
              <input
                type="number"
                min={1}
                max={120}
                value={cooldownMinutes}
                onChange={(e) => setCooldownMinutes(Number(e.target.value) || 5)}
                className={cn(INPUT_CLASS, "tabular-nums")}
              />
            </label>
          </div>

          <div className="rounded-lg border border-[#ebeef3] bg-[#f5f6fa] p-4">
            <label className="flex items-start gap-3 text-[14.5px] text-[#374151] cursor-pointer">
              <input
                type="checkbox"
                checked={allowCrossFallback}
                onChange={(e) => setAllowCrossFallback(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
              />
              <span>
                <strong className="font-semibold text-[#111827]">
                  Enable cross-provider failover
                </strong>
                <span className="mt-0.5 block text-[13.5px] text-[#6b7280]">
                  If all keys for the preferred provider fail or hit quota (429), automatically try other enabled providers before falling back.
                </span>
              </span>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Balanced Round-Robin",
                desc: "Cycles smoothly through every healthy key in turn using persisted timestamps & counts. Ideal for sharing free-tier limits evenly.",
                active: strategy === "balanced_round_robin",
              },
              {
                title: "Least Used (Weighted)",
                desc: "Always picks the key with the lowest calls-per-weight ratio so higher-quota keys automatically handle more load.",
                active: strategy === "least_used",
              },
              {
                title: "Priority + Rotate",
                desc: "Uses lower-priority numbers first (free keys = 1), rotating evenly among equals, and reserves paid keys (priority = 50) for fallback.",
                active: strategy === "priority",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={cn(
                  "rounded-lg border p-4 transition",
                  card.active
                    ? "border-[#487fff] bg-[#f0f5ff]"
                    : "border-[#ebeef3] bg-white"
                )}
              >
                <div className="text-[15px] font-semibold text-[#111827]">
                  {card.title}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4b5563]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ebeef3] pt-5">
            <button
              type="button"
              onClick={() => onSectionChange("pool")}
              className="text-[14.5px] font-medium text-[#4b5563] hover:text-[#111827]"
            >
              ← Back to Key Pool
            </button>
            <button
              type="button"
              disabled={savingSettings}
              onClick={() =>
                onSaveSettings({
                  llmRotationStrategy: strategy,
                  llmCooldownMinutes: Math.max(1, Math.min(120, cooldownMinutes || 5)),
                  llmAllowCrossProviderFallback: allowCrossFallback,
                  textProvider: preferredProvider,
                })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-5 py-2.5 text-[14.5px] font-medium text-white transition hover:bg-[#376ee8] disabled:opacity-60"
            >
              {savingSettings ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save Rotation Policy
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ADD / EDIT KEY SUB-VIEW
  if (section === "add") {
    return (
      <form onSubmit={handleSubmitKey} className={CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
          <div>
            <h2 className="flex items-center gap-2 text-[17px] font-semibold text-[#111827]">
              {editingId ? (
                <Pencil className="h-4 w-4 text-[#487fff]" />
              ) : (
                <Plus className="h-5 w-5 text-[#487fff]" />
              )}
              {editingId ? "Edit Saved LLM API Key" : "Add New LLM Provider / API Key"}
            </h2>
            <p className="mt-0.5 text-[14px] text-[#6b7280]">
              {preset.freeTierNote} Add unlimited keys for the same provider with unique labels.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetForm(provider);
              onSectionChange("pool");
            }}
            className="rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[14px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
          >
            Back to Pool
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">Provider</span>
              <select
                value={provider}
                onChange={(e) => handleProviderChange(e.target.value as LlmProvider)}
                className={INPUT_CLASS}
              >
                {LLM_PROVIDER_LIST.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Friendly Label
              </span>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder={`e.g. ${preset.label} Free #${
                  keys.filter((k) => k.provider === provider).length + 1
                }`}
                required
                className={INPUT_CLASS}
              />
            </label>

            <label className="block lg:col-span-2">
              <span className="text-[14px] font-medium text-[#111827]">
                API Key {editingId ? "(leave blank to keep existing)" : ""}
              </span>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={
                  editingId
                    ? "Paste new key to replace saved key..."
                    : preset.keyPlaceholder
                }
                required={!editingId}
                autoComplete="off"
                className={INPUT_CLASS}
              />
            </label>

            {/* TRUE CUSTOM MODEL DROPDOWN (NOT a text box!) */}
            <div ref={dropdownRef} className="relative">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#111827]">Model</span>
                {preset.supportsLiveModelFetch && (
                  <button
                    type="button"
                    onClick={handleFetchLiveModels}
                    disabled={fetchingModels}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#487fff] hover:underline disabled:opacity-60"
                  >
                    {fetchingModels ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <RefreshCw className="h-3 w-3" />
                    )}
                    Fetch Live
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setModelMenuOpen((o) => !o)}
                className={cn(
                  "mt-2 flex w-full items-center justify-between gap-2 rounded-lg border bg-white px-3.5 py-2.5 text-left text-[14.5px] text-[#111827] transition",
                  modelMenuOpen
                    ? "border-[#487fff] ring-2 ring-[#487fff]/15"
                    : "border-[#d1d5db] hover:border-[#9ca3af]"
                )}
              >
                <span className="truncate">{model || "Select model..."}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#6b7280] transition-transform",
                    modelMenuOpen && "rotate-180"
                  )}
                />
              </button>

              {modelMenuOpen && (
                <div className="absolute left-0 right-0 z-40 mt-1.5 min-w-[260px] overflow-hidden rounded-xl border border-[#ebeef3] bg-white shadow-[0_12px_32px_rgba(16,24,40,0.12)]">
                  <div className="max-h-64 overflow-y-auto py-1.5">
                    {!hasSelectedInList && model && (
                      <button
                        type="button"
                        onClick={() => setModelMenuOpen(false)}
                        className="flex w-full items-center justify-between gap-2 bg-[#f0f5ff] px-3.5 py-2 text-left text-[14px] font-medium text-[#111827]"
                      >
                        <span className="truncate">{model}</span>
                        <Check className="h-4 w-4 shrink-0 text-[#487fff]" />
                      </button>
                    )}

                    {/* Built-in models sourced from PostgreSQL llm_models */}
                    <div className="px-3.5 pb-1 pt-1.5 text-[12px] font-semibold text-[#6b7280]">
                      Saved {preset.label} Models (DB)
                    </div>
                    {providerDbSystemModels.map((entry) => {
                      const active = model === entry.modelId;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => {
                            setModel(entry.modelId);
                            setModelMenuOpen(false);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition",
                            active
                              ? "bg-[#f0f5ff] font-medium text-[#487fff]"
                              : "text-[#374151] hover:bg-[#f5f6fa]"
                          )}
                        >
                          <span className="truncate">{entry.modelId}</span>
                          {active && <Check className="h-4 w-4 shrink-0 text-[#487fff]" />}
                        </button>
                      );
                    })}

                    {/* Admin-added custom models (persisted in PostgreSQL llm_models) */}
                    {providerDbCustomModels.length > 0 && (
                      <>
                        <div className="mt-1 border-t border-[#ebeef3] px-3.5 pb-1 pt-2 text-[12px] font-semibold text-[#6b7280]">
                          Custom Saved Models
                        </div>
                        {providerDbCustomModels.map((cm) => {
                          const active = model === cm.modelId;
                          return (
                            <div
                              key={cm.id}
                              onClick={() => {
                                setModel(cm.modelId);
                                setModelMenuOpen(false);
                              }}
                              className={cn(
                                "flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-[14px] transition",
                                active
                                  ? "bg-[#f0f5ff] font-medium text-[#487fff]"
                                  : "text-[#374151] hover:bg-[#f5f6fa]"
                              )}
                            >
                              <span className="truncate">{cm.modelId}</span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="rounded bg-[#e8f0ff] px-1.5 py-0.5 text-[11px] font-medium text-[#487fff]">
                                  Custom
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => handleDeleteCustomModel(cm, e)}
                                  title="Delete custom model"
                                  className="rounded p-0.5 text-[#9ca3af] hover:bg-[#ffe2e5] hover:text-[#dc2626]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </>
                    )}

                    {/* Live fetched models from provider API */}
                    {providerLiveModels.length > 0 && (
                      <>
                        <div className="mt-1 border-t border-[#ebeef3] px-3.5 pb-1 pt-2 text-[12px] font-semibold text-[#16a34a]">
                          Fetched From Your API Key ({providerLiveModels.length})
                        </div>
                        {providerLiveModels.map((m) => {
                          const active = model === m;
                          return (
                            <button
                              key={m}
                              type="button"
                              onClick={() => {
                                setModel(m);
                                setModelMenuOpen(false);
                              }}
                              className={cn(
                                "flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition",
                                active
                                  ? "bg-[#f0f5ff] font-medium text-[#487fff]"
                                  : "text-[#374151] hover:bg-[#f5f6fa]"
                              )}
                            >
                              <span className="truncate">{m}</span>
                              {active && (
                                <Check className="h-4 w-4 shrink-0 text-[#487fff]" />
                              )}
                            </button>
                          );
                        })}
                      </>
                    )}
                  </div>

                  {/* Sticky "+ Add New Model" button inside the dropdown */}
                  <div className="border-t border-[#ebeef3] bg-[#f8fafc] p-2.5">
                    {!showAddModelInline ? (
                      <button
                        type="button"
                        onClick={() => setShowAddModelInline(true)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#e8f0ff] px-3 py-2 text-[13.5px] font-semibold text-[#487fff] transition hover:bg-[#d9e7ff]"
                      >
                        <Plus className="h-4 w-4" />
                        Add New Model
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={newModelId}
                          onChange={(e) => setNewModelId(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              void handleAddCustomModel();
                            }
                          }}
                          placeholder="e.g. gemini-2.5-flash-preview"
                          autoFocus
                          className="w-full rounded-lg border border-[#d1d5db] bg-white px-3 py-2 text-[13.5px] text-[#111827] focus:border-[#487fff] focus:outline-none"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleAddCustomModel()}
                            disabled={savingModel}
                            className="flex-1 rounded-lg bg-[#487fff] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
                          >
                            {savingModel ? "Saving..." : "Save Model"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShowAddModelInline(false);
                              setNewModelId("");
                            }}
                            className="rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13px] font-medium text-[#4b5563] hover:bg-[#f5f6fa]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Capability
              </span>
              <select
                value={capability}
                onChange={(e) => setCapability(e.target.value as LlmCapability)}
                className={INPUT_CLASS}
              >
                {preset.supportsText && <option value="text">Text Synthesis</option>}
                {preset.supportsImage && <option value="image">Image Generation</option>}
                {preset.supportsText && preset.supportsImage && (
                  <option value="both">Both Text &amp; Image</option>
                )}
              </select>
            </label>

            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Priority (lower = first)
              </span>
              <input
                type="number"
                min={1}
                max={100}
                value={priority}
                onChange={(e) => setPriority(Number(e.target.value) || 10)}
                className={cn(INPUT_CLASS, "tabular-nums")}
              />
            </label>

            <label className="block">
              <span className="text-[14px] font-medium text-[#111827]">
                Rotation Weight
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value) || 1)}
                className={cn(INPUT_CLASS, "tabular-nums")}
              />
            </label>

            {(preset.requiresBaseUrl || provider === "openai_compatible") && (
              <label className="block sm:col-span-2 lg:col-span-4">
                <span className="text-[14px] font-medium text-[#111827]">
                  Base URL (OpenAI-compatible endpoint)
                </span>
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder="https://api.cerebras.ai/v1"
                  required={preset.requiresBaseUrl}
                  className={INPUT_CLASS}
                />
              </label>
            )}
          </div>

          {/* Custom Prompt + Generate Using Prompt With Key */}
          <div className="rounded-xl border border-[#ebeef3] bg-[#f8fafc] p-5 space-y-4">
            <div>
              <h3 className="flex items-center gap-2 text-[15.5px] font-semibold text-[#111827]">
                <Sparkles className="h-4 w-4 text-[#487fff]" />
                Prompt Configuration &amp; Live Generation
              </h3>
              <p className="mt-0.5 text-[13.5px] text-[#6b7280]">
                Optionally attach a custom system prompt saved with this key, and test generating right now with a prompt before saving.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <label className="block">
                <span className="text-[14px] font-medium text-[#111827]">
                  Custom System Prompt (optional, saved per key)
                </span>
                <textarea
                  rows={4}
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Leave blank to use the global Editorial System Prompt from Automation Rules..."
                  className="mt-2 w-full rounded-lg border border-[#d1d5db] bg-white p-3.5 text-[14px] leading-relaxed text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15"
                />
              </label>

              <div className="flex flex-col">
                <span className="text-[14px] font-medium text-[#111827]">
                  Try Generating With This Key
                </span>
                <textarea
                  rows={3}
                  value={testPrompt}
                  onChange={(e) => setTestPrompt(e.target.value)}
                  placeholder="Enter a prompt to test this key & model live..."
                  className="mt-2 w-full rounded-lg border border-[#d1d5db] bg-white p-3.5 text-[14px] leading-relaxed text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15"
                />
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="text-[12.5px] text-[#6b7280]">
                    Runs directly against <strong className="text-[#111827]">{model}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleRunPromptPreview}
                    disabled={testingPrompt}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#e8f0ff] px-4 py-2 text-[13.5px] font-semibold text-[#487fff] transition hover:bg-[#d9e7ff] disabled:opacity-60"
                  >
                    {testingPrompt ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    {testingPrompt ? "Generating..." : "Generate with Key"}
                  </button>
                </div>
              </div>
            </div>

            {previewResult && (
              <div
                className={cn(
                  "rounded-lg border p-4 text-[14px]",
                  previewResult.ok
                    ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#14532d]"
                    : "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]"
                )}
              >
                <div className="mb-1 flex items-center justify-between gap-2 text-[13px] font-semibold">
                  <span>
                    {previewResult.ok ? "Generated Output" : "Generation Error"}
                  </span>
                  {previewResult.latencyMs > 0 && (
                    <span className="tabular-nums opacity-80">
                      {previewResult.latencyMs}ms
                    </span>
                  )}
                </div>
                <p className="whitespace-pre-wrap leading-relaxed">
                  {previewResult.ok ? previewResult.output : previewResult.error}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ebeef3] pt-5">
            <span className="inline-flex items-center gap-2 text-[14px] text-[#4b5563]">
              <ShieldCheck className="h-4 w-4 text-[#16a34a]" />
              Encrypted with AES-256-GCM before saving to PostgreSQL.
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  resetForm(provider);
                  onSectionChange("pool");
                }}
                className="rounded-lg border border-[#d1d5db] px-4 py-2.5 text-[14px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-5 py-2.5 text-[14.5px] font-medium text-white transition hover:bg-[#376ee8] disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {editingId ? "Update Key in DB" : "Save Key to DB"}
              </button>
            </div>
          </div>
        </div>
      </form>
    );
  }

  // KEY POOL TABLE SUB-VIEW (DEFAULT)
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PoolKpiCard
          label="Saved LLM Keys"
          value={keys.length}
          hint="Stored in PostgreSQL"
          icon={<KeyRound className="h-5 w-5 text-[#487fff]" />}
          iconBg="bg-[#e8f0ff]"
        />
        <PoolKpiCard
          label="Healthy & Ready"
          value={healthyCount}
          hint="Available for rotation"
          icon={<CheckCircle2 className="h-5 w-5 text-[#16a34a]" />}
          iconBg="bg-[#daf3e4]"
        />
        <PoolKpiCard
          label="Cooling Down"
          value={coolingCount}
          hint="Auto-skipped on 429"
          icon={<Clock className="h-5 w-5 text-[#d97706]" />}
          iconBg="bg-[#fff4d6]"
        />
        <PoolKpiCard
          label="Total Rotated Calls"
          value={totalRequests}
          hint="Balanced lifetime calls"
          icon={<Activity className="h-5 w-5 text-[#487fff]" />}
          iconBg="bg-[#e8f0ff]"
        />
      </div>

      <div className={CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
          <div>
            <h2 className="text-[17px] font-semibold text-[#111827]">
              Active Key Rotation Pool
            </h2>
            <p className="mt-0.5 text-[14px] text-[#6b7280]">
              Strategy:{" "}
              <span className="font-medium text-[#111827]">
                {settings.llmRotationStrategy === "least_used"
                  ? "Least Used"
                  : settings.llmRotationStrategy === "priority"
                  ? "Priority + Rotate"
                  : "Balanced Round-Robin"}
              </span>{" "}
              · Click <span className="font-medium text-[#487fff]">+Key</span> to attach another free key for the same LLM.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {keys.length > 0 && (
              <button
                type="button"
                onClick={handleResetAllStats}
                disabled={resettingAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[14px] font-medium text-[#374151] hover:bg-[#f5f6fa] disabled:opacity-60"
              >
                {resettingAll ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RotateCcw className="h-4 w-4" />
                )}
                Reset Counters
              </button>
            )}
            <button
              type="button"
              onClick={() => onSectionChange("policy")}
              className="rounded-lg border border-[#dbe4ff] bg-[#f0f5ff] px-3.5 py-2 text-[14px] font-medium text-[#487fff] hover:bg-[#e5edff]"
            >
              Rotation Policy
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm(provider);
                onSectionChange("add");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#376ee8]"
            >
              <Plus className="h-4 w-4" />
              Add Key
            </button>
          </div>
        </div>

        {filteredKeys.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#487fff]">
              <KeyRound className="h-6 w-6" />
            </div>
            <p className="mt-4 text-[16px] font-semibold text-[#111827]">
              {keys.length === 0
                ? "No LLM API keys saved in PostgreSQL yet"
                : "No keys match your search"}
            </p>
            <p className="mt-1 text-[14px] text-[#6b7280]">
              {keys.length === 0
                ? "Add free Gemini, Groq, or OpenRouter keys to activate balanced auto-rotation and failover."
                : "Try another search keyword."}
            </p>
            {keys.length === 0 && (
              <button
                type="button"
                onClick={() => {
                  resetForm("gemini");
                  onSectionChange("add");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-5 py-2.5 text-[14.5px] font-medium text-white hover:bg-[#376ee8]"
              >
                <Plus className="h-4 w-4" />
                Add Your First Free LLM Key
              </button>
            )}
          </div>
        ) : (
          <div className="p-6">
            <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                    <SortableTh label="Key & Model" sortKey="label" sort={keySort} onSort={(k) => setKeySort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                    <SortableTh label="Capability" sortKey="capability" sort={keySort} onSort={(k) => setKeySort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                    <SortableTh label="Status" sortKey="status" sort={keySort} onSort={(k) => setKeySort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                    <SortableTh label="Usage Balance" sortKey="usage" sort={keySort} onSort={(k) => setKeySort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                    <SortableTh label="Last Used" sortKey="lastUsed" sort={keySort} onSort={(k) => setKeySort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                  {filteredKeys.map((k, idx) => {
                    const sharePct =
                      totalRequests > 0
                        ? Math.round((k.requestCount / totalRequests) * 100)
                        : 0;
                    return (
                      <tr
                        key={k.id}
                        className={cn(
                          "transition hover:bg-[#f8faff]",
                          idx % 2 === 1 && "bg-[#f8fafc]"
                        )}
                      >
                        <td className="px-4 py-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-[#111827]">
                              {k.label}
                            </span>
                            <span className="rounded-md bg-[#e8f0ff] px-2 py-0.5 text-[12px] font-medium text-[#487fff]">
                              {k.provider}
                            </span>
                            {k.customPrompt && (
                              <span className="rounded-md bg-[#fff4d6] px-2 py-0.5 text-[12px] font-medium text-[#d97706]">
                                Custom Prompt
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-[13px] text-[#6b7280] tabular-nums">
                            {k.model} · {k.apiKeyHint} · P:{k.priority} · W:{k.weight}
                          </div>
                          {k.lastError && (
                            <div className="mt-1.5 max-w-md rounded-md bg-[#ffe2e5] px-2.5 py-1 text-[12.5px] text-[#dc2626]">
                              {k.lastError}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-4 capitalize text-[14px]">
                          {k.capability}
                        </td>
                        <td className="px-4 py-4">
                          {!k.enabled ? (
                            <span className="inline-flex rounded-full bg-[#f1f5f9] px-3.5 py-1 text-[13px] font-medium text-[#4b5563]">
                              Paused
                            </span>
                          ) : k.isCoolingDown ? (
                            <span className="inline-flex rounded-full bg-[#fff4d6] px-3.5 py-1 text-[13px] font-medium text-[#d97706]">
                              Cooldown {Math.ceil(k.cooldownRemainingSec / 60)}m
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full bg-[#daf3e4] px-3.5 py-1 text-[13px] font-medium text-[#16a34a]">
                              Healthy
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-[14px] text-[#111827] tabular-nums">
                            {k.requestCount} calls{" "}
                            <span className="text-[#16a34a]">({k.successCount} ok</span>
                            {" / "}
                            <span className="text-[#dc2626]">{k.failureCount} fail)</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-[#ebeef3]">
                            <div
                              className="h-full rounded-full bg-[#487fff]"
                              style={{ width: `${sharePct}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-4 text-[14px]">
                          {formatRelativeTime(k.lastUsedAt)}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleTestKey(k)}
                              disabled={testingId === k.id}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#d1d5db] bg-white px-2.5 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-[#f5f6fa] disabled:opacity-60"
                            >
                              {testingId === k.id ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Zap className="h-3.5 w-3.5 text-[#487fff]" />
                              )}
                              Test
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDuplicateForSameProvider(k)}
                              title="Add another API key for this same LLM"
                              className="inline-flex items-center gap-1 rounded-lg bg-[#e8f0ff] px-2.5 py-1.5 text-[13px] font-medium text-[#487fff] hover:bg-[#d9e7ff]"
                            >
                              <CopyPlus className="h-3.5 w-3.5" />
                              +Key
                            </button>
                            {(k.isCoolingDown || k.lastError) && (
                              <button
                                type="button"
                                onClick={() => handleResetKeyHealth(k)}
                                title="Clear cooldown & error"
                                className="rounded-lg bg-[#fff4d6] p-1.5 text-[#d97706] hover:bg-[#fde8b0]"
                              >
                                <RefreshCw className="h-4 w-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleStartEdit(k)}
                              title="Edit key"
                              className="rounded-lg border border-[#ebeef3] bg-white p-1.5 text-[#4b5563] hover:bg-[#f5f6fa] hover:text-[#111827]"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleEnabled(k)}
                              className={cn(
                                "rounded-full px-2.5 py-1 text-[12px] font-medium",
                                k.enabled
                                  ? "bg-[#daf3e4] text-[#16a34a] hover:bg-[#c6ebd5]"
                                  : "bg-[#f1f5f9] text-[#4b5563] hover:bg-[#e2e8f0]"
                              )}
                            >
                              {k.enabled ? "On" : "Off"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteKey(k)}
                              title="Delete key"
                              className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-[#ffe2e5] hover:text-[#dc2626]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PoolKpiCard({
  label,
  value,
  hint,
  icon,
  iconBg,
}: {
  label: string;
  value: string | number;
  hint: string;
  icon: React.ReactNode;
  iconBg: string;
}) {
  return (
    <div className={cn(CARD_CLASS, "p-5")}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[14px] font-medium text-[#6b7280]">{label}</div>
          <div className="mt-1.5 text-[28px] font-semibold leading-none tracking-[-0.02em] text-[#111827] tabular-nums">
            {value}
          </div>
          <div className="mt-2.5 text-[13px] text-[#6b7280]">{hint}</div>
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            iconBg
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
