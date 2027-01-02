import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import {
  CH1_BN_PATCH,
  CH1_BN_METEORS_PATCH,
  CH2_EN_EXTRA,
  CH2_BN_EXTRA,
  CH3_EN_EXTRA,
  CH3_BN_EXTRA,
  CH4_EN_EXTRA,
  CH4_BN_EXTRA,
} from "./physgeo-zero-skip-1-4.mjs";
import {
  CH5_BN_EXTRA,
  CH6_EN_EXTRA,
  CH6_BN_EXTRA,
  CH7_EN_EXTRA,
  CH7_BN_EXTRA,
  CH8_EN_EXTRA,
  CH8_BN_EXTRA,
} from "./physgeo-zero-skip-5-8.mjs";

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

function appendBeforeClose(html, block, marker) {
  if (html.includes(marker)) return html; // idempotent
  const idx = html.lastIndexOf("</div>");
  if (idx === -1) return html + "\n" + block;
  return html.slice(0, idx) + "\n" + block + "\n</div>";
}

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const patches = [
      { id: "ch-physgeo-01", enAdd: "", bnAdd: CH1_BN_PATCH.addHtml + "\n" + CH1_BN_METEORS_PATCH, marker: "জোভিয়ান (Jovian)" },
      { id: "ch-physgeo-02", enAdd: CH2_EN_EXTRA, bnAdd: CH2_BN_EXTRA, marker: "2.4 Full Parallels of Latitude" },
      { id: "ch-physgeo-03", enAdd: CH3_EN_EXTRA, bnAdd: CH3_BN_EXTRA, marker: "Ordovician Period (Missing Row Restoration)" },
      { id: "ch-physgeo-04", enAdd: CH4_EN_EXTRA, bnAdd: CH4_BN_EXTRA, marker: "4.3 Breakup Sequence" },
      { id: "ch-physgeo-05", enAdd: "", bnAdd: CH5_BN_EXTRA, marker: "বয়স অনুযায়ী ভঙ্গিল পর্বত" },
      { id: "ch-physgeo-06", enAdd: CH6_EN_EXTRA, bnAdd: CH6_BN_EXTRA, marker: "6.4 Processes of Erosion by Agent" },
      { id: "ch-physgeo-07", enAdd: CH7_EN_EXTRA, bnAdd: CH7_BN_EXTRA, marker: "PDF Exam Supplements — 7.4 Extremes" },
      { id: "ch-physgeo-08", enAdd: CH8_EN_EXTRA, bnAdd: CH8_BN_EXTRA, marker: "8.1 Water Body Angles" },
    ];

    for (const p of patches) {
      const r = await client.query(
        "SELECT content_html, bn_content FROM learning_chapters WHERE id = $1",
        [p.id]
      );
      if (!r.rows[0]) throw new Error(`Missing ${p.id}`);
      const curEn = r.rows[0].content_html || "";
      const curBnObj = r.rows[0].bn_content || {};
      const curBn = curBnObj.contentHtml || "";

      const nextEn = p.enAdd ? appendBeforeClose(curEn, p.enAdd, p.marker) : curEn;
      const nextBn = p.bnAdd ? appendBeforeClose(curBn, p.bnAdd, p.marker) : curBn;

      await client.query(
        `UPDATE learning_chapters
            SET content_html = $2,
                bn_content = $3::jsonb,
                updated_at = NOW()
          WHERE id = $1`,
        [p.id, nextEn, JSON.stringify({ ...curBnObj, contentHtml: nextBn })]
      );
      console.log(`Updated ${p.id}: EN=${nextEn.length} | BN=${nextBn.length}`);
    }

    await client.query("COMMIT");

    // STRICT PDF KEYWORD COVERAGE AUDIT
    const allRows = (
      await client.query(
        "SELECT id, chapter_number, content_html, bn_content->>'contentHtml' AS bn_html FROM learning_chapters WHERE module_id = 'mod-geography' ORDER BY chapter_number"
      )
    ).rows;
    const byId = Object.fromEntries(allRows.map((r) => [r.id, r]));

    const checks = [
      ["ch-physgeo-01", ["Big Bang", "Chandrasekhar", "LIGO-India", "TRAPPIST-1", "EPIC 211945201b", "WD 1586b", "6,000", "293"], ["জোভিয়ান", "উল্কাবৃষ্টি"]],
      ["ch-physgeo-02", ["Arctic Circle", "Daylight Saving", "86°N", "Bow Shock", "Semidiurnal", "Pororoca", "29.5"], ["সুমেরু", "ডেলাইট", "Bow Shock", "মিশ্র"]],
      ["ch-physgeo-03", ["Ordovician", "Barysphere", "Meghalayan", "Mawmluh", "105°–145°", "Lehmann"], ["অর্ডোভিসিয়ান", "ব্যারিস্ফিয়ার", "হলোসিন"]],
      ["ch-physgeo-04", ["Pangaea", "Panthalassa", "50°S", "7", "Cocos", "Arthur Holmes"], ["যান্ত্রিক", "জৈব", "রাসায়নিক", "টেথিস"]],
      ["ch-physgeo-05", ["Cordillera", "Andes", "Anamudi", "Lacustrine"], ["কর্ডিলেরা", "পেনাইনস"]],
      ["ch-physgeo-06", ["Corrasion", "Plucking", "Deflation", "Pediplanation", "Cotopaxi", "Old Faithful"], ["চিলেশন", "উৎপাটন", "ফিউমারোল", "কোটোপ্যাক্সি"]],
      ["ch-physgeo-07", ["Dalol", "Beaufort", "Ghibli", "Berg Wind", "Haze", "Mare", "Mackerel", "Woolpack", "39 mph", "74 mph"], ["ডালোল", "ঘিবলি", "বার্গ", "Haze", "Mackerel"]],
      ["ch-physgeo-08", ["45°", "135°", "Tsushima", "Cayenne", "284,300", "91.9%", "Equinoctial", "Surge"], ["284,300", "91.9%", "সুশিমা", "সার্জ"]],
    ];

    let fails = 0;
    for (const [id, enTerms, bnTerms] of checks) {
      const en = byId[id].content_html || "";
      const bn = byId[id].bn_html || "";
      for (const term of enTerms) {
        if (!en.toLowerCase().includes(term.toLowerCase())) {
          console.error(`MISSING EN in ${id}: ${term}`);
          fails++;
        }
      }
      for (const term of bnTerms) {
        if (!bn.toLowerCase().includes(term.toLowerCase())) {
          console.error(`MISSING BN in ${id}: ${term}`);
          fails++;
        }
      }
    }

    console.log("\n=== FINAL LENGTHS & ZERO-SKIP AUDIT ===");
    console.table(
      allRows.map((r) => ({
        ch: r.chapter_number,
        id: r.id,
        en_chars: r.content_html.length,
        bn_chars: (r.bn_html || "").length,
      }))
    );
    console.log("Audit failures:", fails);
    if (fails > 0) process.exit(1);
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
