import fs from "node:fs";
import path from "node:path";
import { CHAPTER_01_SHEET_HTML } from "./polity-sheet-ch1.mjs";
import {
  CHAPTER_02_SHEET_HTML,
  CHAPTER_03_SHEET_HTML,
  CHAPTER_04_SHEET_HTML,
  CHAPTER_05_SHEET_HTML,
} from "./polity-sheets-2-to-5.mjs";
import {
  CHAPTER_06_SHEET_HTML,
  CHAPTER_07_SHEET_HTML,
  CHAPTER_08_SHEET_HTML,
  CHAPTER_09_SHEET_HTML,
  CHAPTER_10_SHEET_HTML,
} from "./polity-sheets-6-to-10.mjs";
import {
  CHAPTER_11_SHEET_HTML,
  CHAPTER_12_SHEET_HTML,
  CHAPTER_13_SHEET_HTML,
  CHAPTER_14_SHEET_HTML,
  CHAPTER_15_SHEET_HTML,
} from "./polity-sheets-11-to-15.mjs";
import {
  CHAPTER_16_SHEET_HTML,
  CHAPTER_17_SHEET_HTML,
  CHAPTER_18_SHEET_HTML,
  CHAPTER_19_SHEET_HTML,
  CHAPTER_20_SHEET_HTML,
} from "./polity-sheets-16-to-20.mjs";
import {
  CHAPTER_21_SHEET_HTML,
  CHAPTER_22_SHEET_HTML,
  CHAPTER_23_SHEET_HTML,
  CHAPTER_24_SHEET_HTML,
  CHAPTER_25_SHEET_HTML,
} from "./polity-sheets-21-to-25.mjs";
import {
  CHAPTER_26_SHEET_HTML,
  CHAPTER_27_SHEET_HTML,
  CHAPTER_28_SHEET_HTML,
  CHAPTER_29_SHEET_HTML,
  CHAPTER_30_SHEET_HTML,
} from "./polity-sheets-26-to-30.mjs";

const ROOT = process.cwd();
const NOTES_DIR = path.join(ROOT, "polity-notes");
const QUIZZES_PATH = path.join(ROOT, "scripts", "polity-quizzes.json");
const OUT_FILE = path.join(ROOT, "lib", "learn-polity-pdf.ts");
const MODULE_ID = "mod-indian-polity";
const MODULE_SLUG = "indian-polity-and-constitution";

const CHAPTER_MEDIA = {
  1: {
    introHtml: `<figure class="note-figure"><img src="/learn/polity/polity-ch1-constituent-assembly.jpg" alt="Editorial illustration of the semicircular Central Hall of the Constituent Assembly" loading="lazy" /><figcaption><strong>Figure 1.1 ·</strong> From the Regulating Act of 1773 through Crown Rule to the Constituent Assembly (1946–1949).</figcaption></figure>\n[[visual:polity-timeline-1773-1950]]`,
  },
  3: {
    introHtml: `[[visual:polity-assembly-art]]`,
  },
  6: {
    introHtml: `<figure class="note-figure"><img src="/learn/polity/polity-ch2-preamble-charter.jpg" alt="Editorial illustration representing the Preamble of the Constitution of India" loading="lazy" /><figcaption><strong>Figure 6.1 ·</strong> The Preamble distils the Objectives Resolution moved by Jawaharlal Nehru into the guiding philosophy of the Republic.</figcaption></figure>\n[[visual:polity-preamble-art]]`,
  },
  7: {
    introHtml: `[[visual:polity-union-flow]]`,
  },
  8: {
    introHtml: `[[visual:polity-citizenship-chart]]`,
  },
  9: {
    introHtml: `<figure class="note-figure"><img src="/learn/polity/polity-ch3-fundamental-rights.jpg" alt="Editorial illustration representing Fundamental Rights in the Constitution of India" loading="lazy" /><figcaption><strong>Figure 9.1 ·</strong> Part III (Articles 12–35) guarantees enforceable Fundamental Rights protected by the Supreme Court and High Courts.</figcaption></figure>\n[[visual:polity-rights-art]]`,
    afterHeadingMatch: [
      { re: /Right to Constitutional Remedies/i, html: `[[visual:polity-writs-diagram]]` },
    ],
  },
  10: {
    introHtml: `[[visual:polity-trinity-diagram]]`,
  },
  12: {
    introHtml: `[[visual:polity-amendment-chart]]`,
  },
  14: {
    introHtml: `[[visual:polity-three-lists]]`,
  },
  15: {
    introHtml: `[[visual:polity-emergency-chart]]`,
  },
  16: {
    introHtml: `[[visual:polity-executive-chart]]`,
  },
  20: {
    introHtml: `<figure class="note-figure"><img src="/learn/polity/polity-ch5-supreme-court.jpg" alt="Editorial illustration of the Supreme Court of India" loading="lazy" /><figcaption><strong>Figure 20.1 ·</strong> The Supreme Court of India (Articles 124–147) stands at the apex of India's integrated judicial system.</figcaption></figure>\n[[visual:polity-judiciary-art]]`,
  },
  21: {
    introHtml: `<figure class="note-figure"><img src="/learn/polity/polity-ch4-parliament-houses.jpg" alt="Editorial illustration of the Parliament of India" loading="lazy" /><figcaption><strong>Figure 21.1 ·</strong> The Parliament of India comprises the President, the Rajya Sabha, and the Lok Sabha.</figcaption></figure>\n[[visual:polity-parliament-art]]`,
    afterHeadingMatch: [
      { re: /Legislative Procedure in Parliament/i, html: `[[visual:polity-bill-flow]]` },
    ],
  },
  23: {
    introHtml: `[[visual:polity-bodies-map]]`,
  },
  25: {
    introHtml: `<figure class="note-figure"><img src="/learn/polity/polity-ch6-federal-tiers.jpg" alt="Editorial illustration of India's federal governance tiers" loading="lazy" /><figcaption><strong>Figure 25.1 ·</strong> State governance mirrors the parliamentary structure of the Union across executive, legislative, and judicial organs.</figcaption></figure>`,
  },
};

const CHAPTER_CUSTOM_HTML = {
  1: CHAPTER_01_SHEET_HTML,
  2: CHAPTER_02_SHEET_HTML,
  3: CHAPTER_03_SHEET_HTML,
  4: CHAPTER_04_SHEET_HTML,
  5: CHAPTER_05_SHEET_HTML,
  6: CHAPTER_06_SHEET_HTML,
  7: CHAPTER_07_SHEET_HTML,
  8: CHAPTER_08_SHEET_HTML,
  9: CHAPTER_09_SHEET_HTML,
  10: CHAPTER_10_SHEET_HTML,
  11: CHAPTER_11_SHEET_HTML,
  12: CHAPTER_12_SHEET_HTML,
  13: CHAPTER_13_SHEET_HTML,
  14: CHAPTER_14_SHEET_HTML,
  15: CHAPTER_15_SHEET_HTML,
  16: CHAPTER_16_SHEET_HTML,
  17: CHAPTER_17_SHEET_HTML,
  18: CHAPTER_18_SHEET_HTML,
  19: CHAPTER_19_SHEET_HTML,
  20: CHAPTER_20_SHEET_HTML,
  21: CHAPTER_21_SHEET_HTML,
  22: CHAPTER_22_SHEET_HTML,
  23: CHAPTER_23_SHEET_HTML,
  24: CHAPTER_24_SHEET_HTML,
  25: CHAPTER_25_SHEET_HTML,
  26: CHAPTER_26_SHEET_HTML,
  27: CHAPTER_27_SHEET_HTML,
  28: CHAPTER_28_SHEET_HTML,
  29: CHAPTER_29_SHEET_HTML,
  30: CHAPTER_30_SHEET_HTML,
};

const CHAPTER_SUMMARIES = {
  1: "Regulating Act 1773, Act of Settlement 1781, Pitt's India Act 1784, and the Charter Acts of 1833 and 1853 — how British Parliament began regulating governance in India.",
  2: "The constitutional transformation under the British Crown — from the Government of India Act 1858 and Dyarchy to Provincial Autonomy and the Independence Act of 1947.",
  3: "How the demand for self-rule led to the Cabinet Mission Constituent Assembly, key committees, drafting readings, and commencement of the Republic in 1950.",
  4: "A comprehensive guide to the 16 defining features of the Indian Constitution and the landmark amendments that shaped its modern framework.",
  5: "How India's framers adapted global constitutional practices — from British parliamentary conventions and US judicial review to Irish DPSP and Canadian federalism.",
  6: "The philosophy, legal status, Kesavananda Bharati ruling, 42nd Amendment changes, and core vocabulary of the Preamble to the Constitution.",
  7: "Articles 1 to 4 explained: why India is a Union of States, the difference between Union and Territory of India, and how Parliament alters state boundaries.",
  8: "Constitutional provisions (Articles 5–11), the Citizenship Act 1955, five modes of acquisition, three modes of loss, and Overseas Citizen of India rules.",
  9: "A complete textbook guide to Part III (Articles 12–35): Equality, Freedom, Exploitation, Religion, Cultural Rights, Article 32 writs, and landmark Supreme Court cases.",
  10: "Detailed Article-by-Article coverage of Directive Principles (Articles 36–51), Socialist, Gandhian, and Liberal classifications, and their interplay with Fundamental Rights.",
  11: "The origin, Swaran Singh Committee recommendations, 42nd and 86th Amendments, and all eleven Fundamental Duties under Article 51A.",
  12: "How Article 368 balances rigidity and flexibility across simple majority, special majority, and federal state ratification, plus the Basic Structure Doctrine.",
  13: "Constitutional foundations, seven defining features, rationale for adoption, and merits versus demerits of India's parliamentary system.",
  14: "A clear analytical comparison of India's federal architecture and unitary safeguards — explaining why scholars describe it as quasi-federal.",
  15: "National Emergency (Art. 352), President's Rule (Art. 356), and Financial Emergency (Art. 360): approval, duration, revocation, federal effects, and Fundamental Rights.",
  16: "Election procedure, vote-value formulas, impeachment, executive-legislative-judicial powers, Ordinance (Art. 123), Veto (Art. 111), and Parliamentary Forums.",
  17: "Articles 63–71: election electoral college, qualifications, oath, removal procedure, ex-officio Rajya Sabha duties, and Acting President provisions.",
  18: "Appointment, presidential discretion, cabinet leadership, parliamentary role, and constitutional duties of the Prime Minister under Articles 74, 75, 77, and 78.",
  19: "Strength limits under the 91st Amendment, collective and individual responsibility, three-tier ministerial structure, and key Cabinet Committees.",
  20: "Composition, collegium appointments, removal procedure, independence safeguards, original-writ-appellate-advisory jurisdictions, and advocates before the Supreme Court.",
  21: "An exhaustive study of Parliament: composition, disqualifications, presiding officers, sessions, motions, bills, Joint Sitting, Budget, Cut Motions, Funds, and privileges.",
  22: "Standing versus ad-hoc committees and an exam-focused breakdown of the Estimates Committee, Public Accounts Committee, and Committee on Public Undertakings.",
  23: "Election Commission, UPSC, SPSC, Finance Commission, NCSC, NCST, NCBC, Special Officer for Linguistic Minorities, CAG, Attorney General, and Advocate General.",
  24: "Evolution from Planning Commission and NDC to NITI Aayog, alongside NHRC, SHRC, CIC, SIC, CVC, and CBI — including statutory amendments.",
  25: "The Governor's dual constitutional role, appointment, tenure, pleasure doctrine, and executive, legislative, financial, and pardoning powers.",
  26: "Appointment, collective leadership, Cabinet coordination, relationship with the Governor, and constitutional duties under Articles 163, 164, and 167.",
  27: "High Court organisation, common High Courts, collegium appointments, transfers, writ powers under Article 226, superintendence, and judicial review.",
  28: "Appointments, eligibility, and civil-criminal hierarchy of District Courts, Subordinate Judges, Munsiffs, and Judicial Magistrates.",
  29: "Articles 163, 164, 166, and 167: composition, 91st Amendment cap, collective and individual responsibility, and functioning of the State Council of Ministers.",
  30: "Unicameral and bicameral legislatures, Article 169, composition of Assemblies and Councils, disqualifications, presiding officers, sessions, and quorum.",
};

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripMd(s) {
  return s
    .replace(/<br\s*\/?>/gi, "; ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderInline(raw) {
  const BR_TOKEN = "\u0000BR\u0000";
  const STAR_TOKEN = "\u0000STAR\u0000";
  let s = raw.replace(/<br\s*\/?>/gi, BR_TOKEN);
  s = s.replace(/\\\*/g, STAR_TOKEN);

  const codeSpans = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    codeSpans.push(escapeHtml(code));
    return `\u0000CODE${codeSpans.length - 1}\u0000`;
  });

  const links = [];
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
    let target = href.trim();
    const mdMatch = target.match(/^\.\/(\d{2}-[a-z0-9-]+)\.md$/i);
    if (mdMatch) {
      target = `/learn/${MODULE_SLUG}/${mdMatch[1].replace(/^\d{2}-/, "")}`;
    }
    links.push({ text, target });
    return `\u0000LINK${links.length - 1}\u0000`;
  });

  s = escapeHtml(s);
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  s = s.replace(/\*\*((?:[^*]|\*(?!\*))+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  // Handle any italic left inside a bold span that matched outer **
  s = s.replace(/<strong>([\s\S]*?)<\/strong>/g, (_, inner) =>
    `<strong>${inner.replace(/\*([^*]+)\*/g, "<em>$1</em>")}</strong>`
  );

  s = s.replace(/\u0000LINK(\d+)\u0000/g, (_, idx) => {
    const { text, target } = links[Number(idx)];
    const safeLabel = escapeHtml(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return `<a href="${escapeHtml(target)}">${safeLabel}</a>`;
  });
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => `<code>${codeSpans[Number(idx)]}</code>`);
  s = s.replaceAll(STAR_TOKEN, "*");
  s = s.replaceAll(BR_TOKEN, "<br />");
  return s;
}

function renderLatexFormula(latex) {
  if (latex.includes("Value of Vote of an MLA")) {
    return `<div class="note-topic"><span class="note-kicker">Formula · Value of an MLA's Vote</span><p><strong>Value of Vote of an MLA</strong> = (Total Population of State &divide; Total No. of Elected Members in State LA) &times; (1 &divide; 1000)</p></div>`;
  }
  if (latex.includes("Value of Vote of an MP")) {
    return `<div class="note-topic"><span class="note-kicker">Formula · Value of an MP's Vote</span><p><strong>Value of Vote of an MP</strong> = Total Value of Votes of All MLAs of All States &divide; Total No. of Elected Members of Parliament</p></div>`;
  }
  if (latex.includes("Quota")) {
    return `<div class="note-topic"><span class="note-kicker">Formula · Winning Quota (STV)</span><p><strong>Quota</strong> = [Total No. of Valid Votes Polled &divide; (No. of Posts + 1)] + 1</p></div>`;
  }
  return `<pre><code>${escapeHtml(latex)}</code></pre>`;
}

function isTableRow(line) {
  return /^\|.*\|\s*$/.test(line.trim());
}

function isTableSep(line) {
  return /^\|[\s:-]+(\|[\s:-]+)+\|\s*$/.test(line.trim());
}

function splitTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((c) => c.trim());
}

function parseList(lines, startIdx) {
  const firstMatch = lines[startIdx].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
  const baseIndent = firstMatch[1].length;
  const ordered = /\d+\./.test(firstMatch[2]);
  const tag = ordered ? "ol" : "ul";
  const items = [];
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) break;
    const m = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (m) {
      const indent = m[1].length;
      if (indent < baseIndent) break;
      if (indent > baseIndent) {
        if (items.length === 0) break;
        const nested = parseList(lines, i);
        items[items.length - 1] += `\n${nested.html}`;
        i = nested.nextIdx;
        continue;
      }
      if (/\d+\./.test(m[2]) !== ordered) break;
      items.push(renderInline(m[3].trim()));
      i++;
      continue;
    }
    const leadSpaces = line.match(/^(\s*)/)[1].length;
    if (leadSpaces > baseIndent && items.length > 0) {
      items[items.length - 1] += ` ${renderInline(line.trim())}`;
      i++;
      continue;
    }
    break;
  }

  return {
    html: `<${tag}>\n${items.map((it) => `  <li>${it}</li>`).join("\n")}\n</${tag}>`,
    nextIdx: i,
  };
}

function renderBlocks(lines, media) {
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed === "---") {
      out.push("<hr />");
      i++;
      continue;
    }

    // Custom editorial directive block: :::story|topic|important|memory Title
    const dm = trimmed.match(/^:::(story|topic|important|memory)\s*(.*)$/i);
    if (dm) {
      const kind = dm[1].toLowerCase();
      const kicker = dm[2].trim();
      const innerLines = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") {
        innerLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim() === ":::") i++;
      const innerHtml = renderBlocks(innerLines, null);
      const kickerHtml = kicker
        ? `<span class="note-kicker">${escapeHtml(kicker)}</span>\n`
        : "";
      out.push(`<div class="note-${kind}">\n${kickerHtml}${innerHtml}\n</div>`);
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push(
        `<pre><code${lang ? ` class="language-${escapeHtml(lang)}"` : ""}>${escapeHtml(buf.join("\n"))}</code></pre>`
      );
      continue;
    }

    // Display LaTeX formula
    if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
      out.push(renderLatexFormula(trimmed.slice(2, -2).trim()));
      i++;
      continue;
    }

    // Headings
    const hm = trimmed.match(/^(#{2,4})\s+(.*)$/);
    if (hm) {
      const lvl = hm[1].length;
      const headingText = hm[2]
        .trim()
        .replace(/\s*\(PDF[^)]*\)/gi, "")
        .trim();
      out.push(`<h${lvl}>${renderInline(headingText)}</h${lvl}>`);
      if (lvl === 2 && media?.afterHeadingMatch) {
        for (const rule of media.afterHeadingMatch) {
          if (rule.re.test(headingText)) {
            out.push(rule.html);
          }
        }
      }
      i++;
      continue;
    }

    // Blockquotes
    if (trimmed.startsWith(">")) {
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const joined = bqLines.join("\n").trim();
      const kickerMatch = joined.match(/^\*{1,2}(?:\\?\*)?([^*]+?):?\*{1,2}:?\s*/);
      if (kickerMatch && /Update|Note|Key Limit|Exam Trap|Remember|Important/i.test(kickerMatch[1])) {
        const kicker = stripMd(kickerMatch[1]).replace(/:$/, "");
        const bodyRaw = joined.slice(kickerMatch[0].length);
        const bodyParts = bodyRaw.split("\n").filter((l) => l.trim());
        const hasBullets = bodyParts.some((l) => /^[-*]\s+/.test(l.trim()));
        if (hasBullets) {
          const intro = [];
          const bullets = [];
          for (const bp of bodyParts) {
            if (/^[-*]\s+/.test(bp.trim())) {
              bullets.push(renderInline(bp.trim().replace(/^[-*]\s+/, "")));
            } else {
              intro.push(renderInline(bp.trim()));
            }
          }
          const inner = [
            intro.length ? `<p>${intro.join(" ")}</p>` : "",
            `<ul>${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`,
          ]
            .filter(Boolean)
            .join("\n");
          out.push(`<div class="note-important"><span class="note-kicker">${escapeHtml(kicker)}</span>\n${inner}</div>`);
        } else {
          out.push(
            `<div class="note-important"><span class="note-kicker">${escapeHtml(kicker)}</span><p>${renderInline(bodyParts.join(" "))}</p></div>`
          );
        }
      } else {
        out.push(`<blockquote><p>${renderInline(bqLines.join(" "))}</p></blockquote>`);
      }
      continue;
    }

    // Tables
    if (isTableRow(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      out.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // Lists
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const parsed = parseList(lines, i);
      out.push(parsed.html);
      i = parsed.nextIdx;
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith(":::") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("$$") &&
      lines[i].trim() !== "---" &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) &&
      !(isTableRow(lines[i]) && i + 1 < lines.length && isTableSep(lines[i + 1]))
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    if (pLines.length > 0) {
      out.push(`<p>${renderInline(pLines.join(" "))}</p>`);
    }
  }

  return out.join("\n\n");
}

function markdownToHtml(md, chapterNum) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const media = CHAPTER_MEDIA[chapterNum] || {};

  // Strip leading H1 and any Source metadata blockquote
  let i = 0;
  while (i < lines.length) {
    const t = lines[i].trim();
    if (!t || t.startsWith("# ") || t.startsWith("> **Source:**")) {
      i++;
      continue;
    }
    break;
  }

  const bodyHtml = renderBlocks(lines.slice(i), media);
  if (media.introHtml) {
    // Insert media right after the opening :::story block if present, else at top
    const storyEnd = bodyHtml.indexOf("</div>\n\n");
    if (bodyHtml.startsWith('<div class="note-story">') && storyEnd !== -1) {
      return (
        bodyHtml.slice(0, storyEnd + 6) +
        "\n\n" +
        media.introHtml +
        "\n\n" +
        bodyHtml.slice(storyEnd + 8)
      );
    }
    return `${media.introHtml}\n\n${bodyHtml}`;
  }
  return bodyHtml;
}

function extractKeyTakeaways(md) {
  const takeaways = [];
  let inTakeaways = false;
  for (const line of md.replace(/\r\n/g, "\n").split("\n")) {
    const trimmed = line.trim();
    if (/^##\s+Key Takeaways/i.test(trimmed)) {
      inTakeaways = true;
      continue;
    }
    if (inTakeaways && /^##\s+/.test(trimmed)) break;
    if (inTakeaways && /^[-*]\s+/.test(trimmed)) {
      const cleaned = stripMd(trimmed.replace(/^[-*]\s+/, ""));
      if (cleaned) takeaways.push(cleaned);
    }
  }
  if (takeaways.length > 0) return takeaways.slice(0, 6);

  // Fallback: pick clean informative bullets
  for (const line of md.replace(/\r\n/g, "\n").split("\n")) {
    const trimmed = line.trim();
    if (/^[-*]\s+/.test(trimmed)) {
      const cleaned = stripMd(trimmed.replace(/^[-*]\s+/, ""));
      if (cleaned.length >= 30 && cleaned.length <= 210) {
        takeaways.push(cleaned);
      }
    }
    if (takeaways.length >= 5) break;
  }
  return takeaways;
}

const quizzesByChapter = fs.existsSync(QUIZZES_PATH)
  ? JSON.parse(fs.readFileSync(QUIZZES_PATH, "utf8"))
  : {};

const files = fs
  .readdirSync(NOTES_DIR)
  .filter((f) => /^\d{2}-.*\.md$/.test(f))
  .sort();

if (files.length !== 30) {
  throw new Error(`Expected 30 numbered markdown files in polity-notes/, found ${files.length}`);
}

const forbiddenRe = /\bPDF\b|\bhandwritten\b|\blaxmikanth\b|\bp\.\s*\d+\b|\bpp\.\s*\d+/i;

const chapters = files.map((file, idx) => {
  const num = idx + 1;
  const slug = file.replace(/^\d{2}-/, "").replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
  const titleMatch = raw.match(/^#\s+\d{2}\.\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : slug;

  // Strip explicit ## Key Takeaways section from prose HTML since UI renders it separately
  const proseRaw = raw.replace(/\n##\s+Key Takeaways[\s\S]*$/i, "").trim();
  const contentHtml = CHAPTER_CUSTOM_HTML[num] ?? markdownToHtml(proseRaw, num);
  const wordCount = proseRaw
    .replace(/[#>*|`_:-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const readTimeMinutes = Math.max(4, Math.min(25, Math.ceil(wordCount / 185)));
  const keyTakeaways = extractKeyTakeaways(raw);
  const quiz = Array.isArray(quizzesByChapter[String(num)])
    ? quizzesByChapter[String(num)]
    : [];

  if (contentHtml.includes("$$")) throw new Error(`Raw $$ found in ${file}`);
  if (/\.\/\d{2}-.*\.md/.test(contentHtml)) throw new Error(`Unconverted .md link in ${file}`);
  if (contentHtml.includes("**")) throw new Error(`Leftover ** found in ${file}`);

  const haystack = `${title}\n${CHAPTER_SUMMARIES[num]}\n${contentHtml}\n${keyTakeaways.join(" ")}\n${JSON.stringify(quiz)}`;
  const hit = haystack.match(forbiddenRe);
  if (hit) {
    throw new Error(`Forbidden source reference "${hit[0]}" found in chapter ${num} (${file})`);
  }

  return {
    id: `ch-polity-pdf-${String(num).padStart(2, "0")}`,
    moduleId: MODULE_ID,
    slug,
    chapterNumber: num,
    title,
    summary: CHAPTER_SUMMARIES[num] || title,
    readTimeMinutes,
    sortOrder: num * 10,
    status: "published",
    contentHtml,
    keyTakeaways,
    quiz,
  };
});

const tsOutput = `// AUTO-GENERATED by scripts/build-polity-chapters.mjs
// Re-run: node scripts/build-polity-chapters.mjs
import type { LearningChapter } from "./types";

type SeedChapter = Omit<LearningChapter, "createdAt" | "updatedAt">;

export const POLITY_PDF_CHAPTERS: SeedChapter[] = ${JSON.stringify(chapters, null, 2)};
`;

fs.writeFileSync(OUT_FILE, tsOutput, "utf8");
const totalWords = chapters.reduce(
  (sum, c) =>
    sum +
    c.contentHtml
      .replace(/<[^>]+>/g, " ")
      .split(/\s+/)
      .filter(Boolean).length,
  0
);
const totalQuizzes = chapters.reduce((sum, c) => sum + c.quiz.length, 0);
console.log(`Generated ${OUT_FILE}: ${chapters.length} chapters, ~${totalWords} words, ${totalQuizzes} MCQs.`);
