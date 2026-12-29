"use client";

import { useEffect, useState } from "react";
import { DEFAULT_NAV_ITEMS } from "@/lib/default-nav";
import type { NavItem } from "@/lib/types";

let cachedClientNav: NavItem[] | null = null;
let inflightNavPromise: Promise<NavItem[]> | null = null;

function mergeCalculatorNavFallback(items: NavItem[]): NavItem[] {
  const hasCalculatorsOrMore = items.some(
    (item) =>
      item.href.startsWith("/calculators") ||
      item.id === "nav-main-more" ||
      (item.location === "main" &&
        !item.parentId &&
        item.label.trim().toLowerCase() === "more")
  );
  if (hasCalculatorsOrMore) return items;

  const defaultMoreItems = DEFAULT_NAV_ITEMS.filter(
    (item) => item.id === "nav-main-more" || item.parentId === "nav-main-more"
  );
  if (defaultMoreItems.length === 0) return items;
  return [...items, ...defaultMoreItems];
}

async function fetchPublicNavItems(force = false): Promise<NavItem[]> {
  if (!force && cachedClientNav) return cachedClientNav;
  if (!force && inflightNavPromise) return inflightNavPromise;

  const p = fetch("/api/nav-items", { cache: force ? "no-store" : "default" })
    .then(async (res) => {
      if (!res.ok) return cachedClientNav ?? DEFAULT_NAV_ITEMS;
      const data = (await res.json()) as { items?: NavItem[] };
      const rawList =
        Array.isArray(data.items) && data.items.length > 0
          ? data.items
          : DEFAULT_NAV_ITEMS;
      const list = mergeCalculatorNavFallback(rawList);
      cachedClientNav = list;
      return list;
    })
    .catch(() => cachedClientNav ?? DEFAULT_NAV_ITEMS)
    .finally(() => {
      inflightNavPromise = null;
    });

  inflightNavPromise = p;
  return p;
}

export function broadcastNavUpdate(): void {
  cachedClientNav = null;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("ir-nav-updated"));
  }
}

export function useNavItems(): NavItem[] {
  const [items, setItems] = useState<NavItem[]>(
    () => cachedClientNav ?? DEFAULT_NAV_ITEMS
  );

  useEffect(() => {
    let active = true;
    void fetchPublicNavItems().then((list) => {
      if (active) setItems(list);
    });
    const onUpdated = () => {
      void fetchPublicNavItems(true).then((list) => {
        if (active) setItems(list);
      });
    };
    window.addEventListener("ir-nav-updated", onUpdated);
    return () => {
      active = false;
      window.removeEventListener("ir-nav-updated", onUpdated);
    };
  }, []);

  return items;
}
