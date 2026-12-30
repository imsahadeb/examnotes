export type PublishingMode = "draft" | "auto_publish_gated" | "auto_publish";
export type PipelineGenerationMode = "trending_only" | "fetch_only" | "all";

export type ArticleStatus = "published" | "draft" | "flagged" | "rejected";

export type SourceType = "rss" | "finnhub" | "sec_edgar";

export type NewsCategory =
  | "Markets"
  | "Stocks"
  | "Commodities"
  | "Currencies"
  | "Crypto"
  | "Economy"
  | "Analysis";

export type LlmProvider =
  | "gemini"
  | "openai"
  | "groq"
  | "openrouter"
  | "mistral"
  | "deepseek"
  | "fal"
  | "openai_compatible";

export type LlmCapability = "text" | "image" | "both";
export type LlmRotationStrategy =
  | "balanced_round_robin"
  | "least_used"
  | "priority";

export type TextProvider =
  | "auto"
  | "gemini"
  | "openai"
  | "groq"
  | "openrouter"
  | "mistral"
  | "deepseek"
  | "openai_compatible";

export type ImageProvider =
  | "stock_photos"
  | "fal"
  | "openai"
  | "gemini"
  | "pollinations"
  | "svg_editorial"
  | "auto";
export type AttributionDisplay = "full" | "minimal" | "inline";

export type SecretKey =
  | "finnhub_api_key"
  | "serpapi_api_key"
  | "unsplash_access_key"
  | "pixabay_api_key"
  | "fal_api_key"
  | "google_maps_api_key"
  | "sec_user_agent"
  | "cron_secret"
  | "admin_api_key";

export interface SecretStatusEntry {
  configured: boolean;
  source: "database" | "env" | "none";
  hint: string;
}

export type AppSecretsStatus = Record<SecretKey, SecretStatusEntry>;

export interface LlmKeyPublic {
  id: string;
  label: string;
  provider: LlmProvider;
  apiKeyHint: string;
  model: string;
  baseUrl: string | null;
  customPrompt: string | null;
  capability: LlmCapability;
  enabled: boolean;
  priority: number;
  weight: number;
  requestCount: number;
  successCount: number;
  failureCount: number;
  consecutiveFailures: number;
  lastUsedAt: string | null;
  lastSuccessAt: string | null;
  lastError: string | null;
  lastErrorAt: string | null;
  cooldownUntil: string | null;
  isCoolingDown: boolean;
  cooldownRemainingSec: number;
  createdAt: string;
  updatedAt: string;
}

export interface CustomLlmModel {
  id: string;
  provider: LlmProvider;
  modelId: string;
  label: string | null;
  capability: LlmCapability;
  isSystem: boolean;
  createdAt: string;
}

export interface SourceReference {
  name: string;
  url: string;
  title: string;
  type: SourceType;
  publishedAt: string;
  isPrimarySource?: boolean;
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface QualityReport {
  qualityScore: number; // 0-100
  originalityScore: number; // 0-100 (100 = completely distinct wording)
  wordCount: number;
  sourceCount: number;
  hasPrimarySource: boolean;
  ngramOverlapPercent: number; // max 5-gram overlap against raw source snippets
  passedGate: boolean;
  flags: string[];
}

export type ArticleFormat =
  | "news"
  | "stock_comparison"
  | "earnings"
  | "explainer"
  | "listicle"
  | "macro";

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: NewsCategory;
  categories?: NewsCategory[];
  tags: string[];
  tickers: string[];
  summary: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  bodyHtml?: string;
  whatToWatch: string;
  imageUrl: string;
  imageAlt: string;
  imagePrompt: string;
  imageProviderUsed: string;
  stockPhotoId?: string;
  imageCreditName?: string;
  imageCreditUrl?: string;
  imageSourceName?: string;
  imageSourceUrl?: string;
  textProviderUsed: string;
  sources: SourceReference[];
  quality: QualityReport;
  status: ArticleStatus;
  featured: boolean;
  readTimeMinutes: number;
  viewCount?: number;
  sentiment: "bullish" | "bearish" | "neutral";
  authorLabel: string;
  authorSlug?: string;
  authorRole?: string;
  authorBio?: string;
  authorLocation?: string;
  authorAvatarInitials?: string;
  authorAvatarColor?: string;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  rawItemIds?: string[];
  isTrending?: boolean;
  trendingScore?: number;
  articleFormat?: ArticleFormat;
  showStockTable?: boolean;
  trendingKeywords?: string[];
  trendingReasons?: string[];
}

export interface AuthorProfile {
  slug: string;
  name: string;
  role: string;
  bio: string;
  location: string;
  categories: NewsCategory[];
  keywords: string[];
  avatarInitials: string;
  avatarColor: string;
}

export interface NewsSource {
  id: string;
  name: string;
  type: SourceType;
  url: string;
  defaultCategory: NewsCategory;
  isPrimarySource: boolean;
  enabled: boolean;
  trustLevel: "high" | "medium";
  maxItemsPerRun: number;
  lastFetchedAt: string | null;
  lastError: string | null;
  articlesIngested: number;
}

export interface RawFeedItem {
  id: string;
  sourceId: string;
  sourceName: string;
  sourceType: SourceType;
  isPrimarySource: boolean;
  category: NewsCategory;
  title: string;
  snippet: string;
  url: string;
  publishedAt: string;
  fetchedAt: string;
  processed: boolean;
  clusterId?: string;
  generatedArticleId?: string | null;
  generatedArticleSlug?: string | null;
  generatedArticleStatus?: ArticleStatus | null;
  isTrending?: boolean;
  trendingScore?: number;
  trendingKeywords?: string[];
  trendingReasons?: string[];
}

export interface TrendingKeywordEntry {
  query: string;
  searchVolume?: number | null;
  geo: string;
  source: "serpapi" | "google_trends_rss" | "google_news_rss";
  breakdown?: string[];
}

export interface TrendingSnapshot {
  source: "serpapi" | "rss_fallback" | "mixed";
  geo: string;
  fetchedAt: string;
  fromCache: boolean;
  keywords: TrendingKeywordEntry[];
  headlineTokens: string[];
  note?: string;
}

export interface QualityGateConfig {
  minWordCount: number;
  minQualityScore: number;
  minOriginalityScore: number;
  maxNgramOverlapPercent: number;
  requireMultipleSourcesOrPrimary: boolean;
}

export interface AutomationSettings {
  siteName: string;
  siteTagline: string;
  publishingMode: PublishingMode;
  maxArticlesPerRun: number;
  maxArticlesPerDay?: number;
  pollingIntervalMinutes: number;
  textProvider: TextProvider;
  defaultTextModel?: string; // "" or "auto" = rotate all active keys; otherwise "provider::model"
  openaiModel: string;
  geminiModel: string;
  defaultModels?: Partial<Record<LlmProvider, string>>;
  llmRotationStrategy: LlmRotationStrategy;
  llmCooldownMinutes: number;
  llmAllowCrossProviderFallback: boolean;
  imageProvider: ImageProvider;
  enableAiImages: boolean;
  attributionDisplay: AttributionDisplay;
  showAiDisclosure: boolean;
  showAdSlots: boolean;
  adsenseClientId: string;
  editorialSystemPrompt: string;
  articleUserPromptTemplate?: string;
  imageStylePrompt?: string;
  trendingGeo?: "IN" | "IN_US" | "US";
  trendingCacheHours?: number;
  pipelineGenerationMode?: PipelineGenerationMode;
  minTrendingScoreForAuto?: number;
  autoPublishTrendingAlways?: boolean;
  rawItemRetentionDays?: number;
  draftArticleRetentionDays?: number;
  marketPulseSymbols?: string[];
  marketPulseGroups?: {
    nse: string[];
    bse: string[];
    world: string[];
  };
  topPicksRule?: {
    mode: "most_visited" | "trending" | "latest";
    days: 1 | 7 | 30 | 0;
  };
  snowEffectEnabled?: boolean;
  snowEffectIntensity?: "light" | "medium" | "heavy";
  snowEffectColor?: string;
  qualityGate: QualityGateConfig;
}

export interface PipelineRunLog {
  id: string;
  startedAt: string;
  finishedAt: string;
  trigger: "manual" | "cron";
  status: "success" | "partial" | "failed";
  sourcesChecked: number;
  itemsFetched: number;
  newItems: number;
  clustersCreated: number;
  articlesGenerated: number;
  autoPublished: number;
  queuedForReview: number;
  flagged: number;
  errors: string[];
  notes: string[];
}

export interface MarketQuote {
  symbol: string;
  name: string;
  assetClass: "Indices" | "Stocks" | "Commodities" | "Currencies" | "Crypto";
  region?: "India" | "Global";
  exchange?: "NSE" | "BSE" | "GLOBAL";
  currency?: "INR" | "USD";
  price: number;
  change: number;
  changePercent: number;
  sparkline: number[];
  source: string;
  updatedAt: string;
}

export interface DatabaseSchema {
  version: number;
  settings: AutomationSettings;
  sources: NewsSource[];
  rawItems: RawFeedItem[];
  articles: Article[];
  logs: PipelineRunLog[];
}

export type PageStatus = "published" | "draft";

export type NavLocation = "main" | "sub_markets";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  location: NavLocation;
  parentId: string | null;
  sortOrder: number;
  enabled: boolean;
  openInNewTab: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SitePage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  contentHtml: string;
  seoTitle: string;
  seoDescription: string;
  status: PageStatus;
  showInFooter: boolean;
  isSystem: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type LearnLevel = "Beginner" | "Intermediate" | "Advanced";

export interface LearnQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  examTag?: string;
  isPyq?: boolean;
  refUrl?: string;
}

export interface LearningModule {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  description: string;
  accentColor: string;
  level: LearnLevel;
  plannedChapterCount: number;
  sortOrder: number;
  status: PageStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface LearningChapterBnContent {
  title: string;
  summary: string;
  contentHtml: string;
  keyTakeaways: string[];
  quiz: LearnQuizItem[];
}

export interface LearningVisual {
  id: string;
  title: string;
  caption?: string;
  svgMarkup: string;
  bnTitle?: string;
  bnCaption?: string;
  bnSvgMarkup?: string;
  width: number;
  height: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface LearningChapter {
  id: string;
  moduleId: string;
  slug: string;
  chapterNumber: number;
  title: string;
  summary: string;
  contentHtml: string;
  readTimeMinutes: number;
  keyTakeaways: string[];
  quiz: LearnQuizItem[];
  bnContent?: LearningChapterBnContent | null;
  status: PageStatus;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Markets",
  "Stocks",
  "Commodities",
  "Currencies",
  "Crypto",
  "Economy",
  "Analysis",
];
