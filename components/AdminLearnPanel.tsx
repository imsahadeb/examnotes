"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import { LearnChapterBody } from "@/components/LearnChapterBody";
import { LearnQuiz } from "@/components/LearnQuiz";
import type {
  LearnQuizItem,
  LearningChapter,
  LearningModule,
  PageStatus,
} from "@/lib/types";
import { cn, slugify } from "@/lib/utils";

const CARD_CLASS =
  "rounded-xl border border-[#ebeef3] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)]";
const INPUT_CLASS =
  "mt-1.5 w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[14px] text-[#111827] placeholder:text-[#9ca3af] focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15";

export function AdminLearnPanel({
  authHeaders,
  onToast,
}: {
  authHeaders: () => HeadersInit;
  onToast: (type: "ok" | "err", text: string) => void;
}) {
  const [modules, setModules] = useState<LearningModule[]>([]);
  const [chapters, setChapters] = useState<LearningChapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedModuleId, setSelectedModuleId] = useState<string>("");

  // Chapter Editor State
  const [editingChapter, setEditingChapter] = useState<
    LearningChapter | null | undefined
  >(undefined);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [chapterNumber, setChapterNumber] = useState(1);
  const [summary, setSummary] = useState("");
  const [contentHtml, setContentHtml] = useState("");
  const [readTimeMinutes, setReadTimeMinutes] = useState(6);
  const [takeawaysText, setTakeawaysText] = useState("");
  const [quiz, setQuiz] = useState<LearnQuizItem[]>([]);
  const [status, setStatus] = useState<PageStatus>("published");
  const [previewTab, setPreviewTab] = useState<"preview" | "html">("preview");
  const [saving, setSaving] = useState(false);

  // AI Chapter Generator State
  const [aiTopic, setAiTopic] = useState("");
  const [generating, setGenerating] = useState(false);

  const loadAll = useCallback(async () => {
    try {
      const [mRes, cRes] = await Promise.all([
        fetch("/api/learn/modules?scope=admin", { headers: authHeaders(), cache: "no-store" }),
        fetch("/api/learn/chapters?scope=admin", { headers: authHeaders(), cache: "no-store" }),
      ]);
      const mData = (await mRes.json()) as { modules?: LearningModule[] };
      const cData = (await cRes.json()) as { chapters?: LearningChapter[] };
      const mList = mData.modules ?? [];
      setModules(mList);
      setChapters(cData.chapters ?? []);
      if (mList.length > 0) {
        setSelectedModuleId((cur) => cur || mList[0].id);
      }
    } catch {
      onToast("err", "Could not load learning modules.");
    } finally {
      setLoading(false);
    }
  }, [authHeaders, onToast]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/learn/modules?scope=admin", { headers: authHeaders(), cache: "no-store" }),
      fetch("/api/learn/chapters?scope=admin", { headers: authHeaders(), cache: "no-store" }),
    ])
      .then(async ([mRes, cRes]) => {
        if (!active) return;
        const mData = (await mRes.json()) as { modules?: LearningModule[] };
        const cData = (await cRes.json()) as { chapters?: LearningChapter[] };
        const mList = mData.modules ?? [];
        setModules(mList);
        setChapters(cData.chapters ?? []);
        if (mList.length > 0) {
          setSelectedModuleId((cur) => cur || mList[0].id);
        }
      })
      .catch(() => {
        if (active) onToast("err", "Could not load learning modules.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authHeaders, onToast]);

  const activeModule = modules.find((m) => m.id === selectedModuleId) ?? modules[0];
  const moduleChapters = chapters
    .filter((c) => c.moduleId === activeModule?.id)
    .sort((a, b) => a.chapterNumber - b.chapterNumber);

  function openNewChapter() {
    if (!activeModule) return;
    const nextNum =
      moduleChapters.length > 0
        ? Math.max(...moduleChapters.map((c) => c.chapterNumber)) + 1
        : 1;
    setEditingChapter(null);
    setTitle("");
    setSlug("");
    setChapterNumber(nextNum);
    setSummary("");
    setContentHtml("");
    setReadTimeMinutes(6);
    setTakeawaysText("");
    setQuiz([]);
    setStatus("draft");
    setAiTopic("");
    setPreviewTab("preview");
  }

  function openEditChapter(ch: LearningChapter) {
    setEditingChapter(ch);
    setTitle(ch.title);
    setSlug(ch.slug);
    setChapterNumber(ch.chapterNumber);
    setSummary(ch.summary);
    setContentHtml(ch.contentHtml);
    setReadTimeMinutes(ch.readTimeMinutes);
    setTakeawaysText(ch.keyTakeaways.join("\n"));
    setQuiz(ch.quiz ?? []);
    setStatus(ch.status);
    setAiTopic("");
    setPreviewTab("preview");
  }

  async function handleGenerateChapter() {
    if (!activeModule || aiTopic.trim().length < 3) {
      onToast("err", "Enter a chapter topic first.");
      return;
    }
    setGenerating(true);
    try {
      const res = await fetch("/api/learn/generate", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          moduleId: activeModule.id,
          chapterNumber,
          topic: aiTopic.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      const gen = data.chapter;
      setTitle(gen.title);
      setSlug(gen.slug);
      setSummary(gen.summary);
      setContentHtml(gen.contentHtml);
      setReadTimeMinutes(gen.readTimeMinutes || 7);
      setTakeawaysText((gen.keyTakeaways ?? []).join("\n"));
      setQuiz(gen.quiz ?? []);
      setPreviewTab("preview");
      onToast("ok", `Generated chapter via ${gen.providerUsed}.`);
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Could not generate chapter.");
    } finally {
      setGenerating(false);
    }
  }

  async function handleSaveChapter(targetStatus?: PageStatus) {
    if (!activeModule || title.trim().length < 2) {
      onToast("err", "Chapter title is required.");
      return;
    }
    setSaving(true);
    try {
      const isNew = editingChapter === null;
      const finalStatus = targetStatus ?? status;
      const payload = {
        moduleId: activeModule.id,
        title: title.trim(),
        slug: slugify(slug.trim() || title.trim()),
        chapterNumber: Number(chapterNumber) || 1,
        summary: summary.trim(),
        contentHtml,
        readTimeMinutes: Number(readTimeMinutes) || 6,
        keyTakeaways: takeawaysText
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        quiz,
        status: finalStatus,
        sortOrder: (Number(chapterNumber) || 1) * 10,
      };
      const res = await fetch(
        isNew
          ? "/api/learn/chapters"
          : `/api/learn/chapters/${encodeURIComponent(editingChapter!.id)}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed saving chapter");
      await loadAll();
      setEditingChapter(undefined);
      onToast("ok", isNew ? `Created "${title.trim()}".` : `Saved "${title.trim()}".`);
    } catch (err) {
      onToast("err", err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteChapter(ch: LearningChapter) {
    if (!window.confirm(`Delete chapter "${ch.title}"?`)) return;
    try {
      const res = await fetch(`/api/learn/chapters/${encodeURIComponent(ch.id)}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error("Delete failed");
      await loadAll();
      onToast("ok", `Deleted "${ch.title}".`);
    } catch {
      onToast("err", "Could not delete chapter.");
    }
  }

  if (loading) {
    return (
      <div className={cn(CARD_CLASS, "flex items-center justify-center py-16 text-[#6b7280]")}>
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading learning modules...
      </div>
    );
  }

  if (editingChapter !== undefined && activeModule) {
    return (
      <div className="space-y-5">
        <div className={cn(CARD_CLASS, "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5")}>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingChapter(undefined)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-[#f5f6fa]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <span className="text-[14.5px] font-semibold text-[#111827]">
              Module {activeModule.moduleNumber} ·{" "}
              {editingChapter === null ? "New Chapter" : `Edit Ch. ${editingChapter.chapterNumber}`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveChapter()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[13.5px] font-medium text-[#111827] hover:bg-[#f5f6fa]"
            >
              <Save className="h-4 w-4" />
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveChapter("published")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#be1f24] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#9f191d]"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save &amp; Publish
            </button>
          </div>
        </div>

        {/* AI Graphical Chapter Generator */}
        <div className={cn(CARD_CLASS, "p-4")}>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
              placeholder='Topic to generate with AI (e.g. "Market Regulators & Their Role")'
              className="min-w-[260px] flex-1 rounded-lg border border-[#d1d5db] px-3.5 py-2 text-[13.5px] focus:border-[#1e3a8a] focus:outline-none"
            />
            <button
              type="button"
              disabled={generating || aiTopic.trim().length < 3}
              onClick={() => void handleGenerateChapter()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-[#162d6b] disabled:opacity-60"
            >
              {generating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {generating ? "Generating..." : "Generate Graphical Chapter"}
            </button>
          </div>
          <p className="mt-1.5 text-[11.5px] text-[#6b7280]">
            Available visual tokens:{" "}
            <code className="rounded bg-[#f1f5f9] px-1">[[visual:market-ecosystem]]</code>{" "}
            <code className="rounded bg-[#f1f5f9] px-1">[[visual:candlestick-anatomy]]</code>{" "}
            <code className="rounded bg-[#f1f5f9] px-1">[[visual:inflation-vs-investing]]</code>{" "}
            <code className="rounded bg-[#f1f5f9] px-1">[[visual:asset-risk-return]]</code>{" "}
            <code className="rounded bg-[#f1f5f9] px-1">[[calc:sip]]</code>
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="text-[12.5px] font-medium text-[#374151]">Ch. #</label>
                  <input
                    type="number"
                    min={1}
                    value={chapterNumber}
                    onChange={(e) => setChapterNumber(Number(e.target.value))}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-[12.5px] font-medium text-[#374151]">Title *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (editingChapter === null) setSlug(slugify(e.target.value));
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="text-[12.5px] font-medium text-[#374151]">Summary</label>
                <input
                  type="text"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[12.5px] font-medium text-[#374151]">
                    Chapter Content &amp; Visuals
                  </label>
                  <div className="inline-flex rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-0.5 text-[12px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setPreviewTab("preview")}
                      className={cn(
                        "rounded-md px-2.5 py-1",
                        previewTab === "preview"
                          ? "bg-white text-[#1e3a8a] shadow-sm"
                          : "text-[#6b7280]"
                      )}
                    >
                      Live Graphical Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab("html")}
                      className={cn(
                        "rounded-md px-2.5 py-1",
                        previewTab === "html"
                          ? "bg-white text-[#1e3a8a] shadow-sm"
                          : "text-[#6b7280]"
                      )}
                    >
                      HTML Code
                    </button>
                  </div>
                </div>

                {previewTab === "preview" ? (
                  <div className="mt-2 min-h-[380px] rounded-xl border border-[#d1d5db] bg-white p-5">
                    {contentHtml.trim() ? (
                      <>
                        <LearnChapterBody html={contentHtml} />
                        <LearnQuiz items={quiz} />
                      </>
                    ) : (
                      <p className="text-[13.5px] text-[#9ca3af]">
                        Generate a graphical chapter with AI above or write HTML directly.
                      </p>
                    )}
                  </div>
                ) : (
                  <textarea
                    rows={18}
                    value={contentHtml}
                    onChange={(e) => setContentHtml(e.target.value)}
                    className={cn(INPUT_CLASS, "font-mono text-[12.5px]")}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className={cn(CARD_CLASS, "p-5 space-y-4")}>
              <div>
                <label className="text-[12.5px] font-medium text-[#374151]">URL Slug</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className={cn(INPUT_CLASS, "font-mono text-[12.5px]")}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12.5px] font-medium text-[#374151]">Read Time (m)</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={readTimeMinutes}
                    onChange={(e) => setReadTimeMinutes(Number(e.target.value))}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="text-[12.5px] font-medium text-[#374151]">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as PageStatus)}
                    className={INPUT_CLASS}
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[12.5px] font-medium text-[#374151]">
                  Key Takeaways (1 per line)
                </label>
                <textarea
                  rows={5}
                  value={takeawaysText}
                  onChange={(e) => setTakeawaysText(e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div className="text-[12px] text-[#6b7280]">
                Interactive quiz questions attached:{" "}
                <strong className="text-[#111827]">{quiz.length}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className={cn(CARD_CLASS, "flex flex-wrap items-center justify-between gap-3 px-6 py-4")}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f0ff] text-[#1e3a8a]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-[16.5px] font-semibold text-[#111827]">
              InvestingRadar Learn Academy
            </h2>
            <p className="text-[13px] text-[#6b7280]">
              {modules.length} modules · {chapters.length} chapter(s) created. Add or AI-generate visual chapters with SVG diagrams &amp; quizzes.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/learn"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-[13px] font-medium text-[#111827] hover:bg-[#f5f6fa]"
          >
            Open /learn
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={openNewChapter}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#162d6b]"
          >
            <Plus className="h-4 w-4" />
            New Chapter
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Modules Selector List */}
        <div className={cn(CARD_CLASS, "divide-y divide-[#f1f5f9] lg:col-span-4")}>
          {modules.map((m) => {
            const count = chapters.filter((c) => c.moduleId === m.id).length;
            const active = activeModule?.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModuleId(m.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition",
                  active
                    ? "border-l-4 border-l-[#1e3a8a] bg-[#eff6ff]"
                    : "hover:bg-[#f8fafc]"
                )}
              >
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-semibold text-[#111827]">
                    {m.moduleNumber}. {m.title}
                  </div>
                  <div className="text-[11.5px] text-[#6b7280]">
                    {m.level} · {count}/{m.plannedChapterCount} written
                  </div>
                </div>
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: m.accentColor }}
                />
              </button>
            );
          })}
        </div>

        {/* Chapters for Selected Module */}
        <div className={cn(CARD_CLASS, "lg:col-span-8")}>
          <div className="flex items-center justify-between border-b border-[#ebeef3] px-5 py-3.5">
            <h3 className="text-[15px] font-semibold text-[#111827]">
              {activeModule
                ? `Module ${activeModule.moduleNumber}: ${activeModule.title}`
                : "Select a module"}
            </h3>
            {activeModule && (
              <Link
                href={`/learn/${activeModule.slug}`}
                target="_blank"
                className="text-[12.5px] font-semibold text-[#1e3a8a] hover:underline"
              >
                View module ↗
              </Link>
            )}
          </div>
          <div className="divide-y divide-[#ebeef3]">
            {moduleChapters.length === 0 ? (
              <div className="px-6 py-12 text-center text-[13.5px] text-[#6b7280]">
                No chapters written in this module yet. Click <strong>New Chapter</strong> to write or generate one with AI.
              </div>
            ) : (
              moduleChapters.map((ch) => (
                <div
                  key={ch.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-[#f8fafc]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#111827]">
                        {ch.chapterNumber}. {ch.title}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                          ch.status === "published"
                            ? "bg-[#daf3e4] text-[#047857]"
                            : "bg-[#fff4d6] text-[#d97706]"
                        )}
                      >
                        {ch.status === "published" ? "Live" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[12.5px] text-[#6b7280]">
                      {ch.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditChapter(ch)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#e8f0ff] px-3 py-1.5 text-[12.5px] font-medium text-[#1e3a8a]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    {activeModule && (
                      <Link
                        href={`/learn/${activeModule.slug}/${ch.slug}`}
                        target="_blank"
                        className="rounded-lg border border-[#e5e7eb] p-1.5 text-[#1e3a8a] hover:bg-[#eff6ff]"
                        title="Open live chapter"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleDeleteChapter(ch)}
                      className="rounded-lg bg-[#ffe2e5] p-1.5 text-[#dc2626] hover:bg-[#ffd0d5]"
                      title="Delete chapter"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
