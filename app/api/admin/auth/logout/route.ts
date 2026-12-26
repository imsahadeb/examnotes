import { NextResponse } from "next/server";
import {
  ADMIN_PENDING_COOKIE,
  ADMIN_SESSION_COOKIE,
  getCookieOptions,
  revokeAdminSession,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((p) => p.trim())
    .find((p) => p.startsWith(`${ADMIN_SESSION_COOKIE}=`));
  const token = match ? decodeURIComponent(match.split("=").slice(1).join("=")) : "";

  if (token) {
    await revokeAdminSession(token).catch(() => {});
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_SESSION_COOKIE, "", getCookieOptions(0));
  res.cookies.set(ADMIN_PENDING_COOKIE, "", getCookieOptions(0));
  return res;
}
