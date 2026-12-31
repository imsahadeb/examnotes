import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getAdminExamOverview } from "@/lib/learn-progress-db";

export async function GET(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  try {
    const data = await getAdminExamOverview();
    return NextResponse.json(data);
  } catch (err) {
    console.error("[api/admin/overview GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
