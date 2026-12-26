import { NextResponse } from "next/server";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { createSitePage, getSitePageBySlug, getSitePages } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";
import { createId, slugify } from "@/lib/utils";

const CreatePageSchema = z.object({
  title: z.string().min(2).max(160),
  slug: z.string().max(120).optional(),
  subtitle: z.string().max(320).optional().default(""),
  contentHtml: z.string().optional().default(""),
  seoTitle: z.string().max(180).optional().default(""),
  seoDescription: z.string().max(320).optional().default(""),
  status: z.enum(["published", "draft"]).optional().default("draft"),
  showInFooter: z.boolean().optional().default(false),
  sortOrder: z.number().int().min(0).max(9999).optional().default(50),
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const includeDrafts = url.searchParams.get("scope") === "admin";
  if (includeDrafts) {
    const denied = await checkAdminAuth(request);
    if (denied) return denied;
  }
  const pages = await getSitePages({ includeDrafts });
  return NextResponse.json({ pages, total: pages.length });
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

  const parsed = CreatePageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const slug = slugify(input.slug?.trim() || input.title);
  if (!slug) {
    return NextResponse.json({ error: "Please provide a valid title or slug." }, { status: 400 });
  }

  const existing = await getSitePageBySlug(slug, { includeDrafts: true });
  if (existing) {
    return NextResponse.json(
      { error: `A page with slug "${slug}" already exists.` },
      { status: 409 }
    );
  }

  try {
    const page = await createSitePage({
      id: createId("page"),
      slug,
      title: input.title.trim(),
      subtitle: input.subtitle.trim(),
      contentHtml: sanitizeRichHtml(input.contentHtml),
      seoTitle: input.seoTitle.trim() || input.title.trim(),
      seoDescription: input.seoDescription.trim() || input.subtitle.trim(),
      status: input.status,
      showInFooter: input.showInFooter,
      isSystem: false,
      sortOrder: input.sortOrder,
    });
    return NextResponse.json({ page }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create page" },
      { status: 500 }
    );
  }
}
