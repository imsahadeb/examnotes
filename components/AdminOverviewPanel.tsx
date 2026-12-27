"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  SortableTh,
  compareValues,
  parseDateMs,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import { getArticlePath } from "@/lib/routes";
import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  FileCheck2,
  Image as ImageIcon,
  LineChart,
  Play,
  Plus,
  Rss,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import type {
  AppSecretsStatus,
  Article,
  NewsSource,
  PipelineRunLog,
} from "@/lib/types";
import { cn, formatRelativeTime } from "@/lib/utils";

export interface OverviewEnvFlags {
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

interface AdminOverviewPanelProps {
  articles: Article[];
  authorsCount: number;
  sources: NewsSource[];
  logs: PipelineRunLog[];
  envFlags: OverviewEnvFlags | null;
  secretsStatus: AppSecretsStatus | null;
  isPipelineActive: boolean;
  onRunPipeline: () => void;
  onNavigate: (
    target:
      | "articles"
      | "authors"
      | "sources"
      | "logs"
      | "llm"
      | "integrations"
      | "security"
      | "site-config"
      | "automation"
      | "new-article",
    filter?: "all" | "published" | "draft" | "flagged"
  ) => void;
}

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";

export function AdminOverviewPanel({
  articles,
  authorsCount,
  sources,
  logs,
  envFlags,
  secretsStatus,
  isPipelineActive,
  onRunPipeline,
  onNavigate,
}: AdminOverviewPanelProps) {
  const publishedCount = useMemo(
    () => articles.filter((a) => a.status === "published").length,
    [articles]
  );
  const draftCount = useMemo(
    () => articles.filter((a) => a.status === "draft").length,
    [articles]
  );
  const flaggedCount = useMemo(
    () => articles.filter((a) => a.status === "flagged").length,
    [articles]
  );
  const enabledSourcesCount = useMemo(
    () => sources.filter((s) => s.enabled).length,
    [sources]
  );
  const avgOriginality = useMemo(() => {
    const scored = articles.filter(
      (a) => typeof a.quality?.originalityScore === "number"
    );
    if (scored.length === 0) return 100;
    const sum = scored.reduce(
      (acc, a) => acc + (a.quality?.originalityScore ?? 0),
      0
    );
    return Math.round(sum / scored.length);
  }, [articles]);

  // 14-day publishing activity (grouped by YYYY-MM-DD)
  const dailyActivity = useMemo(() => {
    const days: Array<{ key: string; label: string; count: number }> = [];
    const now = new Date();
    const map = new Map<string, number>();

    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      days.push({ key, label, count: 0 });
      map.set(key, 0);
    }

    for (const a of articles) {
      if (a.status !== "published") continue;
      const key = (a.publishedAt ?? a.createdAt).slice(0, 10);
      if (map.has(key)) {
        map.set(key, (map.get(key) ?? 0) + 1);
      }
    }

    const filled = days.map((d) => ({ ...d, count: map.get(d.key) ?? 0 }));
    const max = Math.max(1, ...filled.map((d) => d.count));
    return { items: filled, max, total: filled.reduce((s, d) => s + d.count, 0) };
  }, [articles]);

  // Category distribution
  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of articles) {
      if (a.status !== "published") continue;
      counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
    }
    const entries = Array.from(counts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
    const total = Math.max(1, publishedCount);
    return entries.map((e) => ({
      ...e,
      pct: Math.round((e.count / total) * 100),
    }));
  }, [articles, publishedCount]);

  const [recentSort, setRecentSort] = useState<SortState | null>(null);

  const recentArticles = useMemo(() => {
    const base = [...articles]
      .sort((a, b) =>
        (b.publishedAt ?? b.createdAt).localeCompare(a.publishedAt ?? a.createdAt)
      )
      .slice(0, 6);
    if (!recentSort) return base;
    const { key, dir } = recentSort;
    return base.sort((a, b) => {
      if (key === "title") return compareValues(a.title, b.title, dir);
      if (key === "category") return compareValues(a.category, b.category, dir);
      if (key === "status") return compareValues(a.status, b.status, dir);
      if (key === "updated") return compareValues(parseDateMs(a.publishedAt ?? a.createdAt), parseDateMs(b.publishedAt ?? b.createdAt), dir);
      return 0;
    });
  }, [articles, recentSort]);

  const catColors = [
    "bg-[#be1f24]",
    "bg-[#1e3a8a]",
    "bg-[#047857]",
    "bg-[#d97706]",
    "bg-[#4f46e5]",
    "bg-[#0284c7]",
    "bg-[#64748b]",
  ];

  const latestLog = logs[0];

  return (
    <div className="space-y-6">
      {/* Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ebeef3] bg-white px-5 py-3.5 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
        <div className="text-[13.5px] text-[#4b5563]">
          <span className="font-semibold text-[#111827]">InvestingRadar Newsroom</span>{" "}
          · Live analytics, content throughput, and system readiness.
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("new-article")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#171725] px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-[#2a2a42]"
          >
            <Plus className="h-3.5 w-3.5" />
            New Article
          </button>
          <button
            type="button"
            onClick={() => onNavigate("articles", "draft")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[13px] font-medium text-[#111827] transition hover:bg-[#f8fafc]"
          >
            <Clock className="h-3.5 w-3.5 text-[#487fff]" />
            Review Drafts ({draftCount})
          </button>
          <button
            type="button"
            onClick={onRunPipeline}
            disabled={isPipelineActive}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#be1f24] px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-[#9f191d] disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            {isPipelineActive ? "Pipeline Running..." : "Run Pipeline"}
          </button>
        </div>
      </div>

      {/* 6 Clickable KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiTile
          label="Published Live"
          value={publishedCount}
          hint="Visible to readers"
          icon={<FileCheck2 className="h-4 w-4 text-[#047857]" />}
          iconBg="bg-[#daf3e4]"
          onClick={() => onNavigate("articles", "published")}
        />
        <KpiTile
          label="Draft Queue"
          value={draftCount}
          hint="Awaiting review"
          icon={<Clock className="h-4 w-4 text-[#1e3a8a]" />}
          iconBg="bg-[#e8f0ff]"
          onClick={() => onNavigate("articles", "draft")}
        />
        <KpiTile
          label="Flagged"
          value={flaggedCount}
          hint="Quality gate hold"
          icon={<AlertTriangle className="h-4 w-4 text-[#d97706]" />}
          iconBg="bg-[#fff4d6]"
          onClick={() => onNavigate("articles", "flagged")}
        />
        <KpiTile
          label="Active Sources"
          value={`${enabledSourcesCount}/${sources.length}`}
          hint="RSS, SEC & APIs"
          icon={<Rss className="h-4 w-4 text-[#1e3a8a]" />}
          iconBg="bg-[#e8f0ff]"
          onClick={() => onNavigate("sources")}
        />
        <KpiTile
          label="Avg Originality"
          value={`${avgOriginality}%`}
          hint="5-gram check"
          icon={<ShieldCheck className="h-4 w-4 text-[#047857]" />}
          iconBg="bg-[#daf3e4]"
          onClick={() => onNavigate("articles", "all")}
        />
        <KpiTile
          label="Authors"
          value={authorsCount}
          hint="Active reporters"
          icon={<Users className="h-4 w-4 text-[#be1f24]" />}
          iconBg="bg-red-50"
          onClick={() => onNavigate("authors")}
        />
      </div>

      {/* Analytics Row: 14-Day Publishing Activity + Category Breakdown */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className={cn(CARD_CLASS, "xl:col-span-8")}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
            <div>
              <h2 className="text-[16px] font-semibold text-[#111827]">
                Publishing Activity (Last 14 Days)
              </h2>
              <p className="mt-0.5 text-[13px] text-[#6b7280]">
                {dailyActivity.total} articles published across the past two weeks.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("articles", "published")}
              className="text-[13px] font-medium text-[#1e3a8a] hover:underline"
            >
              All Articles ›
            </button>
          </div>
          <div className="px-6 py-5">
            <div className="flex h-[180px] items-end gap-2">
              {dailyActivity.items.map((day, idx) => {
                const heightPct =
                  day.count === 0 ? 4 : Math.max(10, Math.round((day.count / dailyActivity.max) * 100));
                return (
                  <div
                    key={day.key}
                    className="group flex flex-1 flex-col items-center justify-end gap-1.5"
                    title={`${day.label}: ${day.count} published`}
                  >
                    <span className="font-mono text-[10.5px] font-semibold text-[#4b5563] opacity-0 transition group-hover:opacity-100">
                      {day.count}
                    </span>
                    <div className="flex h-[136px] w-full items-end">
                      <div
                        className={cn(
                          "w-full rounded-t-[4px] transition-all",
                          day.count > 0
                            ? "bg-[#1e3a8a] group-hover:bg-[#be1f24]"
                            : "bg-[#f1f5f9]"
                        )}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span
                      className={cn(
                        "whitespace-nowrap text-[10px] text-[#6b7280]",
                        idx % 2 === 1 && "hidden sm:inline"
                      )}
                    >
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={cn(CARD_CLASS, "xl:col-span-4")}>
          <div className="border-b border-[#ebeef3] px-6 py-4">
            <h2 className="text-[16px] font-semibold text-[#111827]">
              Category Breakdown
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6b7280]">
              Share of live published coverage.
            </p>
          </div>
          <div className="space-y-3.5 p-6">
            {categoryBreakdown.length === 0 ? (
              <div className="py-8 text-center text-[13px] text-[#6b7280]">
                No published articles yet.
              </div>
            ) : (
              categoryBreakdown.map((item, idx) => (
                <div key={item.category}>
                  <div className="mb-1 flex items-center justify-between text-[13px]">
                    <span className="font-medium text-[#111827]">
                      {item.category}
                    </span>
                    <span className="font-mono text-[12px] text-[#6b7280]">
                      {item.count} ({item.pct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#f1f5f9]">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        catColors[idx % catColors.length]
                      )}
                      style={{ width: `${Math.max(item.pct, 3)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Articles + Live System Health */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className={cn(CARD_CLASS, "xl:col-span-7")}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
            <div>
              <h2 className="text-[16px] font-semibold text-[#111827]">
                Recent Articles
              </h2>
              <p className="mt-0.5 text-[13px] text-[#6b7280]">
                Latest stories across all statuses.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("articles", "all")}
              className="text-[13px] font-medium text-[#1e3a8a] hover:underline"
            >
              Manage All ›
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b border-[#ebeef3] bg-[#f8fafc] text-[12px] font-semibold uppercase tracking-wide text-[#6b7280]">
                  <SortableTh label="Title" sortKey="title" sort={recentSort} onSort={(k) => setRecentSort((p) => toggleSort(p, k, "asc"))} className="px-6 py-2.5" />
                  <SortableTh label="Category" sortKey="category" sort={recentSort} onSort={(k) => setRecentSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                  <SortableTh label="Status" sortKey="status" sort={recentSort} onSort={(k) => setRecentSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                  <SortableTh label="Updated" sortKey="updated" sort={recentSort} onSort={(k) => setRecentSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-6 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebeef3] text-[13.5px]">
                {recentArticles.map((art) => (
                  <tr key={art.id} className="hover:bg-[#f8fafc]">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <span className="max-w-[290px] truncate font-medium text-[#111827]">
                          {art.title}
                        </span>
                        {art.status === "published" && (
                          <Link
                            href={getArticlePath(art.category, art.slug)}
                            target="_blank"
                            className="shrink-0 text-[#9ca3af] hover:text-[#be1f24]"
                            aria-label="Open live article"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                      <div className="text-[11.5px] text-[#6b7280]">
                        {art.authorLabel || "InvestingRadar Desk"}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-[12.5px] font-medium text-[#1e3a8a]">
                      {art.category}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold capitalize",
                          art.status === "published"
                            ? "bg-[#daf3e4] text-[#047857]"
                            : art.status === "draft"
                            ? "bg-[#e8f0ff] text-[#1e3a8a]"
                            : art.status === "flagged"
                            ? "bg-[#fff4d6] text-[#b45309]"
                            : "bg-[#ffe2e5] text-[#dc2626]"
                        )}
                      >
                        {art.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-right font-mono text-[12px] text-[#6b7280]">
                      {formatRelativeTime(art.publishedAt ?? art.createdAt)}
                    </td>
                  </tr>
                ))}
                {recentArticles.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-8 text-center text-[13px] text-[#6b7280]"
                    >
                      No articles yet. Click <strong>New Article</strong> or{" "}
                      <strong>Run Pipeline</strong>.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className={cn(CARD_CLASS, "xl:col-span-5")}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-6 py-4">
            <div>
              <h2 className="text-[16px] font-semibold text-[#111827]">
                System Health &amp; Security
              </h2>
              <p className="mt-0.5 text-[13px] text-[#6b7280]">
                Read-only operational status.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("integrations")}
              className="text-[13px] font-medium text-[#1e3a8a] hover:underline"
            >
              Manage Keys ›
            </button>
          </div>
          <div className="divide-y divide-[#ebeef3] px-6 py-1 text-[13.5px]">
            <HealthRow
              icon={<Database className="h-4 w-4 text-[#047857]" />}
              iconBg="bg-[#daf3e4]"
              label="PostgreSQL"
              detail={
                envFlags?.dbConnected
                  ? "Connected & encrypted"
                  : envFlags?.dbError ?? "Check DATABASE_URL"
              }
              ok={Boolean(envFlags?.dbConnected)}
              okText="Online"
              warnText="Offline"
            />
            <HealthRow
              icon={
                envFlags?.adminTotpEnabled ? (
                  <ShieldCheck className="h-4 w-4 text-[#047857]" />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-[#d97706]" />
                )
              }
              iconBg={envFlags?.adminTotpEnabled ? "bg-[#daf3e4]" : "bg-[#fff4d6]"}
              label="Admin Security & 2FA"
              detail={
                envFlags?.adminTotpEnabled
                  ? "Password + TOTP 2FA active"
                  : envFlags?.adminPasswordConfigured
                  ? "Password active — enable 2FA"
                  : "Complete one-time setup"
              }
              ok={Boolean(envFlags?.adminTotpEnabled)}
              okText="2FA Active"
              warnText={envFlags?.adminPasswordConfigured ? "No 2FA" : "Setup Needed"}
              onClick={() => onNavigate("security")}
            />
            <HealthRow
              icon={<Cpu className="h-4 w-4 text-[#1e3a8a]" />}
              iconBg="bg-[#e8f0ff]"
              label="Text LLM Key Pool"
              detail={`${envFlags?.healthyTextKeyCount ?? 0}/${
                envFlags?.enabledTextKeyCount ?? 0
              } DB keys healthy`}
              ok={Boolean(
                (envFlags?.enabledTextKeyCount ?? 0) > 0 ||
                  envFlags?.hasGemini ||
                  envFlags?.hasOpenAI
              )}
              okText="Ready"
              warnText="Missing"
              onClick={() => onNavigate("llm")}
            />
            <HealthRow
              icon={<ImageIcon className="h-4 w-4 text-[#1e3a8a]" />}
              iconBg="bg-[#e8f0ff]"
              label="Image / Stock Pool"
              detail={`${envFlags?.enabledImageKeyCount ?? 0} AI keys · stock fallbacks active`}
              ok={Boolean(
                (envFlags?.enabledImageKeyCount ?? 0) > 0 ||
                  envFlags?.hasFal ||
                  secretsStatus?.unsplash_access_key?.configured
              )}
              okText="Ready"
              warnText="Fallback"
              onClick={() => onNavigate("integrations")}
            />
            <HealthRow
              icon={<LineChart className="h-4 w-4 text-[#047857]" />}
              iconBg="bg-[#daf3e4]"
              label="Market & News Feeds"
              detail={
                envFlags?.hasFinnhub
                  ? "Finnhub + RSS + NSE Live"
                  : "RSS + NSE Live (Finnhub optional)"
              }
              ok={true}
              okText="Active"
              warnText="Fallback"
              onClick={() => onNavigate("sources")}
            />
            <HealthRow
              icon={<Clock className="h-4 w-4 text-[#d97706]" />}
              iconBg="bg-[#fff4d6]"
              label="Latest Pipeline Run"
              detail={
                latestLog
                  ? `${latestLog.trigger.toUpperCase()} · ${formatRelativeTime(
                      latestLog.startedAt
                    )} · ${latestLog.articlesGenerated} gen / ${latestLog.autoPublished} pub`
                  : "No runs recorded yet"
              }
              ok={Boolean(latestLog)}
              okText="View Logs"
              warnText="Idle"
              onClick={() => onNavigate("logs")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiTile({
  label,
  value,
  hint,
  icon,
  iconBg,
  onClick,
}: {
  label: string;
  value: string | number;
  hint: string;
  icon: React.ReactNode;
  iconBg: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        CARD_CLASS,
        "group flex flex-col justify-between p-4 text-left transition hover:border-[#be1f24]/40 hover:shadow-md"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[12.5px] font-medium text-[#6b7280]">{label}</span>
        <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", iconBg)}>
          {icon}
        </span>
      </div>
      <div className="mt-2 font-mono text-[26px] font-bold leading-none tabular-nums text-[#111827]">
        {value}
      </div>
      <div className="mt-2 flex items-center justify-between text-[11.5px] text-[#6b7280]">
        <span>{hint}</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#9ca3af] transition group-hover:text-[#be1f24]" />
      </div>
    </button>
  );
}

function HealthRow({
  icon,
  iconBg,
  label,
  detail,
  ok,
  okText,
  warnText,
  onClick,
}: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  detail: string;
  ok: boolean;
  okText: string;
  warnText: string;
  onClick?: () => void;
}) {
  const inner = (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", iconBg)}>
          {icon}
        </span>
        <div className="min-w-0">
          <div className="truncate font-medium text-[#111827]">{label}</div>
          <div className="truncate text-[12px] text-[#6b7280]">{detail}</div>
        </div>
      </div>
      <span
        className={cn(
          "shrink-0 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold",
          ok ? "bg-[#daf3e4] text-[#047857]" : "bg-[#fff4d6] text-[#b45309]"
        )}
      >
        {ok ? okText : warnText}
      </span>
    </div>
  );

  if (!onClick) return inner;
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full text-left transition hover:bg-[#f8fafc] -mx-2 px-2 rounded-lg"
    >
      {inner}
    </button>
  );
}
