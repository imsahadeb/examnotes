import { NextResponse } from "next/server";
import { testSavedLlmKey } from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { getSettings } from "@/lib/db";
import { listLlmKeysPublic } from "@/lib/llm-store";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  try {
    const settings = await getSettings();
    const result = await testSavedLlmKey(id, settings.llmCooldownMinutes ?? 5);
    const keys = await listLlmKeysPublic();
    return NextResponse.json({ result, keys });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Test failed";
    return NextResponse.json({ error: msg }, { status: 404 });
  }
}
