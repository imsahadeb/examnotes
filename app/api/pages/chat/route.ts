import { NextResponse } from "next/server";
import { z } from "zod";
import { refineCmsPageWithChat } from "@/lib/ai";
import { checkAdminAuth } from "@/lib/auth";
import { getSettings } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/html-sanitize";

export const maxDuration = 60;

const ChatRefineSchema = z.object({
  message: z.string().trim().min(2, "Enter an instruction for the agent.").max(2000),
  currentPage: z.object({
    title: z.string().max(180).default(""),
    subtitle: z.string().max(340).default(""),
    slug: z.string().max(120).default("page"),
    seoTitle: z.string().max(180).default(""),
    seoDescription: z.string().max(340).default(""),
    contentHtml: z.string().max(120_000).default(""),
  }),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1200),
      })
    )
    .max(12)
    .optional()
    .default([]),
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

  const parsed = ChatRefineSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  try {
    const settings = await getSettings();
    const result = await refineCmsPageWithChat({
      message: parsed.data.message,
      currentPage: parsed.data.currentPage,
      history: parsed.data.history,
      settings,
    });

    return NextResponse.json({
      reply: result.reply,
      providerUsed: result.providerUsed,
      page: {
        ...result.page,
        contentHtml: sanitizeRichHtml(result.page.contentHtml),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not refine page" },
      { status: 500 }
    );
  }
}
