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

// Module-level cache persists across client-side navigations so the header NEVER flickers
let cachedStamp = "";
let cachedWeather: WeatherState | null = null;
let cachedWeatherFetchedAt = 0;
let cachedTraffic: TrafficSummary | null = null;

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
  const [stamp, setStamp] = useState<string>(() => cachedStamp);
  const [weather, setWeather] = useState<WeatherState | null>(() => cachedWeather);
  const [traffic, setTraffic] = useState<TrafficSummary | null>(() => cachedTraffic);

  useEffect(() => {
    const updateClock = () => {
      const next = formatIstStamp(new Date());
      cachedStamp = next;
      setStamp(next);
    };
    const raf = window.requestAnimationFrame(updateClock);
    const clockTimer = window.setInterval(updateClock, 30_000);

    const loadWeather = (force = false) => {
      if (
        !force &&
        cachedWeather &&
        Date.now() - cachedWeatherFetchedAt < 2 * 60_000
      ) {
        return;
      }
      fetch("/api/weather", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: WeatherState | null) => {
          if (data && data.tempC !== null) {
            cachedWeather = data;
            cachedWeatherFetchedAt = Date.now();
            setWeather(data);
          }
        })
        .catch(() => undefined);
    };
    loadWeather();
    const onOnline = () => loadWeather(true);
    const onVisibility = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() - cachedWeatherFetchedAt > 30_000
      ) {
        loadWeather(true);
      }
    };
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisibility);
    const weatherTimer = window.setInterval(() => loadWeather(true), 5 * 60_000);

    const loadTraffic = () => {
      fetch("/api/analytics/summary", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: TrafficSummary | null) => {
          if (data && typeof data.totalVisits === "number") {
            cachedTraffic = data;
            setTraffic(data);
          }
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
      window.clearInterval(weatherTimer);
      window.clearInterval(trafficTimer);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("md:traffic-updated", onTrafficUpdated);
    };
  }, []);

  if (!stamp) {
    return (
      <div
        className="hidden h-[22px] w-[420px] items-center border-l border-black/15 pl-3 lg:flex"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="hidden items-center gap-2.5 border-l border-black/15 pl-3 text-[11px] font-medium text-gray-600 whitespace-nowrap lg:flex">
      <span className="font-mono tracking-tight text-[#171725]">{stamp}</span>
      {weather && weather.tempC !== null ? (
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
      ) : (
        <span className="inline-block w-[88px]" aria-hidden="true" />
      )}
      <span className="text-black/20">|</span>
      {traffic ? (
        <span
          className="inline-flex h-[22px] items-stretch overflow-hidden rounded-[3px] border border-[#be1f24] text-[10px] font-bold uppercase leading-none tracking-[0.03em]"
          title={`${traffic.totalVisits.toLocaleString("en-IN")} total site visits · ${traffic.totalPageviews.toLocaleString("en-IN")} pageviews · ${traffic.activeNow} active now`}
        >
          <span className="flex items-center gap-1 bg-[#be1f24] px-2 font-mono tabular-nums text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
            {traffic.activeNow} LIVE
          </span>
          <span className="flex items-center bg-white px-2 font-mono tabular-nums text-[#be1f24]">
            {formatCompactCount(traffic.totalVisits)} TOTAL{" "}
            {traffic.totalVisits === 1 ? "VISIT" : "VISITS"}
          </span>
        </span>
      ) : (
        <span
          className="inline-block h-[22px] w-[158px] rounded-[3px] bg-gray-100"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
