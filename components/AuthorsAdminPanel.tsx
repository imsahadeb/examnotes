"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  SortableTh,
  compareValues,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import type { AuthorProfile, NewsCategory } from "@/lib/types";
import { NEWS_CATEGORIES } from "@/lib/types";
import { cn, slugify } from "@/lib/utils";

export interface AuthorWithCount extends AuthorProfile {
  articleCount?: number;
}

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";
const INPUT_CLASS =
  "mt-1.5 w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[14px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#487fff] focus:outline-none focus:ring-2 focus:ring-[#487fff]/15";

const COLOR_PRESETS = [
  "#1e3a8a",
  "#b91c1c",
  "#047857",
  "#4338ca",
  "#334155",
  "#b45309",
  "#0e7490",
  "#9f1239",
];

interface AuthorsAdminPanelProps {
  authors: AuthorWithCount[];
  authHeaders: () => HeadersInit;
  onChange: (next: AuthorWithCount[]) => void;
  onToast: (type: "ok" | "err", text: string) => void;
}

export function AuthorsAdminPanel({
  authors,
  authHeaders,
  onChange,
  onToast,
}: AuthorsAdminPanelProps) {
  const [editing, setEditing] = useState<AuthorWithCount | null | undefined>(
    undefined
  ); // undefined = hidden, null = create new, object = edit
  const [authorSort, setAuthorSort] = useState<SortState | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("Mumbai");
  const [bio, setBio] = useState("");
  const [categories, setCategories] = useState<NewsCategory[]>(["Markets"]);
  const [keywordsText, setKeywordsText] = useState("");
  const [avatarInitials, setAvatarInitials] = useState("");
  const [avatarColor, setAvatarColor] = useState("#1e3a8a");
  const [saving, setSaving] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

  function openCreate() {
    setEditing(null);
    setName("");
    setSlug("");
    setSlugEdited(false);
    setRole("");
    setLocation("Mumbai");
    setBio("");
    setCategories(["Markets"]);
    setKeywordsText("");
    setAvatarInitials("");
    setAvatarColor(COLOR_PRESETS[authors.length % COLOR_PRESETS.length]);
  }

  function openEdit(a: AuthorWithCount) {
    setEditing(a);
    setName(a.name);
    setSlug(a.slug);
    setSlugEdited(true);
    setRole(a.role);
    setLocation(a.location);
    setBio(a.bio);
    setCategories(a.categories.length > 0 ? a.categories : ["Markets"]);
    setKeywordsText(a.keywords.join(", "));
    setAvatarInitials(a.avatarInitials);
    setAvatarColor(a.avatarColor);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || role.trim().length < 2 || bio.trim().length < 10) {
      onToast("err", "Please fill in name, role, and a bio (10+ characters).");
      return;
    }
    if (categories.length === 0) {
      onToast("err", "Select at least one coverage category.");
      return;
    }

    const isNew = editing === null;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        ...(isNew ? { slug: slug.trim() || slugify(name) } : {}),
        role: role.trim(),
        location: location.trim() || "India",
        bio: bio.trim(),
        categories,
        keywords: keywordsText
          .split(",")
          .map((k) => k.trim().toLowerCase())
          .filter(Boolean),
        avatarInitials: avatarInitials.trim().toUpperCase() || undefined,
        avatarColor,
      };
      const res = await fetch(
        isNew
          ? "/api/authors"
          : `/api/authors/${encodeURIComponent(editing!.slug)}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      const saved = data.author as AuthorWithCount;
      if (isNew) {
        onChange([...authors, saved]);
        onToast("ok", `Added reporter "${saved.name}".`);
      } else {
        onChange(
          authors.map((a) =>
            a.slug === editing!.slug
              ? { ...saved, articleCount: a.articleCount ?? 0 }
              : a
          )
        );
        onToast("ok", `Updated reporter "${saved.name}".`);
      }
      setEditing(undefined);
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Could not save author.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(a: AuthorWithCount) {
    setDeletingSlug(a.slug);
    try {
      const res = await fetch(`/api/authors/${encodeURIComponent(a.slug)}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      onChange(authors.filter((item) => item.slug !== a.slug));
      onToast("ok", `Deleted reporter "${a.name}".`);
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Could not delete author.");
    } finally {
      setDeletingSlug(null);
    }
  }

  return (
    <div className="space-y-5">
      {editing !== undefined && (
        <form onSubmit={handleSave} className={cn(CARD_CLASS, "p-6 space-y-4")}>
          <div className="flex items-center justify-between border-b border-[#ebeef3] pb-3">
            <h2 className="text-[16px] font-semibold text-[#111827]">
              {editing === null ? "Add New Reporter" : `Edit Reporter: ${editing.name}`}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(undefined)}
              className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f5f6fa]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block text-[13.5px] font-medium text-[#374151]">
              Full Name *
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  const val = e.target.value;
                  setName(val);
                  if (!slugEdited && editing === null) setSlug(slugify(val));
                }}
                placeholder="e.g. Riya Sen"
                className={INPUT_CLASS}
              />
            </label>

            <label className="block text-[13.5px] font-medium text-[#374151]">
              URL Slug
              <input
                type="text"
                disabled={editing !== null}
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="riya-sen"
                className={cn(
                  INPUT_CLASS,
                  "font-mono text-[13px]",
                  editing !== null && "bg-[#f5f6fa] text-[#6b7280] cursor-not-allowed"
                )}
              />
            </label>

            <label className="block text-[13.5px] font-medium text-[#374151]">
              Job Title / Role *
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Banking Correspondent"
                className={INPUT_CLASS}
              />
            </label>

            <label className="block text-[13.5px] font-medium text-[#374151]">
              Location *
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Mumbai"
                className={INPUT_CLASS}
              />
            </label>

            <label className="block text-[13.5px] font-medium text-[#374151]">
              Avatar Initials
              <input
                type="text"
                maxLength={3}
                value={avatarInitials}
                onChange={(e) => setAvatarInitials(e.target.value)}
                placeholder="Auto from name"
                className={INPUT_CLASS}
              />
            </label>

            <div className="text-[13.5px] font-medium text-[#374151]">
              Avatar Color
              <div className="mt-2 flex flex-wrap gap-2">
                {COLOR_PRESETS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAvatarColor(c)}
                    className={cn(
                      "h-7 w-7 rounded-full border-2 transition",
                      avatarColor === c
                        ? "border-[#111827] scale-110"
                        : "border-transparent"
                    )}
                    style={{ backgroundColor: c }}
                    aria-label={`Select color ${c}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <label className="block text-[13.5px] font-medium text-[#374151]">
            Reporter Bio *
            <textarea
              rows={2}
              required
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Short newsroom biography displayed on the reporter profile page and article footer..."
              className={INPUT_CLASS}
            />
          </label>

          <div>
            <span className="block text-[13.5px] font-medium text-[#374151]">
              Coverage Categories *
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {NEWS_CATEGORIES.map((cat) => {
                const active = categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setCategories((prev) =>
                        prev.includes(cat)
                          ? prev.filter((c) => c !== cat)
                          : [...prev, cat]
                      )
                    }
                    className={cn(
                      "rounded-full border px-3 py-1 text-[12.5px] font-medium transition",
                      active
                        ? "border-[#487fff] bg-[#e8f0ff] text-[#1d4ed8]"
                        : "border-[#d1d5db] bg-white text-[#4b5563] hover:border-[#9ca3af]"
                    )}
                  >
                    {active ? "✓ " : "+ "}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="block text-[13.5px] font-medium text-[#374151]">
            Auto-Assignment Keywords (comma-separated)
            <input
              type="text"
              value={keywordsText}
              onChange={(e) => setKeywordsText(e.target.value)}
              placeholder="nifty, sensex, rbi, reliance, ipo"
              className={INPUT_CLASS}
            />
            <span className="mt-1 block text-[11.5px] font-normal text-[#6b7280]">
              Pipeline picks this reporter automatically when generated articles match these beats or keywords.
            </span>
          </label>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(undefined)}
              className="rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[13.5px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {editing === null ? "Create Reporter" : "Save Changes"}
            </button>
          </div>
        </form>
      )}

      <div className={CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              Newsroom Reporters ({authors.length})
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6b7280]">
              Stored in PostgreSQL. Add, edit, or remove reporters — each automatically gets a public profile page at{" "}
              <span className="font-mono text-[#111827]">/authors/&lt;slug&gt;</span>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/authors"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[13.5px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
            >
              View Directory
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-2 text-[14px] font-medium text-white hover:bg-[#376ee8]"
            >
              <Plus className="h-4 w-4" />
              New Author
            </button>
          </div>
        </div>

        <div className="p-6">
          {authors.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#d1d5db] py-12 text-center text-[14.5px] text-[#6b7280]">
              No reporters configured. Click <strong>New Author</strong> to add one.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[#ebeef3]">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#ebeef3] bg-[#f5f6fa] text-[14px] font-semibold text-[#111827]">
                    <SortableTh label="Reporter" sortKey="name" sort={authorSort} onSort={(k) => setAuthorSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                    <SortableTh label="Location" sortKey="location" sort={authorSort} onSort={(k) => setAuthorSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                    <SortableTh label="Beats" sortKey="beats" sort={authorSort} onSort={(k) => setAuthorSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3.5" />
                    <SortableTh label="Published" sortKey="count" sort={authorSort} onSort={(k) => setAuthorSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-4 py-3.5" />
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebeef3] text-[14px] text-[#4b5563]">
                  {[...authors].sort((a, b) => {
                    if (!authorSort) return 0;
                    const { key, dir } = authorSort;
                    if (key === "name") return compareValues(a.name, b.name, dir);
                    if (key === "location") return compareValues(a.location, b.location, dir);
                    if (key === "beats") return compareValues((a.categories ?? []).join(", "), (b.categories ?? []).join(", "), dir);
                    if (key === "count") return compareValues(a.articleCount ?? 0, b.articleCount ?? 0, dir);
                    return 0;
                  }).map((a, idx) => (
                    <tr
                      key={a.slug}
                      className={cn(
                        "transition hover:bg-[#f8faff]",
                        idx % 2 === 1 && "bg-[#f8fafc]"
                      )}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
                            style={{ backgroundColor: a.avatarColor }}
                          >
                            {a.avatarInitials}
                          </span>
                          <div>
                            <div className="font-semibold text-[#111827]">{a.name}</div>
                            <div className="text-[12.5px] text-[#6b7280]">{a.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">{a.location}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {a.categories.map((c) => (
                            <span
                              key={c}
                              className="rounded-full bg-[#e8f0ff] px-2.5 py-0.5 text-[11.5px] font-medium text-[#487fff]"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#111827] tabular-nums">
                        {a.articleCount ?? 0}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(a)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#e8f0ff] px-2.5 py-1.5 text-[12.5px] font-medium text-[#487fff] hover:bg-[#d9e7ff]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <Link
                            href={`/authors/${a.slug}`}
                            target="_blank"
                            title="View public profile"
                            className="rounded-lg border border-[#ebeef3] bg-white p-1.5 text-[#487fff] hover:bg-[#f0f5ff]"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            disabled={deletingSlug === a.slug}
                            onClick={() => void handleDelete(a)}
                            title="Delete reporter"
                            className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-[#ffe2e5] hover:text-[#dc2626] disabled:opacity-50"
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
    </div>
  );
}
