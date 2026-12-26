import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { createSource, getSources } from "@/lib/db";
import type { NewsSource } from "@/lib/types";
import { createId, sanitizeUrl } from "@/lib/utils";

const CreateSourceSchema = z.object({
  name: z.string().min(2).max(80),
  type: z.enum(["rss", "finnhub", "sec_edgar"]).default("rss"),
  url: z.string().url(),
  defaultCategory: z
    .enum(["Markets", "Stocks", "Commodities", "Currencies", "Crypto", "Economy", "Analysis"])
    .default("Markets"),
  isPrimarySource: z.boolean().default(false),
  enabled: z.boolean().default(true),
  trustLevel: z.enum(["high", "medium"]).default("medium"),
  maxItemsPerRun: z.number().int().min(1).max(20).default(6),
});

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const sources = await getSources();
  return NextResponse.json({ sources });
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
  const parsed = CreateSourceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const cleanUrl = sanitizeUrl(parsed.data.url);
  if (cleanUrl === "#") {
    return NextResponse.json({ error: "Only http/https URLs are allowed" }, { status: 400 });
  }

  const newSource: NewsSource = {
    id: createId("src"),
    ...parsed.data,
    url: cleanUrl,
    lastFetchedAt: null,
    lastError: null,
    articlesIngested: 0,
  };

  const saved = await createSource(newSource);
  return NextResponse.json({ source: saved }, { status: 201 });
}
