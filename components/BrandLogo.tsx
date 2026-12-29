import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  siteName = "InvestingRadar",
  size = "md",
  variant = "light",
  surfaceBorder,
  responsiveCompact = false,
}: {
  siteName?: string;
  size?: "sm" | "md";
  variant?: "light" | "dark";
  surfaceBorder?: "light" | "dark";
  responsiveCompact?: boolean;
}) {
  const isDark = variant === "dark";
  const borderOnLight = surfaceBorder === "light";
  const lower = siteName.toLowerCase();
  const isBrandLogo =
    lower === "investingradar" ||
    lower === "investing radar" ||
    lower === "investingradar.in" ||
    lower === "sharemarkets" ||
    lower === "share markets" ||
    lower === "sharemarkets.live" ||
    lower === "marketdesk" ||
    lower === "marketsdaily" ||
    lower === "markets daily";
  const heightClass = responsiveCompact
    ? "h-[20px] sm:h-[26px] md:h-[30px]"
    : size === "sm"
      ? "h-[30px]"
      : "h-[36px]";
  const src =
    isDark && !borderOnLight
      ? "/logo-investingradar-dark.svg"
      : "/logo-investingradar.svg";

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center"
      aria-label={isBrandLogo ? "InvestingRadar" : siteName}
    >
      {isBrandLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt="InvestingRadar"
          width={408}
          height={64}
          decoding="async"
          className={cn(heightClass, "w-auto select-none")}
        />
      ) : (
        <span
          className={cn(
            "font-display inline-flex items-center justify-center rounded-[3px] border font-bold uppercase tracking-[0.03em]",
            size === "sm"
              ? "px-2.5 py-[6px] text-[19px]"
              : "px-3 py-[7px] text-[23px]",
            isDark
              ? "border-white/25 bg-[#be1f24] text-white"
              : "border-[#171725] bg-[#171725] text-white"
          )}
        >
          <span className="brand-cap-center">{siteName}</span>
        </span>
      )}
    </Link>
  );
}
