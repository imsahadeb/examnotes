import type { Session } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { checkAdminAuth } from "@/lib/auth";
import {
  deleteUserByAdmin,
  getUserActivityForAdmin,
  updateUserByAdmin,
} from "@/lib/learn-progress-db";

const patchSchema = z.object({
  name: z.string().trim().min(1).max(80).optional(),
  email: z.string().trim().email().max(160).optional(),
  isBlocked: z.boolean().optional(),
  canGeneratePyq: z.boolean().optional(),
  role: z.enum(["user", "admin"]).optional(),
  verifyEmail: z.boolean().optional(),
});

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  const { id } = await context.params;
  try {
    const activity = await getUserActivityForAdmin(id);
    if (!activity) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json(activity);
  } catch (err) {
    console.error("[api/admin/users/[id] GET]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message || "Invalid input";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  const session: Session | null = await auth();
  const actingUserId = (session?.user as { id?: string } | undefined)?.id;
  if (actingUserId && actingUserId === id) {
    if (parsed.data.isBlocked === true) {
      return NextResponse.json(
        { error: "You cannot block your own admin account." },
        { status: 400 }
      );
    }
    if (parsed.data.role === "user") {
      return NextResponse.json(
        { error: "You cannot remove your own admin role." },
        { status: 400 }
      );
    }
  }

  try {
    const res = await updateUserByAdmin(id, parsed.data);
    if (!res.ok) {
      if (res.error === "email_taken") {
        return NextResponse.json(
          { error: "That email address is already in use." },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/users/[id] PATCH]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  const { id } = await context.params;
  const session: Session | null = await auth();
  const actingUserId = (session?.user as { id?: string } | undefined)?.id;
  if (actingUserId && actingUserId === id) {
    return NextResponse.json(
      { error: "You cannot delete your own admin account." },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteUserByAdmin(id);
    if (!deleted) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/users/[id] DELETE]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
