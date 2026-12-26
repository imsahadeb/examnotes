import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getPipelineProgress } from "@/lib/pipeline";

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  return NextResponse.json(
    { progress: getPipelineProgress() },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
