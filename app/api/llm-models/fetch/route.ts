import { NextResponse } from "next/server";
import { z } from "zod";
import { fetchProviderModels } from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { getLlmKeyInternalById } from "@/lib/llm-store";

const FetchModelsSchema = z.object({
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
  baseUrl: z.string().max(300).optional().nullable(),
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
  const parsed = FetchModelsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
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

  if (!apiKey && parsed.data.provider !== "fal") {
    return NextResponse.json(
      { error: "Paste an API key first to fetch live models." },
      { status: 400 }
    );
  }

  try {
    const models = await fetchProviderModels({
      provider: parsed.data.provider,
      apiKey,
      baseUrl,
    });
    return NextResponse.json({ models });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed fetching models from provider",
      },
      { status: 502 }
    );
  }
}
