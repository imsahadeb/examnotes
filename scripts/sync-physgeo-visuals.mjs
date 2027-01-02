import fs from "node:fs";
import path from "node:path";
import pg from "pg";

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
  return { connectionString, ssl: needsSsl ? { rejectUnauthorized: false } : undefined, connectionTimeoutMillis: 30_000, idleTimeoutMillis: 10_000 };
}

// Ch 1.1: Solar System Order
function svgSolarSystem(bn = false) {
  const t = bn
    ? {
        title: "সূর্য থেকে দূরত্ব অনুসারে ৮টি গ্রহ ও গ্রহাণুপুঞ্জ বলয় (স্কেল অনুযায়ী নয়)",
        inner: "অভ্যন্তরীণ (শিলাময়) গ্রহ",
        outer: "বহিস্থ (গ্যাসীয় / জোভিয়ান) গ্রহ",
        belt: "গ্রহাণুপুঞ্জ বলয়",
        p: ["বুধ", "শুক্র", "পৃথিবী", "মঙ্গল", "বৃহস্পতি", "শনি", "ইউরেনাস", "নেপচুন"],
        sun: "সূর্য",
      }
    : {
        title: "Order of the 8 Planets from the Sun & Asteroid Belt (Not to Scale)",
        inner: "Inner (Terrestrial / Rocky) Planets",
        outer: "Outer (Jovian / Gas Giant) Planets",
        belt: "Asteroid Belt",
        p: ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"],
        sun: "SUN",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" width="760" height="220" role="img">
  <rect width="760" height="220" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="16" y="36" width="728" height="140" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <path d="M 16 42 Q 92 106 16 170 Z" fill="#f59e0b" stroke="#d97706" stroke-width="1.5"/>
  <text x="42" y="110" font-size="12" font-weight="700" fill="#78350f">${t.sun}</text>

  <circle cx="110" cy="102" r="8" fill="#94a3b8"/>
  <text x="110" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">1. ${t.p[0]}</text>

  <circle cx="170" cy="102" r="13" fill="#e5b07a"/>
  <text x="170" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">2. ${t.p[1]}</text>

  <circle cx="235" cy="102" r="14" fill="#2563eb"/>
  <text x="235" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">3. ${t.p[2]}</text>

  <circle cx="298" cy="102" r="10" fill="#dc2626"/>
  <text x="298" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">4. ${t.p[3]}</text>

  <line x1="340" y1="48" x2="340" y2="156" stroke="#64748b" stroke-width="2.2" stroke-dasharray="3 5"/>
  <line x1="348" y1="52" x2="348" y2="152" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="2 7"/>
  <text x="344" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${t.belt}</text>

  <circle cx="420" cy="102" r="28" fill="#c28550"/>
  <text x="420" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">5. ${t.p[4]}</text>

  <ellipse cx="520" cy="102" rx="38" ry="10" fill="none" stroke="#ca8a04" stroke-width="4"/>
  <circle cx="520" cy="102" r="22" fill="#e5c17b"/>
  <text x="520" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">6. ${t.p[5]}</text>

  <circle cx="614" cy="102" r="16" fill="#38bdf8"/>
  <text x="614" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">7. ${t.p[6]}</text>

  <circle cx="692" cy="102" r="15" fill="#1d4ed8"/>
  <text x="692" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">8. ${t.p[7]}</text>

  <line x1="88" y1="164" x2="322" y2="164" stroke="#b91c1c" stroke-width="2"/>
  <text x="205" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">${t.inner}</text>
  <line x1="366" y1="164" x2="722" y2="164" stroke="#1e3a8a" stroke-width="2"/>
  <text x="544" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.outer}</text>
</svg>`;
}

// Ch 1.2: Star Life Cycle & Chandrasekhar Limit
function svgStarLifecycle(bn = false) {
  const t = bn
    ? {
        title: "নক্ষত্রের জীবনচক্র ও চন্দ্রশেখর সীমা (1.44 সৌর ভর)",
        neb: "নীহারিকা (Nebula)",
        proto: "প্রোটোস্টার",
        ms: "প্রধান ধারার নক্ষত্র",
        sunPath: "সূর্য-সদৃশ নক্ষত্র (<1.44 M☉)",
        rg: "লোহিত দানব → শ্বেত বামন → কৃষ্ণ বামন",
        massPath: "ভারী নক্ষত্র (≥10 M☉)",
        rsg: "সুপারজায়ান্ট → সুপারনোভা",
        end1: "নিউট্রন স্টার (1.44–3 M☉)",
        end2: "ব্ল্যাক হোল (>3 M☉)",
        cl: "চন্দ্রশেখর সীমা = 1.44 সৌর ভর (সুব্রহ্মণ্যন চন্দ্রশেখর)",
      }
    : {
        title: "Life Cycle of a Star & Chandrasekhar Limit (1.44 Solar Masses)",
        neb: "Nebula (H + Dust)",
        proto: "Protostar",
        ms: "Main Sequence Star",
        sunPath: "Sun-like Stars (<1.44 M☉)",
        rg: "Red Giant → White Dwarf → Black Dwarf",
        massPath: "Massive Stars (≥10 M☉)",
        rsg: "Red Supergiant → Supernova",
        end1: "Neutron Star (1.44–3 M☉)",
        end2: "Black Hole (>3 M☉)",
        cl: "Chandrasekhar Limit = 1.44 Solar Masses (max stable mass of a White Dwarf)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" width="760" height="220" role="img">
  <rect width="760" height="220" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="16" y="76" width="118" height="44" rx="5" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="75" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">${t.neb}</text>
  <text x="142" y="102" font-size="14" font-weight="700" fill="#b91c1c">→</text>
  <rect x="158" y="76" width="96" height="44" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="206" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${t.proto}</text>
  <text x="262" y="102" font-size="14" font-weight="700" fill="#b91c1c">→</text>
  <rect x="278" y="76" width="128" height="44" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="342" y="102" text-anchor="middle" font-size="10.8" font-weight="700" fill="#92400e">${t.ms}</text>

  <line x1="406" y1="88" x2="438" y2="62" stroke="#1e3a8a" stroke-width="2"/>
  <line x1="406" y1="108" x2="438" y2="138" stroke="#b91c1c" stroke-width="2"/>

  <rect x="440" y="38" width="304" height="50" rx="5" fill="#f0fdf4" stroke="#047857"/>
  <text x="454" y="59" font-size="11" font-weight="700" fill="#047857">${t.sunPath}</text>
  <text x="454" y="77" font-size="10.8" fill="#1e293b">${t.rg}</text>

  <rect x="440" y="104" width="304" height="72" rx="5" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="454" y="124" font-size="11" font-weight="700" fill="#b91c1c">${t.massPath}</text>
  <text x="454" y="142" font-size="10.5" fill="#1e293b">${t.rsg}</text>
  <text x="454" y="162" font-size="10.2" font-weight="700" fill="#1e3a8a">${t.end1}  |  </text>
  <text x="615" y="162" font-size="10.2" font-weight="700" fill="#111827">${t.end2}</text>

  <rect x="16" y="186" width="728" height="24" rx="4" fill="#1e3a8a"/>
  <text x="380" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">${t.cl}</text>
</svg>`;
}

// Ch 2.1: Latitudes Globe
function svgLatitudes(bn = false) {
  const t = bn
    ? {
        title: "পৃথিবীর প্রধান অক্ষরেখাসমূহ (1° অক্ষাংশ ≈ 111 km)",
        np: "উত্তর মেরু (90°N)",
        arc: "সুমেরু বৃত্ত (66½°N)",
        can: "কর্কটক্রান্তি (23½°N)",
        eq: "নিরক্ষরেখা (0° · বৃহৎ বৃত্ত)",
        cap: "মকরক্রান্তি (23½°S)",
        ant: "কুমেরু বৃত্ত (66½°S)",
        sp: "দক্ষিণ মেরু (90°S)",
      }
    : {
        title: "Important Parallels of Latitude (1° Latitude ≈ 111 km)",
        np: "North Pole 90°N",
        arc: "Arctic Circle 66½°N",
        can: "Tropic of Cancer 23½°N",
        eq: "Equator 0° (Great Circle)",
        cap: "Tropic of Capricorn 23½°S",
        ant: "Antarctic Circle 66½°S",
        sp: "South Pole 90°S",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 280" width="760" height="280" role="img">
  <rect width="760" height="280" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <circle cx="290" cy="148" r="108" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
  <ellipse cx="290" cy="148" rx="108" ry="20" fill="none" stroke="#047857" stroke-width="2.6"/>
  <ellipse cx="290" cy="106" rx="99" ry="15" fill="none" stroke="#b91c1c" stroke-width="2"/>
  <ellipse cx="290" cy="190" rx="99" ry="15" fill="none" stroke="#b91c1c" stroke-width="2"/>
  <ellipse cx="290" cy="64" rx="68" ry="10" fill="none" stroke="#1e3a8a" stroke-width="1.5" stroke-dasharray="4 3"/>
  <ellipse cx="290" cy="232" rx="68" ry="10" fill="none" stroke="#1e3a8a" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="290" cy="40" r="4" fill="#111827"/>
  <circle cx="290" cy="256" r="4" fill="#111827"/>

  <line x1="294" y1="40" x2="430" y2="40" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="44" font-size="11.5" font-weight="700" fill="#111827">${t.np}</text>
  <line x1="358" y1="64" x2="430" y2="64" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="68" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.arc}</text>
  <line x1="389" y1="106" x2="430" y2="106" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="110" font-size="11.5" font-weight="700" fill="#b91c1c">${t.can}</text>
  <line x1="398" y1="148" x2="430" y2="148" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="152" font-size="12" font-weight="700" fill="#047857">${t.eq}</text>
  <line x1="389" y1="190" x2="430" y2="190" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="194" font-size="11.5" font-weight="700" fill="#b91c1c">${t.cap}</text>
  <line x1="358" y1="232" x2="430" y2="232" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="236" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.ant}</text>
  <line x1="294" y1="256" x2="430" y2="256" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="438" y="260" font-size="11.5" font-weight="700" fill="#111827">${t.sp}</text>
</svg>`;
}

// Ch 2.2: Seasons, Solstices & IDL Rule
function svgSeasonsIdl(bn = false) {
  const t = bn
    ? {
        title: "ঋতু পরিবর্তন, অয়নান্ত, বিষুব ও আন্তর্জাতিক তারিখ রেখা (IDL)",
        c1: "21 জুন (কর্কট সংক্রান্তি)",
        c1b: "কর্কটক্রান্তি · উ. দীর্ঘতম দিন",
        c2: "22 ডিসেম্বর (মকর সংক্রান্তি)",
        c2b: "মকরক্রান্তি · উ. ক্ষুদ্রতম দিন",
        c3: "21 মার্চ ও 23 সেপ্টেম্বর (বিষুব)",
        c3b: "নিরক্ষরেখা · দিন = রাত সর্বত্র",
        idl: "সময় ও IDL নিয়ম: 15° = 1 ঘণ্টা · 1° = 4 মিনিট · IST = 82.5°E (GMT+5:30)",
        idl2: "পূর্ব→পশ্চিম (আমেরিকা→এশিয়া): ১ দিন যোগ  |  পশ্চিম→পূর্ব (এশিয়া→আমেরিকা): ১ দিন বিয়োগ",
      }
    : {
        title: "Solstices, Equinoxes, Time Calculation & International Date Line (IDL)",
        c1: "21 June (Summer Solstice)",
        c1b: "Sun on Tropic of Cancer · N. Longest Day",
        c2: "22 Dec (Winter Solstice)",
        c2b: "Sun on Tropic of Capricorn · N. Shortest Day",
        c3: "21 Mar & 23 Sep (Equinox)",
        c3b: "Sun on Equator · Day = Night Everywhere",
        idl: "Time Rule: 15° = 1 hr  ·  1° = 4 min  ·  EGA (East Gain Add) / WLS (West Lose Subtract)  ·  IST 82.5°E (+5:30)",
        idl2: "IDL (180°): East→West (America→Asia) = Add 1 Day  |  West→East (Asia→America) = Subtract 1 Day",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 190" width="760" height="190" role="img">
  <rect width="760" height="190" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="16" y="38" width="232" height="66" rx="5" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="132" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">${t.c1}</text>
  <text x="132" y="85" text-anchor="middle" font-size="10.5" fill="#334155">${t.c1b}</text>

  <rect x="264" y="38" width="232" height="66" rx="5" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="380" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">${t.c2}</text>
  <text x="380" y="85" text-anchor="middle" font-size="10.5" fill="#334155">${t.c2b}</text>

  <rect x="512" y="38" width="232" height="66" rx="5" fill="#f0fdf4" stroke="#047857"/>
  <text x="628" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">${t.c3}</text>
  <text x="628" y="85" text-anchor="middle" font-size="10.5" fill="#334155">${t.c3b}</text>

  <rect x="16" y="118" width="728" height="28" rx="4" fill="#1e3a8a"/>
  <text x="380" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">${t.idl}</text>
  <rect x="16" y="152" width="728" height="28" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="380" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">${t.idl2}</text>
</svg>`;
}

// Ch 3.1: Earth's Interior Cutaway + 5 Discontinuities
function svgEarthInterior(bn = false) {
  const t = bn
    ? {
        title: "পৃথিবীর অভ্যন্তরীণ গঠন ও ৫টি বিযুক্তি তল (Discontinuities)",
        crust: "ভূত্বক (SIAL + SIMA · 5–70 km)",
        um: "উর্ধ্ব ম্যান্টল / অ্যাসথেনোস্ফিয়ার (~400 km)",
        lm: "নিম্ন ম্যান্টল / মেসোস্ফিয়ার (400–2,900 km)",
        oc: "বহিঃকেন্দ্রমণ্ডল — তরল NIFE (2,900–5,100 km)",
        ic: "অন্তঃকেন্দ্রমণ্ডল — কঠিন NIFE (5,100–6,370 km)",
        disc: "কনরাড (SIAL/SIMA) · মোহো (ভূত্বক/ম্যান্টল) · রেপেটি · গুটেনবার্গ (2,900 km) · লেহম্যান (5,100 km)",
      }
    : {
        title: "Layers of Earth's Interior & All 5 Discontinuities",
        crust: "Crust — SIAL + SIMA (5–70 km)",
        um: "Upper Mantle / Asthenosphere (to ~400 km)",
        lm: "Lower Mantle / Mesosphere (400–2,900 km)",
        oc: "Outer Core — Liquid NIFE (2,900–5,100 km)",
        ic: "Inner Core — Solid NIFE (5,100–6,370 km)",
        disc: "Conrad (SIAL/SIMA) · Moho (Crust/Mantle) · Repetti · Gutenberg (2,900 km) · Lehmann (5,100 km)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 270" width="760" height="270" role="img">
  <rect width="760" height="270" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <path d="M 80 220 A 185 185 0 0 1 450 220 Z" fill="#475569"/>
  <path d="M 96 220 A 169 169 0 0 1 434 220 Z" fill="#d97706"/>
  <path d="M 130 220 A 135 135 0 0 1 400 220 Z" fill="#ea580c"/>
  <path d="M 178 220 A 87 87 0 0 1 352 220 Z" fill="#b91c1c"/>
  <path d="M 222 220 A 43 43 0 0 1 308 220 Z" fill="#fef08a"/>

  <line x1="265" y1="43" x2="466" y2="54" stroke="#334155" stroke-width="1.2"/>
  <text x="472" y="58" font-size="11.2" font-weight="700" fill="#334155">${t.crust}</text>
  <line x1="340" y1="88" x2="466" y2="94" stroke="#92400e" stroke-width="1.2"/>
  <text x="472" y="98" font-size="11.2" font-weight="700" fill="#92400e">${t.um}</text>
  <line x1="358" y1="130" x2="466" y2="134" stroke="#c2410c" stroke-width="1.2"/>
  <text x="472" y="138" font-size="11.2" font-weight="700" fill="#c2410c">${t.lm}</text>
  <line x1="330" y1="170" x2="466" y2="174" stroke="#b91c1c" stroke-width="1.2"/>
  <text x="472" y="178" font-size="11.2" font-weight="700" fill="#b91c1c">${t.oc}</text>
  <line x1="292" y1="205" x2="466" y2="210" stroke="#854d0e" stroke-width="1.2"/>
  <text x="472" y="214" font-size="11.2" font-weight="700" fill="#854d0e">${t.ic}</text>

  <rect x="16" y="232" width="728" height="28" rx="4" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="380" y="250" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">${t.disc}</text>
</svg>`;
}

// Ch 3.2: Seismic Wave Shadow Zones
function svgShadowZones(bn = false) {
  const t = bn
    ? {
        title: "ভূমিকম্পীয় তরঙ্গের ছায়া অঞ্চল (Shadow Zone: 105°–145°)",
        z1: "0°–105°: P ও S উভয় তরঙ্গ পাওয়া যায়",
        z2: "105°–145°: ছায়া অঞ্চল (কোনো তরঙ্গ নেই!)",
        z3: ">145°: কেবল P-তরঙ্গ (S-তরঙ্গ তরল কেন্দ্রে আটকে যায়)",
        epi: "উপকেন্দ্র (Epicentre)",
      }
    : {
        title: "Earthquake Wave Shadow Zones (S-wave proves liquid Outer Core!)",
        z1: "0°–105°: Both P & S Waves Received",
        z2: "105°–145°: Shadow Zone (NO P or S!)",
        z3: ">145°: P-Waves Only (S blocked by liquid core)",
        epi: "Epicentre (0°)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" width="760" height="220" role="img">
  <rect width="760" height="220" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <circle cx="170" cy="118" r="82" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2"/>
  <circle cx="170" cy="118" r="40" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>
  <circle cx="170" cy="36" r="5" fill="#b91c1c"/>
  <text x="170" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">${t.epi}</text>
  <!-- Shadow wedges -->
  <path d="M 170 118 L 93 145 A 82 82 0 0 0 124 186 Z" fill="#94a3b8" opacity="0.65"/>
  <path d="M 170 118 L 247 145 A 82 82 0 0 1 216 186 Z" fill="#94a3b8" opacity="0.65"/>
  <text x="170" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Liquid Core</text>
  <text x="74" y="140" font-size="9.5" font-weight="700" fill="#334155">105°</text>
  <text x="108" y="198" font-size="9.5" font-weight="700" fill="#334155">145°</text>
  <text x="250" y="140" font-size="9.5" font-weight="700" fill="#334155">105°</text>
  <text x="216" y="198" font-size="9.5" font-weight="700" fill="#334155">145°</text>

  <rect x="296" y="48" width="448" height="40" rx="5" fill="#f0fdf4" stroke="#047857"/>
  <text x="312" y="72" font-size="12" font-weight="700" fill="#047857">${t.z1}</text>
  <rect x="296" y="98" width="448" height="40" rx="5" fill="#f1f5f9" stroke="#64748b"/>
  <text x="312" y="122" font-size="12" font-weight="700" fill="#334155">${t.z2}</text>
  <rect x="296" y="148" width="448" height="40" rx="5" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="312" y="172" font-size="12" font-weight="700" fill="#b91c1c">${t.z3}</text>
</svg>`;
}

// Ch 4.1: Plate Boundaries
function svgPlateBoundaries(bn = false) {
  const t = bn
    ? {
        title: "৩ প্রকার প্লেট সীমান্ত (Plate Boundaries)",
        d: "অপসারী / গঠনমূলক (Divergent)",
        db: "নতুন ভূত্বক তৈরি · মিড-আটলান্টিক রিজ",
        c: "অভিসারী / বিনাশমূলক (Convergent)",
        cb: "পর্বত / খাত · হিমালয়, আন্দিজ",
        tr: "নিরপেক্ষ / ট্রান্সফর্ম (Transform)",
        trb: "পাশাপাশি ঘর্ষণ · সান আন্দ্রেয়াস ফাটল",
      }
    : {
        title: "Three Types of Tectonic Plate Boundaries",
        d: "Divergent (Constructive)",
        db: "New crust forms · Mid-Atlantic Ridge",
        c: "Convergent (Destructive)",
        cb: "Mountains / Trenches · Himalayas, Andes",
        tr: "Transform (Conservative)",
        trb: "Slide past · San Andreas Fault",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 190" width="760" height="190" role="img">
  <rect width="760" height="190" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>

  <rect x="16" y="38" width="232" height="138" rx="6" fill="#f0fdf4" stroke="#047857"/>
  <text x="132" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">${t.d}</text>
  <rect x="34" y="102" width="84" height="28" fill="#cbd5e1" stroke="#334155"/>
  <rect x="146" y="102" width="84" height="28" fill="#cbd5e1" stroke="#334155"/>
  <polygon points="118,130 132,96 146,130" fill="#b91c1c"/>
  <text x="68" y="92" font-size="18" font-weight="700" fill="#047857">←</text>
  <text x="176" y="92" font-size="18" font-weight="700" fill="#047857">→</text>
  <text x="132" y="156" text-anchor="middle" font-size="10.2" fill="#334155">${t.db}</text>

  <rect x="264" y="38" width="232" height="138" rx="6" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="380" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">${t.c}</text>
  <rect x="282" y="106" width="84" height="24" fill="#cbd5e1" stroke="#334155"/>
  <rect x="394" y="106" width="84" height="24" fill="#cbd5e1" stroke="#334155"/>
  <polygon points="354,130 380,76 406,130" fill="#92400e"/>
  <text x="314" y="95" font-size="18" font-weight="700" fill="#b91c1c">→</text>
  <text x="424" y="95" font-size="18" font-weight="700" fill="#b91c1c">←</text>
  <text x="380" y="156" text-anchor="middle" font-size="10.2" fill="#334155">${t.cb}</text>

  <rect x="512" y="38" width="232" height="138" rx="6" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="628" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.tr}</text>
  <rect x="536" y="76" width="184" height="26" fill="#cbd5e1" stroke="#334155"/>
  <rect x="536" y="106" width="184" height="26" fill="#94a3b8" stroke="#334155"/>
  <text x="620" y="94" font-size="16" font-weight="700" fill="#1e3a8a">←</text>
  <text x="620" y="124" font-size="16" font-weight="700" fill="#1e3a8a">→</text>
  <text x="628" y="156" text-anchor="middle" font-size="10.2" fill="#334155">${t.trb}</text>
</svg>`;
}

// Ch 4.2: Rock Conversions
function svgRockCycle(bn = false) {
  const t = bn
    ? {
        title: "শিলাচক্র ও গুরুত্বপূর্ণ রূপান্তর (Exam Quick Chart)",
        ig: "আগ্নেয় শিলা",
        sed: "পাললিক শিলা (75% পৃষ্ঠ)",
        met: "রূপান্তরিত শিলা",
        conv: "শেল → স্লেট  ·  চুনাপাথর → মার্বেল  ·  বেলেপাথর → কোয়ার্টজাইট  ·  গ্রানাইট → নিস  ·  কয়লা → গ্রাফাইট → হীরা",
      }
    : {
        title: "Rock Cycle & Must-Remember Metamorphic Conversions",
        ig: "Igneous (Primary)",
        sed: "Sedimentary (Fossils · 75% Area)",
        met: "Metamorphic (Heat + Pressure)",
        conv: "Shale → Slate  ·  Limestone → Marble  ·  Sandstone → Quartzite  ·  Granite → Gneiss  ·  Coal → Graphite → Diamond",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 155" width="760" height="155" role="img">
  <rect width="760" height="155" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="20" y="42" width="210" height="52" rx="6" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.4"/>
  <text x="125" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">${t.ig}</text>
  <text x="242" y="72" font-size="18" font-weight="700" fill="#1e3a8a">→</text>
  <rect x="275" y="42" width="210" height="52" rx="6" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.4"/>
  <text x="380" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">${t.sed}</text>
  <text x="497" y="72" font-size="18" font-weight="700" fill="#047857">→</text>
  <rect x="530" y="42" width="210" height="52" rx="6" fill="#f0fdf4" stroke="#047857" stroke-width="1.4"/>
  <text x="635" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#047857">${t.met}</text>
  <rect x="20" y="108" width="720" height="34" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="380" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">${t.conv}</text>
</svg>`;
}

// Ch 5: Fold vs Block + Plateaus
function svgMountainsPlateaus(bn = false) {
  const t = bn
    ? {
        title: "ভঙ্গিল পর্বত বনাম স্তূপ পর্বত (Horst/Graben) ও মালভূমি",
        fold: "ভঙ্গিল পর্বত (সংকোচন)",
        foldSub: "উর্ধ্বভঙ্গ / অধোভঙ্গ · হিমালয়, আন্দিজ, আল্পস",
        blk: "স্তূপ পর্বত / Horst ও গ্রস্ত উপত্যকা / Graben",
        blkSub: "ভোজ, ব্ল্যাক ফরেস্ট, রাইন উপত্যকা",
        plat: "মালভূমি (>300 m) ও সমভূমি (≤300 m)",
        platSub: "তিব্বত (অন্তঃপার্বত্য) · দাক্ষিণাত্য (লাভা) · লোয়েস (চীন)",
      }
    : {
        title: "Fold vs. Block Mountains (Horst / Graben) & Major Plateaus",
        fold: "Fold Mountains (Compression)",
        foldSub: "Anticlines & Synclines · Himalayas, Andes, Alps",
        blk: "Block Mountains (Horst) & Rift Valley (Graben)",
        blkSub: "Vosges, Black Forest · Rhine Valley",
        plat: "Plateaus (>300 m) & Plains (≤300 m)",
        platSub: "Tibet (Intermontane) · Deccan (Lava) · Loess (China)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 190" width="760" height="190" role="img">
  <rect width="760" height="190" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="16" y="38" width="232" height="136" rx="6" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="132" y="59" text-anchor="middle" font-size="11.2" font-weight="700" fill="#b91c1c">${t.fold}</text>
  <path d="M 32 124 Q 72 70 112 124 T 192 124 T 232 96" fill="none" stroke="#991b1b" stroke-width="4"/>
  <text x="132" y="156" text-anchor="middle" font-size="10" fill="#334155">${t.foldSub}</text>

  <rect x="264" y="38" width="232" height="136" rx="6" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="380" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">${t.blk}</text>
  <polygon points="282,130 282,82 342,82 342,130" fill="#1e3a8a"/>
  <rect x="342" y="110" width="76" height="20" fill="#93c5fd"/>
  <polygon points="418,130 418,82 478,82 478,130" fill="#1e3a8a"/>
  <text x="312" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Horst</text>
  <text x="380" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">Graben</text>
  <text x="448" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Horst</text>
  <text x="380" y="156" text-anchor="middle" font-size="10" fill="#334155">${t.blkSub}</text>

  <rect x="512" y="38" width="232" height="136" rx="6" fill="#f0fdf4" stroke="#047857"/>
  <text x="628" y="59" text-anchor="middle" font-size="11.2" font-weight="700" fill="#047857">${t.plat}</text>
  <polygon points="528,130 554,84 636,84 662,130" fill="#d97706" opacity="0.8"/>
  <rect x="662" y="118" width="66" height="12" fill="#047857"/>
  <text x="595" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tableland</text>
  <text x="628" y="156" text-anchor="middle" font-size="10" fill="#334155">${t.platSub}</text>
</svg>`;
}

// Ch 6.1: Intrusive Volcanic Landforms
function svgVolcanoIntrusive(bn = false) {
  const t = bn
    ? {
        title: "অন্তঃস্থ আগ্নেয় ভূমিরূপ (Batholith · Laccolith · Sill · Dyke · Lopolith)",
        b: "ব্যাথোলিথ (সর্ববৃহৎ)",
        la: "ল্যাকোলিথ (গম্বুজ)",
        si: "সিল (আনুভূমিক)",
        dy: "ডাইক (উল্লম্ব)",
        lo: "লোপোলিথ (পিরিচ)",
      }
    : {
        title: "Intrusive Igneous Landforms (Solidified Magma Inside Crust)",
        b: "Batholith (Largest)",
        la: "Laccolith (Dome)",
        si: "Sill (Horizontal)",
        dy: "Dyke (Vertical)",
        lo: "Lopolith (Saucer)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 205" width="760" height="205" role="img">
  <rect width="760" height="205" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="20" y="42" width="720" height="142" rx="6" fill="#fef3c7" stroke="#cbd5e1"/>
  <rect x="20" y="42" width="720" height="36" fill="#e2e8f0"/>
  <rect x="20" y="78" width="720" height="32" fill="#cbd5e1"/>
  <!-- Batholith -->
  <path d="M 30 184 Q 150 120 270 184 Z" fill="#b91c1c"/>
  <text x="148" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">${t.b}</text>
  <!-- Laccolith -->
  <path d="M 270 110 Q 325 60 380 110 Z" fill="#dc2626"/>
  <text x="325" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">${t.la}</text>
  <!-- Sill -->
  <rect x="400" y="90" width="115" height="12" fill="#991b1b"/>
  <text x="457" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">${t.si}</text>
  <!-- Dyke -->
  <rect x="546" y="42" width="16" height="120" fill="#7f1d1d"/>
  <text x="568" y="66" font-size="10.5" font-weight="700" fill="#7f1d1d">${t.dy}</text>
  <!-- Lopolith -->
  <path d="M 604 106 Q 666 150 726 106 Q 666 122 604 106 Z" fill="#b91c1c"/>
  <text x="665" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">${t.lo}</text>
</svg>`;
}

// Ch 6.2: Landform Agents Matrix
function svgLandformsMatrix(bn = false) {
  const t = bn
    ? {
        title: "৫টি প্রাকৃতিক শক্তির ক্ষয়জাত ও সঞ্চয়জাত ভূমিরূপ (Master Chart)",
        r: ["নদী (Fluvial)", "ভূগর্ভস্থ জল (Karst)", "হিমবাহ (Glacial)", "বায়ু (Aeolian)", "সমুদ্রতরঙ্গ (Coastal)"],
        e: ["V-উপত্যকা, গিরিখাত, মিয়েন্ডার", "ল্যাপিস, সিঙ্কহোল, গুহা", "সার্ক, হর্ন, U-উপত্যকা, ফিয়র্ড", "মশরুম রক, ইয়ারদাং, ইনসেলবার্গ", "ক্লিফ, খিলান, স্ট্যাক, স্ট্যাম্প"],
        d: ["পলল পাখা, অশ্বক্ষুরাকৃতি হ্রদ, ব-দ্বীপ", "স্ট্যালাকটাইট (ছাদ), স্ট্যালাগমাইট (মেঝে)", "গ্রাবরেখা, ড্রামলিন, এসকার", "বার্খান, সিফ, লোয়েস", "সৈকত, স্পিট, টম্বোলো, লেগুন"],
      }
    : {
        title: "Master Chart: Erosional vs. Depositional Landforms by Agent",
        r: ["Rivers (Fluvial)", "Groundwater (Karst)", "Glaciers", "Wind (Aeolian)", "Waves (Coastal)"],
        e: ["V-valley, Gorge, Canyon, Meanders", "Lapies, Sinkhole, Doline, Caves", "Cirque, Horn, Arête, U-valley, Fjord", "Mushroom rock, Zeugen, Yardang, Inselberg", "Cliff, Cave → Arch → Stack → Stump"],
        d: ["Alluvial fan, Oxbow lake, Delta", "Stalactite (ceiling), Stalagmite (ground)", "Moraines, Drumlins, Eskers, Kames", "Barchan, Seif, Loess, Erg", "Beach, Sand bar, Spit, Tombolo, Lagoon"],
      };
  const colors = ["#1e3a8a", "#047857", "#0369a1", "#b45309", "#b91c1c"];
  const rows = t.r
    .map(
      (label, i) => `
  <rect x="16" y="${42 + i * 36}" width="175" height="30" rx="4" fill="${colors[i]}"/>
  <text x="103" y="${61 + i * 36}" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">${label}</text>
  <rect x="197" y="${42 + i * 36}" width="272" height="30" rx="4" fill="#fef2f2" stroke="#fecaca"/>
  <text x="208" y="${61 + i * 36}" font-size="10.5" fill="#1e293b">${t.e[i]}</text>
  <rect x="475" y="${42 + i * 36}" width="269" height="30" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/>
  <text x="486" y="${61 + i * 36}" font-size="10.5" fill="#1e293b">${t.d[i]}</text>`
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 228" width="760" height="228" role="img">
  <rect width="760" height="228" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  ${rows}
</svg>`;
}

// Ch 8.1: Ocean Floor Profile
function svgOceanFloor(bn = false) {
  const t = bn
    ? {
        title: "সমুদ্রতলদেশের ভূ-প্রকৃতি (Ocean Floor Relief Profile)",
        s1: "মহীসোপান (0–200 m)",
        s2: "মহীঢাল (200–2,000 m)",
        s3: "মহী-উত্থান (2–4 km)",
        s4: "গভীর সমভূমি (>4 km)",
        s5: "সিমাউন্ট",
        s6: "সমুদ্রখাত (6–11 km)",
      }
    : {
        title: "Profile of the Ocean Floor (Shelf → Slope → Rise → Abyssal Plain → Trench)",
        s1: "Continental Shelf (0–200 m)",
        s2: "Slope (200–2,000 m)",
        s3: "Rise (2–4 km)",
        s4: "Abyssal Plain (>4,000 m)",
        s5: "Seamount",
        s6: "Trench (6–11 km)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" width="760" height="220" role="img">
  <rect width="760" height="220" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="16" y="46" width="728" height="154" fill="#dbeafe" stroke="#1e3a8a"/>
  <text x="734" y="61" text-anchor="end" font-size="10" font-weight="700" fill="#1e3a8a">Sea Level (0 m)</text>
  <polygon points="16,200 16,66 150,76 238,142 326,158 435,158 470,96 504,158 588,158 630,192 670,158 744,158 744,200" fill="#92400e"/>
  <text x="82" y="96" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">${t.s1}</text>
  <text x="195" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">${t.s2}</text>
  <text x="292" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#fef08a">${t.s3}</text>
  <text x="382" y="148" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">${t.s4}</text>
  <text x="470" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b91c1c">${t.s5}</text>
  <text x="630" y="180" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">${t.s6}</text>
</svg>`;
}

// Ch 8.2: Cold Currents–Desert Link + Coral Reef Types
function svgOceanCurrents(bn = false) {
  const t = bn
    ? {
        title: "শীতল সমুদ্রস্রোত → মরুভূমি ও প্রবাল প্রাচীরের ধরন",
        left: "শীতল স্রোত ও সংশ্লিষ্ট মরুভূমি (পশ্চিম উপকূল)",
        right: "৩ প্রকার প্রবাল প্রাচীর (Coral Reefs)",
        c: [
          "ক্যালিফোর্নিয়া → মোজাভে ও ক্যালিফোর্নিয়া",
          "হামবোল্ট / পেরু → আটাকামা মরুভূমি",
          "বেঙ্গুয়েলা → নামিব ও কালাহারি",
          "ক্যানারি → সাহারা (পশ্চিম প্রান্ত)",
          "পশ্চিম অস্ট্রেলিয়ান → অস্ট্রেলিয়ান মরুভূমি",
        ],
        r1: "১. প্রান্তীয় (Fringing): মান্নার উপসাগর",
        r2: "২. প্রতিবন্ধক (Barrier): গ্রেট ব্যারিয়ার রিফ (2,600 km)",
        r3: "৩. অ্যাটল (Atoll): লাক্ষাদ্বীপ, মালদ্বীপ",
      }
    : {
        title: "Cold Currents → Desert Link & Types of Coral Reefs",
        left: "Cold Current → West-Coast Desert Formed",
        right: "3 Types of Coral Reefs (23°–29°C · <60 m)",
        c: [
          "California Current → Mojave & California",
          "Humboldt / Peruvian → Atacama Desert",
          "Benguela Current → Namib & Kalahari",
          "Canaries Current → Sahara (W. fringe)",
          "West Australian → W. Australian Desert",
        ],
        r1: "1. Fringing Reef: Gulf of Mannar, Hawaii",
        r2: "2. Barrier Reef: Great Barrier Reef (2,600 km)",
        r3: "3. Atoll (Ring): Lakshadweep, Maldives, Fiji",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" width="760" height="220" role="img">
  <rect width="760" height="220" fill="#ffffff"/>
  <text x="16" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="16" y="38" width="388" height="168" rx="6" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="32" y="60" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.left}</text>
  ${t.c.map((line, i) => `<text x="32" y="${88 + i * 24}" font-size="11" fill="#1e293b">• ${line}</text>`).join("")}

  <rect x="420" y="38" width="324" height="168" rx="6" fill="#f0fdf4" stroke="#047857"/>
  <text x="436" y="60" font-size="11.5" font-weight="700" fill="#047857">${t.right}</text>
  <rect x="436" y="76" width="292" height="34" rx="4" fill="#ffffff" stroke="#86efac"/>
  <text x="448" y="97" font-size="11" font-weight="700" fill="#166534">${t.r1}</text>
  <rect x="436" y="118" width="292" height="34" rx="4" fill="#ffffff" stroke="#86efac"/>
  <text x="448" y="139" font-size="11" font-weight="700" fill="#166534">${t.r2}</text>
  <rect x="436" y="160" width="292" height="34" rx="4" fill="#ffffff" stroke="#86efac"/>
  <text x="448" y="181" font-size="11" font-weight="700" fill="#166534">${t.r3}</text>
</svg>`;
}

export const PHYSGEO_VISUALS = [
  { id: "geo-solar-system-order", title: "Fig 1.1 · Order of Planets from the Sun & Asteroid Belt", caption: "Inner rocky planets (Mercury–Mars) are separated from Outer gas giants (Jupiter–Neptune) by the Asteroid Belt.", bnTitle: "চিত্র ১.১ · সূর্য থেকে গ্রহের ক্রম ও গ্রহাণুপুঞ্জ বলয়", bnCaption: "গ্রহাণুপুঞ্জ বলয় অভ্যন্তরীণ শিলাময় গ্রহ ও বহিস্থ গ্যাসীয় গ্রহকে পৃথক করেছে।", svg: svgSolarSystem(false), bnSvg: svgSolarSystem(true), width: 760, height: 220 },
  { id: "geo-star-lifecycle", title: "Fig 1.2 · Life Cycle of a Star & Chandrasekhar Limit", caption: "Stars below 1.44 solar masses end as White/Black Dwarfs; massive stars collapse via Supernova into Neutron Stars or Black Holes.", bnTitle: "চিত্র ১.২ · নক্ষত্রের জীবনচক্র ও চন্দ্রশেখর সীমা", bnCaption: "১.৪৪ সৌর ভরের কম নক্ষত্র শ্বেত/কৃষ্ণ বামন হয়; ভারী নক্ষত্র সুপারনোভা শেষে নিউট্রন স্টার বা ব্ল্যাক হোল হয়।", svg: svgStarLifecycle(false), bnSvg: svgStarLifecycle(true), width: 760, height: 220 },
  { id: "geo-earth-latitudes", title: "Fig 2.1 · Important Parallels of Latitude", caption: "Only the Equator (0°) is a Great Circle among parallels; 1° latitude ≈ 111 km.", bnTitle: "চিত্র ২.১ · প্রধান অক্ষরেখাসমূহ", bnCaption: "অক্ষরেখাগুলোর মধ্যে কেবল নিরক্ষরেখাই (0°) বৃহৎ বৃত্ত।", svg: svgLatitudes(false), bnSvg: svgLatitudes(true), width: 760, height: 280 },
  { id: "geo-seasons-idl", title: "Fig 2.2 · Solstices, Equinoxes, Time & IDL Rules", caption: "Use EGA (East Gain Add) / WLS (West Lose Subtract); 1° longitude = 4 minutes.", bnTitle: "চিত্র ২.২ · অয়নান্ত, বিষুব, সময় গণনা ও IDL নিয়ম", bnCaption: "১৫° দ্রাঘিমা = ১ ঘণ্টা; ১° = ৪ মিনিট; IST = ৮২.৫°E (+৫:৩০)।", svg: svgSeasonsIdl(false), bnSvg: svgSeasonsIdl(true), width: 760, height: 190 },
  { id: "geo-earth-interior", title: "Fig 3.1 · Earth's Interior Layers & 5 Discontinuities", caption: "Outer core is liquid (generates magnetic field); inner core is solid due to extreme pressure.", bnTitle: "চিত্র ৩.১ · পৃথিবীর অভ্যন্তরীণ স্তর ও ৫টি বিযুক্তি তল", bnCaption: "বহিঃকেন্দ্রমণ্ডল তরল (চৌম্বক ক্ষেত্র তৈরি করে); অন্তঃকেন্দ্রমণ্ডল চরম চাপে কঠিন।", svg: svgEarthInterior(false), bnSvg: svgEarthInterior(true), width: 760, height: 270 },
  { id: "geo-seismic-shadow-zones", title: "Fig 3.2 · Seismic Shadow Zones (105°–145°)", caption: "Absence of S-waves beyond 105° proves Earth has a liquid outer core.", bnTitle: "চিত্র ৩.২ · ভূমিকম্পীয় তরঙ্গের ছায়া অঞ্চল", bnCaption: "১০৫°–এর পর S-তরঙ্গের অনুপস্থিতি তরল বহিঃকেন্দ্রমণ্ডলের প্রমাণ।", svg: svgShadowZones(false), bnSvg: svgShadowZones(true), width: 760, height: 220 },
  { id: "geo-plate-boundaries", title: "Fig 4.1 · Three Types of Plate Boundaries", caption: "Divergent = Mid-Atlantic Ridge; Convergent = Himalayas/Andes; Transform = San Andreas Fault.", bnTitle: "চিত্র ৪.১ · ৩ প্রকার প্লেট সীমান্ত", bnCaption: "অপসারী = নতুন ভূত্বক; অভিসারী = পর্বত/খাত; ট্রান্সফর্ম = পাশাপাশি ঘর্ষণ।", svg: svgPlateBoundaries(false), bnSvg: svgPlateBoundaries(true), width: 760, height: 190 },
  { id: "geo-rock-cycle", title: "Fig 4.2 · Rock Cycle & Metamorphic Conversions", caption: "Remember: Limestone → Marble, Sandstone → Quartzite, Shale → Slate, Granite → Gneiss.", bnTitle: "চিত্র ৪.২ · শিলাচক্র ও রূপান্তর", bnCaption: "চুনাপাথর → মার্বেল, বেলেপাথর → কোয়ার্টজাইট, শেল → স্লেট।", svg: svgRockCycle(false), bnSvg: svgRockCycle(true), width: 760, height: 155 },
  { id: "geo-mountains-plateaus", title: "Fig 5.1 · Fold vs Block Mountains & Plateaus", caption: "Block mountains (Horst) stand opposite rift valleys (Graben).", bnTitle: "চিত্র ৫.১ · ভঙ্গিল ও স্তূপ পর্বত এবং মালভূমি", bnCaption: "হর্স্ট = স্তূপ পর্বত; গ্রাবেন = গ্রস্ত উপত্যকা।", svg: svgMountainsPlateaus(false), bnSvg: svgMountainsPlateaus(true), width: 760, height: 190 },
  { id: "geo-volcano-intrusive", title: "Fig 6.1 · Intrusive Igneous Landforms", caption: "Batholith is the largest intrusive body; Sill runs parallel to strata, Dyke cuts vertically.", bnTitle: "চিত্র ৬.১ · অন্তঃস্থ আগ্নেয় ভূমিরূপ", bnCaption: "সিল আনুভূমিকভাবে ও ডাইক উল্লম্বভাবে জমাট বাঁধে।", svg: svgVolcanoIntrusive(false), bnSvg: svgVolcanoIntrusive(true), width: 760, height: 205 },
  { id: "geo-landforms-matrix", title: "Fig 6.2 · Master Landform Matrix (5 Agents)", caption: "Quick revision of erosional (left) vs depositional (right) landforms.", bnTitle: "চিত্র ৬.২ · ক্ষয়জাত ও সঞ্চয়জাত ভূমিরূপ চার্ট", bnCaption: "৫টি প্রাকৃতিক শক্তির ভূমিরূপের একনজরে তালিকা।", svg: svgLandformsMatrix(false), bnSvg: svgLandformsMatrix(true), width: 760, height: 228 },
  { id: "geo-ocean-floor-profile", title: "Fig 8.1 · Ocean Floor Relief Profile", caption: "Continental shelves hold the world's richest fishing grounds (Grand Bank, Dogger Bank).", bnTitle: "চিত্র ৮.১ · সমুদ্রতলদেশের ভূ-প্রকৃতি", bnCaption: "মহীসোপান বিশ্বের শ্রেষ্ঠ মৎস্যক্ষেত্র।", svg: svgOceanFloor(false), bnSvg: svgOceanFloor(true), width: 760, height: 220 },
  { id: "geo-ocean-currents-summary", title: "Fig 8.2 · Cold Currents–Desert Link & Coral Reefs", caption: "Coral reefs require 23°–29°C warm clear water and are absent off cold-current west coasts.", bnTitle: "চিত্র ৮.২ · শীতল স্রোত–মরুভূমি ও প্রবাল প্রাচীর", bnCaption: "ঠান্ডা স্রোতপ্রবাহিত পশ্চিম উপকূলে প্রবাল প্রাচীর গড়ে ওঠে না।", svg: svgOceanCurrents(false), bnSvg: svgOceanCurrents(true), width: 760, height: 220 },
];

if (import.meta.url === `file://${process.argv[1]}`) {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  try {
    for (const v of PHYSGEO_VISUALS) {
      await pool.query(
        `INSERT INTO learning_visuals (id, title, caption, svg_markup, bn_title, bn_caption, bn_svg_markup, width, height, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW())
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title, caption = EXCLUDED.caption, svg_markup = EXCLUDED.svg_markup,
           bn_title = EXCLUDED.bn_title, bn_caption = EXCLUDED.bn_caption, bn_svg_markup = EXCLUDED.bn_svg_markup,
           width = EXCLUDED.width, height = EXCLUDED.height, updated_at = NOW()`,
        [v.id, v.title, v.caption, v.svg, v.bnTitle, v.bnCaption, v.bnSvg, v.width, v.height]
      );
      console.log("Synced visual:", v.id);
    }
  } finally {
    await pool.end();
  }
}
