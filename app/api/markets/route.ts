import { NextResponse } from "next/server";
import { getMarketQuotes } from "@/lib/markets";

export async function GET() {
  const data = await getMarketQuotes();
  return NextResponse.json(data);
}
