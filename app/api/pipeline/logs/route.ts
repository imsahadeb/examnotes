import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getLogs } from "@/lib/db";

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const logs = await getLogs();
  return NextResponse.json({ logs });
}
