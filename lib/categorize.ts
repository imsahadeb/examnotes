import { NEWS_CATEGORIES, type NewsCategory } from "./types";

const CATEGORY_MAP = new Map<string, NewsCategory>(
  NEWS_CATEGORIES.map((c) => [c.toLowerCase(), c])
);

const CATEGORY_RULES: Record<NewsCategory, { keywords: string[]; tickers: string[] }> = {
  Stocks: {
    keywords: [
      "stock", "stocks", "share", "shares", "equity", "equities", "earnings",
      "quarterly", "revenue", "profit", "loss", "dividend", "ipo", "listing",
      "ceo", "cfo", "board", "acquisition", "merger", "buyback", "valuation",
      "nifty", "sensex", "bse", "nse", "sebi", "nasdaq", "s&p", "dow jones",
      "airline", "spicejet", "indigo", "dr reddy", "pharma", "it sector",
      "banking", "hdfc", "icici", "sbi", "reliance", "tcs", "infosys", "wipro",
      "nvidia", "apple", "tesla", "microsoft", "amazon", "meta", "google",
      "8-k", "10-k", "10-q", "filing", "corporate", "company", "stake",
      "investor", "brokerage", "target price", "upgrade", "downgrade",
      "eviction", "airports", "aviation", "debt restructuring", "resigns",
    ],
    tickers: [
      "NIFTY", "SENSEX", "BANKNIFTY", "RELIANCE", "TCS", "HDFCBANK", "INFY",
      "ICICIBANK", "SBIN", "ITC", "WIPRO", "BHARTIARTL", "TATAMOTORS",
      "KOTAKBANK", "LT", "NVDA", "AAPL", "MSFT", "TSLA", "AMZN", "META", "GOOGL",
    ],
  },
  Commodities: {
    keywords: [
      "gold", "silver", "crude", "oil", "brent", "wti", "diesel", "gasoline",
      "natural gas", "copper", "steel", "aluminum", "metal", "metals", "bullion",
      "wheat", "rice", "sugar", "cotton", "coffee", "commodity", "commodities",
      "opec", "energy", "barrel", "mcx", "mining", "fuel", "stockpile",
    ],
    tickers: ["XAU/USD", "XAG/USD", "WTI", "BRENT", "NG"],
  },
  Currencies: {
    keywords: [
      "currency", "currencies", "forex", "fx", "rupee", "inr", "dollar", "usd",
      "euro", "eur", "yen", "jpy", "pound", "gbp", "yuan", "cny", "exchange rate",
      "dollar seller", "dollar buyer", "spot forex", "fx reserves",
      "forex reserves", "depreciation", "appreciation", "dxy", "greenback",
      "remittance", "intervention", "currency market",
    ],
    tickers: ["USD/INR", "DXY", "EUR/USD", "USD/JPY", "GBP/USD"],
  },
  Crypto: {
    keywords: [
      "bitcoin", "btc", "ethereum", "eth", "crypto", "cryptocurrency", "token",
      "blockchain", "solana", "sol", "ripple", "xrp", "stablecoin", "usdt",
      "defi", "web3", "altcoin", "binance", "coinbase", "digital asset",
      "etf inflow", "mining difficulty", "halving",
    ],
    tickers: ["BTC", "ETH", "SOL", "XRP", "BNB", "DOGE"],
  },
  Economy: {
    keywords: [
      "economy", "economic", "gdp", "inflation", "cpi", "wpi", "ppi", "gst",
      "rbi", "reserve bank", "fed", "federal reserve", "ecb", "boj", "mpc",
      "repo rate", "interest rate", "rate cut", "rate hike", "monetary policy",
      "fiscal", "budget", "deficit", "treasury", "bond", "yield", "g-sec",
      "t-bill", "auction", "debt market", "sovereign", "tariff", "trade war",
      "export", "import", "unemployment", "jobs", "payroll", "pmi", "macro",
      "recession", "central bank", "ministry of finance", "mortgage", "housing",
      "state debt", "government", "policy", "regulation", "liquidity",
    ],
    tickers: ["US10Y", "IN10Y"],
  },
  Analysis: {
    keywords: [
      "analysis", "outlook", "forecast", "prediction", "perspective", "deep dive",
      "valuation", "strategy", "framework", "comparison", "history", "lesson",
      "explainer", "why", "what it means", "should investors", "scenarios",
      "long-term", "structural", "thesis", "view", "opinion", "commentary",
      "editorial", "takeaway", "breakdown",
    ],
    tickers: [],
  },
  Markets: {
    keywords: [
      "market", "markets", "rally", "selloff", "volatility", "vix", "sentiment",
      "indices", "index", "wall street", "dalal street", "global markets",
      "asian markets", "european markets", "futures", "trading", "session",
      "liquidity", "positioning", "flows", "fii", "dii", "etf", "risk-on",
      "risk-off", "benchmark", "correction", "bull", "bear",
    ],
    tickers: ["SPX", "IXIC", "DJI", "NIFTY", "SENSEX", "VIX"],
  },
};

/**
 * Normalize an arbitrary string list (e.g. from LLM JSON) into valid unique NewsCategory[].
 */
export function normalizeCategories(raw: unknown): NewsCategory[] {
  if (!Array.isArray(raw)) return [];
  const out: NewsCategory[] = [];
  for (const entry of raw) {
    if (typeof entry !== "string") continue;
    const key = entry.trim().toLowerCase();
    const exact = CATEGORY_MAP.get(key);
    if (exact && !out.includes(exact)) {
      out.push(exact);
      continue;
    }
    // Gentle alias matching
    if ((key === "fx" || key === "forex") && !out.includes("Currencies")) {
      out.push("Currencies");
    } else if ((key === "macro" || key === "policy" || key === "economics") && !out.includes("Economy")) {
      out.push("Economy");
    } else if ((key === "equities" || key === "equity" || key === "corporate" || key === "company") && !out.includes("Stocks")) {
      out.push("Stocks");
    } else if ((key === "oil" || key === "energy" || key === "metals" || key === "gold") && !out.includes("Commodities")) {
      out.push("Commodities");
    } else if ((key === "digital assets" || key === "bitcoin") && !out.includes("Crypto")) {
      out.push("Crypto");
    }
  }
  return out.slice(0, 3);
}

/**
 * Deterministically classify an article into 1–3 relevant NewsCategory values
 * strictly from the article's content (never blindly copying the RSS source).
 */
export function classifyArticleCategories(input: {
  title: string;
  summary?: string;
  tags?: string[];
  tickers?: string[];
  bodyText?: string;
  fallback?: NewsCategory;
}): NewsCategory[] {
  const weightedText = [
    input.title,
    input.title, // double weight for headline
    input.summary ?? "",
    (input.tags ?? []).join(" "),
    (input.tags ?? []).join(" "),
    (input.bodyText ?? "").slice(0, 1200),
  ]
    .join(" ")
    .toLowerCase();

  const upperTickers = new Set(
    (input.tickers ?? []).map((t) => t.trim().toUpperCase()).filter(Boolean)
  );

  const scores: Array<{ category: NewsCategory; score: number }> = [];

  for (const cat of NEWS_CATEGORIES) {
    const rule = CATEGORY_RULES[cat];
    let score = 0;

    for (const kw of rule.keywords) {
      if (kw.includes(" ")) {
        if (weightedText.includes(kw)) score += 3;
      } else {
        const re = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
        if (re.test(weightedText)) {
          score += cat === "Markets" ? 1.5 : 2.5;
        }
      }
    }

    for (const tk of rule.tickers) {
      if (upperTickers.has(tk.toUpperCase())) {
        score += cat === "Markets" ? 1.5 : 3.5;
      }
    }

    if (score > 0) {
      scores.push({ category: cat, score });
    }
  }

  scores.sort((a, b) => b.score - a.score);

  if (scores.length === 0) {
    return [input.fallback ?? "Markets"];
  }

  const topScore = scores[0].score;
  const picked: NewsCategory[] = [scores[0].category];
  for (let i = 1; i < scores.length && picked.length < 3; i++) {
    // Include secondary categories that are genuinely relevant (>= 45% of top score and >= 2.5)
    if (scores[i].score >= 2.5 && scores[i].score >= topScore * 0.45) {
      picked.push(scores[i].category);
    }
  }

  return picked;
}

/**
 * Resolve final article categories:
 * 1. Prefer valid categories returned by the LLM from reading the article.
 * 2. Supplement or fall back to deterministic keyword/ticker classification.
 */
export function resolveArticleCategories(input: {
  llmCategories?: unknown;
  title: string;
  summary?: string;
  tags?: string[];
  tickers?: string[];
  bodyText?: string;
  fallback?: NewsCategory;
}): NewsCategory[] {
  const fromLlm = normalizeCategories(input.llmCategories);
  if (fromLlm.length > 0) {
    return fromLlm;
  }
  return classifyArticleCategories(input);
}
