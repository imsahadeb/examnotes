import { NextResponse } from "next/server";
import { z } from "zod";
import { generatePromptPreview } from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { getLlmKeyInternalById } from "@/lib/llm-store";

const PreviewSchema = z.object({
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
  apiKey: z.string().max(500).optional(),
  keyId: z.string().max(120).optional(),
  model: z.string().min(1).max(150),
  baseUrl: z.string().max(300).optional().nullable(),
  systemPrompt: z.string().max(4000).optional().nullable(),
  userPrompt: z.string().min(2).max(2000),
});

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = PreviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  let apiKey = parsed.data.apiKey?.trim() || "";
  let baseUrl = parsed.data.baseUrl;
  if (!apiKey && parsed.data.keyId) {
    const existing = await getLlmKeyInternalById(parsed.data.keyId);
    if (existing) {
      apiKey = existing.apiKey;
      baseUrl = baseUrl ?? existing.baseUrl;
    }
  }
  if (!apiKey) {
    return NextResponse.json(
      { error: "Enter an API key first to test prompt generation." },
      { status: 400 }
    );
  }

  const result = await generatePromptPreview({
    provider: parsed.data.provider,
    apiKey,
    model: parsed.data.model,
    baseUrl,
    systemPrompt: parsed.data.systemPrompt,
    userPrompt: parsed.data.userPrompt,
  });

  return NextResponse.json({ result });
}
