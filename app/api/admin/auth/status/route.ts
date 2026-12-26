import { NextResponse } from "next/server";
import { getAdminAuthStatus } from "@/lib/admin-auth";

export async function GET(request: Request) {
  try {
    const status = await getAdminAuthStatus(request);
    return NextResponse.json(status, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Database unavailable" },
      { status: 500 }
    );
  }
}
