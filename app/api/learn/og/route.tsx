import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";

type GraphicKind =
  | "growth"
  | "shield"
  | "network"
  | "ladder"
  | "bell"
  | "spread"
  | "indices"
  | "arrows"
  | "terminal"
  | "clock"
  | "split"
  | "wave"
  | "compass"
  | "rights"
  | "depth";

function pickGraphicKind(slug: string, chapterNumber?: number): GraphicKind {
  const s = slug.toLowerCase();
  if (s.includes("invest") && s.includes("why")) return "growth";
  if (s.includes("regulator")) return "shield";
  if (s.includes("intermediar")) return "network";
  if (s.includes("funding") || s.includes("raise")) return "ladder";
  if (s.includes("ipo")) return "bell";
  if (s.includes("actually-work")) return "spread";
  if (s.includes("indic") || s.includes("nifty")) return "indices";
  if (s.includes("glossary") || s.includes("short")) return "arrows";
  if (s.includes("terminal")) return "terminal";
  if (s.includes("settlement") || s.includes("t-plus-1")) return "clock";
  if (s.includes("corporate-action")) return "split";
  if (s.includes("macro")) return "wave";
  if (s.includes("framework")) return "compass";
  if (s.includes("rights") || s.includes("ofs") || s.includes("fpo")) return "rights";
  if (s.includes("depth") || s.includes("order-book")) return "depth";

  const cycle: GraphicKind[] = [
    "growth",
    "shield",
    "network",
    "ladder",
    "bell",
    "spread",
    "indices",
    "arrows",
    "terminal",
    "clock",
    "split",
    "wave",
    "compass",
    "rights",
    "depth",
  ];
  return cycle[((chapterNumber ?? 1) - 1 + cycle.length) % cycle.length];
}

function TopicGraphicSvg({ kind }: { kind: GraphicKind }) {
  const red = "#b91c1c";
  const soft = "#fecaca";
  const mid = "#f87171";
  const ink = "#1f2937";
  const muted = "#e5e7eb";

  switch (kind) {
    case "shield":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <path d="M130 22 L212 54 V120 C212 174 176 206 130 222 C84 206 48 174 48 120 V54 Z" fill="#fff1f2" stroke={red} strokeWidth="6" strokeLinejoin="round" />
          <path d="M130 46 L190 70 V118 C190 158 164 184 130 198 C96 184 70 158 70 118 V70 Z" fill="#ffffff" stroke={soft} strokeWidth="3" />
          <path d="M98 122 L120 144 L164 98" fill="none" stroke={red} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "network":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <line x1="130" y1="120" x2="62" y2="62" stroke={soft} strokeWidth="5" />
          <line x1="130" y1="120" x2="198" y2="62" stroke={soft} strokeWidth="5" />
          <line x1="130" y1="120" x2="54" y2="178" stroke={soft} strokeWidth="5" />
          <line x1="130" y1="120" x2="206" y2="178" stroke={soft} strokeWidth="5" />
          <circle cx="130" cy="120" r="36" fill={red} />
          <circle cx="130" cy="120" r="14" fill="#ffffff" />
          <circle cx="62" cy="62" r="22" fill="#ffffff" stroke={red} strokeWidth="5" />
          <circle cx="198" cy="62" r="22" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <circle cx="54" cy="178" r="22" fill="#fff1f2" stroke={mid} strokeWidth="5" />
          <circle cx="206" cy="178" r="22" fill="#ffffff" stroke={red} strokeWidth="5" />
        </svg>
      );
    case "ladder":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <line x1="24" y1="204" x2="236" y2="204" stroke={ink} strokeWidth="4" />
          <rect x="34" y="160" width="36" height="44" rx="4" fill="#ffffff" stroke={soft} strokeWidth="4" />
          <rect x="84" y="128" width="36" height="76" rx="4" fill="#fee2e2" stroke={mid} strokeWidth="4" />
          <rect x="134" y="92" width="36" height="112" rx="4" fill="#fecaca" stroke={red} strokeWidth="4" />
          <rect x="184" y="44" width="40" height="160" rx="4" fill={red} />
          <path d="M40 138 L100 100 L152 68 L204 26" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="204" cy="26" r="7" fill={red} />
        </svg>
      );
    case "bell":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <circle cx="130" cy="118" r="96" fill="#fff1f2" stroke={soft} strokeWidth="4" />
          <path d="M130 46 C90 46 68 78 68 118 V156 L50 176 H210 L192 156 V118 C192 78 170 46 130 46 Z" fill="#ffffff" stroke={red} strokeWidth="7" strokeLinejoin="round" />
          <circle cx="130" cy="36" r="10" fill={red} />
          <path d="M108 184 C108 198 118 206 130 206 C142 206 152 198 152 184" fill={red} />
          <path d="M98 124 L118 104 L136 122 L166 90" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "spread":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="20" y="64" width="90" height="112" rx="8" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <rect x="150" y="64" width="90" height="112" rx="8" fill="#fee2e2" stroke={red} strokeWidth="5" />
          <rect x="38" y="96" width="54" height="12" rx="3" fill={muted} />
          <rect x="38" y="120" width="40" height="12" rx="3" fill={ink} />
          <rect x="168" y="96" width="54" height="12" rx="3" fill={soft} />
          <rect x="168" y="120" width="40" height="12" rx="3" fill={red} />
          <path d="M114 120 H146" stroke={red} strokeWidth="6" strokeLinecap="round" />
          <circle cx="130" cy="120" r="12" fill={red} />
        </svg>
      );
    case "indices":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="24" y="42" width="212" height="156" rx="10" fill="#ffffff" stroke={soft} strokeWidth="4" />
          <line x1="48" y1="84" x2="212" y2="84" stroke={muted} strokeWidth="2" />
          <line x1="48" y1="122" x2="212" y2="122" stroke={muted} strokeWidth="2" />
          <line x1="48" y1="160" x2="212" y2="160" stroke={muted} strokeWidth="2" />
          <path d="M48 158 L88 134 L122 142 L162 96 L210 66" fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="52" y="168" width="20" height="16" fill={soft} />
          <rect x="92" y="156" width="20" height="28" fill={mid} />
          <rect x="132" y="146" width="20" height="38" fill={soft} />
          <rect x="172" y="128" width="20" height="56" fill={red} />
        </svg>
      );
    case "arrows":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="34" y="42" width="84" height="156" rx="8" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <rect x="142" y="42" width="84" height="156" rx="8" fill="#fff1f2" stroke={red} strokeWidth="5" />
          <path d="M76 154 V84 M54 106 L76 84 L98 106" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M184 84 V154 M162 132 L184 154 L206 132" fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "terminal":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="20" y="38" width="220" height="164" rx="10" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <rect x="20" y="38" width="220" height="32" rx="8" fill="#fee2e2" />
          <circle cx="42" cy="54" r="5" fill={red} />
          <circle cx="58" cy="54" r="5" fill={mid} />
          <circle cx="74" cy="54" r="5" fill={soft} />
          <rect x="40" y="90" width="110" height="90" rx="6" fill="#fff8f8" stroke={soft} strokeWidth="3" />
          <path d="M54 156 L82 132 L106 140 L134 108" fill="none" stroke={red} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="164" y="90" width="56" height="38" rx="6" fill={red} />
          <rect x="164" y="140" width="56" height="38" rx="6" fill="#ffffff" stroke={ink} strokeWidth="4" />
        </svg>
      );
    case "clock":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <circle cx="130" cy="120" r="88" fill="#fff1f2" stroke={red} strokeWidth="7" />
          <circle cx="130" cy="120" r="66" fill="#ffffff" stroke={soft} strokeWidth="3" />
          <path d="M130 70 V122 L168 144" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="130" cy="120" r="9" fill={red} />
        </svg>
      );
    case "split":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="26" y="76" width="66" height="88" rx="8" fill="#fee2e2" stroke={red} strokeWidth="5" />
          <path d="M104 120 H144 M130 104 L146 120 L130 136" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="160" y="42" width="74" height="44" rx="6" fill="#ffffff" stroke={red} strokeWidth="4" />
          <rect x="160" y="98" width="74" height="44" rx="6" fill={red} />
          <rect x="160" y="154" width="74" height="44" rx="6" fill="#ffffff" stroke={red} strokeWidth="4" />
        </svg>
      );
    case "wave":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <circle cx="130" cy="120" r="92" fill="#fff1f2" stroke={soft} strokeWidth="4" />
          <path d="M36 128 C66 64 98 182 130 116 C162 50 194 166 224 98" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" />
          <line x1="36" y1="120" x2="224" y2="120" stroke={ink} strokeWidth="3" strokeDasharray="8 8" />
        </svg>
      );
    case "compass":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <circle cx="130" cy="120" r="88" fill="#ffffff" stroke={red} strokeWidth="6" />
          <circle cx="130" cy="120" r="68" fill="#fff1f2" stroke={soft} strokeWidth="3" />
          <polygon points="130,52 150,120 130,188 110,120" fill={ink} />
          <polygon points="130,52 150,120 110,120" fill={red} />
          <circle cx="130" cy="120" r="8" fill="#ffffff" />
        </svg>
      );
    case "rights":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="30" y="54" width="110" height="132" rx="8" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <rect x="154" y="90" width="76" height="96" rx="8" fill={red} />
          <line x1="50" y1="90" x2="120" y2="90" stroke={soft} strokeWidth="8" strokeLinecap="round" />
          <line x1="50" y1="118" x2="108" y2="118" stroke={muted} strokeWidth="8" strokeLinecap="round" />
          <line x1="50" y1="146" x2="96" y2="146" stroke={muted} strokeWidth="8" strokeLinecap="round" />
          <path d="M192 114 V162 M168 138 H216" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case "depth":
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="24" y="42" width="212" height="156" rx="8" fill="#ffffff" stroke={soft} strokeWidth="4" />
          <rect x="122" y="58" width="96" height="20" rx="3" fill="#fee2e2" />
          <rect x="122" y="88" width="72" height="20" rx="3" fill="#fecaca" />
          <rect x="122" y="118" width="54" height="20" rx="3" fill={red} />
          <rect x="122" y="148" width="84" height="20" rx="3" fill="#fca5a5" />
          <rect x="42" y="58" width="70" height="20" rx="3" fill="#e2e8f0" />
          <rect x="64" y="88" width="48" height="20" rx="3" fill="#cbd5e1" />
          <rect x="46" y="118" width="66" height="20" rx="3" fill={ink} />
          <rect x="76" y="148" width="36" height="20" rx="3" fill="#94a3b8" />
        </svg>
      );
    case "growth":
    default:
      return (
        <svg width="260" height="240" viewBox="0 0 260 240">
          <rect x="24" y="42" width="212" height="156" rx="10" fill="#fff1f2" stroke={soft} strokeWidth="4" />
          <path d="M44 170 L92 138 L132 146 L178 96 L216 68" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="92" cy="138" r="7" fill={ink} />
          <circle cx="132" cy="146" r="7" fill={ink} />
          <circle cx="178" cy="96" r="7" fill={ink} />
          <circle cx="216" cy="68" r="10" fill={red} />
        </svg>
      );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const moduleSlug = searchParams.get("module")?.trim() ?? "";
  const chapterSlug = searchParams.get("chapter")?.trim() ?? "";

  const [modules, chapters] = await Promise.all([
    getCachedLearningModules(),
    getCachedLearningChapters(),
  ]);

  const mod = modules.find((m) => m.slug === moduleSlug);
  const ch =
    mod && chapterSlug
      ? chapters.find((c) => c.moduleId === mod.id && c.slug === chapterSlug)
      : undefined;

  const eyebrow = ch
    ? `MODULE ${mod?.moduleNumber ?? 1} · CHAPTER ${ch.chapterNumber}`
    : mod
      ? `MODULE ${mod.moduleNumber} · ${mod.level.toUpperCase()}`
      : "INVESTINGRADAR ACADEMY";

  const title = ch?.title ?? mod?.title ?? "Stock Market & Investing Modules";
  const subtitle =
    ch?.summary ??
    mod?.description ??
    "Clear, visual investing lessons tailored for Indian investors.";
  const kind = pickGraphicKind(ch?.slug ?? mod?.slug ?? "growth", ch?.chapterNumber ?? mod?.moduleNumber);

  const response = new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #fffafa 0%, #fef2f2 62%, #fee2e2 100%)",
          borderTop: "12px solid #b91c1c",
          padding: "54px 68px 46px 68px",
          fontFamily: "sans-serif",
          color: "#111827",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "46px",
                height: "46px",
                backgroundColor: "#b91c1c",
                color: "#ffffff",
                fontWeight: 800,
                fontSize: "22px",
                borderRadius: "4px",
              }}
            >
              IR
            </div>
            <div style={{ display: "flex", fontSize: "28px", fontWeight: 800, letterSpacing: "0.02em" }}>
              <span style={{ color: "#111827" }}>INVESTING</span>
              <span style={{ color: "#b91c1c" }}>RADAR</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "19px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#b91c1c",
              backgroundColor: "#ffffff",
              border: "2px solid #fecaca",
              padding: "8px 18px",
              borderRadius: "4px",
            }}
          >
            {eyebrow}
          </div>
        </div>

        {/* Center copy + topic vector graphic */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              maxWidth: "740px",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: title.length > 42 ? "48px" : "56px",
                fontWeight: 800,
                lineHeight: 1.12,
                color: "#111827",
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "25px",
                lineHeight: 1.4,
                color: "#4b5563",
              }}
            >
              {subtitle.length > 140 ? `${subtitle.slice(0, 137)}…` : subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "300px",
              height: "280px",
              backgroundColor: "#ffffff",
              border: "2px solid #fecaca",
              borderRadius: "10px",
            }}
          >
            <TopicGraphicSvg kind={kind} />
          </div>
        </div>

        {/* Bottom footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #fecaca",
            paddingTop: "18px",
            fontSize: "20px",
            color: "#6b7280",
          }}
        >
          <div style={{ display: "flex", fontWeight: 600, color: "#991b1b" }}>
            {mod ? mod.title : "Free Stock Market Learning Academy"}
          </div>
          <div style={{ display: "flex", fontWeight: 700, color: "#374151" }}>
            investingradar.in/learn
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );

  response.headers.set(
    "Cache-Control",
    "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400"
  );
  return response;
}
