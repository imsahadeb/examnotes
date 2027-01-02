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
// CHAPTER 3 — Interior of Earth & Geological Time Scale (PDF p. 25–31)
// ---------------------------------------------------------------------------

const CH3_EN_SUMMARY =
  "We cannot see inside the Earth, so its structure is worked out mainly from seismic waves. This chapter covers the crust, mantle and core, the discontinuities between them, temperature and pressure at depth, and the Geological Time Scale from the oldest eras to the present Meghalayan Age.";

const CH3_BN_SUMMARY =
  "আমরা পৃথিবীর অভ্যন্তর দেখতে পাই না, তাই প্রধানত ভূমিকম্পীয় তরঙ্গের মাধ্যমে এর গঠন নির্ণয় করা হয়। এই অধ্যায়ে ভূত্বক, গুরুমণ্ডল ও কেন্দ্রমণ্ডল, তাদের মধ্যবর্তী বিযুক্তি তল, গভীরতায় তাপমাত্রা ও চাপ এবং প্রাচীনতম যুগ থেকে বর্তমান মেঘালয়ান যুগ পর্যন্ত ভূতাত্ত্বিক সময় স্কেল আলোচনা করা হয়েছে।";

const CH3_EN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">3.1 Sources of Knowledge about Earth&apos;s Interior</h2>
  <table class="hand-table">
    <thead><tr><th>Source Type</th><th>Methods</th></tr></thead>
    <tbody>
      <tr><td><strong>Direct Sources</strong></td><td>Mining and drilling operations; volcanic magma analysis; Deep Ocean Drilling Project (DSDP); Integrated Ocean Drilling Project (IODP)</td></tr>
      <tr><td><strong>Indirect Sources</strong></td><td>Seismic wave analysis; gravity anomaly studies; magnetic surveys; meteorite study; temperature, pressure and density studies at depth</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.2 Seismic Waves</h2>
  <table class="hand-table">
    <thead><tr><th>Wave Type</th><th>Nature</th><th>Travel Medium</th><th>Key Information</th></tr></thead>
    <tbody>
      <tr><td><strong>P-Waves (Primary / Pressure)</strong></td><td>Longitudinal (compressional) — like sound waves</td><td>Solid, liquid AND gas</td><td>Fastest; arrive first at seismograph; can pass through all layers including core</td></tr>
      <tr><td><strong>S-Waves (Secondary / Shear)</strong></td><td>Transverse — like light waves</td><td><strong>Solids ONLY</strong></td><td>Cannot pass through liquid/semi-liquid; S-wave shadow zone proves liquid outer core</td></tr>
      <tr><td><strong>L-Waves (Surface / Love)</strong></td><td>Travel along Earth&apos;s surface</td><td>Surface only</td><td>Slowest; originate at epicenter; <strong>MOST DESTRUCTIVE to buildings</strong></td></tr>
    </tbody>
  </table>
  <div class="hand-oval-green">
    <strong>IMPORTANT</strong>
    P-waves and S-waves together are called <strong>Body Waves</strong>. S-waves cannot travel through liquid — this proved the existence of a liquid layer inside Earth (outer core). All waves are recorded by a <strong>Seismograph</strong>.
  </div>

  <h3 class="hand-sub">Earthquake Wave Shadow Zones</h3>
  <table class="hand-table">
    <thead><tr><th>Zone</th><th>Distance from Epicentre</th><th>Waves Received</th></tr></thead>
    <tbody>
      <tr><td><strong>Normal Zone</strong></td><td>0° to 105°</td><td>Both P-waves and S-waves received</td></tr>
      <tr><td><strong>Shadow Zone</strong></td><td><strong>105° to 145°</strong></td><td>NEITHER P-waves NOR S-waves received</td></tr>
      <tr><td><strong>P-wave Only Zone</strong></td><td>Beyond 145°</td><td>Only P-waves received; S-waves absent (blocked by liquid outer core)</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li>S-wave shadow zone covers <strong>more than 40%</strong> of Earth&apos;s surface.</li>
  </ul>
  [[visual:geo-seismic-shadow-zones]]

  <h2 class="hand-sec">3.3 Layers of the Earth</h2>
  <h3 class="hand-sub">Crust</h3>
  <table class="hand-table">
    <thead><tr><th>Layer</th><th>Thickness</th><th>Composition</th><th>Density</th></tr></thead>
    <tbody>
      <tr><td><strong>Oceanic Crust</strong></td><td>5–12 km</td><td>Basalt + Peridotite (iron &amp; magnesium rich); denser</td><td>~3.0 g/cm³</td></tr>
      <tr><td><strong>SIAL (upper continental crust)</strong></td><td>Up to 70 km</td><td>Silica + Aluminium; granite rocks</td><td>2.7 g/cm³</td></tr>
      <tr><td><strong>SIMA (lower crust)</strong></td><td>30–70 km total</td><td>Silica + Magnesium; basalt rocks</td><td>2.95 g/cm³</td></tr>
    </tbody>
  </table>
  [[visual:geo-earth-interior]]

  <h3 class="hand-sub">Mantle (Crust to 2,900 km depth)</h3>
  <table class="hand-table">
    <thead><tr><th>Sub-layer</th><th>Depth</th><th>State</th><th>Key Feature</th></tr></thead>
    <tbody>
      <tr><td><strong>Asthenosphere (Upper Mantle)</strong></td><td>Up to ~400 km</td><td>Semi-liquid / plastic</td><td>Main source of magma; Zone of Low Velocity (S-waves slow here); lithosphere floats on it; called Peridotite shell</td></tr>
      <tr><td><strong>Mesosphere (Lower Mantle)</strong></td><td>400–2,900 km</td><td>Solid</td><td>Rich in Mg and Fe silicates; convective cells drive plate tectonics</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Core (2,900 km to 6,370 km)</h3>
  <table class="hand-table">
    <thead><tr><th>Layer</th><th>Depth</th><th>State</th><th>Composition</th><th>Density</th><th>Temperature</th></tr></thead>
    <tbody>
      <tr><td><strong>Outer Core</strong></td><td>2,900–5,100 km</td><td><strong>Liquid</strong></td><td>NIFE (Nickel + Iron)</td><td>~11 g/cm³</td><td>~3,700°C</td></tr>
      <tr><td><strong>Inner Core</strong></td><td>5,100–6,370 km</td><td><strong>Solid</strong> (extreme pressure)</td><td>NIFE (Nickel + Iron)</td><td>~14 g/cm³</td><td>~4,000–5,000°C</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">FACT</span>
    <strong>NIFE = Nickel + Iron.</strong> Outer core is liquid &rarr; generates Earth&apos;s magnetic field via dynamo effect. Inner core is solid despite similar temperature because extreme pressure keeps it solid. Average Earth density = <strong>5.5 g/cm³</strong>.
  </div>

  <h3 class="hand-sub">Temperature &amp; Pressure inside Earth</h3>
  <ul class="hand-list hand-check">
    <li><strong>Temperature gradient:</strong> Increases <strong>~1°C per 32 m depth</strong>; at ~48 km depth &rarr; 1,200–2,000°C (source of lava).</li>
    <li>Rate of temperature increase slows at greater depths.</li>
    <li><strong>Radioactive minerals:</strong> Uranium, thorium abundant up to 100 km — major internal heat source.</li>
    <li><strong>Pressure:</strong> At 2,500 km depth &rarr; ~1 million atm; at core &rarr; <strong>~3.5 million atm</strong>.</li>
  </ul>

  <h2 class="hand-sec">3.4 Discontinuities (Internal Boundaries)</h2>
  <table class="hand-table">
    <thead><tr><th>Discontinuity</th><th>Between</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Conrad Discontinuity</strong></td><td>Upper crust (SIAL) and Lower crust (SIMA)</td><td>Marks change in seismic wave velocity within continental crust</td></tr>
      <tr><td><strong>Mohorovicic (Moho) Discontinuity</strong></td><td>Lower crust and Upper mantle</td><td>Most important; sudden increase in P-wave velocity; boundary of lithosphere</td></tr>
      <tr><td><strong>Repetti Discontinuity</strong></td><td>Upper mantle and Lower mantle</td><td>Marks base of asthenosphere</td></tr>
      <tr><td><strong>Weichert-Gutenberg Discontinuity</strong></td><td>Lower mantle and Outer core</td><td>S-waves stop here — confirms liquid outer core</td></tr>
      <tr><td><strong>Lehmann Discontinuity</strong></td><td>Outer core and Inner core</td><td>P-waves speed up — confirms solid inner core</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.5 Internal Zones — Summary</h2>
  <table class="hand-table">
    <thead><tr><th>Zone</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td><strong>Lithosphere</strong></td><td>Solid crust + solid upper mantle; divided into tectonic plates; floats on asthenosphere</td></tr>
      <tr><td><strong>Asthenosphere</strong></td><td>Semi-liquid zone below lithosphere; provides plastic base for plate movement; source of magma</td></tr>
      <tr><td><strong>Mesosphere</strong></td><td>Zone below asthenosphere; whole of lower mantle; solid</td></tr>
      <tr><td><strong>Barysphere</strong></td><td>Entire core region (outer + inner core)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.6 Geological Time Scale (GTS)</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>Hierarchy:</strong> Eons &rarr; Eras &rarr; Periods &rarr; Epochs &rarr; Ages</li>
    <li><strong>Current position:</strong> Phanerozoic Eon &rarr; Cenozoic Era &rarr; Quaternary Period &rarr; Holocene Epoch &rarr; <strong>Meghalayan Age</strong></li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Era / Period</th><th>Time (approx)</th><th>Key Events</th></tr></thead>
    <tbody>
      <tr><td><strong>Pre-Palaeozoic</strong></td><td>&gt;541 mya</td><td>No fossils; soft-skinned invertebrates in warm seas; land lifeless</td></tr>
      <tr><td><strong>PALAEOZOIC ERA</strong></td><td>541–252 mya</td><td>Complex life evolves</td></tr>
      <tr><td><strong>Cambrian</strong></td><td>541–485 mya</td><td>First flora &amp; fauna (invertebrates); oldest sedimentary rocks; Caledonian mountain building</td></tr>
      <tr><td><strong>Ordovician</strong></td><td>485–444 mya</td><td>First trace of invertebrates; land still lifeless</td></tr>
      <tr><td><strong>Silurian</strong></td><td>444–419 mya</td><td>First vertebrates &amp; fish &rarr; Age of Vertebrates; coral originated; first leafless land plants</td></tr>
      <tr><td><strong>Devonian</strong></td><td>419–359 mya</td><td>Sharks appeared &rarr; Age of Fish; amphibians and ferns originated</td></tr>
      <tr><td><strong>Carboniferous</strong></td><td>359–299 mya</td><td>Early reptiles, amphibians, insects; 100-ft trees &rarr; Age of Tall Trees; Gondwana rocks; coal deposits formed</td></tr>
      <tr><td><strong>Permian</strong></td><td>299–252 mya</td><td>Hercynian mountain building; potash reserves formed; mass extinction at end</td></tr>
      <tr><td><strong>MESOZOIC ERA</strong></td><td>252–66 mya</td><td>Age of Dinosaurs</td></tr>
      <tr><td><strong>Triassic</strong></td><td>252–201 mya</td><td>Age of Reptiles; mammals evolved from reptiles; Pangaea began breaking</td></tr>
      <tr><td><strong>Jurassic</strong></td><td>201–145 mya</td><td>Dinosaurs appeared; first flowering plants; Jura mountains formed</td></tr>
      <tr><td><strong>Cretaceous</strong></td><td>145–66 mya</td><td>Angiosperms developed; Deccan Plateau formed by lava; extinction of dinosaurs at end</td></tr>
      <tr><td><strong>CENOZOIC ERA</strong></td><td>66 mya–present</td><td>Alpine orogeny &rarr; Alps, Himalayas, Rockies, Andes formed; mammals dominate</td></tr>
      <tr><td><strong>Paleocene–Eocene</strong></td><td>66–34 mya</td><td>Reptiles disappeared; primates, elephants, horses evolved; Greater Himalayas formed</td></tr>
      <tr><td><strong>Oligocene–Miocene</strong></td><td>34–5 mya</td><td>Apes originated; present elephant; Lesser Himalayas + Shiwalik mountains formed</td></tr>
      <tr><td><strong>Pliocene</strong></td><td>5–2.6 mya</td><td>Ancestors of modern humans; modern mammals; Great Plain of North India formed</td></tr>
      <tr><td><strong>QUATERNARY PERIOD (part of Cenozoic)</strong></td><td>2.6 mya–present</td><td>Ice ages; humans develop</td></tr>
      <tr><td><strong>Pleistocene</strong></td><td>2.6 mya–12,000 yrs</td><td>Glaciations (Gunz, Mindel, Riss, Wurm); flying birds; human development</td></tr>
      <tr><td><strong>Holocene</strong></td><td>12,000 yrs–present</td><td>Glaciation ended; man started agriculture and domestication</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Meghalayan Age (Special Note)</h3>
  <ul class="hand-list hand-check">
    <li><strong>Age:</strong> Last <strong>4,200 years</strong> — only geologic age linked to <strong>BOTH a cultural AND a climatic event</strong>.</li>
    <li>Global drought and cooling &rarr; collapse of Indus Valley and Yangtze civilisations.</li>
    <li><strong>Evidence:</strong> <strong>Mawmluh Cave, Meghalaya</strong> (GSSP boundary marker).</li>
    <li><strong>Other Holocene subdivisions:</strong> Greenlandian Age (11,700–8,326 yrs ago); Northgrippian Age (8,326–4,200 yrs ago).</li>
  </ul>
</div>`;

const CH3_BN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">3.1 পৃথিবীর অভ্যন্তর জানার উৎস</h2>
  <table class="hand-table">
    <thead><tr><th>উৎসের ধরন</th><th>পদ্ধতি</th></tr></thead>
    <tbody>
      <tr><td><strong>প্রত্যক্ষ উৎস</strong></td><td>খনি ও ড্রিলিং কার্যক্রম; আগ্নেয় ম্যাগমা বিশ্লেষণ; Deep Ocean Drilling Project (DSDP); Integrated Ocean Drilling Project (IODP)</td></tr>
      <tr><td><strong>পরোক্ষ উৎস</strong></td><td>ভূমিকম্পীয় তরঙ্গ বিশ্লেষণ; অভিকর্ষ ব্যত্যয় সমীক্ষা; চৌম্বক জরিপ; উল্কাপিণ্ড অধ্যয়ন; গভীরতায় তাপমাত্রা, চাপ ও ঘনত্ব বিশ্লেষণ</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.2 ভূমিকম্পীয় তরঙ্গ</h2>
  <table class="hand-table">
    <thead><tr><th>তরঙ্গের ধরন</th><th>প্রকৃতি</th><th>চলাচলের মাধ্যম</th><th>মূল তথ্য</th></tr></thead>
    <tbody>
      <tr><td><strong>P-তরঙ্গ (প্রাথমিক / চাপ)</strong></td><td>অনুদৈর্ঘ্য (শব্দ তরঙ্গের মতো)</td><td>কঠিন, তরল ও গ্যাস</td><td>দ্রুততম; সিসমোগ্রাফে প্রথমে পৌঁছায়; কেন্দ্রমণ্ডলসহ সব স্তরের মধ্য দিয়ে যেতে পারে</td></tr>
      <tr><td><strong>S-তরঙ্গ (গৌণ / শিয়ার)</strong></td><td>অনুপ্রস্থ (আলোক তরঙ্গের মতো)</td><td><strong>শুধুমাত্র কঠিন</strong></td><td>তরল/অর্ধ-তরল মাধ্যমে যেতে পারে না; S-তরঙ্গের ছায়া অঞ্চল তরল বহিঃকেন্দ্রমণ্ডল প্রমাণ করে</td></tr>
      <tr><td><strong>L-তরঙ্গ (পৃষ্ঠ / লাভ)</strong></td><td>পৃথিবীর পৃষ্ঠ বরাবর চলে</td><td>শুধুমাত্র পৃষ্ঠতল</td><td>ধীরতম; উপকেন্দ্র (epicenter) থেকে উৎপন্ন; <strong>ভবনের জন্য সর্বাধিক ধ্বংসাত্মক</strong></td></tr>
    </tbody>
  </table>
  <div class="hand-oval-green">
    <strong>গুরুত্বপূর্ণ</strong>
    P-তরঙ্গ ও S-তরঙ্গকে একত্রে <strong>দেহ তরঙ্গ (Body Waves)</strong> বলে। S-তরঙ্গ তরলের মধ্য দিয়ে যেতে পারে না — এটি পৃথিবীর ভেতরে তরল স্তরের (বহিঃকেন্দ্রমণ্ডল) অস্তিত্ব প্রমাণ করে। সব তরঙ্গ <strong>সিসমোগ্রাফে</strong> লিপিবদ্ধ হয়।
  </div>

  <h3 class="hand-sub">ভূমিকম্পীয় তরঙ্গের ছায়া অঞ্চল</h3>
  <table class="hand-table">
    <thead><tr><th>অঞ্চল</th><th>উপকেন্দ্র থেকে দূরত্ব</th><th>গৃহীত তরঙ্গ</th></tr></thead>
    <tbody>
      <tr><td><strong>স্বাভাবিক অঞ্চল</strong></td><td>0° থেকে 105°</td><td>P ও S উভয় তরঙ্গই পৌঁছায়</td></tr>
      <tr><td><strong>ছায়া অঞ্চল (Shadow Zone)</strong></td><td><strong>105° থেকে 145°</strong></td><td>P বা S কোনো তরঙ্গই পৌঁছায় না</td></tr>
      <tr><td><strong>শুধুমাত্র P-তরঙ্গ অঞ্চল</strong></td><td>145°-এর পরে</td><td>শুধু P-তরঙ্গ পৌঁছায়; S-তরঙ্গ অনুপস্থিত (তরল বহিঃকেন্দ্রমণ্ডলে আটকে যায়)</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li>S-তরঙ্গের ছায়া অঞ্চল পৃথিবীর পৃষ্ঠের <strong>40%-এর বেশি</strong> অংশ জুড়ে বিস্তৃত।</li>
  </ul>
  [[visual:geo-seismic-shadow-zones]]

  <h2 class="hand-sec">3.3 পৃথিবীর স্তরবিন্যাস</h2>
  <h3 class="hand-sub">ভূত্বক (Crust)</h3>
  <table class="hand-table">
    <thead><tr><th>স্তর</th><th>পুরুত্ব</th><th>গঠন</th><th>ঘনত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>মহাসাগরীয় ভূত্বক</strong></td><td>5–12 km</td><td>ব্যাসল্ট + পেরিডোটাইট (লোহা ও ম্যাগনেসিয়াম সমৃদ্ধ); অধিক ঘন</td><td>~3.0 g/cm³</td></tr>
      <tr><td><strong>SIAL (ঊর্ধ্ব মহাদেশীয় ভূত্বক)</strong></td><td>70 km পর্যন্ত</td><td>সিলিকা + অ্যালুমিনিয়াম; গ্রানাইট শিলা</td><td>2.7 g/cm³</td></tr>
      <tr><td><strong>SIMA (নিম্ন ভূত্বক)</strong></td><td>মোট 30–70 km</td><td>সিলিকা + ম্যাগনেসিয়াম; ব্যাসল্ট শিলা</td><td>2.95 g/cm³</td></tr>
    </tbody>
  </table>
  [[visual:geo-earth-interior]]

  <h3 class="hand-sub">গুরুমণ্ডল (Mantle — ভূত্বক থেকে 2,900 km গভীরতা)</h3>
  <table class="hand-table">
    <thead><tr><th>উপস্তর</th><th>গভীরতা</th><th>অবস্থা</th><th>মূল বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>অ্যাসথেনোস্ফিয়ার (ঊর্ধ্ব গুরুমণ্ডল)</strong></td><td>~400 km পর্যন্ত</td><td>অর্ধ-তরল / প্লাস্টিক</td><td>ম্যাগমার প্রধান উৎস; কম বেগের অঞ্চল (S-তরঙ্গ ধীর হয়); লিথোস্ফিয়ার এর ওপর ভাসে; পেরিডোটাইট খোলস বলে</td></tr>
      <tr><td><strong>মেসোস্ফিয়ার (নিম্ন গুরুমণ্ডল)</strong></td><td>400–2,900 km</td><td>কঠিন</td><td>Mg ও Fe সিলিকেট সমৃদ্ধ; পরিচলন স্রোত প্লেট টেকটনিক্স চালায়</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">কেন্দ্রমণ্ডল (Core — 2,900 km থেকে 6,370 km)</h3>
  <table class="hand-table">
    <thead><tr><th>স্তর</th><th>গভীরতা</th><th>অবস্থা</th><th>গঠন</th><th>ঘনত্ব</th><th>তাপমাত্রা</th></tr></thead>
    <tbody>
      <tr><td><strong>বহিঃকেন্দ্রমণ্ডল</strong></td><td>2,900–5,100 km</td><td><strong>তরল</strong></td><td>NIFE (নিকেল + লোহা)</td><td>~11 g/cm³</td><td>~3,700°C</td></tr>
      <tr><td><strong>অন্তঃকেন্দ্রমণ্ডল</strong></td><td>5,100–6,370 km</td><td><strong>কঠিন</strong> (অত্যধিক চাপ)</td><td>NIFE (নিকেল + লোহা)</td><td>~14 g/cm³</td><td>~4,000–5,000°C</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">তথ্য</span>
    <strong>NIFE = নিকেল + লোহা।</strong> তরল বহিঃকেন্দ্রমণ্ডল ডায়নামো প্রভাবের মাধ্যমে পৃথিবীর চৌম্বক ক্ষেত্র তৈরি করে। প্রায় সমান তাপমাত্রা সত্ত্বেও অত্যধিক চাপের কারণে অন্তঃকেন্দ্রমণ্ডল কঠিন থাকে। পৃথিবীর গড় ঘনত্ব = <strong>5.5 g/cm³</strong>।
  </div>

  <h3 class="hand-sub">অভ্যন্তরে তাপমাত্রা ও চাপ</h3>
  <ul class="hand-list hand-check">
    <li><strong>তাপমাত্রার ঢাল:</strong> প্রতি <strong>32 m গভীরতায় ~1°C</strong> বৃদ্ধি পায়; ~48 km গভীরতায় &rarr; 1,200–2,000°C (লাভার উৎস)।</li>
    <li>অধিক গভীরতায় তাপমাত্রা বৃদ্ধির হার কমে যায়।</li>
    <li><strong>তেজস্ক্রিয় খনিজ:</strong> 100 km পর্যন্ত ইউরেনিয়াম ও থোরিয়াম প্রচুর থাকে — অভ্যন্তরীণ তাপের বড় উৎস।</li>
    <li><strong>চাপ:</strong> 2,500 km গভীরতায় &rarr; ~1 মিলিয়ন atm; কেন্দ্রে &rarr; <strong>~3.5 মিলিয়ন atm</strong>।</li>
  </ul>

  <h2 class="hand-sec">3.4 বিযুক্তি তল (অভ্যন্তরীণ সীমানা)</h2>
  <table class="hand-table">
    <thead><tr><th>বিযুক্তি তল</th><th>কোন দুটি স্তরের মাঝে</th><th>গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>কনরাড বিযুক্তি (Conrad)</strong></td><td>ঊর্ধ্ব ভূত্বক (SIAL) ও নিম্ন ভূত্বক (SIMA)</td><td>মহাদেশীয় ভূত্বকের ভেতরে তরঙ্গের বেগের পরিবর্তন নির্দেশ করে</td></tr>
      <tr><td><strong>মোহোরোভিসিক (Moho) বিযুক্তি</strong></td><td>নিম্ন ভূত্বক ও ঊর্ধ্ব গুরুমণ্ডল</td><td>সবচেয়ে গুরুত্বপূর্ণ; P-তরঙ্গের বেগ হঠাৎ বৃদ্ধি পায়; লিথোস্ফিয়ারের সীমানা</td></tr>
      <tr><td><strong>রেপেটি বিযুক্তি (Repetti)</strong></td><td>ঊর্ধ্ব গুরুমণ্ডল ও নিম্ন গুরুমণ্ডল</td><td>অ্যাসথেনোস্ফিয়ারের ভিত্তি নির্দেশ করে</td></tr>
      <tr><td><strong>উইচার্ট-গুটেনবার্গ বিযুক্তি</strong></td><td>নিম্ন গুরুমণ্ডল ও বহিঃকেন্দ্রমণ্ডল</td><td>S-তরঙ্গ এখানে থেমে যায় — তরল বহিঃকেন্দ্রমণ্ডল নিশ্চিত করে</td></tr>
      <tr><td><strong>লেহম্যান বিযুক্তি (Lehmann)</strong></td><td>বহিঃকেন্দ্রমণ্ডল ও অন্তঃকেন্দ্রমণ্ডল</td><td>P-তরঙ্গের বেগ বেড়ে যায় — কঠিন অন্তঃকেন্দ্রমণ্ডল নিশ্চিত করে</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.5 অভ্যন্তরীণ অঞ্চলসমূহ — সারসংক্ষেপ</h2>
  <table class="hand-table">
    <thead><tr><th>অঞ্চল</th><th>বিবরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>লিথোস্ফিয়ার</strong></td><td>কঠিন ভূত্বক + কঠিন ঊর্ধ্ব গুরুমণ্ডল; টেকটনিক প্লেটে বিভক্ত; অ্যাসথেনোস্ফিয়ারের ওপর ভাসে</td></tr>
      <tr><td><strong>অ্যাসথেনোস্ফিয়ার</strong></td><td>লিথোস্ফিয়ারের নিচে অর্ধ-তরল অঞ্চল; প্লেট চলনের প্লাস্টিক ভিত্তি; ম্যাগমার উৎস</td></tr>
      <tr><td><strong>মেসোস্ফিয়ার</strong></td><td>অ্যাসথেনোস্ফিয়ারের নিচের অঞ্চল; সমগ্র নিম্ন গুরুমণ্ডল; কঠিন</td></tr>
      <tr><td><strong>ব্যারিস্ফিয়ার</strong></td><td>সম্পূর্ণ কেন্দ্রমণ্ডল (বহিঃ ও অন্তঃকেন্দ্রমণ্ডল)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.6 ভূতাত্ত্বিক সময় স্কেল (GTS)</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>ক্রম:</strong> ইয়ন (Eon) &rarr; যুগ (Era) &rarr; পর্যায় (Period) &rarr; উপযুগ (Epoch) &rarr; কাল (Age)</li>
    <li><strong>বর্তমান অবস্থান:</strong> ফ্যানেরোজোয়িক ইয়ন &rarr; সেনোজোয়িক যুগ &rarr; কোয়াটারনারি পর্যায় &rarr; হলোসিন উপযুগ &rarr; <strong>মেঘালয়ান কাল</strong></li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>যুগ / পর্যায়</th><th>সময় (আনুমানিক)</th><th>প্রধান ঘটনাসমূহ</th></tr></thead>
    <tbody>
      <tr><td><strong>প্রাক-প্যালিওজোয়িক</strong></td><td>&gt;541 mya</td><td>জীবাশ্ম নেই; উষ্ণ সমুদ্রে নরম ত্বকের অমেরুদণ্ডী; স্থলভাগ প্রাণহীন</td></tr>
      <tr><td><strong>প্যালিওজোয়িক যুগ</strong></td><td>541–252 mya</td><td>জটিল প্রাণের বিবর্তন</td></tr>
      <tr><td><strong>ক্যামব্রিয়ান</strong></td><td>541–485 mya</td><td>প্রথম উদ্ভিদ ও প্রাণী (অমেরুদণ্ডী); প্রাচীনতম পাললিক শিলা; ক্যালেডোনিয়ান পর্বত গঠন</td></tr>
      <tr><td><strong>অর্ডোভিসিয়ান</strong></td><td>485–444 mya</td><td>অমেরুদণ্ডীর প্রথম চিহ্ন; স্থলভাগ তখনও প্রাণহীন</td></tr>
      <tr><td><strong>সিলুরিয়ান</strong></td><td>444–419 mya</td><td>প্রথম মেরুদণ্ডী ও মাছ &rarr; মেরুদণ্ডীর যুগ; প্রবালের উৎপত্তি; প্রথম পাতাবিহীন স্থলজ উদ্ভিদ</td></tr>
      <tr><td><strong>ডেভোনিয়ান</strong></td><td>419–359 mya</td><td>হাঙ্গরের আবির্ভাব &rarr; মাছের যুগ; উভচর ও ফার্নের উৎপত্তি</td></tr>
      <tr><td><strong>কার্বনিফেরাস</strong></td><td>359–299 mya</td><td>আদি সরীসৃপ, উভচর, পোকামাকড়; 100 ফুটের গাছ &rarr; লম্বা গাছের যুগ; গন্ডোয়ানা শিলা; কয়লা স্তর গঠন</td></tr>
      <tr><td><strong>পার্মিয়ান</strong></td><td>299–252 mya</td><td>হার্সিনিয়ান পর্বত গঠন; পটাশ সঞ্চয়; শেষে গণ-বিলুপ্তি</td></tr>
      <tr><td><strong>মেসোজোয়িক যুগ</strong></td><td>252–66 mya</td><td>ডাইনোসরের যুগ</td></tr>
      <tr><td><strong>ট্রায়াসিক</strong></td><td>252–201 mya</td><td>সরীসৃপের যুগ; সরীসৃপ থেকে স্তন্যপায়ীর বিবর্তন; প্যানজিয়া ভাঙতে শুরু</td></tr>
      <tr><td><strong>জুরাসিক</strong></td><td>201–145 mya</td><td>ডাইনোসরের আবির্ভাব; প্রথম সপুষ্পক উদ্ভিদ; জুরা পর্বত গঠন</td></tr>
      <tr><td><strong>ক্রিটেশিয়াস</strong></td><td>145–66 mya</td><td>গুপ্তবীজী উদ্ভিদের বিকাশ; লাভা থেকে দাক্ষিণাত্য মালভূমি গঠন; শেষে ডাইনোসর বিলুপ্তি</td></tr>
      <tr><td><strong>সেনোজোয়িক যুগ</strong></td><td>66 mya–বর্তমান</td><td>আলপাইন পর্বত গঠন &rarr; আল্পস, হিমালয়, রকি, আন্দিজ; স্তন্যপায়ীর আধিপত্য</td></tr>
      <tr><td><strong>প্যালিওসিন–ইওসিন</strong></td><td>66–34 mya</td><td>সরীসৃপ বিলুপ্ত; প্রাইমেট, হাতি, ঘোড়ার বিবর্তন; বৃহত্তর হিমালয় গঠন</td></tr>
      <tr><td><strong>অলিগোসিন–মায়োসিন</strong></td><td>34–5 mya</td><td>বনমানুষের উৎপত্তি; আধুনিক হাতি; ক্ষুদ্র হিমালয় ও শিবালিক পর্বত গঠন</td></tr>
      <tr><td><strong>প্লায়োসিন</strong></td><td>5–2.6 mya</td><td>আধুনিক মানুষের পূর্বপুরুষ; আধুনিক স্তন্যপায়ী; উত্তর ভারতের বিশাল সমভূমি গঠন</td></tr>
      <tr><td><strong>কোয়াটারনারি পর্যায় (সেনোজোয়িকের অংশ)</strong></td><td>2.6 mya–বর্তমান</td><td>তুষার যুগ; মানুষের বিকাশ</td></tr>
      <tr><td><strong>প্লাইস্টোসিন</strong></td><td>2.6 mya–12,000 বছর</td><td>হিমযুগ (Gunz, Mindel, Riss, Wurm); উড়ন্ত পাখি; মানব বিকাশ</td></tr>
      <tr><td><strong>হলোসিন</strong></td><td>12,000 বছর–বর্তমান</td><td>হিমযুগ শেষ; মানুষের কৃষি ও পশুপালন শুরু</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">মেঘালয়ান কাল (বিশেষ নোট)</h3>
  <ul class="hand-list hand-check">
    <li><strong>বয়স:</strong> গত <strong>4,200 বছর</strong> — একমাত্র ভূতাত্ত্বিক কাল যা <strong>সাংস্কৃতিক ও জলবায়ুগত উভয় ঘটনার</strong> সাথে যুক্ত।</li>
    <li>বৈশ্বিক খরা ও শীতলতা &rarr; সিন্ধু ও ইয়াংজি সভ্যতার পতন।</li>
    <li><strong>প্রমাণ:</strong> <strong>মওমলুহ গুহা (Mawmluh Cave), মেঘালয়</strong> (GSSP সীমানা চিহ্ন)।</li>
    <li><strong>হলোসিনের অন্যান্য বিভাগ:</strong> গ্রিনল্যান্ডিয়ান কাল (11,700–8,326 বছর আগে); নর্থগ্রিপিয়ান কাল (8,326–4,200 বছর আগে)।</li>
  </ul>
</div>`;

const CH3_EN_TAKEAWAYS = [
  "P-waves travel through solids, liquids and gases; S-waves only through solids.",
  "Shadow zone: 105°–145° from the epicentre.",
  "SIAL = silica + aluminium (continents); SIMA = silica + magnesium (ocean floor); NIFE = nickel + iron (core).",
  "Moho = crust | mantle; Gutenberg = mantle | outer core; Lehmann = outer | inner core.",
  "Asthenosphere = semi-liquid upper mantle; main source of magma.",
  "Outer core is liquid (makes the magnetic field); inner core is solid (extreme pressure).",
  "We live in the Meghalayan Age of the Holocene Epoch (last 4,200 years).",
];

const CH3_BN_TAKEAWAYS = [
  "P-তরঙ্গ কঠিন, তরল ও গ্যাসের মধ্য দিয়ে যায়; S-তরঙ্গ শুধুমাত্র কঠিনের মধ্য দিয়ে যায়।",
  "ছায়া অঞ্চল: উপকেন্দ্র থেকে 105°–145°।",
  "SIAL = সিলিকা + অ্যালুমিনিয়াম (মহাদেশ); SIMA = সিলিকা + ম্যাগনেসিয়াম (সমুদ্রতল); NIFE = নিকেল + লোহা (কেন্দ্র)।",
  "Moho = ভূত্বক | গুরুমণ্ডল; Gutenberg = গুরুমণ্ডল | বহিঃকেন্দ্র; Lehmann = বহিঃকেন্দ্র | অন্তঃকেন্দ্র।",
  "অ্যাসথেনোস্ফিয়ার = অর্ধ-তরল ঊর্ধ্ব গুরুমণ্ডল; ম্যাগমার প্রধান উৎস।",
  "বহিঃকেন্দ্রমণ্ডল তরল (চৌম্বক ক্ষেত্র তৈরি করে); অন্তঃকেন্দ্রমণ্ডল কঠিন (অত্যধিক চাপের কারণে)।",
  "আমরা হলোসিন উপযুগের মেঘালয়ান কালে বাস করি (গত 4,200 বছর)।",
];

// ---------------------------------------------------------------------------
// CHAPTER 4 — Rocks, Continental Drift & Plate Tectonics (PDF p. 32–38)
// ---------------------------------------------------------------------------

const CH4_EN_SUMMARY =
  "Rocks record Earth's history, and moving plates reshape its surface. This chapter covers igneous, sedimentary and metamorphic rocks, Wegener's Continental Drift theory and its evidence, Sea Floor Spreading, and Plate Tectonics — including plate boundaries and the formation of the Himalayas.";

const CH4_BN_SUMMARY =
  "শিলা পৃথিবীর ইতিহাস ধারণ করে এবং চলমান প্লেটগুলো এর পৃষ্ঠকে নতুন রূপ দেয়। এই অধ্যায়ে আগ্নেয়, পাললিক ও রূপান্তরিত শিলা, ওয়েগনারের মহাদেশীয় সঞ্চারণ তত্ত্ব ও তার প্রমাণ, সমুদ্রতল প্রসারণ এবং প্লেট টেকটনিক্স — প্লেট সীমান্ত ও হিমালয়ের উৎপত্তিসহ আলোচনা করা হয়েছে।";

const CH4_EN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">4.1 Composition of Earth&apos;s Crust</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>90% of Earth&apos;s mass:</strong> Fe, O, Si, Mg</li>
    <li><strong>Next 9%:</strong> Ni, S, Ca, Al (Aluminium)</li>
    <li><strong>99% of crust (8 elements in order):</strong> <strong>O, Si, Al, Fe, Mg, Ca, K, Na</strong></li>
  </ul>

  <h2 class="hand-sec">4.2 Rocks — Classification &amp; Types</h2>
  <h3 class="hand-sub">Overview</h3>
  <table class="hand-table">
    <thead><tr><th>Rock Type</th><th>Formation</th><th>Key Feature</th><th>Examples</th></tr></thead>
    <tbody>
      <tr><td><strong>Igneous</strong></td><td>Cooling of magma / lava</td><td>Primary / Basic rocks; no fossils; crystalline</td><td>Granite (intrusive), Basalt (extrusive)</td></tr>
      <tr><td><strong>Sedimentary</strong></td><td>Erosion + Deposition + Lithification</td><td>Contain fossils; cover <strong>75% of crust</strong> (only <strong>5% by volume</strong>)</td><td>Sandstone, Shale, Limestone, Coal</td></tr>
      <tr><td><strong>Metamorphic</strong></td><td>Heat + Pressure on existing rocks</td><td>Hardest rocks; no fossils; recrystallised</td><td>Marble, Quartzite, Slate, Gneiss</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Igneous Rocks — Detailed</h3>
  <ul class="hand-list hand-check">
    <li><strong>Extrusive:</strong> Magma reaches surface as lava &rarr; cools rapidly &rarr; small crystals; e.g. Basalt.</li>
    <li><strong>Intrusive:</strong> Magma solidifies within crust &rarr; cools slowly &rarr; large crystals; e.g. Granite.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>By Silica Content</th><th>% Silica</th><th>Characteristics</th><th>Examples</th></tr></thead>
    <tbody>
      <tr><td><strong>Felsic / Sialic</strong></td><td>&gt;66%</td><td>Light coloured; less dense; forms continental crust</td><td>Granite, Rhyolite</td></tr>
      <tr><td><strong>Intermediate</strong></td><td>52–66%</td><td>Medium density and colour</td><td>Andesite, Diorite</td></tr>
      <tr><td><strong>Mafic / Basic</strong></td><td>44–52%</td><td>Dark, dense; forms oceanic crust</td><td>Basalt, Gabbro</td></tr>
      <tr><td><strong>Ultramafic</strong></td><td>&lt;44%</td><td>Very dark; very dense; found in mantle</td><td>Peridotite, Dunite</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Sedimentary Rocks — Types</h3>
  <table class="hand-table">
    <thead><tr><th>Category</th><th>Sub-type</th><th>Examples</th></tr></thead>
    <tbody>
      <tr><td><strong>Mechanical</strong></td><td>Fragments of rocks compacted together</td><td>Sandstone, Shale, Conglomerate, Loess</td></tr>
      <tr><td><strong>Organic</strong></td><td>Formed from biological remains</td><td>Limestone, Coal, Peat, Chalk</td></tr>
      <tr><td><strong>Chemical</strong></td><td>Formed by chemical precipitation</td><td>Rock Salt, Gypsum, Travertine</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li><strong>Most abundant:</strong> <strong>Shale &gt; Limestone &gt; Sandstone</strong> — these three make up <strong>&gt;99%</strong> of all sedimentary rocks.</li>
  </ul>

  <h3 class="hand-sub">Metamorphic Rocks — Key Conversions</h3>
  <table class="hand-table">
    <thead><tr><th>Original Rock</th><th>Metamorphic Product</th></tr></thead>
    <tbody>
      <tr><td><strong>Shale</strong></td><td>Slate &rarr; Phyllite &rarr; Schist (with increasing metamorphism)</td></tr>
      <tr><td><strong>Limestone</strong></td><td>Marble</td></tr>
      <tr><td><strong>Sandstone</strong></td><td>Quartzite</td></tr>
      <tr><td><strong>Granite</strong></td><td>Gneiss</td></tr>
      <tr><td><strong>Coal</strong></td><td>Graphite &rarr; Diamond</td></tr>
    </tbody>
  </table>
  [[visual:geo-rock-cycle]]

  <h2 class="hand-sec">4.3 Continental Drift Theory</h2>
  <ul class="hand-list hand-check">
    <li><strong>Alfred Wegener&apos;s Theory (1912)</strong></li>
    <li><strong>Source:</strong> Book — <em>&apos;The Origin of Continents and Oceans&apos;</em></li>
    <li><strong>Key Claim:</strong> ~250 million years ago, a single supercontinent <strong>Pangaea</strong> existed, surrounded by a single super-ocean <strong>Panthalassa</strong>.</li>
  </ul>

  <h3 class="hand-sub">Breakup Sequence</h3>
  <table class="hand-table">
    <thead><tr><th>Time (mya)</th><th>Event</th></tr></thead>
    <tbody>
      <tr><td><strong>~250 mya</strong></td><td>Single supercontinent <strong>PANGAEA</strong> + ocean <strong>PANTHALASSA</strong></td></tr>
      <tr><td><strong>~200 mya</strong></td><td>Pangaea split into Laurasia (north) and Gondwana (south); Tethys Sea between them</td></tr>
      <tr><td><strong>Jurassic Period</strong></td><td>Further breakup of Gondwana; India begins northward drift</td></tr>
      <tr><td><strong>~60 mya</strong></td><td>Deccan Trap lava eruption</td></tr>
      <tr><td><strong>~40–50 mya</strong></td><td>India collides with Asian plate &rarr; Himalayas rapidly uplifted</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Evidence for Continental Drift</h3>
  <ul class="hand-list hand-arrow">
    <li><strong>Jigsaw Fit:</strong> Western coast of Africa and eastern coast of South America fit together like puzzle pieces.</li>
    <li><strong>Same-age Rocks:</strong> Identical rock formations of same age found across oceans on now-separated continents.</li>
    <li><strong>Tillites:</strong> Glacial deposits (tillites) found in India, Africa, South America, Australia &rarr; all once part of Gondwana.</li>
    <li><strong>Placer Gold Deposits:</strong> Gold in Ghana coast matches source rocks in Brazil — once connected.</li>
    <li><strong>Identical Fossils:</strong> Same species found in Madagascar, India, and Africa &rarr; <em>Lemuria</em> land bridge hypothesis.</li>
    <li><strong>Coal Deposits:</strong> Similar coal beds on both sides of Atlantic — same Carboniferous forests once united.</li>
  </ul>
  <div class="hand-oval-green">
    <strong>NOTE · Weakness of Wegener&apos;s Theory</strong>
    He could not satisfactorily explain the driving force. He proposed &apos;polar-fleeing force&apos; and &apos;tidal force&apos; — both considered inadequate by most geologists at the time.
  </div>

  <h2 class="hand-sec">4.4 Sea Floor Spreading</h2>
  <ul class="hand-list hand-check">
    <li><strong>Proposed by:</strong> <strong>Harry Hess (1961)</strong></li>
    <li><strong>Key mechanism:</strong> Mid-oceanic ridges = zones of continuously forming new crust; magma rises along fractures &rarr; solidifies &rarr; pushes older crust toward continental margins &rarr; old crust sinks at oceanic trenches (subduction).</li>
    <li>Oceanic floors spread but total Earth size remains same — old crust destroyed equals new crust created.</li>
    <li><strong>Convection Current Theory (Arthur Holmes):</strong> Radioactive elements in mantle generate permanent convection currents &rarr; drive continental movement; main driving force of plate tectonics.</li>
  </ul>

  <h2 class="hand-sec">4.5 Plate Tectonics</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>Concept developed:</strong> 1967; term coined by <strong>J.T. Wilson (1965)</strong></li>
    <li><strong>Combined theory:</strong> Continental Drift + Sea Floor Spreading + Plate Tectonics = Global Plate Tectonics</li>
  </ul>
  [[visual:geo-plate-boundaries]]

  <h3 class="hand-sub">Tectonic Plates</h3>
  <table class="hand-table">
    <thead><tr><th>Category</th><th>Number</th><th>Examples</th><th>Special Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Major Plates</strong></td><td>7</td><td>Eurasian, Antarctic, North American, South American, Pacific, Indo-Australian, African</td><td>Pacific plate = largest oceanic plate (1/5th of Earth); Eurasian plate = largest continental plate</td></tr>
      <tr><td><strong>Minor Plates</strong></td><td>~20</td><td>Cocos, Nazca, Arabian, Philippine, Caroline, Fiji (Fuji)</td><td>Located mostly along convergent boundaries</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Plate Movement Rates</h3>
  <ul class="hand-list hand-check">
    <li><strong>Slowest:</strong> Arctic ridge — <strong>&lt;2.5 cm/year</strong></li>
    <li><strong>Fastest:</strong> East Pacific Rise — <strong>&gt;15 cm/year</strong></li>
    <li><strong>Indian Plate:</strong> <strong>~5 cm/year</strong> (still moving northward)</li>
  </ul>

  <h3 class="hand-sub">Types of Plate Boundaries</h3>
  <table class="hand-table">
    <thead><tr><th>Boundary Type</th><th>Movement</th><th>Features Formed</th><th>Examples</th></tr></thead>
    <tbody>
      <tr><td><strong>Constructive / Divergent</strong></td><td>Plates move apart</td><td>Mid-oceanic ridges, rift valleys, new oceanic crust</td><td>Mid-Atlantic Ridge; Red Sea (Arabia splitting from Africa); East Pacific Ridge</td></tr>
      <tr><td><strong>Destructive / Convergent</strong></td><td>Plates collide</td><td>Oceanic-Continental: Trench + fold mountains + volcanoes; Oceanic-Oceanic: Trench + volcanic islands; Continental-Continental: Major fold mountains (no volcanism)</td><td>Andes (O-C); Japan/Philippines (O-O); Himalayas (C-C)</td></tr>
      <tr><td><strong>Conservative / Transform</strong></td><td>Plates slide past each other horizontally</td><td>No crust created/destroyed; heavy earthquakes; transform faults</td><td>San Andreas Fault, California</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Formation of the Himalayas — Timeline</h3>
  <table class="hand-table">
    <thead><tr><th>Period</th><th>Event</th></tr></thead>
    <tbody>
      <tr><td><strong>~225 mya</strong></td><td>India was an island near Australian coast; separated from Asia by Tethys Sea</td></tr>
      <tr><td><strong>~200 mya</strong></td><td>India started moving North after Pangaea broke</td></tr>
      <tr><td><strong>~140 mya</strong></td><td>India at 50°S latitude</td></tr>
      <tr><td><strong>~60 mya</strong></td><td>Deccan Trap volcanic eruptions</td></tr>
      <tr><td><strong>~40–50 mya</strong></td><td>India collided with Asian plate &rarr; rapid uplift of Himalayas; Indian plate subducted slightly</td></tr>
      <tr><td><strong>Present</strong></td><td>Indian plate continues northward at <strong>~5 cm/year</strong>; Himalayas still rising</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">FACT</span>
    The <strong>Tethys Sea</strong> sediments, compressed between colliding plates, were uplifted to form the <strong>Himalayas</strong>. The trench formed by Indian plate subduction was later filled by river sediments &rarr; <strong>Great Indian Plain (Gangetic Plains)</strong>.
  </div>
</div>`;

const CH4_BN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">4.1 পৃথিবীর ভূত্বকের উপাদান</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>পৃথিবীর ভরের 90%:</strong> Fe, O, Si, Mg</li>
    <li><strong>পরবর্তী 9%:</strong> Ni, S, Ca, Al (অ্যালুমিনিয়াম)</li>
    <li><strong>ভূত্বকের 99% (ক্রমানুসারে ৮টি মৌল):</strong> <strong>O, Si, Al, Fe, Mg, Ca, K, Na</strong></li>
  </ul>

  <h2 class="hand-sec">4.2 শিলা — শ্রেণিবিভাগ ও ধরন</h2>
  <h3 class="hand-sub">সংক্ষিপ্ত চিত্র</h3>
  <table class="hand-table">
    <thead><tr><th>শিলার ধরন</th><th>গঠন প্রক্রিয়া</th><th>প্রধান বৈশিষ্ট্য</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>আগ্নেয় (Igneous)</strong></td><td>ম্যাগমা / লাভা শীতল হয়ে</td><td>প্রাথমিক / মূল শিলা; জীবাশ্ম নেই; কেলাসিত</td><td>গ্রানাইট (অন্তঃস্থ), ব্যাসল্ট (বহিঃস্থ)</td></tr>
      <tr><td><strong>পাললিক (Sedimentary)</strong></td><td>ক্ষয় + সঞ্চয় + শিলাভবন</td><td>জীবাশ্ম থাকে; <strong>ভূত্বকের 75%</strong> আবৃত (আয়তনে মাত্র <strong>5%</strong>)</td><td>বেলেপাথর, শেল, চুনাপাথর, কয়লা</td></tr>
      <tr><td><strong>রূপান্তরিত (Metamorphic)</strong></td><td>বিদ্যমান শিলায় তাপ ও চাপ</td><td>সবচেয়ে কঠিন শিলা; জীবাশ্ম নেই; পুনঃকেলাসিত</td><td>মার্বেল, কোয়ার্টজাইট, স্লেট, নিস</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">আগ্নেয় শিলা — বিস্তারিত</h3>
  <ul class="hand-list hand-check">
    <li><strong>বহিঃস্থ (Extrusive):</strong> লাভা ভূপৃষ্ঠে এসে দ্রুত শীতল হয় &rarr; ছোট কেলাস; যেমন ব্যাসল্ট।</li>
    <li><strong>অন্তঃস্থ (Intrusive):</strong> ম্যাগমা ভূত্বকের ভেতরে ধীরে শীতল হয় &rarr; বড় কেলাস; যেমন গ্রানাইট।</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>সিলিকার পরিমাণ অনুযায়ী</th><th>% সিলিকা</th><th>বৈশিষ্ট্য</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>ফেলসিক / সিয়ালিক</strong></td><td>&gt;66%</td><td>হালকা রঙ; কম ঘন; মহাদেশীয় ভূত্বক গঠন করে</td><td>গ্রানাইট, রাইওলাইট</td></tr>
      <tr><td><strong>মধ্যবর্তী (Intermediate)</strong></td><td>52–66%</td><td>মাঝারি ঘনত্ব ও রঙ</td><td>অ্যান্ডেসাইট, ডায়োরাইট</td></tr>
      <tr><td><strong>ম্যাফিক / ক্ষারকীয়</strong></td><td>44–52%</td><td>গাঢ়, ঘন; মহাসাগরীয় ভূত্বক গঠন করে</td><td>ব্যাসল্ট, গ্যাব্রো</td></tr>
      <tr><td><strong>আল্ট্রাম্যাফিক</strong></td><td>&lt;44%</td><td>অতি গাঢ় ও অতি ঘন; গুরুমণ্ডলে পাওয়া যায়</td><td>পেরিডোটাইট, ডুনাইট</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">পাললিক শিলা — উপ-ধরন</h3>
  <table class="hand-table">
    <thead><tr><th>শ্রেণি</th><th>প্রক্রিয়া</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>যান্ত্রিক (Mechanical)</strong></td><td>শিলাখণ্ড জমাট বেঁধে গঠিত</td><td>বেলেপাথর, শেল, কংলোমারেট, লোয়েস</td></tr>
      <tr><td><strong>জৈব (Organic)</strong></td><td>জীবদেহাবশেষ থেকে গঠিত</td><td>চুনাপাথর, কয়লা, পিট, চক</td></tr>
      <tr><td><strong>রাসায়নিক (Chemical)</strong></td><td>রাসায়নিক অধঃক্ষেপণে গঠিত</td><td>সৈন্ধব লবণ, জিপসাম, ট্র্যাভার্টিন</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li><strong>সর্বাধিক প্রাচুর্য:</strong> <strong>শেল &gt; চুনাপাথর &gt; বেলেপাথর</strong> — এই তিনটি সব পাললিক শিলার <strong>&gt;99%</strong>।</li>
  </ul>

  <h3 class="hand-sub">রূপান্তরিত শিলা — প্রধান রূপান্তর</h3>
  <table class="hand-table">
    <thead><tr><th>মূল শিলা</th><th>রূপান্তরিত শিলা</th></tr></thead>
    <tbody>
      <tr><td><strong>শেল (Shale)</strong></td><td>স্লেট &rarr; ফাইলাইট &rarr; শিস্ট (ক্রমবর্ধমান রূপান্তরে)</td></tr>
      <tr><td><strong>চুনাপাথর (Limestone)</strong></td><td>মার্বেল</td></tr>
      <tr><td><strong>বেলেপাথর (Sandstone)</strong></td><td>কোয়ার্টজাইট</td></tr>
      <tr><td><strong>গ্রানাইট (Granite)</strong></td><td>নিস (Gneiss)</td></tr>
      <tr><td><strong>কয়লা (Coal)</strong></td><td>গ্রাফাইট &rarr; হীরা</td></tr>
    </tbody>
  </table>
  [[visual:geo-rock-cycle]]

  <h2 class="hand-sec">4.3 মহাদেশীয় সঞ্চারণ তত্ত্ব</h2>
  <ul class="hand-list hand-check">
    <li><strong>আলফ্রেড ওয়েগনারের তত্ত্ব (1912)</strong></li>
    <li><strong>উৎস:</strong> বই — <em>&apos;The Origin of Continents and Oceans&apos;</em></li>
    <li><strong>মূল দাবি:</strong> ~250 মিলিয়ন বছর আগে একটি অখণ্ড অতিমহাদেশ <strong>প্যানজিয়া (Pangaea)</strong> ছিল, যা <strong>প্যানথালাসা (Panthalassa)</strong> মহাসাগর দ্বারা বেষ্টিত ছিল।</li>
  </ul>

  <h3 class="hand-sub">ভাঙনের ক্রম</h3>
  <table class="hand-table">
    <thead><tr><th>সময় (mya)</th><th>ঘটনা</th></tr></thead>
    <tbody>
      <tr><td><strong>~250 mya</strong></td><td>একক অতিমহাদেশ <strong>প্যানজিয়া</strong> + মহাসাগর <strong>প্যানথালাসা</strong></td></tr>
      <tr><td><strong>~200 mya</strong></td><td>প্যানজিয়া ভেঙে লরেশিয়া (উত্তর) ও গন্ডোয়ানা (দক্ষিণ); মাঝে টেথিস সাগর</td></tr>
      <tr><td><strong>জুরাসিক পর্যায়</strong></td><td>গন্ডোয়ানার আরও ভাঙন; ভারতের উত্তরমুখী সঞ্চারণ শুরু</td></tr>
      <tr><td><strong>~60 mya</strong></td><td>দাক্ষিণাত্য ট্র্যাপ লাভা অগ্ন্যুৎপাত</td></tr>
      <tr><td><strong>~40–50 mya</strong></td><td>এশীয় প্লেটের সাথে ভারতের সংঘর্ষ &rarr; হিমালয়ের দ্রুত উত্থান</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">মহাদেশীয় সঞ্চারণের প্রমাণ</h3>
  <ul class="hand-list hand-arrow">
    <li><strong>জিগস ফিট:</strong> আফ্রিকার পশ্চিম উপকূল ও দক্ষিণ আমেরিকার পূর্ব উপকূল ধাঁধার টুকরোর মতো মিলে যায়।</li>
    <li><strong>সমবয়সী শিলা:</strong> মহাসাগরের দুই তীরে বিচ্ছিন্ন মহাদেশে একই বয়সের অভিন্ন শিলাস্তর পাওয়া যায়।</li>
    <li><strong>টিলাইট:</strong> ভারত, আফ্রিকা, দক্ষিণ আমেরিকা ও অস্ট্রেলিয়ায় হিমবাহ সঞ্চিত টিলাইট &rarr; সবই একসময় গন্ডোয়ানার অংশ ছিল।</li>
    <li><strong>প্লেসার স্বর্ণ সঞ্চয়:</strong> ঘানা উপকূলের সোনার সাথে ব্রাজিলের মূল শিলার মিল।</li>
    <li><strong>অভিন্ন জীবাশ্ম:</strong> মাদাগাস্কার, ভারত ও আফ্রিকায় একই প্রজাতি &rarr; <em>লেমুরিয়া</em> স্থল-সেতু অনুকল্প।</li>
    <li><strong>কয়লা স্তর:</strong> আটলান্টিকের দুই পাশে একই ধরনের কার্বনিফেরাস যুগের কয়লা স্তর।</li>
  </ul>
  <div class="hand-oval-green">
    <strong>নোট · ওয়েগনারের তত্ত্বের দুর্বলতা</strong>
    তিনি চালিকাশক্তি সন্তোষজনকভাবে ব্যাখ্যা করতে পারেননি। তিনি &apos;মেরু-পলায়ন বল&apos; ও &apos;জোয়ার বল&apos;-এর প্রস্তাব দেন, যা অধিকাংশ ভূতাত্ত্বিকের কাছে অপর্যাপ্ত মনে হয়েছিল।
  </div>

  <h2 class="hand-sec">4.4 সমুদ্রতল প্রসারণ</h2>
  <ul class="hand-list hand-check">
    <li><strong>প্রস্তাবক:</strong> <strong>হ্যারি হেস (1961)</strong></li>
    <li><strong>মূল প্রক্রিয়া:</strong> মধ্য-মহাসাগরীয় শৈলশিরা = নতুন ভূত্বক গঠনের অঞ্চল; ফাটল দিয়ে ম্যাগমা উঠে কঠিন হয়ে পুরনো ভূত্বককে মহাদেশীয় প্রান্তের দিকে ঠেলে দেয় &rarr; সমুদ্রখাতে (subduction) পুরনো ভূত্বক তলিয়ে যায়।</li>
    <li>সমুদ্রতল প্রসারিত হলেও পৃথিবীর মোট আয়তন একই থাকে — ধ্বংসপ্রাপ্ত ও সৃষ্ট ভূত্বক সমান।</li>
    <li><strong>পরিচলন স্রোত তত্ত্ব (আর্থার হোমস):</strong> গুরুমণ্ডলের তেজস্ক্রিয় মৌল স্থায়ী পরিচলন স্রোত তৈরি করে &rarr; প্লেট টেকটনিক্সের প্রধান চালিকাশক্তি।</li>
  </ul>

  <h2 class="hand-sec">4.5 প্লেট টেকটনিক্স</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>ধারণা বিকশিত:</strong> 1967; শব্দটি প্রবর্তন করেন <strong>জে.টি. উইলসন (1965)</strong></li>
    <li><strong>সমন্বিত তত্ত্ব:</strong> মহাদেশীয় সঞ্চারণ + সমুদ্রতল প্রসারণ + প্লেট টেকটনিক্স = বৈশ্বিক প্লেট টেকটনিক্স</li>
  </ul>
  [[visual:geo-plate-boundaries]]

  <h3 class="hand-sub">টেকটনিক প্লেটসমূহ</h3>
  <table class="hand-table">
    <thead><tr><th>শ্রেণি</th><th>সংখ্যা</th><th>উদাহরণ</th><th>বিশেষ নোট</th></tr></thead>
    <tbody>
      <tr><td><strong>প্রধান প্লেট (Major)</strong></td><td>7</td><td>ইউরেশীয়, অ্যান্টার্কটিক, উত্তর আমেরিকান, দক্ষিণ আমেরিকান, প্রশান্ত, ইন্দো-অস্ট্রেলিয়ান, আফ্রিকান</td><td>প্রশান্ত প্লেট = বৃহত্তম মহাসাগরীয় প্লেট (পৃথিবীর ১/৫); ইউরেশীয় = বৃহত্তম মহাদেশীয় প্লেট</td></tr>
      <tr><td><strong>গৌণ প্লেট (Minor)</strong></td><td>~20</td><td>কোকোস, নাজকা, আরবীয়, ফিলিপাইন, ক্যারোলিন, ফিজি (Fuji)</td><td>প্রধানত অভিসারী সীমান্তে অবস্থিত</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">প্লেট চলনের হার</h3>
  <ul class="hand-list hand-check">
    <li><strong>সবচেয়ে ধীর:</strong> আর্কটিক শৈলশিরা — <strong>&lt;2.5 সেমি/বছর</strong></li>
    <li><strong>সবচেয়ে দ্রুত:</strong> পূর্ব প্রশান্ত শৈলশিরা — <strong>&gt;15 সেমি/বছর</strong></li>
    <li><strong>ভারতীয় প্লেট:</strong> <strong>~5 সেমি/বছর</strong> (এখনও উত্তরদিকে সরছে)</li>
  </ul>

  <h3 class="hand-sub">প্লেট সীমান্তের ধরন</h3>
  <table class="hand-table">
    <thead><tr><th>সীমান্তের ধরন</th><th>গতিবিধি</th><th>সৃষ্ট ভূমিরূপ</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>গঠনমূলক / অপসারী (Divergent)</strong></td><td>প্লেট দূরে সরে যায়</td><td>মধ্য-মহাসাগরীয় শৈলশিরা, গ্রস্ত উপত্যকা, নতুন মহাসাগরীয় ভূত্বক</td><td>মধ্য-আটলান্টিক শৈলশিরা; লোহিত সাগর; পূর্ব প্রশান্ত শৈলশিরা</td></tr>
      <tr><td><strong>বিনাশমূলক / অভিসারী (Convergent)</strong></td><td>প্লেট সংঘর্ষ হয়</td><td>O-C: খাত + ভঙ্গিল পর্বত + আগ্নেয়গিরি; O-O: খাত + আগ্নেয় দ্বীপ; C-C: বৃহৎ ভঙ্গিল পর্বত (আগ্নেয়গিরি নেই)</td><td>আন্দিজ (O-C); জাপান/ফিলিপাইন (O-O); হিমালয় (C-C)</td></tr>
      <tr><td><strong>সংরক্ষণশীল / নিরপেক্ষ (Transform)</strong></td><td>অনুভূমিকভাবে পাশ কাটিয়ে চলে</td><td>কোনো ভূত্বক সৃষ্টি/ধ্বংস হয় না; প্রবল ভূমিকম্প; ট্রান্সফর্ম চ্যুতি</td><td>সান আন্দ্রেয়াস চ্যুতি, ক্যালিফোর্নিয়া</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">হিমালয়ের গঠন — সময়রেখা</h3>
  <table class="hand-table">
    <thead><tr><th>সময়কাল</th><th>ঘটনা</th></tr></thead>
    <tbody>
      <tr><td><strong>~225 mya</strong></td><td>ভারত অস্ট্রেলীয় উপকূলের কাছে দ্বীপ ছিল; টেথিস সাগর দ্বারা এশিয়া থেকে বিচ্ছিন্ন</td></tr>
      <tr><td><strong>~200 mya</strong></td><td>প্যানজিয়া ভাঙার পর ভারত উত্তরদিকে সরতে শুরু করে</td></tr>
      <tr><td><strong>~140 mya</strong></td><td>ভারত 50°S অক্ষাংশে অবস্থিত</td></tr>
      <tr><td><strong>~60 mya</strong></td><td>দাক্ষিণাত্য ট্র্যাপ আগ্নেয় অগ্ন্যুৎপাত</td></tr>
      <tr><td><strong>~40–50 mya</strong></td><td>এশীয় প্লেটের সাথে ভারতের সংঘর্ষ &rarr; হিমালয়ের দ্রুত উত্থান; ভারতীয় প্লেট কিছুটা নিচে প্রবেশ করে</td></tr>
      <tr><td><strong>বর্তমান</strong></td><td>ভারতীয় প্লেট <strong>~5 সেমি/বছর</strong> বেগে উত্তরদিকে সরছে; হিমালয় এখনও উঁচু হচ্ছে</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">তথ্য</span>
    সংঘর্ষরত প্লেটের মাঝে চাপে পড়ে <strong>টেথিস সাগরের</strong> পলি উত্থিত হয়ে <strong>হিমালয়</strong> গঠন করে। সাবডাকশনের ফলে সৃষ্ট খাত পরে নদীর পলিতে ভরাট হয়ে <strong>উত্তর ভারতের বিশাল সমভূমি (গাঙ্গেয় সমভূমি)</strong> তৈরি করে।
  </div>
</div>`;

const CH4_EN_TAKEAWAYS = [
  "Most abundant elements in the crust: O > Si > Al > Fe.",
  "Igneous = primary rocks (granite, basalt); sedimentary = fossils (75% of surface area).",
  "Limestone → marble; sandstone → quartzite; shale → slate; granite → gneiss.",
  "Continental Drift: Alfred Wegener (1912); Pangaea + Panthalassa.",
  "Sea Floor Spreading: Harry Hess (1961); convection currents: Arthur Holmes.",
  "Pacific = largest plate; Indian plate moves ~5 cm/year northward.",
  "Divergent → ridges; convergent → trenches & fold mountains; transform → San Andreas Fault.",
];

const CH4_BN_TAKEAWAYS = [
  "ভূত্বকে সর্বাধিক মৌল: O > Si > Al > Fe।",
  "আগ্নেয় = প্রাথমিক শিলা (গ্রানাইট, ব্যাসল্ট); পাললিক = জীবাশ্মযুক্ত (পৃষ্ঠের 75%)।",
  "চুনাপাথর → মার্বেল; বেলেপাথর → কোয়ার্টজাইট; শেল → স্লেট; গ্রানাইট → নিস।",
  "মহাদেশীয় সঞ্চারণ: আলফ্রেড ওয়েগনার (1912); প্যানজিয়া + প্যানথালাসা।",
  "সমুদ্রতল প্রসারণ: হ্যারি হেস (1961); পরিচলন স্রোত: আর্থার হোমস।",
  "প্রশান্ত = বৃহত্তম প্লেট; ভারতীয় প্লেট বছরে ~5 সেমি উত্তরদিকে সরে।",
  "অপসারী → শৈলশিরা; অভিসারী → খাত ও ভঙ্গিল পর্বত; নিরপেক্ষ → সান আন্দ্রেয়াস চ্যুতি।",
];

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

const UPDATES = [
  {
    id: "ch-physgeo-03",
    expectedH2: 6,
    readTime: 18,
    enSummary: CH3_EN_SUMMARY,
    bnSummary: CH3_BN_SUMMARY,
    enHtml: CH3_EN_HTML,
    bnHtml: CH3_BN_HTML,
    enTakeaways: CH3_EN_TAKEAWAYS,
    bnTakeaways: CH3_BN_TAKEAWAYS,
  },
  {
    id: "ch-physgeo-04",
    expectedH2: 5,
    readTime: 18,
    enSummary: CH4_EN_SUMMARY,
    bnSummary: CH4_BN_SUMMARY,
    enHtml: CH4_EN_HTML,
    bnHtml: CH4_BN_HTML,
    enTakeaways: CH4_EN_TAKEAWAYS,
    bnTakeaways: CH4_BN_TAKEAWAYS,
  },
];

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  try {
    for (const u of UPDATES) {
      const res = await pool.query(
        "SELECT bn_content FROM learning_chapters WHERE id = $1",
        [u.id]
      );
      if (!res.rows[0]) throw new Error(`${u.id} not found`);
      const nextBn = {
        ...(res.rows[0].bn_content || {}),
        summary: u.bnSummary,
        contentHtml: u.bnHtml,
        keyTakeaways: u.bnTakeaways,
      };

      await pool.query(
        `UPDATE learning_chapters
            SET summary = $1,
                content_html = $2,
                key_takeaways = $3::jsonb,
                bn_content = $4::jsonb,
                read_time_minutes = $5,
                updated_at = NOW()
          WHERE id = $6`,
        [
          u.enSummary,
          u.enHtml,
          JSON.stringify(u.enTakeaways),
          JSON.stringify(nextBn),
          u.readTime,
          u.id,
        ]
      );

      const check = (
        await pool.query(
          `SELECT status, content_html, key_takeaways, bn_content,
                  jsonb_array_length(quiz) AS en_q,
                  jsonb_array_length(bn_content->'quiz') AS bn_q
             FROM learning_chapters WHERE id = $1`,
          [u.id]
        )
      ).rows[0];

      const enH2 = [...check.content_html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((x) =>
        x[1].replace(/<[^>]+>/g, "").trim()
      );
      const bnH2 = [...check.bn_content.contentHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((x) =>
        x[1].replace(/<[^>]+>/g, "").trim()
      );
      const enTok = [...check.content_html.matchAll(/\[\[visual:([^\]]+)\]\]/g)].map((x) => x[1]);
      const bnTok = [...check.bn_content.contentHtml.matchAll(/\[\[visual:([^\]]+)\]\]/g)].map((x) => x[1]);
      const vis = await pool.query("SELECT id FROM learning_visuals WHERE id = ANY($1)", [
        [...new Set([...enTok, ...bnTok])],
      ]);

      console.log(`\n=== ${u.id} (${check.status}) ===`);
      console.log(`EN chars: ${check.content_html.length} | BN chars: ${check.bn_content.contentHtml.length}`);
      console.log(`EN h2 (${enH2.length}, expected ${u.expectedH2}):`, enH2);
      console.log(`BN h2 (${bnH2.length}, expected ${u.expectedH2}):`, bnH2);
      console.log(`EN takeaways: ${check.key_takeaways.length} | BN takeaways: ${check.bn_content.keyTakeaways.length}`);
      console.log(`EN quiz: ${check.en_q} | BN quiz: ${check.bn_q}`);
      console.log(`Tokens EN: ${enTok.join(", ")} | BN: ${bnTok.join(", ")} | Verified in DB: ${vis.rows.map((v) => v.id).join(", ")}`);
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
