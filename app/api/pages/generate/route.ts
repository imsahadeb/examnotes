import { NextResponse } from "next/server";
import { z } from "zod";
import { generateCmsPageWithLlm } from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { getSettings } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";

export const maxDuration = 60;

const GeneratePageSchema = z.object({
  prompt: z.string().trim().min(8, "Describe what page you want to create.").max(2000),
  titleHint: z.string().trim().max(150).optional(),
  includeCoverImage: z.boolean().optional().default(true),
  includeLiveStocks: z.boolean().optional().default(false),
});

export async function POST(request: Request) {
  const denied = await checkAdminAuth(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = GeneratePageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  try {
    const settings = await getSettings();
    const generated = await generateCmsPageWithLlm({
      prompt: parsed.data.prompt,
      titleHint: parsed.data.titleHint,
      includeCoverImage: parsed.data.includeCoverImage,
      includeLiveStocks: parsed.data.includeLiveStocks,
      settings,
    });

    return NextResponse.json({
      page: {
        ...generated,
        contentHtml: sanitizeRichHtml(generated.contentHtml),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not generate page" },
      { status: 500 }
    );
  }
}
