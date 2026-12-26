import { NextResponse } from "next/server";
import {
  getChartPayload,
  type CandleInterval,
  type ChartRange,
} from "@/lib/chart-data";

const VALID_RANGES = new Set<ChartRange>(["1D", "5D", "1M", "3M", "6M", "1Y"]);
const VALID_INTERVALS = new Set<CandleInterval>([
  "1m",
  "5m",
  "15m",
  "30m",
  "1h",
  "1d",
  "1wk",
]);

export async function GET(request: Request) {
  const url = new URL(request.url);
  const symbol = url.searchParams.get("symbol") || "SPX";
  const rawRange = url.searchParams.get("range")?.toUpperCase() as
    | ChartRange
    | undefined;
  const rawInterval = url.searchParams.get("interval")?.toLowerCase() as
    | CandleInterval
    | undefined;

  const range = rawRange && VALID_RANGES.has(rawRange) ? rawRange : undefined;
  const interval =
    rawInterval && VALID_INTERVALS.has(rawInterval) ? rawInterval : undefined;

  const payload = await getChartPayload(symbol, range, interval);
  return NextResponse.json(payload);
}
