import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { CH1_EN, CH1_BN, CH2_EN, CH2_BN } from "./physgeo-full-ch1-2.mjs";
import { CH3_EN, CH3_BN, CH4_EN, CH4_BN, CH5_EN, CH5_BN } from "./physgeo-full-ch3-5.mjs";
import { CH6_EN, CH6_BN, CH8_EN, CH8_BN } from "./physgeo-full-ch6-8.mjs";

function readEnvDatabaseUrl() {
  if (process.env.DATABASE_URL?.trim()) return process.env.DATABASE_URL.trim();
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) throw new Error(".env.local not found");
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const m = line.match(/^\s*DATABASE_URL\s*=\s*(.+)\s*$/);
    if (m) return m[1].trim().replace(/^['"]|['"]$/g, "");
  }
  throw new Error("DATABASE_URL not found in .env.local");
}

function buildPoolConfig(raw) {
  let connectionString = raw;
  let needsSsl = false;
  try {
    const parsed = new URL(raw);
    const sslMode = parsed.searchParams.get("sslmode");
    needsSsl =
      sslMode === "require" ||
      sslMode === "verify-full" ||
      sslMode === "verify-ca" ||
      /prisma\.io|neon\.tech|supabase\.co|render\.com|railway\.app/.test(parsed.hostname);
    parsed.searchParams.delete("sslmode");
    connectionString = parsed.toString();
  } catch {
    needsSsl = raw.includes("sslmode=require");
  }
  return {
    connectionString,
    ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
    connectionTimeoutMillis: 30_000,
    idleTimeoutMillis: 10_000,
  };
}

const UPDATES = [
  { id: "ch-physgeo-01", en: CH1_EN, bn: CH1_BN, readMin: 18 },
  { id: "ch-physgeo-02", en: CH2_EN, bn: CH2_BN, readMin: 18 },
  { id: "ch-physgeo-03", en: CH3_EN, bn: CH3_BN, readMin: 16 },
  { id: "ch-physgeo-04", en: CH4_EN, bn: CH4_BN, readMin: 15 },
  { id: "ch-physgeo-05", en: CH5_EN, bn: CH5_BN, readMin: 12 },
  { id: "ch-physgeo-06", en: CH6_EN, bn: CH6_BN, readMin: 20 },
  { id: "ch-physgeo-08", en: CH8_EN, bn: CH8_BN, readMin: 18 },
];

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (const u of UPDATES) {
      const existing = await client.query(
        "SELECT bn_content FROM learning_chapters WHERE id = $1",
        [u.id]
      );
      if (!existing.rows[0]) throw new Error(`Missing chapter ${u.id}`);
      const nextBn = {
        ...(existing.rows[0].bn_content || {}),
        contentHtml: u.bn,
      };
      await client.query(
        `UPDATE learning_chapters
            SET content_html = $2,
                bn_content = $3::jsonb,
                read_time_minutes = $4,
                updated_at = NOW()
          WHERE id = $1`,
        [u.id, u.en, JSON.stringify(nextBn), u.readMin]
      );
      console.log(`Expanded ${u.id}: EN ${u.en.length} chars | BN ${u.bn.length} chars`);
    }
    await client.query("COMMIT");

    const vis = new Set((await client.query("SELECT id FROM learning_visuals")).rows.map((r) => r.id));
    const verify = (
      await client.query(`
        SELECT chapter_number, id,
          length(content_html) AS en_chars,
          length(COALESCE(bn_content->>'contentHtml','')) AS bn_chars,
          jsonb_array_length(quiz) AS en_quiz,
          jsonb_array_length(COALESCE(bn_content->'quiz','[]'::jsonb)) AS bn_quiz,
          content_html,
          bn_content->>'contentHtml' AS bn_html
        FROM learning_chapters
        WHERE module_id = 'mod-geography'
        ORDER BY chapter_number
      `)
    ).rows;

    let missingTokens = 0;
    for (const r of verify) {
      const tokens = [
        ...[...(r.content_html || "").matchAll(/\[\[visual:([^\]]+)\]\]/gi)].map((x) => x[1]),
        ...[...(r.bn_html || "").matchAll(/\[\[visual:([^\]]+)\]\]/gi)].map((x) => x[1]),
      ];
      for (const tk of tokens) {
        if (!vis.has(tk)) {
          console.error("MISSING VISUAL:", r.id, tk);
          missingTokens++;
        }
      }
    }

    console.log("\n=== FULL-DEPTH PHYSICAL GEOGRAPHY IN DB ===");
    console.table(
      verify.map(({ chapter_number, id, en_chars, bn_chars, en_quiz, bn_quiz }) => ({
        ch: chapter_number,
        id,
        en_chars,
        bn_chars,
        en_quiz,
        bn_quiz,
      }))
    );
    console.log("Missing visual tokens:", missingTokens);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
