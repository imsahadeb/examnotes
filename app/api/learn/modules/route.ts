import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { createLearningModule, getLearningModules } from "@/lib/db";
import { createId, slugify } from "@/lib/utils";

const CreateModuleSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(120).optional(),
  moduleNumber: z.number().int().min(1).max(99).optional().default(1),
  description: z.string().trim().max(500).optional().default(""),
  accentColor: z.string().trim().max(20).optional().default("#1e3a8a"),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]).optional().default("Beginner"),
  plannedChapterCount: z.number().int().min(1).max(100).optional().default(8),
  sortOrder: z.number().int().min(0).max(9999).optional().default(130),
  status: z.enum(["published", "draft"]).optional().default("published"),
});

export async function GET(request: Request) {
  const isAdmin = new URL(request.url).searchParams.get("scope") === "admin";
  if (isAdmin) {
    const denied = await checkAdminAuth(request);
    if (denied) return denied;
  }
  const modules = await getLearningModules({ includeDrafts: isAdmin });
  return NextResponse.json({ modules });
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
  const parsed = CreateModuleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const slug = slugify(d.slug || d.title);
  if (!slug) {
    return NextResponse.json({ error: "Valid title or slug required" }, { status: 400 });
  }

  try {
    const mod = await createLearningModule({
      id: createId("mod"),
      slug,
      moduleNumber: d.moduleNumber,
      title: d.title,
      description: d.description,
      accentColor: d.accentColor,
      level: d.level,
      plannedChapterCount: d.plannedChapterCount,
      sortOrder: d.sortOrder,
      status: d.status,
    });
    revalidateTag("learn", "max");
    return NextResponse.json({ module: mod }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create module" },
      { status: 500 }
    );
  }
}
