import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { runAutomationPipeline } from "@/lib/pipeline";

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const log = await runAutomationPipeline("manual");
  return NextResponse.json({ log });
}
