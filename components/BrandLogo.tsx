import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  siteName = "MarketsDaily",
  size = "md",
  variant = "light",
  surfaceBorder,
}: {
  siteName?: string;
  size?: "sm" | "md";
  variant?: "light" | "dark";
  surfaceBorder?: "light" | "dark";
}) {
  const iconSize = size === "sm" ? 30 : 36;
  const isDark = variant === "dark";
  const borderOnLight = surfaceBorder === "light";
  const lower = siteName.toLowerCase();
  const isMarketsDaily = lower === "marketsdaily" || lower === "markets daily";

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-2"
      aria-label={siteName}
    >
      {/* Official 02A MD Monogram + Diagonal Pulse Cut */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="12" fill="#be1f24" />
        <path
          d="M9 47V18H15.5L22.5 32L29.5 18H36V47H29.8V29.5L22.5 42.5L15.2 29.5V47H9Z"
          fill="#ffffff"
        />
        <path
          d="M39 18H45.2C52.5 18 56.2 23.2 56.2 32.5C56.2 41.8 52.5 47 45.2 47H39V18ZM45 41.2C48.6 41.2 50.1 38.2 50.1 32.5C50.1 26.8 48.6 23.8 45 23.8V41.2Z"
          fill="#ffffff"
        />
        <path
          d="M8 46L24 31L31.5 37L52.5 14"
          stroke="#be1f24"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 46L24 31L31.5 37L52.5 14"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44.5 14H53V22.5"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Option E — Compact Two-Tone Boxed Nameplate */}
      {isMarketsDaily ? (
        <span
          className={cn(
            "inline-flex items-stretch overflow-hidden rounded-[3px] border",
            size === "sm" ? "h-[30px]" : "h-[36px]",
            borderOnLight
              ? "border-[#be1f24]"
              : isDark
              ? "border-white/25"
              : "border-[#171725]"
          )}
        >
          <span
            className={cn(
              "font-display flex h-full items-center justify-center font-bold uppercase leading-none tracking-[0.03em]",
              size === "sm"
                ? "px-2.5 text-[19px]"
                : "px-3 text-[23px]",
              isDark ? "bg-[#be1f24] text-white" : "bg-[#171725] text-white"
            )}
          >
            <span className="-translate-y-[1.5px]">MARKETS</span>
          </span>
          <span
            className={cn(
              "font-display flex h-full items-center justify-center font-bold uppercase leading-none tracking-[0.03em]",
              size === "sm"
                ? "px-2.5 text-[19px]"
                : "px-3 text-[23px]",
              isDark ? "bg-white text-[#be1f24]" : "bg-white text-[#be1f24]"
            )}
          >
            <span className="-translate-y-[1.5px]">DAILY</span>
          </span>
        </span>
      ) : (
        <span
          className={cn(
            "font-display inline-flex items-center rounded-[3px] border px-2 py-[5px] font-bold uppercase leading-none tracking-[0.03em]",
            size === "sm" ? "text-[19px]" : "text-[23px]",
            isDark
              ? "border-white/25 bg-[#be1f24] text-white"
              : "border-[#171725] bg-[#171725] text-white"
          )}
        >
          {siteName}
        </span>
      )}
    </Link>
  );
}
