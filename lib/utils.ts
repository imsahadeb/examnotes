export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 76);
}

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    });
}

export function stripHtml(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

export function hashString(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export function createId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function estimateReadTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function formatRelativeTime(isoDate: string | null): string {
  if (!isoDate) return "Never";
  const ts = new Date(isoDate).getTime();
  if (Number.isNaN(ts)) return "Unknown";
  const diffSec = Math.round((Date.now() - ts) / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.round(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ts));
}

export function formatShortDate(isoDate: string | null): string {
  if (!isoDate) return "—";
  const dt = new Date(isoDate);
  if (Number.isNaN(dt.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dt);
}

export function formatPrice(
  price: number,
  assetClass: string,
  currency?: string
): string {
  if (assetClass === "Currencies") return price.toFixed(4);
  const isInrStock = currency === "INR" && assetClass === "Stocks";
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const formatted =
    price >= 1000
      ? price.toLocaleString(locale, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : price.toFixed(2);
  return isInrStock ? `₹${formatted}` : formatted;
}

export function extractTickers(text: string): string[] {
  const known = [
    "AAPL",
    "MSFT",
    "NVDA",
    "AMZN",
    "GOOGL",
    "META",
    "TSLA",
    "JPM",
    "BRK.B",
    "AMD",
    "NFLX",
    "INTC",
    "SPY",
    "QQQ",
    "BTC",
    "ETH",
    "SOL",
    "GLD",
    "USO",
    "DXY",
    "EURUSD",
    "USDJPY",
  ];
  const found = new Set<string>();
  const dollarMatches = text.match(/\$[A-Z]{1,5}\b/g) || [];
  for (const m of dollarMatches) {
    found.add(m.slice(1));
  }
  const upperWords = new Set(text.match(/\b[A-Z]{2,6}\b/g) || []);
  for (const ticker of known) {
    if (upperWords.has(ticker)) found.add(ticker);
  }
  // Map common company names to tickers
  const nameMap: Record<string, string> = {
    apple: "AAPL",
    microsoft: "MSFT",
    nvidia: "NVDA",
    amazon: "AMZN",
    alphabet: "GOOGL",
    google: "GOOGL",
    meta: "META",
    netflix: "NFLX",
    disney: "DIS",
    tesla: "TSLA",
    amd: "AMD",
    intel: "INTC",
    jpmorgan: "JPM",
    paramount: "PARA",
    "warner bros": "WBD",
    bitcoin: "BTC",
    ethereum: "ETH",
    solana: "SOL",
    gold: "XAU/USD",
    silver: "XAG/USD",
    "crude oil": "WTI",
    brent: "BRENT",
    "s&p 500": "SPX",
    nasdaq: "IXIC",
    "dow jones": "DJI",
    "russell 2000": "RUT",
    "nifty 50": "NIFTY",
    nifty: "NIFTY",
    sensex: "SENSEX",
    "bank nifty": "BANKNIFTY",
    reliance: "RELIANCE",
    "hdfc bank": "HDFCBANK",
    "icici bank": "ICICIBANK",
    infosys: "INFY",
    tcs: "TCS",
    wipro: "WIPRO",
    "bharti airtel": "BHARTIARTL",
    "tata motors": "TATAMOTORS",
    sbi: "SBIN",
    "u.s. dollar": "DXY",
    rupee: "USD/INR",
    "federal reserve": "SPX",
  };
  const lower = text.toLowerCase();
  for (const [k, v] of Object.entries(nameMap)) {
    if (lower.includes(k)) found.add(v);
  }
  return Array.from(found).slice(0, 5);
}

export function sanitizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return "#";
  } catch {
    return "#";
  }
}

export function optimizeImageUrl(url: string, width: number): string {
  if (!url) return url;
  if (url.includes("images.unsplash.com/")) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set("w", String(width));
      parsed.searchParams.set("q", "75");
      parsed.searchParams.set("auto", "format");
      parsed.searchParams.set("fit", "crop");
      return parsed.toString();
    } catch {
      return url;
    }
  }
  return url;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
