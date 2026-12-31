import Link from "next/link";
import { cn } from "@/lib/utils";

function ExamNotesMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect width="64" height="64" rx="12" fill="#b91c1c" />
      {/* Open notebook pages */}
      <path
        d="M11 19.5C11 17.6 12.6 16 14.5 16H27.5C29.9 16 32 17.4 32 19.5V48C32 46.2 29.9 45 27.5 45H14.5C12.6 45 11 43.4 11 41.5V19.5Z"
        fill="#ffffff"
      />
      <path
        d="M53 19.5C53 17.6 51.4 16 49.5 16H36.5C34.1 16 32 17.4 32 19.5V48C32 46.2 34.1 45 36.5 45H49.5C51.4 45 53 43.4 53 41.5V19.5Z"
        fill="#f8fafc"
      />
      {/* Navy spine crease */}
      <line x1="32" y1="19" x2="32" y2="48" stroke="#1e3a8a" strokeWidth="2.4" />
      {/* Clean ruled lines (left page) */}
      <line x1="16" y1="24" x2="27" y2="24" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="30.5" x2="27" y2="30.5" stroke="#93c5fd" strokeWidth="1.9" strokeLinecap="round" />
      <line x1="16" y1="37" x2="24.5" y2="37" stroke="#93c5fd" strokeWidth="1.9" strokeLinecap="round" />
      {/* Marker highlight & ruled lines (right page) */}
      <rect x="36.8" y="22.1" width="11.2" height="4" rx="1" fill="#fef08a" />
      <line x1="37" y1="30.5" x2="48" y2="30.5" stroke="#93c5fd" strokeWidth="1.9" strokeLinecap="round" />
      <line x1="37" y1="37" x2="45.5" y2="37" stroke="#93c5fd" strokeWidth="1.9" strokeLinecap="round" />
      {/* Crimson bookmark ribbon */}
      <path d="M44 16V26L46.5 23.6L49 26V16H44Z" fill="#b91c1c" />
    </svg>
  );
}

export function BrandLogo({
  siteName = "ExamNotes",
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
  const displayName =
    !siteName ||
    /investing\s*radar|markets\s*daily|market\s*desk|share\s*markets/i.test(
      siteName
    )
      ? "ExamNotes"
      : siteName;
  const isDark = variant === "dark";
  const borderOnLight = surfaceBorder === "light";
  const isDefaultName = /^exam\s*notes$/i.test(displayName.trim());

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-2 sm:gap-2.5"
      aria-label={displayName}
    >
      <ExamNotesMark
        className={cn(
          "transition-transform duration-150 group-hover:scale-[1.03]",
          responsiveCompact
            ? "h-8 w-8 sm:h-9 sm:w-9"
            : size === "sm"
              ? "h-8 w-8"
              : "h-9 w-9",
          isDark && !borderOnLight && "ring-1 ring-white/25 rounded-[7px]"
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-sans font-extrabold tracking-[-0.035em] leading-none",
            responsiveCompact
              ? "text-[18.5px] sm:text-[20px]"
              : size === "sm"
                ? "text-[18px]"
                : "text-[20px]"
          )}
        >
          {isDefaultName ? (
            <>
              <span className={isDark && !borderOnLight ? "text-white" : "text-[#1e3a8a]"}>
                Exam
              </span>
              <span className={isDark && !borderOnLight ? "text-[#fca5a5]" : "text-[#b91c1c]"}>
                Notes
              </span>
            </>
          ) : (
            <span className={isDark && !borderOnLight ? "text-white" : "text-[#1e3a8a]"}>
              {displayName}
            </span>
          )}
        </span>
        {isDefaultName && (
          <span
            className={cn(
              "mt-[3px] font-sans font-semibold uppercase tracking-[0.14em] leading-none",
              responsiveCompact ? "text-[7.5px] sm:text-[8.5px]" : size === "sm" ? "text-[7.5px]" : "text-[8.5px]",
              isDark && !borderOnLight ? "text-[#94a3b8]" : "text-[#64748b]"
            )}
          >
            Study Notes &amp; Mocks
          </span>
        )}
      </span>
    </Link>
  );
}
