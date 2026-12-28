"use client";

import { useMemo, useState } from "react";
import {
  CornerDownRight,
  Eye,
  EyeOff,
  GripVertical,
  Loader2,
  Menu as MenuIcon,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { broadcastNavUpdate } from "@/components/useNavItems";
import { getPublicPagePath } from "@/lib/default-pages";
import type { NavItem, NavLocation, SitePage } from "@/lib/types";
import { cn } from "@/lib/utils";

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";
const INPUT_CLASS =
  "mt-1.5 w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[14px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15";

const BUILTIN_DESTINATIONS: Array<{ label: string; href: string }> = [
  { label: "Home / Latest", href: "/" },
  { label: "Market Overview", href: "/markets" },
  { label: "Market News", href: "/category/markets" },
  { label: "Stocks Listing", href: "/markets/stocks" },
  { label: "Stocks News", href: "/category/stocks" },
  { label: "Indices", href: "/markets/indices" },
  { label: "Commodities", href: "/category/commodities" },
  { label: "Forex", href: "/markets/forex" },
  { label: "Crypto", href: "/markets/crypto" },
  { label: "IPO", href: "/markets/ipo" },
  { label: "Mutual Funds", href: "/mutual-funds" },
  { label: "Personal Finance", href: "/personal-finance" },
  { label: "Brokers", href: "/brokers" },
  { label: "Economy", href: "/category/economy" },
  { label: "Analysis", href: "/category/analysis" },
  { label: "Authors", href: "/authors" },
];

export function AdminMenusPanel({
  items,
  pages,
  authHeaders,
  onChange,
  onToast,
}: {
  items: NavItem[];
  pages: SitePage[];
  authHeaders: () => HeadersInit;
  onChange: (next: NavItem[]) => void;
  onToast: (type: "ok" | "err", text: string) => void;
}) {
  const [tab, setTab] = useState<NavLocation>("main");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [dragState, setDragState] = useState<{
    id: string;
    parentKey: string;
  } | null>(null);
  const [dropTarget, setDropTarget] = useState<{
    id: string;
    pos: "before" | "after";
  } | null>(null);

  // Modal state: undefined = closed, null = create new, object = edit
  const [editing, setEditing] = useState<NavItem | null | undefined>(undefined);
  const [label, setLabel] = useState("");
  const [href, setHref] = useState("");
  const [location, setLocation] = useState<NavLocation>("main");
  const [parentId, setParentId] = useState<string>("");
  const [openInNewTab, setOpenInNewTab] = useState(false);
  const [enabled, setEnabled] = useState(true);

  const tabItems = useMemo(
    () =>
      items
        .filter((i) => i.location === tab)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [items, tab]
  );

  const topLevel = useMemo(
    () => tabItems.filter((i) => !i.parentId),
    [tabItems]
  );

  const childrenByParent = useMemo(() => {
    const map = new Map<string, NavItem[]>();
    for (const item of tabItems) {
      if (!item.parentId) continue;
      const list = map.get(item.parentId) ?? [];
      list.push(item);
      map.set(item.parentId, list);
    }
    return map;
  }, [tabItems]);

  const modalParentOptions = useMemo(
    () =>
      items
        .filter(
          (i) =>
            i.location === location &&
            !i.parentId &&
            (!editing || i.id !== editing.id)
        )
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [items, location, editing]
  );

  function openCreate(defaultParentId = "") {
    setEditing(null);
    setLabel("");
    setHref("");
    setLocation(tab);
    setParentId(defaultParentId);
    setOpenInNewTab(false);
    setEnabled(true);
  }

  function openEdit(item: NavItem) {
    setEditing(item);
    setLabel(item.label);
    setHref(item.href);
    setLocation(item.location);
    setParentId(item.parentId ?? "");
    setOpenInNewTab(item.openInNewTab);
    setEnabled(item.enabled);
  }

  async function refreshFromServer() {
    const res = await fetch("/api/nav-items?scope=admin", {
      headers: authHeaders(),
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as { items?: NavItem[] };
      if (Array.isArray(data.items)) {
        onChange(data.items);
        broadcastNavUpdate();
      }
    }
  }

  async function handleSaveModal(e: React.FormEvent) {
    e.preventDefault();
    if (!label.trim() || !href.trim()) {
      onToast("err", "Label and URL are required.");
      return;
    }
    setSaving(true);
    try {
      const isNew = editing === null;
      const siblings = items.filter(
        (i) =>
          i.location === location &&
          (i.parentId ?? "") === parentId
      );
      const nextSort =
        siblings.length > 0
          ? Math.max(...siblings.map((s) => s.sortOrder)) + 10
          : 10;

      const payload = {
        label: label.trim(),
        href: href.trim(),
        location,
        parentId: location === "main" && parentId ? parentId : null,
        openInNewTab,
        enabled,
        ...(isNew ? { sortOrder: nextSort } : {}),
      };

      const res = await fetch(
        isNew
          ? "/api/nav-items"
          : `/api/nav-items/${encodeURIComponent(editing!.id)}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save menu item");
      await refreshFromServer();
      setEditing(undefined);
      onToast(
        "ok",
        isNew
          ? `Added "${label.trim()}" to navigation.`
          : `Updated "${label.trim()}".`
      );
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Failed to save menu item.");
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleEnabled(item: NavItem) {
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/nav-items/${encodeURIComponent(item.id)}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ enabled: !item.enabled }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Failed updating item");
      }
      await refreshFromServer();
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Could not update item.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(item: NavItem) {
    const childCount = (childrenByParent.get(item.id) ?? []).length;
    const msg =
      childCount > 0
        ? `Delete "${item.label}" and its ${childCount} submenu item(s)?`
        : `Delete "${item.label}" from the menu?`;
    if (!window.confirm(msg)) return;
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/nav-items/${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Failed deleting item");
      }
      await refreshFromServer();
      onToast("ok", `Removed "${item.label}".`);
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Could not delete item.");
    } finally {
      setBusyId(null);
    }
  }

  function clearDrag() {
    setDragState(null);
    setDropTarget(null);
  }

  function handleDragStart(
    e: React.DragEvent<HTMLDivElement>,
    id: string,
    parentKey: string
  ) {
    if (reordering) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.effectAllowed = "move";
    try {
      e.dataTransfer.setData("text/plain", id);
    } catch {
      // Ignore synthetic drag errors
    }
    setDragState({ id, parentKey });
    setDropTarget(null);
  }

  function handleDragOverRow(
    e: React.DragEvent<HTMLDivElement>,
    targetId: string,
    parentKey: string
  ) {
    if (!dragState || dragState.parentKey !== parentKey || dragState.id === targetId) {
      return;
    }
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const rect = e.currentTarget.getBoundingClientRect();
    const pos: "before" | "after" =
      e.clientY < rect.top + rect.height / 2 ? "before" : "after";
    setDropTarget((cur) =>
      cur && cur.id === targetId && cur.pos === pos ? cur : { id: targetId, pos }
    );
  }

  async function handleDropOnRow(
    e: React.DragEvent<HTMLDivElement>,
    siblings: NavItem[],
    targetId: string,
    parentKey: string
  ) {
    e.preventDefault();
    if (!dragState || dragState.parentKey !== parentKey || dragState.id === targetId) {
      clearDrag();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const pos: "before" | "after" =
      dropTarget?.id === targetId
        ? dropTarget.pos
        : e.clientY < rect.top + rect.height / 2
        ? "before"
        : "after";

    const fromIdx = siblings.findIndex((s) => s.id === dragState.id);
    const targetIdx = siblings.findIndex((s) => s.id === targetId);
    clearDrag();
    if (fromIdx === -1 || targetIdx === -1) return;

    const reordered = [...siblings];
    const [moved] = reordered.splice(fromIdx, 1);
    const insertIdx =
      targetIdx > fromIdx
        ? pos === "before"
          ? targetIdx - 1
          : targetIdx
        : pos === "before"
        ? targetIdx
        : targetIdx + 1;
    reordered.splice(insertIdx, 0, moved);

    const updates = reordered
      .map((item, idx) => ({ id: item.id, oldOrder: item.sortOrder, sortOrder: (idx + 1) * 10 }))
      .filter((u) => u.oldOrder !== u.sortOrder);

    if (updates.length === 0) return;

    // Optimistic local update for zero flicker
    const orderById = new Map(updates.map((u) => [u.id, u.sortOrder]));
    onChange(
      items.map((it) =>
        orderById.has(it.id) ? { ...it, sortOrder: orderById.get(it.id)! } : it
      )
    );

    setReordering(true);
    try {
      const results = await Promise.all(
        updates.map((u) =>
          fetch(`/api/nav-items/${encodeURIComponent(u.id)}`, {
            method: "PATCH",
            headers: authHeaders(),
            body: JSON.stringify({ sortOrder: u.sortOrder }),
          })
        )
      );
      if (results.some((r) => !r.ok)) throw new Error("Could not save new order");
      await refreshFromServer();
      onToast("ok", "Menu order saved.");
    } catch (err) {
      await refreshFromServer();
      onToast("err", err instanceof Error ? err.message : "Reorder failed.");
    } finally {
      setReordering(false);
    }
  }

  const publishedPages = pages.filter((p) => p.status === "published");

  return (
    <div className="space-y-5">
      {/* Header Summary Card */}
      <div className={cn(CARD_CLASS, "flex flex-wrap items-center justify-between gap-4 px-6 py-4")}>
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f0ff] text-[#1e3a8a]">
            <MenuIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-[16.5px] font-semibold text-[#111827]">
              Navigation Menus &amp; Sub-Headers
            </h2>
            <p className="text-[13px] text-[#6b7280]">
              Add new top-level menus, nest dropdown items under any menu (e.g. Markets), or link custom CMS pages directly into your header.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openCreate("")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-4 py-2 text-[13.5px] font-medium text-white transition hover:bg-[#162d6b]"
        >
          <Plus className="h-4 w-4" />
          Add Menu Item
        </button>
      </div>

      {/* Tabs + Tree Table */}
      <div className={CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebeef3] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("main")}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition",
                tab === "main"
                  ? "bg-[#1e3a8a] text-white"
                  : "text-[#4b5563] hover:bg-[#f1f5f9] hover:text-[#111827]"
              )}
            >
              Main Header ({items.filter((i) => i.location === "main").length})
            </button>
            <button
              type="button"
              onClick={() => setTab("sub_markets")}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition",
                tab === "sub_markets"
                  ? "bg-[#1e3a8a] text-white"
                  : "text-[#4b5563] hover:bg-[#f1f5f9] hover:text-[#111827]"
              )}
            >
              Markets Sub-Header ({items.filter((i) => i.location === "sub_markets").length})
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6b7280]">
            {reordering ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1e3a8a]" />
                Saving order…
              </>
            ) : (
              <>
                <GripVertical className="h-3.5 w-3.5 text-[#9ca3af]" />
                Drag rows to reorder
              </>
            )}
          </span>
        </div>

        <div className="divide-y divide-[#ebeef3]">
          {topLevel.length === 0 ? (
            <div className="px-6 py-10 text-center text-[13.5px] text-[#6b7280]">
              No items in this menu yet. Click <strong>Add Menu Item</strong> to create one.
            </div>
          ) : (
            topLevel.map((item) => {
              const children = childrenByParent.get(item.id) ?? [];
              const busy = busyId === item.id;
              const isDragging = dragState?.id === item.id;
              const isDropBefore =
                dropTarget?.id === item.id &&
                dropTarget.pos === "before" &&
                dragState?.parentKey === "root";
              const isDropAfter =
                dropTarget?.id === item.id &&
                dropTarget.pos === "after" &&
                dragState?.parentKey === "root";
              return (
                <div key={item.id}>
                  {/* Parent Row */}
                  <div
                    draggable={!busy && !reordering}
                    onDragStart={(e) => handleDragStart(e, item.id, "root")}
                    onDragOver={(e) => handleDragOverRow(e, item.id, "root")}
                    onDrop={(e) => void handleDropOnRow(e, topLevel, item.id, "root")}
                    onDragEnd={clearDrag}
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-3 border-y-2 border-transparent px-4 py-3.5 transition hover:bg-[#f8fafc] sm:px-6 cursor-grab active:cursor-grabbing",
                      !item.enabled && "opacity-60",
                      isDragging && "opacity-40 bg-[#eff6ff]",
                      isDropBefore && "border-t-[#1e3a8a]",
                      isDropAfter && "border-b-[#1e3a8a]"
                    )}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <GripVertical
                        className="h-4 w-4 shrink-0 text-[#9ca3af] transition group-hover:text-[#4b5563]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-[#111827]">
                            {item.label}
                          </span>
                          {children.length > 0 && (
                            <span className="rounded-full bg-[#e8f0ff] px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
                              Dropdown · {children.length}
                            </span>
                          )}
                          {!item.enabled && (
                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-600">
                              Hidden
                            </span>
                          )}
                          {item.openInNewTab && (
                            <span className="rounded-full bg-[#fef2f2] px-2 py-0.5 text-[11px] font-medium text-[#b91c1c]">
                              New tab
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 font-mono text-[12px] text-[#6b7280]">
                          {item.href}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {tab === "main" && (
                        <button
                          type="button"
                          onClick={() => openCreate(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#d1d5db] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#1e3a8a] hover:border-[#1e3a8a] hover:bg-[#eff6ff]"
                          title={`Add submenu item under ${item.label}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Sub-item
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleToggleEnabled(item)}
                        className="rounded-lg border border-[#e5e7eb] p-1.5 text-[#4b5563] hover:bg-[#f1f5f9]"
                        title={item.enabled ? "Hide from header" : "Show in header"}
                      >
                        {item.enabled ? (
                          <Eye className="h-3.5 w-3.5 text-[#047857]" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5 text-gray-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => openEdit(item)}
                        className="rounded-lg border border-[#e5e7eb] p-1.5 text-[#1e3a8a] hover:bg-[#eff6ff]"
                        aria-label="Edit item"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleDelete(item)}
                        className="rounded-lg bg-[#ffe2e5] p-1.5 text-[#dc2626] hover:bg-[#ffd0d5]"
                        aria-label="Delete item"
                      >
                        {busy ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Nested Dropdown Children */}
                  {children.length > 0 && (
                    <div className="divide-y divide-[#f1f5f9] border-t border-[#f1f5f9] bg-[#f8fafc]">
                      {children.map((child) => {
                        const cBusy = busyId === child.id;
                        const cKey = `parent:${item.id}`;
                        const isChildDragging = dragState?.id === child.id;
                        const isChildBefore =
                          dropTarget?.id === child.id &&
                          dropTarget.pos === "before" &&
                          dragState?.parentKey === cKey;
                        const isChildAfter =
                          dropTarget?.id === child.id &&
                          dropTarget.pos === "after" &&
                          dragState?.parentKey === cKey;
                        return (
                          <div
                            key={child.id}
                            draggable={!cBusy && !reordering}
                            onDragStart={(e) => handleDragStart(e, child.id, cKey)}
                            onDragOver={(e) => handleDragOverRow(e, child.id, cKey)}
                            onDrop={(e) => void handleDropOnRow(e, children, child.id, cKey)}
                            onDragEnd={clearDrag}
                            className={cn(
                              "flex flex-wrap items-center justify-between gap-3 border-y-2 border-transparent py-2.5 pl-10 pr-6 hover:bg-[#f1f5f9]/70 cursor-grab active:cursor-grabbing",
                              !child.enabled && "opacity-60",
                              isChildDragging && "opacity-40 bg-[#eff6ff]",
                              isChildBefore && "border-t-[#1e3a8a]",
                              isChildAfter && "border-b-[#1e3a8a]"
                            )}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-2">
                              <GripVertical
                                className="h-3.5 w-3.5 shrink-0 text-[#9ca3af]"
                                aria-hidden="true"
                              />
                              <CornerDownRight className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-[13.5px]">
                                  <span className="font-medium text-[#1f2937]">
                                    {child.label}
                                  </span>
                                  {!child.enabled && (
                                    <span className="rounded-full bg-gray-200 px-1.5 py-0.5 text-[10px] font-semibold text-gray-600">
                                      Hidden
                                    </span>
                                  )}
                                </div>
                                <div className="truncate font-mono text-[11.5px] text-[#64748b]">
                                  {child.href}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={cBusy}
                                onClick={() => void handleToggleEnabled(child)}
                                className="rounded-lg border border-[#e5e7eb] bg-white p-1.5 text-[#4b5563] hover:bg-[#f1f5f9]"
                                title={child.enabled ? "Hide item" : "Show item"}
                              >
                                {child.enabled ? (
                                  <Eye className="h-3.5 w-3.5 text-[#047857]" />
                                ) : (
                                  <EyeOff className="h-3.5 w-3.5 text-gray-400" />
                                )}
                              </button>
                              <button
                                type="button"
                                disabled={cBusy}
                                onClick={() => openEdit(child)}
                                className="rounded-lg border border-[#e5e7eb] bg-white p-1.5 text-[#1e3a8a] hover:bg-[#eff6ff]"
                                aria-label="Edit submenu item"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={cBusy}
                                onClick={() => void handleDelete(child)}
                                className="rounded-lg bg-[#ffe2e5] p-1.5 text-[#dc2626] hover:bg-[#ffd0d5]"
                                aria-label="Delete submenu item"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Create / Edit Modal */}
      {editing !== undefined && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(undefined)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[#ebeef3] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-[#111827]">
                {editing === null ? "Add Menu Item" : `Edit Menu: ${editing.label}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(undefined)}
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f1f5f9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                  Quick Pick Destination (optional)
                </label>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    const [pickedHref, pickedLabel] = val.split("|||");
                    setHref(pickedHref);
                    if (!label.trim() && pickedLabel) setLabel(pickedLabel);
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="">Choose an existing page or section...</option>
                  {publishedPages.length > 0 && (
                    <optgroup label="Custom / CMS Pages">
                      {publishedPages.map((p) => (
                        <option
                          key={p.id}
                          value={`${getPublicPagePath(p.slug)}|||${p.title}`}
                        >
                          {p.title} ({getPublicPagePath(p.slug)})
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label="Built-in Sections">
                    {BUILTIN_DESTINATIONS.map((d) => (
                      <option key={d.href} value={`${d.href}|||${d.label}`}>
                        {d.label} ({d.href})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                    Menu Label *
                  </label>
                  <input
                    type="text"
                    required
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="e.g. Guides or SIP Guide"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                    Location
                  </label>
                  <select
                    value={location}
                    onChange={(e) => {
                      const next = e.target.value as NavLocation;
                      setLocation(next);
                      if (next === "sub_markets") setParentId("");
                    }}
                    className={INPUT_CLASS}
                  >
                    <option value="main">Main Header</option>
                    <option value="sub_markets">Markets Sub-Header</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                  Link URL *
                </label>
                <input
                  type="text"
                  required
                  value={href}
                  onChange={(e) => setHref(e.target.value)}
                  placeholder="/pages/sip-vs-lump-sum or https://..."
                  className={cn(INPUT_CLASS, "font-mono text-[13px]")}
                />
              </div>

              {location === "main" && (
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wide text-[#4b5563]">
                    Parent Menu (for dropdown)
                  </label>
                  <select
                    value={parentId}
                    onChange={(e) => setParentId(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="">None (Top-level header item)</option>
                    {modalParentOptions.map((p) => (
                      <option key={p.id} value={p.id}>
                        Under &ldquo;{p.label}&rdquo;
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-6 pt-1 text-[13.5px] text-[#374151]">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#1e3a8a]"
                  />
                  Visible on site
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={openInNewTab}
                    onChange={(e) => setOpenInNewTab(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#1e3a8a]"
                  />
                  Open in new tab
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditing(undefined)}
                  className="rounded-lg border border-[#d1d5db] px-4 py-2 text-[13.5px] font-medium text-[#374151] hover:bg-[#f8fafc]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#be1f24] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#9f191d] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save Menu Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
