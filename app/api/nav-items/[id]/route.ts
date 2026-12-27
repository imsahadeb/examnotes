import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { deleteNavItem, patchNavItem } from "@/lib/db";

const PatchNavItemSchema = z.object({
  label: z.string().trim().min(1).max(60).optional(),
  href: z.string().trim().min(1).max(300).optional(),
  location: z.enum(["main", "sub_markets"]).optional(),
  parentId: z.string().max(120).nullable().optional(),
  sortOrder: z.number().int().min(0).max(9999).optional(),
  enabled: z.boolean().optional(),
  openInNewTab: z.boolean().optional(),
});

function sanitizeNavHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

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

  const parsed = PatchNavItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const patch = { ...parsed.data };
  if (patch.href !== undefined) {
    const safeHref = sanitizeNavHref(patch.href);
    if (!safeHref) {
      return NextResponse.json(
        { error: "URL must start with /, https://, or http://" },
        { status: 400 }
      );
    }
    patch.href = safeHref;
  }
  if (patch.parentId === id) {
    patch.parentId = null;
  }

  try {
    const item = await patchNavItem(id, patch);
    if (!item) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 });
    }
    revalidateTag("nav", "max");
    return NextResponse.json({ item });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not update menu item" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const { id } = await context.params;

  try {
    const deleted = await deleteNavItem(id);
    if (!deleted) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 });
    }
    revalidateTag("nav", "max");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not delete menu item" },
      { status: 500 }
    );
  }
}
