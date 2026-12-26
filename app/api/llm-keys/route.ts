import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { getSettings } from "@/lib/db";
import { LLM_PROVIDER_PRESETS } from "@/lib/llm-presets";
import { createLlmKey, listCustomModels, listLlmKeysPublic } from "@/lib/llm-store";
import { sanitizeUrl } from "@/lib/utils";

const CreateLlmKeySchema = z.object({
  label: z.string().min(2).max(80),
  provider: z.enum([
    "gemini",
    "openai",
    "groq",
    "openrouter",
    "mistral",
    "deepseek",
    "fal",
    "openai_compatible",
  ]),
  apiKey: z.string().min(6).max(500),
  model: z.string().min(1).max(120).optional(),
  baseUrl: z.string().max(300).optional().nullable(),
  customPrompt: z.string().max(4000).optional().nullable(),
  capability: z.enum(["text", "image", "both"]).optional(),
  enabled: z.boolean().optional(),
  priority: z.number().int().min(1).max(100).optional(),
  weight: z.number().int().min(1).max(20).optional(),
});

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const keys = await listLlmKeysPublic();
  return NextResponse.json({ keys });
}

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = CreateLlmKeySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const preset = LLM_PROVIDER_PRESETS[parsed.data.provider];
  let cleanBaseUrl: string | null = null;
  if (parsed.data.baseUrl && parsed.data.baseUrl.trim()) {
    const sanitized = sanitizeUrl(parsed.data.baseUrl.trim());
    if (sanitized === "#") {
      return NextResponse.json(
        { error: "Base URL must be a valid http/https URL" },
        { status: 400 }
      );
    }
    cleanBaseUrl = sanitized;
  } else if (preset.requiresBaseUrl) {
    return NextResponse.json(
      { error: "Custom OpenAI-Compatible provider requires a Base URL" },
      { status: 400 }
    );
  }

  let resolvedModel = parsed.data.model?.trim() || "";
  if (!resolvedModel) {
    const [settings, dbModels] = await Promise.all([
      getSettings(),
      listCustomModels(parsed.data.provider),
    ]);
    resolvedModel =
      settings.defaultModels?.[parsed.data.provider] ||
      (parsed.data.provider === "openai" ? settings.openaiModel : "") ||
      (parsed.data.provider === "gemini" ? settings.geminiModel : "") ||
      dbModels[0]?.modelId ||
      preset.defaultModel;
  }

  const key = await createLlmKey({
    label: parsed.data.label,
    provider: parsed.data.provider,
    apiKey: parsed.data.apiKey,
    model: resolvedModel,
    baseUrl: cleanBaseUrl,
    customPrompt: parsed.data.customPrompt ?? null,
    capability: parsed.data.capability ?? preset.defaultCapability,
    enabled: parsed.data.enabled ?? true,
    priority: parsed.data.priority ?? 10,
    weight: parsed.data.weight ?? 1,
  });

  return NextResponse.json({ key }, { status: 201 });
}
