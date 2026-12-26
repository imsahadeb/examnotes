import { NextResponse } from "next/server";
import { z } from "zod";
import { isRequestSessionValid, startTotpSetup } from "@/lib/admin-auth";

const SetupSchema = z.object({
  currentPassword: z.string().min(1).max(128),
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

  const parsed = SetupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Current password is required." },
      { status: 400 }
    );
  }

  const result = await startTotpSetup(parsed.data.currentPassword);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({
    secret: result.secret,
    otpauthUri: result.otpauthUri,
    qrDataUrl: result.qrDataUrl,
  });
}
