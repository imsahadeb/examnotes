"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Database,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";

interface OverviewPayload {
  stats: {
    totalUsers: number;
    verifiedUsers: number;
    blockedUsers: number;
    adminUsers: number;
    completedChapters: number;
    quizAnswered: number;
    quizCorrect: number;
    quizAccuracy: number;
    modulesCount: number;
    chaptersCount: number;
  };
  recentUsers: Array<{
    id: string;
    name: string | null;
    email: string | null;
    provider: string;
    role: "user" | "admin";
    isBlocked: boolean;
    emailVerified: boolean;
    lastLoginAt: string;
  }>;
  health: {
    dbConnected: boolean;
    resendConfigured: boolean;
    emailFrom: string | null;
    ssoEnabledCount: number;
    ssoTotal: number;
    ssoProviders: Array<{ provider: string; active: boolean }>;
  };
}

export function AdminExamOverviewPanel({
  onNavigate,
}: {
  onNavigate: (view: "users" | "learn" | "sso") => void;
}) {
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/overview")
      .then(async (r) => (r.ok ? r.json() : null))
      .then((d: OverviewPayload | null) => {
        if (!cancelled) setData(d);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-[#ebeef3] bg-white p-12 text-center">
        <Loader2 className="mx-auto h-5 w-5 animate-spin text-[#1e3a8a]" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-[#fca5a5] bg-[#fef2f2] p-6 text-[13.5px] text-[#991b1b]">
        Could not load ExamNotes overview metrics.
      </div>
    );
  }

  const { stats, recentUsers, health } = data;

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate("users")}
          className="rounded-xl border border-[#ebeef3] bg-white p-5 text-left transition hover:border-[#1e3a8a]"
        >
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Users</span>
            <Users className="h-4 w-4 text-[#1e3a8a]" />
          </div>
          <div className="mt-2 text-[28px] font-bold tabular-nums text-[#111827]">
            {stats.totalUsers}
          </div>
          <div className="mt-1 text-[12px] text-[#64748b]">
            {stats.verifiedUsers} verified · {stats.adminUsers} admin · {stats.blockedUsers} blocked
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("learn")}
          className="rounded-xl border border-[#ebeef3] bg-white p-5 text-left transition hover:border-[#1e3a8a]"
        >
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Study Content</span>
            <BookOpen className="h-4 w-4 text-[#b91c1c]" />
          </div>
          <div className="mt-2 text-[28px] font-bold tabular-nums text-[#111827]">
            {stats.chaptersCount}
          </div>
          <div className="mt-1 text-[12px] text-[#64748b]">
            Published chapters across {stats.modulesCount} subjects
          </div>
        </button>

        <div className="rounded-xl border border-[#ebeef3] bg-white p-5">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Chapters Read</span>
            <CheckCircle2 className="h-4 w-4 text-[#047857]" />
          </div>
          <div className="mt-2 text-[28px] font-bold tabular-nums text-[#047857]">
            {stats.completedChapters}
          </div>
          <div className="mt-1 text-[12px] text-[#64748b]">
            Total completions across all learners
          </div>
        </div>

        <div className="rounded-xl border border-[#ebeef3] bg-white p-5">
          <div className="flex items-center justify-between text-[#64748b]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Quiz Accuracy</span>
            <ShieldCheck className="h-4 w-4 text-[#1e3a8a]" />
          </div>
          <div className="mt-2 text-[28px] font-bold tabular-nums text-[#1e3a8a]">
            {stats.quizAnswered > 0 ? `${stats.quizAccuracy}%` : "—"}
          </div>
          <div className="mt-1 text-[12px] text-[#64748b]">
            {stats.quizCorrect} / {stats.quizAnswered} answers correct
          </div>
        </div>
      </div>

      {/* Recent Users + System Health */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-[#ebeef3] bg-white lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[#ebeef3] px-5 py-4">
            <div>
              <h2 className="text-[15px] font-bold text-[#111827]">Recent Users</h2>
              <p className="text-[12px] text-[#64748b]">Latest logins across email &amp; SSO.</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("users")}
              className="text-[12.5px] font-semibold text-[#1e3a8a] hover:underline"
            >
              Manage All &rsaquo;
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#f1f5f9] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                <tr>
                  <th className="px-5 py-2.5">User</th>
                  <th className="px-5 py-2.5">Method</th>
                  <th className="px-5 py-2.5">Role</th>
                  <th className="px-5 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {recentUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-[#64748b]">
                      No registered users yet.
                    </td>
                  </tr>
                ) : (
                  recentUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-[#f8fafc]">
                      <td className="px-5 py-3">
                        <div className="font-semibold text-[#111827]">{u.name || "—"}</div>
                        <div className="text-[12px] text-[#64748b]">{u.email || "—"}</div>
                      </td>
                      <td className="px-5 py-3 capitalize text-[#475569]">
                        {u.provider === "credentials" ? "Email" : u.provider}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-bold uppercase ${
                            u.role === "admin"
                              ? "bg-[#eff6ff] text-[#1e3a8a]"
                              : "bg-[#f1f5f9] text-[#475569]"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        {u.isBlocked ? (
                          <span className="rounded bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-[#b91c1c]">
                            Blocked
                          </span>
                        ) : u.emailVerified ? (
                          <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                            Verified
                          </span>
                        ) : (
                          <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                            Unverified
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-[#ebeef3] bg-white">
          <div className="flex items-center justify-between border-b border-[#ebeef3] px-5 py-4">
            <div>
              <h2 className="text-[15px] font-bold text-[#111827]">System Health</h2>
              <p className="text-[12px] text-[#64748b]">ExamNotes services status.</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("sso")}
              className="text-[12.5px] font-semibold text-[#1e3a8a] hover:underline"
            >
              Configure &rsaquo;
            </button>
          </div>
          <div className="divide-y divide-[#f1f5f9] px-5">
            <div className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-[#047857]">
                  <Database className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[13px] font-semibold text-[#111827]">PostgreSQL</div>
                  <div className="text-[11.5px] text-[#64748b]">Connected</div>
                </div>
              </div>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#047857]">
                Online
              </span>
            </div>

            <div className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1e3a8a]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[13px] font-semibold text-[#111827]">Auth.js v5</div>
                  <div className="text-[11.5px] text-[#64748b]">Email + Password active</div>
                </div>
              </div>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#047857]">
                Active
              </span>
            </div>

            <div className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[13px] font-semibold text-[#111827]">Resend Email</div>
                  <div className="truncate max-w-[140px] text-[11.5px] text-[#64748b]">
                    {health.emailFrom || "Not set"}
                  </div>
                </div>
              </div>
              <span
                className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                  health.resendConfigured
                    ? "bg-emerald-50 text-[#047857]"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {health.resendConfigured ? "Ready" : "Missing"}
              </span>
            </div>

            <div className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fef2f2] text-[#b91c1c]">
                  <KeyRound className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[13px] font-semibold text-[#111827]">SSO Providers</div>
                  <div className="text-[11.5px] text-[#64748b]">
                    {health.ssoEnabledCount} of {health.ssoTotal} active
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("sso")}
                className="rounded bg-[#eff6ff] px-2 py-0.5 text-[11px] font-bold text-[#1e3a8a] hover:bg-[#dbeafe]"
              >
                Manage
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
