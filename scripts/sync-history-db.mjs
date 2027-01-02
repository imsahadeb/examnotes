import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function readEnvDatabaseUrl() {
  if (process.env.DATABASE_URL?.trim()) return process.env.DATABASE_URL.trim();
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    throw new Error(".env.local not found and DATABASE_URL not set.");
  }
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
      parsed.hostname.includes("prisma.io") ||
      parsed.hostname.includes("neon.tech") ||
      parsed.hostname.includes("supabase.co") ||
      parsed.hostname.includes("render.com") ||
      parsed.hostname.includes("railway.app");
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
    keepAlive: true,
  };
}

function loadGeneratedChapters() {
  const filePath = path.join(process.cwd(), "lib", "learn-history.ts");
  const content = fs.readFileSync(filePath, "utf8");
  const marker = "export const HISTORY_CHAPTERS: SeedChapter[] = ";
  const start = content.indexOf(marker);
  if (start === -1) throw new Error("Could not find HISTORY_CHAPTERS export.");
  const jsonText = content.slice(start + marker.length).trim().replace(/;\s*$/, "");
  return JSON.parse(jsonText);
}

async function main() {
  const chapters = loadGeneratedChapters();
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(
      `UPDATE learning_modules
       SET planned_chapter_count = 26,
           description = 'Complete Modern Indian History textbook across 26 chapters — Advent of Europeans, Carnatic Wars, Plassey & Buxar, Mysore & Maratha Wars, British Policies, Reforms, Freedom Struggle, Independence, Governor-Generals, and Tribal, Civil & Peasant Uprisings.',
           updated_at = NOW()
       WHERE id = 'mod-modern-history'`
    );
    await client.query(
      `DELETE FROM learning_chapters
       WHERE module_id = 'mod-modern-history'
         AND id NOT LIKE 'ch-history-%'`
    );
    for (const c of chapters) {
      await client.query(
        `INSERT INTO learning_chapters
           (id, module_id, slug, chapter_number, title, summary, content_html, read_time_minutes, key_takeaways, quiz, status, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11,$12)
         ON CONFLICT (id) DO UPDATE SET
           slug = EXCLUDED.slug,
           chapter_number = EXCLUDED.chapter_number,
           title = EXCLUDED.title,
           summary = EXCLUDED.summary,
           content_html = EXCLUDED.content_html,
           read_time_minutes = EXCLUDED.read_time_minutes,
           key_takeaways = EXCLUDED.key_takeaways,
           quiz = EXCLUDED.quiz,
           status = EXCLUDED.status,
           sort_order = EXCLUDED.sort_order,
           updated_at = NOW()`,
        [
          c.id,
          c.moduleId,
          c.slug,
          c.chapterNumber,
          c.title,
          c.summary,
          c.contentHtml,
          c.readTimeMinutes,
          JSON.stringify(c.keyTakeaways),
          JSON.stringify(c.quiz),
          c.status,
          c.sortOrder,
        ]
      );
    }
    await client.query("COMMIT");

    const verify = await client.query(
      `SELECT chapter_number, slug, title
       FROM learning_chapters
       WHERE module_id = 'mod-modern-history'
       ORDER BY sort_order ASC, chapter_number ASC`
    );
    console.log(`Verified Modern History chapters in DB: ${verify.rowCount}`);
    for (const row of verify.rows) {
      console.log(`  ${String(row.chapter_number).padStart(2, "0")}. ${row.title} (${row.slug})`);
    }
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
