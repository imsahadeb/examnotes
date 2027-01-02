import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { INDGEO_VISUALS } from "./sync-indgeo-visuals.mjs";
import { INDGEO_CH1, INDGEO_CH2 } from "./indgeo-ch1-2.mjs";
import { INDGEO_CH3, INDGEO_CH4 } from "./indgeo-ch3-4.mjs";
import { INDGEO_CH5, INDGEO_CH6 } from "./indgeo-ch5-6.mjs";
import { INDGEO_CH7, INDGEO_CH8, INDGEO_CH9 } from "./indgeo-ch7-9.mjs";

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

const CHAPTERS = [
  { data: INDGEO_CH1, expectedH2: 6 },
  { data: INDGEO_CH2, expectedH2: 18 },
  { data: INDGEO_CH3, expectedH2: 7 },
  { data: INDGEO_CH4, expectedH2: 6 },
  { data: INDGEO_CH5, expectedH2: 8 },
  { data: INDGEO_CH6, expectedH2: 4 },
  { data: INDGEO_CH7, expectedH2: 5 },
  { data: INDGEO_CH8, expectedH2: 8 },
  { data: INDGEO_CH9, expectedH2: 4 },
];

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // 1. Ensure mod-indian-geography exists
    const modCheck = await client.query(
      "SELECT id, slug, status FROM learning_modules WHERE id = 'mod-indian-geography'"
    );
    if (!modCheck.rows[0]) {
      throw new Error("mod-indian-geography module not found in learning_modules");
    }

    // 2. Upsert 6 bilingual SVGs
    for (const v of INDGEO_VISUALS) {
      await client.query(
        `INSERT INTO learning_visuals (id, title, caption, svg_markup, bn_title, bn_caption, bn_svg_markup, width, height, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW())
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title,
           caption = EXCLUDED.caption,
           svg_markup = EXCLUDED.svg_markup,
           bn_title = EXCLUDED.bn_title,
           bn_caption = EXCLUDED.bn_caption,
           bn_svg_markup = EXCLUDED.bn_svg_markup,
           width = EXCLUDED.width,
           height = EXCLUDED.height,
           updated_at = NOW()`,
        [v.id, v.title, v.caption, v.svg, v.bnTitle, v.bnCaption, v.bnSvg, v.width, v.height]
      );
    }
    console.log(`Synced ${INDGEO_VISUALS.length} bilingual SVG visuals.`);

    // 3. Upsert all 9 Indian Geography chapters
    for (const { data: c } of CHAPTERS) {
      await client.query(
        `INSERT INTO learning_chapters
           (id, module_id, slug, chapter_number, title, summary, content_html, read_time_minutes, key_takeaways, quiz, bn_content, status, sort_order, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11::jsonb,'published',$12,NOW())
         ON CONFLICT (id) DO UPDATE SET
           module_id = EXCLUDED.module_id,
           slug = EXCLUDED.slug,
           chapter_number = EXCLUDED.chapter_number,
           title = EXCLUDED.title,
           summary = EXCLUDED.summary,
           content_html = EXCLUDED.content_html,
           read_time_minutes = EXCLUDED.read_time_minutes,
           key_takeaways = EXCLUDED.key_takeaways,
           quiz = EXCLUDED.quiz,
           bn_content = EXCLUDED.bn_content,
           status = 'published',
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
          JSON.stringify(c.bnContent),
          c.sortOrder,
        ]
      );
    }

    await client.query("COMMIT");
    console.log(`Committed ${CHAPTERS.length} Indian Geography chapters.`);

    // 4. Full Audit
    let failures = 0;
    let totalPyq = 0;
    let totalPrac = 0;
    let badPyq = 0;
    let missingTokens = 0;

    for (const { data: c, expectedH2 } of CHAPTERS) {
      const row = (
        await pool.query(
          "SELECT status, content_html, key_takeaways, quiz, bn_content FROM learning_chapters WHERE id = $1",
          [c.id]
        )
      ).rows[0];

      const enH2 = [...row.content_html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
        m[1].replace(/<[^>]+>/g, "").trim()
      );
      const bnH2 = [...row.bn_content.contentHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
        m[1].replace(/<[^>]+>/g, "").trim()
      );
      const enUnique = new Set(enH2).size;
      const bnUnique = new Set(bnH2).size;
      const enTok = [...row.content_html.matchAll(/\[\[visual:([^\]]+)\]\]/g)].map((m) => m[1]);
      const bnTok = [...row.bn_content.contentHtml.matchAll(/\[\[visual:([^\]]+)\]\]/g)].map((m) => m[1]);
      const allTok = [...new Set([...enTok, ...bnTok])];

      if (allTok.length > 0) {
        const vr = await pool.query("SELECT id FROM learning_visuals WHERE id = ANY($1)", [allTok]);
        const found = new Set(vr.rows.map((v) => v.id));
        for (const t of allTok) {
          if (!found.has(t)) {
            console.error(`MISSING VISUAL in ${c.id}: ${t}`);
            missingTokens++;
            failures++;
          }
        }
      }

      const pyqs = row.quiz.filter((q) => q.isPyq);
      const pracs = row.quiz.filter((q) => !q.isPyq);
      totalPyq += pyqs.length;
      totalPrac += pracs.length;
      for (const q of pyqs) {
        if (!q.examTag || !q.refUrl) badPyq++;
      }

      const ok =
        row.status === "published" &&
        enH2.length === expectedH2 &&
        enUnique === expectedH2 &&
        bnH2.length === expectedH2 &&
        bnUnique === expectedH2 &&
        row.quiz.length === 18 &&
        row.bn_content.quiz.length === 18 &&
        row.key_takeaways.length === row.bn_content.keyTakeaways.length;

      if (!ok) {
        failures++;
        console.error(`AUDIT FAIL ${c.id}:`, {
          status: row.status,
          enH2: enH2.length,
          enUnique,
          bnH2: bnH2.length,
          bnUnique,
          expectedH2,
          enQ: row.quiz.length,
          bnQ: row.bn_content.quiz.length,
        });
      }

      console.log(
        `Ch ${c.chapterNumber} (${c.id}): EN ${row.content_html.length}c | BN ${row.bn_content.contentHtml.length}c | h2 ${enH2.length}/${bnH2.length} (exp ${expectedH2}) | quiz ${row.quiz.length}/${row.bn_content.quiz.length} | vis [${allTok.join(", ")}]`
      );
    }

    console.log(
      `\nAudit Summary: failures=${failures} | missingTokens=${missingTokens} | totalPyq=${totalPyq} | totalPrac=${totalPrac} | badPyq=${badPyq}`
    );
    if (failures > 0 || badPyq > 0) process.exitCode = 1;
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
