"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const LOCAL_LOGOS = new Set([
  "RELIANCE",
  "HDFCBANK",
  "ICICIBANK",
  "BHARTIARTL",
  "TCS",
  "INFY",
  "SBIN",
  "ITC",
  "KOTAKBANK",
  "LT",
  "NIFTY",
  "SENSEX",
  "SPX",
  "IXIC",
  "DJI",
]);

const BADGE_MAP: Record<string, { label: string; bg: string; fg: string }> = {
  RELIANCE: { label: "RIL", bg: "#0f3d7a", fg: "#ffffff" },
  HDFCBANK: { label: "HD", bg: "#004c8f", fg: "#ffffff" },
  ICICIBANK: { label: "IC", bg: "#b02a30", fg: "#ffffff" },
  BHARTIARTL: { label: "AT", bg: "#e40000", fg: "#ffffff" },
  TCS: { label: "TC", bg: "#1d4ed8", fg: "#ffffff" },
  INFY: { label: "IN", bg: "#007cc3", fg: "#ffffff" },
  SBIN: { label: "SB", bg: "#1c4b9e", fg: "#ffffff" },
  ITC: { label: "IT", bg: "#1e3a5f", fg: "#ffffff" },
  KOTAKBANK: { label: "KM", bg: "#ed1c24", fg: "#ffffff" },
  LT: { label: "LT", bg: "#0b3d91", fg: "#ffffff" },
  NIFTY: { label: "N50", bg: "#1e3a8a", fg: "#ffffff" },
  SENSEX: { label: "BSX", bg: "#b91c1c", fg: "#ffffff" },
  BANKNIFTY: { label: "BNF", bg: "#047857", fg: "#ffffff" },
  FINNIFTY: { label: "FIN", bg: "#6d28d9", fg: "#ffffff" },
  NIFTYIT: { label: "NIT", bg: "#0369a1", fg: "#ffffff" },
  SPX: { label: "SPX", bg: "#171725", fg: "#ffffff" },
  IXIC: { label: "NDQ", bg: "#0e7490", fg: "#ffffff" },
  "XAU/USD": { label: "Au", bg: "#b45309", fg: "#ffffff" },
  BTC: { label: "₿", bg: "#f59e0b", fg: "#171725" },
};

const PALETTE = [
  "#0f3d7a",
  "#b91c1c",
  "#047857",
  "#6d28d9",
  "#0369a1",
  "#b45309",
  "#334155",
];

function colorForSymbol(sym: string): string {
  let sum = 0;
  for (let i = 0; i < sym.length; i++) sum += sym.charCodeAt(i);
  return PALETTE[sum % PALETTE.length];
}

export function StockBadge({
  symbol,
  size = "md",
  className,
}: {
  symbol: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const key = symbol.toUpperCase().replace(/[^A-Z0-9._/-]/g, "");
  const isSpecial = key.includes("/") || key === "BTC" || key === "ETH" || key === "SOL" || key === "XRP";
  const src = LOCAL_LOGOS.has(key)
    ? `/logos/${key}.svg`
    : !isSpecial && key.length >= 2
    ? `/api/logo/${encodeURIComponent(key)}`
    : null;
  const sizeClass = size === "sm" ? "h-6 w-6 text-[8.5px]" : "h-7 w-7 text-[9.5px]";

  if (src && !imgFailed) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-black/10",
          sizeClass,
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${key} logo`}
          className="h-full w-full object-contain"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </span>
    );
  }

  const meta = BADGE_MAP[key] ?? {
    label: key.replace(/[^A-Z0-9]/g, "").slice(0, 2) || "MK",
    bg: colorForSymbol(key),
    fg: "#ffffff",
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-sans font-extrabold tracking-tight shadow-xs ring-1 ring-black/10",
        sizeClass,
        className
      )}
      style={{ backgroundColor: meta.bg, color: meta.fg }}
    >
      {meta.label}
    </span>
  );
}
