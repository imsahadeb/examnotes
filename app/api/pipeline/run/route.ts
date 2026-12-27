import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { runAutomationPipeline } from "@/lib/pipeline";

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let customKeywords: string[] = [];
  try {
    const raw = await request.text();
    if (raw) {
      const body = JSON.parse(raw) as { customKeywords?: string[] | string };
      if (Array.isArray(body.customKeywords)) {
        customKeywords = body.customKeywords
          .map((k) => String(k || "").trim())
          .filter((k) => k.length >= 2)
          .slice(0, 12);
      } else if (typeof body.customKeywords === "string") {
        customKeywords = body.customKeywords
          .split(",")
          .map((k) => k.trim())
          .filter((k) => k.length >= 2)
          .slice(0, 12);
      }
    }
  } catch {
    // Empty or non-JSON body — proceed without custom keywords
  }

  const log = await runAutomationPipeline("manual", { customKeywords });
  return NextResponse.json({ log });
}
