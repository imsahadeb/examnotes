import { getAuthSettingsResolved } from "@/lib/learn-progress-db";
import { getSiteUrl } from "@/lib/site-url";

interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendAuthEmail(input: SendEmailInput): Promise<{ sent: boolean; devLogged?: boolean }> {
  const settings = await getAuthSettingsResolved();
  const apiKey = settings.resend_api_key.trim();
  const rawFrom = settings.email_from.trim().replace(/^['"]|['"]$/g, "");
  const looksValidFrom = /^([^<>]+\s*<[^<>@\s]+@[^<>@\s]+\.[^<>@\s]+>|[^<>@\s]+@[^<>@\s]+\.[^<>@\s]+)$/.test(rawFrom);
  const from = looksValidFrom ? rawFrom : "ExamNotes <onboarding@resend.dev>";

  if (!apiKey) {
    console.info(`\n[auth-email DEV FALLBACK]\nTo: ${input.to}\nSubject: ${input.subject}\n${input.text}\n`);
    return { sent: false, devLogged: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: input.subject,
        html: input.html,
        text: input.text,
      }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("[auth-email] Resend failed:", res.status, errText);
      return { sent: false };
    }
    return { sent: true };
  } catch (err) {
    console.error("[auth-email] Network error:", err);
    return { sent: false };
  }
}

async function getSupportEmailAddress(): Promise<string> {
  const settings = await getAuthSettingsResolved();
  const raw = settings.email_from.trim().replace(/^['"]|['"]$/g, "");
  const match = raw.match(/<([^>]+)>/);
  return match?.[1] || (raw.includes("@") ? raw : "supports@notes.investingradar.in");
}

async function resolveBaseUrl(origin?: string): Promise<string> {
  if (origin) return origin.replace(/\/$/, "");
  const settings = await getAuthSettingsResolved();
  return (settings.site_url || getSiteUrl()).replace(/\/$/, "");
}

function buildEmailFrame(opts: {
  title: string;
  bodyHtml: string;
  ctaLabel: string;
  ctaUrl: string;
  base: string;
  supportEmail: string;
  footerReason: string;
}): string {
  const base = opts.base.replace(/\/$/, "");
  const logoUrl = `${base}/logo-examnotes-icon-120.png`;
  const supportEmail = opts.supportEmail;
  const year = new Date().getFullYear();

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #cbd5e1;border-top:3px solid #1e3a8a;">
      <!-- Brand Header with Actual Logo -->
      <tr>
        <td style="padding:20px 28px;border-bottom:1px solid #e2e8f0;background:#ffffff;">
          <a href="${base}" style="text-decoration:none;display:inline-flex;align-items:center;gap:10px;">
            <img src="${logoUrl}" alt="ExamNotes" width="34" height="34" style="display:inline-block;vertical-align:middle;border-radius:6px;border:0;" />
            <span style="display:inline-block;vertical-align:middle;font-size:19px;font-weight:800;letter-spacing:0.02em;margin-left:8px;">
              <span style="color:#b91c1c;">EXAM</span><span style="color:#1e3a8a;">NOTES</span>
            </span>
          </a>
        </td>
      </tr>

      <!-- Body -->
      <tr>
        <td style="padding:26px 28px 20px;">
          <h1 style="margin:0 0 12px;font-size:21px;line-height:1.3;color:#111827;">${opts.title}</h1>
          <div style="font-size:14px;line-height:1.65;color:#334155;">${opts.bodyHtml}</div>
          <div style="margin:24px 0;">
            <a href="${opts.ctaUrl}" style="display:inline-block;background:#1e3a8a;color:#ffffff;text-decoration:none;font-size:13.5px;font-weight:600;padding:11px 22px;border-radius:3px;">${opts.ctaLabel}</a>
          </div>
          <p style="margin:0 0 22px;font-size:12px;line-height:1.5;color:#64748b;word-break:break-all;">
            Or copy this link into your browser:<br />
            <a href="${opts.ctaUrl}" style="color:#1e3a8a;">${opts.ctaUrl}</a>
          </p>

          <!-- Signature -->
          <div style="border-top:1px solid #f1f5f9;padding-top:16px;font-size:13.5px;line-height:1.55;color:#334155;">
            Best regards,<br />
            <strong style="color:#111827;">The ExamNotes Team</strong><br />
            <span style="font-size:12px;color:#64748b;">Study Notes &amp; Quiz Platform &middot; <a href="mailto:${supportEmail}" style="color:#1e3a8a;text-decoration:none;">${supportEmail}</a></span>
          </div>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:11.5px;line-height:1.55;color:#64748b;">
          <div style="margin-bottom:6px;">
            <a href="${base}/learn" style="color:#1e3a8a;text-decoration:none;font-weight:600;">Study Notes</a>
            &nbsp;&middot;&nbsp;
            <a href="${base}/account" style="color:#1e3a8a;text-decoration:none;font-weight:600;">Account</a>
            &nbsp;&middot;&nbsp;
            <a href="${base}/login" style="color:#1e3a8a;text-decoration:none;font-weight:600;">Sign In</a>
          </div>
          <div>${opts.footerReason}</div>
          <div style="margin-top:4px;color:#94a3b8;">&copy; ${year} ExamNotes. All rights reserved.</div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendVerificationEmail(to: string, rawToken: string, origin?: string) {
  const [base, supportEmail] = await Promise.all([resolveBaseUrl(origin), getSupportEmailAddress()]);
  const url = `${base}/verify-email?token=${encodeURIComponent(rawToken)}`;
  return sendAuthEmail({
    to,
    subject: "Verify your ExamNotes email",
    html: buildEmailFrame({
      title: "Verify your email address",
      bodyHtml:
        "Thank you for registering with ExamNotes. Please confirm your email address to activate your account and start syncing your study progress. This link expires in <strong>24 hours</strong>.",
      ctaLabel: "Verify Email Address",
      ctaUrl: url,
      base,
      supportEmail,
      footerReason: "You received this email because someone created an ExamNotes account using this address.",
    }),
    text: `Verify your ExamNotes email address (expires in 24 hours):\n${url}\n\nBest regards,\nThe ExamNotes Team`,
  });
}

export async function sendWelcomeEmail(to: string, name?: string | null, origin?: string) {
  const [base, supportEmail] = await Promise.all([resolveBaseUrl(origin), getSupportEmailAddress()]);
  const learnUrl = `${base}/learn`;
  const greeting = name?.trim() ? `Hi ${name.trim().split(/\s+/)[0]},` : "Welcome!";
  return sendAuthEmail({
    to,
    subject: "Welcome to ExamNotes!",
    html: buildEmailFrame({
      title: "Welcome to ExamNotes",
      bodyHtml: `${greeting}<br /><br />Your email is verified and your account is now active. You can read chapter-wise notes in <strong>English &amp; Bengali</strong>, practice quizzes with live scoring, and keep all your progress synced across your devices.`,
      ctaLabel: "Start Studying",
      ctaUrl: learnUrl,
      base,
      supportEmail,
      footerReason: "You received this email because your ExamNotes account was just verified.",
    }),
    text: `${greeting}\n\nYour ExamNotes account is now verified and active!\nStart studying here: ${learnUrl}\n\nBest regards,\nThe ExamNotes Team`,
  });
}

export async function sendPasswordResetEmail(to: string, rawToken: string, origin?: string) {
  const [base, supportEmail] = await Promise.all([resolveBaseUrl(origin), getSupportEmailAddress()]);
  const url = `${base}/reset-password?token=${encodeURIComponent(rawToken)}`;
  return sendAuthEmail({
    to,
    subject: "Reset your ExamNotes password",
    html: buildEmailFrame({
      title: "Reset your password",
      bodyHtml:
        "We received a request to reset your ExamNotes password. This link expires in <strong>1 hour</strong>. If you did not request a password reset, you can safely ignore this email.",
      ctaLabel: "Reset Password",
      ctaUrl: url,
      base,
      supportEmail,
      footerReason: "You received this email because a password reset was requested for your ExamNotes account.",
    }),
    text: `Reset your ExamNotes password (expires in 1 hour):\n${url}\n\nBest regards,\nThe ExamNotes Team`,
  });
}
