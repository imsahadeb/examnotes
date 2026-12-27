"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ChevronRight,
  Clock,
  Globe,
  Loader2,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  Tablet,
  Users,
  X,
} from "lucide-react";
import { LiveVisitorMap } from "@/components/LiveVisitorMap";
import {
  SortableTh,
  compareValues,
  parseDateMs,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import { cn, formatRelativeTime } from "@/lib/utils";

interface AnalyticsData {
  googleMapsApiKey?: string;
  kpis: {
    totalVisits: number;
    totalPageviews: number;
    activeNow: number;
    visitsToday: number;
    uniqueToday: number;
    pageviewsToday: number;
  };
  sessions: Array<{
    sessionId: string;
    maskedIp: string;
    city: string;
    region: string;
    country: string;
    lat: number | null;
    lon: number | null;
    deviceType: string;
    os: string;
    browser: string;
    referrer: string;
    entryPath: string;
    lastPath: string;
    pageCount: number;
    startedAt: string;
    lastSeenAt: string;
    isActive: boolean;
    lastSearch: string | null;
  }>;
  daily: Array<{ day: string; visits: number; pageviews: number }>;
  topPages: Array<{ path: string; views: number; sessions: number }>;
  topSearches: Array<{ query: string; count: number }>;
  devices: Array<{ device: string; count: number }>;
  countries: Array<{ country: string; count: number }>;
}

interface SessionEvent {
  id: string;
  type: string;
  path: string;
  searchQuery: string | null;
  createdAt: string;
}

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";

function DeviceIcon({ type }: { type: string }) {
  if (type === "Mobile") return <Smartphone className="h-3.5 w-3.5 text-[#1e3a8a]" />;
  if (type === "Tablet") return <Tablet className="h-3.5 w-3.5 text-[#1e3a8a]" />;
  return <Monitor className="h-3.5 w-3.5 text-[#4b5563]" />;
}

export function AdminAnalyticsPanel({
  authHeaders,
}: {
  authHeaders: () => HeadersInit;
}) {
  const [scope, setScope] = useState<"live" | "today" | "all">("all");
  const [activityTab, setActivityTab] = useState<"map" | "activity">("map");
  const [sessionSort, setSessionSort] = useState<SortState | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [search, setSearch] = useState("");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Selected session journey drawer
  const [selectedSession, setSelectedSession] = useState<
    AnalyticsData["sessions"][number] | null
  >(null);
  const [journeyEvents, setJourneyEvents] = useState<SessionEvent[]>([]);
  const [journeyLoading, setJourneyLoading] = useState(false);

  const loadAnalytics = useCallback(
    async (opts?: { silent?: boolean }) => {
      if (opts?.silent) setRefreshing(true);
      else setLoading(true);
      try {
        const res = await fetch(`/api/admin/analytics?scope=${scope}`, {
          headers: authHeaders(),
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = (await res.json()) as AnalyticsData;
        setData(json);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [scope, authHeaders]
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/admin/analytics?scope=${scope}`, {
          headers: authHeaders(),
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = (await res.json()) as AnalyticsData;
        if (!cancelled) setData(json);
      } finally {
        if (!cancelled) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [scope, authHeaders]);

  useEffect(() => {
    if (!autoRefresh) return;
    const timer = window.setInterval(() => {
      void loadAnalytics({ silent: true });
    }, 15_000);
    return () => window.clearInterval(timer);
  }, [autoRefresh, loadAnalytics]);

  async function openJourney(session: AnalyticsData["sessions"][number]) {
    setSelectedSession(session);
    setJourneyLoading(true);
    setJourneyEvents([]);
    try {
      const res = await fetch(
        `/api/admin/analytics?sessionId=${encodeURIComponent(session.sessionId)}`,
        { headers: authHeaders(), cache: "no-store" }
      );
      if (!res.ok) return;
      const json = (await res.json()) as { events?: SessionEvent[] };
      setJourneyEvents(json.events ?? []);
    } finally {
      setJourneyLoading(false);
    }
  }

  const filteredSessions = useMemo(() => {
    const list = data?.sessions ?? [];
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (s) =>
        s.maskedIp.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.deviceType.toLowerCase().includes(q) ||
        s.os.toLowerCase().includes(q) ||
        s.browser.toLowerCase().includes(q) ||
        s.entryPath.toLowerCase().includes(q) ||
        s.lastPath.toLowerCase().includes(q) ||
        (s.lastSearch || "").toLowerCase().includes(q)
    );
  }, [data, search]);

  const sortedSessions = useMemo(() => {
    if (!sessionSort) return filteredSessions;
    const { key, dir } = sessionSort;
    return [...filteredSessions].sort((a, b) => {
      if (key === "lastSeen") return compareValues(parseDateMs(a.lastSeenAt), parseDateMs(b.lastSeenAt), dir);
      if (key === "location") return compareValues(`${a.city} ${a.country}`, `${b.city} ${b.country}`, dir);
      if (key === "device") return compareValues(`${a.deviceType} ${a.os}`, `${b.deviceType} ${b.os}`, dir);
      if (key === "page") return compareValues(a.lastPath, b.lastPath, dir);
      if (key === "source") return compareValues(a.lastSearch || a.referrer, b.lastSearch || b.referrer, dir);
      if (key === "pages") return compareValues(a.pageCount, b.pageCount, dir);
      return 0;
    });
  }, [filteredSessions, sessionSort]);

  const maxDaily = useMemo(
    () => Math.max(1, ...(data?.daily ?? []).map((d) => d.visits)),
    [data]
  );

  const totalDevices = useMemo(
    () => Math.max(1, (data?.devices ?? []).reduce((a, b) => a + b.count, 0)),
    [data]
  );

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ebeef3] bg-white px-5 py-3.5 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
        <div className="flex items-center gap-2.5 text-[13.5px] text-[#4b5563]">
          <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
          <span className="font-semibold text-[#111827]">
            Session-Based Live Traffic
          </span>
          <span className="hidden text-[#9ca3af] sm:inline">·</span>
          <span className="hidden sm:inline">
            30-min sessions, full IPs (admin-only), 30-day rolling retention
          </span>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#e5e7eb] px-3 py-1.5 text-[12.5px] font-medium text-[#374151]">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#047857]"
            />
            Auto-refresh 15s
          </label>
          <button
            type="button"
            onClick={() => void loadAnalytics({ silent: true })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#171725] px-3 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#2a2a42]"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <MetricCard
          label="Live Right Now"
          value={data?.kpis.activeNow ?? 0}
          hint="Active within 2 min"
          accent="text-[#047857]"
          icon={<Activity className="h-4 w-4 text-[#047857]" />}
          iconBg="bg-[#daf3e4]"
        />
        <MetricCard
          label="Visits Today"
          value={data?.kpis.visitsToday ?? 0}
          hint="30-min sessions (IST)"
          icon={<Users className="h-4 w-4 text-[#1e3a8a]" />}
          iconBg="bg-[#e8f0ff]"
        />
        <MetricCard
          label="Unique Visitors Today"
          value={data?.kpis.uniqueToday ?? 0}
          hint="Daily salted IP hash"
          icon={<Globe className="h-4 w-4 text-[#1e3a8a]" />}
          iconBg="bg-[#e8f0ff]"
        />
        <MetricCard
          label="Total Site Visits"
          value={(data?.kpis.totalVisits ?? 0).toLocaleString("en-IN")}
          hint="Shown in header counter"
          icon={<Clock className="h-4 w-4 text-[#be1f24]" />}
          iconBg="bg-red-50"
        />
        <MetricCard
          label="Total Pageviews"
          value={(data?.kpis.totalPageviews ?? 0).toLocaleString("en-IN")}
          hint={`${data?.kpis.pageviewsToday ?? 0} today`}
          icon={<Monitor className="h-4 w-4 text-[#d97706]" />}
          iconBg="bg-[#fff4d6]"
        />
      </div>

      {/* Unified Tabbed Section: Live Map & Recent Activity */}
      <div className={CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-5 py-3">
          {/* Primary Section Tabs */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-0.5 text-[13px] font-semibold">
              <button
                type="button"
                onClick={() => setActivityTab("map")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 transition",
                  activityTab === "map"
                    ? "bg-[#1e3a8a] text-white shadow-sm"
                    : "text-[#4b5563] hover:text-[#111827]"
                )}
              >
                <Globe className="h-3.5 w-3.5" />
                Live Map
              </button>
              <button
                type="button"
                onClick={() => setActivityTab("activity")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 transition",
                  activityTab === "activity"
                    ? "bg-[#1e3a8a] text-white shadow-sm"
                    : "text-[#4b5563] hover:text-[#111827]"
                )}
              >
                <Activity className="h-3.5 w-3.5" />
                Recent Activity
                <span
                  className={cn(
                    "ml-0.5 rounded-full px-1.5 py-px text-[11px] font-semibold tabular-nums",
                    activityTab === "activity"
                      ? "bg-white/20 text-white"
                      : "bg-[#e5e7eb] text-[#374151]"
                  )}
                >
                  {filteredSessions.length}
                </span>
              </button>
            </div>

            {/* Shared Time Scope Filters */}
            <div className="flex items-center gap-1">
              {(
                [
                  ["all", "Recent (30d)"],
                  ["today", "Today"],
                  ["live", "Live Now"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScope(id)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[12px] font-medium transition",
                    scope === id
                      ? "bg-[#eff6ff] text-[#1e3a8a] ring-1 ring-[#bfdbfe]"
                      : "text-[#6b7280] hover:bg-[#f1f5f9] hover:text-[#111827]"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {activityTab === "activity" && (
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter city, IP, page, search..."
                className="w-full rounded-lg border border-[#e5e7eb] bg-[#f8fafc] py-1.5 pl-9 pr-3 text-[13px] focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>

        {activityTab === "map" ? (
          <LiveVisitorMap
            embedded
            apiKey={data?.googleMapsApiKey}
            sessions={data?.sessions ?? []}
            onSelectSession={(sessionId) => {
              const found = data?.sessions.find((s) => s.sessionId === sessionId);
              if (found) void openJourney(found);
            }}
          />
        ) : (
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-[13.5px] text-[#6b7280]">
              <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#1e3a8a]" />
              Loading live traffic...
            </div>
          ) : (
            <table className="w-full min-w-[820px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#ebeef3] bg-[#f8fafc] text-[11.5px] font-semibold uppercase tracking-wide text-[#6b7280]">
                  <SortableTh label="Status / Last Seen" sortKey="lastSeen" sort={sessionSort} onSort={(k) => setSessionSort((p) => toggleSort(p, k, "desc"))} className="px-5 py-2.5" />
                  <SortableTh label="Location & IP" sortKey="location" sort={sessionSort} onSort={(k) => setSessionSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                  <SortableTh label="Device" sortKey="device" sort={sessionSort} onSort={(k) => setSessionSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                  <SortableTh label="Entry → Current" sortKey="page" sort={sessionSort} onSort={(k) => setSessionSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                  <SortableTh label="Search / Source" sortKey="source" sort={sessionSort} onSort={(k) => setSessionSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                  <SortableTh label="Pages" sortKey="pages" sort={sessionSort} onSort={(k) => setSessionSort((p) => toggleSort(p, k, "desc"))} align="center" className="px-3 py-2.5" />
                  <th className="px-5 py-2.5 text-right">Journey</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebeef3]">
                {sortedSessions.map((s) => (
                  <tr key={s.sessionId} className="hover:bg-[#f8fafc]">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "h-2 w-2 shrink-0 rounded-full",
                            s.isActive
                              ? "animate-pulse bg-emerald-500"
                              : "bg-gray-300"
                          )}
                        />
                        <span className="font-medium text-[#111827]">
                          {s.isActive ? "Live" : formatRelativeTime(s.lastSeenAt)}
                        </span>
                      </div>
                      <div className="mt-0.5 pl-4 font-mono text-[11px] text-[#6b7280]">
                        {new Date(s.lastSeenAt).toLocaleTimeString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        IST
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-medium text-[#111827]">
                        {[s.city, s.country].filter(Boolean).join(", ") || "Unknown"}
                      </div>
                      <div className="font-mono text-[11px] text-[#6b7280]">
                        {s.maskedIp}
                      </div>
                      <div
                        className="mt-0.5 font-mono text-[10px] text-[#9ca3af]"
                        title={`Session ID: ${s.sessionId}`}
                      >
                        SID: {s.sessionId.slice(0, 8)}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="inline-flex items-center gap-1.5 font-medium text-[#111827]">
                        <DeviceIcon type={s.deviceType} />
                        {s.deviceType}
                      </div>
                      <div className="text-[11.5px] text-[#6b7280]">
                        {s.browser} · {s.os}
                      </div>
                    </td>
                    <td className="max-w-[240px] px-3 py-3">
                      <div className="truncate font-mono text-[12px] text-[#111827]" title={s.lastPath}>
                        {s.lastPath}
                      </div>
                      {s.entryPath !== s.lastPath && (
                        <div className="truncate font-mono text-[11px] text-[#6b7280]" title={s.entryPath}>
                          from {s.entryPath}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      {s.lastSearch ? (
                        <span className="inline-flex max-w-[160px] truncate rounded bg-amber-50 px-2 py-0.5 text-[11.5px] font-medium text-amber-800">
                          &ldquo;{s.lastSearch}&rdquo;
                        </span>
                      ) : (
                        <span className="text-[12px] text-[#6b7280]">
                          {s.referrer || "Direct"}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-center font-mono font-bold text-[#1e3a8a]">
                      {s.pageCount}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => void openJourney(s)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#d1d5db] bg-white px-2.5 py-1 text-[12px] font-medium text-[#111827] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                      >
                        View
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredSessions.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-[13.5px] text-[#6b7280]"
                    >
                      No visitor sessions recorded for this filter yet. Visit the public site to see live tracking appear.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
        )}
      </div>

      {/* Bottom Insights Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* 14-day visits chart */}
        <div className={CARD_CLASS}>
          <div className="border-b border-[#ebeef3] px-5 py-3.5">
            <h3 className="text-[15px] font-semibold text-[#111827]">
              Visits (Last 14 Days)
            </h3>
          </div>
          <div className="flex h-[170px] items-end gap-1.5 px-5 py-4">
            {(data?.daily ?? []).length === 0 ? (
              <div className="m-auto text-[12.5px] text-[#6b7280]">No daily data yet</div>
            ) : (
              data!.daily.map((d) => {
                const h = d.visits === 0 ? 5 : Math.max(12, Math.round((d.visits / maxDaily) * 100));
                return (
                  <div
                    key={d.day}
                    className="group flex flex-1 flex-col items-center justify-end gap-1"
                    title={`${d.day}: ${d.visits} visits / ${d.pageviews} views`}
                  >
                    <div className="flex h-[120px] w-full items-end justify-center">
                      <div
                        className="w-full max-w-[36px] rounded-t bg-[#be1f24] transition group-hover:bg-[#1e3a8a]"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                    <span className="text-[9.5px] text-[#6b7280]">
                      {d.day.slice(8)}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Top Pages */}
        <div className={CARD_CLASS}>
          <div className="border-b border-[#ebeef3] px-5 py-3.5">
            <h3 className="text-[15px] font-semibold text-[#111827]">
              Top Pages (7d)
            </h3>
          </div>
          <div className="divide-y divide-[#ebeef3] px-5 py-1 text-[12.5px]">
            {(data?.topPages ?? []).length === 0 ? (
              <div className="py-8 text-center text-[#6b7280]">No pageviews yet</div>
            ) : (
              data!.topPages.slice(0, 7).map((p) => (
                <div key={p.path} className="flex items-center justify-between gap-2 py-2.5">
                  <span className="truncate font-mono text-[#111827]" title={p.path}>
                    {p.path}
                  </span>
                  <span
                    className="shrink-0 font-mono text-[12px] font-semibold text-[#1e3a8a]"
                    title={`${p.sessions} unique session(s) · ${p.views} total logged view(s)`}
                  >
                    {p.sessions}
                    <span className="ml-1 text-[10.5px] font-normal text-[#9ca3af]">
                      ({p.views})
                    </span>
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Searches & Devices */}
        <div className={CARD_CLASS}>
          <div className="border-b border-[#ebeef3] px-5 py-3.5">
            <h3 className="text-[15px] font-semibold text-[#111827]">
              Top Searches &amp; Devices
            </h3>
          </div>
          <div className="space-y-4 p-5 text-[12.5px]">
            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
                Search Queries (30d)
              </div>
              {(data?.topSearches ?? []).length === 0 ? (
                <div className="text-[#6b7280]">No searches recorded yet</div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {data!.topSearches.slice(0, 8).map((sq) => (
                    <span
                      key={sq.query}
                      className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 font-medium text-[#111827]"
                    >
                      {sq.query}{" "}
                      <span className="font-mono text-[#be1f24]">({sq.count})</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="border-t border-[#ebeef3] pt-3">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
                Devices
              </div>
              <div className="space-y-2">
                {(data?.devices ?? []).map((dev) => {
                  const pct = Math.round((dev.count / totalDevices) * 100);
                  return (
                    <div key={dev.device}>
                      <div className="mb-1 flex justify-between text-[12px]">
                        <span className="font-medium text-[#111827]">{dev.device}</span>
                        <span className="font-mono text-[#6b7280]">{pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#f1f5f9]">
                        <div
                          className="h-full rounded-full bg-[#1e3a8a]"
                          style={{ width: `${Math.max(pct, 4)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Session Journey Modal */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-[#ebeef3] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
              <div>
                <h3 className="text-[16px] font-semibold text-[#111827]">
                  Session Journey
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#6b7280]">
                  {[selectedSession.city, selectedSession.country]
                    .filter(Boolean)
                    .join(", ") || "Unknown"}{" "}
                  · {selectedSession.maskedIp} · {selectedSession.deviceType} (
                  {selectedSession.browser} / {selectedSession.os})
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#9ca3af]">
                  Session ID: {selectedSession.sessionId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f1f5f9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[400px] overflow-y-auto px-6 py-4">
              {journeyLoading ? (
                <div className="flex items-center justify-center py-8 text-[13px] text-[#6b7280]">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#1e3a8a]" />
                  Loading timeline...
                </div>
              ) : journeyEvents.length === 0 ? (
                <div className="py-8 text-center text-[13px] text-[#6b7280]">
                  No individual events recorded.
                </div>
              ) : (
                <div className="space-y-3">
                  {journeyEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-[#ebeef3] bg-[#f8fafc] px-3.5 py-2.5 text-[12.5px]"
                    >
                      <div className="min-w-0">
                        <span
                          className={cn(
                            "mr-2 inline-flex rounded px-1.5 py-0.5 text-[10px] font-bold uppercase",
                            ev.type === "search"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-[#1e3a8a]"
                          )}
                        >
                          {ev.type}
                        </span>
                        <span className="font-mono text-[#111827]">{ev.path}</span>
                        {ev.searchQuery && (
                          <div className="mt-1 text-[12px] font-medium text-amber-800">
                            Searched: &ldquo;{ev.searchQuery}&rdquo;
                          </div>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[#6b7280]">
                        {new Date(ev.createdAt).toLocaleTimeString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  hint,
  icon,
  iconBg,
  accent,
}: {
  label: string;
  value: string | number;
  hint: string;
  icon: React.ReactNode;
  iconBg: string;
  accent?: string;
}) {
  return (
    <div className={cn(CARD_CLASS, "p-4")}>
      <div className="flex items-start justify-between gap-2">
        <span className="text-[12.5px] font-medium text-[#6b7280]">{label}</span>
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", iconBg)}>
          {icon}
        </span>
      </div>
      <div
        className={cn(
          "mt-2 font-mono text-[24px] font-bold leading-none tabular-nums text-[#111827]",
          accent
        )}
      >
        {value}
      </div>
      <div className="mt-1.5 text-[11.5px] text-[#6b7280]">{hint}</div>
    </div>
  );
}
