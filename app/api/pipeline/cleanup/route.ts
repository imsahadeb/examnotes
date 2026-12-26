import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { cleanupExpiredStorage } from "@/lib/db";

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  try {
    const result = await cleanupExpiredStorage();
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Cleanup failed" },
      { status: 500 }
    );
  }
}
