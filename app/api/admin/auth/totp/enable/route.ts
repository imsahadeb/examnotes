import { NextResponse } from "next/server";
import { z } from "zod";
import { confirmAndEnableTotp, isRequestSessionValid } from "@/lib/admin-auth";

const EnableSchema = z.object({
  code: z.string().min(6).max(12),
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

  const parsed = EnableSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter the 6-digit code from your authenticator app." },
      { status: 400 }
    );
  }

  const result = await confirmAndEnableTotp(parsed.data.code);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({
    ok: true,
    recoveryCodes: result.recoveryCodes,
  });
}
