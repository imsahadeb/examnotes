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
  return {
    connectionString,
    ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
    connectionTimeoutMillis: 30_000,
    idleTimeoutMillis: 10_000,
  };
}

// ---------------------------------------------------------------------------
// 7.1 — Composition of Dry Air & Greenhouse Effect
// ---------------------------------------------------------------------------
function svgComposition(bn = false) {
  const t = bn
    ? {
        h1: "শুষ্ক বায়ুর গঠন (আয়তন %)",
        n2: "নাইট্রোজেন (N₂)",
        o2: "অক্সিজেন (O₂)",
        ar: "আর্গন (Ar) — নিষ্ক্রিয় গ্যাস",
        co2: "CO₂ (~0.042%) ও অন্যান্য (<0.01%)",
        orderTitle: "১–১১ ক্রম (পরীক্ষায় খুব গুরুত্বপূর্ণ):",
        ghTitle: "গ্রিনহাউস প্রভাব (গড় তাপমাত্রা +15°C)",
        sun: "সূর্য",
        sw: "ক্ষুদ্র তরঙ্গ (আসে)",
        lw: "দীর্ঘ তরঙ্গ (আটকে যায়)",
        earth: "পৃথিবীর পৃষ্ঠ (+15°C)",
        noGh: "গ্রিনহাউস ছাড়া: -18°C",
        atm: "বায়ুমণ্ডল (CO₂ · H₂O · CH₄)",
      }
    : {
        h1: "Composition of Dry Air (% by Volume)",
        n2: "Nitrogen (N₂)",
        o2: "Oxygen (O₂)",
        ar: "Argon (Ar) — 3rd Largest!",
        co2: "CO₂ (~0.042%) & Others (<0.01%)",
        orderTitle: "Exam Order (1 to 11):",
        ghTitle: "Greenhouse Effect (+15°C Avg)",
        sun: "Sun",
        sw: "Short-wave IN",
        lw: "Long-wave TRAPPED",
        earth: "Earth Surface (+15°C)",
        noGh: "Without GH effect: -18°C",
        atm: "Atmosphere (CO₂ · H₂O · CH₄)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 280" width="760" height="280" role="img">
  <rect x="0" y="0" width="760" height="280" fill="#ffffff"/>
  <rect x="12" y="12" width="445" height="256" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="28" y="38" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.h1}</text>

  <text x="28" y="72" font-size="12" font-weight="700" fill="#1e293b">${t.n2}</text>
  <rect x="28" y="80" width="340" height="20" rx="3" fill="#e2e8f0"/>
  <rect x="28" y="80" width="265" height="20" rx="3" fill="#1e3a8a"/>
  <text x="376" y="95" font-size="12" font-weight="700" fill="#1e3a8a">78.084%</text>

  <text x="28" y="122" font-size="12" font-weight="700" fill="#1e293b">${t.o2}</text>
  <rect x="28" y="130" width="340" height="20" rx="3" fill="#e2e8f0"/>
  <rect x="28" y="130" width="71" height="20" rx="3" fill="#047857"/>
  <text x="376" y="145" font-size="12" font-weight="700" fill="#047857">20.946%</text>

  <text x="28" y="172" font-size="12" font-weight="700" fill="#b91c1c">${t.ar}</text>
  <rect x="28" y="180" width="340" height="16" rx="3" fill="#e2e8f0"/>
  <rect x="28" y="180" width="14" height="16" rx="2" fill="#b91c1c"/>
  <text x="376" y="193" font-size="12" font-weight="700" fill="#b91c1c">0.934%</text>

  <text x="28" y="216" font-size="11.5" font-weight="600" fill="#475569">${t.co2}</text>
  <rect x="28" y="223" width="340" height="10" rx="2" fill="#e2e8f0"/>
  <rect x="28" y="223" width="5" height="10" rx="1" fill="#d97706"/>

  <text x="28" y="250" font-size="10.5" font-weight="700" fill="#1e3a8a">${t.orderTitle}</text>
  <text x="28" y="263" font-size="10.5" fill="#334155">1.N₂ › 2.O₂ › 3.Ar › 4.CO₂ › 5.Ne › 6.He › 7.CH₄ › 8.Kr › 9.H₂ › 10.Xe › 11.O₃</text>

  <rect x="472" y="12" width="276" height="256" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="488" y="38" font-size="13" font-weight="700" fill="#92400e">${t.ghTitle}</text>

  <circle cx="520" cy="78" r="20" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
  <text x="520" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">${t.sun}</text>

  <rect x="488" y="122" width="244" height="26" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-dasharray="4 3" stroke-width="1.2"/>
  <text x="610" y="139" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">${t.atm}</text>

  <line x1="538" y1="95" x2="565" y2="205" stroke="#d97706" stroke-width="2.5"/>
  <polygon points="565,208 559,198 570,196" fill="#d97706"/>
  <text x="502" y="178" font-size="10.5" font-weight="700" fill="#92400e">${t.sw}</text>

  <path d="M 635 206 Q 642 178 652 156" fill="none" stroke="#b91c1c" stroke-width="2.5"/>
  <polygon points="654,151 645,159 656,162" fill="#b91c1c"/>
  <path d="M 660 151 Q 674 176 680 202" fill="none" stroke="#b91c1c" stroke-width="2" stroke-dasharray="4 2"/>
  <polygon points="681,206 674,196 685,195" fill="#b91c1c"/>
  <text x="640" y="179" font-size="9.8" font-weight="700" fill="#b91c1c">${t.lw}</text>

  <rect x="488" y="208" width="244" height="28" rx="4" fill="#1e3a8a"/>
  <text x="610" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">${t.earth}</text>
  <rect x="488" y="242" width="244" height="19" rx="3" fill="#fef2f2" stroke="#fecaca"/>
  <text x="610" y="255" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">${t.noGh}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 7.2 — Layers of Atmosphere + Homosphere/Heterosphere + Temp vs Height Curve
// ---------------------------------------------------------------------------
function svgLayers(bn = false) {
  const t = bn
    ? {
        titleLeft: "বায়ুমণ্ডলের ৫টি স্তর (উচ্চতা ও বৈশিষ্ট্য)",
        titleRight: "তাপমাত্রা বনাম উচ্চতা লেখচিত্র",
        exo: "এক্সোস্ফিয়ার (>640 km)",
        exoNote: "কৃত্রিম উপগ্রহ · H₂, He",
        therm: "থার্মোস্ফিয়ার / আয়নোস্ফিয়ার (80–640 km)",
        thermNote: "রেডিও তরঙ্গ, অরোরা, ISS",
        meso: "মেসোস্ফিয়ার (50–80 km)",
        mesoNote: "শীতলতম (-90°C) · উল্কা পোড়ে",
        strat: "স্ট্র্যাটোস্ফিয়ার (13–50 km)",
        stratNote: "ওজোন স্তর (15–35 km) · জেট বিমান",
        trop: "ট্রপোস্ফিয়ার (0–13 km)",
        tropNote: "আবহাওয়া, মেঘ, বৃষ্টি · -6.5°C/km",
        homo: "সমমণ্ডল (0–88 km)",
        hetero: "বিষমমণ্ডল (88–10,000 km)",
        inv: "বিপরীত (↑)",
        norm: "স্বাভাবিক (↓)",
        constLbl: "স্থির (=)",
        tempAxis: "তাপমাত্রা (°C) →",
      }
    : {
        titleLeft: "5 Atmospheric Layers (Altitude & Key Facts)",
        titleRight: "Temperature vs. Height Curve",
        exo: "Exosphere (>640 km)",
        exoNote: "Satellites · merges into space",
        therm: "Thermosphere / Ionosphere (80–640 km)",
        thermNote: "Radio waves · Aurora · ISS",
        meso: "Mesosphere (50–80 km)",
        mesoNote: "Coldest (-90°C) · meteors burn",
        strat: "Stratosphere (13–50 km)",
        stratNote: "Ozone layer (15–35 km) · Jet planes",
        trop: "Troposphere (0–13 km)",
        tropNote: "Weather, clouds, rain · -6.5°C/km",
        homo: "Homosphere (0–88 km)",
        hetero: "Heterosphere (88–10,000 km)",
        inv: "Inversion (↑)",
        norm: "Normal (↓)",
        constLbl: "Constant (=)",
        tempAxis: "Temperature (°C) →",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360" width="760" height="360" role="img">
  <rect x="0" y="0" width="760" height="360" fill="#ffffff"/>
  <text x="16" y="26" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.titleLeft}</text>
  <text x="480" y="26" font-size="13.5" font-weight="700" fill="#b91c1c">${t.titleRight}</text>

  <!-- Layered Stack -->
  <rect x="44" y="42" width="405" height="50" fill="#1e3a8a"/>
  <text x="58" y="65" font-size="12.5" font-weight="700" fill="#ffffff">${t.exo}</text>
  <text x="58" y="81" font-size="10.8" fill="#dbeafe">${t.exoNote}</text>

  <rect x="44" y="92" width="405" height="62" fill="#2563eb"/>
  <text x="58" y="119" font-size="12.5" font-weight="700" fill="#ffffff">${t.therm}</text>
  <text x="58" y="137" font-size="10.8" fill="#eff6ff">${t.thermNote}</text>
  <text x="440" y="103" text-anchor="end" font-size="9.5" font-weight="700" fill="#fef08a">88–10,000 km: N₂/O₂ → O → He → H</text>

  <!-- Mesopause divider -->
  <line x1="44" y1="154" x2="449" y2="154" stroke="#ffffff" stroke-dasharray="6 3" stroke-width="1.5"/>
  <text x="442" y="150" text-anchor="end" font-size="9.5" font-weight="700" fill="#ffffff">Mesopause (~80 km)</text>

  <rect x="44" y="154" width="405" height="56" fill="#60a5fa"/>
  <text x="58" y="179" font-size="12.5" font-weight="700" fill="#0f172a">${t.meso}</text>
  <text x="58" y="196" font-size="10.8" fill="#1e293b">${t.mesoNote}</text>

  <!-- Stratopause divider -->
  <line x1="44" y1="210" x2="449" y2="210" stroke="#ffffff" stroke-dasharray="6 3" stroke-width="1.5"/>
  <text x="442" y="206" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e3a8a">Stratopause (~50 km)</text>

  <rect x="44" y="210" width="405" height="62" fill="#93c5fd"/>
  <rect x="44" y="226" width="405" height="22" fill="#fef08a" opacity="0.45"/>
  <text x="58" y="232" font-size="12.5" font-weight="700" fill="#0f172a">${t.strat}</text>
  <text x="58" y="250" font-size="10.8" fill="#1e3a8a">${t.stratNote}</text>

  <!-- Tropopause divider -->
  <line x1="44" y1="272" x2="449" y2="272" stroke="#1e3a8a" stroke-dasharray="6 3" stroke-width="1.4"/>
  <text x="442" y="268" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e3a8a">Tropopause (~13 km)</text>

  <rect x="44" y="272" width="405" height="60" fill="#dbeafe"/>
  <text x="58" y="299" font-size="12.5" font-weight="700" fill="#0f172a">${t.trop}</text>
  <text x="58" y="317" font-size="10.8" fill="#334155">${t.tropNote}</text>

  <!-- Surface -->
  <rect x="44" y="332" width="405" height="10" fill="#047857"/>

  <!-- Homosphere / Heterosphere vertical brackets -->
  <line x1="28" y1="42" x2="28" y2="152" stroke="#b91c1c" stroke-width="2.5"/>
  <line x1="24" y1="42" x2="36" y2="42" stroke="#b91c1c" stroke-width="2"/>
  <line x1="24" y1="152" x2="36" y2="152" stroke="#b91c1c" stroke-width="2"/>
  <text x="20" y="97" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c" transform="rotate(-90 20 97)">${t.hetero}</text>

  <line x1="28" y1="156" x2="28" y2="332" stroke="#047857" stroke-width="2.5"/>
  <line x1="24" y1="156" x2="36" y2="156" stroke="#047857" stroke-width="2"/>
  <line x1="24" y1="332" x2="36" y2="332" stroke="#047857" stroke-width="2"/>
  <text x="20" y="244" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857" transform="rotate(-90 20 244)">${t.homo}</text>

  <!-- Temperature Curve Plot -->
  <rect x="476" y="42" width="270" height="292" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="504" y1="322" x2="732" y2="322" stroke="#334155" stroke-width="1.4"/>
  <line x1="504" y1="54" x2="504" y2="322" stroke="#334155" stroke-width="1.4"/>
  <!-- Pause dashed guides -->
  <line x1="504" y1="272" x2="732" y2="272" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="504" y1="210" x2="732" y2="210" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="504" y1="154" x2="732" y2="154" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <!-- Temp axis labels -->
  <text x="518" y="336" font-size="9.2" fill="#475569">-90°</text>
  <text x="562" y="336" font-size="9.2" fill="#475569">-50°</text>
  <text x="615" y="336" font-size="9.2" fill="#475569">0°</text>
  <text x="652" y="336" font-size="9.2" fill="#475569">+20°</text>
  <text x="702" y="336" font-size="9.2" fill="#475569">+100°+</text>
  <text x="618" y="352" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">${t.tempAxis}</text>

  <!-- Zig-zag Temperature Line -->
  <polyline points="650,322 558,274 558,266 620,214 620,204 516,158 516,148 708,82" fill="none" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="650" cy="322" r="3.5" fill="#b91c1c"/>
  <circle cx="558" cy="270" r="3.5" fill="#1e3a8a"/>
  <circle cx="620" cy="209" r="3.5" fill="#1e3a8a"/>
  <circle cx="516" cy="153" r="3.5" fill="#1e3a8a"/>
  <circle cx="708" cy="82" r="3.5" fill="#b91c1c"/>

  <!-- Annotations on curve -->
  <text x="618" y="302" font-size="9.5" font-weight="700" fill="#047857">${t.norm}</text>
  <text x="568" y="267" font-size="8.8" font-weight="700" fill="#1e3a8a">Tropopause (${t.constLbl})</text>
  <text x="606" y="242" font-size="9.5" font-weight="700" fill="#b91c1c">${t.inv}</text>
  <text x="628" y="207" font-size="8.8" font-weight="700" fill="#1e3a8a">Stratopause (${t.constLbl})</text>
  <text x="572" y="182" font-size="9.5" font-weight="700" fill="#047857">${t.norm}</text>
  <text x="524" y="148" font-size="8.8" font-weight="700" fill="#1e3a8a">Mesopause (${t.constLbl})</text>
  <text x="626" y="122" font-size="9.5" font-weight="700" fill="#b91c1c">${t.inv}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 7.3 — Earth's Heat Budget (100 Solar Units)
// ---------------------------------------------------------------------------
function svgHeatBudget(bn = false) {
  const t = bn
    ? {
        title: "পৃথিবীর তাপীয় ভারসাম্য / হিট বাজেট (100 সৌর একক)",
        inTitle: "আগত সৌর বিকিরণ = 100 একক",
        refTitle: "প্রতিফলিত (অ্যালবেডো) = 35 একক",
        refDetail: "মেঘ 27 · বায়ু 6 · তুষার/বরফ 2",
        absTitle: "শোষিত = 65 একক",
        absAtm: "বায়ুমণ্ডল: 14",
        absEarth: "পৃথিবীর পৃষ্ঠ: 51",
        outTitle: "নির্গত দীর্ঘ-তরঙ্গ = 65 একক",
        outDirect: "পৃষ্ঠ → মহাকাশ সরাসরি: 17",
        outAtm: "বায়ুমণ্ডল → মহাকাশ: 48",
        eq: "মোট ভারসাম্য: 100 এল = 35 প্রতিফলিত + 65 নির্গত (গড় তাপমাত্রা স্থির)",
      }
    : {
        title: "Earth's Heat Budget (100 Incoming Solar Units)",
        inTitle: "Incoming Solar Radiation = 100 Units",
        refTitle: "Reflected (Earth's Albedo) = 35 Units",
        refDetail: "27 Clouds · 6 Air Scattering · 2 Snow/Ice",
        absTitle: "Absorbed = 65 Units",
        absAtm: "Atmosphere: 14 Units",
        absEarth: "Earth Surface: 51 Units",
        outTitle: "Outgoing Long-Wave = 65 Units",
        outDirect: "Direct to Space: 17",
        outAtm: "Via Atmosphere: 48",
        eq: "Balance: 100 IN  =  35 Albedo Reflected  +  65 Radiated OUT (Zero Net Gain/Loss)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 255" width="760" height="255" role="img">
  <rect x="0" y="0" width="760" height="255" fill="#ffffff"/>
  <text x="16" y="26" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>

  <!-- Incoming Box -->
  <rect x="16" y="46" width="215" height="62" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="123" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">${t.inTitle}</text>
  <text x="123" y="92" text-anchor="middle" font-size="11" fill="#78350f">100% Short-wave Insolation</text>

  <!-- Arrows from incoming -->
  <line x1="231" y1="68" x2="275" y2="68" stroke="#64748b" stroke-width="2.5"/>
  <polygon points="280,68 271,63 271,73" fill="#64748b"/>
  <line x1="123" y1="108" x2="123" y2="132" stroke="#b91c1c" stroke-width="2.5"/>
  <polygon points="123,137 118,128 128,128" fill="#b91c1c"/>

  <!-- Reflected Box -->
  <rect x="282" y="46" width="215" height="62" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
  <text x="389" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${t.refTitle}</text>
  <text x="389" y="92" text-anchor="middle" font-size="10.8" fill="#475569">${t.refDetail}</text>

  <!-- Absorbed Box -->
  <rect x="16" y="138" width="481" height="64" rx="6" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.5"/>
  <text x="256" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">${t.absTitle}</text>
  <rect x="34" y="169" width="206" height="24" rx="4" fill="#dbeafe" stroke="#1e3a8a"/>
  <text x="137" y="185" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e3a8a">${t.absAtm}</text>
  <rect x="260" y="169" width="220" height="24" rx="4" fill="#1e3a8a"/>
  <text x="370" y="185" text-anchor="middle" font-size="11.2" font-weight="700" fill="#ffffff">${t.absEarth}</text>

  <!-- Arrow to Outgoing -->
  <line x1="497" y1="170" x2="532" y2="122" stroke="#b91c1c" stroke-width="2.5"/>
  <polygon points="535,117 526,121 534,127" fill="#b91c1c"/>

  <!-- Outgoing Box -->
  <rect x="536" y="46" width="208" height="156" rx="6" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="640" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">${t.outTitle}</text>
  <rect x="552" y="88" width="176" height="40" rx="4" fill="#ffffff" stroke="#fecaca"/>
  <text x="640" y="112" text-anchor="middle" font-size="11.2" font-weight="700" fill="#991b1b">${t.outDirect}</text>
  <rect x="552" y="138" width="176" height="46" rx="4" fill="#b91c1c"/>
  <text x="640" y="158" text-anchor="middle" font-size="11.2" font-weight="700" fill="#ffffff">${t.outAtm}</text>
  <text x="640" y="174" text-anchor="middle" font-size="9.5" fill="#fee2e2">(14 solar + 34 surface)</text>

  <!-- Bottom Equilibrium Bar -->
  <rect x="16" y="216" width="728" height="28" rx="4" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="380" y="234" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">${t.eq}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 7.5–7.7 — 7 Global Pressure Belts, Tri-Cellular Cells & Planetary Winds
// ---------------------------------------------------------------------------
function svgPressureWinds(bn = false) {
  const t = bn
    ? {
        title: "৭টি চাপ বলয়, ত্রি-কোষীয় সঞ্চালন ও নিয়ত বায়ুপ্রবাহ",
        nph: "মেরু উচ্চচাপ (90°N · তাপীয়)",
        nspl: "উপমেরু নিম্নচাপ (60°–65°N · গতীয়)",
        nsth: "উপক্রান্তীয় উচ্চচাপ (30°–35°N · অশ্ব অক্ষাংশ)",
        eq: "নিরক্ষীয় নিম্নচাপ / ITCZ (0°–5° · ডোলড্রামস)",
        ssth: "উপক্রান্তীয় উচ্চচাপ (30°–35°S · গতীয়)",
        sspl: "উপমেরু নিম্নচাপ (60°–65°S · গতীয়)",
        sph: "মেরু উচ্চচাপ (90°S · তাপীয়)",
        pe: "মেরু পূবালি বায়ু",
        west: "পশ্চিমা বায়ু (40°S গর্জনশীল চল্লিশা)",
        trade: "আয়ন বায়ু (NE / SE)",
        cor: "কোরিওলিস সূত্র (ফেরেলের সূত্র): উত্তর গোলার্ধে ডানদিকে, দক্ষিণ গোলার্ধে বামদিকে বেঁকে যায়।",
      }
    : {
        title: "7 Global Pressure Belts, Tri-Cellular Circulation & Planetary Winds",
        nph: "Polar High (90°N · Thermal)",
        nspl: "Sub-Polar Low (60°–65°N · Dynamic)",
        nsth: "Sub-Tropical High (30°–35°N · Horse Lat.)",
        eq: "Equatorial Low / ITCZ (0°–5° · Doldrums)",
        ssth: "Sub-Tropical High (30°–35°S · Dynamic)",
        sspl: "Sub-Polar Low (60°–65°S · Dynamic)",
        sph: "Polar High (90°S · Thermal)",
        pe: "Polar Easterlies",
        west: "Westerlies (40°S Roaring Forties)",
        trade: "Trade Winds (NE / SE)",
        cor: "Coriolis / Ferrel's Law: Deflects RIGHT in N. Hemisphere & LEFT in S. Hemisphere (0 at Equator, Max at Poles).",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 315" width="760" height="315" role="img">
  <rect x="0" y="0" width="760" height="315" fill="#ffffff"/>
  <text x="16" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>

  <!-- Bands -->
  <rect x="20" y="38" width="520" height="30" fill="#dbeafe" stroke="#1e3a8a" stroke-width="0.9"/>
  <text x="280" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">${t.nph}</text>

  <rect x="20" y="68" width="520" height="36" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.9"/>
  <text x="280" y="90" text-anchor="middle" font-size="10.8" font-weight="600" fill="#334155">↙ ${t.pe} (90° → 60°)</text>

  <rect x="20" y="104" width="520" height="28" fill="#fef2f2" stroke="#b91c1c" stroke-width="0.9"/>
  <text x="280" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">${t.nspl}</text>

  <rect x="20" y="132" width="520" height="36" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.9"/>
  <text x="280" y="154" text-anchor="middle" font-size="10.8" font-weight="600" fill="#047857">↗ SW ${t.west}</text>

  <rect x="20" y="168" width="520" height="26" fill="#dbeafe" stroke="#1e3a8a" stroke-width="0.9"/>
  <text x="280" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">${t.nsth}</text>

  <rect x="20" y="194" width="520" height="24" fill="#fef9c3" stroke="#ca8a04" stroke-width="1"/>
  <text x="280" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">${t.eq}</text>

  <rect x="20" y="218" width="520" height="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.9"/>
  <text x="280" y="234" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">↖ SE ${t.trade}  ·  ${t.ssth}</text>

  <rect x="20" y="242" width="520" height="22" fill="#fef2f2" stroke="#b91c1c" stroke-width="0.9"/>
  <text x="280" y="257" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">${t.sspl}  ·  ${t.sph}</text>

  <!-- Right side: 3 Cells Card -->
  <rect x="556" y="38" width="188" height="226" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="650" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Tri-Cellular Circulation</text>

  <rect x="572" y="72" width="156" height="50" rx="4" fill="#dbeafe" stroke="#1e3a8a"/>
  <text x="650" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Polar Cell (60°–90°)</text>
  <text x="650" y="109" text-anchor="middle" font-size="10" fill="#334155">Thermally Direct</text>

  <rect x="572" y="134" width="156" height="50" rx="4" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="650" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">Ferrel Cell (30°–60°)</text>
  <text x="650" y="171" text-anchor="middle" font-size="10" fill="#334155">Thermally Indirect</text>

  <rect x="572" y="196" width="156" height="52" rx="4" fill="#f0fdf4" stroke="#047857"/>
  <text x="650" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Hadley Cell (0°–30°)</text>
  <text x="650" y="233" text-anchor="middle" font-size="10" fill="#334155">Thermally Direct</text>

  <!-- Bottom Coriolis Strip -->
  <rect x="20" y="276" width="724" height="28" rx="4" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1"/>
  <text x="382" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">${t.cor}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 7.12–7.13 — 10 WMO Cloud Genera & 3 Rainfall Types
// ---------------------------------------------------------------------------
function svgCloudsRainfall(bn = false) {
  const t = bn
    ? {
        title: "১০টি WMO মেঘের শ্রেণিবিভাগ ও ৩ প্রকার বৃষ্টিপাত",
        high: "উচ্চ মেঘ (>6 km · বরফকণা)",
        mid: "মধ্যম মেঘ (2–6 km)",
        low: "নিম্ন মেঘ (0–2 km)",
        rainTitle: "৩ প্রকার বৃষ্টিপাত (Isohyets = সমবর্ষণ রেখা)",
        r1: "১. পরিচলন বৃষ্টিপাত",
        r1sub: "নিরক্ষীয় '৪টার বৃষ্টি'",
        r2: "২. শৈলোৎক্ষেপ বৃষ্টিপাত",
        r2sub: "প্রতিবাত ঢাল ↑ · অনুবাত শুষ্ক",
        r3: "৩. ঘূর্ণিঝড় / সীমান্ত বৃষ্টি",
        r3sub: "উষ্ণ ও শীতল বাতাসের মিলন",
      }
    : {
        title: "10 WMO Cloud Genera (by Altitude) & 3 Rainfall Types",
        high: "HIGH CLOUDS (>6 km · Ice Crystals)",
        mid: "MIDDLE CLOUDS (2–6 km)",
        low: "LOW CLOUDS (0–2 km)",
        rainTitle: "3 Rainfall Types (Isohyets = Equal Rainfall Lines)",
        r1: "1. Convectional",
        r1sub: "Equatorial '4 PM rain'",
        r2: "2. Orographic (Relief)",
        r2sub: "Windward wet · Leeward dry",
        r3: "3. Cyclonic / Frontal",
        r3sub: "Warm meets Cold air mass",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 270" width="760" height="270" role="img">
  <rect x="0" y="0" width="760" height="270" fill="#ffffff"/>
  <text x="16" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>

  <!-- Left: Altitude bands -->
  <rect x="16" y="38" width="446" height="60" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="28" y="56" font-size="10.2" font-weight="700" fill="#1e3a8a">${t.high}</text>
  <text x="28" y="76" font-size="11" fill="#1e293b">• Cirrus (Ci) · Cirrocumulus (Cc) · Cirrostratus (Cs — Sun/Moon Halo)</text>

  <rect x="16" y="106" width="446" height="58" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="28" y="124" font-size="10.2" font-weight="700" fill="#334155">${t.mid}</text>
  <text x="28" y="144" font-size="11" fill="#1e293b">• Altocumulus (Ac · woolly) · Altostratus (As · grey-blue sheet)</text>

  <rect x="16" y="172" width="446" height="64" rx="4" fill="#fef2f2" stroke="#fecaca"/>
  <text x="28" y="190" font-size="10.2" font-weight="700" fill="#b91c1c">${t.low}</text>
  <text x="28" y="209" font-size="11" fill="#1e293b">• Stratus (St) · Stratocumulus (Sc) · Nimbostratus (Ns — steady rain)</text>
  <text x="28" y="226" font-size="10.5" font-weight="700" fill="#991b1b">Vertical: Cumulus (fair) · Cumulonimbus (Cb — thunder/hail/tornado)</text>

  <!-- Right: 3 Rainfall Types -->
  <rect x="478" y="38" width="266" height="198" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="611" y="59" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e3a8a">${t.rainTitle}</text>

  <rect x="494" y="72" width="234" height="44" rx="4" fill="#dbeafe" stroke="#1e3a8a"/>
  <text x="506" y="92" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.r1}</text>
  <text x="506" y="107" font-size="10" fill="#334155">${t.r1sub}</text>

  <rect x="494" y="126" width="234" height="46" rx="4" fill="#f0fdf4" stroke="#047857"/>
  <text x="506" y="146" font-size="11.5" font-weight="700" fill="#047857">${t.r2}</text>
  <text x="506" y="162" font-size="10" fill="#334155">${t.r2sub}</text>

  <rect x="494" y="182" width="234" height="44" rx="4" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="506" y="202" font-size="11.5" font-weight="700" fill="#b91c1c">${t.r3}</text>
  <text x="506" y="217" font-size="10" fill="#334155">${t.r3sub}</text>

  <text x="380" y="256" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Prefix Decoder: Cirro = High · Alto = Mid · Strato = Layered · Cumulo = Puffy · Nimbo = Rain</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 7.14–7.15 — Fronts & Tropical vs Temperate Cyclones
// ---------------------------------------------------------------------------
function svgFrontsCyclones(bn = false) {
  const t = bn
    ? {
        title: "আবহাওয়া সীমান্ত (Fronts) ও ঘূর্ণিঝড়ের ঘূর্ণন নিয়ম",
        wf: "উষ্ণ সীমান্ত (Warm Front): মৃদু বৃষ্টি",
        cf: "শীতল সীমান্ত (Cold Front): বজ্রঝড় ও বৃষ্টি",
        trop: "ক্রান্তীয় ঘূর্ণিঝড় (5°–25°)",
        tropD: "উষ্ণ সমুদ্র (>27°C) · চক্ষু (Eye) · পূর্ব → পশ্চিম",
        temp: "নাতিশীতোষ্ণ ঘূর্ণিঝড় (35°–65°)",
        tempD: "মেরু সীমান্ত · উষ্ণ ও শীতল ফ্রন্ট · পশ্চিম → পূর্ব",
        spin: "উত্তর গোলার্ধ: ঘূর্ণিঝড় = ঘড়ির কাঁটার বিপরীত (নিম্নচাপ) · প্রতিচক্রবাত = ঘড়ির কাঁটার দিকে (উচ্চচাপ)",
      }
    : {
        title: "Weather Fronts & Cyclone Comparison (Spin Rule)",
        wf: "Warm Front: Gentle glide → As/Ns steady rain",
        cf: "Cold Front: Steep wedge → Cb squall & sharp drop",
        trop: "Tropical Cyclone (5°–25°)",
        tropD: "Warm ocean (>27°C) · Calm Eye · NO fronts · E → W",
        temp: "Temperate Cyclone (35°–65°)",
        tempD: "Polar Front · Warm & Cold fronts · No eye · W → E",
        spin: "N. Hemisphere: Cyclone = Anti-Clockwise (LOW)  |  Anticyclone = Clockwise (HIGH)  (S.H. = Opposite)",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 235" width="760" height="235" role="img">
  <rect x="0" y="0" width="760" height="235" fill="#ffffff"/>
  <text x="16" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>

  <!-- Warm Front -->
  <rect x="16" y="38" width="356" height="68" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
  <polygon points="36,96 290,96 290,58" fill="#dbeafe" opacity="0.85"/>
  <line x1="36" y1="96" x2="290" y2="58" stroke="#b91c1c" stroke-width="2.5"/>
  <text x="30" y="54" font-size="11" font-weight="700" fill="#b91c1c">${t.wf}</text>
  <text x="210" y="88" font-size="10" font-weight="700" fill="#1e3a8a">Cold Air</text>

  <!-- Cold Front -->
  <rect x="388" y="38" width="356" height="68" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
  <polygon points="408,96 540,96 470,54" fill="#1e3a8a" opacity="0.22"/>
  <line x1="540" y1="96" x2="470" y2="54" stroke="#1e3a8a" stroke-width="2.5"/>
  <text x="404" y="54" font-size="11" font-weight="700" fill="#1e3a8a">${t.cf}</text>
  <text x="580" y="82" font-size="10" font-weight="700" fill="#b91c1c">Warm Air ↑</text>

  <!-- Tropical vs Temperate Cards -->
  <rect x="16" y="120" width="356" height="64" rx="5" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
  <text x="32" y="143" font-size="12" font-weight="700" fill="#92400e">${t.trop}</text>
  <text x="32" y="164" font-size="10.8" fill="#475569">${t.tropD}</text>

  <rect x="388" y="120" width="356" height="64" rx="5" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
  <text x="404" y="143" font-size="12" font-weight="700" fill="#166534">${t.temp}</text>
  <text x="404" y="164" font-size="10.8" fill="#475569">${t.tempD}</text>

  <!-- Bottom Spin Rule -->
  <rect x="16" y="196" width="728" height="28" rx="4" fill="#1e3a8a"/>
  <text x="380" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">${t.spin}</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 7.16 — Regional Cyclone Names & Temperate Cyclone Life Cycle
// ---------------------------------------------------------------------------
function svgCycloneNames(bn = false) {
  const t = bn
    ? {
        title: "বিভিন্ন অঞ্চলে ঘূর্ণিঝড়ের নাম ও জীবনচক্র (Bjerknes তত্ত্ব)",
        r1: "হারিকেন (Hurricane)",
        r1b: "আটলান্টিক, ক্যারিবিয়ান, পূর্ব প্রশান্ত",
        r2: "টাইফুন (Typhoon)",
        r2b: "পশ্চিম প্রশান্ত ও চীন সাগর",
        r3: "সাইক্লোন (Cyclone)",
        r3b: "ভারত মহাসাগর / বঙ্গোপসাগর",
        r4: "উইলি-উইলি (Willy-Willy)",
        r4b: "উত্তর-পশ্চিম অস্ট্রেলিয়া",
        r5: "বাগুইও / তাইফু",
        r5b: "ফিলিপাইন / জাপান",
        lc: "নাতিশীতোষ্ণ ঘূর্ণিঝড়ের জীবনচক্র (৫টি ধাপ):",
      }
    : {
        title: "Regional Tropical Cyclone Names & Temperate Cyclone Life Cycle",
        r1: "Hurricane",
        r1b: "Atlantic, Caribbean & E. Pacific",
        r2: "Typhoon",
        r2b: "W. Pacific & South China Sea",
        r3: "Cyclone",
        r3b: "Indian Ocean & Bay of Bengal",
        r4: "Willy-Willy",
        r4b: "North-West Australia",
        r5: "Baguio / Taifu",
        r5b: "Philippines / Japan",
        lc: "Temperate Cyclone Life Cycle (Bjerknes Polar Front Theory):",
      };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 205" width="760" height="205" role="img">
  <rect x="0" y="0" width="760" height="205" fill="#ffffff"/>
  <text x="16" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>

  <g font-family="system-ui, sans-serif">
    <rect x="16" y="42" width="138" height="62" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="85" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">${t.r1}</text>
    <text x="85" y="86" text-anchor="middle" font-size="9.5" fill="#475569">${t.r1b}</text>

    <rect x="164" y="42" width="138" height="62" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="233" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">${t.r2}</text>
    <text x="233" y="86" text-anchor="middle" font-size="9.5" fill="#475569">${t.r2b}</text>

    <rect x="312" y="42" width="138" height="62" rx="5" fill="#f0fdf4" stroke="#86efac"/>
    <text x="381" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">${t.r3}</text>
    <text x="381" y="86" text-anchor="middle" font-size="9.5" fill="#475569">${t.r3b}</text>

    <rect x="460" y="42" width="138" height="62" rx="5" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="529" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">${t.r4}</text>
    <text x="529" y="86" text-anchor="middle" font-size="9.5" fill="#475569">${t.r4b}</text>

    <rect x="608" y="42" width="136" height="62" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="676" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${t.r5}</text>
    <text x="676" y="86" text-anchor="middle" font-size="9.5" fill="#475569">${t.r5b}</text>
  </g>

  <text x="16" y="130" font-size="11.5" font-weight="700" fill="#1e3a8a">${t.lc}</text>
  <rect x="16" y="140" width="128" height="44" rx="4" fill="#f8fafc" stroke="#1e3a8a"/>
  <text x="80" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">1. Stationary Front</text>
  <text x="152" y="166" font-size="14" font-weight="700" fill="#b91c1c">→</text>

  <rect x="166" y="140" width="128" height="44" rx="4" fill="#f8fafc" stroke="#1e3a8a"/>
  <text x="230" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">2. Incipient Wave</text>
  <text x="302" y="166" font-size="14" font-weight="700" fill="#b91c1c">→</text>

  <rect x="316" y="140" width="128" height="44" rx="4" fill="#eff6ff" stroke="#1e3a8a"/>
  <text x="380" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">3. Mature Stage</text>
  <text x="452" y="166" font-size="14" font-weight="700" fill="#b91c1c">→</text>

  <rect x="466" y="140" width="128" height="44" rx="4" fill="#fef2f2" stroke="#b91c1c"/>
  <text x="530" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">4. Occlusion</text>
  <text x="602" y="166" font-size="14" font-weight="700" fill="#b91c1c">→</text>

  <rect x="616" y="140" width="128" height="44" rx="4" fill="#f1f5f9" stroke="#64748b"/>
  <text x="680" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">5. Dissipation</text>
</svg>`;
}

const VISUALS = [
  {
    id: "geo-atmosphere-composition",
    title: "Fig 7.1 · Composition of Dry Air & Greenhouse Effect",
    caption: "Exam trap: Argon (0.934%) is the 3rd most abundant gas — over 20× more abundant than CO₂ (~0.042%).",
    bnTitle: "চিত্র ৭.১ · শুষ্ক বায়ুর গঠন ও গ্রিনহাউস প্রভাব",
    bnCaption: "পরীক্ষার ফাঁদ: আর্গন (0.934%) ৩য় বৃহত্তম গ্যাস — CO₂ (~0.042%)-এর চেয়ে অনেক বেশি।",
    svg: svgComposition(false),
    bnSvg: svgComposition(true),
    width: 760,
    height: 280,
  },
  {
    id: "geo-atmosphere-layers",
    title: "Fig 7.2 · Layers of the Atmosphere, Homosphere/Heterosphere & Temperature Curve",
    caption: "Normal lapse (↓): Troposphere & Mesosphere. Temperature inversion (↑): Stratosphere & Thermosphere. Constant (=): Tropopause, Stratopause, Mesopause.",
    bnTitle: "চিত্র ৭.২ · বায়ুমণ্ডলের স্তর, সমমণ্ডল/বিষমমণ্ডল ও তাপমাত্রা লেখচিত্র",
    bnCaption: "স্বাভাবিক হ্রাস (↓): ট্রপোস্ফিয়ার ও মেসোস্ফিয়ার। তাপমাত্রা বৃদ্ধি (↑): স্ট্র্যাটোস্ফিয়ার ও থার্মোস্ফিয়ার। স্থির (=): পজ স্তরসমূহ।",
    svg: svgLayers(false),
    bnSvg: svgLayers(true),
    width: 760,
    height: 360,
  },
  {
    id: "geo-heat-budget",
    title: "Fig 7.3 · Earth's Heat Budget (100 Incoming Solar Units)",
    caption: "Planetary Albedo reflects 35 units; remaining 65 units are absorbed and radiated back to maintain thermal equilibrium.",
    bnTitle: "চিত্র ৭.৩ · পৃথিবীর তাপীয় ভারসাম্য (100 সৌর একক)",
    bnCaption: "অ্যালবেডো হিসাবে 35 একক প্রতিফলিত হয়; বাকি 65 একক শোষিত ও পরে বিকিরিত হয়ে ভারসাম্য বজায় রাখে।",
    svg: svgHeatBudget(false),
    bnSvg: svgHeatBudget(true),
    width: 760,
    height: 255,
  },
  {
    id: "geo-pressure-winds-map",
    title: "Fig 7.4 · 7 Global Pressure Belts, Tri-Cellular Circulation & Planetary Winds",
    caption: "Equatorial Low & Polar Highs are thermal; Sub-Tropical Highs & Sub-Polar Lows are dynamic.",
    bnTitle: "চিত্র ৭.৪ · ৭টি চাপ বলয়, ত্রি-কোষীয় সঞ্চালন ও নিয়ত বায়ুপ্রবাহ",
    bnCaption: "নিরক্ষীয় নিম্নচাপ ও মেরু উচ্চচাপ তাপীয়; উপক্রান্তীয় উচ্চচাপ ও উপমেরু নিম্নচাপ গতীয়।",
    svg: svgPressureWinds(false),
    bnSvg: svgPressureWinds(true),
    width: 760,
    height: 315,
  },
  {
    id: "geo-clouds-rainfall",
    title: "Fig 7.5 · 10 WMO Cloud Genera & 3 Rainfall Types",
    caption: "Nimbostratus produces continuous steady rain; Cirrostratus creates Sun/Moon halos; Cumulonimbus drives thunder & tornadoes.",
    bnTitle: "চিত্র ৭.৫ · ১০টি WMO মেঘের শ্রেণিবিভাগ ও ৩ প্রকার বৃষ্টিপাত",
    bnCaption: "নিম্বোস্ট্র্যাটাস একটানা বৃষ্টি দেয়; সিরোস্ট্র্যাটাস হ্যালো তৈরি করে; কিউমুলোনিম্বাস বজ্রঝড় ঘটায়।",
    svg: svgCloudsRainfall(false),
    bnSvg: svgCloudsRainfall(true),
    width: 760,
    height: 270,
  },
  {
    id: "geo-fronts-cyclones",
    title: "Fig 7.6 · Weather Fronts & Tropical vs Temperate Cyclones",
    caption: "Northern Hemisphere spin: Cyclone = Anti-clockwise (Low P); Anticyclone = Clockwise (High P).",
    bnTitle: "চিত্র ৭.৬ · আবহাওয়া সীমান্ত ও ক্রান্তীয় বনাম নাতিশীতোষ্ণ ঘূর্ণিঝড়",
    bnCaption: "উত্তর গোলার্ধে ঘূর্ণিঝড় ঘড়ির কাঁটার বিপরীত (নিম্নচাপ) এবং প্রতিচক্রবাত ঘড়ির কাঁটার দিকে (উচ্চচাপ) ঘোরে।",
    svg: svgFrontsCyclones(false),
    bnSvg: svgFrontsCyclones(true),
    width: 760,
    height: 235,
  },
  {
    id: "geo-cyclone-names-map",
    title: "Fig 7.7 · Regional Tropical Cyclone Names & Temperate Cyclone Life Cycle",
    caption: "Tropical cyclones never form at 0°–5° latitude because Coriolis force is zero at the Equator.",
    bnTitle: "চিত্র ৭.৭ · বিভিন্ন অঞ্চলে ঘূর্ণিঝড়ের নাম ও নাতিশীতোষ্ণ ঘূর্ণিঝড়ের জীবনচক্র",
    bnCaption: "নিরক্ষরেখায় (0°–5°) কোরিওলিস বল শূন্য হওয়ায় সেখানে ঘূর্ণিঝড় তৈরি হয় না।",
    svg: svgCycloneNames(false),
    bnSvg: svgCycloneNames(true),
    width: 760,
    height: 205,
  },
];

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  try {
    for (const v of VISUALS) {
      await pool.query(
        `INSERT INTO learning_visuals (id, title, caption, svg_markup, bn_title, bn_caption, bn_svg_markup, width, height, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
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
      console.log("Synced visual:", v.id);
    }
    console.log(`Done! Synced ${VISUALS.length} Physical Geography Ch. 7 visuals (EN + BN).`);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
