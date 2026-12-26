import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  deleteRawItemsByIds,
  getRawItems,
  setRawItemsProcessed,
} from "@/lib/db";

const BulkPatchSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(500),
  action: z.enum(["mark_processed", "mark_unprocessed"]),
});

const BulkDeleteSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(500),
});

export async function GET(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const status = url.searchParams.get("status") ?? "all";
  const query = url.searchParams.get("q") ?? undefined;
  const data = await getRawItems({ status, query });
  return NextResponse.json(data);
}

export async function PATCH(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = BulkPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const updated = await setRawItemsProcessed(
    parsed.data.ids,
    parsed.data.action === "mark_processed"
  );
  const data = await getRawItems();
  return NextResponse.json({ ok: true, updated, ...data });
}

export async function DELETE(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const singleId = url.searchParams.get("id")?.trim();
  if (singleId) {
    const deleted = await deleteRawItemsByIds([singleId]);
    const data = await getRawItems();
    return NextResponse.json({ ok: true, deleted, ...data });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = BulkDeleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const deleted = await deleteRawItemsByIds(parsed.data.ids);
  const data = await getRawItems();
  return NextResponse.json({ ok: true, deleted, ...data });
}
