import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { listUsersForAdmin } from "@/lib/learn-progress-db";

export async function GET(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  const url = new URL(req.url);
  const q = url.searchParams.get("q") || "";

  try {
    const users = await listUsersForAdmin(q);
    return NextResponse.json({ users });
  } catch (err) {
    console.error("[api/admin/users GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
