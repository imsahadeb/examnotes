import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { saveEditorialSvgCover } from "./cover";
import { LLM_PROVIDER_PRESETS } from "./llm-presets";
import {
  getLlmKeyInternalById,
  getOrderedLlmCandidates,
  getSecret,
  recordLlmFailure,
  recordLlmSuccess,
  type LlmKeyInternal,
} from "./llm-store";
import {
  DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE,
  DEFAULT_IMAGE_STYLE_PROMPT,
} from "./seed";
import {
  gatherMarketResearch,
  normalizeArticleTickers,
} from "./market-research";
import { fetchUniqueStockCover } from "./stock-photos";
import type {
  ArticleSection,
  AutomationSettings,
  LlmProvider,
  NewsCategory,
  RawFeedItem,
} from "./types";
import { extractTickers } from "./utils";

const GeneratedBriefingSchema = z.object({
  title: z.string().min(15).max(140),
  subtitle: z.string().min(15).max(240),
  summary: z.string().min(40).max(900),
  keyTakeaways: z.array(z.string().min(10)).min(2).max(6),
  sections: z
    .array(
      z.object({
        heading: z.string().min(4).max(100),
        body: z.string().min(60),
      })
    )
    .min(3)
    .max(12),
  whatToWatch: z.string().min(20).max(600),
  categories: z.array(z.string()).max(4).optional(),
  tags: z.array(z.string()).min(2).max(6),
  tickers: z.array(z.string()).max(10).default([]),
  articleFormat: z
    .enum([
      "news",
      "stock_comparison",
      "earnings",
      "explainer",
      "listicle",
      "macro",
    ])
    .optional()
    .default("news"),
  showStockTable: z.boolean().optional().default(false),
  sentiment: z.enum(["bullish", "bearish", "neutral"]).default("neutral"),
  imagePrompt: z.string().min(15).max(300),
  seoTitle: z.string().min(15).max(120),
  seoDescription: z.string().min(40).max(190),
});

export type GeneratedBriefing = z.infer<typeof GeneratedBriefingSchema> & {
  providerUsed: string;
  attempts: string[];
};

class LlmRequestError extends Error {
  statusCode?: number;
  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = "LlmRequestError";
    this.statusCode = statusCode;
  }
}

function buildUserPrompt(
  items: RawFeedItem[],
  category: NewsCategory,
  settings: AutomationSettings,
  researchBlock?: string | null
): string {
  const facts = items
    .map(
      (item, idx) =>
        `Source ${idx + 1}: ${item.sourceName} (${item.isPrimarySource ? "PRIMARY FILING" : "NEWS FEED"}, ${item.publishedAt})\nURL: ${item.url}\nHeadline fact: ${item.title}\nContext snippet: ${item.snippet || "No extra snippet provided."}`
    )
    .join("\n\n");

  const matchedTrending = Array.from(
    new Set(items.flatMap((i) => i.trendingKeywords ?? []))
  ).slice(0, 5);
  const trendingNote =
    matchedTrending.length > 0
      ? `\n\nMatched live trending keywords (use naturally in headline/summary/tags if relevant): ${matchedTrending.join(", ")}`
      : "";

  const marketResearchSection = researchBlock ? `\n\n${researchBlock}` : "";

  const template =
    settings.articleUserPromptTemplate?.trim() ||
    DEFAULT_ARTICLE_USER_PROMPT_TEMPLATE;

  return template
    .replaceAll("{{category}}", category)
    .replaceAll("{{encodedCategory}}", encodeURIComponent(category))
    .replaceAll("{{sourceFacts}}", `${facts}${trendingNote}${marketResearchSection}`);
}

function parseJsonResponse(raw: string): unknown {
  let cleaned = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      cleaned = cleaned.slice(start, end + 1);
      return JSON.parse(cleaned);
    }
    throw new Error("Model did not return valid JSON");
  }
}

function resolveOpenAiCompatibleBaseUrl(
  provider: LlmProvider,
  customBaseUrl: string | null
): string {
  const raw =
    customBaseUrl?.trim() ||
    LLM_PROVIDER_PRESETS[provider]?.defaultBaseUrl ||
    "https://api.openai.com/v1";
  const normalized = raw.replace(/\/+$/, "");
  if (normalized.endsWith("/chat/completions")) {
    return normalized;
  }
  return `${normalized}/chat/completions`;
}

async function callOpenAiCompatible(params: {
  provider: LlmProvider;
  apiKey: string;
  model: string;
  baseUrl: string | null;
  systemPrompt: string;
  userPrompt: string;
  jsonMode: boolean;
  maxTokens?: number;
  timeoutMs?: number;
}): Promise<string> {
  const endpoint = resolveOpenAiCompatibleBaseUrl(params.provider, params.baseUrl);
  const headers: Record<string, string> = {
    Authorization: `Bearer ${params.apiKey}`,
    "Content-Type": "application/json",
  };
  if (params.provider === "openrouter") {
    headers["HTTP-Referer"] =
      process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
    headers["X-Title"] = "InvestingRadar";
  }

  const doFetch = async (withJsonFormat: boolean) => {
    const body: Record<string, unknown> = {
      model: params.model,
      temperature: params.jsonMode ? 0.55 : 0.1,
      messages: [
        ...(params.systemPrompt
          ? [{ role: "system", content: params.systemPrompt }]
          : []),
        { role: "user", content: params.userPrompt },
      ],
    };
    if (params.maxTokens) body.max_tokens = params.maxTokens;
    if (withJsonFormat) {
      body.response_format = { type: "json_object" };
    }
    return fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(params.timeoutMs ?? 40_000),
    });
  };

  let res = await doFetch(params.jsonMode);
  if (!res.ok && params.jsonMode && res.status === 400) {
    const errText = await res.text().catch(() => "");
    if (/response_format|json_object|unsupported/i.test(errText)) {
      res = await doFetch(false);
    } else {
      throw new LlmRequestError(
        `${params.provider} HTTP ${res.status}: ${errText.slice(0, 180)}`,
        res.status
      );
    }
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new LlmRequestError(
      `${params.provider} HTTP ${res.status}: ${errText.slice(0, 180)}`,
      res.status
    );
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string | null } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new LlmRequestError(`Empty ${params.provider} response`);
  }
  return content;
}

async function callGemini(params: {
  apiKey: string;
  model: string;
  baseUrl?: string | null;
  systemPrompt: string;
  userPrompt: string;
  jsonMode: boolean;
  maxTokens?: number;
  timeoutMs?: number;
}): Promise<string> {
  const root = (
    params.baseUrl?.trim() || "https://generativelanguage.googleapis.com"
  ).replace(/\/+$/, "");
  const endpoint = `${root}/v1beta/models/${encodeURIComponent(
    params.model
  )}:generateContent?key=${encodeURIComponent(params.apiKey)}`;

  const generationConfig: Record<string, unknown> = {
    temperature: params.jsonMode ? 0.55 : 0.1,
  };
  if (params.jsonMode) {
    generationConfig.responseMimeType = "application/json";
  }
  if (params.maxTokens) {
    generationConfig.maxOutputTokens = params.maxTokens;
  }

  const body: Record<string, unknown> = {
    contents: [{ role: "user", parts: [{ text: params.userPrompt }] }],
    generationConfig,
  };
  if (params.systemPrompt) {
    body.systemInstruction = { parts: [{ text: params.systemPrompt }] };
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(params.timeoutMs ?? 40_000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new LlmRequestError(
      `Gemini HTTP ${res.status}: ${errText.slice(0, 180)}`,
      res.status
    );
  }
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) {
    throw new LlmRequestError("Empty Gemini response");
  }
  return content;
}

async function callTextKey(
  key: LlmKeyInternal,
  systemPrompt: string,
  userPrompt: string,
  opts?: { jsonMode?: boolean; maxTokens?: number; timeoutMs?: number }
): Promise<string> {
  const jsonMode = opts?.jsonMode ?? true;
  if (key.provider === "gemini") {
    return callGemini({
      apiKey: key.apiKey,
      model: key.model || "gemini-2.5-flash",
      baseUrl: key.baseUrl,
      systemPrompt,
      userPrompt,
      jsonMode,
      maxTokens: opts?.maxTokens,
      timeoutMs: opts?.timeoutMs,
    });
  }
  return callOpenAiCompatible({
    provider: key.provider,
    apiKey: key.apiKey,
    model: key.model,
    baseUrl: key.baseUrl,
    systemPrompt,
    userPrompt,
    jsonMode,
    maxTokens: opts?.maxTokens,
    timeoutMs: opts?.timeoutMs,
  });
}

/**
 * Deterministic ethical fact-briefing fallback used only when no LLM API key works.
 */
function generateDemoSynthesis(
  items: RawFeedItem[],
  category: NewsCategory,
  attempts: string[]
): GeneratedBriefing {
  const combined = items.map((i) => `${i.title} ${i.snippet}`).join(" ");
  const tickers = extractTickers(combined);
  const sourceNames = Array.from(new Set(items.map((i) => i.sourceName)));
  const lead = items[0];

  const topicWords = lead.title
    .replace(/[:|–—-].*$/, "")
    .replace(/[^a-zA-Z0-9\s.&$]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .slice(0, 6)
    .join(" ");

  const lower = combined.toLowerCase();
  const sentiment: "bullish" | "bearish" | "neutral" =
    /(surge|rally|jump|gain|beats|soar|record high|bullish|upgrade)/.test(lower) &&
    !/(drop|fall|slump|miss|plunge|cut)/.test(lower)
      ? "bullish"
      : /(drop|fall|slump|miss|plunge|decline|warning|downgrade|loss)/.test(lower)
      ? "bearish"
      : "neutral";

  const dateLabel = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date());

  const title =
    tickers.length > 0
      ? `${category} Briefing (${dateLabel}): Positioning Shifts Around ${tickers.slice(0, 2).join(" & ")}`
      : `${category} Briefing (${dateLabel}): Key Developments in ${topicWords || "Global Markets"}`;

  const sourcesPhrase =
    sourceNames.length > 1
      ? `${sourceNames.length} independent public disclosures and financial feeds`
      : `public reporting from ${sourceNames[0]}`;

  const sections: ArticleSection[] = [
    {
      heading: "Session Overview & Verified Signal",
      body: `This briefing synthesizes ${sourcesPhrase} tracked by the InvestingRadar automated desk in the ${category.toLowerCase()} segment. Recent updates center on developments involving ${
        tickers.length > 0 ? tickers.join(", ") : topicWords || "broad benchmark positioning"
      }, highlighting shifting expectations around pricing, demand trends, and macro sensitivity.\n\nBecause headline volatility frequently creates noise, our editorial workflow separates underlying disclosures and market fundamentals from short-term commentary before publishing a briefing.`,
    },
    {
      heading: "Why Market Participants Are Watching",
      body: `Institutional desks typically evaluate ${category.toLowerCase()} catalysts through three lenses: forward earnings or cash-flow impact, sensitivity to interest rates and dollar liquidity, and relative valuation compared with historical averages. When multiple feeds converge on the same theme, positioning adjustments across ETFs and sector funds can follow quickly.\n\nFor individual readers, tracking confirmed numbers — rather than reacting to initial social or headline sentiment — helps reduce avoidable turnover and headline-driven risk.`,
    },
    {
      heading: "Risk Factors & Cross-Asset Context",
      body: `Current sentiment appears ${sentiment}, though macro surprises such as inflation revisions, central bank guidance, or unexpected corporate disclosures can alter direction rapidly. Diversification across asset classes and clear awareness of time horizon remain essential whenever volatility picks up around major ${category.toLowerCase()} themes.`,
    },
  ];

  return {
    title: title.slice(0, 100),
    subtitle: `Automated multi-source ${category.toLowerCase()} summary compiled from verified public feeds (${dateLabel}).`,
    summary: `InvestingRadar tracked ${items.length} related update${
      items.length > 1 ? "s" : ""
    } in ${category} focusing on ${
      tickers.length > 0 ? tickers.join(", ") : topicWords || "current market themes"
    }. Overall tone reads ${sentiment}, with emphasis on how investors are repricing risk and forward expectations.`,
    keyTakeaways: [
      `Synthesized from ${sourceNames.length} tracked source${sourceNames.length > 1 ? "s" : ""}: ${sourceNames.join(", ")}.`,
      `Primary tone across monitored disclosures leans ${sentiment} for the ${category.toLowerCase()} category.`,
      tickers.length > 0
        ? `Related market symbols in focus: ${tickers.join(", ")}.`
        : `Add LLM API keys in /admin (LLM Keys & Rotation) to enable live multi-key LLM synthesis.`,
    ],
    sections,
    whatToWatch: `Watch upcoming official filings, benchmark price action${
      tickers.length > 0 ? ` in ${tickers[0]}` : ""
    }, and scheduled economic releases for confirmation of whether this trend persists.`,
    tags: [category, "Market Briefing", ...(tickers.slice(0, 2))],
    tickers,
    articleFormat: "news",
    showStockTable: false,
    sentiment,
    imagePrompt: `Minimalist clean editorial financial market chart visual for ${category}, white slate navy red palette, zero text or logos`,
    seoTitle: `${title.slice(0, 62)} | InvestingRadar`,
    seoDescription: `Original ${category.toLowerCase()} briefing summarizing verified public developments, sentiment tone, and key risk factors to watch.`,
    providerUsed: "demo-synthesis (add active LLM keys in /admin)",
    attempts,
  };
}

function buildEnvFallbackTextCandidates(settings: AutomationSettings): LlmKeyInternal[] {
  const now = new Date().toISOString();
  const out: LlmKeyInternal[] = [];
  const base = {
    apiKeyHint: "env",
    baseUrl: null,
    customPrompt: null,
    capability: "text" as const,
    enabled: true,
    priority: 99,
    weight: 1,
    requestCount: 0,
    successCount: 0,
    failureCount: 0,
    consecutiveFailures: 0,
    lastUsedAt: null,
    lastSuccessAt: null,
    lastError: null,
    lastErrorAt: null,
    cooldownUntil: null,
    isCoolingDown: false,
    cooldownRemainingSec: 0,
    createdAt: now,
    updatedAt: now,
  };

  if (process.env.GEMINI_API_KEY?.trim()) {
    out.push({
      ...base,
      id: "__env_gemini",
      label: "ENV Gemini",
      provider: "gemini",
      apiKey: process.env.GEMINI_API_KEY.trim(),
      model: settings.geminiModel || "gemini-2.5-flash",
    });
  }
  if (process.env.OPENAI_API_KEY?.trim()) {
    out.push({
      ...base,
      id: "__env_openai",
      label: "ENV OpenAI",
      provider: "openai",
      apiKey: process.env.OPENAI_API_KEY.trim(),
      model: settings.openaiModel || "gpt-4o-mini",
    });
  }
  return out;
}

export class SynthesisBudgetError extends Error {
  constructor(message = "Time budget reached before synthesis completed") {
    super(message);
    this.name = "SynthesisBudgetError";
  }
}

export async function synthesizeBriefing(
  items: RawFeedItem[],
  category: NewsCategory,
  settings: AutomationSettings,
  options?: { timeoutMs?: number; deadlineMs?: number }
): Promise<GeneratedBriefing> {
  const attempts: string[] = [];
  // Autonomous live NSE/BSE screener & symbol resolution (skips automatically on macro/crypto/FX)
  const research = await gatherMarketResearch(items, category).catch(() => null);
  const userPrompt = buildUserPrompt(
    items,
    category,
    settings,
    research?.promptBlock ?? null
  );

  // 1. Load DB-managed keys ordered for balanced auto-rotation & failover
  let candidates = await getOrderedLlmCandidates({
    capability: "text",
    strategy: settings.llmRotationStrategy ?? "balanced_round_robin",
    preferredProvider: settings.textProvider,
    preferredModel: settings.defaultTextModel,
    allowCrossProviderFallback: settings.llmAllowCrossProviderFallback ?? true,
  });

  // 2. If no DB keys exist at all for text, gracefully fall back to .env keys
  if (candidates.length === 0) {
    candidates = buildEnvFallbackTextCandidates(settings);
  }

  const baseTimeoutMs = options?.timeoutMs ?? 85_000;
  const deadlineMs = options?.deadlineMs;

  for (const key of candidates) {
    let callTimeoutMs = baseTimeoutMs;
    if (typeof deadlineMs === "number") {
      const remainingMs = deadlineMs - Date.now();
      if (remainingMs < 7_000) {
        throw new SynthesisBudgetError(
          `Time budget reached (${Math.max(0, Math.round(remainingMs / 1000))}s left) — deferred to next run.`
        );
      }
      callTimeoutMs = Math.min(baseTimeoutMs, Math.max(6_000, remainingMs - 2_000));
    }

    const tag = `${key.provider}:${key.model} [${key.label}]`;
    const isDbKey = !key.id.startsWith("__env_");
    const effectiveSystemPrompt =
      key.customPrompt?.trim() || settings.editorialSystemPrompt;
    try {
      const raw = await callTextKey(key, effectiveSystemPrompt, userPrompt, {
        jsonMode: true,
        maxTokens: 6000,
        timeoutMs: callTimeoutMs,
      });
      const validated = GeneratedBriefingSchema.parse(parseJsonResponse(raw));
      if (isDbKey) {
        await recordLlmSuccess(key.id).catch(() => {});
      }
      // Verify & normalize tickers against live NSE/BSE data (fixes typos like DATAPAT -> DATAPATTNS)
      const researchSymbols = research?.stocks.map((s) => s.symbol) ?? [];
      const mergedTickers = Array.from(
        new Set([...researchSymbols, ...validated.tickers])
      );
      const verifiedTickers = await normalizeArticleTickers(mergedTickers).catch(
        () => mergedTickers.slice(0, 10)
      );
      attempts.push(`OK ${tag}`);
      return {
        ...validated,
        tickers: verifiedTickers,
        showStockTable:
          research && research.stocks.length >= 2
            ? true
            : validated.showStockTable,
        providerUsed: tag,
        attempts,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const isTimeoutAbort =
        typeof deadlineMs === "number" &&
        deadlineMs - Date.now() < 6_000 &&
        /abort|timeout/i.test(msg);
      if (isTimeoutAbort) {
        throw new SynthesisBudgetError(
          `LLM call interrupted by run time budget (${tag}) — deferred to next run without cooldown.`
        );
      }
      const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
      if (isDbKey) {
        const cooldownMin = await recordLlmFailure(key.id, msg, {
          statusCode,
          baseCooldownMinutes: settings.llmCooldownMinutes ?? 5,
        }).catch(() => 0);
        attempts.push(
          `FAIL ${tag} (${msg.slice(0, 90)}${cooldownMin > 0 ? `, cooldown ${cooldownMin}m` : ""})`
        );
      } else {
        attempts.push(`FAIL ${tag} (${msg.slice(0, 90)})`);
      }
      console.warn(`[LLM Rotation] Failed ${tag}, trying next key:`, msg);
    }
  }

  return generateDemoSynthesis(items, category, attempts);
}

// =========================================================================
// Image Generation with Multi-Key Rotation & Failover
// =========================================================================

async function saveRemoteImageToPublic(url: string, slug: string): Promise<string> {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Failed downloading AI image: HTTP ${res.status}`);
  const contentType = res.headers.get("content-type") || "image/jpeg";
  const ext = contentType.includes("png")
    ? "png"
    : contentType.includes("webp")
    ? "webp"
    : "jpg";
  const buffer = Buffer.from(await res.arrayBuffer());
  const dir = path.join(process.cwd(), "public", "generated");
  await fs.mkdir(dir, { recursive: true });
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "").slice(0, 72) || "cover";
  const filename = `${safeSlug}.${ext}`;
  await fs.writeFile(path.join(dir, filename), buffer);
  return `/generated/${filename}`;
}

async function saveBase64ImageToPublic(
  base64: string,
  slug: string,
  ext = "png"
): Promise<string> {
  const dir = path.join(process.cwd(), "public", "generated");
  await fs.mkdir(dir, { recursive: true });
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "").slice(0, 72) || "cover";
  const filename = `${safeSlug}.${ext}`;
  await fs.writeFile(
    path.join(dir, filename),
    Buffer.from(base64, "base64")
  );
  return `/generated/${filename}`;
}

async function generateImageWithFal(
  apiKey: string,
  model: string,
  prompt: string,
  slug: string,
  stylePrompt: string
): Promise<string> {
  const endpoint = `https://fal.run/${model || "fal-ai/flux/schnell"}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Key ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: `${prompt}. ${stylePrompt}`,
      image_size: "landscape_16_9",
      num_inference_steps: 4,
      num_images: 1,
    }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new LlmRequestError(`fal.ai HTTP ${res.status}: ${errText.slice(0, 140)}`, res.status);
  }
  const data = (await res.json()) as { images?: Array<{ url?: string }> };
  const imgUrl = data.images?.[0]?.url;
  if (!imgUrl) throw new LlmRequestError("fal.ai returned no image URL");
  return saveRemoteImageToPublic(imgUrl, slug);
}

async function generateImageWithOpenAI(
  apiKey: string,
  prompt: string,
  slug: string,
  stylePrompt: string
): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-image-1",
      prompt: `${prompt}. ${stylePrompt}`,
      size: "1536x1024",
      quality: "low",
    }),
    signal: AbortSignal.timeout(45000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new LlmRequestError(`OpenAI Image HTTP ${res.status}: ${errText.slice(0, 140)}`, res.status);
  }
  const data = (await res.json()) as {
    data?: Array<{ b64_json?: string; url?: string }>;
  };
  const first = data.data?.[0];
  if (first?.b64_json) return saveBase64ImageToPublic(first.b64_json, slug, "png");
  if (first?.url) return saveRemoteImageToPublic(first.url, slug);
  throw new LlmRequestError("OpenAI returned no image data");
}

async function generateImageWithGemini(
  apiKey: string,
  prompt: string,
  slug: string,
  stylePrompt: string
): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      instances: [
        {
          prompt: `${prompt}. ${stylePrompt}`,
        },
      ],
      parameters: { sampleCount: 1, aspectRatio: "16:9" },
    }),
    signal: AbortSignal.timeout(35000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new LlmRequestError(`Gemini Imagen HTTP ${res.status}: ${errText.slice(0, 140)}`, res.status);
  }
  const data = (await res.json()) as {
    predictions?: Array<{ bytesBase64Encoded?: string }>;
  };
  const b64 = data.predictions?.[0]?.bytesBase64Encoded;
  if (!b64) throw new LlmRequestError("Gemini Imagen returned no bytes");
  return saveBase64ImageToPublic(b64, slug, "png");
}

async function generateImageWithPollinations(
  prompt: string,
  slug: string,
  stylePrompt: string
): Promise<string> {
  const safePrompt = encodeURIComponent(`${prompt}, ${stylePrompt}`);
  let seed = 0;
  for (let i = 0; i < slug.length; i++) {
    seed = (seed * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const url = `https://image.pollinations.ai/prompt/${safePrompt}?width=1200&height=675&nologo=true&seed=${seed % 999999}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(25_000),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Pollinations HTTP ${res.status}`);
  }
  const contentType = res.headers.get("content-type") || "image/jpeg";
  if (!contentType.startsWith("image/")) {
    throw new Error(`Pollinations returned non-image content: ${contentType}`);
  }
  const ext = contentType.includes("png")
    ? "png"
    : contentType.includes("webp")
    ? "webp"
    : "jpg";
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length < 4000) {
    throw new Error("Pollinations returned an empty/invalid image");
  }
  const dir = path.join(process.cwd(), "public", "generated");
  await fs.mkdir(dir, { recursive: true });
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "").slice(0, 72) || "cover";
  const filename = `${safeSlug}.${ext}`;
  await fs.writeFile(path.join(dir, filename), buffer);
  return `/generated/${filename}`;
}

export async function generateArticleCover(options: {
  slug: string;
  title: string;
  category: NewsCategory;
  tickers: string[];
  sentiment: "bullish" | "bearish" | "neutral";
  imagePrompt: string;
  settings: AutomationSettings;
}): Promise<{
  url: string;
  providerUsed: string;
  stockPhotoId?: string;
  imageCreditName?: string;
  imageCreditUrl?: string;
  imageSourceName?: string;
  imageSourceUrl?: string;
  altText?: string;
}> {
  const { settings } = options;
  const stylePrompt =
    settings.imageStylePrompt?.trim() || DEFAULT_IMAGE_STYLE_PROMPT;

  if (settings.enableAiImages && settings.imageProvider !== "svg_editorial") {
    // 1. Real HD Stock Photography (Unsplash hotlinked + download triggered / Pixabay)
    // Used when imageProvider is "stock_photos" OR first in "auto" mode!
    if (
      settings.imageProvider === "stock_photos" ||
      settings.imageProvider === "auto"
    ) {
      const stock = await fetchUniqueStockCover({
        slug: options.slug,
        title: options.title,
        category: options.category,
      }).catch(() => null);
      if (stock) {
        return stock;
      }
    }

    // Explicit free Pollinations AI image provider
    if (settings.imageProvider === "pollinations") {
      try {
        const url = await generateImageWithPollinations(
          options.imagePrompt,
          options.slug,
          stylePrompt
        );
        return { url, providerUsed: "pollinations:flux-free" };
      } catch (err) {
        console.warn("[Pollinations Image] Falling back to editorial SVG:", err);
      }
    } else {
      const preferred =
        settings.imageProvider === "auto" ? undefined : settings.imageProvider;

      const candidates = await getOrderedLlmCandidates({
        capability: "image",
        strategy: settings.llmRotationStrategy ?? "balanced_round_robin",
        preferredProvider: preferred,
        allowCrossProviderFallback: settings.llmAllowCrossProviderFallback ?? true,
      });

      // Fallback to DB app_secrets fal_api_key or env keys if no image keys exist in llm_keys
      const fallbacks: Array<{
        id: string;
        provider: "fal" | "gemini" | "openai";
        apiKey: string;
        model: string;
        label: string;
      }> = candidates
        .filter((k) => k.provider === "fal" || k.provider === "gemini" || k.provider === "openai")
        .map((k) => ({
          id: k.id,
          provider: k.provider as "fal" | "gemini" | "openai",
          apiKey: k.apiKey,
          model: k.model,
          label: k.label,
        }));

      if (fallbacks.length === 0) {
        const falSecret = await getSecret("fal_api_key");
        if (falSecret) {
          fallbacks.push({
            id: "__secret_fal",
            provider: "fal",
            apiKey: falSecret,
            model: "fal-ai/flux/schnell",
            label: "DB/ENV FAL_KEY",
          });
        }
        if (process.env.GEMINI_API_KEY?.trim()) {
          fallbacks.push({
            id: "__env_gemini",
            provider: "gemini",
            apiKey: process.env.GEMINI_API_KEY.trim(),
            model: "imagen-3.0-generate-002",
            label: "ENV Gemini",
          });
        }
        if (process.env.OPENAI_API_KEY?.trim()) {
          fallbacks.push({
            id: "__env_openai",
            provider: "openai",
            apiKey: process.env.OPENAI_API_KEY.trim(),
            model: "gpt-image-1",
            label: "ENV OpenAI",
          });
        }
      }

      for (const c of fallbacks) {
        const isDbKey = !c.id.startsWith("__");
        try {
          let url: string;
          if (c.provider === "fal") {
            url = await generateImageWithFal(c.apiKey, c.model, options.imagePrompt, options.slug, stylePrompt);
          } else if (c.provider === "openai") {
            url = await generateImageWithOpenAI(c.apiKey, options.imagePrompt, options.slug, stylePrompt);
          } else {
            url = await generateImageWithGemini(c.apiKey, options.imagePrompt, options.slug, stylePrompt);
          }
          if (isDbKey) await recordLlmSuccess(c.id).catch(() => {});
          return { url, providerUsed: `${c.provider}:${c.model} [${c.label}]` };
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
          if (isDbKey) {
            await recordLlmFailure(c.id, msg, {
              statusCode,
              baseCooldownMinutes: settings.llmCooldownMinutes ?? 5,
            }).catch(() => {});
          }
          console.warn(`[AI Image Rotation] Failed ${c.label}:`, msg);
        }
      }

      // Auto mode fallback: free unique AI editorial photography via Pollinations
      if (settings.imageProvider === "auto") {
        try {
          const url = await generateImageWithPollinations(
            options.imagePrompt,
            options.slug,
            stylePrompt
          );
          return { url, providerUsed: "pollinations:flux-free" };
        } catch (err) {
          console.warn("[Pollinations Image] Falling back to editorial SVG:", err);
        }
      }
    }
  }

  const svgUrl = await saveEditorialSvgCover({
    slug: options.slug,
    title: options.title,
    category: options.category,
    tickers: options.tickers,
    sentiment: options.sentiment,
  });
  return { url: svgUrl, providerUsed: "svg_editorial" };
}

// =========================================================================
// Live Key Test (called from /api/llm-keys/[id]/test)
// =========================================================================

export async function testSavedLlmKey(
  id: string,
  baseCooldownMinutes = 5
): Promise<{
  ok: boolean;
  latencyMs: number;
  provider: string;
  model: string;
  message: string;
}> {
  const key = await getLlmKeyInternalById(id);
  if (!key) {
    throw new Error("LLM key not found");
  }
  const start = Date.now();
  try {
    if (key.provider === "fal") {
      const endpoint = `https://fal.run/${key.model || "fal-ai/flux/schnell"}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Key ${key.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: "minimal white abstract geometric card, no text",
          image_size: "square",
          num_inference_steps: 1,
          num_images: 1,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new LlmRequestError(`fal.ai HTTP ${res.status}: ${errText.slice(0, 140)}`, res.status);
      }
      await recordLlmSuccess(key.id);
      return {
        ok: true,
        latencyMs: Date.now() - start,
        provider: key.provider,
        model: key.model,
        message: "Connected & image endpoint responded.",
      };
    }

    const reply = await callTextKey(
      key,
      "Reply briefly.",
      "Reply with OK only.",
      { jsonMode: false, maxTokens: 16, timeoutMs: 20_000 }
    );
    await recordLlmSuccess(key.id);
    return {
      ok: true,
      latencyMs: Date.now() - start,
      provider: key.provider,
      model: key.model,
      message: `Connected — response: "${reply.trim().slice(0, 40)}"`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
    await recordLlmFailure(key.id, msg, { statusCode, baseCooldownMinutes });
    return {
      ok: false,
      latencyMs: Date.now() - start,
      provider: key.provider,
      model: key.model,
      message: msg.slice(0, 220),
    };
  }
}

// =========================================================================
// Live Prompt Generation Preview (while adding/editing a key)
// =========================================================================

export async function generatePromptPreview(params: {
  provider: LlmProvider;
  apiKey: string;
  model: string;
  baseUrl?: string | null;
  systemPrompt?: string | null;
  userPrompt: string;
}): Promise<{ ok: boolean; latencyMs: number; output?: string; error?: string }> {
  const start = Date.now();
  const now = new Date().toISOString();
  const tempKey: LlmKeyInternal = {
    id: "__preview",
    label: "Preview",
    provider: params.provider,
    apiKey: params.apiKey.trim(),
    apiKeyHint: "preview",
    model: params.model.trim() || LLM_PROVIDER_PRESETS[params.provider].defaultModel,
    baseUrl: params.baseUrl?.trim() || null,
    customPrompt: params.systemPrompt?.trim() || null,
    capability: params.provider === "fal" ? "image" : "text",
    enabled: true,
    priority: 1,
    weight: 1,
    requestCount: 0,
    successCount: 0,
    failureCount: 0,
    consecutiveFailures: 0,
    lastUsedAt: null,
    lastSuccessAt: null,
    lastError: null,
    lastErrorAt: null,
    cooldownUntil: null,
    isCoolingDown: false,
    cooldownRemainingSec: 0,
    createdAt: now,
    updatedAt: now,
  };

  try {
    if (params.provider === "fal") {
      const endpoint = `https://fal.run/${tempKey.model}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Key ${tempKey.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: params.userPrompt.trim(),
          image_size: "landscape_16_9",
          num_inference_steps: 4,
          num_images: 1,
        }),
        signal: AbortSignal.timeout(30_000),
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new LlmRequestError(
          `fal.ai HTTP ${res.status}: ${errText.slice(0, 160)}`,
          res.status
        );
      }
      const data = (await res.json()) as { images?: Array<{ url?: string }> };
      const url = data.images?.[0]?.url;
      return {
        ok: true,
        latencyMs: Date.now() - start,
        output: url ? `Image generated successfully: ${url}` : "Image endpoint succeeded.",
      };
    }

    const reply = await callTextKey(
      tempKey,
      params.systemPrompt?.trim() || "You are a concise financial assistant.",
      params.userPrompt.trim(),
      { jsonMode: false, maxTokens: 450, timeoutMs: 30_000 }
    );
    return {
      ok: true,
      latencyMs: Date.now() - start,
      output: reply.trim(),
    };
  } catch (err) {
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: (err instanceof Error ? err.message : String(err)).slice(0, 260),
    };
  }
}

// =========================================================================
// Live Model List Fetcher (pulls exact models for the pasted API key)
// =========================================================================

export async function fetchProviderModels(params: {
  provider: LlmProvider;
  apiKey: string;
  baseUrl?: string | null;
}): Promise<string[]> {
  const apiKey = params.apiKey.trim();
  if (!apiKey) throw new Error("API key is required to fetch live models");

  if (params.provider === "gemini") {
    const root = (
      params.baseUrl?.trim() || "https://generativelanguage.googleapis.com"
    ).replace(/\/+$/, "");
    const res = await fetch(
      `${root}/v1beta/models?key=${encodeURIComponent(apiKey)}&pageSize=100`,
      { signal: AbortSignal.timeout(15_000) }
    );
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 140)}`);
    }
    const data = (await res.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const names = (data.models ?? [])
      .filter((m) => {
        const methods = m.supportedGenerationMethods ?? [];
        return (
          methods.includes("generateContent") ||
          methods.includes("predict")
        );
      })
      .map((m) => (m.name ?? "").replace(/^models\//, ""))
      .filter(Boolean);
    return Array.from(new Set(names)).sort();
  }

  if (params.provider === "fal") {
    return LLM_PROVIDER_PRESETS.fal.suggestedModels;
  }

  // OpenAI-compatible /models endpoint
  const rawBase =
    params.baseUrl?.trim() ||
    LLM_PROVIDER_PRESETS[params.provider]?.defaultBaseUrl ||
    "https://api.openai.com/v1";
  const normalized = rawBase
    .replace(/\/+$/, "")
    .replace(/\/chat\/completions$/, "");
  const endpoint = `${normalized}/models`;

  const res = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`${params.provider} HTTP ${res.status}: ${errText.slice(0, 140)}`);
  }
  const data = (await res.json()) as {
    data?: Array<{ id?: string }>;
  };
  const ids = (data.data ?? [])
    .map((m) => m.id?.trim() ?? "")
    .filter(Boolean);
  return Array.from(new Set(ids)).sort();
}

// =========================================================================
// LLM CMS Page Generator (for /admin -> Pages -> Generate with AI Prompt)
// =========================================================================

const GeneratedCmsPageSchema = z.object({
  title: z.string().min(3).max(150),
  subtitle: z.string().min(10).max(300),
  slug: z.string().min(2).max(100),
  seoTitle: z.string().min(5).max(160),
  seoDescription: z.string().min(20).max(300),
  imageQuery: z.string().min(2).max(80).optional().default("indian stock market finance"),
  contentHtml: z.string().min(120),
});

export interface GeneratedCmsPageResult {
  title: string;
  subtitle: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  contentHtml: string;
  imageUrl?: string;
  providerUsed: string;
}

export async function generateCmsPageWithLlm(params: {
  prompt: string;
  titleHint?: string;
  includeCoverImage?: boolean;
  includeLiveStocks?: boolean;
  settings: AutomationSettings;
}): Promise<GeneratedCmsPageResult> {
  const researchBlock = params.includeLiveStocks
    ? await gatherMarketResearch(
        [
          {
            id: "page-prompt",
            sourceId: "page-prompt",
            sourceName: "Admin Prompt",
            sourceType: "rss",
            category: "Markets",
            title: `${params.titleHint ?? ""} ${params.prompt}`.trim(),
            snippet: params.prompt,
            url: "https://investingradar.in",
            publishedAt: new Date().toISOString(),
            fetchedAt: new Date().toISOString(),
            isPrimarySource: false,
            processed: false,
          },
        ],
        "Markets"
      )
        .then((r) => r?.promptBlock ?? null)
        .catch(() => null)
    : null;

  const todayLabel = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date());
  const currentYear = new Date().getFullYear();

  const systemPrompt = `You are a veteran financial editor at InvestingRadar (investingradar.in), an Indian stock market & personal finance publication modeled after Investopedia, Moneycontrol, and The Economic Times.
Today's date is ${todayLabel}. Always use ${currentYear} for current titles, comparisons, and SEO metadata — NEVER write outdated years like 2023 or 2024.
Write an authoritative, original, human-sounding editorial page that reads like real financial journalism — NOT a generic AI template or "vibe-coded" SaaS landing page.

Return ONLY valid JSON with these exact keys:
{
  "title": "Crisp editorial title (4-10 words)",
  "subtitle": "Clear 1-sentence subtitle explaining what the reader gets",
  "slug": "lowercase-hyphenated-url-slug",
  "seoTitle": "SEO title under 65 chars (include ${currentYear} if relevant)",
  "seoDescription": "Compelling meta description (130-155 chars)",
  "imageQuery": "2-4 word editorial photography search query (e.g. mumbai financial district skyline)",
  "contentHtml": "Clean semantic HTML body ONLY (no <html>, <body>, <style>, <script>, or <h1>)."
}

Editorial design & formatting rules for contentHtml (ONLY use allowed tags: h2, h3, h4, p, ul, ol, li, strong, em, blockquote, hr, table, thead, tbody, tr, th, td, div, span, a):
- Start with a sharp 2-3 sentence editorial lead paragraph (no H1 since the page header renders H1).
- Use understated, classic broadsheet structure — avoid excessive card walls or emojis:
  - A clean summary strip (max 1 per page): <div class="ir-kpi-grid"><div class="ir-kpi-card"><span class="ir-kpi-label">Label</span><span class="ir-kpi-value">Value</span><span class="ir-kpi-note">Short note</span></div></div>
  - Clean editorial comparison tables (<table><thead><tr><th>...</th></tr></thead><tbody><tr><td>...</td></tr></tbody></table>) whenever comparing options, fees, features, or stocks.
  - Understated editorial notes (use sparingly): <div class="ir-callout"><strong>Editorial Note:</strong> ...</div> or <div class="ir-callout ir-callout-red"><strong>Risk Disclosure:</strong> ...</div>
  - Clean two-column typographic Pros & Cons: <div class="ir-pros-cons"><div class="ir-card ir-card-pro"><h4>Strengths</h4><ul><li>...</li></ul></div><div class="ir-card ir-card-con"><h4>Limitations</h4><ul><li>...</li></ul></div></div>
- Follow the user's requested section order exactly.
- Write crisp, substantive prose — avoid fluff ("In today's fast-paced world", "revolutionized dramatically", "delve into").
- NEVER fabricate live stock prices or unverified exact figures — only use verified numbers from the Live Market Research block if present; label educational examples clearly.
- Aim for ~900-1400 well-edited words.`;

  const userPrompt = `User request / prompt:
${params.prompt.trim()}
${params.titleHint?.trim() ? `\nPreferred Title: ${params.titleHint.trim()}` : ""}
${researchBlock ? `\n\n${researchBlock}` : ""}`;

  let candidates = await getOrderedLlmCandidates({
    capability: "text",
    strategy: params.settings.llmRotationStrategy ?? "balanced_round_robin",
    preferredProvider: params.settings.textProvider,
    preferredModel: params.settings.defaultTextModel,
    allowCrossProviderFallback: params.settings.llmAllowCrossProviderFallback ?? true,
  });
  if (candidates.length === 0) {
    candidates = buildEnvFallbackTextCandidates(params.settings);
  }
  if (candidates.length === 0) {
    throw new Error("No LLM text API key configured. Add one under LLM Rotation.");
  }

  let lastError = "All LLM keys failed";
  for (const key of candidates) {
    const tag = `${key.provider}:${key.model} [${key.label}]`;
    const isDbKey = !key.id.startsWith("__env_");
    try {
      const raw = await callTextKey(key, systemPrompt, userPrompt, {
        jsonMode: true,
        maxTokens: 6000,
        timeoutMs: 85_000,
      });
      const parsed = GeneratedCmsPageSchema.parse(parseJsonResponse(raw));
      if (isDbKey) await recordLlmSuccess(key.id).catch(() => {});

      let bodyHtml = parsed.contentHtml.trim();
      let imageUrl: string | undefined;
      if (params.includeCoverImage) {
        const excludeKeys: string[] = [];
        const heroPhoto = await fetchUniqueStockCover({
          slug: `page-${parsed.slug}-${Date.now()}`,
          title: parsed.title,
          category: "Markets",
          customQuery: parsed.imageQuery,
          extraExcludeKeys: excludeKeys,
        }).catch(() => null);
        if (heroPhoto?.url) {
          imageUrl = heroPhoto.url;
          if (heroPhoto.stockPhotoId) excludeKeys.push(heroPhoto.stockPhotoId);
          const caption = heroPhoto.imageCreditName
            ? `<div class="ir-photo-caption">${parsed.title.replace(/</g, "&lt;")} · Photo: ${heroPhoto.imageCreditName.replace(/</g, "&lt;")}</div>`
            : "";
          bodyHtml = `<div class="ir-page-hero"><img src="${heroPhoto.url.replace(
            /"/g,
            "&quot;"
          )}" alt="${parsed.title.replace(/"/g, "&quot;")}" />${caption}</div>\n${bodyHtml}`;
        }

        // Always fetch up to 2 additional unique editorial photos for major <h2> sections
        const h2Matches = [...bodyHtml.matchAll(/<h2[^>]*>([^<]{3,80})<\/h2>/gi)];
        const targets: RegExpMatchArray[] = [];
        if (h2Matches.length >= 2) targets.push(h2Matches[1]);
        if (h2Matches.length >= 4) targets.push(h2Matches[3]);
        else if (h2Matches.length === 3) targets.push(h2Matches[2]);

        const fallbackQueries = [
          "stock trading mobile app desk",
          "financial planning office meeting",
        ];

        for (let i = targets.length - 1; i >= 0; i--) {
          const m = targets[i];
          const headingText = m[1].trim();
          const topicWords = headingText
            .replace(/[^a-zA-Z0-9\s]/g, " ")
            .trim()
            .split(/\s+/)
            .slice(0, 3)
            .join(" ");
          const inlinePhoto = await fetchUniqueStockCover({
            slug: `page-${parsed.slug}-sec-${i}-${Date.now()}`,
            title: headingText,
            category: "Markets",
            customQuery: topicWords || fallbackQueries[i % fallbackQueries.length],
            extraExcludeKeys: excludeKeys,
          }).catch(() => null);
          if (inlinePhoto?.url && typeof m.index === "number") {
            if (inlinePhoto.stockPhotoId) excludeKeys.push(inlinePhoto.stockPhotoId);
            const cap = inlinePhoto.imageCreditName
              ? `<div class="ir-photo-caption">${headingText.replace(/</g, "&lt;")} · Photo: ${inlinePhoto.imageCreditName.replace(/</g, "&lt;")}</div>`
              : "";
            const imgBlock = `<div class="ir-page-hero"><img src="${inlinePhoto.url.replace(
              /"/g,
              "&quot;"
            )}" alt="${headingText.replace(/"/g, "&quot;")}" />${cap}</div>\n`;
            bodyHtml =
              bodyHtml.slice(0, m.index) + imgBlock + bodyHtml.slice(m.index);
          }
        }
      }

      return {
        title: parsed.title.trim(),
        subtitle: parsed.subtitle.trim(),
        slug: parsed.slug
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, ""),
        seoTitle: parsed.seoTitle.trim(),
        seoDescription: parsed.seoDescription.trim(),
        contentHtml: bodyHtml,
        imageUrl,
        providerUsed: tag,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      lastError = msg;
      const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
      if (isDbKey) {
        await recordLlmFailure(key.id, msg, {
          statusCode,
          baseCooldownMinutes: params.settings.llmCooldownMinutes ?? 5,
        }).catch(() => {});
      }
    }
  }
  throw new Error(`Page generation failed: ${lastError}`);
}

// =========================================================================
// Contextual AI Chat Refiner (for /admin -> Pages -> Refine with AI Chat)
// =========================================================================

const RefinedCmsPageSchema = z.object({
  reply: z.string().min(4).max(600),
  title: z.string().min(3).max(150),
  subtitle: z.string().max(300),
  slug: z.string().min(2).max(100),
  seoTitle: z.string().max(160),
  seoDescription: z.string().max(300),
  contentHtml: z.string().min(40),
  extraImageQuery: z.string().max(80).optional(),
});

export interface PageChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface RefinedCmsPageResult {
  reply: string;
  page: {
    title: string;
    subtitle: string;
    slug: string;
    seoTitle: string;
    seoDescription: string;
    contentHtml: string;
  };
  providerUsed: string;
}

export async function refineCmsPageWithChat(params: {
  message: string;
  currentPage: {
    title: string;
    subtitle: string;
    slug: string;
    seoTitle: string;
    seoDescription: string;
    contentHtml: string;
  };
  history: PageChatMessage[];
  settings: AutomationSettings;
}): Promise<RefinedCmsPageResult> {
  const todayLabel = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date());
  const currentYear = new Date().getFullYear();

  const systemPrompt = `You are a collaborative senior editor agent at InvestingRadar (investingradar.in).
Today's date is ${todayLabel} (year ${currentYear}).
The user is iteratively editing an existing CMS web page through chat.
Apply ONLY what the user requested while preserving everything else (existing images, tables, sections, links) unless asked to change or remove them.
Maintain understated broadsheet editorial style (Investopedia / Financial Times): clean white background, crisp hairline tables, neutral #f8fafc callouts, NO emojis or pastel card soup.
Allowed HTML tags ONLY: h2, h3, h4, p, ul, ol, li, strong, em, blockquote, hr, table, thead, tbody, tr, th, td, div, span, a, img.
Preserve existing .ir-page-hero, .ir-photo-caption, .ir-kpi-grid, .ir-kpi-card, .ir-callout, .ir-pros-cons, .ir-card classes.

If the user explicitly asks to add another image/photo, set "extraImageQuery" to a short 2-4 word search query (e.g. "indian stock broker app") and the server will fetch and insert a unique verified photo. Do NOT invent fake image URLs.

Return ONLY valid JSON:
{
  "reply": "Short 1-2 sentence confirmation of what you changed",
  "title": "Updated or unchanged title",
  "subtitle": "Updated or unchanged subtitle",
  "slug": "lowercase-hyphenated-slug",
  "seoTitle": "Updated or unchanged SEO title",
  "seoDescription": "Updated or unchanged meta description",
  "contentHtml": "Full updated HTML body",
  "extraImageQuery": "optional search query ONLY if user asked to add a photo"
}`;

  const historyBlock = params.history
    .slice(-8)
    .map((m) => `${m.role === "user" ? "Editor" : "Agent"}: ${m.content}`)
    .join("\n");

  const userPrompt = `CURRENT PAGE STATE:
Title: ${params.currentPage.title}
Subtitle: ${params.currentPage.subtitle}
Slug: ${params.currentPage.slug}
SEO Title: ${params.currentPage.seoTitle}
SEO Description: ${params.currentPage.seoDescription}
HTML:
${params.currentPage.contentHtml}
${historyBlock ? `\nRECENT CHAT:\n${historyBlock}` : ""}

NEW EDITOR INSTRUCTION:
${params.message.trim()}`;

  let candidates = await getOrderedLlmCandidates({
    capability: "text",
    strategy: params.settings.llmRotationStrategy ?? "balanced_round_robin",
    preferredProvider: params.settings.textProvider,
    preferredModel: params.settings.defaultTextModel,
    allowCrossProviderFallback: params.settings.llmAllowCrossProviderFallback ?? true,
  });
  if (candidates.length === 0) {
    candidates = buildEnvFallbackTextCandidates(params.settings);
  }
  if (candidates.length === 0) {
    throw new Error("No LLM text API key configured.");
  }

  let lastError = "All LLM keys failed";
  for (const key of candidates) {
    const tag = `${key.provider}:${key.model} [${key.label}]`;
    const isDbKey = !key.id.startsWith("__env_");
    try {
      const raw = await callTextKey(key, systemPrompt, userPrompt, {
        jsonMode: true,
        maxTokens: 6000,
        timeoutMs: 85_000,
      });
      const parsed = RefinedCmsPageSchema.parse(parseJsonResponse(raw));
      if (isDbKey) await recordLlmSuccess(key.id).catch(() => {});

      let updatedHtml = parsed.contentHtml.trim();
      const wantsImage =
        Boolean(parsed.extraImageQuery?.trim()) ||
        /\b(add|insert|include|fetch|more|another|extra)\b.*\b(img|image|photo|picture|visual)/i.test(
          params.message
        );

      if (wantsImage) {
        const query =
          parsed.extraImageQuery?.trim() ||
          `${parsed.title.replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/).slice(0, 3).join(" ")} finance`;
        const photo = await fetchUniqueStockCover({
          slug: `page-chat-${parsed.slug}-${Date.now()}`,
          title: parsed.title,
          category: "Markets",
          customQuery: query,
        }).catch(() => null);
        if (photo?.url) {
          const cap = photo.imageCreditName
            ? `<div class="ir-photo-caption">${parsed.title.replace(/</g, "&lt;")} · Photo: ${photo.imageCreditName.replace(/</g, "&lt;")}</div>`
            : "";
          const block = `<div class="ir-page-hero"><img src="${photo.url.replace(
            /"/g,
            "&quot;"
          )}" alt="${parsed.title.replace(/"/g, "&quot;")}" />${cap}</div>\n`;
          const h2Match = updatedHtml.match(/<h2[^>]*>/i);
          if (h2Match && typeof h2Match.index === "number") {
            updatedHtml =
              updatedHtml.slice(0, h2Match.index) +
              block +
              updatedHtml.slice(h2Match.index);
          } else {
            updatedHtml = `${block}${updatedHtml}`;
          }
        }
      }

      return {
        reply: parsed.reply.trim(),
        page: {
          title: parsed.title.trim(),
          subtitle: parsed.subtitle.trim(),
          slug: parsed.slug
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, "-")
            .replace(/^-+|-+$/g, ""),
          seoTitle: parsed.seoTitle.trim(),
          seoDescription: parsed.seoDescription.trim(),
          contentHtml: updatedHtml,
        },
        providerUsed: tag,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      lastError = msg;
      const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
      if (isDbKey) {
        await recordLlmFailure(key.id, msg, {
          statusCode,
          baseCooldownMinutes: params.settings.llmCooldownMinutes ?? 5,
        }).catch(() => {});
      }
    }
  }
  throw new Error(`Chat update failed: ${lastError}`);
}

// =========================================================================
// LLM Standalone Article Generator (for Floating AI Studio Button)
// =========================================================================

const PromptArticleSchema = z.object({
  title: z.string().min(8).max(160),
  subtitle: z.string().min(10).max(260),
  slug: z.string().min(2).max(110),
  category: z
    .enum([
      "Markets",
      "Stocks",
      "Commodities",
      "Currencies",
      "Crypto",
      "Economy",
      "Analysis",
    ])
    .default("Markets"),
  summary: z.string().min(30).max(900),
  keyTakeaways: z.array(z.string().min(8)).min(2).max(6).default([]),
  whatToWatch: z.string().max(700).optional().default(""),
  tags: z.array(z.string().min(2)).min(2).max(8).default(["Markets"]),
  tickers: z.array(z.string()).max(10).default([]),
  sentiment: z.enum(["bullish", "bearish", "neutral"]).default("neutral"),
  seoTitle: z.string().min(5).max(160),
  seoDescription: z.string().min(20).max(300),
  imageQuery: z.string().min(2).max(80).optional().default("indian stock market"),
  bodyHtml: z.string().min(120),
});

export interface PromptGeneratedArticleResult {
  title: string;
  subtitle: string;
  slug: string;
  category: NewsCategory;
  summary: string;
  keyTakeaways: string[];
  whatToWatch: string;
  tags: string[];
  tickers: string[];
  sentiment: "bullish" | "bearish" | "neutral";
  seoTitle: string;
  seoDescription: string;
  bodyHtml: string;
  imageUrl?: string;
  imageAlt: string;
  providerUsed: string;
}

export async function generateArticleFromPromptWithLlm(params: {
  prompt: string;
  includeImages?: boolean;
  includeLiveStocks?: boolean;
  settings: AutomationSettings;
}): Promise<PromptGeneratedArticleResult> {
  const todayLabel = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date());
  const currentYear = new Date().getFullYear();

  const research = params.includeLiveStocks
    ? await gatherMarketResearch(
        [
          {
            id: "ai-art-prompt",
            sourceId: "ai-art-prompt",
            sourceName: "Admin AI Prompt",
            sourceType: "rss",
            category: "Markets",
            title: params.prompt,
            snippet: params.prompt,
            url: "https://investingradar.in",
            publishedAt: new Date().toISOString(),
            fetchedAt: new Date().toISOString(),
            isPrimarySource: false,
            processed: false,
          },
        ],
        "Markets"
      ).catch(() => null)
    : null;

  const systemPrompt = `You are a veteran financial journalist at InvestingRadar (investingradar.in), modeled after Investopedia, Moneycontrol, and The Economic Times.
Today's date is ${todayLabel} (year ${currentYear}). NEVER write outdated years like 2023 or 2024 for current topics.
Write an original, crisp, data-backed financial article based on the editor's prompt. Avoid AI clichés and pastel card clutter.

Return ONLY valid JSON:
{
  "title": "Sharp editorial headline (6-14 words)",
  "subtitle": "Clear 1-sentence deck line",
  "slug": "lowercase-hyphenated-slug",
  "category": "One of: Markets, Stocks, Commodities, Currencies, Crypto, Economy, Analysis",
  "summary": "Concise 2-3 sentence executive summary",
  "keyTakeaways": ["3-5 crisp bullet takeaways"],
  "whatToWatch": "1-2 sentences on upcoming catalysts or levels to monitor",
  "tags": ["3-6 relevant topic tags"],
  "tickers": ["Up to 10 verified NSE symbols ONLY if mentioned, else []"],
  "sentiment": "bullish | bearish | neutral",
  "seoTitle": "SEO title under 65 chars (include ${currentYear} if relevant)",
  "seoDescription": "Meta description 130-155 chars",
  "imageQuery": "2-4 word editorial photo search query",
  "bodyHtml": "Clean semantic HTML body ONLY (no <h1>, <script>, or <style>). Use h2, h3, p, ul, ol, li, strong, em, blockquote, table, thead, tbody, tr, th, td, div, span, a. Include a crisp HTML comparison table if comparing multiple stocks/brokers/funds."
}

NEVER fabricate live stock prices or dividend yields — only use verified figures from Live Market Research below if provided.`;

  const userPrompt = `Editor prompt:\n${params.prompt.trim()}${
    research?.promptBlock ? `\n\n${research.promptBlock}` : ""
  }`;

  let candidates = await getOrderedLlmCandidates({
    capability: "text",
    strategy: params.settings.llmRotationStrategy ?? "balanced_round_robin",
    preferredProvider: params.settings.textProvider,
    preferredModel: params.settings.defaultTextModel,
    allowCrossProviderFallback: params.settings.llmAllowCrossProviderFallback ?? true,
  });
  if (candidates.length === 0) {
    candidates = buildEnvFallbackTextCandidates(params.settings);
  }
  if (candidates.length === 0) {
    throw new Error("No LLM text API key configured.");
  }

  let lastError = "All LLM keys failed";
  for (const key of candidates) {
    const tag = `${key.provider}:${key.model} [${key.label}]`;
    const isDbKey = !key.id.startsWith("__env_");
    try {
      const raw = await callTextKey(key, systemPrompt, userPrompt, {
        jsonMode: true,
        maxTokens: 6000,
        timeoutMs: 85_000,
      });
      const parsed = PromptArticleSchema.parse(parseJsonResponse(raw));
      if (isDbKey) await recordLlmSuccess(key.id).catch(() => {});

      const verifiedTickers = await normalizeArticleTickers(
        Array.from(
          new Set([...(research?.stocks.map((s) => s.symbol) ?? []), ...parsed.tickers])
        )
      ).catch(() => parsed.tickers.slice(0, 10));

      let bodyHtml = parsed.bodyHtml.trim();
      let imageUrl: string | undefined;
      if (params.includeImages !== false) {
        const excludeKeys: string[] = [];
        const hero = await fetchUniqueStockCover({
          slug: `ai-art-${parsed.slug}-${Date.now()}`,
          title: parsed.title,
          category: parsed.category,
          customQuery: parsed.imageQuery,
          extraExcludeKeys: excludeKeys,
        }).catch(() => null);
        if (hero?.url) {
          imageUrl = hero.url;
          if (hero.stockPhotoId) excludeKeys.push(hero.stockPhotoId);
        }

        // Add up to 2 unique inline editorial photos between major <h2> sections
        const h2Matches = [...bodyHtml.matchAll(/<h2[^>]*>([^<]{3,80})<\/h2>/gi)];
        const targets: RegExpMatchArray[] = [];
        if (h2Matches.length >= 2) targets.push(h2Matches[1]);
        if (h2Matches.length >= 4) targets.push(h2Matches[3]);
        for (let i = targets.length - 1; i >= 0; i--) {
          const m = targets[i];
          const headingText = m[1].trim();
          const inlinePhoto = await fetchUniqueStockCover({
            slug: `ai-art-${parsed.slug}-sec-${i}-${Date.now()}`,
            title: headingText,
            category: parsed.category,
            customQuery: headingText
              .replace(/[^a-zA-Z0-9\s]/g, " ")
              .trim()
              .split(/\s+/)
              .slice(0, 3)
              .join(" "),
            extraExcludeKeys: excludeKeys,
          }).catch(() => null);
          if (inlinePhoto?.url && typeof m.index === "number") {
            if (inlinePhoto.stockPhotoId) excludeKeys.push(inlinePhoto.stockPhotoId);
            const cap = inlinePhoto.imageCreditName
              ? `<div class="ir-photo-caption">${headingText.replace(/</g, "&lt;")} · Photo: ${inlinePhoto.imageCreditName.replace(/</g, "&lt;")}</div>`
              : "";
            const block = `<div class="ir-page-hero"><img src="${inlinePhoto.url.replace(
              /"/g,
              "&quot;"
            )}" alt="${headingText.replace(/"/g, "&quot;")}" />${cap}</div>\n`;
            bodyHtml = bodyHtml.slice(0, m.index) + block + bodyHtml.slice(m.index);
          }
        }
      }

      return {
        title: parsed.title.trim(),
        subtitle: parsed.subtitle.trim(),
        slug: parsed.slug
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, ""),
        category: parsed.category,
        summary: parsed.summary.trim(),
        keyTakeaways: parsed.keyTakeaways,
        whatToWatch: parsed.whatToWatch.trim(),
        tags: parsed.tags,
        tickers: verifiedTickers,
        sentiment: parsed.sentiment,
        seoTitle: parsed.seoTitle.trim(),
        seoDescription: parsed.seoDescription.trim(),
        bodyHtml,
        imageUrl,
        imageAlt: parsed.title.trim(),
        providerUsed: tag,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      lastError = msg;
      const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
      if (isDbKey) {
        await recordLlmFailure(key.id, msg, {
          statusCode,
          baseCooldownMinutes: params.settings.llmCooldownMinutes ?? 5,
        }).catch(() => {});
      }
    }
  }
  throw new Error(`Article generation failed: ${lastError}`);
}

// =========================================================================
// Fast Batch Translation for Non-English Indian Trending Keywords
// =========================================================================

export async function translateTrendingQueriesToEnglish(
  queries: string[]
): Promise<Array<string | null>> {
  const unique = Array.from(new Set(queries.map((q) => q.trim()).filter(Boolean)));
  if (unique.length === 0) return queries.map(() => null);

  let candidates = await getOrderedLlmCandidates({
    capability: "text",
    strategy: "balanced_round_robin",
    allowCrossProviderFallback: true,
  }).catch(() => []);
  if (candidates.length === 0) {
    // Minimal env fallback if DB pool is empty
    const gemKey = process.env.GEMINI_API_KEY?.trim();
    const oaiKey = process.env.OPENAI_API_KEY?.trim();
    if (gemKey) {
      candidates = [
        {
          id: "__env_gemini_tr",
          label: "env-gemini",
          provider: "gemini",
          apiKey: gemKey,
          apiKeyHint: "env",
          model: "gemini-2.5-flash-lite",
          baseUrl: null,
          customPrompt: null,
          capability: "text",
          enabled: true,
          priority: 1,
          weight: 1,
          requestCount: 0,
          successCount: 0,
          failureCount: 0,
          consecutiveFailures: 0,
          lastUsedAt: null,
          lastSuccessAt: null,
          lastError: null,
          lastErrorAt: null,
          cooldownUntil: null,
          isCoolingDown: false,
          cooldownRemainingSec: 0,
          createdAt: "",
          updatedAt: "",
        },
      ];
    } else if (oaiKey) {
      candidates = [
        {
          id: "__env_openai_tr",
          label: "env-openai",
          provider: "openai",
          apiKey: oaiKey,
          apiKeyHint: "env",
          model: "gpt-4o-mini",
          baseUrl: null,
          customPrompt: null,
          capability: "text",
          enabled: true,
          priority: 1,
          weight: 1,
          requestCount: 0,
          successCount: 0,
          failureCount: 0,
          consecutiveFailures: 0,
          lastUsedAt: null,
          lastSuccessAt: null,
          lastError: null,
          lastErrorAt: null,
          cooldownUntil: null,
          isCoolingDown: false,
          cooldownRemainingSec: 0,
          createdAt: "",
          updatedAt: "",
        },
      ];
    }
  }
  if (candidates.length === 0) return queries.map(() => null);

  const systemPrompt = `You translate regional Indian language Google Trends search queries into concise English (2-4 words).
If a query is genuinely about business, finance, stocks, banking, gold/silver, loans, taxes, real estate, economy, or investing, translate it concisely into lowercase English (e.g. "బంగారం తాకట్టు" -> "gold loan", "चांदी" -> "silver price", "ഓഹരി" -> "share market").
If it is unrelated to finance/markets/economy (e.g. vegetables, movies, cricket, celebrities, weather), return null for that item.
Return ONLY valid JSON: { "translations": ["english or null", ...] } with EXACTLY the same length and order as input.`;

  const userPrompt = JSON.stringify({ queries: unique });

  for (const key of candidates.slice(0, 2)) {
    const isDbKey = !key.id.startsWith("__env_");
    try {
      const raw = await callTextKey(key, systemPrompt, userPrompt, {
        jsonMode: true,
        maxTokens: 600,
        timeoutMs: 12_000,
      });
      const parsed = z
        .object({ translations: z.array(z.string().nullable()) })
        .parse(parseJsonResponse(raw));
      if (isDbKey) await recordLlmSuccess(key.id).catch(() => {});
      const map = new Map<string, string | null>();
      unique.forEach((orig, idx) => {
        const val = parsed.translations[idx]?.trim() || "";
        map.set(orig, val.length >= 2 ? val : null);
      });
      return queries.map((q) => map.get(q.trim()) ?? null);
    } catch {
      // Try next key quietly
    }
  }
  return queries.map(() => null);
}

// =========================================================================
// Graphical Learning Chapter Generator (/admin -> Learn -> AI Generate)
// =========================================================================

const GeneratedLearnChapterSchema = z.object({
  title: z.string().min(4).max(160),
  slug: z.string().min(2).max(120),
  summary: z.string().min(15).max(380),
  readTimeMinutes: z.number().int().min(3).max(25).default(7),
  contentHtml: z.string().min(200),
  keyTakeaways: z.array(z.string().min(8)).min(3).max(6),
  quiz: z
    .array(
      z.object({
        question: z.string().min(8),
        options: z.array(z.string().min(1)).length(4),
        correctIndex: z.number().int().min(0).max(3),
        explanation: z.string().min(8),
      })
    )
    .min(2)
    .max(5),
});

export async function generateLearnChapterWithLlm(params: {
  moduleTitle: string;
  chapterNumber: number;
  topic: string;
  level: string;
  settings: AutomationSettings;
}) {
  const systemPrompt = `You are a lead curriculum designer at InvestingRadar Academy (investingradar.in), crafting visual, crystal-clear stock market lessons modeled after Zerodha Varsity + GeeksforGeeks.
Write a 100% ORIGINAL, beginner-friendly yet rigorous chapter in Indian context (₹, NSE, BSE, SEBI).
You MAY embed these built-in crisp React SVG visuals anywhere appropriate (on their own line):
- [[visual:market-ecosystem]] (Investor -> Broker -> NSE/BSE -> Clearing -> CDSL/NSDL flow)
- [[visual:candlestick-anatomy]] (Bullish vs Bearish OHLC candle graphic)
- [[visual:inflation-vs-investing]] (20-yr Cash vs FD vs Equity chart)
- [[visual:asset-risk-return]] (Risk vs Return matrix)
- [[visual:why-cash-loses-grid]] (4-card visual summary)
- [[visual:three-rules-grid]] (3-step card grid)
- [[calc:sip]] (Interactive SIP/Compounding slider calculator)

Use clean semantic HTML (no <h1>, <script>, <style>). Make it visual and scannable:
- Use numbered <h2> headings (e.g. "${params.chapterNumber}.1 — ...", "${params.chapterNumber}.2 — ...")
- Include at least 1 crisp comparison/example HTML <table> with real illustrative Indian numbers (clearly labeled Illustrative)
- Include 1–2 understated <div class="ir-callout"><strong>Key Concept:</strong> ...</div> boxes
- Include clear bulleted/numbered lists and concrete examples.

Return ONLY valid JSON:
{
  "title": "Chapter title",
  "slug": "lowercase-hyphenated-slug",
  "summary": "Crisp 1-2 sentence summary",
  "readTimeMinutes": 7,
  "contentHtml": "Rich graphical HTML body",
  "keyTakeaways": ["3-5 sharp takeaway sentences"],
  "quiz": [
    {
      "question": "Clear MCQ question",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "explanation": "Why this answer is correct"
    }
  ]
}`;

  const userPrompt = `Module: ${params.moduleTitle} (${params.level})
Chapter Number: ${params.chapterNumber}
Topic / Title: ${params.topic}`;

  let candidates = await getOrderedLlmCandidates({
    capability: "text",
    strategy: params.settings.llmRotationStrategy ?? "balanced_round_robin",
    preferredProvider: params.settings.textProvider,
    preferredModel: params.settings.defaultTextModel,
    allowCrossProviderFallback: params.settings.llmAllowCrossProviderFallback ?? true,
  });
  if (candidates.length === 0) {
    candidates = buildEnvFallbackTextCandidates(params.settings);
  }
  if (candidates.length === 0) {
    throw new Error("No LLM text API key configured.");
  }

  let lastError = "All LLM keys failed";
  for (const key of candidates) {
    const tag = `${key.provider}:${key.model} [${key.label}]`;
    const isDbKey = !key.id.startsWith("__env_");
    try {
      const raw = await callTextKey(key, systemPrompt, userPrompt, {
        jsonMode: true,
        maxTokens: 6000,
        timeoutMs: 85_000,
      });
      const parsed = GeneratedLearnChapterSchema.parse(parseJsonResponse(raw));
      if (isDbKey) await recordLlmSuccess(key.id).catch(() => {});
      return {
        ...parsed,
        providerUsed: tag,
      };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      const statusCode = err instanceof LlmRequestError ? err.statusCode : undefined;
      if (isDbKey) {
        await recordLlmFailure(key.id, lastError, {
          statusCode,
          baseCooldownMinutes: params.settings.llmCooldownMinutes ?? 5,
        }).catch(() => {});
      }
    }
  }
  throw new Error(`Chapter generation failed: ${lastError}`);
}
