import { after, NextResponse } from "next/server";
import { checkCronAuth } from "@/lib/auth";
import { getLogs, getSettings } from "@/lib/db";
import { isPipelineRunning, runAutomationPipeline } from "@/lib/pipeline";

export const maxDuration = 60;

// Keep generation safely under Vercel Hobby's 60s maxDuration so fetched items,
// completed articles, and the final run log always persist cleanly.
// Remaining trending stories stay queued in PostgreSQL for the next cron tick.
const CRON_TIME_BUDGET_MS = 44_000;
const CRON_LLM_TIMEOUT_MS = 32_000;

async function handleCron(request: Request) {
  const denied = await checkCronAuth(request);
  if (denied) return denied;

  if (isPipelineRunning()) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Pipeline run already in progress",
    });
  }

  const url = new URL(request.url);
  const force = url.searchParams.get("force") === "1";
  const sync = url.searchParams.get("sync") === "1";

  if (!force) {
    const [settings, recentLogs] = await Promise.all([
      getSettings(),
      getLogs(5),
    ]);
    const intervalMin = Math.max(5, Math.min(1440, settings.pollingIntervalMinutes ?? 30));
    // Allow 60s slack so exact 15-min/30-min external schedulers (e.g. cron-job.org) never skip a beat
    const minGapMs = Math.max(60_000, intervalMin * 60_000 - 60_000);
    const lastCron = recentLogs.find((l) => l.trigger === "cron") ?? recentLogs[0];
    if (lastCron?.startedAt) {
      const elapsedMs = Date.now() - new Date(lastCron.startedAt).getTime();
      if (Number.isFinite(elapsedMs) && elapsedMs >= 0 && elapsedMs < minGapMs) {
        return NextResponse.json({
          ok: true,
          skipped: true,
          reason: `Interval gate active (${intervalMin} min configured in Admin Settings)`,
          pollingIntervalMinutes: intervalMin,
          elapsedSec: Math.round(elapsedMs / 1000),
          nextAllowedInSec: Math.max(1, Math.round((minGapMs - elapsedMs) / 1000)),
        });
      }
    }
  }

  if (sync) {
    const log = await runAutomationPipeline("cron", {
      timeBudgetMs: CRON_TIME_BUDGET_MS,
      llmTimeoutMs: CRON_LLM_TIMEOUT_MS,
    });
    return NextResponse.json({ ok: true, skipped: false, sync: true, log });
  }

  // Respond immediately (<1s) so external schedulers like cron-job.org (30s cap)
  // never mark the run as Failed (timeout), while executing within Vercel's maxDuration.
  after(async () => {
    try {
      await runAutomationPipeline("cron", {
        timeBudgetMs: CRON_TIME_BUDGET_MS,
        llmTimeoutMs: CRON_LLM_TIMEOUT_MS,
      });
    } catch (err) {
      console.error("[Cron Pipeline] Unhandled background error:", err);
    }
  });

  return NextResponse.json({
    ok: true,
    accepted: true,
    skipped: false,
    message: "Pipeline scheduled to run immediately in background.",
  });
}

export async function GET(request: Request) {
  return handleCron(request);
}

export async function POST(request: Request) {
  return handleCron(request);
}
