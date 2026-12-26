import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { deleteSourceById, patchSource } from "@/lib/db";

const PatchSourceSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  enabled: z.boolean().optional(),
  isPrimarySource: z.boolean().optional(),
  trustLevel: z.enum(["high", "medium"]).optional(),
  defaultCategory: z
    .enum(["Markets", "Stocks", "Commodities", "Currencies", "Crypto", "Economy", "Analysis"])
    .optional(),
  maxItemsPerRun: z.number().int().min(1).max(20).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = PatchSourceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const updated = await patchSource(id, parsed.data);
  if (!updated) {
    return NextResponse.json({ error: "Source not found" }, { status: 404 });
  }
  return NextResponse.json({ source: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  const removed = await deleteSourceById(id);
  if (!removed) {
    return NextResponse.json({ error: "Source not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
