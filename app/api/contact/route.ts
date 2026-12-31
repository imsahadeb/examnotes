import { NextResponse } from "next/server";
import { z } from "zod";
import { sendAuthEmail } from "@/lib/auth-email";
import { getAuthSettingsResolved } from "@/lib/learn-progress-db";
import { getPool, withDbRetry } from "@/lib/pg";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  type: z.enum(["note_request", "correction", "general"]).default("note_request"),
  message: z.string().trim().min(8).max(2000),
});

const TYPE_LABELS: Record<"note_request" | "correction" | "general", string> = {
  note_request: "Note Request",
  correction: "Correction / Error Report",
  general: "General Contact",
};

let contactTableReady: Promise<void> | null = null;
async function ensureContactTable(): Promise<void> {
  if (!contactTableReady) {
    contactTableReady = withDbRetry(async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS public.contact_requests (
          id BIGSERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          request_type TEXT NOT NULL DEFAULT 'note_request',
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    }).catch((err) => {
      contactTableReady = null;
      throw err;
    });
  }
  await contactTableReady;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please fill in your name, a valid email, and a short message (at least 8 characters)." },
      { status: 400 }
    );
  }

  const { name, email, type, message } = parsed.data;

  try {
    await ensureContactTable();
    const pool = getPool();
    await withDbRetry(() =>
      pool.query(
        `INSERT INTO public.contact_requests (name, email, request_type, message)
         VALUES ($1, $2, $3, $4)`,
        [name, email, type, message]
      )
    );
  } catch (err) {
    console.error("[api/contact POST] DB error:", err);
    return NextResponse.json(
      { error: "Could not save your request right now. Please try again." },
      { status: 500 }
    );
  }

  // Best-effort admin email notification (never fails the submission)
  try {
    const settings = await getAuthSettingsResolved();
    const adminRecipient =
      settings.admin_emails.split(",")[0]?.trim() ||
      (settings.email_from.match(/<([^>]+)>/)?.[1] ?? settings.email_from.trim());
    if (adminRecipient && adminRecipient.includes("@")) {
      const label = TYPE_LABELS[type];
      void sendAuthEmail({
        to: adminRecipient,
        subject: `[ExamNotes] ${label} from ${name}`,
        text: `Type: ${label}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<div style="font-family:sans-serif;font-size:14px;color:#111827;line-height:1.6;">
          <p><strong>Type:</strong> ${escapeHtml(label)}</p>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:12px 0;" />
          <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>`,
      }).catch(() => {});
    }
  } catch {
    // Ignore email notification failures
  }

  return NextResponse.json({ ok: true });
}
