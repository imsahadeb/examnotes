import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { deleteLlmKey, updateLlmKey } from "@/lib/llm-store";
import { sanitizeUrl } from "@/lib/utils";

const PatchLlmKeySchema = z.object({
  label: z.string().min(2).max(80).optional(),
  provider: z
    .enum([
      "gemini",
      "openai",
      "groq",
      "openrouter",
      "mistral",
      "deepseek",
      "fal",
      "openai_compatible",
    ])
    .optional(),
  apiKey: z.string().min(6).max(500).optional(),
  model: z.string().min(1).max(120).optional(),
  baseUrl: z.string().max(300).optional().nullable(),
  customPrompt: z.string().max(4000).optional().nullable(),
  capability: z.enum(["text", "image", "both"]).optional(),
  enabled: z.boolean().optional(),
  priority: z.number().int().min(1).max(100).optional(),
  weight: z.number().int().min(1).max(20).optional(),
  resetHealth: z.boolean().optional(),
  resetCounters: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = PatchLlmKeySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  let baseUrl = parsed.data.baseUrl;
  if (typeof baseUrl === "string" && baseUrl.trim()) {
    const sanitized = sanitizeUrl(baseUrl.trim());
    if (sanitized === "#") {
      return NextResponse.json(
        { error: "Base URL must be a valid http/https URL" },
        { status: 400 }
      );
    }
    baseUrl = sanitized;
  }

  const updated = await updateLlmKey(id, { ...parsed.data, baseUrl });
  if (!updated) {
    return NextResponse.json({ error: "LLM key not found" }, { status: 404 });
  }
  return NextResponse.json({ key: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  const ok = await deleteLlmKey(id);
  if (!ok) {
    return NextResponse.json({ error: "LLM key not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
