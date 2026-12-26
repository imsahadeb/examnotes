import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  deleteCustomModel,
  listCustomModels,
  upsertCustomModel,
} from "@/lib/llm-store";
import type { LlmProvider } from "@/lib/types";

const PROVIDER_ENUM = z.enum([
  "gemini",
  "openai",
  "groq",
  "openrouter",
  "mistral",
  "deepseek",
  "fal",
  "openai_compatible",
]);

const CreateModelSchema = z.object({
  provider: PROVIDER_ENUM,
  modelId: z.string().min(2).max(150),
  label: z.string().max(120).optional().nullable(),
  capability: z.enum(["text", "image", "both"]).optional(),
});

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const providerParam = url.searchParams.get("provider");
  const parsedProvider = providerParam
    ? PROVIDER_ENUM.safeParse(providerParam)
    : null;
  const provider: LlmProvider | undefined = parsedProvider?.success
    ? parsedProvider.data
    : undefined;

  const models = await listCustomModels(provider);
  return NextResponse.json({ models });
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
  const parsed = CreateModelSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const model = await upsertCustomModel({
    provider: parsed.data.provider,
    modelId: parsed.data.modelId.trim(),
    label: parsed.data.label?.trim() || null,
    capability: parsed.data.capability,
  });
  const models = await listCustomModels();
  return NextResponse.json({ model, models }, { status: 201 });
}

export async function DELETE(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const id = url.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Model id is required" }, { status: 400 });
  }
  const result = await deleteCustomModel(id);
  if (!result.deleted) {
    if (result.reason === "is_system") {
      return NextResponse.json(
        { error: "Built-in models cannot be deleted." },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Custom model not found" }, { status: 404 });
  }
  const models = await listCustomModels();
  return NextResponse.json({ ok: true, models });
}
