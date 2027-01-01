import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  deleteGeminiModelUsage,
  getAuthSettingsResolved,
  listGeminiModelUsage,
  saveGeminiModelLimit,
} from "@/lib/learn-progress-db";

const putSchema = z.object({
  model: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-zA-Z0-9._-]+$/),
  dailyLimit: z.union([z.number().int().min(1).max(1_000_000), z.null()]),
});

function parseConfiguredModels(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[\s,;]+/)) {
    const cleaned = part.trim().replace(/^models\//i, "");
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
  }
  return out.length > 0 ? out : ["gemini-2.5-flash"];
}

export async function GET(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  try {
    const settings = await getAuthSettingsResolved();
    const configured = parseConfiguredModels(settings.gemini_model || "");
    const data = await listGeminiModelUsage(configured);
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[api/admin/gemini-usage GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = putSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid limit value" }, { status: 400 });
  }

  try {
    await saveGeminiModelLimit(parsed.data.model, parsed.data.dailyLimit);
    const settings = await getAuthSettingsResolved();
    const configured = parseConfiguredModels(settings.gemini_model || "");
    const data = await listGeminiModelUsage(configured);
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[api/admin/gemini-usage PUT]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  const url = new URL(req.url);
  const model = (url.searchParams.get("model") || "").trim().replace(/^models\//i, "");
  if (!model || !/^[a-zA-Z0-9._-]+$/.test(model)) {
    return NextResponse.json({ error: "Valid model ID is required" }, { status: 400 });
  }

  try {
    await deleteGeminiModelUsage(model);
    const settings = await getAuthSettingsResolved();
    const configured = parseConfiguredModels(settings.gemini_model || "");
    const data = await listGeminiModelUsage(configured);
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[api/admin/gemini-usage DELETE]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
