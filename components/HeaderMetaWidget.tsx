"use client";

import { useEffect, useState } from "react";
import { Cloud, CloudRain, CloudSun, Sun } from "lucide-react";

interface WeatherState {
  city: string;
  tempC: number | null;
  condition: string;
  code: number;
}

interface TrafficSummary {
  totalVisits: number;
  totalPageviews: number;
  activeNow: number;
}

function formatCompactCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return n.toLocaleString("en-IN");
}

function WeatherIcon({ code }: { code: number }) {
  if (code === 0) return <Sun className="h-3.5 w-3.5 text-amber-500" />;
  if (code <= 2) return <CloudSun className="h-3.5 w-3.5 text-amber-500" />;
  if (code >= 51 && code <= 82) return <CloudRain className="h-3.5 w-3.5 text-sky-600" />;
  return <Cloud className="h-3.5 w-3.5 text-slate-500" />;
}

function formatIstStamp(now: Date): string {
  const dayDate = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(now);
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
    .format(now)
    .toUpperCase();
  return `${dayDate.replace(",", "").toUpperCase()} · ${time} IST`;
}

export function HeaderMetaWidget() {
  const [stamp, setStamp] = useState<string>("");
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [traffic, setTraffic] = useState<TrafficSummary | null>(null);

  useEffect(() => {
    const updateClock = () => setStamp(formatIstStamp(new Date()));
    const raf = window.requestAnimationFrame(updateClock);
    const clockTimer = window.setInterval(updateClock, 30_000);

    fetch("/api/weather")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: WeatherState | null) => {
        if (data && data.tempC !== null) setWeather(data);
      })
      .catch(() => undefined);

    const loadTraffic = () => {
      fetch("/api/analytics/summary", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: TrafficSummary | null) => {
          if (data && typeof data.totalVisits === "number") setTraffic(data);
        })
        .catch(() => undefined);
    };
    loadTraffic();
    const onTrafficUpdated = () => loadTraffic();
    window.addEventListener("md:traffic-updated", onTrafficUpdated);
    const trafficTimer = window.setInterval(loadTraffic, 30_000);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(clockTimer);
      window.clearInterval(trafficTimer);
      window.removeEventListener("md:traffic-updated", onTrafficUpdated);
    };
  }, []);

  if (!stamp) {
    return (
      <div className="hidden h-4 w-[240px] items-center xl:flex" aria-hidden="true" />
    );
  }

  return (
    <div className="hidden items-center gap-2.5 border-l border-black/15 pl-3 text-[11px] font-medium text-gray-600 whitespace-nowrap lg:flex">
      <span className="font-mono tracking-tight text-[#171725]">{stamp}</span>
      {weather && weather.tempC !== null && (
        <>
          <span className="text-black/20">|</span>
          <span
            className="inline-flex items-center gap-1 font-semibold text-[#171725]"
            title={`${weather.city}: ${weather.condition}`}
          >
            <WeatherIcon code={weather.code} />
            <span className="font-mono tabular-nums">{weather.tempC}°C</span>
            <span className="hidden text-gray-500 xl:inline">{weather.city}</span>
          </span>
        </>
      )}
      {traffic && (
        <>
          <span className="text-black/20">|</span>
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-2 py-0.5 text-[10.5px] font-semibold text-[#047857]"
            title={`${traffic.totalVisits.toLocaleString("en-IN")} total site visits · ${traffic.totalPageviews.toLocaleString("en-IN")} pageviews · ${traffic.activeNow} active now`}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="font-mono tabular-nums">{traffic.activeNow} live</span>
            <span className="text-emerald-300">·</span>
            <span className="font-mono tabular-nums text-[#171725]">
              {formatCompactCount(traffic.totalVisits)}{" "}
              {traffic.totalVisits === 1 ? "visit" : "visits"}
            </span>
          </span>
        </>
      )}
    </div>
  );
}
