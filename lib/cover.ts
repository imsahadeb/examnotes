import fs from "node:fs/promises";
import path from "node:path";
import type { NewsCategory } from "./types";

type CoverTheme =
  | "housing"
  | "energy"
  | "tech"
  | "metals"
  | "crypto"
  | "macro"
  | "fx"
  | "media"
  | "equities";

function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function detectTheme(title: string, category: NewsCategory, tickers?: string[]): CoverTheme {
  const hay = `${title} ${(tickers ?? []).join(" ")}`.toLowerCase();
  if (/(mortgage|housing|home|real estate|rent|property|realtor|builder|loan)/.test(hay)) return "housing";
  if (/(diesel|oil|crude|brent|wti|fuel|gasoline|natural gas|opec|refinery|energy|pipeline|barrel)/.test(hay)) return "energy";
  if (/(nvidia|nvda|chip|semiconductor|amd|intel|gpu|ai |data center|cloud|software|apple|aapl|microsoft|msft|wafer|tech)/.test(hay)) return "tech";
  if (/(gold|silver|bullion|xau|xag|copper|mining|metal|iron|platinum)/.test(hay)) return "metals";
  if (/(bitcoin|btc|ethereum|eth|solana|sol|crypto|blockchain|token|digital asset|defi|stablecoin|xrp)/.test(hay)) return "crypto";
  if (/(media|sports|netflix|nflx|disney|streaming|film|broadcast|entertainment|box office|tv |studio)/.test(hay)) return "media";
  if (/(forex|currency|eur\/usd|usd\/jpy|usd\/inr|gbp|dollar|dxy|yen|euro|rupee|exchange rate)/.test(hay)) return "fx";
  if (/(fed|treasury|yield|rate|inflation|cpi|pce|bond|central bank|gdp|payroll|jobs|economy|tariff|debt)/.test(hay)) return "macro";

  switch (category) {
    case "Commodities":
      return "energy";
    case "Crypto":
      return "crypto";
    case "Currencies":
      return "fx";
    case "Economy":
      return "macro";
    case "Stocks":
      return "tech";
    default:
      return "equities";
  }
}

function renderThemeArtwork(theme: CoverTheme, rnd: () => number): {
  bg1: string;
  bg2: string;
  stripe1: string;
  stripe2: string;
  shapes: string;
} {
  switch (theme) {
    case "housing": {
      const buildings = Array.from({ length: 11 }, (_, i) => {
        const bw = 72 + Math.floor(rnd() * 44);
        const bx = 40 + i * 102;
        const bh = 180 + Math.floor(rnd() * 240);
        const by = 630 - bh;
        const shade = i % 3 === 0 ? "#1e3a8a" : i % 3 === 1 ? "#334155" : "#475569";
        const op = (0.14 + rnd() * 0.24).toFixed(2);
        const winRows = Math.floor((bh - 40) / 28);
        const wins = Array.from({ length: Math.min(winRows, 8) }, (_, r) =>
          `<rect x="${bx + 14}" y="${by + 20 + r * 26}" width="${bw - 28}" height="10" rx="1" fill="#ffffff" fill-opacity="0.55" />`
        ).join("");
        const roof = i % 2 === 0
          ? `<polygon points="${bx - 6},${by} ${bx + bw / 2},${by - 38} ${bx + bw + 6},${by}" fill="#b91c1c" fill-opacity="${(0.2 + rnd() * 0.3).toFixed(2)}" />`
          : "";
        return `${roof}<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="2" fill="${shade}" fill-opacity="${op}" />${wins}`;
      }).join("");
      return {
        bg1: "#f1f5f9",
        bg2: "#fff7ed",
        stripe1: "#1e3a8a",
        stripe2: "#b91c1c",
        shapes: `
          <circle cx="${(880 + rnd() * 180).toFixed(0)}" cy="140" r="95" fill="#f59e0b" fill-opacity="0.22" />
          <circle cx="${(880 + rnd() * 180).toFixed(0)}" cy="140" r="60" fill="#b91c1c" fill-opacity="0.16" />
          ${buildings}
          <rect x="0" y="592" width="1200" height="38" fill="#1e3a8a" fill-opacity="0.14" />
        `,
      };
    }

    case "energy": {
      const waves = Array.from({ length: 5 }, (_, i) => {
        const y = 260 + i * 74;
        const amp = 24 + rnd() * 26;
        const col = i % 2 === 0 ? "#b45309" : "#1e3a8a";
        const op = (0.14 + i * 0.06).toFixed(2);
        return `<path d="M0,${y} C300,${y - amp} 600,${y + amp} 900,${y - amp * 0.7} C1050,${y} 1140,${y + amp * 0.4} 1200,${y - 10} L1200,630 L0,630 Z" fill="${col}" fill-opacity="${op}" />`;
      }).join("");
      const stacks = Array.from({ length: 4 }, (_, i) => {
        const x = 140 + i * 240 + Math.floor(rnd() * 60);
        const h = 150 + Math.floor(rnd() * 140);
        const w = 52 + Math.floor(rnd() * 24);
        const y = 520 - h;
        return `
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#0f172a" fill-opacity="0.12" />
          <rect x="${x}" y="${y + 24}" width="${w}" height="10" fill="#d97706" fill-opacity="0.45" />
          <rect x="${x}" y="${y + 62}" width="${w}" height="8" fill="#b91c1c" fill-opacity="0.35" />
          <ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="9" fill="#334155" fill-opacity="0.22" />
        `;
      }).join("");
      return {
        bg1: "#fffbeb",
        bg2: "#f1f5f9",
        stripe1: "#d97706",
        stripe2: "#1e3a8a",
        shapes: `
          <circle cx="${(240 + rnd() * 680).toFixed(0)}" cy="160" r="120" fill="#d97706" fill-opacity="0.18" />
          ${stacks}
          ${waves}
        `,
      };
    }

    case "tech": {
      const cx = 480 + Math.floor(rnd() * 240);
      const cy = 315;
      const pins = Array.from({ length: 9 }, (_, i) => {
        const off = -120 + i * 30;
        const len = 85 + Math.floor(rnd() * 190);
        return `
          <line x1="${cx - 140}" y1="${cy + off}" x2="${cx - 140 - len}" y2="${cy + off}" stroke="#1e3a8a" stroke-opacity="0.3" stroke-width="4" />
          <circle cx="${cx - 140 - len}" cy="${cy + off}" r="6" fill="#b91c1c" fill-opacity="0.55" />
          <line x1="${cx + 140}" y1="${cy + off}" x2="${cx + 140 + len}" y2="${cy + off}" stroke="#1e3a8a" stroke-opacity="0.3" stroke-width="4" />
          <circle cx="${cx + 140 + len}" cy="${cy + off}" r="6" fill="#1e3a8a" fill-opacity="0.5" />
          <line x1="${cx + off}" y1="${cy - 140}" x2="${cx + off}" y2="${cy - 140 - (40 + rnd() * 90)}" stroke="#3b82f6" stroke-opacity="0.28" stroke-width="3" />
          <line x1="${cx + off}" y1="${cy + 140}" x2="${cx + off}" y2="${cy + 140 + (40 + rnd() * 90)}" stroke="#3b82f6" stroke-opacity="0.28" stroke-width="3" />
        `;
      }).join("");
      const cells = Array.from({ length: 16 }, (_, i) => {
        const r = Math.floor(i / 4);
        const c = i % 4;
        const active = rnd() > 0.45;
        return `<rect x="${cx - 98 + c * 52}" y="${cy - 98 + r * 52}" width="40" height="40" rx="5" fill="${active ? "#1e3a8a" : "#b91c1c"}" fill-opacity="${active ? "0.22" : "0.18"}" />`;
      }).join("");
      return {
        bg1: "#eff6ff",
        bg2: "#f8fafc",
        stripe1: "#1e3a8a",
        stripe2: "#b91c1c",
        shapes: `
          ${pins}
          <rect x="${cx - 140}" y="${cy - 140}" width="280" height="280" rx="22" fill="#ffffff" stroke="#1e3a8a" stroke-opacity="0.35" stroke-width="6" />
          <rect x="${cx - 116}" y="${cy - 116}" width="232" height="232" rx="14" fill="#e2e8f0" fill-opacity="0.45" />
          ${cells}
        `,
      };
    }

    case "metals": {
      const bars = Array.from({ length: 7 }, (_, i) => {
        const row = i < 4 ? 0 : 1;
        const col = i < 4 ? i : i - 4;
        const x = 180 + col * 205 + row * 102 + Math.floor((rnd() - 0.5) * 20);
        const y = 390 - row * 112;
        return `
          <polygon points="${x},${y} ${x + 150},${y} ${x + 185},${y - 68} ${x + 35},${y - 68}" fill="#f59e0b" fill-opacity="0.42" stroke="#b45309" stroke-opacity="0.3" stroke-width="2" />
          <polygon points="${x},${y} ${x + 150},${y} ${x + 150},${y + 52} ${x},${y + 52}" fill="#d97706" fill-opacity="0.32" />
          <polygon points="${x + 150},${y} ${x + 185},${y - 68} ${x + 185},${y - 16} ${x + 150},${y + 52}" fill="#92400e" fill-opacity="0.28" />
        `;
      }).join("");
      return {
        bg1: "#fefce8",
        bg2: "#f1f5f9",
        stripe1: "#d97706",
        stripe2: "#1e3a8a",
        shapes: `
          <circle cx="960" cy="145" r="170" fill="#fbbf24" fill-opacity="0.16" />
          ${bars}
          <rect x="0" y="510" width="1200" height="120" fill="#1e3a8a" fill-opacity="0.06" />
        `,
      };
    }

    case "crypto": {
      const nodes = Array.from({ length: 14 }, () => ({
        x: 110 + rnd() * 980,
        y: 80 + rnd() * 470,
        r: 10 + rnd() * 20,
      }));
      const edges = nodes
        .map((a, i) =>
          nodes
            .slice(i + 1)
            .filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 310)
            .map(
              (b) =>
                `<line x1="${a.x.toFixed(0)}" y1="${a.y.toFixed(0)}" x2="${b.x.toFixed(0)}" y2="${b.y.toFixed(0)}" stroke="#1e3a8a" stroke-opacity="0.22" stroke-width="2.5" />`
            )
            .join("")
        )
        .join("");
      const circles = nodes
        .map((n, i) => {
          const fill = i % 3 === 0 ? "#4f46e5" : i % 3 === 1 ? "#b91c1c" : "#1e3a8a";
          return `<circle cx="${n.x.toFixed(0)}" cy="${n.y.toFixed(0)}" r="${(n.r + 12).toFixed(0)}" fill="${fill}" fill-opacity="0.11" />
                  <circle cx="${n.x.toFixed(0)}" cy="${n.y.toFixed(0)}" r="${n.r.toFixed(0)}" fill="#ffffff" stroke="${fill}" stroke-width="4" stroke-opacity="0.65" />`;
        })
        .join("");
      return {
        bg1: "#eef2ff",
        bg2: "#f8fafc",
        stripe1: "#4f46e5",
        stripe2: "#b91c1c",
        shapes: `${edges}${circles}`,
      };
    }

    case "macro": {
      const cols = Array.from({ length: 6 }, (_, i) => {
        const x = 230 + i * 130;
        return `
          <rect x="${x}" y="230" width="64" height="295" rx="3" fill="#1e3a8a" fill-opacity="${(0.14 + (i % 2) * 0.08).toFixed(2)}" />
          <rect x="${x - 8}" y="218" width="80" height="16" rx="2" fill="#1e3a8a" fill-opacity="0.26" />
          <rect x="${x - 10}" y="520" width="84" height="18" rx="2" fill="#1e3a8a" fill-opacity="0.26" />
        `;
      }).join("");
      return {
        bg1: "#f8fafc",
        bg2: "#eff6ff",
        stripe1: "#1e3a8a",
        stripe2: "#b91c1c",
        shapes: `
          <polygon points="180,218 600,72 1020,218" fill="#1e3a8a" fill-opacity="0.18" />
          <polygon points="260,206 600,98 940,206" fill="#b91c1c" fill-opacity="0.18" />
          ${cols}
          <rect x="160" y="538" width="880" height="26" rx="2" fill="#1e3a8a" fill-opacity="0.2" />
          <rect x="120" y="564" width="960" height="32" rx="2" fill="#1e3a8a" fill-opacity="0.12" />
        `,
      };
    }

    case "fx": {
      const cx = 600 + Math.floor((rnd() - 0.5) * 180);
      const cy = 315;
      const ellipses = [60, 125, 195].map(
        (rx) =>
          `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="230" fill="none" stroke="#1e3a8a" stroke-opacity="0.25" stroke-width="2.5" />`
      ).join("");
      const lats = [-130, -45, 45, 130].map(
        (dy) =>
          `<line x1="${cx - 225}" y1="${cy + dy}" x2="${cx + 225}" y2="${cy + dy}" stroke="#0284c7" stroke-opacity="0.24" stroke-width="2" />`
      ).join("");
      return {
        bg1: "#f0f9ff",
        bg2: "#f8fafc",
        stripe1: "#0284c7",
        stripe2: "#b91c1c",
        shapes: `
          <circle cx="${cx}" cy="${cy}" r="230" fill="#e0f2fe" fill-opacity="0.6" stroke="#1e3a8a" stroke-opacity="0.28" stroke-width="4" />
          ${ellipses}
          ${lats}
          <path d="M120,420 Q600,60 1080,260" fill="none" stroke="#b91c1c" stroke-width="5" stroke-opacity="0.5" stroke-dasharray="12 8" />
          <circle cx="120" cy="420" r="10" fill="#b91c1c" fill-opacity="0.7" />
          <circle cx="1080" cy="260" r="10" fill="#1e3a8a" fill-opacity="0.7" />
        `,
      };
    }

    case "media": {
      const arcs = Array.from({ length: 6 }, (_, i) => {
        const r = 90 + i * 75;
        return `<circle cx="${(320 + rnd() * 180).toFixed(0)}" cy="315" r="${r}" fill="none" stroke="${i % 2 === 0 ? "#b91c1c" : "#1e3a8a"}" stroke-opacity="${(0.28 - i * 0.03).toFixed(2)}" stroke-width="10" />`;
      }).join("");
      return {
        bg1: "#fff1f2",
        bg2: "#eef2ff",
        stripe1: "#b91c1c",
        stripe2: "#1e3a8a",
        shapes: `
          ${arcs}
          <rect x="640" y="120" width="440" height="270" rx="18" fill="#1e3a8a" fill-opacity="0.16" stroke="#1e3a8a" stroke-opacity="0.3" stroke-width="4" />
          <polygon points="825,205 925,255 825,305" fill="#b91c1c" fill-opacity="0.55" />
          <rect x="690" y="425" width="340" height="18" rx="9" fill="#1e3a8a" fill-opacity="0.18" />
          <rect x="690" y="460" width="210" height="14" rx="7" fill="#b91c1c" fill-opacity="0.22" />
        `,
      };
    }

    default: {
      // Distinct geometric stepped ribbons (no repeating identical line chart)
      const bars = Array.from({ length: 9 }, (_, i) => {
        const bx = 90 + i * 116;
        const bh = 120 + Math.floor(rnd() * 340);
        const col = i % 3 === 0 ? "#1e3a8a" : i % 3 === 1 ? "#b91c1c" : "#047857";
        return `<rect x="${bx}" y="${580 - bh}" width="78" height="${bh}" rx="6" fill="${col}" fill-opacity="${(0.16 + rnd() * 0.24).toFixed(2)}" />`;
      }).join("");
      return {
        bg1: "#f8fafc",
        bg2: "#fef2f2",
        stripe1: "#1e3a8a",
        stripe2: "#b91c1c",
        shapes: `
          <circle cx="${(200 + rnd() * 800).toFixed(0)}" cy="120" r="200" fill="#1e3a8a" fill-opacity="0.06" />
          ${bars}
          <rect x="0" y="580" width="1200" height="50" fill="#0f172a" fill-opacity="0.05" />
        `,
      };
    }
  }
}

export function buildEditorialSvg(options: {
  title: string;
  category: NewsCategory;
  tickers?: string[];
  sentiment?: "bullish" | "bearish" | "neutral";
  seed: string;
}): string {
  const theme = detectTheme(options.title, options.category, options.tickers);
  const rnd = seededRandom(`${options.seed}-${theme}`);
  const art = renderThemeArtwork(theme, rnd);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="Editorial ${theme} illustration">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${art.bg1}" />
      <stop offset="100%" stop-color="${art.bg2}" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="0" y="0" width="1200" height="8" fill="${art.stripe2}" />
  <rect x="0" y="0" width="260" height="8" fill="${art.stripe1}" />
  ${art.shapes}
</svg>`;
}

export async function saveEditorialSvgCover(options: {
  slug: string;
  title: string;
  category: NewsCategory;
  tickers?: string[];
  sentiment?: "bullish" | "bearish" | "neutral";
}): Promise<string> {
  const dir = path.join(process.cwd(), "public", "generated");
  await fs.mkdir(dir, { recursive: true });
  const safeSlug = options.slug.replace(/[^a-z0-9-]/gi, "").slice(0, 72) || "cover";
  const filename = `${safeSlug}.svg`;
  const svg = buildEditorialSvg({
    title: options.title,
    category: options.category,
    tickers: options.tickers,
    sentiment: options.sentiment,
    seed: `${safeSlug}-${options.title}`,
  });
  await fs.writeFile(path.join(dir, filename), svg, "utf8");
  return `/generated/${filename}`;
}
