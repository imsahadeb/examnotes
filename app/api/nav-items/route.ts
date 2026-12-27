import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { createNavItem, getNavItems } from "@/lib/db";
import { DEFAULT_NAV_ITEMS } from "@/lib/default-nav";
import { getCachedNavItems } from "@/lib/public-cache";
import { createId } from "@/lib/utils";

const CreateNavItemSchema = z.object({
  label: z.string().trim().min(1).max(60),
  href: z.string().trim().min(1).max(300),
  location: z.enum(["main", "sub_markets"]).default("main"),
  parentId: z.string().max(120).nullable().optional().default(null),
  sortOrder: z.number().int().min(0).max(9999).optional().default(100),
  enabled: z.boolean().optional().default(true),
  openInNewTab: z.boolean().optional().default(false),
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

export async function GET(request: Request) {
  const url = new URL(request.url);
  const isAdmin = url.searchParams.get("scope") === "admin";
  if (isAdmin) {
    const denied = await checkAdminAuth(request);
    if (denied) return denied;
    const items = await getNavItems({ includeDisabled: true });
    return NextResponse.json(
      { items },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
  const items = await getCachedNavItems().catch(() => DEFAULT_NAV_ITEMS);
  return NextResponse.json(
    { items: items.length > 0 ? items : DEFAULT_NAV_ITEMS },
    {
      headers: {
        "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = CreateNavItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const safeHref = sanitizeNavHref(parsed.data.href);
  if (!safeHref) {
    return NextResponse.json(
      { error: "URL must start with /, https://, or http://" },
      { status: 400 }
    );
  }

  try {
    const item = await createNavItem({
      id: createId("nav"),
      label: parsed.data.label,
      href: safeHref,
      location: parsed.data.location,
      parentId: parsed.data.parentId || null,
      sortOrder: parsed.data.sortOrder,
      enabled: parsed.data.enabled,
      openInNewTab: parsed.data.openInNewTab,
    });
    revalidateTag("nav", "max");
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create menu item" },
      { status: 500 }
    );
  }
}
