import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getSettings } from "@/lib/db";
import {
  fetchTrendingSnapshot,
  getLatestCachedTrendingSnapshot,
} from "@/lib/trending";

export const maxDuration = 30;

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const settings = await getSettings();
  const geo = settings.trendingGeo ?? "IN";
  const snap = await getLatestCachedTrendingSnapshot(geo);
  return NextResponse.json(
    { trending: snap },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const settings = await getSettings();
  const geo = settings.trendingGeo ?? "IN";
  const snap = await fetchTrendingSnapshot({
    geo,
    cacheHours: settings.trendingCacheHours ?? 5,
    forceRefresh: true,
  });
  return NextResponse.json(
    { trending: snap },
    { headers: { "Cache-Control": "no-store" } }
  );
}
