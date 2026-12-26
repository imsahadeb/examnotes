import { NextResponse } from "next/server";
import { getNseLiveSnapshot } from "@/lib/nse-live";

export async function GET() {
  const data = await getNseLiveSnapshot();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
