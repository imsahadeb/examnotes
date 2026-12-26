import type { AuthorProfile, NewsCategory } from "./types";

export const EDITORIAL_AUTHORS: AuthorProfile[] = [
  {
    slug: "sahadeb-barman",
    name: "Sahadeb Barman",
    role: "Senior Indian Equities Correspondent",
    bio: "Covers NSE and BSE listed companies, quarterly earnings, institutional flows, and mid-cap market trends across India.",
    location: "Mumbai",
    categories: ["Stocks"],
    keywords: [
      "nifty", "sensex", "nse", "bse", "sebi", "reliance", "tcs", "hdfc",
      "icici", "infosys", "wipro", "tata", "sbin", "sbi", "bharti", "itc",
      "rupee", "india", "indian", "lakh", "crore", "ipo", "dalal street",
    ],
    avatarInitials: "SB",
    avatarColor: "#1e3a8a",
  },
  {
    slug: "mrutyunjay-rout",
    name: "Mrutyunjay Rout",
    role: "Chief India Economy Editor",
    bio: "Reports on Reserve Bank of India policy, government debt auctions, inflation readings, GST collections, and fiscal reforms.",
    location: "New Delhi",
    categories: ["Economy"],
    keywords: [
      "rbi", "reserve bank", "india", "indian", "rupee", "gst", "cpi", "wpi",
      "crore", "lakh", "treasury bill", "state debt", "monsoon", "budget",
      "ministry", "finance minister", "mpc", "repo rate", "bharat", "nifty",
    ],
    avatarInitials: "MR",
    avatarColor: "#b91c1c",
  },
  {
    slug: "sambit-mohapatra",
    name: "Sambit Mohapatra",
    role: "Global Macro & Economy Correspondent",
    bio: "Tracks Federal Reserve decisions, European Central Bank policy, sovereign bond yields, and global macroeconomic cycles.",
    location: "Bengaluru",
    categories: ["Economy"],
    keywords: [
      "fed", "federal reserve", "ecb", "boj", "bank of japan", "wall street",
      "treasury", "payroll", "u.s.", "us ", "europe", "china", "imf",
      "world bank", "global growth", "gdp", "inflation", "interest rate",
    ],
    avatarInitials: "SM",
    avatarColor: "#047857",
  },
  {
    slug: "sandy-das",
    name: "Sandy Das",
    role: "Digital Markets & Tech Strategist",
    bio: "Writes on digital assets, fintech disruption, online commerce, AI infrastructure, and digital consumer strategy.",
    location: "Kolkata",
    categories: ["Crypto", "Analysis"],
    keywords: [
      "bitcoin", "btc", "ethereum", "eth", "solana", "crypto", "blockchain",
      "token", "digital", "marketing", "fintech", "streaming", "media", "ad ",
      "social", "nvidia", "ai ", "software", "cloud", "semiconductor", "startup",
    ],
    avatarInitials: "SD",
    avatarColor: "#4338ca",
  },
  {
    slug: "alex-mercer",
    name: "Alex Mercer",
    role: "Global Geopolitics & Policy Editor",
    bio: "Analyzes how geopolitics, trade policy, sanctions, elections, and regulatory shifts reshape global capital markets.",
    location: "London",
    categories: ["Markets", "Economy"],
    keywords: [
      "tariff", "sanction", "election", "war", "geopolit", "parliament",
      "congress", "white house", "trade deal", "diplomat", "opec", "nato",
      "policy", "regulation", "government", "conflict", "summit", "treaty",
    ],
    avatarInitials: "AM",
    avatarColor: "#334155",
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    role: "Commodities & Energy Reporter",
    bio: "Follows bullion demand, crude oil inventories, diesel pricing, industrial metals, and supply-chain fundamentals.",
    location: "Mumbai",
    categories: ["Commodities"],
    keywords: [
      "gold", "silver", "bullion", "crude", "oil", "brent", "wti", "diesel",
      "gasoline", "natural gas", "metal", "copper", "mining", "fuel", "refinery",
    ],
    avatarInitials: "PN",
    avatarColor: "#b45309",
  },
  {
    slug: "rohan-kulkarni",
    name: "Rohan Kulkarni",
    role: "FX & Fixed Income Analyst",
    bio: "Specializes in USD/INR flows, G10 currency differentials, sovereign bond curves, and central bank FX reserves.",
    location: "Pune",
    categories: ["Currencies"],
    keywords: [
      "forex", "currency", "eur/usd", "usd/jpy", "usd/inr", "gbp", "dxy",
      "dollar", "euro", "yen", "rupee", "bond", "yield", "g-sec", "fx ",
    ],
    avatarInitials: "RK",
    avatarColor: "#0e7490",
  },
  {
    slug: "ananya-chatterjee",
    name: "Ananya Chatterjee",
    role: "Markets Desk Editor",
    bio: "Coordinates daily market wraps connecting Dalal Street benchmarks with overnight U.S., European, and Asian moves.",
    location: "Mumbai",
    categories: ["Markets", "Analysis"],
    keywords: [
      "market", "rally", "selloff", "benchmark", "index", "indices", "s&p",
      "nasdaq", "dow", "volatility", "earnings", "guidance", "futures",
    ],
    avatarInitials: "AC",
    avatarColor: "#9f1239",
  },
];

export function pickAuthorFromList(
  authors: AuthorProfile[],
  input: {
    category: NewsCategory;
    title: string;
    summary?: string;
  }
): AuthorProfile {
  const pool = authors.length > 0 ? authors : EDITORIAL_AUTHORS;
  const hay = `${input.title} ${input.summary ?? ""}`.toLowerCase();

  let best: AuthorProfile | null = null;
  let bestScore = -1;

  for (const author of pool) {
    let score = 0;
    if (author.categories.includes(input.category)) {
      score += 10;
    }
    for (const kw of author.keywords) {
      if (kw && hay.includes(kw.toLowerCase())) {
        score += 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = author;
    }
  }

  return best ?? pool[pool.length - 1];
}

export function findAuthorInList(
  authors: AuthorProfile[],
  nameOrSlug?: string | null
): AuthorProfile | null {
  if (!nameOrSlug) return null;
  const norm = nameOrSlug.toLowerCase().trim();
  return (
    authors.find(
      (a) => a.slug.toLowerCase() === norm || a.name.toLowerCase() === norm
    ) ?? null
  );
}

export function pickAuthorForArticle(input: {
  category: NewsCategory;
  title: string;
  summary?: string;
}): AuthorProfile {
  return pickAuthorFromList(EDITORIAL_AUTHORS, input);
}

export function findAuthorByNameOrSlug(
  nameOrSlug?: string | null
): AuthorProfile | null {
  return findAuthorInList(EDITORIAL_AUTHORS, nameOrSlug);
}
