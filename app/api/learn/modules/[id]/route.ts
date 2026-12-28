import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { checkAdminAuth } from "@/lib/auth";
import { deleteLearningModule, patchLearningModule } from "@/lib/db";

const PatchModuleSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  slug: z.string().trim().min(2).max(120).optional(),
  moduleNumber: z.number().int().min(1).max(99).optional(),
  description: z.string().trim().max(500).optional(),
  accentColor: z.string().trim().max(20).optional(),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]).optional(),
  plannedChapterCount: z.number().int().min(1).max(100).optional(),
  sortOrder: z.number().int().min(0).max(9999).optional(),
  status: z.enum(["published", "draft"]).optional(),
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
  const parsed = PatchModuleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }
  const updated = await patchLearningModule(id, parsed.data);
  if (!updated) return NextResponse.json({ error: "Module not found" }, { status: 404 });
  revalidateTag("learn", "max");
  return NextResponse.json({ module: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;
  const { id } = await context.params;
  const ok = await deleteLearningModule(id);
  if (!ok) return NextResponse.json({ error: "Module not found" }, { status: 404 });
  revalidateTag("learn", "max");
  return NextResponse.json({ ok: true });
}
