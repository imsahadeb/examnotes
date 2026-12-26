import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { generateArticleFromRawItem } from "@/lib/pipeline";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  try {
    const result = await generateArticleFromRawItem(id);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
