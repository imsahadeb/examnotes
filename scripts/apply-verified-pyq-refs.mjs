import fs from "node:fs";
import path from "node:path";

// Strictly verified Testbook canonical question-answer URLs + exact pyp-title exam/year labels
// Zero guessed years, zero question page numbers, zero fake URLs.
const VERIFIED_REFS = {
  "1": {
    0: {
      examTag: "KEA VAO (2024)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/with-reference-to-the-carnatic-wars-consider-the--6a842f03ab06e38098d75519",
    },
    1: {
      examTag: "BPSC 66th",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-famous-battle-of-wandiwash-in-1760-was-fought--601b89adec3c92a54d455dd6",
    },
    3: {
      examTag: "BSSC Steno (2025)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/which-treaty-brought-an-end-to-the-first-carnatic--6b23db72f53ebf4355e20f0d",
    },
    10: {
      examTag: "UPPSC PCS (2016)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/match-list-i-with-list-ii-and-select-the-correct--607a7699ca2102cd420221ee",
    },
    // Keep remaining as honest Practice MCQ unless verified URL attached
  },
  "2": {
    0: {
      examTag: "Bihar STET (2025)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/in-battle-of-buxar-english-army-was-led-by--6ab112c384679883529cc5cf",
    },
    1: {
      examTag: "SSC MTS (2019)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/battle-of-plassey-was-fought-between-________--5e0dd66c2289fa0cfe73af88",
    },
    4: {
      examTag: "CDS-II (2026)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/consider-the-following-statements-about-the-treaty--6aab9293d10b627c1ce08c7a",
    },
    5: {
      examTag: "SSC CPO (2022)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-battle-of-buxar-was-fought-between-the-forces--6376bd5acd2462edfe8a8115",
    },
    6: {
      examTag: "SSC CPO (2020)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/one-of-the-main-reasons-for-the-defeat-of-nawab-si--5fe6ce6e2500bdaafa737ef2",
    },
    11: {
      examTag: "RRB NTPC CBT-I (2026)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/which-battle-is-regarded-as-the-turning-point-that--69d4d2fd72e8d65848e55e46",
    },
  },
  "3": {
    0: {
      examTag: "Karnataka Police (2020)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/treaty-of-seringapatamwas-signed-at-the-end--60bdc40faa802b1679e81bbe",
    },
    1: {
      examTag: "SSC MTS (2025)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/in-which-year-was-the-treaty-of-salbai-signed-betw--6afc36cf6e0469ab26da39ec",
    },
    3: {
      examTag: "SSC CGL (2019)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/tipu-sultan-and-british-east-india-company-signed--5d4eb885fdb8bb5073d6b8a4",
    },
    8: {
      examTag: "UPSSSC VDO (2023)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-treaty-of-seringpatam-was-signed-between-tipu--65f983e4eaf4d46cf0c39130",
    },
    10: {
      examTag: "Delhi Police HC (2022)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-treaty-of-srirangapatnam-was-signed-in-1792-be--63663f1c4165102d523d8f58",
    },
  },
  "4": {
    0: {
      examTag: "DSSSB Asst. Supt. (2026)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-subsidiary-alliance-was-introduced-by--6a7c71017b7e9580287ecd01",
    },
    1: {
      examTag: "P&H HC Clerk (2026)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/what-was-the-principal-objective-of-the-doctrine-o--6aa8fdc490cb8dc534f2f374",
    },
    3: {
      examTag: "DSSSB PGT (2025)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-doctrine-of-lapse-leading-to-the-e--68d27b85854229a7c7a8e4e5",
    },
    5: {
      examTag: "UPSC Prelims (2023)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/by-which-one-of-the-following-acts-was-the-governo--647309384d164ca5e2edd254",
    },
  },
  "5": {
    0: {
      examTag: "SSC JE (2025)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-nature-of-land-revenue-settlements-introduced--6946bb3d43d82270c0cdfe1e",
    },
    3: {
      examTag: "OSSSC CRE (2025)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/what-was-the-effect-of-the-permanent-settlement-in--6a4e0cc41a51bfc80ecef484",
    },
    4: {
      examTag: "UPSC Prelims (2012)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/with-reference-to-ryotwari-settlement-consider-th--601c40f0284a3aafc44fe5fc",
    },
    8: {
      examTag: "Punjab Police (2026)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/which-system-of-revenue-was-introduced-in-the-nort--6a7450d13357de107bdcfb16",
    },
    9: {
      examTag: "Allahabad HC APS (2021)",
      isPyq: true,
      refUrl: "https://testbook.com/question-answer/the-direct-settlement-between-the-government-and-t--6af185074aec114159161a36",
    },
  },
};

// Update English history-quizzes.json
const enPath = path.join(process.cwd(), "scripts", "history-quizzes.json");
const enData = JSON.parse(fs.readFileSync(enPath, "utf8"));

for (const chKey of Object.keys(enData)) {
  const refs = VERIFIED_REFS[chKey] ?? {};
  enData[chKey] = enData[chKey].map((item, idx) => {
    const clean = { ...item };
    if (refs[idx]) {
      clean.examTag = refs[idx].examTag;
      clean.isPyq = true;
      clean.refUrl = refs[idx].refUrl;
    } else {
      clean.examTag = "Practice MCQ";
      clean.isPyq = false;
      delete clean.refUrl;
    }
    return clean;
  });
}

fs.writeFileSync(enPath, JSON.stringify(enData, null, 2) + "\n", "utf8");
console.log("Updated scripts/history-quizzes.json with verified exam tags + refUrls!");

// Sync the EXACT same verified examTag/isPyq/refUrl metadata onto Bengali HISTORY_BN_QUIZZES
const SLUG_TO_CH = {
  "carnatic-wars-anglo-french-rivalry": "1",
  "company-rule-bengal-plassey-buxar": "2",
  "anglo-mysore-and-anglo-maratha-wars": "3",
  "constitutional-acts-and-expansion-1773-1856": "4",
  "british-policies-princely-states-land-revenue": "5",
};

const bnPath = path.join(process.cwd(), "lib", "learn-history-bn-quizzes.ts");
let bnSrc = fs.readFileSync(bnPath, "utf8");

// Parse out the object cleanly via regex replace per slug block
for (const [slug, chKey] of Object.entries(SLUG_TO_CH)) {
  const refs = VERIFIED_REFS[chKey] ?? {};
  const slugStart = bnSrc.indexOf(`"${slug}": [`);
  if (slugStart === -1) continue;
  const blockEnd = bnSrc.indexOf("\n  ],", slugStart);
  if (blockEnd === -1) continue;
  let block = bnSrc.slice(slugStart, blockEnd);

  let qIdx = 0;
  block = block.replace(/examTag:\s*"[^"]+",\s*\n\s*isPyq:\s*(?:true|false),(?:\s*\n\s*refUrl:\s*"[^"]+",)?/g, () => {
    const r = refs[qIdx++];
    if (r) {
      return `examTag: "${r.examTag}",\n      isPyq: true,\n      refUrl: "${r.refUrl}",`;
    }
    return `examTag: "Practice MCQ",\n      isPyq: false,`;
  });

  bnSrc = bnSrc.slice(0, slugStart) + block + bnSrc.slice(blockEnd);
}

fs.writeFileSync(bnPath, bnSrc, "utf8");
console.log("Updated lib/learn-history-bn-quizzes.ts with verified exam tags + refUrls!");
