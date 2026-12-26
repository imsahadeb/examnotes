"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  FileCheck2,
  FileText,
  Flame,
  Home,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LineChart,
  Loader2,
  Lock,
  Menu,
  Pencil,
  Play,
  Plus,
  Rss,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Square,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  AuthorsAdminPanel,
  type AuthorWithCount,
} from "@/components/AuthorsAdminPanel";
import { AdminSecurityCard } from "@/components/AdminSecurityCard";
import { ArticleEditorPanel, PageEditorPanel } from "@/components/CmsEditorPanel";
import { LlmKeysPanel, type LlmSection } from "@/components/LlmKeysPanel";
import { MarketPulseSettingsCard } from "@/components/MarketPulseSettingsCard";
import { getPublicPagePath } from "@/lib/default-pages";
import {
  DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE,
  DEFAULT_IMAGE_STYLE_PROMPT,
} from "@/lib/seed";
import type {
  AppSecretsStatus,
  Article,
  ArticleStatus,
  AutomationSettings,
  CustomLlmModel,
  LlmKeyPublic,
  NewsCategory,
  NewsSource,
  PipelineRunLog,
  PublishingMode,
  RawFeedItem,
  SecretKey,
  SitePage,
  SourceType,
} from "@/lib/types";
import { NEWS_CATEGORIES } from "@/lib/types";
import {
  cn,
  decodeHtmlEntities,
  formatRelativeTime,
  formatShortDate,
  sanitizeUrl,
} from "@/lib/utils";

type AdminPageView =
  | "overview"
  | "articles"
  | "authors"
  | "pages"
  | "fetched"
  | "sources"
  | "llm"
  | "logs"
  | "settings"
  | "secrets";

interface EnvFlags {
  dbConnected: boolean;
  dbError: string | null;
  totalLlmKeys: number;
  enabledTextKeyCount: number;
  healthyTextKeyCount: number;
  enabledImageKeyCount: number;
  hasOpenAI: boolean;
  hasGemini: boolean;
  hasFal: boolean;
  hasFinnhub: boolean;
  hasAdminKey: boolean;
  hasCronSecret: boolean;
}

interface LivePipelineProgress {
  running: boolean;
  cancelRequested: boolean;
  trigger: "manual" | "cron";
  startedAt: string | null;
  elapsedSec: number;
  phase:
    | "idle"
    | "starting"
    | "fetching_sources"
    | "trends_clustering"
    | "generating"
    | "saving"
    | "done";
  phaseLabel: string;
  percent: number;
  sourcesTotal: number;
  sourcesDone: number;
  sourcesFailed: number;
  sourcesSkipped: number;
  itemsFetched: number;
  newItems: number;
  clustersCreated: number;
  trendingCount: number;
  articlesTotal: number;
  articlesDone: number;
  autoPublished: number;
  queuedForReview: number;
  flagged: number;
  currentArticleTitle: string | null;
  events: Array<{ at: string; level: "info" | "ok" | "warn" | "err"; text: string }>;
}

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";

const INPUT_CLASS =
  "mt-2 w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15";

const SECRET_FIELDS: Array<{
  key: SecretKey;
  label: string;
  placeholder: string;
  help: string;
  isPassword?: boolean;
}> = [
  {
    key: "finnhub_api_key",
    label: "Finnhub API Key",
    placeholder: "Paste Finnhub token...",
    help: "Used by the Finnhub News API source.",
    isPassword: true,
  },
  {
    key: "serpapi_api_key",
    label: "SerpApi Key (Business & Finance Trends)",
    placeholder: "Paste SerpApi key from serpapi.com/dashboard...",
    help: "Powers live Business & Finance trending keyword detection (engine=google_trends_trending_now, category_id=3). Optional — falls back to free Google Trends RSS when unset.",
    isPassword: true,
  },
  {
    key: "unsplash_access_key",
    label: "Unsplash Access Key (Free HD Stock Photos)",
    placeholder: "Paste Unsplash Access Key...",
    help: "Hotlinks unique HD editorial photos with automatic photographer credit & download tracking (50/hr Demo, 1,000/hr Production).",
    isPassword: true,
  },
  {
    key: "pixabay_api_key",
    label: "Pixabay API Key (Backup Stock Photos)",
    placeholder: "Paste Pixabay API key from pixabay.com/api/docs/...",
    help: "Optional free backup stock photo provider (100 req/min, zero watermarks).",
    isPassword: true,
  },
  {
    key: "fal_api_key",
    label: "fal.ai Image Key (Fallback)",
    placeholder: "key-id:key-secret",
    help: "Optional single fal.ai key (or add multiple rotatable keys under LLM Rotation).",
    isPassword: true,
  },
  {
    key: "sec_user_agent",
    label: "SEC EDGAR User-Agent",
    placeholder: "MarketDesk/1.0 (editorial@yourdomain.com)",
    help: "Required by SEC fair-access policy when polling 8-K filings.",
    isPassword: false,
  },
  {
    key: "cron_secret",
    label: "Cron Endpoint Secret",
    placeholder: "Long random secret for /api/cron/run",
    help: "Protects automated cron requests.",
    isPassword: true,
  },
  {
    key: "admin_api_key",
    label: "Admin Panel Access Key",
    placeholder: "Leave blank to keep open locally",
    help: "Locks /admin and admin API routes. Changing it updates your session automatically.",
    isPassword: true,
  },
];

const MODE_OPTIONS: Array<{
  value: PublishingMode;
  title: string;
  badge: string;
  desc: string;
}> = [
  {
    value: "auto_publish_gated",
    title: "Auto-Publish (Quality Gated)",
    badge: "Recommended",
    desc: "Publishes articles that pass originality, word-count, and source rules. Holds anything risky in Flagged.",
  },
  {
    value: "draft",
    title: "Draft / Review Queue",
    badge: "Safest",
    desc: "Every generated briefing is held as a Draft for quick one-click human approval before going live.",
  },
  {
    value: "auto_publish",
    title: "Auto-Publish (Direct)",
    badge: "Hands-Off",
    desc: "Publishes every synthesized briefing live immediately without blocking on quality gate thresholds.",
  },
];

const ARTICLE_SUB_ITEMS: Array<{
  id: "all" | "trending" | ArticleStatus;
  label: string;
  dot: string;
}> = [
  { id: "all", label: "All Articles", dot: "bg-[#487fff]" },
  { id: "trending", label: "Trending", dot: "bg-[#ea580c]" },
  { id: "published", label: "Published Live", dot: "bg-[#16a34a]" },
  { id: "draft", label: "Draft Queue", dot: "bg-[#f59e0b]" },
  { id: "flagged", label: "Flagged", dot: "bg-[#f97316]" },
  { id: "rejected", label: "Rejected", dot: "bg-[#ef4444]" },
];

const LLM_SUB_ITEMS: Array<{
  id: LlmSection;
  label: string;
  dot: string;
}> = [
  { id: "pool", label: "Key Pool", dot: "bg-[#487fff]" },
  { id: "add", label: "Add New Key", dot: "bg-[#f59e0b]" },
  { id: "policy", label: "Rotation Policy", dot: "bg-[#16a34a]" },
];

export function AdminDashboard() {
  const [view, setView] = useState<AdminPageView>("overview");
  const [articleFilter, setArticleFilter] = useState<"all" | "trending" | ArticleStatus>("all");
  const [llmSection, setLlmSection] = useState<LlmSection>("pool");

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [articlesOpen, setArticlesOpen] = useState(true);
  const [llmOpen, setLlmOpen] = useState(true);
  const [showAddSource, setShowAddSource] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [authNeeded, setAuthNeeded] = useState(false);
  const [adminKey, setAdminKey] = useState("");

  const [settings, setSettings] = useState<AutomationSettings | null>(null);
  const [secretsStatus, setSecretsStatus] = useState<AppSecretsStatus | null>(null);
  const [secretInputs, setSecretInputs] = useState<Partial<Record<SecretKey, string>>>({});
  const [savingSecretKey, setSavingSecretKey] = useState<SecretKey | null>(null);
  const [llmKeys, setLlmKeys] = useState<LlmKeyPublic[]>([]);
  const [dbModels, setDbModels] = useState<CustomLlmModel[]>([]);
  const [envFlags, setEnvFlags] = useState<EnvFlags | null>(null);
  const [trendingInfo, setTrendingInfo] = useState<{
    source: string;
    geo: string;
    fetchedAt: string;
    keywordCount: number;
    topKeywords: string[];
  } | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [authors, setAuthors] = useState<AuthorWithCount[]>([]);
  const [sitePages, setSitePages] = useState<SitePage[]>([]);
  const [editingArticle, setEditingArticle] = useState<Article | null | undefined>(undefined);
  const [editingPage, setEditingPage] = useState<SitePage | null | undefined>(undefined);
  const [rawItems, setRawItems] = useState<RawFeedItem[]>([]);
  const [rawFilter, setRawFilter] = useState<
    "all" | "trending" | "unprocessed" | "pending_publish" | "processed"
  >("all");
  const [generatingRawId, setGeneratingRawId] = useState<string | null>(null);
  const [publishingRawId, setPublishingRawId] = useState<string | null>(null);
  const [selectedRawIds, setSelectedRawIds] = useState<string[]>([]);
  const [bulkRawProgress, setBulkRawProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [bulkRawBusy, setBulkRawBusy] = useState(false);
  const [selectedArticleIds, setSelectedArticleIds] = useState<string[]>([]);
  const [bulkArticleBusy, setBulkArticleBusy] = useState(false);
  const [sources, setSources] = useState<NewsSource[]>([]);
  const [logs, setLogs] = useState<PipelineRunLog[]>([]);

  const [runningPipeline, setRunningPipeline] = useState(false);
  const [cancellingPipeline, setCancellingPipeline] = useState(false);
  const [liveProgress, setLiveProgress] = useState<LivePipelineProgress | null>(null);
  const cancelBulkRef = useRef(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [cleaningStorage, setCleaningStorage] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [newSrcName, setNewSrcName] = useState("");
  const [newSrcUrl, setNewSrcUrl] = useState("");
  const [newSrcType, setNewSrcType] = useState<SourceType>("rss");
  const [newSrcCategory, setNewSrcCategory] = useState<NewsCategory>("Markets");
  const [newSrcPrimary, setNewSrcPrimary] = useState(false);
  const [addingSource, setAddingSource] = useState(false);

  const showToast = useCallback((type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const authHeaders = useCallback(
    (keyOverride?: string): HeadersInit => {
      const stored =
        typeof window !== "undefined"
          ? sessionStorage.getItem("marketdesk_admin_key") || ""
          : "";
      const k = keyOverride ?? (adminKey || stored);
      const h: Record<string, string> = { "Content-Type": "application/json" };
      if (k) h["x-admin-key"] = k;
      return h;
    },
    [adminKey]
  );

  const loadAll = useCallback(
    async (keyOverride?: string) => {
      try {
        const headers = authHeaders(keyOverride);
        const [setRes, artRes, srcRes, logRes, llmRes, rawRes, pageRes, authRes] = await Promise.all([
          fetch("/api/settings", { headers }),
          fetch("/api/articles?scope=admin", { headers }),
          fetch("/api/sources", { headers }),
          fetch("/api/pipeline/logs", { headers }),
          fetch("/api/llm-keys", { headers }),
          fetch("/api/raw-items", { headers }),
          fetch("/api/pages?scope=admin", { headers }),
          fetch("/api/authors", { headers }),
        ]);

        if (setRes.status === 401 || artRes.status === 401) {
          setAuthNeeded(true);
          setLoading(false);
          return;
        }
        setAuthNeeded(false);

        const [setData, artData, srcData, logData, llmData, rawData, pageData, authData] = await Promise.all([
          setRes.json(),
          artRes.json(),
          srcRes.json(),
          logRes.json(),
          llmRes.json(),
          rawRes.json(),
          pageRes.json(),
          authRes.json(),
        ]);
        setSettings(setData.settings);
        setSecretsStatus(setData.secrets ?? null);
        if (Array.isArray(setData.models)) setDbModels(setData.models);
        setEnvFlags(setData.env);
        if (setData.trending !== undefined) setTrendingInfo(setData.trending);
        setArticles(artData.articles ?? []);
        setAuthors(authData.authors ?? []);
        setSitePages(pageData.pages ?? []);
        setRawItems(rawData.items ?? []);
        setSources(srcData.sources ?? []);
        setLogs(logData.logs ?? []);
        setLlmKeys(llmData.keys ?? []);
      } catch (err) {
        showToast(
          "err",
          `Failed loading admin data: ${err instanceof Error ? err.message : "Network error"}`
        );
      } finally {
        setLoading(false);
      }
    },
    [authHeaders, showToast]
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = sessionStorage.getItem("marketdesk_admin_key") || "";
        const headers: HeadersInit = stored
          ? { "Content-Type": "application/json", "x-admin-key": stored }
          : { "Content-Type": "application/json" };
        const [setRes, artRes, srcRes, logRes, llmRes, rawRes, pageRes, authRes] = await Promise.all([
          fetch("/api/settings", { headers }),
          fetch("/api/articles?scope=admin", { headers }),
          fetch("/api/sources", { headers }),
          fetch("/api/pipeline/logs", { headers }),
          fetch("/api/llm-keys", { headers }),
          fetch("/api/raw-items", { headers }),
          fetch("/api/pages?scope=admin", { headers }),
          fetch("/api/authors", { headers }),
        ]);
        if (cancelled) return;

        if (setRes.status === 401 || artRes.status === 401) {
          setAuthNeeded(true);
          setLoading(false);
          return;
        }
        setAuthNeeded(false);

        const [setData, artData, srcData, logData, llmData, rawData, pageData, authData] = await Promise.all([
          setRes.json(),
          artRes.json(),
          srcRes.json(),
          logRes.json(),
          llmRes.json(),
          rawRes.json(),
          pageRes.json(),
          authRes.json(),
        ]);
        if (cancelled) return;
        setSettings(setData.settings);
        setSecretsStatus(setData.secrets ?? null);
        if (Array.isArray(setData.models)) setDbModels(setData.models);
        setEnvFlags(setData.env);
        if (setData.trending !== undefined) setTrendingInfo(setData.trending);
        setArticles(artData.articles ?? []);
        setAuthors(authData.authors ?? []);
        setSitePages(pageData.pages ?? []);
        setRawItems(rawData.items ?? []);
        setSources(srcData.sources ?? []);
        setLogs(logData.logs ?? []);
        setLlmKeys(llmData.keys ?? []);
      } catch (err) {
        if (!cancelled) {
          setToast({
            type: "err",
            text: `Failed loading admin data: ${err instanceof Error ? err.message : "Network error"}`,
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Initial check so refreshing /admin mid-run reconnects to live pipeline progress
  useEffect(() => {
    if (loading || authNeeded) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/pipeline/status", {
          headers: authHeaders(),
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { progress?: LivePipelineProgress };
        if (!active || !data.progress) return;
        if (data.progress.running || data.progress.phase === "done") {
          setLiveProgress(data.progress);
        }
      } catch {
        // Ignore transient status poll error
      }
    })();
    return () => {
      active = false;
    };
  }, [loading, authNeeded, authHeaders]);

  // Poll /api/pipeline/status every 1.5s while a pipeline run is active
  const isPipelineActive = runningPipeline || Boolean(liveProgress?.running);
  useEffect(() => {
    if (!isPipelineActive) return;
    let cancelled = false;
    const poll = async () => {
      try {
        const res = await fetch("/api/pipeline/status", {
          headers: authHeaders(),
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { progress?: LivePipelineProgress };
        if (!cancelled && data.progress) {
          const prevRunning = liveProgress?.running;
          setLiveProgress(data.progress);
          if (prevRunning && !data.progress.running && !runningPipeline) {
            void loadAll();
          }
        }
      } catch {
        // Ignore transient error
      }
    };
    void poll();
    const timer = setInterval(() => void poll(), 1500);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [isPipelineActive, authHeaders, runningPipeline, liveProgress?.running, loadAll]);

  function navigateTo(nextView: AdminPageView) {
    setView(nextView);
    setMobileMenuOpen(false);
    setEditingArticle(undefined);
    setEditingPage(undefined);
  }

  async function handleTogglePageStatus(page: SitePage) {
    const nextStatus = page.status === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/pages/${encodeURIComponent(page.id)}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setSitePages((prev) =>
        prev.map((p) => (p.id === page.id ? (data.page as SitePage) : p))
      );
      showToast(
        "ok",
        `"${page.title}" ${nextStatus === "published" ? "published live" : "moved to draft"}.`
      );
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not update page."
      );
    }
  }

  async function handleDeletePage(page: SitePage) {
    try {
      const res = await fetch(`/api/pages/${encodeURIComponent(page.id)}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      setSitePages((prev) => prev.filter((p) => p.id !== page.id));
      showToast("ok", `Deleted page "${page.title}".`);
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not delete page."
      );
    }
  }

  async function handleManualCleanup() {
    setCleaningStorage(true);
    try {
      const res = await fetch("/api/pipeline/cleanup", {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Cleanup failed");
      showToast(
        "ok",
        `Cleaned ${data.deletedRawItems} expired fetched item(s), ${data.deletedArticles} expired draft/flagged article(s), and ${data.deletedFiles} unused image file(s).`
      );
      await loadAll();
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not run storage cleanup."
      );
    } finally {
      setCleaningStorage(false);
    }
  }

  async function handleRunPipeline() {
    setRunningPipeline(true);
    try {
      const res = await fetch("/api/pipeline/run", {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Pipeline error");
      const log = data.log as PipelineRunLog;
      showToast(
        log.status === "failed" ? "err" : "ok",
        `Run complete: ${log.itemsFetched} fetched, ${log.articlesGenerated} briefings created (${log.autoPublished} published, ${log.queuedForReview} draft, ${log.flagged} flagged).`
      );
      await loadAll();
    } catch (err) {
      showToast(
        "err",
        `Pipeline failed: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    } finally {
      setRunningPipeline(false);
      setCancellingPipeline(false);
    }
  }

  async function handleCancelPipeline() {
    setCancellingPipeline(true);
    try {
      const res = await fetch("/api/pipeline/cancel", {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      showToast("ok", data.message || "Stopping pipeline after current article...");
    } catch {
      showToast("err", "Could not send cancel signal.");
    }
  }

  async function handleSaveSettings(patch?: Partial<AutomationSettings>) {
    const payload = patch ?? settings;
    if (!payload) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed saving settings");
      setSettings(data.settings);
      if (data.secrets) setSecretsStatus(data.secrets);
      if (Array.isArray(data.models)) setDbModels(data.models);
      setEnvFlags(data.env);
      showToast("ok", "Settings saved to PostgreSQL.");
    } catch (err) {
      showToast(
        "err",
        `Save failed: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveSecret(key: SecretKey, value: string | null) {
    setSavingSecretKey(key);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ secrets: { [key]: value } }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed saving secret");
      if (data.secrets) setSecretsStatus(data.secrets);
      if (data.env) setEnvFlags(data.env);
      setSecretInputs((prev) => ({ ...prev, [key]: "" }));

      if (key === "admin_api_key") {
        const nextVal = value?.trim() || "";
        if (typeof window !== "undefined") {
          if (nextVal) sessionStorage.setItem("marketdesk_admin_key", nextVal);
          else sessionStorage.removeItem("marketdesk_admin_key");
        }
        setAdminKey(nextVal);
      }

      showToast(
        "ok",
        value ? "Saved encrypted in PostgreSQL." : "Removed from PostgreSQL."
      );
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not save secret."
      );
    } finally {
      setSavingSecretKey(null);
    }
  }

  async function handleArticlePatch(id: string, patch: Record<string, unknown>) {
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      setArticles((prev) => {
        if (patch.featured === true) {
          return prev.map((a) =>
            a.id === id ? data.article : { ...a, featured: false }
          );
        }
        return prev.map((a) => (a.id === id ? data.article : a));
      });
      showToast("ok", "Article updated.");
      if (patch.status) {
        const rawRes = await fetch("/api/raw-items", { headers: authHeaders() });
        if (rawRes.ok) {
          const rawData = await rawRes.json();
          setRawItems(rawData.items ?? []);
        }
      }
    } catch {
      showToast("err", "Could not update article.");
    }
  }

  async function handleGenerateFromRaw(item: RawFeedItem) {
    setGeneratingRawId(item.id);
    try {
      const res = await fetch(`/api/raw-items/${encodeURIComponent(item.id)}/generate`, {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      if (data.article) {
        setArticles((prev) => [data.article, ...prev]);
      }
      if (data.rawItem) {
        setRawItems((prev) =>
          prev.map((r) => (r.id === item.id ? data.rawItem : r))
        );
      }
      showToast(
        "ok",
        `Generated "${data.article.title}" (${data.article.status}). ${
          data.article.status === "published"
            ? "Marked processed."
            : "Will mark processed once published."
        }`
      );
    } catch (err) {
      showToast(
        "err",
        `Generation failed: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    } finally {
      setGeneratingRawId(null);
    }
  }

  async function handleArticleDelete(id: string) {
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error("Delete failed");
      setArticles((prev) => prev.filter((a) => a.id !== id));
      const rawRes = await fetch("/api/raw-items", { headers: authHeaders() });
      if (rawRes.ok) {
        const rawData = await rawRes.json();
        setRawItems(rawData.items ?? []);
      }
      showToast("ok", "Article deleted.");
    } catch {
      showToast("err", "Could not delete article.");
    }
  }

  async function handleBulkGenerateSelectedRaw() {
    if (selectedRawIds.length === 0) return;
    const ids = [...selectedRawIds];
    cancelBulkRef.current = false;
    setBulkRawProgress({ done: 0, total: ids.length });
    let okCount = 0;
    let failCount = 0;
    let stopped = false;

    for (let i = 0; i < ids.length; i++) {
      if (cancelBulkRef.current) {
        stopped = true;
        break;
      }
      const id = ids[i];
      setGeneratingRawId(id);
      setBulkRawProgress({ done: i, total: ids.length });
      try {
        const res = await fetch(
          `/api/raw-items/${encodeURIComponent(id)}/generate`,
          { method: "POST", headers: authHeaders() }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed");
        if (data.article) {
          setArticles((prev) => [data.article, ...prev]);
        }
        if (data.rawItem) {
          setRawItems((prev) =>
            prev.map((r) => (r.id === id ? data.rawItem : r))
          );
        }
        okCount++;
      } catch {
        failCount++;
      }
      setBulkRawProgress({ done: i + 1, total: ids.length });
    }

    setGeneratingRawId(null);
    setBulkRawProgress(null);
    cancelBulkRef.current = false;
    setSelectedRawIds([]);
    showToast(
      failCount > 0 && okCount === 0 ? "err" : "ok",
      stopped
        ? `Stopped early: ${okCount} succeeded${failCount > 0 ? `, ${failCount} failed` : ""}.`
        : `Bulk generate finished: ${okCount} succeeded${
            failCount > 0 ? `, ${failCount} failed` : ""
          }.`
    );
  }

  async function handleBulkRawAction(
    action: "mark_processed" | "mark_unprocessed" | "delete"
  ) {
    if (selectedRawIds.length === 0) return;
    setBulkRawBusy(true);
    try {
      const res =
        action === "delete"
          ? await fetch("/api/raw-items", {
              method: "DELETE",
              headers: authHeaders(),
              body: JSON.stringify({ ids: selectedRawIds }),
            })
          : await fetch("/api/raw-items", {
              method: "PATCH",
              headers: authHeaders(),
              body: JSON.stringify({ ids: selectedRawIds, action }),
            });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Bulk action failed");
      if (Array.isArray(data.items)) setRawItems(data.items);
      const count = selectedRawIds.length;
      setSelectedRawIds([]);
      showToast(
        "ok",
        action === "delete"
          ? `Deleted ${count} fetched item(s).`
          : action === "mark_processed"
          ? `Marked ${count} item(s) processed.`
          : `Marked ${count} item(s) unprocessed.`
      );
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not complete bulk action."
      );
    } finally {
      setBulkRawBusy(false);
    }
  }

  async function handleDeleteSingleRaw(id: string) {
    try {
      const res = await fetch(`/api/raw-items?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      if (Array.isArray(data.items)) setRawItems(data.items);
      setSelectedRawIds((prev) => prev.filter((item) => item !== id));
      showToast("ok", "Removed fetched item.");
    } catch {
      showToast("err", "Could not delete fetched item.");
    }
  }

  async function handlePublishFromRaw(item: RawFeedItem) {
    if (!item.generatedArticleId) return;
    setPublishingRawId(item.id);
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(item.generatedArticleId)}`,
        {
          method: "PATCH",
          headers: authHeaders(),
          body: JSON.stringify({ status: "published" }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Publish failed");
      if (data.article) {
        setArticles((prev) =>
          prev.map((a) => (a.id === data.article.id ? data.article : a))
        );
      }
      setRawItems((prev) =>
        prev.map((r) =>
          r.id === item.id
            ? { ...r, processed: true, generatedArticleStatus: "published" }
            : r
        )
      );
      showToast("ok", "Article published live and marked processed.");
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not publish article."
      );
    } finally {
      setPublishingRawId(null);
    }
  }

  async function handleBulkPublishSelectedRaw() {
    const candidates = rawItems.filter(
      (i) => selectedRawIds.includes(i.id) && i.generatedArticleId && !i.processed
    );
    if (candidates.length === 0) return;
    setBulkRawBusy(true);
    let okCount = 0;
    for (const item of candidates) {
      try {
        const res = await fetch(
          `/api/articles/${encodeURIComponent(item.generatedArticleId!)}`,
          {
            method: "PATCH",
            headers: authHeaders(),
            body: JSON.stringify({ status: "published" }),
          }
        );
        const data = await res.json();
        if (res.ok && data.article) {
          setArticles((prev) =>
            prev.map((a) => (a.id === data.article.id ? data.article : a))
          );
          setRawItems((prev) =>
            prev.map((r) =>
              r.id === item.id
                ? { ...r, processed: true, generatedArticleStatus: "published" }
                : r
            )
          );
          okCount++;
        }
      } catch {
        // continue remaining rows
      }
    }
    setSelectedRawIds([]);
    setBulkRawBusy(false);
    showToast(
      okCount > 0 ? "ok" : "err",
      okCount > 0
        ? `Published ${okCount} article(s) live and marked processed.`
        : "Could not publish selected articles."
    );
  }

  function handleEditFromRaw(item: RawFeedItem) {
    if (!item.generatedArticleId) return;
    const found = articles.find((a) => a.id === item.generatedArticleId);
    if (found) {
      setView("articles");
      setEditingArticle(found);
    } else {
      showToast("err", "Open Articles tab to edit this item.");
    }
  }

  async function handleBulkArticleAction(
    action: "publish" | "draft" | "delete"
  ) {
    if (selectedArticleIds.length === 0) return;
    setBulkArticleBusy(true);
    const ids = [...selectedArticleIds];
    let okCount = 0;

    for (const id of ids) {
      try {
        if (action === "delete") {
          const res = await fetch(`/api/articles/${id}`, {
            method: "DELETE",
            headers: authHeaders(),
          });
          if (res.ok) {
            setArticles((prev) => prev.filter((a) => a.id !== id));
            okCount++;
          }
        } else {
          const status = action === "publish" ? "published" : "draft";
          const res = await fetch(`/api/articles/${id}`, {
            method: "PATCH",
            headers: authHeaders(),
            body: JSON.stringify({ status }),
          });
          if (res.ok) {
            const data = await res.json();
            setArticles((prev) =>
              prev.map((a) => (a.id === id ? data.article : a))
            );
            okCount++;
          }
        }
      } catch {
        // Continue processing remaining selected articles
      }
    }

    // Refresh fetched items status so Published <-> Processed stays synced
    try {
      const rawRes = await fetch("/api/raw-items", { headers: authHeaders() });
      if (rawRes.ok) {
        const rawData = await rawRes.json();
        setRawItems(rawData.items ?? []);
      }
    } catch {
      // Ignore refresh error
    }

    setSelectedArticleIds([]);
    setBulkArticleBusy(false);
    showToast(
      "ok",
      action === "publish"
        ? `Published ${okCount} article(s) and marked source items processed.`
        : action === "draft"
        ? `Moved ${okCount} article(s) to Draft.`
        : `Deleted ${okCount} article(s).`
    );
  }

  async function handleToggleSource(src: NewsSource) {
    try {
      const res = await fetch(`/api/sources/${src.id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ enabled: !src.enabled }),
      });
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      setSources((prev) => prev.map((s) => (s.id === src.id ? data.source : s)));
      showToast("ok", `${src.name} ${data.source.enabled ? "enabled" : "paused"}.`);
    } catch {
      showToast("err", "Could not update source.");
    }
  }

  async function handleDeleteSource(src: NewsSource) {
    try {
      const res = await fetch(`/api/sources/${src.id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error("Delete failed");
      setSources((prev) => prev.filter((s) => s.id !== src.id));
      showToast("ok", `Removed ${src.name}.`);
    } catch {
      showToast("err", "Could not delete source.");
    }
  }

  async function handleAddSource(e: React.FormEvent) {
    e.preventDefault();
    if (!newSrcName.trim() || !newSrcUrl.trim()) return;
    setAddingSource(true);
    try {
      const res = await fetch("/api/sources", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          name: newSrcName.trim(),
          url: newSrcUrl.trim(),
          type: newSrcType,
          defaultCategory: newSrcCategory,
          isPrimarySource: newSrcPrimary,
          trustLevel: newSrcPrimary ? "high" : "medium",
          maxItemsPerRun: 6,
          enabled: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid source");
      setSources((prev) => [...prev, data.source]);
      setNewSrcName("");
      setNewSrcUrl("");
      setNewSrcPrimary(false);
      setShowAddSource(false);
      showToast("ok", `Added source "${data.source.name}".`);
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Failed adding source."
      );
    } finally {
      setAddingSource(false);
    }
  }

  if (authNeeded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa] px-4 font-sans">
        <div className="w-full max-w-md rounded-xl border border-[#ebeef3] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#be1f24]">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-[22px] font-semibold text-[#111827]">
            Session Expired
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#6b7280]">
            Please sign in again with your password and authenticator code.
          </p>
          <a
            href="/admin/login"
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#be1f24] px-4 py-3 text-[15px] font-medium text-white hover:bg-[#9f191d]"
          >
            Go to Admin Sign In
          </a>
        </div>
      </div>
    );
  }

  if (loading || !settings) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa] font-sans text-[15px] font-medium text-[#4b5563]">
        <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-[#487fff]" />
        Loading MarketDesk Admin...
      </div>
    );
  }

  const publishedCount = articles.filter((a) => a.status === "published").length;
  const draftCount = articles.filter((a) => a.status === "draft").length;
  const flaggedCount = articles.filter((a) => a.status === "flagged").length;
  const rejectedCount = articles.filter((a) => a.status === "rejected").length;
  const pendingCount = draftCount + flaggedCount;
  const enabledSourcesCount = sources.filter((s) => s.enabled).length;
  const avgOriginality =
    articles.length > 0
      ? Math.round(
          articles.reduce((sum, a) => sum + a.quality.originalityScore, 0) /
            articles.length
        )
      : 0;

  const q = searchQuery.trim().toLowerCase();
  const filteredArticles = articles.filter((a) => {
    const matchStatus =
      articleFilter === "all"
        ? true
        : articleFilter === "trending"
        ? Boolean(a.isTrending)
        : a.status === articleFilter;
    const matchQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      (a.categories ?? []).some((c) => c.toLowerCase().includes(q)) ||
      (a.trendingKeywords ?? []).some((k) => k.toLowerCase().includes(q)) ||
      a.tickers.some((t) => t.toLowerCase().includes(q));
    return matchStatus && matchQuery;
  });

  const trendingArticlesCount = articles.filter((a) => Boolean(a.isTrending)).length;
  const rawTrendingCount = rawItems.filter((i) => Boolean(i.isTrending)).length;

  const filteredSources = q
    ? sources.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.url.toLowerCase().includes(q) ||
          s.defaultCategory.toLowerCase().includes(q)
      )
    : sources;

  const rawUnprocessedCount = rawItems.filter(
    (i) => !i.generatedArticleId && !i.processed
  ).length;
  const rawPendingPublishCount = rawItems.filter(
    (i) => Boolean(i.generatedArticleId) && !i.processed
  ).length;
  const rawProcessedCount = rawItems.filter((i) => i.processed).length;

  const filteredRawItems = rawItems.filter((item) => {
    const matchStatus =
      rawFilter === "all"
        ? true
        : rawFilter === "trending"
        ? Boolean(item.isTrending)
        : rawFilter === "unprocessed"
        ? !item.generatedArticleId && !item.processed
        : rawFilter === "pending_publish"
        ? Boolean(item.generatedArticleId) && !item.processed
        : item.processed;
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.sourceName.toLowerCase().includes(q) ||
      (item.trendingKeywords ?? []).some((k) => k.toLowerCase().includes(q)) ||
      item.category.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  let pageTitle = "Dashboard";
  let breadcrumbTail = "Overview";
  if (view === "articles") {
    pageTitle =
      editingArticle === null
        ? "New Article"
        : editingArticle
        ? "Edit Article"
        : articleFilter === "all"
        ? "All Articles"
        : `${articleFilter.charAt(0).toUpperCase() + articleFilter.slice(1)} Articles`;
    breadcrumbTail = pageTitle;
  } else if (view === "authors") {
    pageTitle = "Authors & Reporters";
    breadcrumbTail = "Authors";
  } else if (view === "pages") {
    pageTitle =
      editingPage === null
        ? "New Page"
        : editingPage
        ? "Edit Page"
        : "Pages";
    breadcrumbTail = pageTitle;
  } else if (view === "fetched") {
    pageTitle = "Fetched Articles";
    breadcrumbTail = "Fetched Articles";
  } else if (view === "sources") {
    pageTitle = "News Sources";
    breadcrumbTail = "News Sources";
  } else if (view === "llm") {
    pageTitle =
      llmSection === "pool"
        ? "LLM Key Pool"
        : llmSection === "add"
        ? "Add LLM Key"
        : "Rotation Policy";
    breadcrumbTail = pageTitle;
  } else if (view === "logs") {
    pageTitle = "Pipeline Runs";
    breadcrumbTail = "Pipeline Runs";
  } else if (view === "settings") {
    pageTitle = "Automation Rules";
    breadcrumbTail = "Automation Rules";
  } else if (view === "secrets") {
    pageTitle = "API Keys & Secrets";
    breadcrumbTail = "API Keys & Secrets";
  }

  const sidebarContent = (isMobile: boolean) => {
    const compact = !isMobile && sidebarCollapsed;
    return (
      <div className="flex h-full flex-col bg-white">
        {/* Sidebar Brand Header */}
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#ebeef3] px-5">
          <button
            type="button"
            onClick={() => navigateTo("overview")}
            className="flex items-center gap-2.5 overflow-hidden text-left"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#487fff] text-[16px] font-bold text-white">
              M
            </span>
            {!compact && (
              <span className="truncate text-[20px] font-bold tracking-[-0.02em] text-[#111827]">
                MarketDesk
              </span>
            )}
          </button>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f5f6fa]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation — scrollbar hidden! */}
        <nav className="no-scrollbar flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
          <div className="space-y-1">
            <SidebarItem
              compact={compact}
              active={view === "overview"}
              icon={<LayoutDashboard className="h-[19px] w-[19px]" />}
              label="Dashboard"
              onClick={() => navigateTo("overview")}
            />
          </div>

          {/* Content Group */}
          <div>
            {!compact && (
              <div className="mb-2 px-3 text-[13px] font-semibold text-[#6b7280]">
                Content
              </div>
            )}
            <div className="space-y-1">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    if (compact) {
                      navigateTo("articles");
                    } else if (view !== "articles") {
                      navigateTo("articles");
                      setArticlesOpen(true);
                    } else {
                      setArticlesOpen((o) => !o);
                    }
                  }}
                  title={compact ? "Articles" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition",
                    view === "articles"
                      ? "bg-[#487fff] text-white"
                      : "text-[#4b5563] hover:bg-[#f5f6fa] hover:text-[#111827]",
                    compact && "justify-center px-0"
                  )}
                >
                  <FileText className="h-[19px] w-[19px] shrink-0" />
                  {!compact && (
                    <>
                      <span className="flex-1 text-left">Articles</span>
                      {pendingCount > 0 && (
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[11.5px] font-semibold tabular-nums",
                            view === "articles"
                              ? "bg-white/20 text-white"
                              : "bg-[#fff4d6] text-[#d97706]"
                          )}
                        >
                          {pendingCount}
                        </span>
                      )}
                      {articlesOpen ? (
                        <ChevronDown className="h-4 w-4 opacity-90" />
                      ) : (
                        <ChevronRight className="h-4 w-4 opacity-60" />
                      )}
                    </>
                  )}
                </button>
                {!compact && articlesOpen && (
                  <div className="mt-1.5 space-y-0.5 pl-4">
                    {ARTICLE_SUB_ITEMS.map((sub) => {
                      const active = view === "articles" && articleFilter === sub.id;
                      const count =
                        sub.id === "all"
                          ? articles.length
                          : sub.id === "trending"
                          ? trendingArticlesCount
                          : sub.id === "published"
                          ? publishedCount
                          : sub.id === "draft"
                          ? draftCount
                          : sub.id === "flagged"
                          ? flaggedCount
                          : rejectedCount;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            setArticleFilter(sub.id);
                            navigateTo("articles");
                          }}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[14.5px] transition",
                            active
                              ? "bg-[#f0f5ff] font-medium text-[#111827]"
                              : "font-normal text-[#4b5563] hover:bg-[#f8faff] hover:text-[#111827]"
                          )}
                        >
                          <span className={cn("h-2 w-2 rounded-full shrink-0", sub.dot)} />
                          <span className="flex-1 text-left">{sub.label}</span>
                          <span className="text-[12.5px] tabular-nums text-[#9ca3af]">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <SidebarItem
                compact={compact}
                active={view === "authors"}
                icon={<Users className="h-[19px] w-[19px]" />}
                label="Authors"
                badge={authors.length > 0 ? authors.length : undefined}
                onClick={() => navigateTo("authors")}
              />

              <SidebarItem
                compact={compact}
                active={view === "pages"}
                icon={<FileCheck2 className="h-[19px] w-[19px]" />}
                label="Pages"
                badge={sitePages.length > 0 ? sitePages.length : undefined}
                onClick={() => navigateTo("pages")}
              />

              <SidebarItem
                compact={compact}
                active={view === "fetched"}
                icon={<Inbox className="h-[19px] w-[19px]" />}
                label="Fetched Feeds"
                badge={rawUnprocessedCount > 0 ? rawUnprocessedCount : undefined}
                onClick={() => navigateTo("fetched")}
              />

              <SidebarItem
                compact={compact}
                active={view === "sources"}
                icon={<Rss className="h-[19px] w-[19px]" />}
                label="News Sources"
                badge={enabledSourcesCount}
                onClick={() => navigateTo("sources")}
              />
            </div>
          </div>

          {/* Automation & AI Group */}
          <div>
            {!compact && (
              <div className="mb-2 px-3 text-[13px] font-semibold text-[#6b7280]">
                Automation &amp; AI
              </div>
            )}
            <div className="space-y-1">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    if (compact) {
                      navigateTo("llm");
                    } else if (view !== "llm") {
                      navigateTo("llm");
                      setLlmOpen(true);
                    } else {
                      setLlmOpen((o) => !o);
                    }
                  }}
                  title={compact ? "LLM Rotation" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition",
                    view === "llm"
                      ? "bg-[#487fff] text-white"
                      : "text-[#4b5563] hover:bg-[#f5f6fa] hover:text-[#111827]",
                    compact && "justify-center px-0"
                  )}
                >
                  <KeyRound className="h-[19px] w-[19px] shrink-0" />
                  {!compact && (
                    <>
                      <span className="flex-1 text-left truncate">LLM Rotation</span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[11.5px] font-semibold tabular-nums",
                          view === "llm"
                            ? "bg-white/20 text-white"
                            : "bg-[#e8f0ff] text-[#487fff]"
                        )}
                      >
                        {llmKeys.filter((k) => k.enabled).length}
                      </span>
                      {llmOpen ? (
                        <ChevronDown className="h-4 w-4 opacity-90" />
                      ) : (
                        <ChevronRight className="h-4 w-4 opacity-60" />
                      )}
                    </>
                  )}
                </button>
                {!compact && llmOpen && (
                  <div className="mt-1.5 space-y-0.5 pl-4">
                    {LLM_SUB_ITEMS.map((sub) => {
                      const active = view === "llm" && llmSection === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            setLlmSection(sub.id);
                            navigateTo("llm");
                          }}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[14.5px] transition",
                            active
                              ? "bg-[#f0f5ff] font-medium text-[#111827]"
                              : "font-normal text-[#4b5563] hover:bg-[#f8faff] hover:text-[#111827]"
                          )}
                        >
                          <span className={cn("h-2 w-2 rounded-full shrink-0", sub.dot)} />
                          <span className="flex-1 text-left">{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <SidebarItem
                compact={compact}
                active={view === "logs"}
                icon={<Activity className="h-[19px] w-[19px]" />}
                label="Pipeline Runs"
                onClick={() => navigateTo("logs")}
              />
            </div>
          </div>

          {/* System Group */}
          <div>
            {!compact && (
              <div className="mb-2 px-3 text-[13px] font-semibold text-[#6b7280]">
                System
              </div>
            )}
            <div className="space-y-1">
              <SidebarItem
                compact={compact}
                active={view === "settings"}
                icon={<Settings className="h-[19px] w-[19px]" />}
                label="Automation Rules"
                onClick={() => navigateTo("settings")}
              />
              <SidebarItem
                compact={compact}
                active={view === "secrets"}
                icon={<Lock className="h-[19px] w-[19px]" />}
                label="API Keys & Secrets"
                onClick={() => navigateTo("secrets")}
              />
            </div>
          </div>
        </nav>

        {/* Bottom Status Footer */}
        {!compact && (
          <div className="space-y-2 border-t border-[#ebeef3] px-4 py-4 pb-16 lg:pb-4">
            <div
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-[13.5px] font-medium",
                envFlags?.dbConnected
                  ? "bg-[#daf3e4]/80 text-[#15803d]"
                  : "bg-[#ffe2e5] text-[#dc2626]"
              )}
            >
              <Database className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {envFlags?.dbConnected ? "PostgreSQL Active" : "DB Disconnected"}
              </span>
            </div>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/admin/auth/logout", { method: "POST" });
                sessionStorage.removeItem("marketdesk_admin_key");
                router.replace("/admin/login");
                router.refresh();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#ebeef3] bg-[#f8fafc] px-3 py-2 text-[13px] font-medium text-[#4b5563] transition hover:border-red-200 hover:bg-red-50 hover:text-[#dc2626]"
            >
              <Lock className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#f5f6fa] font-sans text-[#111827]">
      {/* Desktop Fixed Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 border-r border-[#ebeef3] bg-white transition-all duration-200 lg:block sticky top-0 h-screen",
          sidebarCollapsed ? "w-[76px]" : "w-[262px]"
        )}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Slide-over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#111827]/35 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-[270px] max-w-[86vw] shadow-xl">
            {sidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-[#ebeef3] bg-white px-5 sm:px-7">
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  setMobileMenuOpen(true);
                } else {
                  setSidebarCollapsed((c) => !c);
                }
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#4b5563] hover:bg-[#f5f6fa]"
              aria-label="Toggle sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative hidden max-w-sm flex-1 sm:block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full rounded-lg border border-[#e5e7eb] bg-[#f5f6fa] py-2 pl-10 pr-4 text-[14.5px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#487fff] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#487fff]/10"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={handleRunPipeline}
              disabled={isPipelineActive}
              className="inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white transition hover:bg-[#376ee8] disabled:opacity-60"
            >
              {isPipelineActive ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
              <span className="hidden sm:inline">
                {isPipelineActive
                  ? `Running${liveProgress?.percent ? ` (${liveProgress.percent}%)` : "..."}`
                  : "Run Pipeline"}
              </span>
            </button>

            {isPipelineActive && (
              <button
                type="button"
                onClick={() => void handleCancelPipeline()}
                disabled={cancellingPipeline || Boolean(liveProgress?.cancelRequested)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffe2e5] px-3.5 py-2 text-[13.5px] font-semibold text-[#dc2626] transition hover:bg-[#ffd0d5] disabled:opacity-60"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                <span className="hidden sm:inline">
                  {cancellingPipeline || liveProgress?.cancelRequested
                    ? "Stopping..."
                    : "Cancel Run"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setArticleFilter(flaggedCount > 0 ? "flagged" : "draft");
                navigateTo("articles");
              }}
              title="Review queue"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f6fa] text-[#4b5563] hover:bg-[#ebeef3]"
            >
              <Bell className="h-[18px] w-[18px]" />
              {pendingCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#487fff] px-1 text-[11px] font-semibold text-white">
                  {pendingCount}
                </span>
              )}
            </button>

            <Link
              href="/"
              title="View live site"
              className="flex h-10 items-center gap-1.5 rounded-full bg-[#f5f6fa] px-3.5 text-[14px] font-medium text-[#374151] hover:bg-[#ebeef3]"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden md:inline">Live Site</span>
            </Link>

            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#e8f0ff] text-[13.5px] font-semibold text-[#487fff] sm:flex">
              AD
            </div>
          </div>
        </header>

        {/* Compact Live Pipeline Progress Bar (visible on any tab while running) */}
        {isPipelineActive && view !== "logs" && (
          <div className="border-b border-[#dbe4ff] bg-[#f0f5ff] px-5 py-2.5 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
              <div className="flex min-w-0 items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#487fff]" />
                <span className="truncate font-medium text-[#111827]">
                  {liveProgress?.phaseLabel || "Starting pipeline..."}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[12px] font-semibold text-[#487fff] tabular-nums">
                  {liveProgress?.percent ?? 4}% · {liveProgress?.elapsedSec ?? 0}s
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo("logs")}
                  className="rounded-md bg-[#487fff] px-2.5 py-1 text-[12px] font-medium text-white hover:bg-[#376ee8]"
                >
                  View Live Log
                </button>
              </div>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dbe4ff]">
              <div
                className="h-full rounded-full bg-[#487fff] transition-all duration-500"
                style={{ width: `${Math.max(4, liveProgress?.percent ?? 4)}%` }}
              />
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-5 sm:p-7">
          {/* Page Title & Breadcrumb Row */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-[24px] font-semibold tracking-[-0.01em] text-[#111827]">
              {pageTitle}
            </h1>
            <div className="flex items-center gap-2 text-[14px] text-[#4b5563]">
              <Home className="h-4 w-4 text-[#6b7280]" />
              <button
                type="button"
                onClick={() => navigateTo("overview")}
                className="font-medium text-[#111827] hover:text-[#487fff]"
              >
                Dashboard
              </button>
              <span className="text-[#9ca3af]">-</span>
              <span className="text-[#6b7280]">{breadcrumbTail}</span>
            </div>
          </div>

          {/* Toast Alert */}
          {toast && (
            <div
              className={cn(
                "mb-6 flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-[14.5px] font-medium",
                toast.type === "ok"
                  ? "bg-[#daf3e4] text-[#15803d]"
                  : "bg-[#ffe2e5] text-[#dc2626]"
              )}
            >
              {toast.type === "ok" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" />
              ) : (
                <AlertTriangle className="h-5 w-5 shrink-0" />
              )}
              <span>{toast.text}</span>
            </div>
          )}

          {/* ==================== OVERVIEW ==================== */}
          {view === "overview" && (
            <div className="space-y-6">
              {/* Clean White KPI Strip */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <KpiCard
                  label="Published Live"
                  value={publishedCount}
                  hint="Visible to readers"
                  icon={<FileCheck2 className="h-5 w-5 text-[#16a34a]" />}
                  iconBg="bg-[#daf3e4]"
                />
                <KpiCard
                  label="Draft Queue"
                  value={draftCount}
                  hint="Awaiting review"
                  icon={<Clock className="h-5 w-5 text-[#487fff]" />}
                  iconBg="bg-[#e8f0ff]"
                />
                <KpiCard
                  label="Flagged by Gate"
                  value={flaggedCount}
                  hint="Needs review"
                  icon={<AlertTriangle className="h-5 w-5 text-[#d97706]" />}
                  iconBg="bg-[#fff4d6]"
                />
                <KpiCard
                  label="Active Sources"
                  value={`${enabledSourcesCount}/${sources.length}`}
                  hint="RSS, SEC & APIs"
                  icon={<Rss className="h-5 w-5 text-[#487fff]" />}
                  iconBg="bg-[#e8f0ff]"
                />
                <KpiCard
                  label="Avg Originality"
                  value={`${avgOriginality}%`}
                  hint="5-gram overlap check"
                  icon={<ShieldCheck className="h-5 w-5 text-[#16a34a]" />}
                  iconBg="bg-[#daf3e4]"
                />
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                {/* Publishing Mode Card */}
                <div className={CARD_CLASS}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                    <div>
                      <h2 className="text-[17px] font-semibold text-[#111827]">
                        Publishing Mode
                      </h2>
                      <p className="mt-0.5 text-[14px] text-[#6b7280]">
                        Choose how automated briefings are released.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#daf3e4] px-3.5 py-1 text-[12.5px] font-medium text-[#16a34a]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Saved in DB
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    {MODE_OPTIONS.map((opt) => {
                      const selected = settings.publishingMode === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSaveSettings({ publishingMode: opt.value })}
                          className={cn(
                            "flex w-full items-start gap-3.5 rounded-lg border p-4 text-left transition",
                            selected
                              ? "border-[#487fff] bg-[#f0f5ff]"
                              : "border-[#ebeef3] bg-white hover:bg-[#f8faff]"
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                              selected
                                ? "border-[#487fff]"
                                : "border-[#cbd5e1]"
                            )}
                          >
                            {selected && (
                              <span className="h-2.5 w-2.5 rounded-full bg-[#487fff]" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[15px] font-semibold text-[#111827]">
                                {opt.title}
                              </span>
                              <span
                                className={cn(
                                  "rounded-full px-3 py-0.5 text-[12px] font-medium",
                                  selected
                                    ? "bg-[#487fff] text-white"
                                    : "bg-[#f1f5f9] text-[#4b5563]"
                                )}
                              >
                                {opt.badge}
                              </span>
                            </div>
                            <p className="mt-1 text-[14px] leading-relaxed text-[#4b5563]">
                              {opt.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* API Pool & Services Table */}
                {envFlags && (
                  <div className={CARD_CLASS}>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                      <div>
                        <h2 className="text-[17px] font-semibold text-[#111827]">
                          Database Key Pool &amp; Services
                        </h2>
                        <p className="mt-0.5 text-[14px] text-[#6b7280]">
                          Live readiness stored in PostgreSQL.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setLlmSection("pool");
                          navigateTo("llm");
                        }}
                        className="text-[14px] font-medium text-[#487fff] hover:underline"
                      >
                        Manage Keys ›
                      </button>
                    </div>
                    <div className="p-6">
                      <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                              <th className="px-4 py-3">Service</th>
                              <th className="px-4 py-3">Detail</th>
                              <th className="px-4 py-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#ebeef3] text-[14.5px]">
                            <StatusRow
                              icon={<Cpu className="h-4 w-4 text-[#487fff]" />}
                              iconBg="bg-[#e8f0ff]"
                              label="Text LLM Key Pool"
                              detail={`${envFlags.healthyTextKeyCount}/${envFlags.enabledTextKeyCount} DB keys healthy`}
                              connected={
                                envFlags.enabledTextKeyCount > 0 ||
                                envFlags.hasGemini ||
                                envFlags.hasOpenAI
                              }
                            />
                            <StatusRow
                              icon={<ImageIcon className="h-4 w-4 text-[#487fff]" />}
                              iconBg="bg-[#e8f0ff]"
                              label="Image Key Pool"
                              detail={`${envFlags.enabledImageKeyCount} DB keys enabled`}
                              connected={envFlags.enabledImageKeyCount > 0 || envFlags.hasFal}
                            />
                            <StatusRow
                              icon={<LineChart className="h-4 w-4 text-[#16a34a]" />}
                              iconBg="bg-[#daf3e4]"
                              label="Finnhub API"
                              detail={
                                secretsStatus?.finnhub_api_key.source === "database"
                                  ? "Saved in PostgreSQL"
                                  : "Env / optional"
                              }
                              connected={envFlags.hasFinnhub}
                            />
                            <StatusRow
                              icon={<Clock className="h-4 w-4 text-[#d97706]" />}
                              iconBg="bg-[#fff4d6]"
                              label="Cron Secret"
                              detail={
                                secretsStatus?.cron_secret.source === "database"
                                  ? "Saved in PostgreSQL"
                                  : "Env / optional"
                              }
                              connected={envFlags.hasCronSecret}
                            />
                            <StatusRow
                              icon={<Lock className="h-4 w-4 text-[#dc2626]" />}
                              iconBg="bg-[#ffe2e5]"
                              label="Admin Lock"
                              detail={
                                secretsStatus?.admin_api_key.source === "database"
                                  ? "Saved in PostgreSQL"
                                  : "Open locally"
                              }
                              connected={envFlags.hasAdminKey}
                            />
                            <StatusRow
                              icon={<Database className="h-4 w-4 text-[#16a34a]" />}
                              iconBg="bg-[#daf3e4]"
                              label="PostgreSQL"
                              detail={
                                envFlags.dbConnected
                                  ? "Connected & encrypted"
                                  : envFlags.dbError ?? "Check DATABASE_URL"
                              }
                              connected={envFlags.dbConnected}
                            />
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Latest Run Card */}
              {logs[0] && (
                <div className={CARD_CLASS}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                    <h2 className="text-[17px] font-semibold text-[#111827]">
                      Most Recent Pipeline Run
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigateTo("logs")}
                      className="text-[14px] font-medium text-[#487fff] hover:underline"
                    >
                      View More ›
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-3 lg:grid-cols-6">
                    <RunMetric label="Trigger" value={logs[0].trigger.toUpperCase()} />
                    <RunMetric label="Run Time" value={formatRelativeTime(logs[0].startedAt)} />
                    <RunMetric label="Fetched" value={logs[0].itemsFetched} />
                    <RunMetric label="Generated" value={logs[0].articlesGenerated} />
                    <RunMetric label="Published" value={logs[0].autoPublished} color="text-[#16a34a]" />
                    <RunMetric label="Flagged" value={logs[0].flagged} color="text-[#d97706]" />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== LLM KEYS & ROTATION ==================== */}
          {view === "llm" && (
            <LlmKeysPanel
              section={llmSection}
              onSectionChange={setLlmSection}
              keys={llmKeys}
              dbModels={dbModels}
              onModelsChange={setDbModels}
              searchQuery={searchQuery}
              settings={settings}
              authHeaders={authHeaders}
              onKeysChange={(next) => {
                setLlmKeys(next);
                setEnvFlags((prev) =>
                  prev
                    ? {
                        ...prev,
                        totalLlmKeys: next.length,
                        enabledTextKeyCount: next.filter(
                          (k) => k.enabled && (k.capability === "text" || k.capability === "both")
                        ).length,
                        healthyTextKeyCount: next.filter(
                          (k) =>
                            k.enabled &&
                            !k.isCoolingDown &&
                            (k.capability === "text" || k.capability === "both")
                        ).length,
                        enabledImageKeyCount: next.filter(
                          (k) => k.enabled && (k.capability === "image" || k.capability === "both")
                        ).length,
                      }
                    : prev
                );
              }}
              onSaveSettings={handleSaveSettings}
              savingSettings={savingSettings}
              showToast={showToast}
            />
          )}

          {/* ==================== ARTICLES TABLE / EDITOR ==================== */}
          {view === "articles" && editingArticle !== undefined && (
            <ArticleEditorPanel
              article={editingArticle}
              authors={authors}
              authHeaders={authHeaders}
              onCancel={() => setEditingArticle(undefined)}
              onError={(msg) => showToast("err", msg)}
              onSaved={(saved, isNew) => {
                setArticles((prev) => {
                  let next = isNew
                    ? [saved, ...prev]
                    : prev.map((a) => (a.id === saved.id ? saved : a));
                  if (saved.featured) {
                    next = next.map((a) =>
                      a.id === saved.id ? a : { ...a, featured: false }
                    );
                  }
                  return next;
                });
                setEditingArticle(undefined);
                showToast(
                  "ok",
                  isNew
                    ? `Created "${saved.title}" (${saved.status}).`
                    : `Updated "${saved.title}".`
                );
              }}
            />
          )}

          {view === "articles" && editingArticle === undefined && (
            <div className={CARD_CLASS}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  {ARTICLE_SUB_ITEMS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setArticleFilter(f.id)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-[14px] font-medium transition",
                        articleFilter === f.id
                          ? "bg-[#487fff] text-white"
                          : "bg-[#f5f6fa] text-[#4b5563] hover:bg-[#ebeef3]"
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] text-[#6b7280] tabular-nums">
                    {filteredArticles.length} item(s)
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-3.5 py-2 text-[13.5px] font-medium text-white hover:bg-[#376ee8]"
                  >
                    <Plus className="h-4 w-4" />
                    New Article
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                {selectedArticleIds.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#dbe4ff] bg-[#f0f5ff] px-4 py-3">
                    <span className="text-[14px] font-semibold text-[#111827]">
                      {selectedArticleIds.length} article(s) selected
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={bulkArticleBusy}
                        onClick={() => void handleBulkArticleAction("publish")}
                        className="rounded-lg bg-[#16a34a] px-3.5 py-1.5 text-[13px] font-medium text-white hover:bg-[#15803d] disabled:opacity-60"
                      >
                        Publish Selected
                      </button>
                      <button
                        type="button"
                        disabled={bulkArticleBusy}
                        onClick={() => void handleBulkArticleAction("draft")}
                        className="rounded-lg border border-[#d1d5db] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-[#f5f6fa] disabled:opacity-60"
                      >
                        Move to Draft
                      </button>
                      <button
                        type="button"
                        disabled={bulkArticleBusy}
                        onClick={() => void handleBulkArticleAction("delete")}
                        className="rounded-lg bg-[#ffe2e5] px-3.5 py-1.5 text-[13px] font-medium text-[#dc2626] hover:bg-[#ffd0d5] disabled:opacity-60"
                      >
                        Delete Selected
                      </button>
                      <button
                        type="button"
                        disabled={bulkArticleBusy}
                        onClick={() => setSelectedArticleIds([])}
                        className="px-2 py-1 text-[13px] font-medium text-[#6b7280] hover:text-[#111827]"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                )}

                {filteredArticles.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#d1d5db] py-14 text-center text-[15px] text-[#6b7280]">
                    No articles in this view.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                          <th className="w-10 px-4 py-3.5">
                            <input
                              type="checkbox"
                              aria-label="Select all visible articles"
                              className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
                              checked={
                                filteredArticles.length > 0 &&
                                filteredArticles.every((a) =>
                                  selectedArticleIds.includes(a.id)
                                )
                              }
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedArticleIds(
                                    filteredArticles.map((a) => a.id)
                                  );
                                } else {
                                  setSelectedArticleIds([]);
                                }
                              }}
                            />
                          </th>
                          <th className="px-4 py-3.5">Article</th>
                          <th className="px-4 py-3.5">Status</th>
                          <th className="px-4 py-3.5">Quality</th>
                          <th className="px-4 py-3.5">Provider</th>
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {filteredArticles.map((art, idx) => (
                          <tr
                            key={art.id}
                            className={cn(
                              "transition hover:bg-[#f8faff]",
                              selectedArticleIds.includes(art.id)
                                ? "bg-[#f0f5ff]"
                                : idx % 2 === 1 && "bg-[#f8fafc]"
                            )}
                          >
                            <td className="px-4 py-4">
                              <input
                                type="checkbox"
                                aria-label={`Select ${art.title}`}
                                className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
                                checked={selectedArticleIds.includes(art.id)}
                                onChange={(e) => {
                                  setSelectedArticleIds((prev) =>
                                    e.target.checked
                                      ? [...prev, art.id]
                                      : prev.filter((id) => id !== art.id)
                                  );
                                }}
                              />
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-start gap-3.5">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={art.imageUrl}
                                  alt={art.imageAlt}
                                  className="h-14 w-20 shrink-0 rounded-lg border border-[#ebeef3] object-cover"
                                />
                                <div className="min-w-0">
                                  <div className="text-[15px] font-medium text-[#111827] line-clamp-1">
                                    {art.title}
                                  </div>
                                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-[#6b7280]">
                                    {art.isTrending && (
                                      <span
                                        title={(art.trendingReasons ?? []).join(" · ")}
                                        className="inline-flex items-center gap-1 rounded-full bg-[#fff1eb] px-2 py-0.5 text-[11.5px] font-semibold text-[#c2410c]"
                                      >
                                        <Flame className="h-3 w-3" />
                                        Trending {art.trendingScore ? `· ${art.trendingScore}` : ""}
                                      </span>
                                    )}
                                    <span className="font-medium text-[#487fff]">
                                      {Array.from(
                                        new Set([art.category, ...(art.categories ?? [])])
                                      ).join(", ")}
                                    </span>
                                    <span>·</span>
                                    <span>{art.sources.length} source(s)</span>
                                    <span>·</span>
                                    <span>{formatRelativeTime(art.createdAt)}</span>
                                  </div>
                                  {(art.trendingKeywords?.length ?? 0) > 0 && (
                                    <div className="mt-1 flex flex-wrap gap-1">
                                      {art.trendingKeywords!.slice(0, 3).map((kw) => (
                                        <span
                                          key={kw}
                                          className="rounded bg-[#ffedd5] px-2 py-0.5 text-[11px] font-medium text-[#9a3412]"
                                        >
                                          #{kw}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                  {art.quality.flags.length > 0 && (
                                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                                      {art.quality.flags.slice(0, 2).map((flag, i) => (
                                        <span
                                          key={i}
                                          className="rounded-md bg-[#fff4d6] px-2.5 py-0.5 text-[12px] font-medium text-[#d97706]"
                                        >
                                          {flag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <StatusBadge status={art.status} />
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-[14px] font-medium text-[#111827] tabular-nums">
                                Q:{art.quality.qualityScore} · {art.quality.wordCount}w
                              </div>
                              <div className="mt-1.5 flex items-center gap-2">
                                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#ebeef3]">
                                  <div
                                    className={cn(
                                      "h-full rounded-full",
                                      art.quality.qualityScore >= 80
                                        ? "bg-[#16a34a]"
                                        : art.quality.qualityScore >= 65
                                        ? "bg-[#f59e0b]"
                                        : "bg-[#ef4444]"
                                    )}
                                    style={{ width: `${art.quality.qualityScore}%` }}
                                  />
                                </div>
                                <span className="text-[12.5px] text-[#6b7280] tabular-nums">
                                  {art.quality.originalityScore}%
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-4 max-w-[180px] truncate text-[13.5px]">
                              {art.textProviderUsed}
                            </td>
                            <td className="px-4 py-4 text-right">
                              <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                                {art.status !== "published" ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleArticlePatch(art.id, { status: "published" })
                                    }
                                    className="rounded-lg bg-[#daf3e4] px-3 py-1.5 text-[13px] font-medium text-[#16a34a] hover:bg-[#c6ebd5]"
                                  >
                                    Publish
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleArticlePatch(art.id, { status: "draft" })
                                    }
                                    className="rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
                                  >
                                    Draft
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleArticlePatch(art.id, { featured: !art.featured })
                                  }
                                  title="Toggle featured"
                                  className={cn(
                                    "rounded-lg border p-1.5",
                                    art.featured
                                      ? "border-[#fcd34d] bg-[#fff4d6] text-[#d97706]"
                                      : "border-[#ebeef3] bg-white text-[#9ca3af] hover:text-[#4b5563]"
                                  )}
                                >
                                  <Star className={cn("h-4 w-4", art.featured && "fill-current")} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingArticle(art)}
                                  title="Edit article"
                                  className="rounded-lg bg-[#f0f5ff] p-1.5 text-[#487fff] hover:bg-[#dbe8ff]"
                                >
                                  <Pencil className="h-4 w-4" />
                                </button>
                                <Link
                                  href={`/articles/${art.slug}`}
                                  title="Preview article"
                                  className="rounded-lg bg-[#e8f0ff] p-1.5 text-[#487fff] hover:bg-[#d9e7ff]"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => handleArticleDelete(art.id)}
                                  title="Delete article"
                                  className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-[#ffe2e5] hover:text-[#dc2626]"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== AUTHORS MANAGER ==================== */}
          {view === "authors" && (
            <AuthorsAdminPanel
              authors={authors}
              authHeaders={authHeaders}
              onChange={setAuthors}
              onToast={showToast}
            />
          )}

          {/* ==================== PAGES CMS ==================== */}
          {view === "pages" && editingPage !== undefined && (
            <PageEditorPanel
              page={editingPage}
              authHeaders={authHeaders}
              onCancel={() => setEditingPage(undefined)}
              onError={(msg) => showToast("err", msg)}
              onSaved={(saved, isNew) => {
                setSitePages((prev) =>
                  isNew
                    ? [...prev, saved]
                    : prev.map((p) => (p.id === saved.id ? saved : p))
                );
                setEditingPage(undefined);
                showToast(
                  "ok",
                  isNew
                    ? `Created page "${saved.title}".`
                    : `Saved page "${saved.title}".`
                );
              }}
            />
          )}

          {view === "pages" && editingPage === undefined && (
            <div className={CARD_CLASS}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
                <div>
                  <h2 className="text-[16px] font-semibold text-[#111827]">
                    Website Pages
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#6b7280]">
                    Edit core pages (About, Policy, Disclaimer, Privacy, Terms, Contact) or add new custom pages with the rich text editor.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPage(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#376ee8]"
                >
                  <Plus className="h-4 w-4" />
                  New Page
                </button>
              </div>

              <div className="p-6">
                {sitePages.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#d1d5db] py-14 text-center text-[15px] text-[#6b7280]">
                    No pages found.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                          <th className="px-4 py-3.5">Page Title</th>
                          <th className="px-4 py-3.5">URL</th>
                          <th className="px-4 py-3.5">Status</th>
                          <th className="px-4 py-3.5">Footer</th>
                          <th className="px-4 py-3.5">Updated</th>
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {sitePages.map((pg, idx) => {
                          const liveUrl = getPublicPagePath(pg.slug);
                          return (
                            <tr
                              key={pg.id}
                              className={cn(
                                "transition hover:bg-[#f8faff]",
                                idx % 2 === 1 && "bg-[#f8fafc]"
                              )}
                            >
                              <td className="px-4 py-4">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-[#111827]">
                                    {pg.title}
                                  </span>
                                  {pg.isSystem && (
                                    <span className="rounded bg-[#e8f0ff] px-2 py-0.5 text-[11px] font-semibold text-[#487fff]">
                                      Core
                                    </span>
                                  )}
                                </div>
                                {pg.subtitle && (
                                  <div className="mt-0.5 text-[12.5px] text-[#6b7280] line-clamp-1">
                                    {pg.subtitle}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-4 font-mono text-[13px] text-[#487fff]">
                                {liveUrl}
                              </td>
                              <td className="px-4 py-4">
                                <span
                                  className={cn(
                                    "rounded-full px-2.5 py-1 text-[12px] font-semibold",
                                    pg.status === "published"
                                      ? "bg-[#daf3e4] text-[#16a34a]"
                                      : "bg-[#fff4d6] text-[#d97706]"
                                  )}
                                >
                                  {pg.status === "published" ? "Published" : "Draft"}
                                </span>
                              </td>
                              <td className="px-4 py-4 text-[13px]">
                                {pg.showInFooter ? "Visible" : "Hidden"}
                              </td>
                              <td className="px-4 py-4 text-[13px] text-[#6b7280]">
                                {formatRelativeTime(pg.updatedAt)}
                              </td>
                              <td className="px-4 py-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setEditingPage(pg)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-[#e8f0ff] px-3 py-1.5 text-[13px] font-medium text-[#487fff] hover:bg-[#d9e7ff]"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void handleTogglePageStatus(pg)}
                                    className="rounded-lg border border-[#d1d5db] bg-white px-2.5 py-1.5 text-[12.5px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
                                  >
                                    {pg.status === "published" ? "Draft" : "Publish"}
                                  </button>
                                  <Link
                                    href={liveUrl}
                                    target="_blank"
                                    title="Open live page"
                                    className="rounded-lg border border-[#ebeef3] bg-white p-1.5 text-[#487fff] hover:bg-[#f0f5ff]"
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                  </Link>
                                  {!pg.isSystem && (
                                    <button
                                      type="button"
                                      onClick={() => void handleDeletePage(pg)}
                                      title="Delete page"
                                      className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-[#ffe2e5] hover:text-[#dc2626]"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== FETCHED FEEDS (RAW QUEUE) ==================== */}
          {view === "fetched" && (
            <div className={CARD_CLASS}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: "all" as const, label: `All (${rawItems.length})` },
                    { id: "trending" as const, label: `Trending (${rawTrendingCount})` },
                    { id: "unprocessed" as const, label: `Unprocessed (${rawUnprocessedCount})` },
                    {
                      id: "pending_publish" as const,
                      label: `Draft / Flagged (${rawPendingPublishCount})`,
                    },
                    { id: "processed" as const, label: `Processed (${rawProcessedCount})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setRawFilter(f.id)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-[14px] font-medium transition",
                        rawFilter === f.id
                          ? f.id === "trending"
                            ? "bg-[#ea580c] text-white"
                            : "bg-[#487fff] text-white"
                          : "bg-[#f5f6fa] text-[#4b5563] hover:bg-[#ebeef3]"
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="text-[13px] text-[#6b7280]">
                  {trendingInfo ? (
                    <>
                      Trends:{" "}
                      <strong>
                        {trendingInfo.source === "serpapi"
                          ? "SerpApi Finance"
                          : "Free Google Trends RSS"}
                      </strong>{" "}
                      ({trendingInfo.geo}, {trendingInfo.keywordCount} kw ·{" "}
                      {formatRelativeTime(trendingInfo.fetchedAt)})
                    </>
                  ) : (
                    <>Marked <strong>Processed</strong> only after its article is published.</>
                  )}
                </span>
              </div>

              <div className="p-6 space-y-4">
                {(selectedRawIds.length > 0 || bulkRawProgress) && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#dbe4ff] bg-[#f0f5ff] px-4 py-3">
                    <span className="text-[14px] font-semibold text-[#111827]">
                      {bulkRawProgress
                        ? `Generating ${bulkRawProgress.done} of ${bulkRawProgress.total}...`
                        : `${selectedRawIds.length} fetched article(s) selected`}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={Boolean(bulkRawProgress) || bulkRawBusy}
                        onClick={() => void handleBulkGenerateSelectedRaw()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-1.5 text-[13.5px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
                      >
                        {bulkRawProgress ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" />
                        )}
                        {bulkRawProgress
                          ? "Running..."
                          : `Generate Selected (${selectedRawIds.length})`}
                      </button>
                      {bulkRawProgress && (
                        <button
                          type="button"
                          onClick={() => {
                            cancelBulkRef.current = true;
                            showToast("ok", "Stopping bulk generation after current item...");
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffe2e5] px-3.5 py-1.5 text-[13px] font-semibold text-[#dc2626] hover:bg-[#ffd0d5]"
                        >
                          <Square className="h-3 w-3 fill-current" />
                          Stop
                        </button>
                      )}
                      {!bulkRawProgress && (
                        <>
                          {rawItems.some(
                            (i) =>
                              selectedRawIds.includes(i.id) &&
                              i.generatedArticleId &&
                              !i.processed
                          ) && (
                            <button
                              type="button"
                              disabled={bulkRawBusy}
                              onClick={() => void handleBulkPublishSelectedRaw()}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16a34a] px-3.5 py-1.5 text-[13px] font-medium text-white hover:bg-[#15803d] disabled:opacity-60"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Publish Selected (
                              {
                                rawItems.filter(
                                  (i) =>
                                    selectedRawIds.includes(i.id) &&
                                    i.generatedArticleId &&
                                    !i.processed
                                ).length
                              }
                              )
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={bulkRawBusy}
                            onClick={() => void handleBulkRawAction("mark_processed")}
                            className="rounded-lg bg-[#daf3e4] px-3.5 py-1.5 text-[13px] font-medium text-[#16a34a] hover:bg-[#c6ebd5] disabled:opacity-60"
                          >
                            Mark Processed
                          </button>
                          <button
                            type="button"
                            disabled={bulkRawBusy}
                            onClick={() => void handleBulkRawAction("mark_unprocessed")}
                            className="rounded-lg border border-[#d1d5db] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-[#f5f6fa] disabled:opacity-60"
                          >
                            Mark Unprocessed
                          </button>
                          <button
                            type="button"
                            disabled={bulkRawBusy}
                            onClick={() => void handleBulkRawAction("delete")}
                            className="rounded-lg bg-[#ffe2e5] px-3.5 py-1.5 text-[13px] font-medium text-[#dc2626] hover:bg-[#ffd0d5] disabled:opacity-60"
                          >
                            Delete Selected
                          </button>
                          <button
                            type="button"
                            disabled={bulkRawBusy}
                            onClick={() => setSelectedRawIds([])}
                            className="px-2 py-1 text-[13px] font-medium text-[#6b7280] hover:text-[#111827]"
                          >
                            Clear
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {filteredRawItems.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#d1d5db] py-14 text-center text-[15px] text-[#6b7280]">
                    No fetched feed items in this view. Click <strong>Run Pipeline</strong> to fetch headlines.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                          <th className="w-10 px-4 py-3.5">
                            <input
                              type="checkbox"
                              aria-label="Select all visible fetched articles"
                              className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
                              checked={
                                filteredRawItems.length > 0 &&
                                filteredRawItems.every((r) =>
                                  selectedRawIds.includes(r.id)
                                )
                              }
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedRawIds(
                                    filteredRawItems.map((r) => r.id)
                                  );
                                } else {
                                  setSelectedRawIds([]);
                                }
                              }}
                            />
                          </th>
                          <th className="px-4 py-3.5">Original Headline</th>
                          <th className="px-4 py-3.5">Source</th>
                          <th className="px-4 py-3.5">Status</th>
                          <th className="px-4 py-3.5">Fetched</th>
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {filteredRawItems.map((item, idx) => {
                          const isGenerating = generatingRawId === item.id;
                          const isSelected = selectedRawIds.includes(item.id);
                          return (
                            <tr
                              key={item.id}
                              className={cn(
                                "transition hover:bg-[#f8faff]",
                                isSelected
                                  ? "bg-[#f0f5ff]"
                                  : idx % 2 === 1 && "bg-[#f8fafc]"
                              )}
                            >
                              <td className="px-4 py-4">
                                <input
                                  type="checkbox"
                                  aria-label={`Select ${decodeHtmlEntities(item.title)}`}
                                  className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
                                  checked={isSelected}
                                  disabled={Boolean(bulkRawProgress)}
                                  onChange={(e) => {
                                    setSelectedRawIds((prev) =>
                                      e.target.checked
                                        ? [...prev, item.id]
                                        : prev.filter((id) => id !== item.id)
                                    );
                                  }}
                                />
                              </td>
                              <td className="px-4 py-4 max-w-md">
                                <a
                                  href={sanitizeUrl(item.url)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-start gap-1.5 font-medium text-[#111827] hover:text-[#487fff]"
                                >
                                  <span className="line-clamp-2">
                                    {decodeHtmlEntities(item.title)}
                                  </span>
                                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#487fff]" />
                                </a>
                                {item.snippet && (
                                  <p className="mt-1 line-clamp-1 text-[13px] text-[#6b7280]">
                                    {decodeHtmlEntities(item.snippet)}
                                  </p>
                                )}
                                {(item.isTrending || (item.trendingKeywords?.length ?? 0) > 0) && (
                                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                    {item.isTrending && (
                                      <span
                                        title={(item.trendingReasons ?? []).join(" · ")}
                                        className="inline-flex items-center gap-1 rounded-full bg-[#fff1eb] px-2 py-0.5 text-[11px] font-semibold text-[#c2410c]"
                                      >
                                        <Flame className="h-3 w-3" />
                                        Trending {item.trendingScore ? `· ${item.trendingScore}` : ""}
                                      </span>
                                    )}
                                    {(item.trendingKeywords ?? []).slice(0, 3).map((kw) => (
                                      <span
                                        key={kw}
                                        className="rounded bg-[#ffedd5] px-2 py-0.5 text-[11px] font-medium text-[#9a3412]"
                                      >
                                        #{kw}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-medium text-[#111827]">
                                    {item.sourceName}
                                  </span>
                                  {item.isPrimarySource && (
                                    <span className="rounded bg-[#daf3e4] px-1.5 py-0.5 text-[11px] font-medium text-[#16a34a]">
                                      Primary
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 text-[13px] text-[#6b7280]">
                                  {item.category}
                                </div>
                              </td>
                              <td className="px-4 py-4">
                                {item.processed ? (
                                  <span className="inline-flex rounded-full bg-[#daf3e4] px-3 py-1 text-[12.5px] font-medium text-[#16a34a]">
                                    Processed
                                  </span>
                                ) : item.generatedArticleId ? (
                                  <span className="inline-flex rounded-full bg-[#fff4d6] px-3 py-1 text-[12.5px] font-medium capitalize text-[#d97706]">
                                    {item.generatedArticleStatus || "Draft"}
                                  </span>
                                ) : (
                                  <span className="inline-flex rounded-full bg-[#e8f0ff] px-3 py-1 text-[12.5px] font-medium text-[#487fff]">
                                    Unprocessed
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-4 text-[13.5px]">
                                {formatRelativeTime(item.fetchedAt)}
                              </td>
                              <td className="px-4 py-4 text-right">
                                <div className="inline-flex items-center gap-2">
                                  {item.generatedArticleId && !item.processed && (
                                    <button
                                      type="button"
                                      onClick={() => void handlePublishFromRaw(item)}
                                      disabled={publishingRawId === item.id || isGenerating}
                                      className="inline-flex items-center gap-1 rounded-lg bg-[#daf3e4] px-3 py-1.5 text-[13px] font-medium text-[#16a34a] hover:bg-[#c6ebd5] disabled:opacity-60"
                                    >
                                      {publishingRawId === item.id ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                      ) : (
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                      )}
                                      Publish
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => void handleGenerateFromRaw(item)}
                                    disabled={isGenerating}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
                                  >
                                    {isGenerating ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    ) : (
                                      <Sparkles className="h-3.5 w-3.5" />
                                    )}
                                    {isGenerating
                                      ? "Generating..."
                                      : item.generatedArticleId
                                      ? "Regenerate"
                                      : "Generate"}
                                  </button>
                                  {item.generatedArticleId && (
                                    <button
                                      type="button"
                                      onClick={() => handleEditFromRaw(item)}
                                      title="Edit generated article"
                                      className="rounded-lg bg-[#f0f5ff] p-1.5 text-[#487fff] hover:bg-[#dbe8ff]"
                                    >
                                      <Pencil className="h-4 w-4" />
                                    </button>
                                  )}
                                  {item.generatedArticleSlug && (
                                    <Link
                                      href={`/articles/${item.generatedArticleSlug}`}
                                      title="Preview generated article"
                                      className="rounded-lg bg-[#e8f0ff] p-1.5 text-[#487fff] hover:bg-[#d9e7ff]"
                                    >
                                      <ExternalLink className="h-4 w-4" />
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => void handleDeleteSingleRaw(item.id)}
                                    title="Delete fetched item"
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
                )}
              </div>
            </div>
          )}

          {/* ==================== NEWS SOURCES ==================== */}
          {view === "sources" && (
            <div className="space-y-6">
              {showAddSource && (
                <form onSubmit={handleAddSource} className={cn(CARD_CLASS, "p-6")}>
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-[17px] font-semibold text-[#111827]">
                      <Plus className="h-5 w-5 text-[#487fff]" />
                      Add News Feed or Public Filing Source
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowAddSource(false)}
                      className="text-[14px] font-medium text-[#6b7280] hover:text-[#111827]"
                    >
                      Close
                    </button>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <input
                      type="text"
                      placeholder="Source name (e.g. Reuters Business)"
                      value={newSrcName}
                      onChange={(e) => setNewSrcName(e.target.value)}
                      required
                      className="rounded-lg border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#111827] focus:border-[#487fff] focus:outline-none"
                    />
                    <input
                      type="url"
                      placeholder="https://example.com/rss.xml"
                      value={newSrcUrl}
                      onChange={(e) => setNewSrcUrl(e.target.value)}
                      required
                      className="rounded-lg border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#111827] focus:border-[#487fff] focus:outline-none lg:col-span-2"
                    />
                    <select
                      value={newSrcType}
                      onChange={(e) => setNewSrcType(e.target.value as SourceType)}
                      className="rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827]"
                    >
                      <option value="rss">RSS / Atom Feed</option>
                      <option value="sec_edgar">SEC EDGAR Filing</option>
                      <option value="finnhub">Finnhub News API</option>
                    </select>
                    <select
                      value={newSrcCategory}
                      onChange={(e) => setNewSrcCategory(e.target.value as NewsCategory)}
                      className="rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827]"
                    >
                      {NEWS_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2.5 text-[14px] text-[#374151] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newSrcPrimary}
                        onChange={(e) => setNewSrcPrimary(e.target.checked)}
                        className="h-4 w-4 rounded border-[#d1d5db] accent-[#487fff]"
                      />
                      Mark as Primary Source (regulatory filing / official release)
                    </label>
                    <button
                      type="submit"
                      disabled={addingSource}
                      className="rounded-lg bg-[#487fff] px-5 py-2.5 text-[14.5px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
                    >
                      {addingSource ? "Adding..." : "Save Source"}
                    </button>
                  </div>
                </form>
              )}

              <div className={CARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
                  <div>
                    <h2 className="text-[17px] font-semibold text-[#111827]">
                      Tracked Feeds &amp; Filings
                    </h2>
                    <p className="mt-0.5 text-[14px] text-[#6b7280]">
                      {enabledSourcesCount} of {sources.length} sources active. Articles are auto-categorized into 1–3 categories based on their content; the source category is only a fallback hint.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddSource((s) => !s)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#376ee8]"
                  >
                    <Plus className="h-4 w-4" />
                    Add Source
                  </button>
                </div>

                <div className="p-6">
                  <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                          <th className="px-4 py-3.5">Source</th>
                          <th className="px-4 py-3.5">Type</th>
                          <th className="px-4 py-3.5">Fallback Hint</th>
                          <th className="px-4 py-3.5 text-right">Ingested</th>
                          <th className="px-4 py-3.5">Last Fetch</th>
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {filteredSources.map((src, idx) => (
                          <tr
                            key={src.id}
                            className={cn(
                              "transition hover:bg-[#f8faff]",
                              idx % 2 === 1 && "bg-[#f8fafc]"
                            )}
                          >
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-[#111827]">
                                  {src.name}
                                </span>
                                {src.isPrimarySource && (
                                  <span className="rounded-md bg-[#daf3e4] px-2 py-0.5 text-[12px] font-medium text-[#16a34a]">
                                    Primary
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 max-w-sm truncate text-[13px] text-[#6b7280]">
                                {src.url}
                              </div>
                              {src.lastError && (
                                <div className="mt-1 text-[13px] text-[#dc2626]">
                                  Error: {src.lastError}
                                </div>
                              )}
                            </td>
                            <td className="px-4 py-4 uppercase text-[13px] font-medium">
                              {src.type}
                            </td>
                            <td className="px-4 py-4">{src.defaultCategory}</td>
                            <td className="px-4 py-4 text-right font-medium tabular-nums text-[#111827]">
                              {src.articlesIngested}
                            </td>
                            <td className="px-4 py-4">
                              {formatRelativeTime(src.lastFetchedAt)}
                            </td>
                            <td className="px-4 py-4 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleToggleSource(src)}
                                  className={cn(
                                    "rounded-full px-3.5 py-1 text-[13px] font-medium transition",
                                    src.enabled
                                      ? "bg-[#daf3e4] text-[#16a34a] hover:bg-[#c6ebd5]"
                                      : "bg-[#f1f5f9] text-[#4b5563] hover:bg-[#e2e8f0]"
                                  )}
                                >
                                  {src.enabled ? "Enabled" : "Paused"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteSource(src)}
                                  className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-[#ffe2e5] hover:text-[#dc2626]"
                                  aria-label={`Delete ${src.name}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== AUTOMATION SETTINGS ==================== */}
          {view === "settings" && (
            <div className="space-y-6">
              <div className="grid gap-6 xl:grid-cols-2">
                <div className={CARD_CLASS}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                    <h2 className="text-[17px] font-semibold text-[#111827]">
                      AI Provider Defaults &amp; Run Limits
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setLlmSection("add");
                        navigateTo("llm");
                      }}
                      className="text-[13.5px] font-medium text-[#487fff] hover:underline"
                    >
                      Manage Saved Models ›
                    </button>
                  </div>
                  <div className="p-6 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Text Provider Preference
                        </span>
                        <select
                          value={settings.textProvider}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              textProvider: e.target.value as AutomationSettings["textProvider"],
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="auto">Auto-Rotate All Enabled Keys</option>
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
                          Image Provider
                        </span>
                        <select
                          value={settings.imageProvider}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              imageProvider: e.target.value as AutomationSettings["imageProvider"],
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="auto">Auto (Unsplash/Pixabay → Paid Keys → Free AI → SVG)</option>
                          <option value="stock_photos">Stock Photos (Unsplash / Pixabay — Free HD)</option>
                          <option value="pollinations">Pollinations AI (Free Unique Photos)</option>
                          <option value="fal">fal.ai FLUX.1 [schnell]</option>
                          <option value="gemini">Google Gemini Imagen</option>
                          <option value="openai">OpenAI gpt-image-1</option>
                          <option value="svg_editorial">Topic-Aware Editorial SVGs (Free)</option>
                        </select>
                      </label>

                      <label className="block sm:col-span-2">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Default / Preferred Model (Active Keys Only)
                        </span>
                        <select
                          value={settings.defaultTextModel || "auto"}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              defaultTextModel: e.target.value,
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="auto">
                            Auto — Rotate All Active Keys Evenly
                          </option>
                          {Array.from(
                            new Map(
                              llmKeys
                                .filter(
                                  (k) =>
                                    k.enabled &&
                                    (k.capability === "text" ||
                                      k.capability === "both")
                                )
                                .map((k) => [
                                  `${k.provider}::${k.model}`,
                                  k,
                                ])
                            ).entries()
                          ).map(([value, k]) => (
                            <option key={value} value={value}>
                              {k.model} ({k.provider} · {k.label} · Priority {k.priority})
                            </option>
                          ))}
                        </select>
                        <span className="mt-1.5 block text-[12.5px] text-[#6b7280]">
                          Only models with an enabled saved API key appear here. Default Model chooses the starting model; per-key <strong>Priority</strong> controls fallback order.
                        </span>
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Max Briefings / Run
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={50}
                          value={settings.maxArticlesPerRun}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              maxArticlesPerRun: Number(e.target.value) || 1,
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Polling Interval (min)
                        </span>
                        <input
                          type="number"
                          min={5}
                          max={1440}
                          value={settings.pollingIntervalMinutes}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              pollingIntervalMinutes: Number(e.target.value) || 30,
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Trending Region (SerpApi / RSS)
                        </span>
                        <select
                          value={settings.trendingGeo ?? "IN"}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              trendingGeo: e.target.value as "IN" | "IN_US" | "US",
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="IN">India Only (IN) — ~120/mo</option>
                          <option value="IN_US">India + US — cached</option>
                          <option value="US">US Only (US) — ~120/mo</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Trends Cache (hours)
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={24}
                          value={settings.trendingCacheHours ?? 5}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              trendingCacheHours: Number(e.target.value) || 5,
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Pipeline Generation Filter
                        </span>
                        <select
                          value={settings.pipelineGenerationMode ?? "trending_only"}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              pipelineGenerationMode: e.target.value as
                                | "trending_only"
                                | "fetch_only"
                                | "all",
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="trending_only">
                            Trending Only (Save AI Tokens)
                          </option>
                          <option value="fetch_only">
                            Fetch &amp; Tag Trending Only (0 Tokens)
                          </option>
                          <option value="all">
                            All Topics (Trending First)
                          </option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Min Trending Score (0–100)
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={settings.minTrendingScoreForAuto ?? 40}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              minTrendingScoreForAuto: Math.max(
                                0,
                                Math.min(100, Number(e.target.value) || 0)
                              ),
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Fetched Items Expiry (days)
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={365}
                          value={settings.rawItemRetentionDays ?? 7}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              rawItemRetentionDays: Math.max(
                                0,
                                Number(e.target.value) || 0
                              ),
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                        <span className="mt-1 block text-[11.5px] text-[#6b7280]">
                          0 = never delete unprocessed feeds.
                        </span>
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Draft / Flagged Expiry (days)
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={365}
                          value={settings.draftArticleRetentionDays ?? 14}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              draftArticleRetentionDays: Math.max(
                                0,
                                Number(e.target.value) || 0
                              ),
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                        <span className="mt-1 block text-[11.5px] text-[#6b7280]">
                          Published articles are never deleted.
                        </span>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#ebeef3] bg-[#f8fafc] px-4 py-3">
                      <span className="text-[13px] text-[#4b5563]">
                        Expired unpublished drafts &amp; unprocessed items auto-clean after every pipeline run.
                      </span>
                      <button
                        type="button"
                        disabled={cleaningStorage}
                        onClick={() => void handleManualCleanup()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-[#f3f4f6] disabled:opacity-60"
                      >
                        {cleaningStorage ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5 text-[#dc2626]" />
                        )}
                        {cleaningStorage ? "Cleaning..." : "Clean Up Now"}
                      </button>
                    </div>

                    <label className="flex items-center gap-2.5 text-[14.5px] text-[#374151] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.enableAiImages}
                        onChange={(e) =>
                          setSettings({ ...settings, enableAiImages: e.target.checked })
                        }
                        className="h-4 w-4 rounded accent-[#487fff]"
                      />
                      Enable AI Cover Image Generation (falls back to editorial SVG)
                    </label>
                  </div>
                </div>

                <div className={CARD_CLASS}>
                  <div className="border-b border-[#ebeef3] px-6 py-4">
                    <h2 className="text-[17px] font-semibold text-[#111827]">
                      Originality Gate &amp; Monetization
                    </h2>
                  </div>
                  <div className="p-6 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Min Word Count
                        </span>
                        <input
                          type="number"
                          min={100}
                          max={1200}
                          value={settings.qualityGate.minWordCount}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              qualityGate: {
                                ...settings.qualityGate,
                                minWordCount: Number(e.target.value) || 300,
                              },
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Min Quality Score
                        </span>
                        <input
                          type="number"
                          min={30}
                          max={100}
                          value={settings.qualityGate.minQualityScore}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              qualityGate: {
                                ...settings.qualityGate,
                                minQualityScore: Number(e.target.value) || 70,
                              },
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Min Originality (%)
                        </span>
                        <input
                          type="number"
                          min={40}
                          max={100}
                          value={settings.qualityGate.minOriginalityScore}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              qualityGate: {
                                ...settings.qualityGate,
                                minOriginalityScore: Number(e.target.value) || 78,
                              },
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Max 5-Gram Overlap (%)
                        </span>
                        <input
                          type="number"
                          min={2}
                          max={50}
                          value={settings.qualityGate.maxNgramOverlapPercent}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              qualityGate: {
                                ...settings.qualityGate,
                                maxNgramOverlapPercent: Number(e.target.value) || 18,
                              },
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          Attribution Style
                        </span>
                        <select
                          value={settings.attributionDisplay}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              attributionDisplay: e.target.value as AutomationSettings["attributionDisplay"],
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="full">Full Reference Box</option>
                          <option value="inline">Compact Inline Links</option>
                          <option value="minimal">Minimal Source Names</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[14px] font-medium text-[#111827]">
                          AdSense Client ID
                        </span>
                        <input
                          type="text"
                          placeholder="ca-pub-XXXXXXXXXXXXXXXX"
                          value={settings.adsenseClientId}
                          onChange={(e) =>
                            setSettings({ ...settings, adsenseClientId: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </label>
                    </div>

                    <div className="space-y-2.5 text-[14px] text-[#374151]">
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.qualityGate.requireMultipleSourcesOrPrimary}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              qualityGate: {
                                ...settings.qualityGate,
                                requireMultipleSourcesOrPrimary: e.target.checked,
                              },
                            })
                          }
                          className="h-4 w-4 rounded accent-[#487fff]"
                        />
                        Require 2+ sources OR 1 primary SEC filing to auto-publish
                      </label>
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.showAiDisclosure}
                          onChange={(e) =>
                            setSettings({ ...settings, showAiDisclosure: e.target.checked })
                          }
                          className="h-4 w-4 rounded accent-[#487fff]"
                        />
                        Show transparency disclosure banner on briefings
                      </label>
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.showAdSlots}
                          onChange={(e) =>
                            setSettings({ ...settings, showAdSlots: e.target.checked })
                          }
                          className="h-4 w-4 rounded accent-[#487fff]"
                        />
                        Preview Google AdSense placement slots across pages
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Market Pulse 3-Slot Editor (NSE | BSE | World) */}
              <MarketPulseSettingsCard
                settings={settings}
                onChange={setSettings}
                onSave={handleSaveSettings}
                saving={savingSettings}
                cardClass={CARD_CLASS}
              />

              <div className={CARD_CLASS}>
                <div className="border-b border-[#ebeef3] px-6 py-4">
                  <h2 className="text-[17px] font-semibold text-[#111827]">
                    All Prompts (Stored in PostgreSQL)
                  </h2>
                  <p className="mt-0.5 text-[13.5px] text-[#6b7280]">
                    Every prompt sent to the text LLM and image generator is controlled directly here — zero hidden runtime prompts in code.
                  </p>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold text-[#111827]">
                        1. Editorial Synthesis System Prompt
                      </span>
                      <span className="text-[12.5px] text-[#6b7280]">
                        Overridden per key if Custom System Prompt is set
                      </span>
                    </div>
                    <textarea
                      rows={6}
                      value={settings.editorialSystemPrompt}
                      onChange={(e) =>
                        setSettings({ ...settings, editorialSystemPrompt: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#d1d5db] p-4 text-[14px] leading-relaxed text-[#111827] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold text-[#111827]">
                        2. Article User Prompt Template
                      </span>
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <code className="rounded bg-[#f5f6fa] px-2 py-0.5 text-[#487fff]">
                          {"{{category}}"}
                        </code>
                        <code className="rounded bg-[#f5f6fa] px-2 py-0.5 text-[#487fff]">
                          {"{{encodedCategory}}"}
                        </code>
                        <code className="rounded bg-[#f5f6fa] px-2 py-0.5 text-[#487fff]">
                          {"{{sourceFacts}}"}
                        </code>
                        <button
                          type="button"
                          onClick={() =>
                            setSettings({
                              ...settings,
                              articleUserPromptTemplate:
                                DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE,
                            })
                          }
                          className="font-medium text-[#487fff] hover:underline"
                        >
                          Reset default
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={10}
                      value={
                        settings.articleUserPromptTemplate ??
                        DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE
                      }
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          articleUserPromptTemplate: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#d1d5db] p-4 text-[13.5px] leading-relaxed text-[#111827] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold text-[#111827]">
                        3. Image Style Prompt Suffix
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSettings({
                            ...settings,
                            imageStylePrompt: DEFAULT_IMAGE_STYLE_PROMPT,
                          })
                        }
                        className="text-[12.5px] font-medium text-[#487fff] hover:underline"
                      >
                        Reset default
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={settings.imageStylePrompt ?? DEFAULT_IMAGE_STYLE_PROMPT}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          imageStylePrompt: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#d1d5db] p-3.5 text-[14px] leading-relaxed text-[#111827] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ebeef3] pt-4">
                    <div className="text-[14px] text-[#6b7280]">
                      Cron endpoint:{" "}
                      <span className="rounded bg-[#f5f6fa] px-2 py-1 text-[13.5px] font-medium text-[#111827]">
                        GET /api/cron/run
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSaveSettings()}
                      disabled={savingSettings}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#487fff] px-5 py-2.5 text-[14.5px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
                    >
                      {savingSettings ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                      Save All Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== API KEYS & SECRETS ==================== */}
          {view === "secrets" && (
            <div>
              <AdminSecurityCard onToast={showToast} />
              <div className={CARD_CLASS}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
                <div>
                  <h2 className="text-[17px] font-semibold text-[#111827]">
                    Integration API Keys &amp; Security Secrets
                  </h2>
                  <p className="mt-0.5 text-[14px] text-[#6b7280]">
                    Saved encrypted with AES-256-GCM in PostgreSQL and override{" "}
                    <span className="font-medium text-[#111827]">.env.local</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLlmSection("pool");
                    navigateTo("llm");
                  }}
                  className="rounded-lg bg-[#e8f0ff] px-4 py-2 text-[14px] font-medium text-[#487fff] hover:bg-[#d9e7ff]"
                >
                  Open LLM Rotation Pool ›
                </button>
              </div>
              <div className="p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {SECRET_FIELDS.map((field) => {
                    const status = secretsStatus?.[field.key];
                    const inputVal = secretInputs[field.key] ?? "";
                    const isSaving = savingSecretKey === field.key;
                    return (
                      <div
                        key={field.key}
                        className="rounded-lg border border-[#ebeef3] bg-[#f8fafc] p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[15px] font-semibold text-[#111827]">
                            {field.label}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-3 py-0.5 text-[12px] font-medium",
                              status?.source === "database"
                                ? "bg-[#daf3e4] text-[#16a34a]"
                                : status?.source === "env"
                                ? "bg-[#e8f0ff] text-[#487fff]"
                                : "bg-[#e5e7eb] text-[#4b5563]"
                            )}
                          >
                            {status?.source === "database"
                              ? "DB Saved"
                              : status?.source === "env"
                              ? ".env"
                              : "Not Set"}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] text-[#6b7280]">
                          {field.help}
                          {status?.hint ? (
                            <span className="ml-1 font-medium text-[#111827]">
                              ({status.hint})
                            </span>
                          ) : null}
                        </p>
                        <div className="mt-3.5 flex items-center gap-2">
                          <input
                            type={field.isPassword ? "password" : "text"}
                            value={inputVal}
                            onChange={(e) =>
                              setSecretInputs((prev) => ({
                                ...prev,
                                [field.key]: e.target.value,
                              }))
                            }
                            placeholder={field.placeholder}
                            autoComplete="off"
                            className="min-w-0 flex-1 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827] focus:border-[#487fff] focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={isSaving || !inputVal.trim()}
                            onClick={() => handleSaveSecret(field.key, inputVal.trim())}
                            className="rounded-lg bg-[#487fff] px-4 py-2.5 text-[14px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-50"
                          >
                            {isSaving ? "..." : "Save"}
                          </button>
                          {status?.source === "database" && (
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => handleSaveSecret(field.key, null)}
                              className="rounded-lg bg-[#ffe2e5] px-3.5 py-2.5 text-[14px] font-medium text-[#dc2626] hover:bg-[#ffd0d5] disabled:opacity-50"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            </div>
          )}

          {/* ==================== PIPELINE RUN LOGS ==================== */}
          {view === "logs" && (
            <div className="space-y-4">
              {/* Live Pipeline Progress Card */}
              {(isPipelineActive || liveProgress?.phase === "done") && liveProgress && (
                <div
                  className={cn(
                    CARD_CLASS,
                    "overflow-hidden border",
                    liveProgress.running ? "border-[#bfdbfe]" : "border-[#bbf7d0]"
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4",
                      liveProgress.running
                        ? "border-[#dbe4ff] bg-[#f0f5ff]"
                        : "border-[#dcfce7] bg-[#f0fdf4]"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      {liveProgress.running ? (
                        <Loader2 className="h-5 w-5 animate-spin text-[#487fff]" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-[#16a34a]" />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[15.5px] font-semibold text-[#111827]">
                            {liveProgress.running
                              ? "Live Pipeline Progress"
                              : "Latest Run Finished"}
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#487fff] tabular-nums border border-[#dbe4ff]">
                            {liveProgress.percent}%
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13.5px] text-[#4b5563]">
                          {liveProgress.phaseLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[13.5px] font-medium tabular-nums text-[#374151]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-4 w-4 text-[#6b7280]" />
                        {liveProgress.elapsedSec}s
                      </span>
                      {liveProgress.running && (
                        <button
                          type="button"
                          onClick={() => void handleCancelPipeline()}
                          disabled={cancellingPipeline || liveProgress.cancelRequested}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffe2e5] px-3 py-1.5 text-[13px] font-semibold text-[#dc2626] hover:bg-[#ffd0d5] disabled:opacity-60"
                        >
                          <Square className="h-3 w-3 fill-current" />
                          {cancellingPipeline || liveProgress.cancelRequested
                            ? "Stopping..."
                            : "Cancel Run"}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Progress bar */}
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ebeef3]">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          liveProgress.running ? "bg-[#487fff]" : "bg-[#16a34a]"
                        )}
                        style={{ width: `${Math.max(4, liveProgress.percent)}%` }}
                      />
                    </div>

                    {/* 4-Step Tracker */}
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {[
                        { id: "fetching_sources", label: "1. Fetch Feeds", order: 1 },
                        { id: "trends_clustering", label: "2. Trends & Cluster", order: 2 },
                        { id: "generating", label: "3. Generate Briefings", order: 3 },
                        { id: "saving", label: "4. Save to DB", order: 4 },
                      ].map((step) => {
                        const orderMap: Record<string, number> = {
                          idle: 0,
                          starting: 0,
                          fetching_sources: 1,
                          trends_clustering: 2,
                          generating: 3,
                          saving: 4,
                          done: 5,
                        };
                        const currentOrder = orderMap[liveProgress.phase] ?? 0;
                        const completed = currentOrder > step.order;
                        const active = currentOrder === step.order && liveProgress.running;
                        return (
                          <div
                            key={step.id}
                            className={cn(
                              "rounded-lg border px-3.5 py-2 text-[13px] font-medium transition",
                              completed
                                ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]"
                                : active
                                ? "border-[#93c5fd] bg-[#eff6ff] text-[#1d4ed8]"
                                : "border-[#ebeef3] bg-[#f8fafc] text-[#9ca3af]"
                            )}
                          >
                            {completed ? "✓ " : active ? "● " : ""}
                            {step.label}
                          </div>
                        );
                      })}
                    </div>

                    {/* Live counters */}
                    <div className="flex flex-wrap gap-3 text-[13.5px] tabular-nums">
                      <span className="rounded-lg bg-[#f5f6fa] px-3 py-1.5 font-medium text-[#374151]">
                        Sources: <strong>{liveProgress.sourcesDone}/{liveProgress.sourcesTotal || "?"}</strong>
                      </span>
                      <span className="rounded-lg bg-[#f5f6fa] px-3 py-1.5 font-medium text-[#374151]">
                        Fetched: <strong>{liveProgress.itemsFetched}</strong> ({liveProgress.newItems} new)
                      </span>
                      <span className="rounded-lg bg-[#f5f6fa] px-3 py-1.5 font-medium text-[#374151]">
                        Clusters: <strong>{liveProgress.clustersCreated}</strong>
                      </span>
                      <span className="rounded-lg bg-[#fff1eb] px-3 py-1.5 font-medium text-[#c2410c]">
                        Trending: <strong>{liveProgress.trendingCount}</strong>
                      </span>
                      <span className="rounded-lg bg-[#e8f0ff] px-3 py-1.5 font-medium text-[#1d4ed8]">
                        Generated: <strong>{liveProgress.articlesDone}/{liveProgress.articlesTotal}</strong>
                      </span>
                    </div>

                    {/* Live scrolling event feed */}
                    {liveProgress.events.length > 0 && (
                      <div className="max-h-56 overflow-y-auto rounded-lg border border-[#ebeef3] bg-[#0f172a] p-4 font-mono text-[12.5px] leading-relaxed text-[#e2e8f0] space-y-1">
                        {liveProgress.events.map((ev, idx) => (
                          <div
                            key={`${ev.at}-${idx}`}
                            className={cn(
                              ev.level === "ok"
                                ? "text-[#4ade80]"
                                : ev.level === "warn"
                                ? "text-[#fbbf24]"
                                : ev.level === "err"
                                ? "text-[#f87171]"
                                : "text-[#cbd5e1]"
                            )}
                          >
                            <span className="mr-2 text-[#64748b]">
                              {new Date(ev.at).toLocaleTimeString()}
                            </span>
                            {ev.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {logs.length === 0 ? (
                <div className={cn(CARD_CLASS, "p-12 text-center text-[15px] text-[#6b7280]")}>
                  No pipeline runs recorded yet.
                </div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className={cn(CARD_CLASS, "p-6")}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            "rounded-full px-3.5 py-1 text-[13px] font-medium capitalize",
                            log.status === "success"
                              ? "bg-[#daf3e4] text-[#16a34a]"
                              : log.status === "partial"
                              ? "bg-[#fff4d6] text-[#d97706]"
                              : "bg-[#ffe2e5] text-[#dc2626]"
                          )}
                        >
                          {log.status}
                        </span>
                        <span className="rounded-md bg-[#f5f6fa] px-2.5 py-1 text-[12.5px] font-medium uppercase text-[#4b5563]">
                          {log.trigger}
                        </span>
                        <span className="text-[14px] text-[#6b7280]">
                          {formatShortDate(log.startedAt)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-[14px] font-medium tabular-nums text-[#4b5563]">
                        <span>Src: {log.sourcesChecked}</span>
                        <span>Fetched: {log.itemsFetched}</span>
                        <span>New: {log.newItems}</span>
                        <span>Clusters: {log.clustersCreated}</span>
                        <span className="text-[#16a34a]">Pub: {log.autoPublished}</span>
                        <span className="text-[#d97706]">Flag: {log.flagged}</span>
                      </div>
                    </div>
                    {log.notes.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#ebeef3] pt-4 text-[14px] text-[#4b5563]">
                        {log.notes.map((n, i) => (
                          <li key={i}>• {n}</li>
                        ))}
                      </ul>
                    )}
                    {log.errors.length > 0 && (
                      <div className="mt-3 rounded-lg bg-[#ffe2e5] p-3.5 text-[14px] text-[#dc2626]">
                        {log.errors.map((e, i) => (
                          <div key={i}>{e}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function SidebarItem({
  compact,
  active,
  icon,
  label,
  badge,
  onClick,
}: {
  compact: boolean;
  active: boolean;
  icon: React.ReactNode;
  label: string;
  badge?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={compact ? label : undefined}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition",
        active
          ? "bg-[#487fff] text-white"
          : "text-[#4b5563] hover:bg-[#f5f6fa] hover:text-[#111827]",
        compact && "justify-center px-0"
      )}
    >
      <span className="shrink-0">{icon}</span>
      {!compact && (
        <>
          <span className="flex-1 text-left truncate">{label}</span>
          {badge !== undefined && (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11.5px] font-semibold tabular-nums",
                active ? "bg-white/20 text-white" : "bg-[#f1f5f9] text-[#4b5563]"
              )}
            >
              {badge}
            </span>
          )}
        </>
      )}
    </button>
  );
}

function KpiCard({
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
        <div className="min-w-0">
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

function StatusRow({
  icon,
  iconBg,
  label,
  detail,
  connected,
}: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  detail: string;
  connected: boolean;
}) {
  return (
    <tr className="hover:bg-[#f8faff]">
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
              iconBg
            )}
          >
            {icon}
          </span>
          <span className="font-medium text-[#111827]">{label}</span>
        </div>
      </td>
      <td className="px-4 py-3.5 text-[14px] text-[#4b5563]">{detail}</td>
      <td className="px-4 py-3.5 text-right">
        <span
          className={cn(
            "inline-flex rounded-full px-3.5 py-1 text-[13px] font-medium",
            connected
              ? "bg-[#daf3e4] text-[#16a34a]"
              : "bg-[#f1f5f9] text-[#4b5563]"
          )}
        >
          {connected ? "Connected" : "Fallback"}
        </span>
      </td>
    </tr>
  );
}

function RunMetric({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <div className="rounded-lg bg-[#f5f6fa] px-4 py-3.5">
      <div className="text-[13px] font-medium text-[#6b7280]">{label}</div>
      <div
        className={cn(
          "mt-1 text-[19px] font-semibold tabular-nums text-[#111827]",
          color
        )}
      >
        {value}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ArticleStatus }) {
  const styles: Record<ArticleStatus, string> = {
    published: "bg-[#daf3e4] text-[#16a34a]",
    draft: "bg-[#e8f0ff] text-[#487fff]",
    flagged: "bg-[#fff4d6] text-[#d97706]",
    rejected: "bg-[#ffe2e5] text-[#dc2626]",
  };
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3.5 py-1 text-[13px] font-medium capitalize",
        styles[status]
      )}
    >
      {status}
    </span>
  );
}
