"use client";

import { useMemo, useState } from "react";
import { Check, Lock, Share2 } from "lucide-react";
import type {
  SeriesTestCategory,
  SeriesTestMode,
  TestSeriesCollection,
} from "@/lib/test-series-catalog";

export type TestCountsMap = Record<
  string,
  { totalAttempts: number; uniqueUsers: number }
>;

export function TestSeriesSection({
  seriesList,
  testCounts,
  enrolledModuleIds,
  onToggleEnroll,
}: {
  seriesList: TestSeriesCollection[];
  testCounts: TestCountsMap;
  enrolledModuleIds: Set<string>;
  onToggleEnroll?: (moduleId: string, nextEnrolled: boolean) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [seriesFilter, setSeriesFilter] = useState<"all" | "subject" | "full_length">("all");
  const [mode, setMode] = useState<SeriesTestMode>("mock");
  const [category, setCategory] = useState<SeriesTestCategory | "">("");
  const [addedLocal, setAddedLocal] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSeries = useMemo(
    () =>
      seriesFilter === "all"
        ? seriesList
        : seriesList.filter((s) => s.kind === seriesFilter),
    [seriesList, seriesFilter]
  );

  function getSeriesBadgeLabel(s: TestSeriesCollection): string {
    if (s.kind === "full_length") return "Full-Length GS";
    return s.title.replace(/\s*Test Series$/i, "").trim();
  }

  const selected = useMemo(
    () => seriesList.find((s) => s.id === selectedId) ?? null,
    [seriesList, selectedId]
  );

  function shareSeries(seriesId: string) {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/progress?series=${encodeURIComponent(seriesId)}`
        : "";
    if (url) void navigator.clipboard?.writeText(url);
    setCopiedId(seriesId);
    setTimeout(() => setCopiedId(null), 1800);
  }

  function isSeriesAdded(s: TestSeriesCollection): boolean {
    if (s.moduleId) return enrolledModuleIds.has(s.moduleId);
    return Boolean(addedLocal[s.id]);
  }

  function toggleAddSeries(s: TestSeriesCollection) {
    if (s.moduleId && onToggleEnroll) {
      onToggleEnroll(s.moduleId, !enrolledModuleIds.has(s.moduleId));
      return;
    }
    setAddedLocal((prev) => ({ ...prev, [s.id]: !prev[s.id] }));
  }

  if (seriesList.length === 0) {
    return (
      <div className="rounded-md border border-[#cbd5e1] bg-white px-6 py-12 text-center text-[13px] text-[#64748b]">
        No test series available yet.
      </div>
    );
  }

  // DETAIL VIEW
  if (selected) {
    const totalAttempts = selected.tests.reduce(
      (sum, t) => sum + (testCounts[t.id]?.totalAttempts ?? 0),
      0
    );
    const joinedUsers = selected.tests.reduce(
      (sum, t) => sum + (testCounts[t.id]?.uniqueUsers ?? 0),
      0
    );
    const freeCount = selected.tests.filter((t) => t.free).length;

    const bullets: string[] = [];
    if (selected.counts.chapter > 0)
      bullets.push(`${selected.counts.chapter} Chapter Test`);
    if (selected.counts.subject > 0)
      bullets.push(`${selected.counts.subject} Subject Test`);
    if (selected.counts.full > 0)
      bullets.push(`${selected.counts.full} Full Length Test`);
    if (selected.counts.pyq > 0) bullets.push(`${selected.counts.pyq} PYQ Test`);
    if (selected.counts.pyst > 0) bullets.push(`${selected.counts.pyst} PYST Test`);
    for (const sb of selected.subjectBreakdown) {
      if (sb.count > 0) bullets.push(`${sb.name} (${sb.count})`);
    }

    const hasPyp = selected.tests.some((t) => t.mode === "pyp");
    const effectiveMode: SeriesTestMode = hasPyp ? mode : "mock";
    const modeTests = selected.tests.filter((t) => t.mode === effectiveMode);
    const categories = Array.from(
      new Set(modeTests.map((t) => t.category))
    ) as SeriesTestCategory[];
    const activeCat: SeriesTestCategory | "" =
      category && categories.includes(category) ? category : categories[0] ?? "";
    const visibleTests = modeTests.filter((t) => t.category === activeCat);
    const added = isSeriesAdded(selected);

    return (
      <div className="space-y-5">
        {/* Series Summary Header Card (clean neutral 1px border) */}
        <div className="rounded-md border border-[#cbd5e1] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="font-medium text-[#1e3a8a] hover:underline"
            >
              Test Series
            </button>
            <span>/</span>
            <span className="truncate text-[#334155]">{selected.title}</span>
          </div>

          <div className="mt-3">
            <span className="inline-flex rounded border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1e3a8a]">
              {getSeriesBadgeLabel(selected)}
            </span>
            <h2 className="mt-2 text-[20px] font-bold leading-snug text-[#111827]">
              {selected.title}
            </h2>
            <div className="mt-0.5 text-[12px] text-[#64748b]">
              Last updated on {selected.updatedLabel}
            </div>
          </div>

          {/* Non-zero summary strip */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[12.5px] text-[#334155]">
            <strong className="text-[#111827]">
              {selected.tests.length} Total{" "}
              {selected.tests.length === 1 ? "Test" : "Tests"}
            </strong>
            {freeCount > 0 && (
              <>
                <span className="text-[#cbd5e1]">|</span>
                <span className="rounded bg-[#16a34a] px-2 py-0.5 text-[11px] font-bold text-white">
                  {freeCount} FREE {freeCount === 1 ? "TEST" : "TESTS"}
                </span>
              </>
            )}
            {joinedUsers > 0 && (
              <>
                <span className="text-[#cbd5e1]">|</span>
                <span>{joinedUsers} Joined</span>
              </>
            )}
            {totalAttempts > 0 && (
              <>
                <span className="text-[#cbd5e1]">|</span>
                <span>{totalAttempts} Attempted</span>
              </>
            )}
            <span className="text-[#cbd5e1]">|</span>
            <span className="text-[#1e3a8a]">
              {selected.languages.join(", ")}
            </span>
          </div>

          {/* 3-column non-zero bullet breakdown */}
          {bullets.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 border-t border-[#f1f5f9] pt-4 text-[12.5px] text-[#475569] sm:grid-cols-3">
              {bullets.map((b, i) => (
                <div key={`${b}-${i}`}>• {b}</div>
              ))}
            </div>
          )}

          {/* Add & Share buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleAddSeries(selected)}
              className={`inline-flex h-9 items-center gap-1.5 rounded px-5 text-[12.5px] font-semibold transition ${
                added
                  ? "border border-[#bbf7d0] bg-[#f0fdf4] text-[#166534] hover:bg-[#dcfce7]"
                  : "bg-[#1e3a8a] text-white hover:bg-[#172e6e]"
              }`}
            >
              {added && <Check className="h-3.5 w-3.5" />}
              {added ? "Added to My Series" : "Add This Test Series"}
            </button>
            <button
              type="button"
              onClick={() => shareSeries(selected.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded border border-[#cbd5e1] bg-white px-4 text-[12.5px] font-semibold text-[#334155] hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              <Share2 className="h-3.5 w-3.5" />
              {copiedId === selected.id ? "Link Copied" : "Share"}
            </button>
          </div>
        </div>

        {/* Tab-wise Test List */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[15.5px] font-bold text-[#111827]">
              {selected.title} — All Tests ({selected.tests.length})
            </h3>
            <div className="flex items-center gap-2 text-[12px] font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode("mock");
                  setCategory("");
                }}
                className={`rounded-full px-3.5 py-1 transition ${
                  effectiveMode === "mock"
                    ? "bg-[#1e3a8a] text-white"
                    : "border border-[#cbd5e1] bg-white text-[#475569]"
                }`}
              >
                Mock Tests
              </button>
              {hasPyp && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("pyp");
                    setCategory("");
                  }}
                  className={`rounded-full px-3.5 py-1 transition ${
                    effectiveMode === "pyp"
                      ? "bg-[#1e3a8a] text-white"
                      : "border border-[#cbd5e1] bg-white text-[#475569]"
                  }`}
                >
                  PYPs
                </button>
              )}
            </div>
          </div>

          <div className="rounded-md border border-[#cbd5e1] bg-white">
            <div className="flex items-center gap-1 overflow-x-auto border-b border-[#cbd5e1] px-4 text-[12.5px] font-semibold">
              {categories.map((cat) => {
                const count = modeTests.filter((t) => t.category === cat).length;
                if (count === 0) return null;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`shrink-0 border-b-2 px-3 py-3 transition ${
                      activeCat === cat
                        ? "border-[#1e3a8a] text-[#1e3a8a]"
                        : "border-transparent text-[#64748b] hover:text-[#111827]"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[#e2e8f0]">
              {visibleTests.map((t) => {
                const userCnt = testCounts[t.id]?.uniqueUsers ?? 0;
                const isUpcoming =
                  Boolean(t.availableAt) &&
                  new Date(t.availableAt!).getTime() > Date.now();
                const availLabel = t.availableAt
                  ? new Date(t.availableAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "";

                return (
                  <div
                    key={t.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-[#f8fafc]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {t.free && (
                          <span className="rounded bg-[#16a34a] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            FREE
                          </span>
                        )}
                        {isUpcoming && (
                          <span className="rounded bg-[#fef2f2] px-1.5 py-0.5 text-[10px] font-bold text-[#b91c1c]">
                            UPCOMING
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-bold text-[#111827]">
                          {t.title}
                        </span>
                        {userCnt > 0 && (
                          <span className="text-[11.5px] text-[#64748b]">
                            • {userCnt} Users
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-[12px] text-[#64748b]">
                        <span>{t.questionCount} Questions</span>
                        <span>{t.maxMarks} Marks</span>
                        <span>{t.durationMinutes} Mins</span>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px]">
                        <span className="text-[#1e3a8a]">
                          {t.languages.join(", ")}
                        </span>
                        {isUpcoming && (
                          <span className="text-[#64748b]">
                            Available on {availLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isUpcoming ? (
                        <button
                          type="button"
                          disabled
                          className="h-8 rounded border border-[#e2e8f0] bg-[#f8fafc] px-4 text-[12px] font-semibold text-[#94a3b8]"
                        >
                          Available {availLabel}
                        </button>
                      ) : t.locked ? (
                        <button
                          type="button"
                          className="inline-flex h-8 items-center gap-1.5 rounded border border-[#1e3a8a] bg-white px-4 text-[12px] font-semibold text-[#1e3a8a] hover:bg-[#eff6ff]"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          Unlock Now
                        </button>
                      ) : (
                        <a
                          href={`/tests/${encodeURIComponent(t.id)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center rounded bg-[#1e3a8a] px-4 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
                        >
                          Start Now
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SERIES CARDS GRID (clean flat neutral 1px border — full subject name, no short circle badge)
  const subjectCount = seriesList.filter((s) => s.kind === "subject").length;
  const fullCount = seriesList.filter((s) => s.kind === "full_length").length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
        <button
          type="button"
          onClick={() => setSeriesFilter("all")}
          className={`rounded-full px-3.5 py-1 transition ${
            seriesFilter === "all"
              ? "bg-[#1e3a8a] text-white"
              : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1e3a8a]"
          }`}
        >
          All ({seriesList.length})
        </button>
        {subjectCount > 0 && (
          <button
            type="button"
            onClick={() => setSeriesFilter("subject")}
            className={`rounded-full px-3.5 py-1 transition ${
              seriesFilter === "subject"
                ? "bg-[#1e3a8a] text-white"
                : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1e3a8a]"
            }`}
          >
            Subject Tests ({subjectCount})
          </button>
        )}
        {fullCount > 0 && (
          <button
            type="button"
            onClick={() => setSeriesFilter("full_length")}
            className={`rounded-full px-3.5 py-1 transition ${
              seriesFilter === "full_length"
                ? "bg-[#b91c1c] text-white"
                : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#b91c1c]"
            }`}
          >
            Full-Length Tests ({fullCount})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredSeries.map((s) => {
          const freeCount = s.tests.filter((t) => t.free).length;
          const users = s.tests.reduce(
            (sum, t) => sum + (testCounts[t.id]?.uniqueUsers ?? 0),
            0
          );
          const bullets = [
            s.counts.chapter > 0 ? `${s.counts.chapter} Chapter Test` : null,
            s.counts.subject > 0 ? `${s.counts.subject} Subject Test` : null,
            s.counts.full > 0 ? `${s.counts.full} Full Length Test` : null,
            s.counts.pyq > 0 ? `${s.counts.pyq} PYQ Test` : null,
            s.counts.pyst > 0 ? `${s.counts.pyst} PYST Test` : null,
          ]
            .filter(Boolean)
            .slice(0, 4);

          return (
            <div
              key={s.id}
              className="flex flex-col justify-between rounded-md border border-[#cbd5e1] bg-white p-5 transition hover:border-[#94a3b8] hover:shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                      s.kind === "full_length"
                        ? "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]"
                        : "border-[#cbd5e1] bg-[#f8fafc] text-[#1e3a8a]"
                    }`}
                  >
                    {getSeriesBadgeLabel(s)}
                  </span>
                  {users > 0 && (
                    <span className="rounded bg-[#f8fafc] px-2 py-0.5 text-[11.5px] font-medium text-[#475569]">
                      {users} Users
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-[15.5px] font-bold leading-snug text-[#111827]">
                  {s.title}
                </h3>

                <div className="mt-1.5 text-[12.5px] text-[#475569]">
                  <strong className="text-[#111827]">
                    {s.tests.length} Total{" "}
                    {s.tests.length === 1 ? "Test" : "Tests"}
                  </strong>
                  {freeCount > 0 && (
                    <>
                      <span className="mx-1.5 text-[#cbd5e1]">|</span>
                      <span className="font-semibold text-[#16a34a]">
                        {freeCount} Free {freeCount === 1 ? "Test" : "Tests"}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-2.5 border-y border-[#f1f5f9] py-2 text-[12px] text-[#1e3a8a]">
                  {s.languages.join(", ")}
                </div>

                <ul className="mt-3 space-y-1.5 text-[12.5px] text-[#475569]">
                  {bullets.map((b, i) => (
                    <li key={`${b}-${i}`}>• {b}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedId(s.id);
                  setMode("mock");
                  setCategory("");
                }}
                className="mt-5 h-9 w-full rounded bg-[#1e3a8a] text-[12.5px] font-semibold text-white hover:bg-[#172e6e]"
              >
                View Test Series
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
