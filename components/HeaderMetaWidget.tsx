"use client";

import { useEffect, useState } from "react";
import { Cloud, CloudRain, CloudSun, Sun } from "lucide-react";

interface WeatherState {
  city: string;
  tempC: number | null;
  condition: string;
  code: number;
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

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(clockTimer);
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
    </div>
  );
}
