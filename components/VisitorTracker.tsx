"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const SESSION_KEY = "md_visitor_session_v1";
const SESSION_TIMEOUT_MS = 1000 * 60 * 30; // 30-minute inactivity session window
const HEARTBEAT_MS = 180_000;

function getOrRotateSessionId(): string {
  try {
    const now = Date.now();
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { id?: string; lastAt?: number };
      if (
        parsed?.id &&
        typeof parsed.lastAt === "number" &&
        now - parsed.lastAt < SESSION_TIMEOUT_MS
      ) {
        window.localStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ id: parsed.id, lastAt: now })
        );
        return parsed.id;
      }
    }
    const fresh =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `s-${now}-${Math.random().toString(36).slice(2, 12)}`;
    window.localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ id: fresh, lastAt: now })
    );
    return fresh;
  } catch {
    return `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function sendBeaconEvent(payload: {
  sessionId: string;
  type: "pageview" | "search" | "heartbeat";
  path: string;
  searchQuery?: string;
  referrer?: string;
}) {
  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/analytics/track", blob)) return;
    }
  } catch {
    // Fallback to keepalive fetch
  }
  fetch("/api/analytics/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

function TrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedRef = useRef<string>("");
  const currentPathRef = useRef<string>("/");

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const query = searchParams?.get("q")?.trim() || "";
    const fullKey = `${pathname}?q=${query}`;
    currentPathRef.current = pathname;

    if (lastTrackedRef.current === fullKey) return;
    lastTrackedRef.current = fullKey;

    const sessionId = getOrRotateSessionId();
    const referrer = typeof document !== "undefined" ? document.referrer || "" : "";

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        type: query ? "search" : "pageview",
        path: pathname,
        searchQuery: query || undefined,
        referrer,
      }),
      keepalive: true,
    })
      .then(() => {
        window.dispatchEvent(new CustomEvent("md:traffic-updated"));
      })
      .catch(() => undefined);
  }, [pathname, searchParams]);

  // Gentle 45s heartbeat only while tab is visible
  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const sessionId = getOrRotateSessionId();
      sendBeaconEvent({
        sessionId,
        type: "heartbeat",
        path: currentPathRef.current,
      });
    }, HEARTBEAT_MS);
    return () => window.clearInterval(timer);
  }, [pathname]);

  return null;
}

export function VisitorTracker() {
  return (
    <Suspense fallback={null}>
      <TrackerInner />
    </Suspense>
  );
}
