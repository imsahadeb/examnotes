"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  Ban,
  CheckCircle2,
  Loader2,
  Pencil,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

interface AdminUserRow {
  id: string;
  email: string | null;
  name: string | null;
  image: string | null;
  provider: string;
  role: "user" | "admin";
  isBlocked: boolean;
  canGeneratePyq: boolean;
  hasOwnGeminiKey: boolean;
  emailVerified: boolean;
  createdAt: string;
  lastLoginAt: string;
  completedChapters: number;
  quizAnswered: number;
  quizCorrect: number;
}

interface UserActivityPayload {
  user: {
    id: string;
    name: string | null;
    email: string | null;
    provider: string;
    role: "user" | "admin";
    isBlocked: boolean;
    emailVerified: boolean;
  };
  completed: Array<{ chapterId: string; completedAt: string }>;
  quizzes: Array<{
    chapterId: string;
    correct: number;
    answered: number;
    total: number;
    updatedAt: number;
  }>;
}

function fmtDate(val: string | number): string {
  try {
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

export function AdminUsersPanel({
  onToast,
}: {
  onToast?: (message: string, kind?: "success" | "error") => void;
}) {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminUserRow | null>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRole, setEditRole] = useState<"user" | "admin">("user");
  const [savingEdit, setSavingEdit] = useState(false);

  const [activity, setActivity] = useState<UserActivityPayload | null>(null);
  const [loadingActivity, setLoadingActivity] = useState(false);
  const onToastRef = useRef(onToast);
  useEffect(() => {
    onToastRef.current = onToast;
  }, [onToast]);

  const loadUsers = useCallback(async (search = "") => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/users?q=${encodeURIComponent(search.trim())}`
      );
      if (!res.ok) throw new Error("Failed to load users");
      const data = (await res.json()) as { users?: AdminUserRow[] };
      setUsers(Array.isArray(data.users) ? data.users : []);
    } catch {
      onToastRef.current?.("Could not load users.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void loadUsers(query);
    }, 180);
    return () => clearTimeout(t);
  }, [query, loadUsers]);

  async function patchUser(
    id: string,
    payload: Record<string, unknown>,
    successMsg: string
  ) {
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        onToast?.(data.error || "Update failed.", "error");
        return false;
      }
      onToast?.(successMsg, "success");
      await loadUsers(query);
      return true;
    } catch {
      onToast?.("Network error.", "error");
      return false;
    }
  }

  async function handleDelete(u: AdminUserRow) {
    if (!window.confirm(`Delete user "${u.email || u.name || u.id}" and all their progress?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        onToast?.(data.error || "Delete failed.", "error");
        return;
      }
      onToast?.("User deleted.", "success");
      await loadUsers(query);
    } catch {
      onToast?.("Network error.", "error");
    }
  }

  async function openActivity(u: AdminUserRow) {
    setLoadingActivity(true);
    setActivity(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(u.id)}`);
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as UserActivityPayload;
      setActivity(data);
    } catch {
      onToast?.("Could not load user activity.", "error");
    } finally {
      setLoadingActivity(false);
    }
  }

  function openEdit(u: AdminUserRow) {
    setEditing(u);
    setEditName(u.name || "");
    setEditEmail(u.email || "");
    setEditRole(u.role);
  }

  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    const ok = await patchUser(
      editing.id,
      { name: editName, email: editEmail, role: editRole },
      "User updated."
    );
    setSavingEdit(false);
    if (ok) setEditing(null);
  }

  const totalBlocked = users.filter((u) => u.isBlocked).length;
  const totalVerified = users.filter((u) => u.emailVerified).length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#ebeef3] bg-white p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">Total Users</div>
          <div className="mt-1 text-[22px] font-bold tabular-nums text-[#111827]">{users.length}</div>
        </div>
        <div className="rounded-xl border border-[#ebeef3] bg-white p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">Verified</div>
          <div className="mt-1 text-[22px] font-bold tabular-nums text-[#047857]">{totalVerified}</div>
        </div>
        <div className="rounded-xl border border-[#ebeef3] bg-white p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">Admins</div>
          <div className="mt-1 text-[22px] font-bold tabular-nums text-[#1e3a8a]">{totalAdmins}</div>
        </div>
        <div className="rounded-xl border border-[#ebeef3] bg-white p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">Blocked</div>
          <div className="mt-1 text-[22px] font-bold tabular-nums text-[#b91c1c]">{totalBlocked}</div>
        </div>
      </div>

      <div className="rounded-xl border border-[#ebeef3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] p-4">
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="h-9 w-full rounded-lg border border-[#cbd5e1] bg-white pl-9 pr-3 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadUsers(query)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[12.5px] font-semibold text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#ebeef3] bg-[#f8fafc] text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Progress</th>
                <th className="px-4 py-3">Last Login</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-[#64748b]">
                    <Loader2 className="mx-auto h-5 w-5 animate-spin text-[#1e3a8a]" />
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-[#64748b]">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((u) => {
                  const pct =
                    u.quizAnswered > 0
                      ? Math.round((u.quizCorrect / u.quizAnswered) * 100)
                      : null;
                  return (
                    <tr key={u.id} className="hover:bg-[#f8fafc]">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#111827]">
                          {u.name || "—"}
                          {u.role === "admin" && (
                            <span className="ml-2 inline-flex items-center gap-0.5 rounded bg-[#eff6ff] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1e3a8a]">
                              <Shield className="h-2.5 w-2.5" /> Admin
                            </span>
                          )}
                        </div>
                        <div className="text-[12px] text-[#64748b]">
                          {u.email || "No email"} ·{" "}
                          <span className="capitalize">
                            {u.provider === "credentials" ? "email" : u.provider}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          {u.isBlocked ? (
                            <span className="rounded bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-[#b91c1c]">
                              Blocked
                            </span>
                          ) : (
                            <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                              Active
                            </span>
                          )}
                          {!u.emailVerified && (
                            <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                              Unverified
                            </span>
                          )}
                          {(u.role === "admin" || u.canGeneratePyq) && (
                            <span className="rounded bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
                              PYQ Allowed
                            </span>
                          )}
                          {u.hasOwnGeminiKey && (
                            <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                              Own Key
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 tabular-nums text-[12.5px] text-[#334155]">
                        <div>{u.completedChapters} chapters</div>
                        <div className="text-[#64748b]">
                          {pct !== null
                            ? `${u.quizCorrect}/${u.quizAnswered} (${pct}%)`
                            : "No quizzes"}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[12.5px] text-[#64748b]">
                        {fmtDate(u.lastLoginAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => void openActivity(u)}
                            title="View activity"
                            className="rounded border border-[#cbd5e1] bg-white p-1.5 text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                          >
                            <Activity className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(u)}
                            title="Edit name / email / role"
                            className="rounded border border-[#cbd5e1] bg-white p-1.5 text-[#334155] transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {!u.emailVerified && (
                            <button
                              type="button"
                              onClick={() =>
                                void patchUser(u.id, { verifyEmail: true }, "Email marked verified.")
                              }
                              title="Mark email verified"
                              className="rounded border border-[#cbd5e1] bg-white p-1.5 text-[#047857] transition hover:border-[#047857]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              void patchUser(
                                u.id,
                                { canGeneratePyq: !u.canGeneratePyq },
                                u.canGeneratePyq
                                  ? "Revoked PYQ generator access."
                                  : "Granted PYQ generator access (site key)."
                              )
                            }
                            title={
                              u.role === "admin"
                                ? "Admins always have PYQ access"
                                : u.canGeneratePyq
                                ? "Revoke PYQ generator access (site key)"
                                : "Allow PYQ generation with site key"
                            }
                            disabled={u.role === "admin"}
                            className={`rounded border p-1.5 transition disabled:opacity-50 ${
                              u.role === "admin" || u.canGeneratePyq
                                ? "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c] hover:bg-[#fee2e2]"
                                : "border-[#cbd5e1] bg-white text-[#64748b] hover:border-[#b91c1c] hover:text-[#b91c1c]"
                            }`}
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void patchUser(
                                u.id,
                                { role: u.role === "admin" ? "user" : "admin" },
                                u.role === "admin"
                                  ? "Demoted to User."
                                  : "Promoted to Admin."
                              )
                            }
                            title={u.role === "admin" ? "Remove admin role" : "Make admin"}
                            className={`rounded border p-1.5 transition ${
                              u.role === "admin"
                                ? "border-[#93c5fd] bg-[#eff6ff] text-[#1e3a8a] hover:bg-[#dbeafe]"
                                : "border-[#cbd5e1] bg-white text-[#64748b] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                            }`}
                          >
                            <Shield className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void patchUser(
                                u.id,
                                { isBlocked: !u.isBlocked },
                                u.isBlocked ? "User unblocked." : "User blocked."
                              )
                            }
                            title={u.isBlocked ? "Unblock user" : "Block user"}
                            className={`rounded border p-1.5 transition ${
                              u.isBlocked
                                ? "border-emerald-300 bg-emerald-50 text-[#047857] hover:bg-emerald-100"
                                : "border-[#cbd5e1] bg-white text-[#b91c1c] hover:border-[#b91c1c]"
                            }`}
                          >
                            <Ban className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(u)}
                            title="Delete user"
                            className="rounded border border-[#cbd5e1] bg-white p-1.5 text-[#b91c1c] transition hover:border-[#b91c1c] hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit User Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#cbd5e1] bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#ebeef3] pb-3">
              <h3 className="text-[15px] font-bold text-[#111827]">Edit User</h3>
              <button type="button" onClick={() => setEditing(null)} className="text-[#64748b] hover:text-[#111827]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={saveEdit} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-[12px] font-semibold text-[#334155]">Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="h-9 w-full rounded border border-[#cbd5e1] px-3 text-[13px] focus:border-[#1e3a8a] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-semibold text-[#334155]">Email</label>
                <input
                  type="email"
                  required
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="h-9 w-full rounded border border-[#cbd5e1] px-3 text-[13px] focus:border-[#1e3a8a] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-semibold text-[#334155]">Role</label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value as "user" | "admin")}
                  className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-3 text-[13px] focus:border-[#1e3a8a] focus:outline-none"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded border border-[#cbd5e1] px-3.5 py-1.5 text-[13px] font-medium text-[#334155]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 rounded bg-[#1e3a8a] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[#172e6e] disabled:opacity-60"
                >
                  {savingEdit && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Activity Modal */}
      {(loadingActivity || activity) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#cbd5e1] bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#ebeef3] pb-3">
              <h3 className="text-[15px] font-bold text-[#111827]">
                User Activity{activity?.user.name ? ` — ${activity.user.name}` : ""}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActivity(null);
                  setLoadingActivity(false);
                }}
                className="text-[#64748b] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {loadingActivity ? (
              <div className="py-10 text-center">
                <Loader2 className="mx-auto h-5 w-5 animate-spin text-[#1e3a8a]" />
              </div>
            ) : activity ? (
              <div className="mt-4 space-y-4 text-[13px]">
                <div>
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                    Completed Chapters ({activity.completed.length})
                  </div>
                  {activity.completed.length === 0 ? (
                    <p className="text-[#64748b]">No chapters completed yet.</p>
                  ) : (
                    <ul className="divide-y divide-[#f1f5f9] rounded border border-[#ebeef3]">
                      {activity.completed.map((c) => (
                        <li key={c.chapterId} className="flex justify-between px-3 py-2">
                          <span className="font-medium text-[#111827]">{c.chapterId}</span>
                          <span className="text-[#64748b]">{fmtDate(c.completedAt)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                    Quiz Scores ({activity.quizzes.length})
                  </div>
                  {activity.quizzes.length === 0 ? (
                    <p className="text-[#64748b]">No quiz attempts yet.</p>
                  ) : (
                    <ul className="divide-y divide-[#f1f5f9] rounded border border-[#ebeef3]">
                      {activity.quizzes.map((q) => {
                        const pct = q.answered > 0 ? Math.round((q.correct / q.answered) * 100) : 0;
                        return (
                          <li key={q.chapterId} className="flex justify-between px-3 py-2 tabular-nums">
                            <span className="font-medium text-[#111827]">{q.chapterId}</span>
                            <span className="text-[#047857] font-semibold">
                              {q.correct}/{q.answered} ({pct}%)
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
