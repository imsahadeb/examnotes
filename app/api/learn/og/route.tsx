import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import {
  getCachedLearningChapters,
  getCachedLearningModules,
} from "@/lib/public-cache";

let cachedLogoDataUri: string | null = null;
function getRealLogoDataUri(): string | null {
  if (cachedLogoDataUri) return cachedLogoDataUri;
  try {
    const logoPath = path.join(process.cwd(), "public", "logo-investingradar.png");
    const buf = fs.readFileSync(logoPath);
    cachedLogoDataUri = `data:image/png;base64,${buf.toString("base64")}`;
    return cachedLogoDataUri;
  } catch {
    return null;
  }
}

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

function TopicPlateSvg({ kind }: { kind: GraphicKind }) {
  const red = "#b91c1c";
  const soft = "#fca5a5";
  const ink = "#1f2937";
  const muted = "#e5e7eb";

  switch (kind) {
    case "shield":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <path d="M110 34 L172 58 V108 C172 148 144 174 110 186 C76 174 48 148 48 108 V58 Z" fill="#ffffff" stroke={red} strokeWidth="5" strokeLinejoin="round" />
          <path d="M110 50 L156 68 V106 C156 138 134 158 110 170 C86 158 64 138 64 106 V68 Z" fill="none" stroke={soft} strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M84 110 L103 128 L138 88" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "network":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <line x1="110" y1="110" x2="62" y2="66" stroke={soft} strokeWidth="4" />
          <line x1="110" y1="110" x2="158" y2="66" stroke={soft} strokeWidth="4" />
          <line x1="110" y1="110" x2="58" y2="154" stroke={soft} strokeWidth="4" />
          <line x1="110" y1="110" x2="162" y2="154" stroke={soft} strokeWidth="4" />
          <circle cx="110" cy="110" r="28" fill={red} />
          <circle cx="110" cy="110" r="10" fill="#ffffff" />
          <circle cx="62" cy="66" r="17" fill="#ffffff" stroke={red} strokeWidth="4" />
          <circle cx="158" cy="66" r="17" fill="#ffffff" stroke={ink} strokeWidth="4" />
          <circle cx="58" cy="154" r="17" fill="#ffffff" stroke={ink} strokeWidth="4" />
          <circle cx="162" cy="154" r="17" fill="#ffffff" stroke={red} strokeWidth="4" />
        </svg>
      );
    case "ladder":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <line x1="42" y1="162" x2="178" y2="162" stroke={ink} strokeWidth="3.5" />
          <rect x="48" y="130" width="24" height="32" rx="2" fill="#ffffff" stroke={soft} strokeWidth="3" />
          <rect x="82" y="108" width="24" height="54" rx="2" fill="#fee2e2" stroke="#f87171" strokeWidth="3" />
          <rect x="116" y="84" width="24" height="78" rx="2" fill="#fecaca" stroke={red} strokeWidth="3" />
          <rect x="150" y="54" width="24" height="108" rx="2" fill={red} />
          <path d="M52 116 L94 90 L128 66 L162 40" fill="none" stroke={ink} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bell":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <path d="M110 52 C80 52 62 78 62 108 V138 L48 154 H172 L158 138 V108 C158 78 140 52 110 52 Z" fill="#ffffff" stroke={red} strokeWidth="5.5" strokeLinejoin="round" />
          <circle cx="110" cy="44" r="8" fill={red} />
          <path d="M94 160 C94 171 101 177 110 177 C119 177 126 171 126 160" fill={red} />
          <path d="M84 114 L100 98 L114 112 L138 86" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "spread":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="34" y="68" width="64" height="84" rx="5" fill="#ffffff" stroke={ink} strokeWidth="4" />
          <rect x="122" y="68" width="64" height="84" rx="5" fill="#ffffff" stroke={red} strokeWidth="4" />
          <rect x="46" y="92" width="40" height="10" rx="2" fill={muted} />
          <rect x="46" y="114" width="30" height="10" rx="2" fill={ink} />
          <rect x="134" y="92" width="40" height="10" rx="2" fill={soft} />
          <rect x="134" y="114" width="30" height="10" rx="2" fill={red} />
          <circle cx="110" cy="110" r="10" fill={red} />
        </svg>
      );
    case "indices":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="42" y="56" width="136" height="108" rx="6" fill="#ffffff" stroke={soft} strokeWidth="3" />
          <path d="M56 140 L84 120 L108 128 L138 92 L164 72" fill="none" stroke={red} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="58" y="144" width="14" height="12" fill={soft} />
          <rect x="86" y="134" width="14" height="22" fill="#f87171" />
          <rect x="114" y="128" width="14" height="28" fill={soft} />
          <rect x="142" y="112" width="14" height="44" fill={red} />
        </svg>
      );
    case "arrows":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="46" y="56" width="58" height="108" rx="5" fill="#ffffff" stroke={ink} strokeWidth="4" />
          <rect x="116" y="56" width="58" height="108" rx="5" fill="#ffffff" stroke={red} strokeWidth="4" />
          <path d="M75 138 V82 M60 98 L75 82 L90 98" fill="none" stroke={ink} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M145 82 V138 M130 122 L145 138 L160 122" fill="none" stroke={red} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "terminal":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="36" y="58" width="148" height="104" rx="6" fill="#ffffff" stroke={ink} strokeWidth="4" />
          <rect x="36" y="58" width="148" height="22" rx="4" fill="#fee2e2" />
          <circle cx="52" cy="69" r="3.5" fill={red} />
          <circle cx="64" cy="69" r="3.5" fill={soft} />
          <path d="M52 136 L76 116 L98 124 L124 98" fill="none" stroke={red} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="136" y="96" width="34" height="22" rx="3" fill={red} />
          <rect x="136" y="126" width="34" height="22" rx="3" fill="#ffffff" stroke={ink} strokeWidth="3" />
        </svg>
      );
    case "clock":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="110" cy="110" r="64" fill="#ffffff" stroke={red} strokeWidth="5.5" />
          <path d="M110 72 V112 L138 130" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="110" cy="110" r="7" fill={red} />
        </svg>
      );
    case "split":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="42" y="78" width="46" height="64" rx="5" fill="#fee2e2" stroke={red} strokeWidth="4" />
          <path d="M98 110 H122 M114 98 L124 110 L114 122" fill="none" stroke={ink} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="134" y="54" width="46" height="30" rx="4" fill="#ffffff" stroke={red} strokeWidth="3.5" />
          <rect x="134" y="95" width="46" height="30" rx="4" fill={red} />
          <rect x="134" y="136" width="46" height="30" rx="4" fill="#ffffff" stroke={red} strokeWidth="3.5" />
        </svg>
      );
    case "wave":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <line x1="40" y1="110" x2="180" y2="110" stroke={ink} strokeWidth="2.5" strokeDasharray="6 6" />
          <path d="M40 116 C64 66 88 158 110 108 C132 58 156 150 180 96" fill="none" stroke={red} strokeWidth="6.5" strokeLinecap="round" />
        </svg>
      );
    case "compass":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="110" cy="110" r="64" fill="#ffffff" stroke={red} strokeWidth="5" />
          <polygon points="110,60 125,110 110,160 95,110" fill={ink} />
          <polygon points="110,60 125,110 95,110" fill={red} />
          <circle cx="110" cy="110" r="6" fill="#ffffff" />
        </svg>
      );
    case "rights":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="44" y="60" width="76" height="98" rx="5" fill="#ffffff" stroke={ink} strokeWidth="4" />
          <rect x="130" y="90" width="48" height="68" rx="5" fill={red} />
          <line x1="58" y1="86" x2="106" y2="86" stroke={soft} strokeWidth="6" strokeLinecap="round" />
          <line x1="58" y1="108" x2="98" y2="108" stroke={muted} strokeWidth="6" strokeLinecap="round" />
          <line x1="58" y1="130" x2="88" y2="130" stroke={muted} strokeWidth="6" strokeLinecap="round" />
          <path d="M154 108 V140 M138 124 H170" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "depth":
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="40" y="58" width="140" height="104" rx="5" fill="#ffffff" stroke={soft} strokeWidth="3" />
          <rect x="112" y="72" width="56" height="14" rx="2" fill="#fee2e2" />
          <rect x="112" y="94" width="44" height="14" rx="2" fill="#fecaca" />
          <rect x="112" y="116" width="32" height="14" rx="2" fill={red} />
          <rect x="112" y="138" width="50" height="14" rx="2" fill="#fca5a5" />
          <rect x="52" y="72" width="46" height="14" rx="2" fill="#e2e8f0" />
          <rect x="66" y="94" width="32" height="14" rx="2" fill="#cbd5e1" />
          <rect x="54" y="116" width="44" height="14" rx="2" fill={ink} />
          <rect x="74" y="138" width="24" height="14" rx="2" fill="#94a3b8" />
        </svg>
      );
    case "growth":
    default:
      return (
        <svg width="200" height="200" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="98" fill="#fef2f2" stroke={soft} strokeWidth="2" strokeDasharray="6 6" />
          <rect x="40" y="60" width="140" height="100" rx="6" fill="#ffffff" stroke={soft} strokeWidth="3" />
          <path d="M56 142 L88 120 L114 128 L142 94 L164 78" fill="none" stroke={red} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="164" cy="78" r="7" fill={red} />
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

  const moduleNum = mod?.moduleNumber ?? 1;
  const chapterNum = ch?.chapterNumber;
  const bigNum = chapterNum !== undefined
    ? String(chapterNum).padStart(2, "0")
    : String(moduleNum).padStart(2, "0");
  const numLabel = chapterNum !== undefined ? "CHAPTER" : "MODULE";
  const plateLabel = chapterNum !== undefined
    ? `Plate ${moduleNum}.${chapterNum}`
    : `Module ${moduleNum}`;

  const moduleName = mod?.title ?? "Stock Market & Investing";
  const title = ch?.title ?? mod?.title ?? "InvestingRadar Academy";
  const subtitle =
    ch?.summary ??
    mod?.description ??
    "Clear, visual investing lessons tailored for Indian investors.";
  const kind = pickGraphicKind(
    ch?.slug ?? mod?.slug ?? "growth",
    ch?.chapterNumber ?? mod?.moduleNumber
  );
  const logoSrc = getRealLogoDataUri();

  const response = new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          backgroundColor: "#fffefb",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Left crimson hardcover cloth spine */}
        <div
          style={{
            width: "326px",
            height: "630px",
            background: "linear-gradient(170deg, #b91c1c 0%, #8b1518 100%)",
            display: "flex",
            flexShrink: 0,
          }}
        >
          {/* Outer binding edge shadow */}
          <div
            style={{
              width: "16px",
              height: "630px",
              background: "linear-gradient(90deg, rgba(0,0,0,0.34), rgba(0,0,0,0))",
              display: "flex",
            }}
          />

          {/* Spine typography */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "46px 28px 42px 20px",
              borderLeft: "1px solid rgba(255,255,255,0.22)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "17px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "#fecaca",
                }}
              >
                {`MODULE ${moduleNum}`}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "20px",
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: "#fff5f5",
                }}
              >
                {moduleName}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "17px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: "#fecaca",
                  marginBottom: "6px",
                }}
              >
                {numLabel}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "148px",
                  fontWeight: 800,
                  lineHeight: 0.88,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                }}
              >
                {bigNum}
              </div>
              <div
                style={{
                  width: "64px",
                  height: "4px",
                  backgroundColor: "#fca5a5",
                  marginTop: "22px",
                  display: "flex",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "18px",
                fontWeight: 500,
                color: "#fee2e2",
              }}
            >
              InvestingRadar Academy
            </div>
          </div>

          {/* Inner book hinge groove shadow */}
          <div
            style={{
              width: "18px",
              height: "630px",
              background: "linear-gradient(90deg, rgba(0,0,0,0.24), #efe8e0)",
              display: "flex",
            }}
          />
        </div>

        {/* Right cream hardcover book page */}
        <div
          style={{
            flex: 1,
            height: "630px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "44px 52px 40px 48px",
            background: "linear-gradient(90deg, #f4ede5 0%, #fffefb 5%)",
            position: "relative",
          }}
        >
          {/* Crimson bookmark ribbon notch at top-right */}
          <div
            style={{
              position: "absolute",
              top: "0px",
              right: "52px",
              display: "flex",
            }}
          >
            <svg width="42" height="84" viewBox="0 0 42 84">
              <path d="M0 0 H42 V84 L21 65 L0 84 Z" fill="#b91c1c" />
            </svg>
          </div>

          {/* Top header with REAL InvestingRadar horizontal logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "2px solid #e7e0d8",
              paddingBottom: "20px",
              paddingRight: "60px",
            }}
          >
            {logoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoSrc}
                alt="InvestingRadar"
                width={268}
                height={42}
              />
            ) : (
              <div style={{ display: "flex", fontSize: "28px", fontWeight: 800, color: "#b91c1c" }}>
                InvestingRadar
              </div>
            )}
          </div>

          {/* Center headline + dotted plate illustration */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "28px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: title.length > 42 ? "44px" : "52px",
                  fontWeight: 800,
                  lineHeight: 1.12,
                  color: "#111827",
                }}
              >
                {title}
              </div>
              <div
                style={{
                  width: "76px",
                  height: "5px",
                  backgroundColor: "#b91c1c",
                  marginTop: "20px",
                  marginBottom: "18px",
                  display: "flex",
                }}
              />
              <div
                style={{
                  display: "flex",
                  fontSize: "22px",
                  lineHeight: 1.45,
                  color: "#57534e",
                }}
              >
                {subtitle.length > 130 ? `${subtitle.slice(0, 127)}…` : subtitle}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                flexShrink: 0,
              }}
            >
              <TopicPlateSvg kind={kind} />
              <div
                style={{
                  display: "flex",
                  fontSize: "17px",
                  color: "#78716c",
                }}
              >
                {plateLabel}
              </div>
            </div>
          </div>

          {/* Bottom book folio strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "2px solid #e7e0d8",
              paddingTop: "18px",
              fontSize: "19px",
            }}
          >
            <div style={{ display: "flex", color: "#78716c", fontWeight: 500 }}>
              {moduleName}
            </div>
            <div style={{ display: "flex", color: "#111827", fontWeight: 700 }}>
              investingradar.in/learn
            </div>
          </div>
        </div>

        {/* Far-right stacked book pages edge */}
        <div style={{ width: "22px", height: "630px", display: "flex", flexShrink: 0 }}>
          <div style={{ width: "5px", height: "630px", backgroundColor: "#ffffff", borderLeft: "1px solid #e7e2dc", display: "flex" }} />
          <div style={{ width: "5px", height: "630px", backgroundColor: "#f7f3ee", borderLeft: "1px solid #e1dad2", display: "flex" }} />
          <div style={{ width: "6px", height: "630px", backgroundColor: "#efeae2", borderLeft: "1px solid #d6cec4", display: "flex" }} />
          <div style={{ width: "6px", height: "630px", backgroundColor: "#e4dcd3", borderLeft: "1px solid #c9bfb4", display: "flex" }} />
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
