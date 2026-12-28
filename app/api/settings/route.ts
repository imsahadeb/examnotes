import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth, getEnvCapabilityFlags } from "@/lib/auth";
import { getSettings, saveSettings } from "@/lib/db";
import {
  getAllSecretsStatus,
  listCustomModels,
  updateSecrets,
} from "@/lib/llm-store";
import { getLatestCachedTrendingSnapshot } from "@/lib/trending";

const PatchSettingsSchema = z.object({
  siteName: z.string().min(2).max(50).optional(),
  siteTagline: z.string().min(5).max(120).optional(),
  publishingMode: z.enum(["draft", "auto_publish_gated", "auto_publish"]).optional(),
  maxArticlesPerRun: z.number().int().min(1).max(50).optional(),
  maxArticlesPerDay: z.number().int().min(1).max(100).optional(),
  pollingIntervalMinutes: z.number().int().min(5).max(1440).optional(),
  textProvider: z
    .enum([
      "auto",
      "gemini",
      "openai",
      "groq",
      "openrouter",
      "mistral",
      "deepseek",
      "openai_compatible",
    ])
    .optional(),
  defaultTextModel: z.string().max(180).optional(),
  openaiModel: z.string().min(2).max(120).optional(),
  geminiModel: z.string().min(2).max(120).optional(),
  defaultModels: z
    .record(z.string(), z.string().min(1).max(150))
    .optional(),
  llmRotationStrategy: z
    .enum(["balanced_round_robin", "least_used", "priority"])
    .optional(),
  llmCooldownMinutes: z.number().int().min(1).max(120).optional(),
  llmAllowCrossProviderFallback: z.boolean().optional(),
  imageProvider: z
    .enum([
      "stock_photos",
      "fal",
      "openai",
      "gemini",
      "pollinations",
      "svg_editorial",
      "auto",
    ])
    .optional(),
  enableAiImages: z.boolean().optional(),
  attributionDisplay: z.enum(["full", "minimal", "inline"]).optional(),
  showAiDisclosure: z.boolean().optional(),
  showAdSlots: z.boolean().optional(),
  adsenseClientId: z.string().max(60).optional(),
  editorialSystemPrompt: z.string().min(20).max(10000).optional(),
  articleUserPromptTemplate: z.string().min(20).max(25000).optional(),
  imageStylePrompt: z.string().min(5).max(2000).optional(),
  trendingGeo: z.enum(["IN", "IN_US", "US"]).optional(),
  trendingCacheHours: z.number().int().min(1).max(24).optional(),
  pipelineGenerationMode: z.enum(["trending_only", "fetch_only", "all"]).optional(),
  minTrendingScoreForAuto: z.number().int().min(0).max(100).optional(),
  autoPublishTrendingAlways: z.boolean().optional(),
  rawItemRetentionDays: z.number().int().min(0).max(365).optional(),
  draftArticleRetentionDays: z.number().int().min(0).max(365).optional(),
  marketPulseSymbols: z
    .array(z.string().trim().min(1).max(20))
    .min(1)
    .max(10)
    .optional(),
  marketPulseGroups: z
    .object({
      nse: z.array(z.string().trim().min(1).max(20)).min(1).max(10),
      bse: z.array(z.string().trim().min(1).max(20)).min(1).max(10),
      world: z.array(z.string().trim().min(1).max(20)).min(1).max(10),
    })
    .optional(),
  topPicksRule: z
    .object({
      mode: z.enum(["most_visited", "trending", "latest"]),
      days: z.union([z.literal(1), z.literal(7), z.literal(30), z.literal(0)]),
    })
    .optional(),
  snowEffectEnabled: z.boolean().optional(),
  snowEffectIntensity: z.enum(["light", "medium", "heavy"]).optional(),
  snowEffectColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  qualityGate: z
    .object({
      minWordCount: z.number().int().min(100).max(1200).optional(),
      minQualityScore: z.number().int().min(30).max(100).optional(),
      minOriginalityScore: z.number().int().min(40).max(100).optional(),
      maxNgramOverlapPercent: z.number().min(2).max(50).optional(),
      requireMultipleSourcesOrPrimary: z.boolean().optional(),
    })
    .optional(),
  secrets: z
    .object({
      finnhub_api_key: z.string().max(300).nullable().optional(),
      serpapi_api_key: z.string().max(300).nullable().optional(),
      unsplash_access_key: z.string().max(300).nullable().optional(),
      pixabay_api_key: z.string().max(300).nullable().optional(),
      fal_api_key: z.string().max(300).nullable().optional(),
      google_maps_api_key: z.string().max(300).nullable().optional(),
      sec_user_agent: z.string().max(200).nullable().optional(),
      cron_secret: z.string().max(200).nullable().optional(),
      admin_api_key: z.string().max(200).nullable().optional(),
    })
    .optional(),
});

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const [settings, secrets, models, env] = await Promise.all([
    getSettings(),
    getAllSecretsStatus(),
    listCustomModels(),
    getEnvCapabilityFlags(),
  ]);
  const trending = await getLatestCachedTrendingSnapshot(
    settings.trendingGeo ?? "IN"
  );
  return NextResponse.json({
    settings,
    secrets,
    models,
    env,
    trending: trending
      ? {
          source: trending.source,
          geo: trending.geo,
          fetchedAt: trending.fetchedAt,
          keywordCount: trending.keywords.length,
          topKeywords: trending.keywords.slice(0, 8).map((k) => k.query),
        }
      : null,
  });
}

export async function PATCH(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = PatchSettingsSchema.safeParse(body);
  if (!parsed.success) {
    const flat = parsed.error.flatten();
    const firstField = Object.entries(flat.fieldErrors).find(
      ([, msgs]) => Array.isArray(msgs) && msgs.length > 0
    );
    const fieldMsg = firstField
      ? `${firstField[0]}: ${firstField[1]?.[0]}`
      : flat.formErrors[0] || "Invalid settings payload";
    return NextResponse.json(
      { error: `Validation failed (${fieldMsg})`, details: flat },
      { status: 400 }
    );
  }

  const { secrets: secretPatch, ...settingsPatch } = parsed.data;
  const [settings, secrets, models] = await Promise.all([
    Object.keys(settingsPatch).length > 0
      ? saveSettings(settingsPatch)
      : getSettings(),
    secretPatch ? updateSecrets(secretPatch) : getAllSecretsStatus(),
    listCustomModels(),
  ]);
  const env = await getEnvCapabilityFlags();

  return NextResponse.json({ settings, secrets, models, env });
}
