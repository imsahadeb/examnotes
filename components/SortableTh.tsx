"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SortDir = "asc" | "desc";

export interface SortState<K extends string = string> {
  key: K;
  dir: SortDir;
}

export function toggleSort<K extends string>(
  prev: SortState<K> | null,
  key: K,
  defaultDir: SortDir = "asc"
): SortState<K> {
  if (prev && prev.key === key) {
    return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
  }
  return { key, dir: defaultDir };
}

export function compareValues(
  a: string | number | null | undefined,
  b: string | number | null | undefined,
  dir: SortDir
): number {
  const aMissing = a === null || a === undefined || a === "" || (typeof a === "number" && !Number.isFinite(a));
  const bMissing = b === null || b === undefined || b === "" || (typeof b === "number" && !Number.isFinite(b));
  if (aMissing && bMissing) return 0;
  // Always sink missing values to the bottom regardless of sort direction
  if (aMissing) return 1;
  if (bMissing) return -1;

  let cmp = 0;
  if (typeof a === "number" && typeof b === "number") {
    cmp = a - b;
  } else {
    cmp = String(a).localeCompare(String(b), "en", { sensitivity: "base", numeric: true });
  }
  return dir === "asc" ? cmp : -cmp;
}

export function parseDateMs(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const ms = new Date(raw).getTime();
  return Number.isFinite(ms) ? ms : null;
}

export function SortableTh<K extends string>({
  label,
  sortKey,
  sort,
  onSort,
  align = "left",
  className,
}: {
  label: string;
  sortKey: K;
  sort: SortState<K> | null;
  onSort: (key: K) => void;
  align?: "left" | "right" | "center";
  className?: string;
}) {
  const active = sort?.key === sortKey;
  return (
    <th
      aria-sort={
        active ? (sort!.dir === "asc" ? "ascending" : "descending") : "none"
      }
      className={cn(
        align === "right"
          ? "text-right"
          : align === "center"
          ? "text-center"
          : "text-left",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          "inline-flex items-center gap-1 whitespace-nowrap font-inherit transition hover:text-[#1e3a8a]",
          align === "right" && "ml-auto flex-row-reverse",
          align === "center" && "mx-auto",
          active && "text-[#1e3a8a]"
        )}
      >
        <span>{label}</span>
        {active ? (
          sort!.dir === "asc" ? (
            <ArrowUp className="h-3 w-3 shrink-0" />
          ) : (
            <ArrowDown className="h-3 w-3 shrink-0" />
          )
        ) : (
          <ArrowUpDown className="h-3 w-3 shrink-0 opacity-40" />
        )}
      </button>
    </th>
  );
}
