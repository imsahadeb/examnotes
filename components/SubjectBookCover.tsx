import type { CSSProperties } from "react";

interface SubjectBookCoverProps {
  slug: string;
  moduleNumber: number;
  title: string;
  accentColor: string;
  chapterCount: number;
}

function SubjectEmblem({ slug, color }: { slug: string; color: string }) {
  const s = slug.toLowerCase();
  const strokeProps = {
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  if (s.includes("polity")) {
    // Parliament dome + pillars
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path d="M12 30h40M16 30v17M24 30v17M32 30v17M40 30v17M48 30v17M10 47h44M8 52h48" {...strokeProps} />
        <path d="M18 30a14 14 0 0 1 28 0" {...strokeProps} fill={color} fillOpacity="0.1" />
        <path d="M32 10v6M29 12h6" {...strokeProps} />
      </svg>
    );
  }
  if (s.includes("history")) {
    // Heritage arch / compass scroll
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path d="M14 52V28c0-10 18-18 18-18s18 8 18 18v24H14Z" {...strokeProps} fill={color} fillOpacity="0.08" />
        <path d="M23 52V34a9 9 0 0 1 18 0v18" {...strokeProps} />
        <line x1="8" y1="52" x2="56" y2="52" {...strokeProps} />
        <circle cx="32" cy="21" r="2.2" fill={color} />
      </svg>
    );
  }
  if (s.includes("geography")) {
    // Globe & meridian lines
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <circle cx="32" cy="32" r="20" {...strokeProps} fill={color} fillOpacity="0.08" />
        <ellipse cx="32" cy="32" rx="9" ry="20" {...strokeProps} />
        <path d="M13 25h38M13 39h38M12 32h40" {...strokeProps} />
      </svg>
    );
  }
  if (s.includes("economy")) {
    // Rising bar chart + trend arrow
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path d="M10 50h44M10 50V14" {...strokeProps} />
        <rect x="17" y="36" width="7" height="14" rx="1" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.6" />
        <rect x="29" y="28" width="7" height="22" rx="1" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.6" />
        <rect x="41" y="20" width="7" height="30" rx="1" fill={color} fillOpacity="0.5" stroke={color} strokeWidth="1.6" />
        <path d="M17 28l11-7 10 3 10-10m0 0h-6m6 0v6" {...strokeProps} />
      </svg>
    );
  }
  if (s.includes("science")) {
    // Atom orbitals
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <ellipse cx="32" cy="32" rx="22" ry="9" {...strokeProps} transform="rotate(0 32 32)" />
        <ellipse cx="32" cy="32" rx="22" ry="9" {...strokeProps} transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="22" ry="9" {...strokeProps} transform="rotate(-60 32 32)" />
        <circle cx="32" cy="32" r="4" fill={color} />
      </svg>
    );
  }
  if (s.includes("quant") || s.includes("aptitude")) {
    // Set square / geometry & pi
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <polygon points="14,50 14,14 50,50" {...strokeProps} fill={color} fillOpacity="0.09" />
        <polygon points="21,43 21,29 35,43" {...strokeProps} />
        <path d="M36 18h16M40 18v12m8-12v12" {...strokeProps} />
      </svg>
    );
  }
  if (s.includes("reasoning")) {
    // Logic cube / connected nodes
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path d="M32 10l18 10v22L32 52 14 42V20l18-10Z" {...strokeProps} fill={color} fillOpacity="0.08" />
        <path d="M14 20l18 10 18-10M32 30v22" {...strokeProps} />
        <circle cx="32" cy="10" r="3" fill={color} />
        <circle cx="50" cy="20" r="3" fill={color} />
        <circle cx="14" cy="20" r="3" fill={color} />
        <circle cx="32" cy="52" r="3" fill={color} />
      </svg>
    );
  }
  if (s.includes("english")) {
    // Fountain nib & ink line
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path d="M32 11l14 21-8 16H26l-8-16 14-21Z" {...strokeProps} fill={color} fillOpacity="0.1" />
        <line x1="32" y1="11" x2="32" y2="30" {...strokeProps} />
        <circle cx="32" cy="33" r="3" {...strokeProps} fill="#ffffff" />
        <line x1="16" y1="53" x2="48" y2="53" {...strokeProps} />
      </svg>
    );
  }
  if (s.includes("static-gk") || s.includes("current")) {
    // Compass star / atlas emblem
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <circle cx="32" cy="32" r="20" {...strokeProps} fill={color} fillOpacity="0.08" />
        <polygon points="32,14 36.5,27.5 50,32 36.5,36.5 32,50 27.5,36.5 14,32 27.5,27.5" {...strokeProps} fill={color} fillOpacity="0.2" />
        <circle cx="32" cy="32" r="2.8" fill={color} />
      </svg>
    );
  }
  if (s.includes("environment")) {
    // Botanical leaf
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path d="M16 48C14 24 32 14 50 14c0 18-10 36-34 34Z" {...strokeProps} fill={color} fillOpacity="0.12" />
        <path d="M14 50L42 22M26 38v-8m8 0h-8" {...strokeProps} />
      </svg>
    );
  }
  if (s.includes("computer")) {
    // Processor chip
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <rect x="20" y="20" width="24" height="24" rx="3" {...strokeProps} fill={color} fillOpacity="0.12" />
        <rect x="26" y="26" width="12" height="12" rx="1" {...strokeProps} />
        <path d="M26 12v8M32 12v8M38 12v8M26 44v8M32 44v8M38 44v8M12 26h8M12 32h8M12 38h8M44 26h8M44 32h8M44 38h8" {...strokeProps} />
      </svg>
    );
  }
  // Ethics / default: balance scales
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
      <path d="M32 12v38M22 50h20M14 20h36" {...strokeProps} />
      <path d="M14 20l-6 14h12l-6-14ZM50 20l-6 14h12l-6-14Z" {...strokeProps} fill={color} fillOpacity="0.12" />
      <circle cx="32" cy="12" r="2.5" fill={color} />
    </svg>
  );
}

export function SubjectBookCover({
  slug,
  moduleNumber,
  title,
  accentColor,
  chapterCount,
}: SubjectBookCoverProps) {
  const numStr = String(moduleNumber).padStart(2, "0");
  const coverStyle = {
    "--book-accent": accentColor,
  } as CSSProperties;

  return (
    <div className="en-book-stage" style={coverStyle}>
      <div className="en-book-3d">
        {/* Stacked paper edge peeking behind the right cover edge */}
        <div className="en-book-pages-edge" aria-hidden="true" />

        {/* Hardcover face */}
        <div className="relative flex aspect-[4/5] w-full overflow-hidden rounded-[3px] border border-[#d6d3d1] bg-[#fffefb]">
          {/* Colored cloth spine */}
          <div
            className="flex w-[14px] shrink-0 flex-col items-center justify-between py-3"
            style={{
              background: `linear-gradient(180deg, ${accentColor} 0%, ${accentColor}e6 60%, #0f172a 140%)`,
            }}
          >
            <span className="h-3 w-px bg-white/40" />
            <span className="h-3 w-px bg-white/40" />
          </div>

          {/* Spine hinge shadow */}
          <div
            className="w-[6px] shrink-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(15,23,42,0.14) 0%, rgba(15,23,42,0.03) 65%, transparent 100%)",
            }}
          />

          {/* Main printed cover layout */}
          <div className="relative flex flex-1 flex-col justify-between p-3.5 sm:p-4">
            {/* Subtle top accent stripe */}
            <div
              className="absolute inset-x-0 top-0 h-[4px]"
              style={{ backgroundColor: accentColor }}
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.12em]"
                style={{ color: accentColor }}
              >
                Book {numStr}
              </span>
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#64748b] tabular-nums">
                {chapterCount} ch.
              </span>
            </div>

            {/* Subject Emblem */}
            <div className="my-auto flex flex-col items-center justify-center py-2 text-center">
              <div className="en-book-emblem flex h-[74px] w-[74px] items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f8fafc] transition-transform duration-300">
                <SubjectEmblem slug={slug} color={accentColor} />
              </div>
              <div
                className="mt-3 h-[2px] w-8"
                style={{ backgroundColor: accentColor }}
              />
              <div className="mt-2 font-serif text-[13.5px] font-semibold leading-snug text-[#111827] line-clamp-2 sm:text-[14px]">
                {title}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e5e7eb] pt-1.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
              <span>ExamNotes</span>
              <span style={{ color: accentColor }}>Edition</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
