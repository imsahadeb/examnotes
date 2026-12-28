import type {
  Article,
  AutomationSettings,
  DatabaseSchema,
  NewsSource,
  PipelineRunLog,
} from "./types";

export const DEFAULT_EDITORIAL_PROMPT = `You are a senior financial newsroom editor writing publication-grade articles for a flagship Indian & global business publication (think ET Now, LiveMint, Reuters, Financial Times).

Editorial & factual discipline:
1. Keep ALL specific reported numbers, dates, percentages, prices, company actions, and direct attributions strictly accurate to the provided source facts. NEVER fabricate quotes, fake analyst targets, or invented earnings figures.
2. When source snippets are brief, build genuine journalistic depth using REAL domain context — explain how the underlying business, policy, commodity, or macro mechanism works, compare historical cycles, outline bull vs. bear catalysts, and trace ripple effects across Indian & global sectors.
3. Write crisp, scannable, plain-English prose in short 2–3 sentence paragraphs. NEVER write dense walls of text or robotic AI filler ("Institutional desk managers attribute...", "leaves traders to assess...", "underscores ongoing...", "remains a key focus").
4. Write natural, punchy SENTENCE-CASE subheadings (5–9 words) unique to THIS exact story. NEVER repeat generic boilerplate headings across articles.
5. Never give personalized financial advice or hype ("guaranteed", "must buy").
6. Return strictly valid JSON matching the requested schema.`;

export const DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE = `Write ONE long-form, newsroom-quality {{category}} article modeled after ET Now and LiveMint market features.

TARGET LENGTH & PACING (STRICT):
- **Total length: 950 to 1,350 words** (aim for a real **5 to 6 minute read** — do NOT stop at 300–500 words!).
- **Sections: Write 5 to 6 distinct, substantive sections** (MINIMUM 5 sections). Each section must be **180 to 240 words** broken into **3 to 4 short, crisp paragraphs** separated by \\n\\n (2 to 3 sentences per paragraph, maximum ~50 words per paragraph).
- Open with a sharp 2–3 sentence **summary/lead** capturing the core news hook, key number, and why readers should care right now.

HEADLINE & SUBHEADING STYLE (MODELED AFTER ET NOW):
- **Title (Headline):** Specific fact + concrete number/percentage + sharp angle/hook (e.g. "After a modest 9% YTD rise, brokerage places 30% upside on Bajaj Auto: 5 key growth drivers to watch" or "RBI offloads $23.8B in spot forex: what it signals for rupee stability in Q1"). Avoid flat Title-Case summaries.
- **Section Headings (<h2>):** Write crisp, **natural SENTENCE-CASE** subheadings (5–9 words, capitalize only the first word and proper nouns/acronyms).
  - Good examples:
    - "New earnings estimates for FY27 and FY28"
    - "Management aims for double-digit export growth"
    - "EV profitability and leadership to aid business"
    - "Margins stand strong despite inflationary tailwinds"
    - "What a stronger dollar means for Indian bullion"
  - **NEVER** use Title Case filler or generic boilerplate headings such as: "Why Markets & Investors Are Watching", "Sector & Cross-Asset Impact", "Historical Context & Valuation Lens", "Risk Factors & Policy Watch", "Session Overview", "Overview", "Looking Ahead", "Conclusion", or repeating the exact headline number verbatim.

RECOMMENDED 5–6 SECTION STORY ARC (adapt every angle & heading uniquely to this story):
1. Immediate development & concrete figures from the report (who, what, how much, when — anchored to the source link).
2. The primary financial/business driver behind the move (demand, margins, policy, regulation, pricing, flows, or balance sheet).
3. Domestic Indian market angle (impact on sector peers, retail/institutional sentiment, MCX/NSE/BSE, or INR liquidity where relevant).
4. Global & macro context (USD/DXY, bond yields, central banks, crude/commodities, China/US linkages, or global peers).
5. Historical comparison & valuation/positioning lens (how this stacks up against past cycles or key benchmarks — without inventing fake numbers).
6. Risks, competing viewpoints & key triggers ahead (what could confirm or reverse the thesis).

INLINE LINKING, TICKERS & CATEGORIES:
1. Include **2–3 natural external links** using ONLY the exact URLs listed under "Source facts" above (e.g., [NDTV Profit](https://...) or [RBI Press Releases](https://...)). NEVER invent external URLs.
2. Include **3–4 natural internal InvestingRadar links** using relative paths: /markets/TICKER (e.g. [Nifty 50](/markets/NIFTY), [Sensex](/markets/SENSEX), [Reliance](/markets/RELIANCE), [S&P 500](/markets/SPX), [Gold](/markets/XAU-USD), [Crude Oil](/markets/WTI), [Bitcoin](/markets/BTC)) or /?category={{encodedCategory}}.
3. Populate "tickers" accurately with up to 10 real public ticker symbols directly relevant to the story using exact NSE symbols for Indian stocks (e.g. RECLTD instead of REC, SBIN instead of SBI, COALINDIA, IOC, TCS, INFY, HDFCBANK). Do NOT blindly stuff SPX/NIFTY/SENSEX unless relevant.
4. Classify "categories" based STRICTLY on the article content (NOT the source feed name). Choose 1 to 3 relevant categories from ONLY: ["Markets", "Stocks", "Commodities", "Currencies", "Crypto", "Economy", "Analysis"]. Put the best primary category first.
5. Provide **4 to 5 crisp, fact-backed Key Points** summarizing the core takeaways (1 clear sentence each).

ENGAGING FORMAT, ACCURACY & COMPARISON TABLES:
- **HEADLINE HONESTY (CRITICAL):** NEVER promise "10 stocks", "7 picks", or any specific count in the title unless ALL of those exact stock names appear in the Source facts above. If a source only names 4 stocks and says "and others", focus the headline accurately on the named stocks (e.g. "Coal India, REC, Indian Oil & PTL Enterprises: what drives PSU dividend plays in 2027").
- **Pick "articleFormat":** choose one of "news" | "stock_comparison" | "earnings" | "explainer" | "listicle" | "macro".
- **Pick "showStockTable":**
  - Set **true** ONLY when the article directly compares or lists **2+ specific stocks** (e.g. dividend picks, brokerage picks, peer comparison, top movers, Q3 results across companies).
  - Set **false** for single-event news, macro/RBI/Fed policy, geopolitics, commodities, FX, crypto, or general commentary.
- **Make EVERY article scannable & engaging (NO walls of plain text):**
  - Use short 2–3 sentence paragraphs separated by \\n\\n.
  - Use **bold** sparingly for key figures, percentages, and stock names so readers can scan rapidly.
  - Include at least 1 crisp bulleted list (- item) for drivers, risks, or investor takeaways, and optionally 1 numbered list (1. step) for action points or explainer steps.
  - Include at least 1 pull-quote callout (> short sharp analytical insight) where it adds punch.
  - **When VERIFIED LIVE NSE/BSE MARKET DATA is included in Source facts above (or articleFormat is "stock_comparison" / "listicle"):**
    - Put ALL verified Symbol values (up to 10) into "tickers" and set "showStockTable": true.
    - **COMPANY NAME STYLE (IMPORTANT):** In body sentences, ALWAYS refer to stocks by their clean **full or short company name** (e.g. "Infosys", "Tata Consultancy Services", "Amara Raja Energy & Mobility", "Expleo Solutions"), putting the ticker code in brackets **ONLY ONCE on first mention** (e.g. "Infosys (INFY)"). NEVER repeat bare uppercase ticker codes like "INFY", "ARE&M", or "EXPLEOSOL" throughout prose.
    - Write a brief intro section setting up the theme, then create **one dedicated crisp section per featured stock** (e.g. "Coal India (COALINDIA)", "REC Limited (RECLTD)", "RailTel (RAILTEL)") citing its **verified live CMP, 1D/1Y %, P/E, Market Cap, and Dividend Yield/ROE** plus concise context & risk — up to 12 sections total!
    - For stocks tagged "Screener" in the live data table, introduce them naturally as top matching NSE/BSE peers from live market data (do NOT falsely claim another publisher listed them).
  - For **earnings / quarterly results** or side-by-side numeric comparisons **where exact verified numbers exist**, include a clean Markdown table (| Metric | Value | Change |) inside a section body. NEVER invent missing numbers or fake yields.

Source facts:
{{sourceFacts}}

Return ONLY valid JSON with these exact keys:
{
  "title": "Punchy ET Now-style headline with concrete verified fact/number and reader hook (55-105 chars)",
  "subtitle": "Crisp 1-2 sentence deck highlighting the key takeaway",
  "summary": "2-3 short lead sentences setting up the story hook and why it matters now",
  "keyTakeaways": ["Fact-backed takeaway 1", "Fact-backed takeaway 2", "Fact-backed takeaway 3", "Fact-backed takeaway 4"],
  "sections": [
    { "heading": "<Crisp sentence-case intro heading>", "body": "2-3 short paragraphs with **bold** key figures (~120-160 words)" },
    { "heading": "<For multi-stock lists: Company Name (SYMBOL) — OR normal subheading>", "body": "Short crisp analysis citing verified CMP, 1D/1Y %, P/E, Market Cap, Div Yield/ROE (~80-130 words each)" },
    { "heading": "<Additional dedicated stock or analytical subheading>", "body": "Repeat up to 12 sections total so EVERY featured stock gets its own clear section." }
  ],
  "whatToWatch": "2-3 concise sentences listing upcoming catalysts, policy dates, earnings, or price levels to track",
  "categories": ["PrimaryCategory", "OptionalSecondCategory"],
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "tickers": ["RELEVANT_TICKER_1", "RELEVANT_TICKER_2"],
  "articleFormat": "news" | "stock_comparison" | "earnings" | "explainer" | "listicle" | "macro",
  "showStockTable": false,
  "sentiment": "bullish" | "bearish" | "neutral",
  "imagePrompt": "Realistic daylight editorial photograph describing the physical subject of the story, ZERO text, ZERO letters, ZERO words, ZERO documents with writing, ZERO logos, ZERO watermarks",
  "seoTitle": "Title | InvestingRadar",
  "seoDescription": "135-155 character meta description"
}`;

export const DEFAULT_IMAGE_STYLE_PROMPT =
  "Photorealistic daylight editorial magazine photography, crisp natural lighting, shallow depth of field, strictly NO text, NO words, NO letters, NO numbers, NO signage, NO papers with writing, NO logos, NO watermarks";

export const DEFAULT_MARKET_PULSE_SYMBOLS: string[] = [
  "NIFTY",
  "SENSEX",
  "BANKNIFTY",
  "FINNIFTY",
  "NIFTYIT",
  "NIFTYMID50",
  "NIFTYNEXT50",
  "NIFTYAUTO",
  "SPX",
  "IXIC",
];

export const DEFAULT_MARKET_PULSE_GROUPS = {
  nse: [
    "NIFTY",
    "BANKNIFTY",
    "FINNIFTY",
    "NIFTYIT",
    "NIFTYMID50",
    "NIFTYNEXT50",
    "NIFTYAUTO",
    "NIFTYPHARMA",
    "NIFTYFMCG",
    "NIFTYMETAL",
  ],
  bse: [
    "SENSEX",
    "BSEBANKEX",
    "BSE100",
    "BSE200",
    "BSE500",
    "BSEIT",
    "BSEAUTO",
    "BSEHC",
    "BSEFMCG",
    "BSEMETAL",
  ],
  world: ["SPX", "IXIC", "DJI", "RUT", "FTSE", "N225", "HSI"],
};

export const DEFAULT_SETTINGS: AutomationSettings = {
  siteName: "InvestingRadar",
  siteTagline: "Live Share Market News, NSE/BSE & Analysis",
  publishingMode: "auto_publish_gated",
  maxArticlesPerRun: 4,
  pollingIntervalMinutes: 30,
  maxArticlesPerDay: 15,
  textProvider: "auto",
  defaultTextModel: "auto",
  openaiModel: "gpt-4o-mini",
  geminiModel: "gemini-2.5-flash",
  defaultModels: {
    gemini: "gemini-2.5-flash",
    groq: "llama-3.3-70b-versatile",
    openrouter: "meta-llama/llama-3.3-70b-instruct:free",
    mistral: "mistral-small-latest",
    deepseek: "deepseek-chat",
    openai: "gpt-4o-mini",
    fal: "fal-ai/flux/schnell",
    openai_compatible: "llama-3.3-70b-instruct",
  },
  llmRotationStrategy: "balanced_round_robin",
  llmCooldownMinutes: 5,
  llmAllowCrossProviderFallback: true,
  imageProvider: "auto",
  enableAiImages: true,
  attributionDisplay: "full",
  showAiDisclosure: true,
  showAdSlots: false,
  adsenseClientId: "",
  editorialSystemPrompt: DEFAULT_EDITORIAL_PROMPT,
  articleUserPromptTemplate: DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE,
  imageStylePrompt: DEFAULT_IMAGE_STYLE_PROMPT,
  trendingGeo: "IN",
  trendingCacheHours: 5,
  pipelineGenerationMode: "trending_only",
  minTrendingScoreForAuto: 40,
  autoPublishTrendingAlways: true,
  rawItemRetentionDays: 7,
  draftArticleRetentionDays: 14,
  marketPulseSymbols: DEFAULT_MARKET_PULSE_SYMBOLS,
  marketPulseGroups: DEFAULT_MARKET_PULSE_GROUPS,
  topPicksRule: {
    mode: "most_visited",
    days: 7,
  },
  snowEffectEnabled: false,
  snowEffectIntensity: "light",
  snowEffectColor: "#ffffff",
  qualityGate: {
    minWordCount: 300,
    minQualityScore: 70,
    minOriginalityScore: 78,
    maxNgramOverlapPercent: 18,
    requireMultipleSourcesOrPrimary: true,
  },
};

export const DEFAULT_SOURCES: NewsSource[] = [
  // ---- Indian Regulatory Primary Sources ----
  {
    id: "src_rbi_press",
    name: "RBI Press Releases",
    type: "rss",
    url: "https://www.rbi.org.in/pressreleases_rss.xml",
    defaultCategory: "Economy",
    isPrimarySource: true,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_sebi_rss",
    name: "SEBI Press Releases & Orders",
    type: "rss",
    url: "https://www.sebi.gov.in/sebirss.xml",
    defaultCategory: "Markets",
    isPrimarySource: true,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  // ---- Indian Financial News ----
  {
    id: "src_et_markets",
    name: "Economic Times Markets",
    type: "rss",
    url: "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 8,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_et_stocks",
    name: "Economic Times Stocks",
    type: "rss",
    url: "https://economictimes.indiatimes.com/markets/stocks/rssfeeds/2146842.cms",
    defaultCategory: "Stocks",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 8,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_et_economy",
    name: "Economic Times Economy",
    type: "rss",
    url: "https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms",
    defaultCategory: "Economy",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_livemint_markets",
    name: "LiveMint Markets",
    type: "rss",
    url: "https://www.livemint.com/rss/markets",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 8,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_livemint_economy",
    name: "LiveMint Economy",
    type: "rss",
    url: "https://www.livemint.com/rss/economy",
    defaultCategory: "Economy",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_livemint_companies",
    name: "LiveMint Companies",
    type: "rss",
    url: "https://www.livemint.com/rss/companies",
    defaultCategory: "Stocks",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_ndtv_profit",
    name: "NDTV Profit",
    type: "rss",
    url: "https://feeds.feedburner.com/ndtvprofit-latest",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  // ---- Global / World Finance ----
  {
    id: "src_sec_edgar",
    name: "SEC EDGAR 8-K Filings",
    type: "sec_edgar",
    url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=8-K&company=&dateb=&owner=include&count=20&output=atom",
    defaultCategory: "Stocks",
    isPrimarySource: true,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 5,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_cnbc_top",
    name: "CNBC Top Markets",
    type: "rss",
    url: "https://www.cnbc.com/id/100003114/device/rss/rss.html",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_cnbc_world",
    name: "CNBC World News",
    type: "rss",
    url: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100727362",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_cnbc_economy",
    name: "CNBC Economy",
    type: "rss",
    url: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=20910258",
    defaultCategory: "Economy",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 5,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_marketwatch_top",
    name: "MarketWatch Top Stories",
    type: "rss",
    url: "https://feeds.marketwatch.com/marketwatch/topstories/",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "high",
    maxItemsPerRun: 6,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_investing_commodities",
    name: "Investing.com Commodities",
    type: "rss",
    url: "https://www.investing.com/rss/news_11.rss",
    defaultCategory: "Commodities",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "medium",
    maxItemsPerRun: 5,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_investing_forex",
    name: "Investing.com Forex",
    type: "rss",
    url: "https://www.investing.com/rss/news_14.rss",
    defaultCategory: "Currencies",
    isPrimarySource: false,
    enabled: true,
    trustLevel: "medium",
    maxItemsPerRun: 5,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
  {
    id: "src_finnhub_general",
    name: "Finnhub Market News API",
    type: "finnhub",
    url: "https://finnhub.io/api/v1/news?category=general",
    defaultCategory: "Markets",
    isPrimarySource: false,
    enabled: false,
    trustLevel: "high",
    maxItemsPerRun: 8,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  },
];

function hoursAgo(h: number): string {
  return new Date(Date.now() - h * 3600 * 1000).toISOString();
}

export const SEED_ARTICLES: Article[] = [
  {
    id: "art_seed_1",
    slug: "treasury-yields-and-equities-weigh-rate-path-ahead-of-inflation-data",
    title: "Treasury Yields Steady as Equity Desks Price a Measured Rate Path",
    subtitle:
      "Multi-source macro briefing examining bond curve positioning, large-cap breadth, and upcoming inflation catalysts.",
    category: "Markets",
    tags: ["Equities", "Treasury Yields", "Monetary Policy", "S&P 500"],
    tickers: ["SPX", "IXIC", "US10Y", "DXY"],
    summary:
      "Benchmark U.S. stock indices traded in a tight range while 10-year Treasury yields consolidated as investors awaited fresh inflation and labor readings. Sector rotation favored quality balance sheets and defensive cash-flow compounders over high-beta cyclical names.",
    keyTakeaways: [
      "Bond market volatility eased, keeping 10-year Treasury yields anchored inside their recent trading band.",
      "Equity breadth broadened modestly across industrials, healthcare, and mega-cap software leaders.",
      "Upcoming CPI, PCE, and payroll releases remain the primary swing factors for rate-cut pricing.",
    ],
    sections: [
      {
        heading: "What Happened Across Markets",
        body: "Global equity benchmarks opened cautiously as bond desks digested recent central bank commentary emphasizing data dependence. Rather than reacting to a single headline, institutional flows reflected balanced positioning: modest profit-taking in crowded momentum pockets alongside steady inflows into dividend-growth and quality large-cap funds.\n\nIn sovereign debt, the belly of the U.S. Treasury curve attracted dip-buyers, capping upward pressure on yields and giving rate-sensitive sectors breathing room through the session.",
      },
      {
        heading: "Why It Matters for Investors",
        body: "Equity valuation multiples are heavily sensitive to real discount rates. When long-end yields stabilize instead of spiking, companies with predictable margins and strong free cash flow historically outperform speculative balance sheets that depend on frequent refinancing.\n\nCurrency markets mirrored that measured tone. The U.S. dollar held near neutral territory against major G10 peers, preventing fresh FX headwinds for multinational exporters ahead of quarterly reporting windows.",
      },
      {
        heading: "Portfolio Context & Risk Factors",
        body: "Cross-asset signals point to a market focused on earnings durability rather than macro speculation. If inflation cools smoothly while employment stays resilient, soft-landing expectations remain intact. Conversely, an upside surprise in services inflation or energy costs could push real yields higher and compress forward P/E multiples across growth sectors.",
      },
    ],
    whatToWatch:
      "Watch the upcoming core inflation print, weekly jobless claims, and Treasury auction bid-to-cover ratios for confirmation on whether bond volatility remains contained.",
    imageUrl: "/generated/treasury-yields-photo.jpg",
    imageAlt: "Neoclassical financial district building under clear blue daylight sky",
    imagePrompt:
      "Classic daylight editorial photograph of a neoclassical financial building facade, no text, no logos",
    imageProviderUsed: "editorial_photo",
    textProviderUsed: "seed-synthesis",
    sources: [
      {
        name: "CNBC Economy",
        url: "https://www.cnbc.com/economy/",
        title: "Bond yields hold steady ahead of key inflation reports",
        type: "rss",
        publishedAt: hoursAgo(2),
      },
      {
        name: "MarketWatch Top Stories",
        url: "https://www.marketwatch.com/markets",
        title: "Stocks consolidate as rate expectations recalibrate",
        type: "rss",
        publishedAt: hoursAgo(2.5),
      },
    ],
    quality: {
      qualityScore: 92,
      originalityScore: 96,
      wordCount: 342,
      sourceCount: 2,
      hasPrimarySource: false,
      ngramOverlapPercent: 2.1,
      passedGate: true,
      flags: [],
    },
    status: "published",
    featured: true,
    readTimeMinutes: 3,
    sentiment: "neutral",
    authorLabel: "InvestingRadar Editorial Desk",
    seoTitle: "Treasury Yields & Equities Briefing: Rate Path Outlook | InvestingRadar",
    seoDescription:
      "An original multi-source briefing on Treasury yield stability, equity breadth, and upcoming inflation catalysts driving global markets.",
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(2),
    publishedAt: hoursAgo(2),
  },
  {
    id: "art_seed_2",
    slug: "semiconductor-supply-chain-margins-in-focus-after-filings",
    title: "Semiconductor Capex & Margin Trends Come Into Focus After Sector Filings",
    subtitle:
      "Synthesized review of cloud infrastructure demand, capital expenditure discipline, and foundry capacity signals.",
    category: "Stocks",
    tags: ["Semiconductors", "AI Infrastructure", "Earnings", "Tech"],
    tickers: ["NVDA", "AMD", "MSFT", "QQQ"],
    summary:
      "Recent corporate disclosures across cloud hyperscalers and chip suppliers underscore sustained capital allocation toward data-center compute. While top-line demand stays constructive, analysts are scrutinizing gross margin trajectories and supply-chain lead times.",
    keyTakeaways: [
      "Hyperscaler capital budgets remain weighted toward accelerated compute and networking upgrades.",
      "Gross margin durability and inventory normalization are replacing raw unit growth as top investor metrics.",
      "Diversified equipment and software names may benefit from second-wave enterprise deployment.",
    ],
    sections: [
      {
        heading: "Key Disclosures From the Sector",
        body: "Public filings and investor updates across the technology stack continue to highlight multi-quarter visibility for high-bandwidth memory, optical interconnects, and enterprise server racks. Management teams emphasized disciplined procurement to avoid the cyclical inventory gluts that weighed on semiconductor margins in prior cycles.\n\nMeanwhile, legacy industrial and automotive chip segments showed gradual stabilization rather than rapid acceleration, creating a notable split inside major semiconductor benchmarks.",
      },
      {
        heading: "Evaluating Valuation vs. Cash Flow",
        body: "When capital expenditure accelerates rapidly, investors naturally shift focus to return on invested capital. Companies demonstrating measurable software attach rates, recurring enterprise subscriptions, or pricing power in scarce packaging capacity tend to command stronger valuation support than pure-play commodity hardware suppliers.",
      },
      {
        heading: "Sector Positioning Outlook",
        body: "For broad equity indices, semiconductors carry outsized index weight, meaning earnings revisions in a handful of leaders can steer headline Nasdaq and S&P 500 performance. Balanced exposure across compute, memory, power management, and cloud software reduces single-name concentration risk.",
      },
    ],
    whatToWatch:
      "Track next quarter's data-center capex guidance from major cloud platforms alongside monthly semiconductor export statistics from East Asia.",
    imageUrl: "/generated/semiconductor-chart-v4.svg",
    imageAlt: "Illustrative equities briefing graphic on semiconductor sector trends",
    imagePrompt:
      "Editorial dark technology finance chart graphic with amber highlights symbolizing semiconductor supply chains, clean modern aesthetic",
    imageProviderUsed: "svg_editorial",
    textProviderUsed: "seed-synthesis",
    sources: [
      {
        name: "SEC EDGAR 8-K Filings",
        url: "https://www.sec.gov/edgar/searchedgar/companysearch",
        title: "Form 8-K Current Reports — Technology Sector Issuers",
        type: "sec_edgar",
        publishedAt: hoursAgo(4),
      },
      {
        name: "Yahoo Finance News",
        url: "https://finance.yahoo.com/topic/stock-market-news/",
        title: "Chip stocks track cloud capital expenditure commentary",
        type: "rss",
        publishedAt: hoursAgo(4.5),
      },
    ],
    quality: {
      qualityScore: 94,
      originalityScore: 97,
      wordCount: 318,
      sourceCount: 2,
      hasPrimarySource: true,
      ngramOverlapPercent: 1.4,
      passedGate: true,
      flags: [],
    },
    status: "published",
    featured: false,
    readTimeMinutes: 3,
    sentiment: "bullish",
    authorLabel: "InvestingRadar Editorial Desk",
    seoTitle: "Semiconductor Capex & Margin Trends Briefing | InvestingRadar",
    seoDescription:
      "Original equities briefing covering semiconductor capital expenditures, gross margins, and cloud infrastructure demand from public filings.",
    createdAt: hoursAgo(4),
    updatedAt: hoursAgo(4),
    publishedAt: hoursAgo(4),
  },
  {
    id: "art_seed_3",
    slug: "gold-and-crude-oil-diverge-on-inventory-and-central-bank-buying",
    title: "Gold and Crude Oil Diverge as Physical Flows Reshape Commodity Pricing",
    subtitle:
      "Why bullion demand and energy supply balances are pulling major commodity benchmarks in separate directions.",
    category: "Commodities",
    tags: ["Gold", "Crude Oil", "Commodities", "Inflation"],
    tickers: ["XAU/USD", "WTI", "BRENT", "GLD"],
    summary:
      "Precious metals maintained firm support on steady official-sector accumulation and real-rate sensitivity, while crude oil prices responded primarily to weekly inventory balances, refining utilization, and OPEC+ output discipline.",
    keyTakeaways: [
      "Central bank reserve diversification continues to provide a structural floor beneath gold prices.",
      "Crude oil benchmarks remain range-bound between supply restraint and cautious global demand forecasts.",
      "Diverging energy and metals prices send mixed signals for headline inflation and mining margins.",
    ],
    sections: [
      {
        heading: "Precious Metals Drivers",
        body: "Gold has increasingly traded on a dual mandate: reacting tactically to real U.S. Treasury yields while benefiting strategically from persistent central bank reserve diversification. Even during sessions with muted currency swings, physical ETF flows and sovereign purchases have dampened downside pullbacks.\n\nMining equities often lag initial spot moves until sustained bullion levels translate cleanly into quarterly operating margins and free-cash-flow guidance.",
      },
      {
        heading: "Energy Supply & Demand Balance",
        body: "In crude markets, traders remain laser-focused on measurable physical indicators — weekly stockpile draws, tanker flows, and crack spreads across gasoline and distillate fuels. Spare production capacity among major exporters limits runaway upside spikes absent acute supply disruptions, while disciplined capital spending keeps structural floors elevated relative to past downturns.",
      },
    ],
    whatToWatch:
      "Monitor weekly petroleum status reports, refining utilization rates, and global PMI manufacturing readings for fresh directional catalysts.",
    imageUrl: "/generated/commodities-photo.jpg",
    imageAlt: "Gold bullion bars beside a refined crude oil sample vial in soft daylight",
    imagePrompt:
      "Editorial macro daylight photograph of blank brushed gold bullion bars and a glass vial of crude oil, no text, no logos",
    imageProviderUsed: "editorial_photo",
    textProviderUsed: "seed-synthesis",
    sources: [
      {
        name: "Investing.com Commodities",
        url: "https://www.investing.com/commodities/",
        title: "Gold firms while crude balances inventory data",
        type: "rss",
        publishedAt: hoursAgo(6),
      },
      {
        name: "CNBC Top Markets",
        url: "https://www.cnbc.com/commodities/",
        title: "Energy markets assess supply quotas and demand outlook",
        type: "rss",
        publishedAt: hoursAgo(6.5),
      },
    ],
    quality: {
      qualityScore: 89,
      originalityScore: 95,
      wordCount: 304,
      sourceCount: 2,
      hasPrimarySource: false,
      ngramOverlapPercent: 2.3,
      passedGate: true,
      flags: [],
    },
    status: "published",
    featured: false,
    readTimeMinutes: 2,
    sentiment: "neutral",
    authorLabel: "InvestingRadar Editorial Desk",
    seoTitle: "Gold vs. Crude Oil Divergence: Commodity Briefing | InvestingRadar",
    seoDescription:
      "Analysis of central bank bullion accumulation, crude inventory balances, and macro inflation implications.",
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(6),
    publishedAt: hoursAgo(6),
  },
  {
    id: "art_seed_4",
    slug: "digital-asset-liquidity-tracks-macro-risk-appetite-and-etf-flows",
    title: "Digital Asset Liquidity Tracks Macro Risk Appetite & Institutional Flows",
    subtitle:
      "Bitcoin and major layer-one networks continue tightening correlation with broader dollar liquidity conditions.",
    category: "Crypto",
    tags: ["Bitcoin", "Ethereum", "Liquidity", "Digital Assets"],
    tickers: ["BTC", "ETH", "SOL"],
    summary:
      "Spot market volume and net institutional fund flows remain the decisive gauges for cryptocurrency direction. Rather than trading in isolation, major digital assets increasingly reflect broader equity risk sentiment and real-yield fluctuations.",
    keyTakeaways: [
      "Net inflows into regulated spot products remain a primary driver of institutional price discovery.",
      "Derivatives funding rates offer a cleaner gauge of excess leverage than headline spot price alone.",
      "Correlation with high-beta tech equities tends to rise during sharp macro repricing events.",
    ],
    sections: [
      {
        heading: "Institutional Market Structure",
        body: "The maturation of regulated custody and spot exchange-traded products has reshaped digital asset liquidity. Large allocators increasingly treat Bitcoin as a liquid macro-risk instrument alongside growth equities and gold, rebalancing exposures systematically around volatility spikes.\n\nOn-chain exchange balances and stablecoin supply growth continue to be tracked closely by research desks as proxies for dry powder entering or leaving the ecosystem.",
      },
      {
        heading: "Risk Management in High-Volatility Cycles",
        body: "Elevated leverage in perpetual futures markets can amplify intraday price swings in both directions. Monitoring open interest relative to market capitalization helps distinguish healthy spot-driven accumulation from fragile momentum driven by borrowed capital.",
      },
    ],
    whatToWatch:
      "Track weekly institutional fund flow summaries, perpetual futures funding rates, and dollar liquidity trends heading into month-end rebalancing.",
    imageUrl: "/generated/crypto-chart-v4.svg",
    imageAlt: "Illustrative digital assets briefing graphic on crypto liquidity",
    imagePrompt:
      "Sleek dark editorial digital asset chart visual with violet accents, institutional finance mood, no words",
    imageProviderUsed: "svg_editorial",
    textProviderUsed: "seed-synthesis",
    sources: [
      {
        name: "CNBC Top Markets",
        url: "https://www.cnbc.com/cryptocurrency/",
        title: "Crypto markets digest macro liquidity conditions",
        type: "rss",
        publishedAt: hoursAgo(9),
      },
      {
        name: "Yahoo Finance News",
        url: "https://finance.yahoo.com/topic/crypto/",
        title: "Bitcoin tracks risk sentiment alongside tech benchmarks",
        type: "rss",
        publishedAt: hoursAgo(9.5),
      },
    ],
    quality: {
      qualityScore: 88,
      originalityScore: 95,
      wordCount: 301,
      sourceCount: 2,
      hasPrimarySource: false,
      ngramOverlapPercent: 1.9,
      passedGate: true,
      flags: [],
    },
    status: "published",
    featured: false,
    readTimeMinutes: 2,
    sentiment: "bullish",
    authorLabel: "InvestingRadar Editorial Desk",
    seoTitle: "Digital Asset Liquidity & ETF Flows Briefing | InvestingRadar",
    seoDescription:
      "Objective briefing on Bitcoin, Ethereum, macro liquidity correlations, and institutional crypto fund flows.",
    createdAt: hoursAgo(9),
    updatedAt: hoursAgo(9),
    publishedAt: hoursAgo(9),
  },
  {
    id: "art_seed_5",
    slug: "currency-volatility-watches-rate-differentials-across-g10-central-banks",
    title: "Currency Desks Track Widening Rate Differentials Across G10 Central Banks",
    subtitle:
      "Policy divergence between the Federal Reserve, ECB, and Bank of Japan keeps FX hedging top of mind.",
    category: "Currencies",
    tags: ["Forex", "USD", "EUR/USD", "Central Banks"],
    tickers: ["DXY", "EURUSD", "USDJPY"],
    summary:
      "Foreign exchange markets remain anchored to two-year sovereign yield spreads as major central banks navigate uneven growth and disinflation paths. Corporate treasuries are adjusting FX hedges ahead of international earnings periods.",
    keyTakeaways: [
      "Short-end yield differentials remain the strongest near-term driver of EUR/USD and USD/JPY trends.",
      "Divergent inflation trajectories keep G10 central banks moving on independent easing timelines.",
      "Dollar strength or weakness directly shapes multinational earnings translation and commodity pricing.",
    ],
    sections: [
      {
        heading: "Rate Spreads Drive FX Flows",
        body: "Unlike equity markets driven largely by multi-year earnings expectations, spot currencies frequently react first to shifting two-year government bond yields. Whenever one central bank signals patience while another leans dovish, carry flows quickly adjust across major pairs.\n\nImplied FX volatility remains well behaved compared to prior crisis periods, though policy meeting weeks continue to draw concentrated hedging demand from institutional asset managers.",
      },
      {
        heading: "Implications for Global Portfolios",
        body: "Unhedged international equity and bond investors experience currency translation as a meaningful component of total return. A steadier dollar can provide a tailwind to emerging-market debt and global cyclicals, whereas renewed dollar rallies typically tighten offshore financial conditions.",
      },
    ],
    whatToWatch:
      "Watch upcoming central bank policy minutes, wage growth releases, and two-year bond yield spreads between the U.S., Europe, and Japan.",
    imageUrl: "/generated/currencies-chart-v4.svg",
    imageAlt: "Illustrative foreign exchange briefing graphic for G10 currencies",
    imagePrompt:
      "Minimalist dark editorial forex graphic with cool cyan chart lines showing currency pairs, professional institutional style",
    imageProviderUsed: "svg_editorial",
    textProviderUsed: "seed-synthesis",
    sources: [
      {
        name: "Investing.com Forex",
        url: "https://www.investing.com/currencies/",
        title: "Major currencies hold ranges as traders eye rate spreads",
        type: "rss",
        publishedAt: hoursAgo(12),
      },
      {
        name: "MarketWatch Top Stories",
        url: "https://www.marketwatch.com/investing/currencies",
        title: "Dollar index balances global central bank commentary",
        type: "rss",
        publishedAt: hoursAgo(12.4),
      },
    ],
    quality: {
      qualityScore: 87,
      originalityScore: 94,
      wordCount: 302,
      sourceCount: 2,
      hasPrimarySource: false,
      ngramOverlapPercent: 2.0,
      passedGate: true,
      flags: [],
    },
    status: "published",
    featured: false,
    readTimeMinutes: 2,
    sentiment: "neutral",
    authorLabel: "InvestingRadar Editorial Desk",
    seoTitle: "G10 Currency Briefing: Yield Differentials & FX Outlook | InvestingRadar",
    seoDescription:
      "How G10 central bank divergence and two-year bond spreads are shaping EUR/USD, USD/JPY, and global portfolio hedging.",
    createdAt: hoursAgo(12),
    updatedAt: hoursAgo(12),
    publishedAt: hoursAgo(12),
  },
  {
    id: "art_seed_6",
    slug: "how-to-read-earnings-guidance-revisions-during-macro-transitions",
    title: "Framework: Reading Corporate Earnings Guidance During Macro Transitions",
    subtitle:
      "A practical research note separating headline EPS beats from forward margin and demand signals.",
    category: "Analysis",
    tags: ["Analysis", "Earnings", "Fundamentals", "Guide"],
    tickers: ["SPY", "QQQ"],
    summary:
      "Backward-looking quarterly earnings beats frequently spark short-lived reactions. During shifting economic cycles, market desks place far heavier weight on forward revenue ranges, order backlog commentary, and capital allocation tone.",
    keyTakeaways: [
      "Forward guidance revisions explain more post-earnings stock drift than headline quarterly EPS surprises.",
      "Operating margin bridges reveal whether profit growth comes from pricing power or temporary cost cuts.",
      "Free cash flow conversion helps verify the sustainability of reported accounting earnings.",
    ],
    sections: [
      {
        heading: "Beyond the Headline Beat",
        body: "Automated news headlines often celebrate whether earnings per share came in a few cents above consensus. Yet seasoned analysts immediately turn to the outlook table and cash-flow statement. A modest beat paired with cautious next-quarter revenue guidance routinely triggers downward revisions.\n\nChecking management's assumptions around FX rates, input inflation, and customer purchasing cycles helps investors separate one-off timing effects from durable demand shifts.",
      },
      {
        heading: "Three Metrics Worth Tracking",
        body: "First, compare organic revenue growth against volume versus price increases. Second, inspect gross and operating margins to confirm cost discipline isn't eroding long-term competitiveness. Third, track free cash flow relative to net income to ensure working-capital swings aren't masking operational pressure.",
      },
    ],
    whatToWatch:
      "Apply this checklist across upcoming quarterly Form 10-Q and Form 8-K filings as earnings season ramps up.",
    imageUrl: "/generated/earnings-chart-v4.svg",
    imageAlt: "Illustrative research briefing graphic on reading corporate earnings guidance",
    imagePrompt:
      "Editorial dark financial research graphic with subtle grid and emerald upward trend line, clean executive feel",
    imageProviderUsed: "svg_editorial",
    textProviderUsed: "seed-synthesis",
    sources: [
      {
        name: "SEC EDGAR 8-K Filings",
        url: "https://www.sec.gov/investor/pubs/edgar.htm",
        title: "SEC Investor Education: Interpreting Public Company Filings",
        type: "sec_edgar",
        publishedAt: hoursAgo(18),
      },
    ],
    quality: {
      qualityScore: 95,
      originalityScore: 98,
      wordCount: 312,
      sourceCount: 1,
      hasPrimarySource: true,
      ngramOverlapPercent: 0.8,
      passedGate: true,
      flags: [],
    },
    status: "published",
    featured: false,
    readTimeMinutes: 3,
    sentiment: "bullish",
    authorLabel: "InvestingRadar Research Desk",
    seoTitle: "How to Read Earnings Guidance Revisions | InvestingRadar Analysis",
    seoDescription:
      "Educational framework for analyzing corporate earnings guidance, margin bridges, and free cash flow conversion.",
    createdAt: hoursAgo(18),
    updatedAt: hoursAgo(18),
    publishedAt: hoursAgo(18),
  },
];

export const SEED_LOGS: PipelineRunLog[] = [
  {
    id: "log_seed_1",
    startedAt: hoursAgo(2.1),
    finishedAt: hoursAgo(2.0),
    trigger: "cron",
    status: "success",
    sourcesChecked: 7,
    itemsFetched: 42,
    newItems: 14,
    clustersCreated: 6,
    articlesGenerated: 6,
    autoPublished: 6,
    queuedForReview: 0,
    flagged: 0,
    errors: [],
    notes: [
      "Initial baseline seed populated with 6 ethical, multi-source synthesized briefings.",
      "Quality Gate active: min 300 words, min 70 quality, min 78 originality.",
    ],
  },
];

export function createInitialDatabase(): DatabaseSchema {
  return {
    version: 1,
    settings: structuredClone(DEFAULT_SETTINGS),
    sources: structuredClone(DEFAULT_SOURCES),
    rawItems: [],
    articles: structuredClone(SEED_ARTICLES),
    logs: structuredClone(SEED_LOGS),
  };
}
