import { NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getAuthSettingsResolved } from "@/lib/learn-progress-db";

export interface OfficialGeminiModel {
  id: string;
  displayName: string;
  description: string;
  inputTokenLimit: number | null;
  outputTokenLimit: number | null;
}

interface GoogleModelRaw {
  name?: string;
  displayName?: string;
  description?: string;
  inputTokenLimit?: number;
  outputTokenLimit?: number;
  supportedGenerationMethods?: string[];
}

interface GoogleModelsResponse {
  models?: GoogleModelRaw[];
  nextPageToken?: string;
  error?: { message?: string; status?: string };
}

export async function GET(req: Request) {
  const denied = await checkAdminAuth(req);
  if (denied) return denied;

  try {
    const settings = await getAuthSettingsResolved();
    const apiKey = (settings.gemini_api_key || "").trim();

    if (!apiKey) {
      return NextResponse.json(
        { error: "Save a Gemini API Key first to load available models." },
        { status: 400 }
      );
    }

    const models: OfficialGeminiModel[] = [];
    const seen = new Set<string>();
    let pageToken = "";
    let pagesFetched = 0;

    while (pagesFetched < 3) {
      const url = new URL("https://generativelanguage.googleapis.com/v1beta/models");
      url.searchParams.set("pageSize", "100");
      if (pageToken) url.searchParams.set("pageToken", pageToken);

      const res = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "x-goog-api-key": apiKey,
        },
        cache: "no-store",
      });

      const data = (await res.json().catch(() => ({}))) as GoogleModelsResponse;
      if (!res.ok) {
        const msg =
          data?.error?.message ||
          `Google API returned HTTP ${res.status}. Check your Gemini API Key.`;
        return NextResponse.json({ error: msg }, { status: 502 });
      }

      for (const m of data.models ?? []) {
        const methods = Array.isArray(m.supportedGenerationMethods)
          ? m.supportedGenerationMethods
          : [];
        if (!methods.includes("generateContent")) continue;

        const id = (m.name || "").trim().replace(/^models\//i, "");
        if (!id || seen.has(id.toLowerCase())) continue;
        seen.add(id.toLowerCase());

        models.push({
          id,
          displayName: (m.displayName || id).trim(),
          description: (m.description || "").trim(),
          inputTokenLimit:
            typeof m.inputTokenLimit === "number" ? m.inputTokenLimit : null,
          outputTokenLimit:
            typeof m.outputTokenLimit === "number" ? m.outputTokenLimit : null,
        });
      }

      pagesFetched += 1;
      if (!data.nextPageToken) break;
      pageToken = data.nextPageToken;
    }

    models.sort((a, b) => a.id.localeCompare(b.id));

    return NextResponse.json(
      { models },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/admin/gemini-models GET]", err);
    return NextResponse.json(
      { error: "Could not reach Google Gemini API." },
      { status: 502 }
    );
  }
}
