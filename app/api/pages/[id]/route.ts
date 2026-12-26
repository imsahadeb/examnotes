import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import {
  deleteSitePageById,
  getSitePageByIdOrSlug,
  getSitePageBySlug,
  patchSitePage,
} from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";
import { slugify } from "@/lib/utils";

const PatchPageSchema = z.object({
  title: z.string().min(2).max(160).optional(),
  slug: z.string().min(1).max(120).optional(),
  subtitle: z.string().max(320).optional(),
  contentHtml: z.string().optional(),
  seoTitle: z.string().max(180).optional(),
  seoDescription: z.string().max(320).optional(),
  status: z.enum(["published", "draft"]).optional(),
  showInFooter: z.boolean().optional(),
  sortOrder: z.number().int().min(0).max(9999).optional(),
});

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const page = await getSitePageByIdOrSlug(id);
  if (!page) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }
  if (page.status !== "published") {
    const denied = await checkAdminAuth(request);
    if (denied) return denied;
  }
  return NextResponse.json({ page });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  const current = await getSitePageByIdOrSlug(id);
  if (!current) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = PatchPageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  let nextSlug: string | undefined;
  if (input.slug !== undefined && !current.isSystem) {
    const clean = slugify(input.slug);
    if (!clean) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }
    const dup = await getSitePageBySlug(clean, { includeDrafts: true });
    if (dup && dup.id !== current.id) {
      return NextResponse.json(
        { error: `Another page already uses slug "${clean}".` },
        { status: 409 }
      );
    }
    nextSlug = clean;
  }

  const updated = await patchSitePage(current.id, {
    ...(nextSlug !== undefined ? { slug: nextSlug } : {}),
    ...(input.title !== undefined ? { title: input.title.trim() } : {}),
    ...(input.subtitle !== undefined ? { subtitle: input.subtitle.trim() } : {}),
    ...(input.contentHtml !== undefined
      ? { contentHtml: sanitizeRichHtml(input.contentHtml) }
      : {}),
    ...(input.seoTitle !== undefined ? { seoTitle: input.seoTitle.trim() } : {}),
    ...(input.seoDescription !== undefined
      ? { seoDescription: input.seoDescription.trim() }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    ...(input.showInFooter !== undefined ? { showInFooter: input.showInFooter } : {}),
    ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
  });

  if (!updated) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }
  return NextResponse.json({ page: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  const { id } = await context.params;
  const result = await deleteSitePageById(id);
  if (result.isSystem) {
    return NextResponse.json(
      { error: "System trust pages cannot be deleted (you can edit or unpublish them)." },
      { status: 400 }
    );
  }
  if (!result.deleted) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
