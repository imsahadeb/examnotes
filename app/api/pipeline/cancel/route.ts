import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { requestPipelineCancel } from "@/lib/pipeline";

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const result = requestPipelineCancel();
  return NextResponse.json(result);
}
