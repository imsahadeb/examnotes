"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  SortableTh,
  compareValues,
  parseDateMs,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import { getArticlePath } from "@/lib/routes";
import {
  Activity,
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Database,
  ExternalLink,
  FileCheck2,
  FileText,
  Flame,
  Home,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  Menu,
  Pencil,
  Play,
  Plus,
  RefreshCw,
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
import { AdminAiFab } from "@/components/AdminAiFab";
import { AdminAnalyticsPanel } from "@/components/AdminAnalyticsPanel";
import { AdminIntegrationsPanel } from "@/components/AdminIntegrationsPanel";
import { AdminLearnPanel } from "@/components/AdminLearnPanel";
import { AdminMenusPanel } from "@/components/AdminMenusPanel";
import { AdminOverviewPanel } from "@/components/AdminOverviewPanel";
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
  NavItem,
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
  | "analytics"
  | "articles"
  | "authors"
  | "pages"
  | "menus"
  | "learn"
  | "fetched"
  | "sources"
  | "llm"
  | "logs"
  | "site-config"
  | "settings"
  | "secrets"
  | "security";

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
  hasSerpApi: boolean;
  hasAdminKey: boolean;
  hasCronSecret: boolean;
  adminPasswordConfigured?: boolean;
  adminTotpEnabled?: boolean;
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
  const [showAdvancedRules, setShowAdvancedRules] = useState(false);
  const [showAddSource, setShowAddSource] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [authNeeded, setAuthNeeded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [adminKey, setAdminKey] = useState("");

  const [settings, setSettings] = useState<AutomationSettings | null>(null);
  const [secretsStatus, setSecretsStatus] = useState<AppSecretsStatus | null>(null);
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
    keywords?: Array<{
      query: string;
      geo: string;
      source: string;
      searchVolume?: number | null;
    }>;
  } | null>(null);
  const [refetchingTrends, setRefetchingTrends] = useState(false);
  const [customKeywordsInput, setCustomKeywordsInput] = useState("");
  const [refreshingRaw, setRefreshingRaw] = useState(false);
  const [selectedRunWindow, setSelectedRunWindow] = useState<{
    label: string;
    startedAt: string;
    finishedAt: string;
  } | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [authors, setAuthors] = useState<AuthorWithCount[]>([]);
  const [sitePages, setSitePages] = useState<SitePage[]>([]);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [editingArticle, setEditingArticle] = useState<Article | null | undefined>(undefined);
  const [editingPage, setEditingPage] = useState<SitePage | null | undefined>(undefined);
  const [rawItems, setRawItems] = useState<RawFeedItem[]>([]);
  const [rawCount, setRawCount] = useState<number>(0);
  const [rawLoaded, setRawLoaded] = useState<boolean>(false);
  const [rawSettled, setRawSettled] = useState<boolean>(false);
  const [rawFilter, setRawFilter] = useState<
    "all" | "latest_run" | "trending" | "unprocessed" | "pending_publish" | "processed"
  >("all");
  const [articleSort, setArticleSort] = useState<SortState | null>(null);
  const [rawSort, setRawSort] = useState<SortState | null>(null);
  const [pageSort, setPageSort] = useState<SortState | null>(null);
  const [sourceSort, setSourceSort] = useState<SortState | null>(null);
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
        const res = await fetch("/api/admin/bootstrap", {
          headers,
          cache: "no-store",
        });

        if (res.status === 401) {
          setAuthNeeded(true);
          setLoading(false);
          return;
        }
        setAuthNeeded(false);

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.settings) {
          throw new Error(
            data?.error || `Admin API returned HTTP ${res.status}`
          );
        }
        setLoadError(null);
        setSettings(data.settings);
        setSecretsStatus(data.secrets ?? null);
        if (Array.isArray(data.models)) setDbModels(data.models);
        setEnvFlags(data.env);
        if (data.trending !== undefined) setTrendingInfo(data.trending);
        setArticles(data.articles ?? []);
        setAuthors(data.authors ?? []);
        setSitePages(data.pages ?? []);
        if (Array.isArray(data.navItems)) setNavItems(data.navItems);
        setRawCount(typeof data.rawCount === "number" ? data.rawCount : 0);
        setSources(data.sources ?? []);
        setLogs(data.logs ?? []);
        setLlmKeys(data.llmKeys ?? []);
        // Always keep Fetched Feeds fresh after loadAll (e.g. right after a pipeline run finishes)
        try {
          const rawRes = await fetch("/api/raw-items", {
            headers,
            cache: "no-store",
          });
          if (rawRes.ok) {
            const rawData = (await rawRes.json()) as { items?: RawFeedItem[] };
            if (Array.isArray(rawData.items)) {
              setRawItems(rawData.items);
              setRawCount(rawData.items.length);
              setRawLoaded(true);
              setRawSettled(true);
            }
          }
        } catch {
          // Non-fatal
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Network error";
        setLoadError(msg);
        showToast("err", `Failed loading admin data: ${msg}`);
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
        const res = await fetch("/api/admin/bootstrap", {
          headers,
          cache: "no-store",
        });
        if (cancelled) return;

        if (res.status === 401) {
          setAuthNeeded(true);
          setLoading(false);
          return;
        }
        setAuthNeeded(false);

        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok || !data?.settings) {
          setLoadError(data?.error || `Admin API returned HTTP ${res.status}`);
          return;
        }
        setLoadError(null);
        setSettings(data.settings);
        setSecretsStatus(data.secrets ?? null);
        if (Array.isArray(data.models)) setDbModels(data.models);
        setEnvFlags(data.env);
        if (data.trending !== undefined) setTrendingInfo(data.trending);
        setArticles(data.articles ?? []);
        setAuthors(data.authors ?? []);
        setSitePages(data.pages ?? []);
        if (Array.isArray(data.navItems)) setNavItems(data.navItems);
        setRawCount(typeof data.rawCount === "number" ? data.rawCount : 0);
        setSources(data.sources ?? []);
        setLogs(data.logs ?? []);
        setLlmKeys(data.llmKeys ?? []);
        // Always keep Fetched Feeds fresh after loadAll (e.g. right after a pipeline run finishes)
        try {
          const rawRes = await fetch("/api/raw-items", {
            headers,
            cache: "no-store",
          });
          if (rawRes.ok) {
            const rawData = (await rawRes.json()) as { items?: RawFeedItem[] };
            if (Array.isArray(rawData.items)) {
              setRawItems(rawData.items);
              setRawCount(rawData.items.length);
              setRawLoaded(true);
              setRawSettled(true);
            }
          }
        } catch {
          // Non-fatal
        }
      } catch (err) {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : "Network error";
          setLoadError(msg);
          setToast({
            type: "err",
            text: `Failed loading admin data: ${msg}`,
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

  // Prefetch fetched RSS raw items in background right after admin bootstrap finishes
  // so opening Fetched Feeds is instant (and show a spinner if opened before prefetch completes).
  useEffect(() => {
    if (rawLoaded || loading || authNeeded) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/raw-items", {
          headers: authHeaders(),
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: RawFeedItem[] };
        if (!cancelled && Array.isArray(data.items)) {
          setRawItems(data.items);
          setRawCount(data.items.length);
          setRawLoaded(true);
        }
      } catch {
        // Ignore transient fetch error
      } finally {
        if (!cancelled) setRawSettled(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [rawLoaded, loading, authNeeded, authHeaders]);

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
    const timer = setInterval(() => void poll(), 4000);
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

  async function handleConvertContent(
    direction: "article_to_page" | "page_to_article",
    id: string
  ) {
    try {
      const res = await fetch("/api/admin/convert", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ direction, id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Conversion failed");
      if (direction === "article_to_page" && data.page) {
        const created = data.page as SitePage;
        setSitePages((prev) => [created, ...prev]);
        setView("pages");
        setEditingArticle(undefined);
        setEditingPage(created);
        showToast("ok", `Converted to draft page "${created.title}".`);
      } else if (direction === "page_to_article" && data.article) {
        const created = data.article as Article;
        setArticles((prev) => [created, ...prev]);
        setView("articles");
        setEditingPage(undefined);
        setEditingArticle(created);
        showToast("ok", `Converted to draft article "${created.title}".`);
      }
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Could not convert item.");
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

  async function refreshRawItems() {
    setRefreshingRaw(true);
    try {
      const res = await fetch("/api/raw-items", {
        headers: authHeaders(),
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as { items?: RawFeedItem[] };
      if (Array.isArray(data.items)) {
        setRawItems(data.items);
        setRawCount(data.items.length);
        setRawLoaded(true);
        setRawSettled(true);
      }
    } catch {
      showToast("err", "Could not refresh fetched items.");
    } finally {
      setRefreshingRaw(false);
    }
  }

  async function handleRefetchTrending() {
    setRefetchingTrends(true);
    try {
      const res = await fetch("/api/admin/trending", {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Could not refetch keywords");
      const snap = data.trending;
      if (snap) {
        setTrendingInfo({
          source: snap.source,
          geo: snap.geo,
          fetchedAt: snap.fetchedAt,
          keywordCount: snap.keywords?.length ?? 0,
          topKeywords: (snap.keywords ?? []).slice(0, 8).map((k: { query: string }) => k.query),
          keywords: snap.keywords ?? [],
        });
        showToast(
          "ok",
          `Refetched ${snap.keywords?.length ?? 0} trending keyword(s) from ${
            snap.source === "serpapi" ? "SerpApi Finance" : "Google Trends RSS"
          }.`
        );
      }
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not refetch keywords."
      );
    } finally {
      setRefetchingTrends(false);
    }
  }

  function openRunInFetched(log?: PipelineRunLog) {
    const target = log ?? logs[0];
    if (target) {
      setSelectedRunWindow({
        label: formatShortDate(target.startedAt),
        startedAt: target.startedAt,
        finishedAt: target.finishedAt || target.startedAt,
      });
    }
    setRawFilter("latest_run");
    setView("fetched");
    void refreshRawItems();
  }

  async function handleRunPipeline() {
    setRunningPipeline(true);
    try {
      const customKeywords = customKeywordsInput
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k.length >= 2)
        .slice(0, 12);
      const res = await fetch("/api/pipeline/run", {
        method: "POST",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ customKeywords }),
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
        const nextArt = data.article as Article;
        setArticles((prev) => {
          const exists = prev.some((a) => a.id === nextArt.id);
          return exists
            ? prev.map((a) => (a.id === nextArt.id ? nextArt : a))
            : [nextArt, ...prev];
        });
      }
      if (data.rawItem) {
        setRawItems((prev) =>
          prev.map((r) => (r.id === item.id ? data.rawItem : r))
        );
      }
      const wasReplace = Boolean(item.generatedArticleId);
      showToast(
        "ok",
        `${wasReplace ? "Replaced" : "Generated"} "${data.article.title}" (${data.article.status}). ${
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
          const nextArt = data.article as Article;
          setArticles((prev) => {
            const exists = prev.some((a) => a.id === nextArt.id);
            return exists
              ? prev.map((a) => (a.id === nextArt.id ? nextArt : a))
              : [nextArt, ...prev];
          });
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

  async function openArticleEditor(art: Article) {
    if (art.bodyHtml && art.bodyHtml.trim().length > 0) {
      setEditingArticle(art);
      return;
    }
    try {
      const res = await fetch(`/api/articles/${encodeURIComponent(art.id)}`, {
        headers: authHeaders(),
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed loading full article");
      const data = (await res.json()) as { article?: Article };
      if (data.article) {
        setEditingArticle(data.article);
        setArticles((prev) =>
          prev.map((x) => (x.id === data.article!.id ? data.article! : x))
        );
      } else {
        setEditingArticle(art);
      }
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Could not load full article."
      );
      setEditingArticle(art);
    }
  }

  function handleEditFromRaw(item: RawFeedItem) {
    if (!item.generatedArticleId) return;
    const found = articles.find((a) => a.id === item.generatedArticleId);
    if (found) {
      setView("articles");
      void openArticleEditor(found);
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

  if (loadError && !settings) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa] px-4 font-sans">
        <div className="w-full max-w-md rounded-xl border border-[#ebeef3] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#be1f24]">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-[20px] font-semibold text-[#111827]">
            Could Not Load Admin Data
          </h1>
          <p className="mt-2 break-words rounded-lg bg-[#f8fafc] px-3 py-2 font-mono text-[12px] text-[#dc2626]">
            {loadError}
          </p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setLoadError(null);
              void loadAll();
            }}
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#be1f24] px-4 py-2.5 text-[14px] font-medium text-white hover:bg-[#9f191d]"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (loading || !settings) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa] font-sans text-[15px] font-medium text-[#4b5563]">
        <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-[#be1f24]" />
        Loading InvestingRadar Admin...
      </div>
    );
  }

  const publishedCount = articles.filter((a) => a.status === "published").length;
  const draftCount = articles.filter((a) => a.status === "draft").length;
  const flaggedCount = articles.filter((a) => a.status === "flagged").length;
  const rejectedCount = articles.filter((a) => a.status === "rejected").length;
  const pendingCount = draftCount + flaggedCount;
  const enabledSourcesCount = sources.filter((s) => s.enabled).length;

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
  const rawTrendingCount = rawItems.filter(
    (i) => Boolean(i.isTrending) && !i.generatedArticleId && !i.processed
  ).length;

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

  const activeRunWindow =
    selectedRunWindow ??
    (logs[0]
      ? {
          label: formatShortDate(logs[0].startedAt),
          startedAt: logs[0].startedAt,
          finishedAt: logs[0].finishedAt || logs[0].startedAt,
        }
      : null);

  const isInRunWindow = (item: RawFeedItem) => {
    if (!activeRunWindow) return false;
    const t = new Date(item.fetchedAt).getTime();
    const start = new Date(activeRunWindow.startedAt).getTime() - 15_000;
    const end = new Date(activeRunWindow.finishedAt).getTime() + 30_000;
    return Number.isFinite(t) && t >= start && t <= end;
  };
  const rawLatestRunCount = rawItems.filter(isInRunWindow).length;

  const filteredRawItems = rawItems.filter((item) => {
    const matchStatus =
      rawFilter === "all"
        ? true
        : rawFilter === "latest_run"
        ? isInRunWindow(item)
        : rawFilter === "trending"
        ? Boolean(item.isTrending) && !item.generatedArticleId && !item.processed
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

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    if (!articleSort) return 0;
    const { key, dir } = articleSort;
    if (key === "title") return compareValues(a.title, b.title, dir);
    if (key === "status") return compareValues(a.status, b.status, dir);
    if (key === "quality") return compareValues(a.quality?.qualityScore ?? 0, b.quality?.qualityScore ?? 0, dir);
    if (key === "provider") return compareValues(a.textProviderUsed, b.textProviderUsed, dir);
    return 0;
  });

  const sortedRawItems = [...filteredRawItems].sort((a, b) => {
    if (!rawSort) return 0;
    const { key, dir } = rawSort;
    if (key === "title") return compareValues(a.title, b.title, dir);
    if (key === "source") return compareValues(a.sourceName, b.sourceName, dir);
    if (key === "published") return compareValues(parseDateMs(a.publishedAt), parseDateMs(b.publishedAt), dir);
    if (key === "status") {
      const rank = (x: RawFeedItem) => (x.processed ? 3 : x.generatedArticleId ? 2 : 1);
      return compareValues(rank(a), rank(b), dir);
    }
    if (key === "fetched") return compareValues(parseDateMs(a.fetchedAt), parseDateMs(b.fetchedAt), dir);
    return 0;
  });

  const sortedSitePages = [...sitePages].sort((a, b) => {
    if (!pageSort) return 0;
    const { key, dir } = pageSort;
    if (key === "title") return compareValues(a.title, b.title, dir);
    if (key === "slug") return compareValues(a.slug, b.slug, dir);
    if (key === "status") return compareValues(a.status, b.status, dir);
    if (key === "footer") return compareValues(a.showInFooter ? 1 : 0, b.showInFooter ? 1 : 0, dir);
    if (key === "updated") return compareValues(parseDateMs(a.updatedAt), parseDateMs(b.updatedAt), dir);
    return 0;
  });

  const sortedSources = [...filteredSources].sort((a, b) => {
    if (!sourceSort) return 0;
    const { key, dir } = sourceSort;
    if (key === "name") return compareValues(a.name, b.name, dir);
    if (key === "type") return compareValues(a.type, b.type, dir);
    if (key === "category") return compareValues(a.defaultCategory, b.defaultCategory, dir);
    if (key === "ingested") return compareValues(a.articlesIngested, b.articlesIngested, dir);
    if (key === "lastFetch") return compareValues(parseDateMs(a.lastFetchedAt), parseDateMs(b.lastFetchedAt), dir);
    return 0;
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
  } else if (view === "menus") {
    pageTitle = "Menus & Navigation";
    breadcrumbTail = "Menus";
  } else if (view === "learn") {
    pageTitle = "Learn Academy";
    breadcrumbTail = "Learn";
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
  } else if (view === "analytics") {
    pageTitle = "Live Traffic & Analytics";
    breadcrumbTail = "Overview › Live Traffic";
  } else if (view === "site-config") {
    pageTitle = "General & Brand";
    breadcrumbTail = "Site Config › General & Brand";
  } else if (view === "settings") {
    pageTitle = "Publishing & AI Rules";
    breadcrumbTail = "Site Config › Publishing & AI Rules";
  } else if (view === "secrets") {
    pageTitle = "API Keys & Integrations";
    breadcrumbTail = "Admin Settings › API Keys";
  } else if (view === "security") {
    pageTitle = "Security & 2FA";
    breadcrumbTail = "Admin Settings › Security & 2FA";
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
            className="flex items-center overflow-hidden text-left"
          >
            {compact ? (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#be1f24] text-[13px] font-black tracking-tight text-white">
                IR
              </span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/logo-investingradar.svg"
                alt="InvestingRadar"
                width={408}
                height={64}
                decoding="async"
                className="h-[26px] w-auto select-none"
              />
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
            <SidebarItem
              compact={compact}
              active={view === "analytics"}
              icon={<Activity className="h-[19px] w-[19px]" />}
              label="Live Traffic"
              onClick={() => navigateTo("analytics")}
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
                active={view === "menus"}
                icon={<Menu className="h-[19px] w-[19px]" />}
                label="Menus"
                badge={navItems.length > 0 ? navItems.length : undefined}
                onClick={() => navigateTo("menus")}
              />

              <SidebarItem
                compact={compact}
                active={view === "learn"}
                icon={<FileText className="h-[19px] w-[19px]" />}
                label="Learn"
                onClick={() => navigateTo("learn")}
              />

              <SidebarItem
                compact={compact}
                active={view === "fetched"}
                icon={<Inbox className="h-[19px] w-[19px]" />}
                label="Fetched Feeds"
                badge={
                  rawLoaded
                    ? rawUnprocessedCount > 0
                      ? rawUnprocessedCount
                      : undefined
                    : rawCount > 0
                    ? rawCount
                    : undefined
                }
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

          {/* Site Config Group (Public Website & Editorial) */}
          <div>
            {!compact && (
              <div className="mb-2 px-3 text-[12px] font-semibold uppercase tracking-wider text-[#6b7280]">
                Site Config
              </div>
            )}
            <div className="space-y-1">
              <SidebarItem
                compact={compact}
                active={view === "site-config"}
                icon={<Home className="h-[19px] w-[19px]" />}
                label="General & Brand"
                onClick={() => navigateTo("site-config")}
              />
              <SidebarItem
                compact={compact}
                active={view === "settings"}
                icon={<Settings className="h-[19px] w-[19px]" />}
                label="Publishing & AI Rules"
                onClick={() => navigateTo("settings")}
              />
            </div>
          </div>

          {/* Admin Settings Group (Keys & Owner Security) */}
          <div>
            {!compact && (
              <div className="mb-2 px-3 text-[12px] font-semibold uppercase tracking-wider text-[#6b7280]">
                Admin Settings
              </div>
            )}
            <div className="space-y-1">
              <SidebarItem
                compact={compact}
                active={view === "secrets"}
                icon={<KeyRound className="h-[19px] w-[19px]" />}
                label="API Keys & Integrations"
                onClick={() => navigateTo("secrets")}
              />
              <SidebarItem
                compact={compact}
                active={view === "security"}
                icon={<ShieldCheck className="h-[19px] w-[19px]" />}
                label="Security & 2FA"
                onClick={() => navigateTo("security")}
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
              prefetch={false}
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

          {/* ==================== OVERVIEW (Zero Config Controls) ==================== */}
          {view === "overview" && (
            <AdminOverviewPanel
              articles={articles}
              authorsCount={authors.length}
              sources={sources}
              logs={logs}
              envFlags={envFlags}
              secretsStatus={secretsStatus}
              isPipelineActive={isPipelineActive}
              onRunPipeline={handleRunPipeline}
              onNavigate={(target, filter) => {
                if (target === "new-article") {
                  setEditingArticle(null);
                  navigateTo("articles");
                  return;
                }
                if (target === "articles") {
                  if (filter) setArticleFilter(filter);
                  navigateTo("articles");
                  return;
                }
                if (target === "integrations") {
                  navigateTo("secrets");
                  return;
                }
                if (target === "automation") {
                  navigateTo("settings");
                  return;
                }
                if (target === "llm") {
                  setLlmSection("pool");
                  navigateTo("llm");
                  return;
                }
                navigateTo(target);
              }}
            />
          )}

          {/* ==================== LIVE TRAFFIC & ANALYTICS ==================== */}
          {view === "analytics" && (
            <AdminAnalyticsPanel authHeaders={authHeaders} />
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
              onConvertToPage={(a) => void handleConvertContent("article_to_page", a.id)}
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
                          <SortableTh label="Article" sortKey="title" sort={articleSort} onSort={(k) => setArticleSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Status" sortKey="status" sort={articleSort} onSort={(k) => setArticleSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Quality" sortKey="quality" sort={articleSort} onSort={(k) => setArticleSort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                          <SortableTh label="Provider" sortKey="provider" sort={articleSort} onSort={(k) => setArticleSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {sortedArticles.map((art, idx) => (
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
                                    <span>{art.sources.length || art.quality?.sourceCount || 0} source(s)</span>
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
                                  onClick={() =>
                                    void handleConvertContent("article_to_page", art.id)
                                  }
                                  title="Convert article to CMS page"
                                  className="rounded-lg border border-[#dbeafe] bg-[#eff6ff] px-2.5 py-1.5 text-[12px] font-medium text-[#1e3a8a] hover:bg-[#dbeafe]"
                                >
                                  To Page
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void openArticleEditor(art)}
                                  title="Edit article"
                                  className="rounded-lg bg-[#f0f5ff] p-1.5 text-[#487fff] hover:bg-[#dbe8ff]"
                                >
                                  <Pencil className="h-4 w-4" />
                                </button>
                                <Link
                                  href={getArticlePath(art.category, art.slug)}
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
              navItems={navItems}
              authHeaders={authHeaders}
              onCancel={() => setEditingPage(undefined)}
              onConvertToArticle={(p) => void handleConvertContent("page_to_article", p.id)}
              onError={(msg) => showToast("err", msg)}
              onNavUpdated={(nextNav) => setNavItems(nextNav)}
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

          {/* ==================== NAVIGATION MENUS ==================== */}
          {view === "menus" && (
            <AdminMenusPanel
              items={navItems}
              pages={sitePages}
              authHeaders={authHeaders}
              onChange={(next) => setNavItems(next)}
              onToast={showToast}
            />
          )}

          {/* ==================== LEARN ACADEMY ==================== */}
          {view === "learn" && (
            <AdminLearnPanel
              authHeaders={authHeaders}
              onToast={showToast}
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
                          <SortableTh label="Page Title" sortKey="title" sort={pageSort} onSort={(k) => setPageSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="URL" sortKey="slug" sort={pageSort} onSort={(k) => setPageSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Status" sortKey="status" sort={pageSort} onSort={(k) => setPageSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Footer" sortKey="footer" sort={pageSort} onSort={(k) => setPageSort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                          <SortableTh label="Updated" sortKey="updated" sort={pageSort} onSort={(k) => setPageSort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {sortedSitePages.map((pg, idx) => {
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
                                      onClick={() =>
                                        void handleConvertContent("page_to_article", pg.id)
                                      }
                                      title="Convert page to article draft"
                                      className="rounded-lg border border-[#dbeafe] bg-[#eff6ff] px-2.5 py-1.5 text-[12px] font-medium text-[#1e3a8a] hover:bg-[#dbeafe]"
                                    >
                                      To Article
                                    </button>
                                  )}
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
                    { id: "all" as const, label: `All (${rawLoaded ? rawItems.length : rawCount})` },
                    { id: "latest_run" as const, label: `Latest Run (${rawLatestRunCount})` },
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
                      onClick={() => {
                        setRawFilter(f.id);
                        if (f.id !== "latest_run") setSelectedRunWindow(null);
                      }}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-[14px] font-medium transition",
                        rawFilter === f.id
                          ? f.id === "trending"
                            ? "bg-[#ea580c] text-white"
                            : f.id === "latest_run"
                            ? "bg-[#16a34a] text-white"
                            : "bg-[#487fff] text-white"
                          : "bg-[#f5f6fa] text-[#4b5563] hover:bg-[#ebeef3]"
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                  {rawFilter === "latest_run" && activeRunWindow && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-1 text-[12px] font-medium text-[#15803d]">
                      Run: {activeRunWindow.label}
                      {selectedRunWindow && (
                        <button
                          type="button"
                          onClick={() => setSelectedRunWindow(null)}
                          className="ml-0.5 text-[#15803d] hover:text-[#111827]"
                          title="Reset to latest run"
                        >
                          ×
                        </button>
                      )}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => void refreshRawItems()}
                    disabled={refreshingRaw}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d1d5db] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#374151] transition hover:bg-[#f5f6fa] disabled:opacity-60"
                    title="Refresh fetched items from database"
                  >
                    <RefreshCw className={cn("h-3.5 w-3.5", refreshingRaw && "animate-spin")} />
                    Refresh
                  </button>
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

                {!rawLoaded && !rawSettled ? (
                  <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-[#ebeef3] py-16 text-[14px] text-[#6b7280]">
                    <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#d1d5db] border-t-[#487fff]" />
                    <span>Loading fetched articles…</span>
                  </div>
                ) : filteredRawItems.length === 0 ? (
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
                          <SortableTh label="Original Headline" sortKey="title" sort={rawSort} onSort={(k) => setRawSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <th className="px-4 py-3.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setRawSort((p) => toggleSort(p, "source", "asc"))}
                                className={cn("inline-flex items-center gap-0.5 hover:text-[#1e3a8a]", rawSort?.key === "source" && "text-[#1e3a8a]")}
                              >
                                Source {rawSort?.key === "source" ? (rawSort.dir === "asc" ? "↑" : "↓") : ""}
                              </button>
                              <button
                                type="button"
                                onClick={() => setRawSort((p) => toggleSort(p, "published", "desc"))}
                                title="Sort by published time"
                                className={cn("whitespace-nowrap text-[11px] font-medium text-[#6b7280] hover:text-[#1e3a8a]", rawSort?.key === "published" && "text-[#1e3a8a]")}
                              >
                                (Published Time {rawSort?.key === "published" ? (rawSort.dir === "asc" ? "↑" : "↓") : "⇅"})
                              </button>
                            </div>
                          </th>
                          <SortableTh label="Status" sortKey="status" sort={rawSort} onSort={(k) => setRawSort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                          <SortableTh label="Fetched" sortKey="fetched" sort={rawSort} onSort={(k) => setRawSort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {sortedRawItems.map((item, idx) => {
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
                                {item.publishedAt && (() => {
                                  const ageMs = Date.now() - new Date(item.publishedAt).getTime();
                                  const isUrgent = Number.isFinite(ageMs) && ageMs >= 0 && ageMs < 2 * 3600_000;
                                  return (
                                    <div
                                      className={cn(
                                        "mt-1 text-[11.5px] font-medium tabular-nums",
                                        isUrgent ? "text-[#15803d]" : "text-[#6b7280]"
                                      )}
                                    >
                                      {formatShortDate(item.publishedAt)} ({formatRelativeTime(item.publishedAt)})
                                    </div>
                                  );
                                })()}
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
                              <td
                                className="whitespace-nowrap px-4 py-4 text-[13.5px] text-[#6b7280]"
                                title={formatShortDate(item.fetchedAt)}
                              >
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
                          <SortableTh label="Source" sortKey="name" sort={sourceSort} onSort={(k) => setSourceSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Type" sortKey="type" sort={sourceSort} onSort={(k) => setSourceSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Fallback Hint" sortKey="category" sort={sourceSort} onSort={(k) => setSourceSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                          <SortableTh label="Ingested" sortKey="ingested" sort={sourceSort} onSort={(k) => setSourceSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-4 py-3.5" />
                          <SortableTh label="Last Fetch" sortKey="lastFetch" sort={sourceSort} onSort={(k) => setSourceSort((p) => toggleSort(p, k, "desc"))} className="px-4 py-3.5" />
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ebeef3] text-[14.5px] text-[#4b5563]">
                        {sortedSources.map((src, idx) => (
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

          {/* ==================== SITE CONFIG: GENERAL & BRAND ==================== */}
          {view === "site-config" && (
            <div className="space-y-6">
              <div className={CARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
                  <div>
                    <h2 className="text-[17px] font-semibold text-[#111827]">
                      Brand &amp; Public Site Settings
                    </h2>
                    <p className="mt-0.5 text-[13.5px] text-[#6b7280]">
                      Controls your public portal identity, transparency banner, and AdSense placements.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={savingSettings}
                    onClick={() =>
                      handleSaveSettings({
                        siteName: settings.siteName,
                        adsenseClientId: settings.adsenseClientId,
                        showAdSlots: settings.showAdSlots,
                        showAiDisclosure: settings.showAiDisclosure,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#be1f24] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#9f191d] disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    {savingSettings ? "Saving..." : "Save Site Settings"}
                  </button>
                </div>
                <div className="grid gap-5 p-6 md:grid-cols-2">
                  <label className="block">
                    <span className="text-[14px] font-medium text-[#111827]">
                      Site Name
                    </span>
                    <input
                      type="text"
                      value={settings.siteName}
                      onChange={(e) =>
                        setSettings({ ...settings, siteName: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="text-[14px] font-medium text-[#111827]">
                      Google AdSense Client ID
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
                  <div className="space-y-2.5 text-[14px] text-[#374151] md:col-span-2">
                    <label className="flex cursor-pointer items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={settings.showAiDisclosure}
                        onChange={(e) =>
                          setSettings({ ...settings, showAiDisclosure: e.target.checked })
                        }
                        className="h-4 w-4 rounded accent-[#be1f24]"
                      />
                      Show transparency disclosure banner on articles
                    </label>
                    <label className="flex cursor-pointer items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={settings.showAdSlots}
                        onChange={(e) =>
                          setSettings({ ...settings, showAdSlots: e.target.checked })
                        }
                        className="h-4 w-4 rounded accent-[#be1f24]"
                      />
                      Display Google AdSense placement slots across public pages
                    </label>
                  </div>
                </div>
              </div>

              {/* Seasonal Snow Effect */}
              <div className={CARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                  <div>
                    <h2 className="text-[16.5px] font-semibold text-[#111827]">
                      Seasonal Snow Effect
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#6b7280]">
                      Soft layered winter snow across public pages (best in white or pale ice tones; never shown inside Admin, auto-respects reduced motion).
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Preset winter color swatches + custom picker */}
                    <div
                      className={cn(
                        "flex items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-2.5 py-1",
                        !settings.snowEffectEnabled && "opacity-50 pointer-events-none"
                      )}
                    >
                      {[
                        { label: "Frost White", hex: "#ffffff" },
                        { label: "Moonlight Ice", hex: "#dbeafe" },
                        { label: "Silver Mist", hex: "#cbd5e1" },
                        { label: "Soft Sky", hex: "#93c5fd" },
                      ].map((sw) => {
                        const active =
                          (settings.snowEffectColor ?? "#ffffff").toLowerCase() ===
                          sw.hex;
                        return (
                          <button
                            key={sw.hex}
                            type="button"
                            title={sw.label}
                            disabled={savingSettings}
                            onClick={() =>
                              handleSaveSettings({ snowEffectColor: sw.hex })
                            }
                            className={cn(
                              "h-5 w-5 rounded-full border transition",
                              active
                                ? "scale-110 border-[#111827] ring-2 ring-[#111827]/20"
                                : "border-[#cbd5e1] hover:scale-105"
                            )}
                            style={{ backgroundColor: sw.hex }}
                            aria-label={`Set snow color to ${sw.label}`}
                          />
                        );
                      })}
                      <input
                        type="color"
                        value={settings.snowEffectColor ?? "#ffffff"}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            snowEffectColor: e.target.value,
                          })
                        }
                        onBlur={(e) =>
                          handleSaveSettings({ snowEffectColor: e.target.value })
                        }
                        title="Custom snow color"
                        aria-label="Custom snow color"
                        className="ml-1 h-5 w-6 cursor-pointer rounded border border-[#cbd5e1] bg-transparent p-0"
                      />
                    </div>

                    <select
                      value={settings.snowEffectIntensity ?? "light"}
                      disabled={!settings.snowEffectEnabled || savingSettings}
                      onChange={(e) =>
                        handleSaveSettings({
                          snowEffectIntensity: e.target.value as
                            | "light"
                            | "medium"
                            | "heavy",
                        })
                      }
                      className="rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13px] font-medium text-[#111827] disabled:opacity-50"
                      aria-label="Snow intensity"
                    >
                      <option value="light">Light</option>
                      <option value="medium">Medium</option>
                      <option value="heavy">Heavy</option>
                    </select>
                    <button
                      type="button"
                      disabled={savingSettings}
                      onClick={() =>
                        handleSaveSettings({
                          snowEffectEnabled: !settings.snowEffectEnabled,
                        })
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[13px] font-semibold transition disabled:opacity-60",
                        settings.snowEffectEnabled
                          ? "bg-[#1e3a8a] text-white hover:bg-[#162d6b]"
                          : "border border-[#d1d5db] bg-white text-[#374151] hover:bg-[#f8fafc]"
                      )}
                    >
                      {settings.snowEffectEnabled ? "Snow: ON" : "Snow: OFF"}
                    </button>
                  </div>
                </div>
              </div>

              <MarketPulseSettingsCard
                settings={settings}
                onChange={setSettings}
                onSave={handleSaveSettings}
                saving={savingSettings}
                cardClass={CARD_CLASS}
              />

              {/* Homepage Top Picks Ranking Rule */}
              <div className={CARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                  <div>
                    <h2 className="text-[17px] font-semibold text-[#111827]">
                      Homepage Top Picks Rule
                    </h2>
                    <p className="mt-0.5 text-[13.5px] text-[#6b7280]">
                      Choose how the 4 featured cards in the homepage{" "}
                      <span className="font-medium text-[#111827]">Top Picks</span> band are selected.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#daf3e4] px-3 py-1 text-[12px] font-medium text-[#15803d]">
                    <Star className="h-3.5 w-3.5" />
                    Auto-saved in DB
                  </span>
                </div>
                <div className="space-y-5 p-6">
                  <div className="grid gap-3 md:grid-cols-3">
                    {(
                      [
                        {
                          mode: "most_visited",
                          title: "Most Visited",
                          desc: "Ranks articles by real pageviews from your visitor analytics (backfills with trending/latest if fewer than 4).",
                        },
                        {
                          mode: "trending",
                          title: "Trending",
                          desc: "Shows published stories flagged as trending by the pipeline or editors.",
                        },
                        {
                          mode: "latest",
                          title: "Latest",
                          desc: "Always displays the 4 newest published articles (excluding hero lead).",
                        },
                      ] as const
                    ).map((opt) => {
                      const active =
                        (settings.topPicksRule?.mode ?? "most_visited") === opt.mode;
                      return (
                        <button
                          key={opt.mode}
                          type="button"
                          onClick={() =>
                            handleSaveSettings({
                              topPicksRule: {
                                mode: opt.mode,
                                days: settings.topPicksRule?.days ?? 7,
                              },
                            })
                          }
                          className={cn(
                            "flex flex-col items-start gap-1.5 rounded-lg border p-4 text-left transition",
                            active
                              ? "border-[#be1f24] bg-red-50/60"
                              : "border-[#ebeef3] bg-white hover:bg-[#f8fafc]"
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-[14.5px] font-semibold text-[#111827]">
                              {opt.title}
                            </span>
                            {active && (
                              <span className="rounded-full bg-[#be1f24] px-2 py-0.5 text-[10.5px] font-bold text-white">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-[12.5px] leading-relaxed text-[#4b5563]">
                            {opt.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {(settings.topPicksRule?.mode ?? "most_visited") === "most_visited" && (
                    <div>
                      <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                        Most Visited Time Window
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            [1, "Last 24 Hours"],
                            [7, "Last 7 Days"],
                            [30, "Last 30 Days"],
                            [0, "All Time"],
                          ] as const
                        ).map(([days, label]) => {
                          const active = (settings.topPicksRule?.days ?? 7) === days;
                          return (
                            <button
                              key={days}
                              type="button"
                              onClick={() =>
                                handleSaveSettings({
                                  topPicksRule: { mode: "most_visited", days },
                                })
                              }
                              className={cn(
                                "rounded-lg border px-3.5 py-2 text-[13px] font-medium transition",
                                active
                                  ? "border-[#1e3a8a] bg-[#1e3a8a] text-white"
                                  : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#1e3a8a]"
                              )}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================== SITE CONFIG: PUBLISHING & AI RULES ==================== */}
          {view === "settings" && (() => {
            const genMode = settings.pipelineGenerationMode ?? "trending_only";
            const pubMode = settings.publishingMode;
            const isFetchOnly = genMode === "fetch_only";
            const bypassTrending = Boolean(settings.autoPublishTrendingAlways);
            const showBypass = !isFetchOnly && pubMode !== "auto_publish";
            const allBypassed =
              isFetchOnly ||
              pubMode === "auto_publish" ||
              (genMode === "trending_only" && bypassTrending);
            const partialBypassed =
              !allBypassed && bypassTrending && genMode === "all";

            const GEN_OPTIONS: Array<{
              value: "trending_only" | "all" | "fetch_only";
              title: string;
              badge: string;
              desc: string;
            }> = [
              {
                value: "trending_only",
                title: "Trending Only",
                badge: "Saves AI",
                desc: "Only writes articles matching live SerpApi / Google Trends finance keywords.",
              },
              {
                value: "all",
                title: "All Stories",
                badge: "High Volume",
                desc: "Writes both trending and regular feed stories (trending prioritized first).",
              },
              {
                value: "fetch_only",
                title: "Fetch Only",
                badge: "0 AI Tokens",
                desc: "Collects RSS headlines into Fetched Feeds only. You generate manually.",
              },
            ];

            return (
              <div className="space-y-5">
                {/* Quick Save Strip */}
                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#daf3e4] px-3 py-1 text-[12px] font-medium text-[#15803d]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Steps 1 &amp; 2 auto-save
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSaveSettings()}
                    disabled={savingSettings}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1e3a8a] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#162d6b] disabled:opacity-60"
                  >
                    {savingSettings ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4" />
                    )}
                    Save Limits &amp; Prompts
                  </button>
                </div>

                {/* UNIFIED CARD: Step 1 -> Step 2 -> Live Active Rule Summary */}
                <div className={cn(CARD_CLASS, "overflow-hidden")}>
                  {/* Step 1: What to Generate */}
                  <div className="border-b border-[#ebeef3] p-6">
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#be1f24]">
                          Step 1
                        </div>
                        <h2 className="text-[16px] font-semibold text-[#111827]">
                          Which fetched stories should AI generate?
                        </h2>
                      </div>
                      <span className="text-[12px] text-[#6b7280]">
                        Auto-saves on click
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      {GEN_OPTIONS.map((opt) => {
                        const selected = genMode === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              handleSaveSettings({ pipelineGenerationMode: opt.value })
                            }
                            className={cn(
                              "flex flex-col items-start gap-1.5 rounded-lg border p-4 text-left transition",
                              selected
                                ? "border-[#be1f24] bg-[#fef2f2]"
                                : "border-[#ebeef3] bg-white hover:bg-[#f8fafc]"
                            )}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="text-[14px] font-semibold text-[#111827]">
                                {opt.title}
                              </span>
                              <span
                                className={cn(
                                  "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                                  selected
                                    ? "bg-[#be1f24] text-white"
                                    : "bg-[#f1f5f9] text-[#4b5563]"
                                )}
                              >
                                {opt.badge}
                              </span>
                            </div>
                            <p className="text-[12.5px] leading-relaxed text-[#4b5563]">
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: What Happens After Generating */}
                  <div
                    className={cn(
                      "border-b border-[#ebeef3] p-6 transition",
                      isFetchOnly && "pointer-events-none opacity-45"
                    )}
                  >
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                          Step 2
                        </div>
                        <h2 className="text-[16px] font-semibold text-[#111827]">
                          What happens after an article is generated?
                        </h2>
                      </div>
                      <span className="text-[12px] text-[#6b7280]">
                        {isFetchOnly
                          ? "Not used in Fetch Only mode"
                          : "Auto-saves on click"}
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      {MODE_OPTIONS.map((opt) => {
                        const selected = pubMode === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              handleSaveSettings({ publishingMode: opt.value })
                            }
                            className={cn(
                              "flex flex-col items-start gap-1.5 rounded-lg border p-4 text-left transition",
                              selected
                                ? "border-[#1e3a8a] bg-[#eff6ff]"
                                : "border-[#ebeef3] bg-white hover:bg-[#f8faff]"
                            )}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="text-[14px] font-semibold text-[#111827]">
                                {opt.title}
                              </span>
                              <span
                                className={cn(
                                  "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                                  selected
                                    ? "bg-[#1e3a8a] text-white"
                                    : "bg-[#f1f5f9] text-[#4b5563]"
                                )}
                              >
                                {opt.badge}
                              </span>
                            </div>
                            <p className="text-[12.5px] leading-relaxed text-[#4b5563]">
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Smart bypass toggle — shown ONLY when it actually changes behavior */}
                    {showBypass && (
                      <div className="mt-4 rounded-lg border border-[#fde68a] bg-[#fffbeb] px-4 py-3">
                        <label className="flex cursor-pointer items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={bypassTrending}
                            onChange={(e) =>
                              handleSaveSettings({
                                autoPublishTrendingAlways: e.target.checked,
                              })
                            }
                            className="mt-0.5 h-4 w-4 rounded accent-[#be1f24]"
                          />
                          <span className="text-[12.5px] leading-relaxed text-[#78350f]">
                            <strong className="block text-[13.5px] text-[#111827]">
                              Always auto-publish trending topics (bypass quality gate)
                            </strong>
                            {genMode === "trending_only"
                              ? "With Trending Only selected, every generated story goes straight to live — never stuck in Draft or Flagged."
                              : "Regular non-trending stories still follow your rule above, while Trending stories go live immediately."}
                          </span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Live Plain-English Summary Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#f8fafc] px-6 py-3.5 text-[13px] text-[#1f2937]">
                    <div>
                      <span className="mr-2 rounded bg-[#111827] px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white">
                        Active Rule
                      </span>
                      {isFetchOnly ? (
                        <>
                          Every <strong>{settings.pollingIntervalMinutes} min</strong>, fetch RSS feeds into{" "}
                          <strong>Fetched Feeds</strong> (0 AI articles generated).
                        </>
                      ) : (
                        <>
                          Every <strong>{settings.pollingIntervalMinutes} min</strong>, generate{" "}
                          <strong>
                            {genMode === "trending_only"
                              ? `Trending Only (score ≥ ${settings.minTrendingScoreForAuto ?? 40})`
                              : "All Stories (trending first)"}
                          </strong>{" "}
                          (max <strong>{settings.maxArticlesPerRun}</strong>/run,{" "}
                          <strong>{settings.maxArticlesPerDay ?? 15}</strong>/day) →{" "}
                          <strong>
                            {pubMode === "auto_publish"
                              ? "publish live immediately"
                              : genMode === "trending_only" && bypassTrending
                              ? "publish live immediately (bypassing Quality Gate)"
                              : pubMode === "auto_publish_gated"
                              ? bypassTrending
                                ? "publish Trending immediately; Quality Gate non-trending"
                                : "Quality Gate all stories (risky → Flagged)"
                              : bypassTrending
                              ? "publish Trending immediately; hold non-trending in Draft"
                              : "hold all stories in Draft Queue"}
                          </strong>
                          .
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* DAILY 2-COLUMN GRID: Schedule/Limits + Smart Quality Gate */}
                <div className="grid gap-5 xl:grid-cols-2">
                  <div className={CARD_CLASS}>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                      <h2 className="text-[16px] font-semibold text-[#111827]">
                        Schedule, Limits &amp; Trends
                      </h2>
                      <span className="text-[12px] text-[#6b7280]">
                        Click Save above
                      </span>
                    </div>
                    <div className="grid gap-4 p-6 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[13.5px] font-medium text-[#111827]">
                          Pipeline Interval (min)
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
                        <span className="mt-1 block text-[11.5px] text-[#6b7280]">
                          Matches cron-job.org (e.g. 15 / 30 / 60).
                        </span>
                      </label>

                      <label className="block">
                        <span className="text-[13.5px] font-medium text-[#111827]">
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
                        <span className="mt-1 block text-[11.5px] text-[#047857]">
                          Keep 1–2 for safe 60s Vercel cron runs.
                        </span>
                      </label>

                      <label className="block">
                        <span className="text-[13.5px] font-medium text-[#111827]">
                          Max Articles / Day
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={100}
                          value={settings.maxArticlesPerDay ?? 15}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              maxArticlesPerDay: Number(e.target.value) || 15,
                            })
                          }
                          className={cn(INPUT_CLASS, "tabular-nums")}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[13.5px] font-medium text-[#111827]">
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
                        <span className="text-[13.5px] font-medium text-[#111827]">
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
                          <option value="IN">India Only (IN) — ~144/mo</option>
                          <option value="IN_US">India + US — cached</option>
                          <option value="US">US Only (US) — ~144/mo</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[13.5px] font-medium text-[#111827]">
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
                    </div>
                  </div>

                  {/* Smart Originality & Quality Gate Card */}
                  <div
                    className={cn(
                      CARD_CLASS,
                      "overflow-hidden transition",
                      (isFetchOnly || allBypassed) && "opacity-60"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
                      <h2 className="text-[16px] font-semibold text-[#111827]">
                        Originality &amp; Quality Gate
                      </h2>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          isFetchOnly
                            ? "bg-[#f1f5f9] text-[#64748b]"
                            : allBypassed
                            ? "bg-[#fef3c7] text-[#92400e]"
                            : partialBypassed
                            ? "bg-[#dbeafe] text-[#1e3a8a]"
                            : "bg-[#dcfce7] text-[#15803d]"
                        )}
                      >
                        {isFetchOnly
                          ? "Inactive"
                          : allBypassed
                          ? "Bypassed"
                          : partialBypassed
                          ? "Non-Trending Only"
                          : "Active"}
                      </span>
                    </div>

                    {isFetchOnly ? (
                      <div className="border-b border-[#e5e7eb] bg-[#f8fafc] px-6 py-2.5 text-[12.5px] text-[#4b5563]">
                        Inactive — Fetch Only does not generate articles.
                      </div>
                    ) : allBypassed ? (
                      <div className="border-b border-[#fde68a] bg-[#fffbeb] px-6 py-2.5 text-[12.5px] text-[#92400e]">
                        {pubMode === "auto_publish"
                          ? "Bypassed — Auto-Publish (Direct) publishes every generated story immediately."
                          : "Bypassed — Trending Only + Always Auto-Publish Trending sends all generated stories straight to live."}
                      </div>
                    ) : partialBypassed ? (
                      <div className="border-b border-[#dbeafe] bg-[#eff6ff] px-6 py-2.5 text-[12.5px] text-[#1e3a8a]">
                        Applies to regular (non-trending) stories only. Trending stories always bypass and go live.
                      </div>
                    ) : null}

                    <div className="space-y-4 p-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-[13.5px] font-medium text-[#111827]">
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
                          <span className="text-[13.5px] font-medium text-[#111827]">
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
                          <span className="text-[13.5px] font-medium text-[#111827]">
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
                          <span className="text-[13.5px] font-medium text-[#111827]">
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

                        <label className="block sm:col-span-2">
                          <span className="text-[13.5px] font-medium text-[#111827]">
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
                      </div>

                      <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-[#374151]">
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
                          className="h-4 w-4 rounded accent-[#1e3a8a]"
                        />
                        Require 2+ sources OR 1 primary filing to pass quality gate
                      </label>
                    </div>
                  </div>
                </div>

                {/* COLLAPSIBLE ADVANCED: AI Providers, Storage Cleanup & Prompts */}
                <div className={cn(CARD_CLASS, "overflow-hidden")}>
                  <button
                    type="button"
                    onClick={() => setShowAdvancedRules((v) => !v)}
                    className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition hover:bg-[#f8fafc]"
                  >
                    <div>
                      <div className="text-[15px] font-semibold text-[#111827]">
                        AI Providers, Storage Cleanup &amp; Custom Prompts
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-[#6b7280]">
                        Text/image model defaults, retention cleanup, and PostgreSQL prompts — collapsed to keep daily publishing clean.
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#374151]">
                      {showAdvancedRules ? "Collapse" : "Expand"}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform",
                          showAdvancedRules && "rotate-180"
                        )}
                      />
                    </span>
                  </button>

                  {showAdvancedRules && (
                    <div className="space-y-6 border-t border-[#ebeef3] p-6">
                      {/* Providers & Retention */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-[14.5px] font-semibold text-[#111827]">
                            AI Providers &amp; Retention
                          </h3>
                          <button
                            type="button"
                            onClick={() => {
                              setLlmSection("add");
                              navigateTo("llm");
                            }}
                            className="text-[13px] font-medium text-[#1e3a8a] hover:underline"
                          >
                            Manage Saved Models ›
                          </button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <label className="block">
                            <span className="text-[13.5px] font-medium text-[#111827]">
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
                            <span className="text-[13.5px] font-medium text-[#111827]">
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
                            <span className="text-[13.5px] font-medium text-[#111827]">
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
                                    .map((k) => [`${k.provider}::${k.model}`, k])
                                ).entries()
                              ).map(([value, k]) => (
                                <option key={value} value={value}>
                                  {k.model} ({k.provider} · {k.label} · Priority {k.priority})
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="block">
                            <span className="text-[13.5px] font-medium text-[#111827]">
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
                            <span className="text-[13.5px] font-medium text-[#111827]">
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

                        <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-[#374151]">
                          <input
                            type="checkbox"
                            checked={settings.enableAiImages}
                            onChange={(e) =>
                              setSettings({
                                ...settings,
                                enableAiImages: e.target.checked,
                              })
                            }
                            className="h-4 w-4 rounded accent-[#1e3a8a]"
                          />
                          Enable AI Cover Image Generation (falls back to editorial SVG)
                        </label>
                      </div>

                      {/* Prompts */}
                      <div className="space-y-5 border-t border-[#ebeef3] pt-5">
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold text-[#111827]">
                              1. Editorial Synthesis System Prompt
                            </span>
                            <span className="text-[12px] text-[#6b7280]">
                              Overridden per key if Custom System Prompt is set
                            </span>
                          </div>
                          <textarea
                            rows={6}
                            value={settings.editorialSystemPrompt}
                            onChange={(e) =>
                              setSettings({
                                ...settings,
                                editorialSystemPrompt: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-[#d1d5db] p-4 text-[13.5px] leading-relaxed text-[#111827] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
                          />
                        </div>

                        <div>
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold text-[#111827]">
                              2. Article User Prompt Template
                            </span>
                            <div className="flex flex-wrap items-center gap-2 text-[12px]">
                              <code className="rounded bg-[#f5f6fa] px-2 py-0.5 text-[#1e3a8a]">
                                {"{{category}}"}
                              </code>
                              <code className="rounded bg-[#f5f6fa] px-2 py-0.5 text-[#1e3a8a]">
                                {"{{encodedCategory}}"}
                              </code>
                              <code className="rounded bg-[#f5f6fa] px-2 py-0.5 text-[#1e3a8a]">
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
                                className="font-medium text-[#1e3a8a] hover:underline"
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
                            className="w-full rounded-lg border border-[#d1d5db] p-4 text-[13.5px] leading-relaxed text-[#111827] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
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
                              className="text-[12.5px] font-medium text-[#1e3a8a] hover:underline"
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
                            className="w-full rounded-lg border border-[#d1d5db] p-3.5 text-[13.5px] leading-relaxed text-[#111827] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ebeef3] pt-4">
                          <div className="text-[13.5px] text-[#6b7280]">
                            Cron endpoint:{" "}
                            <span className="rounded bg-[#f5f6fa] px-2 py-1 text-[13px] font-medium text-[#111827]">
                              POST /api/cron/run
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSaveSettings()}
                            disabled={savingSettings}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#1e3a8a] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#162d6b] disabled:opacity-60"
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
                  )}
                </div>
              </div>
            );
          })()}

          {/* ==================== ADMIN SETTINGS: API KEYS & INTEGRATIONS ==================== */}
          {view === "secrets" && (
            <AdminIntegrationsPanel
              secretsStatus={secretsStatus}
              savingSecretKey={savingSecretKey}
              onSaveSecret={handleSaveSecret}
              onOpenLlmPool={() => {
                setLlmSection("pool");
                navigateTo("llm");
              }}
            />
          )}

          {/* ==================== ADMIN SETTINGS: SECURITY & 2FA ==================== */}
          {view === "security" && (
            <div className="max-w-4xl space-y-6">
              <AdminSecurityCard onToast={showToast} />
            </div>
          )}

          {/* ==================== PIPELINE RUN LOGS ==================== */}
          {view === "logs" && (
            <div className="space-y-4">
              {/* Trending Keywords + Manual Refetch + Custom Keyword Injection */}
              <div className={cn(CARD_CLASS, "p-5")}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-[15px] font-semibold text-[#111827]">
                      <Flame className="h-4 w-4 text-[#ea580c]" />
                      Trending Keywords
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-[#6b7280]">
                      {trendingInfo ? (
                        <>
                          Source:{" "}
                          <strong className="text-[#374151]">
                            {trendingInfo.source === "serpapi"
                              ? "SerpApi Finance"
                              : "Free Google Trends RSS"}
                          </strong>{" "}
                          ({trendingInfo.geo}) · {trendingInfo.keywordCount} keyword(s) · Updated{" "}
                          {formatRelativeTime(trendingInfo.fetchedAt)}
                        </>
                      ) : (
                        "No cached keywords yet. Click Refetch Keywords to pull live finance trends."
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleRefetchTrending()}
                    disabled={refetchingTrends}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[13px] font-medium text-[#111827] transition hover:bg-[#f5f6fa] disabled:opacity-60"
                  >
                    <RefreshCw
                      className={cn("h-3.5 w-3.5", refetchingTrends && "animate-spin")}
                    />
                    {refetchingTrends ? "Refetching..." : "Refetch Keywords"}
                  </button>
                </div>

                {/* Keyword Chips */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {((trendingInfo?.keywords?.length
                    ? trendingInfo.keywords.map((k) => k.query)
                    : trendingInfo?.topKeywords) ?? []
                  ).length > 0 ? (
                    (trendingInfo?.keywords?.length
                      ? trendingInfo.keywords
                      : (trendingInfo?.topKeywords ?? []).map((q) => ({
                          query: q,
                          searchVolume: null,
                        }))
                    ).map((kw, i) => (
                      <button
                        key={`${kw.query}-${i}`}
                        type="button"
                        onClick={() =>
                          setCustomKeywordsInput((prev) => {
                            const existing = prev
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean);
                            if (
                              existing.some(
                                (x) => x.toLowerCase() === kw.query.toLowerCase()
                              )
                            ) {
                              return prev;
                            }
                            return [...existing, kw.query].join(", ");
                          })
                        }
                        title="Click to add to custom keywords below"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#fed7aa] bg-[#fff7ed] px-3 py-1 text-[12.5px] font-medium text-[#9a3412] transition hover:bg-[#ffedd5]"
                      >
                        <span>#{kw.query}</span>
                        {kw.searchVolume ? (
                          <span className="font-mono text-[10.5px] text-[#c2410c]">
                            {kw.searchVolume >= 1000
                              ? `${Math.round(kw.searchVolume / 1000)}K+`
                              : kw.searchVolume}
                          </span>
                        ) : null}
                      </button>
                    ))
                  ) : (
                    <span className="text-[13px] text-[#9ca3af]">
                      No keywords loaded yet.
                    </span>
                  )}
                </div>

                {/* Custom Keyword Injection for Next Run */}
                <div className="mt-4 flex flex-col gap-2.5 border-t border-[#ebeef3] pt-4 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={customKeywordsInput}
                    onChange={(e) => setCustomKeywordsInput(e.target.value)}
                    placeholder="Inject custom keywords (comma-separated, e.g. RBI policy, TCS Q3, gold crash)"
                    className="flex-1 rounded-lg border border-[#d1d5db] bg-[#f8fafc] px-3.5 py-2 text-[13.5px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:bg-white focus:outline-none"
                  />
                  {customKeywordsInput.trim() && (
                    <button
                      type="button"
                      onClick={() => setCustomKeywordsInput("")}
                      className="rounded-lg border border-[#e5e7eb] px-3 py-2 text-[12.5px] font-medium text-[#6b7280] hover:bg-[#f5f6fa]"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleRunPipeline()}
                    disabled={isPipelineActive}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#3b6ee8] disabled:opacity-60"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {isPipelineActive
                      ? "Running..."
                      : customKeywordsInput.trim()
                      ? "Run with Keywords"
                      : "Run Pipeline"}
                  </button>
                </div>
              </div>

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
                      {!liveProgress.running && logs[0] && (
                        <button
                          type="button"
                          onClick={() => openRunInFetched(logs[0])}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#16a34a] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#15803d]"
                        >
                          View Fetched ({logs[0].newItems}) ›
                        </button>
                      )}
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
                      <div className="flex flex-wrap items-center gap-3 text-[14px] font-medium tabular-nums text-[#4b5563]">
                        <span>Src: {log.sourcesChecked}</span>
                        <span>Fetched: {log.itemsFetched}</span>
                        <button
                          type="button"
                          onClick={() => openRunInFetched(log)}
                          className="rounded-md bg-[#eff6ff] px-2.5 py-0.5 font-semibold text-[#1d4ed8] transition hover:bg-[#dbeafe]"
                          title="Open articles fetched in this run"
                        >
                          New: {log.newItems} ›
                        </button>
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

      {/* Floating AI Studio (auto-detects Article vs Page intent) */}
      <AdminAiFab
        authHeaders={authHeaders}
        onError={(msg) => showToast("err", msg)}
        onCreatedArticle={(created, providerUsed) => {
          setArticles((prev) => [created, ...prev]);
          setEditingPage(undefined);
          setView("articles");
          setEditingArticle(created);
          showToast(
            "ok",
            `AI created draft article "${created.title}" (${providerUsed}).`
          );
        }}
        onCreatedPage={(created, providerUsed) => {
          setSitePages((prev) => [created, ...prev]);
          setEditingArticle(undefined);
          setView("pages");
          setEditingPage(created);
          showToast(
            "ok",
            `AI created draft page "${created.title}" (${providerUsed}).`
          );
        }}
      />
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
