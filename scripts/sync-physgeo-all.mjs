import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { PHYSGEO_VISUALS } from "./sync-physgeo-visuals.mjs";
import { CH1, CH2, CH3, CH4 } from "./physgeo-ch1-4.mjs";
import { CH5, CH6, CH8, CH7_QUIZ_EN, CH7_QUIZ_BN } from "./physgeo-ch5-8.mjs";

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

const CHAPTERS = [CH1, CH2, CH3, CH4, CH5, CH6, CH8];

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // 1. Upsert all 13 new EN + BN visuals
    for (const v of PHYSGEO_VISUALS) {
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
    console.log(`Synced ${PHYSGEO_VISUALS.length} visuals.`);

    // 2. Upsert Chapters 1-6 & 8 (EN + BN + 18 MCQs each)
    for (const c of CHAPTERS) {
      await client.query(
        `INSERT INTO learning_chapters
           (id, module_id, slug, chapter_number, title, summary, content_html, read_time_minutes, key_takeaways, quiz, bn_content, status, sort_order, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11::jsonb,'published',$12,NOW())
         ON CONFLICT (id) DO UPDATE SET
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
      console.log(`Synced Ch. ${c.chapterNumber}: ${c.title}`);
    }

    // 3. Upgrade Ch. 7 quiz (both EN and BN) to 18 tagged MCQs (13 PYQ + 5 Practice)
    const ch7Res = await client.query(
      `SELECT bn_content FROM learning_chapters WHERE id = 'ch-physgeo-07'`
    );
    if (ch7Res.rows[0]) {
      const nextBn = {
        ...(ch7Res.rows[0].bn_content || {}),
        quiz: CH7_QUIZ_BN,
      };
      await client.query(
        `UPDATE learning_chapters
            SET quiz = $1::jsonb,
                bn_content = $2::jsonb,
                sort_order = 70,
                updated_at = NOW()
          WHERE id = 'ch-physgeo-07'`,
        [JSON.stringify(CH7_QUIZ_EN), JSON.stringify(nextBn)]
      );
      console.log("Upgraded Ch. 7 quiz (EN + BN) to 18 MCQs (13 PYQ + 5 Practice).");
    }

    // 4. Ensure module metadata matches 8 published chapters
    await client.query(
      `UPDATE learning_modules
          SET planned_chapter_count = 8,
              updated_at = NOW()
        WHERE id = 'mod-geography'`
    );

    await client.query("COMMIT");

    // 5. Full verification
    const verify = await client.query(`
      SELECT
        chapter_number,
        id,
        slug,
        title,
        jsonb_array_length(quiz) AS en_quiz,
        jsonb_array_length(COALESCE(bn_content->'quiz', '[]'::jsonb)) AS bn_quiz,
        (SELECT count(*) FROM jsonb_array_elements(quiz) e WHERE (e->>'isPyq')::boolean = true) AS pyq_cnt,
        (bn_content IS NOT NULL) AS has_bn
      FROM learning_chapters
      WHERE module_id = 'mod-geography'
      ORDER BY sort_order, chapter_number
    `);
    console.log("\n=== PHYSICAL GEOGRAPHY CHAPTERS IN DB ===");
    console.table(verify.rows);

    const visCount = await client.query(
      `SELECT count(*)::int AS total FROM learning_visuals WHERE id LIKE 'geo-%'`
    );
    console.log("Total geo-* EN+BN visuals in DB:", visCount.rows[0].total);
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
