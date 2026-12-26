import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { listLlmKeysPublic, resetAllLlmStats } from "@/lib/llm-store";

const ResetSchema = z.object({
  resetCounters: z.boolean().optional(),
  clearCooldowns: z.boolean().optional(),
});

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  const parsed = ResetSchema.safeParse(body);
  await resetAllLlmStats({
    resetCounters: parsed.success ? parsed.data.resetCounters ?? true : true,
    clearCooldowns: parsed.success ? parsed.data.clearCooldowns ?? true : true,
  });
  const keys = await listLlmKeysPublic();
  return NextResponse.json({ ok: true, keys });
}
