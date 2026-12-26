import { NextResponse } from "next/server";
import { z } from "zod";
import { disableTotp, isRequestSessionValid } from "@/lib/admin-auth";

const DisableSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  code: z.string().min(4).max(32),
});

export async function POST(request: Request) {
  if (!(await isRequestSessionValid(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = DisableSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Password and authenticator/recovery code are required." },
      { status: 400 }
    );
  }

  const result = await disableTotp(parsed.data.currentPassword, parsed.data.code);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ ok: true });
}
