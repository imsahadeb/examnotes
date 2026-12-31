import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getEnabledAuthProviders } from "@/auth";

export async function GET() {
  await connection();
  try {
    const providers = await getEnabledAuthProviders();
    return NextResponse.json(
      { providers },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { providers: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
