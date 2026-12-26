import { NextResponse } from "next/server";
import { checkCronAuth } from "@/lib/auth";
import { runAutomationPipeline } from "@/lib/pipeline";

export const maxDuration = 60;

async function handleCron(request: Request) {
  const denied = await checkCronAuth(request);
  if (denied) return denied;
  const log = await runAutomationPipeline("cron");
  return NextResponse.json({ ok: true, log });
}

export async function GET(request: Request) {
  return handleCron(request);
}

export async function POST(request: Request) {
  return handleCron(request);
}
