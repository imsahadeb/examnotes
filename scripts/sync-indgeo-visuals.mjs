// 14 crisp editorial bilingual (EN + BN) SVG maps & diagrams for Indian Geography
// All India maps use the official Survey of India outline (simplified from DataMeet india-soi.geojson)
import { INDIA_MAINLAND, INDIA_ISLANDS, project, ringToPath, lineToPath } from "./india-outline-data.mjs";

const FONT = 'font-family="Inter, Noto Sans Bengali, system-ui, Arial, sans-serif"';

// Shared real India base map wrapper (760 x 540 atlas canvas)
function atlasShell({ title, legend = "", body = "", landFill = "#f5efe6", border = "#1e3a8a", ox = 165, oy = 42, w = 440, h = 478, bn = false }) {
  const mainD = ringToPath(INDIA_MAINLAND, ox, oy, w, h);
  const islD = INDIA_ISLANDS.map((r) => ringToPath(r, ox, oy, w, h)).join(" ");
  const [ax, ay] = project(71.5, 14.5, ox, oy, w, h);
  const [bx, by] = project(88.5, 14.8, ox, oy, w, h);
  const seaA = bn ? "আরব সাগর" : "Arabian Sea";
  const seaB = bn ? "বঙ্গোপসাগর" : "Bay of Bengal";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 540" width="760" height="540" role="img" ${FONT}>
  <defs>
    <clipPath id="indClip"><path d="${mainD} ${islD}"/></clipPath>
  </defs>
  <rect width="760" height="540" fill="#ffffff"/>
  <text x="18" y="25" font-size="14" font-weight="700" fill="#1e3a8a">${title}</text>
  <rect x="18" y="36" width="724" height="490" fill="#e8f1fb" stroke="#cbd5e1"/>
  <!-- Slight ocean graticule -->
  ${[10, 15, 20, 25, 30, 35].map((lat) => { const [, y] = project(70, lat, ox, oy, w, h); return `<line x1="18" y1="${y}" x2="742" y2="${y}" stroke="#cbd5e1" stroke-width="0.6" stroke-dasharray="2 4"/>`; }).join("")}
  ${[70, 75, 80, 85, 90, 95].map((lon) => { const [x] = project(lon, 20, ox, oy, w, h); return `<line x1="${x}" y1="36" x2="${x}" y2="526" stroke="#cbd5e1" stroke-width="0.6" stroke-dasharray="2 4"/>`; }).join("")}
  <!-- Official India landmass -->
  <path d="${mainD}" fill="${landFill}" stroke="${border}" stroke-width="1.35"/>
  <path d="${islD}" fill="${landFill}" stroke="${border}" stroke-width="1"/>
  <!-- Sea names -->
  <text x="${ax - 12}" y="${ay}" text-anchor="middle" font-size="10.5" font-style="italic" fill="#1e3a8a" opacity="0.72">${seaA}</text>
  <text x="${bx + 6}" y="${by}" text-anchor="middle" font-size="10.5" font-style="italic" fill="#1e3a8a" opacity="0.72">${seaB}</text>
  <!-- Small N compass rose -->
  <g transform="translate(716,66)">
    <circle r="13" fill="#ffffff" fill-opacity="0.88" stroke="#94a3b8" stroke-width="0.9"/>
    <path d="M0,-9 L3,2 L0,-1 L-3,2 Z" fill="#1e3a8a"/>
    <text y="9" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e3a8a">N</text>
  </g>
  ${body}
  ${legend}
</svg>`;
}

function pin(lon, lat, label, color = "#b91c1c", dx = 7, dy = 3, anchor = "start", shape = "circle", ox = 165, oy = 42, w = 440, h = 478) {
  const [x, y] = project(lon, lat, ox, oy, w, h);
  let mark = `<circle cx="${x}" cy="${y}" r="4.2" fill="${color}" stroke="#ffffff" stroke-width="1.1"/>`;
  if (shape === "sq") mark = `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${color}" stroke="#ffffff" stroke-width="1"/>`;
  if (shape === "tri") mark = `<polygon points="${x},${y - 5.2} ${x + 4.8},${y + 3.8} ${x - 4.8},${y + 3.8}" fill="${color}" stroke="#ffffff" stroke-width="0.9"/>`;
  if (shape === "dia") mark = `<polygon points="${x},${y - 5.2} ${x + 4.8},${y} ${x},${y + 5.2} ${x - 4.8},${y}" fill="${color}" stroke="#ffffff" stroke-width="0.9"/>`;
  if (shape === "ring") mark = `<circle cx="${x}" cy="${y}" r="6.2" fill="none" stroke="${color}" stroke-width="2"/>`;
  return `${mark}<text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="9.5" font-weight="700" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">${label}</text>`;
}

function legendBox(title, items, x = 28, y = 412, w = 228) {
  const h = 24 + items.length * 16;
  const rows = items.map((it, i) => {
    const ry = y + 32 + i * 16;
    let sw = `<rect x="${x + 10}" y="${ry - 8}" width="11" height="9" fill="${it.c}"/>`;
    if (it.t === "line") sw = `<line x1="${x + 9}" y1="${ry - 3.5}" x2="${x + 22}" y2="${ry - 3.5}" stroke="${it.c}" stroke-width="2.6"/>`;
    if (it.t === "circle") sw = `<circle cx="${x + 15}" cy="${ry - 3.5}" r="4" fill="${it.c}"/>`;
    if (it.t === "tri") sw = `<polygon points="${x + 15},${ry - 8.5} ${x + 19.5},${ry} ${x + 10.5},${ry}" fill="${it.c}"/>`;
    if (it.t === "dia") sw = `<polygon points="${x + 15},${ry - 8.5} ${x + 19.5},${ry - 3.5} ${x + 15},${ry + 1.5} ${x + 10.5},${ry - 3.5}" fill="${it.c}"/>`;
    if (it.t === "ring") sw = `<circle cx="${x + 15}" cy="${ry - 3.5}" r="4.5" fill="none" stroke="${it.c}" stroke-width="1.8"/>`;
    return `${sw}<text x="${x + 28}" y="${ry}" font-size="9.8" font-weight="600" fill="#1e293b">${it.l}</text>`;
  }).join("");
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff" fill-opacity="0.94" stroke="#cbd5e1"/><text x="${x + 10}" y="${y + 15}" font-size="9.5" font-weight="700" fill="#1e3a8a">${title}</text>${rows}`;
}

// 1. Ch 1.2: India Latitudinal & Longitudinal Extent (Real SOI Map)
function svgIndiaExtent(bn = false) {
  const ox = 165, oy = 42, w = 440, h = 478;
  const [, yN] = project(75, 37.1, ox, oy, w, h);
  const [, yS] = project(77.5, 8.08, ox, oy, w, h);
  const [, yC] = project(78, 23.5, ox, oy, w, h);
  const [xW] = project(68.18, 23.5, ox, oy, w, h);
  const [xE] = project(97.42, 28, ox, oy, w, h);
  const [xIST] = project(82.5, 25, ox, oy, w, h);
  const [xP1, yP1] = project(77.5, 35.5, ox, oy, w, h);
  const [xP2, yP2] = project(77.5, 8.3, ox, oy, w, h);
  const [xW1, yW1] = project(68.6, 23.6, ox, oy, w, h);
  const [xE1, yE1] = project(97.1, 27.6, ox, oy, w, h);

  const body = `
  <line x1="90" y1="${yN}" x2="670" y2="${yN}" stroke="#1e3a8a" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="90" y1="${yS}" x2="670" y2="${yS}" stroke="#1e3a8a" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="${xW}" y1="48" x2="${xW}" y2="500" stroke="#1e3a8a" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="${xE}" y1="48" x2="${xE}" y2="500" stroke="#1e3a8a" stroke-width="1" stroke-dasharray="4 4"/>

  <line x1="90" y1="${yC}" x2="670" y2="${yC}" stroke="#b91c1c" stroke-width="1.8"/>
  <line x1="${xIST}" y1="48" x2="${xIST}" y2="500" stroke="#b91c1c" stroke-width="1.8"/>

  <text x="84" y="${yN + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e3a8a">37°6′ N</text>
  <text x="84" y="${yC + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="#b91c1c">23°30′ N</text>
  <text x="84" y="${yS + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e3a8a">8°4′ N</text>
  <text x="${xW}" y="516" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">68°7′ E</text>
  <text x="${xIST}" y="516" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">82°30′ E (IST)</text>
  <text x="${xE}" y="516" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">97°25′ E</text>

  <text x="676" y="${yC + 4}" font-size="9.5" font-weight="700" fill="#b91c1c">${bn ? "কর্কটক্রান্তি" : "Tropic of Cancer"}</text>

  <!-- N-S & E-W measure lines -->
  <line x1="${xP1}" y1="${yP1}" x2="${xP2}" y2="${yP2}" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2 2"/>
  <rect x="${xP1 - 44}" y="${(yP1 + yP2) / 2 - 10}" width="88" height="19" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="${xP1}" y="${(yP1 + yP2) / 2 + 3}" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">${bn ? "উ.–দ. 3,214 km" : "N–S 3,214 km"}</text>

  <line x1="${xW1}" y1="${yW1 - 24}" x2="${xE1}" y2="${yE1 + 40}" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2 2"/>
  <rect x="295" y="196" width="94" height="19" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="342" y="209" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">${bn ? "পূ.–প. 2,933 km" : "E–W 2,933 km"}</text>

  ${pin(76.8, 35.6, bn ? "ইন্দিরা কল" : "Indira Col", "#b91c1c", 8, 3)}
  ${pin(77.55, 8.08, bn ? "কন্যাকুমারী" : "Kanyakumari", "#b91c1c", -8, 13, "end")}
  ${pin(93.83, 6.75, bn ? "ইন্দিরা পয়েন্ট (6°45′N)" : "Indira Point (6°45′N)", "#b91c1c", -8, 4, "end")}
  ${pin(97.02, 28.28, bn ? "কিবিথু" : "Kibithu", "#b91c1c", -8, -7, "end")}
  ${pin(68.54, 23.62, bn ? "গুহার মোতি" : "Guhar Moti", "#b91c1c", -8, -6, "end")}
  `;

  return atlasShell({
    title: bn ? "ভারতের অক্ষাংশীয় ও দ্রাঘিমাগত বিস্তার (Survey of India)" : "Latitudinal & Longitudinal Extent of India (Survey of India)",
    body,
    bn,
  });
}

// 2. Ch 2: Five Major Physiographic Divisions (Real SOI Map, clipped zones)
function svgPhysioMap(bn = false) {
  const ox = 165, oy = 42, w = 440, h = 478;
  const poly = (pts, fill) => `<polygon points="${pts.map(([lo, la]) => project(lo, la, ox, oy, w, h).join(",")).join(" ")}" fill="${fill}" opacity="0.82"/>`;

  const body = `<g clip-path="url(#indClip)">
    <!-- Peninsular Plateau base -->
    ${poly([[68, 25], [88, 25], [86, 12], [77, 8], [73, 18]], "#e6ccb2")}
    <!-- Meghalaya Plateau -->
    ${poly([[89.5, 25.2], [93, 25.2], [93, 26.2], [89.5, 26.2]], "#e6ccb2")}
    <!-- Northern Plains -->
    ${poly([[73, 32], [80, 29.8], [89, 27], [96, 27.6], [96, 25.4], [89, 22], [87, 22.8], [82, 25.4], [76, 27.2], [72.5, 29.5]], "#bbf7d0")}
    <!-- Thar Desert -->
    ${poly([[68, 29.6], [73.6, 29.5], [73.2, 25.2], [68, 24]], "#fde68a")}
    <!-- Himalayas & Trans-Himalayas -->
    ${poly([[72, 38], [81, 32], [89, 28.5], [98, 29.6], [98, 22], [93, 22], [93, 26], [89, 26.8], [80, 29.5], [74, 32.5]], "#d6a27a")}
    <!-- Coastal Plains strips -->
    ${poly([[68, 24.5], [72.8, 24], [73.4, 18], [76.5, 8], [78, 8], [74.4, 18], [73.2, 24]], "#99d5c9")}
    ${poly([[77.5, 8], [80.8, 13], [82.5, 16.5], [87.6, 22], [88.5, 21.5], [83, 15.5], [80, 10], [77.5, 7.5]], "#99d5c9")}
  </g>
  <text x="${project(77.5, 34, ox, oy, w, h)[0]}" y="${project(77.5, 34, ox, oy, w, h)[1]}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c2d12">${bn ? "হিমালয়" : "HIMALAYAS"}</text>
  <text x="${project(81, 27, ox, oy, w, h)[0]}" y="${project(81, 27, ox, oy, w, h)[1]}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">${bn ? "উত্তর সমভূমি" : "NORTHERN PLAINS"}</text>
  <text x="${project(71.2, 26.8, ox, oy, w, h)[0]}" y="${project(71.2, 26.8, ox, oy, w, h)[1]}" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">${bn ? "থর" : "THAR"}</text>
  <text x="${project(78, 18.5, ox, oy, w, h)[0]}" y="${project(78, 18.5, ox, oy, w, h)[1]}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">${bn ? "দাক্ষিণাত্য" : "DECCAN"}</text>
  <text x="${project(78, 17, ox, oy, w, h)[0]}" y="${project(78, 17, ox, oy, w, h)[1]}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">${bn ? "মালভূমি" : "PLATEAU"}</text>
  <text x="${project(85, 23.6, ox, oy, w, h)[0]}" y="${project(85, 23.6, ox, oy, w, h)[1]}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">${bn ? "ছোটনাগপুর" : "Chotanagpur"}</text>
  <text x="${project(73.6, 26, ox, oy, w, h)[0]}" y="${project(73.6, 26, ox, oy, w, h)[1]}" font-size="8.2" font-weight="700" fill="#475569">${bn ? "আরাবল্লী" : "Aravalli"}</text>
  <text x="${project(77, 22.8, ox, oy, w, h)[0]}" y="${project(77, 22.8, ox, oy, w, h)[1]}" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">${bn ? "বিন্ধ্য · সাতপুরা" : "Vindhya · Satpura"}</text>
  `;

  const legend = legendBox(bn ? "ভূপ্রাকৃতিক বিভাগ" : "Physiographic Divisions", [
    { c: "#d6a27a", l: bn ? "হিমালয় ও ট্রান্স-হিমালয়" : "Himalayas & Trans-Himalayas" },
    { c: "#bbf7d0", l: bn ? "উত্তর সমভূমি" : "Northern Plains" },
    { c: "#fde68a", l: bn ? "থর মরুভূমি" : "Thar Desert" },
    { c: "#e6ccb2", l: bn ? "উপদ্বীপীয় মালভূমি" : "Peninsular Plateau" },
    { c: "#99d5c9", l: bn ? "উপকূলীয় সমভূমি" : "Coastal Plains" },
  ], 26, 412, 206);

  return atlasShell({ title: bn ? "ভারতের পাঁচটি প্রধান ভূপ্রাকৃতিক বিভাগ" : "Five Major Physiographic Divisions of India", body, legend, bn });
}

// 3. Ch 2.2: Himalaya Cross-Section (Schematic)
function svgHimalayaCrossSection(bn = false) {
  const t = bn
    ? {
        title: "হিমালয়ের দক্ষিণ–উত্তর প্রস্থচ্ছেদ (প্রতীকী)",
        south: "← দক্ষিণ", north: "উত্তর →",
        z1: "উত্তর সমভূমি", z1s: "< 300 m",
        z2: "শিবালিক (বহিঃ)", z2s: "600–1,500 m",
        z3: "হিমাচল (মধ্য)", z3s: "3,500–4,500 m",
        z4: "হিমাদ্রি (বৃহৎ)", z4s: "গড় 6,100 m",
        z5: "ট্রান্স-হিমালয়", z5s: "কারাকোরাম, লাদাখ, জাস্কার",
        everest: "এভারেস্ট 8,849 m", duns: "দুন",
      }
    : {
        title: "South–North Cross-Section of the Himalayas (Schematic)",
        south: "← South", north: "North →",
        z1: "Northern Plains", z1s: "< 300 m",
        z2: "Shivaliks (Outer)", z2s: "600–1,500 m",
        z3: "Himachal (Lesser)", z3s: "3,500–4,500 m",
        z4: "Himadri (Greater)", z4s: "avg 6,100 m",
        z5: "Trans-Himalaya", z5s: "Karakoram, Ladakh, Zaskar",
        everest: "Everest 8,849 m", duns: "Duns",
      };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 250" width="760" height="250" role="img" ${FONT}>
  <rect width="760" height="250" fill="#ffffff"/>
  <text x="20" y="24" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <rect x="20" y="36" width="720" height="156" fill="#eff6ff" stroke="#e5e7eb"/>
  <path d="M 20 182 L 152 182 L 178 148 L 214 166 L 266 130 L 308 152 L 352 110 L 392 128 L 448 64 L 472 90 L 498 76 L 542 122 L 740 122 L 740 192 L 20 192 Z" fill="#92400e" fill-opacity="0.72" stroke="#78350f" stroke-width="1.2"/>
  <path d="M 432 82 L 448 64 L 462 80 L 451 86 L 441 79 Z" fill="#ffffff"/>
  <path d="M 484 94 L 498 76 L 512 91 L 500 97 Z" fill="#ffffff"/>
  <line x1="152" y1="54" x2="152" y2="192" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="252" y1="54" x2="252" y2="192" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="398" y1="54" x2="398" y2="192" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="542" y1="54" x2="542" y2="192" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>
  <rect x="132" y="46" width="40" height="17" fill="#ffffff" stroke="#1e3a8a"/><text x="152" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">MFT</text>
  <rect x="232" y="46" width="40" height="17" fill="#ffffff" stroke="#1e3a8a"/><text x="252" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">MBT</text>
  <rect x="378" y="46" width="40" height="17" fill="#ffffff" stroke="#b91c1c"/><text x="398" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">MCT</text>
  <text x="448" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">${t.everest}</text>
  <text x="218" y="156" text-anchor="middle" font-size="10" font-weight="600" fill="#ffffff">${t.duns}</text>
  <text x="86" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">${t.z1}</text><text x="86" y="224" text-anchor="middle" font-size="9.5" fill="#64748b">${t.z1s}</text>
  <text x="202" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">${t.z2}</text><text x="202" y="224" text-anchor="middle" font-size="9.5" fill="#64748b">${t.z2s}</text>
  <text x="325" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">${t.z3}</text><text x="325" y="224" text-anchor="middle" font-size="9.5" fill="#64748b">${t.z3s}</text>
  <text x="470" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">${t.z4}</text><text x="470" y="224" text-anchor="middle" font-size="9.5" fill="#64748b">${t.z4s}</text>
  <text x="641" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">${t.z5}</text><text x="641" y="224" text-anchor="middle" font-size="9.2" fill="#64748b">${t.z5s}</text>
  <text x="24" y="242" font-size="9.5" fill="#64748b">${t.south}</text><text x="736" y="242" text-anchor="end" font-size="9.5" fill="#64748b">${t.north}</text>
</svg>`;
}

// 4. Ch 2.6: Himalayan Peaks, Syntaxial Bends & Passes (Real SOI Map)
function svgHimalayaPassesMap(bn = false) {
  const ox = 165, oy = 42, w = 440, h = 478;
  const arc = (coords, col, sw = 2.6) => `<path d="${lineToPath(coords, ox, oy, w, h)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const body = `
  ${arc([[73.2, 36.2], [75.5, 35.8], [78.2, 34.8]], "#78350f", 3)}
  ${arc([[74.2, 34.8], [77.5, 32.5], [81.5, 30.2], [86.5, 28.2], [91.5, 27.9], [95.5, 29.2]], "#b45309", 3.5)}
  ${arc([[95.5, 28.0], [94.8, 26.2], [93.6, 24.5], [92.8, 23.0]], "#047857", 3)}
  ${pin(76.5, 35.88, "K2 (8,611 m)", "#1e3a8a", 6, -4, "start", "tri")}
  ${pin(74.59, 35.24, bn ? "নাঙ্গা পর্বত" : "Nanga Parbat (W)", "#1e3a8a", -7, 4, "end", "tri")}
  ${pin(79.97, 30.37, bn ? "নন্দা দেবী" : "Nanda Devi", "#1e3a8a", 6, 4, "start", "tri")}
  ${pin(86.92, 27.98, bn ? "এভারেস্ট" : "Everest", "#1e3a8a", 0, -8, "middle", "tri")}
  ${pin(88.15, 27.7, bn ? "কাঞ্চনজঙ্ঘা" : "Kanchenjunga", "#1e3a8a", 7, 10, "start", "tri")}
  ${pin(95.05, 29.63, bn ? "নামচা বারওয়া" : "Namche Barwa (E)", "#1e3a8a", -7, -7, "end", "tri")}
  ${pin(75.47, 34.28, "Zoji La", "#b91c1c", -7, 11, "end")}
  ${pin(77.25, 32.37, "Rohtang", "#b91c1c", -7, 11, "end")}
  ${pin(78.73, 31.8, "Shipki La", "#b91c1c", 6, 4)}
  ${pin(80.95, 30.23, "Lipu Lekh", "#b91c1c", 6, 13)}
  ${pin(88.83, 27.39, "Nathu La", "#b91c1c", 6, -2)}
  ${pin(92.42, 27.27, "Bomdi La", "#b91c1c", 6, 4)}
  ${pin(97.35, 28.15, "Diphu", "#b91c1c", -6, 12, "end")}
  `;
  const legend = legendBox(bn ? "নির্দেশিকা" : "Legend", [
    { t: "tri", c: "#1e3a8a", l: bn ? "প্রধান শৃঙ্গ ও বাঁক" : "Major Peak / Bend" },
    { t: "circle", c: "#b91c1c", l: bn ? "গুরুত্বপূর্ণ গিরিপথ" : "Important Pass" },
    { t: "line", c: "#b45309", l: bn ? "বৃহৎ হিমালয়" : "Great Himalayas" },
    { t: "line", c: "#047857", l: bn ? "পূর্বাঞ্চল পাহাড়" : "Purvanchal Hills" },
  ], 26, 418, 198);

  return atlasShell({ title: bn ? "হিমালয়ের শৃঙ্গ, সিনট্যাক্সিয়াল বাঁক ও গিরিপথ" : "Himalayan Ranges, Syntaxial Bends & Key Passes", body, legend, bn });
}

// 5. Ch 2.16–2.18: Ghats, Coasts & Island Channels (Real SOI Map)
function svgGhatsCoastsMap(bn = false) {
  const ox = 165, oy = 42, w = 440, h = 478;
  const arc = (coords, col, sw = 3) => `<path d="${lineToPath(coords, ox, oy, w, h)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const [, y10] = project(92, 10.0, ox, oy, w, h);
  const [, y9] = project(73, 9.0, ox, oy, w, h);
  const [, y8] = project(73, 8.0, ox, oy, w, h);

  const body = `
  ${arc([[73.4, 20.6], [73.6, 17.5], [74.4, 15.0], [75.8, 12.2], [77.1, 9.2]], "#92400e", 3.2)}
  ${arc([[84.8, 19.3], [83.0, 17.5], [80.8, 15.2], [79.1, 13.0], [77.8, 11.4]], "#b45309", 2.4)}
  <!-- Dashed channels -->
  <line x1="568" y1="${y10}" x2="652" y2="${y10}" stroke="#b91c1c" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="656" y="${y10 + 3}" font-size="8.8" font-weight="700" fill="#b91c1c">10° Ch.</text>
  <line x1="205" y1="${y9}" x2="292" y2="${y9}" stroke="#b91c1c" stroke-width="1.1" stroke-dasharray="3 3"/>
  <text x="200" y="${y9 + 3}" text-anchor="end" font-size="8.6" font-weight="700" fill="#b91c1c">9° Ch.</text>
  <line x1="205" y1="${y8}" x2="292" y2="${y8}" stroke="#1e3a8a" stroke-width="1.1" stroke-dasharray="3 3"/>
  <text x="200" y="${y8 + 3}" text-anchor="end" font-size="8.6" font-weight="700" fill="#1e3a8a">8° Ch.</text>
  ${pin(77.06, 10.17, "Anaimudi (2,695m)", "#1e3a8a", -7, 4, "end", "tri")}
  ${pin(82.99, 18.23, "Jindhagada", "#1e3a8a", 6, -3, "start", "tri")}
  ${pin(85.32, 19.72, "Chilika", "#047857", 6, 4)}
  ${pin(80.32, 13.56, "Pulicat", "#047857", 6, 4)}
  ${pin(76.4, 9.6, "Vembanad", "#047857", -7, 4, "end")}
  ${pin(93.86, 12.28, "Barren Is.", "#b91c1c", 6, 2)}
  ${pin(93.0, 13.18, "Saddle Peak", "#1e3a8a", 6, -3, "start", "tri")}
  ${pin(93.83, 6.75, "Indira Pt (6°45′N)", "#b91c1c", -7, 4, "end")}
  <text x="${project(71.8, 17.6, ox, oy, w, h)[0]}" y="${project(71.8, 17.6, ox, oy, w, h)[1]}" text-anchor="end" font-size="9" font-weight="700" fill="#0f766e">${bn ? "কোঙ্কন" : "Konkan"}</text>
  <text x="${project(73.6, 12.0, ox, oy, w, h)[0]}" y="${project(73.6, 12.0, ox, oy, w, h)[1]}" text-anchor="end" font-size="9" font-weight="700" fill="#0f766e">${bn ? "মালাবার" : "Malabar"}</text>
  <text x="${project(81.5, 11.4, ox, oy, w, h)[0]}" y="${project(81.5, 11.4, ox, oy, w, h)[1]}" font-size="9" font-weight="700" fill="#0f766e">${bn ? "করমণ্ডল" : "Coromandel"}</text>
  <text x="${project(86.2, 20.6, ox, oy, w, h)[0]}" y="${project(86.2, 20.6, ox, oy, w, h)[1]}" font-size="9" font-weight="700" fill="#0f766e">${bn ? "উৎকল" : "Utkal"}</text>
  `;
  const legend = legendBox(bn ? "নির্দেশিকা" : "Legend", [
    { t: "line", c: "#92400e", l: bn ? "পশ্চিমঘাট (অবিচ্ছিন্ন)" : "Western Ghats (continuous)" },
    { t: "line", c: "#b45309", l: bn ? "পূর্বঘাট (বিচ্ছিন্ন)" : "Eastern Ghats (dissected)" },
    { t: "circle", c: "#047857", l: bn ? "প্রধান উপকূলীয় হ্রদ" : "Major Coastal Lake" },
    { t: "circle", c: "#b91c1c", l: bn ? "দ্বীপ / আগ্নেয়গিরি" : "Island / Volcano" },
  ], 26, 418, 212);

  return atlasShell({ title: bn ? "পশ্চিম ও পূর্বঘাট, উপকূলীয় সমভূমি ও দ্বীপ প্রণালী" : "Western & Eastern Ghats, Coastal Plains & Island Channels", body, legend, bn });
}

// 6. Ch 3: Major River Systems of India (Real SOI Map)
function svgRiversMap(bn = false) {
  const ox = 165, oy = 42, w = 440, h = 478;
  const rv = (coords, col, sw = 2.0) => `<path d="${lineToPath(coords, ox, oy, w, h)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lbl = (lon, lat, text, col = "#1e3a8a", dx = 0, dy = -4) => {
    const [x, y] = project(lon, lat, ox, oy, w, h);
    return `<text x="${x + dx}" y="${y + dy}" text-anchor="middle" font-size="8.6" font-weight="700" fill="${col}" stroke="#ffffff" stroke-width="2.2" paint-order="stroke">${text}</text>`;
  };
  const body = `
  <!-- Himalayan Rivers (Navy) -->
  ${rv([[81.5, 31.2], [78.8, 33.9], [75.8, 35.4], [73.4, 34.4], [71.8, 32.0]], "#1e3a8a", 2.3)}
  ${rv([[78.9, 30.9], [78.0, 29.8], [80.0, 27.6], [83.0, 25.5], [86.0, 25.3], [88.2, 24.4], [89.4, 23.0]], "#1e3a8a", 2.6)}
  ${rv([[78.4, 31.0], [77.2, 28.6], [78.0, 27.1], [81.8, 25.4]], "#1e3a8a", 1.7)}
  ${rv([[82.0, 30.5], [80.8, 28.0], [83.8, 26.0], [84.6, 25.7]], "#1e3a8a", 1.4)}
  ${rv([[86.8, 27.4], [87.2, 25.5]], "#1e3a8a", 1.4)}
  ${rv([[81.7, 22.7], [83.0, 24.2], [84.8, 25.6]], "#1e3a8a", 1.4)}
  ${rv([[75.8, 22.5], [76.2, 25.1], [78.8, 26.5]], "#1e3a8a", 1.4)}
  ${rv([[80.8, 31.1], [78.6, 31.8], [76.4, 31.4], [74.4, 30.8], [72.2, 29.4]], "#1e3a8a", 1.7)}
  ${rv([[82.5, 30.0], [88.0, 29.2], [94.8, 29.6], [95.0, 27.9], [91.5, 26.2], [89.8, 25.6], [89.8, 23.8]], "#1e3a8a", 2.3)}
  <!-- East-Flowing Peninsular (Emerald) -->
  ${rv([[81.9, 20.3], [83.8, 21.5], [86.5, 20.3]], "#047857", 2.1)}
  ${rv([[73.5, 19.9], [77.8, 19.0], [80.3, 18.0], [82.2, 16.6]], "#047857", 2.4)}
  ${rv([[73.7, 17.9], [76.2, 16.6], [79.0, 16.5], [81.0, 15.8]], "#047857", 2.2)}
  ${rv([[75.5, 12.4], [77.6, 11.4], [79.8, 11.1]], "#047857", 2.1)}
  <!-- West-Flowing Peninsular (Crimson) -->
  ${rv([[81.7, 22.7], [78.2, 22.9], [75.0, 22.1], [72.7, 21.7]], "#b91c1c", 2.4)}
  ${rv([[78.2, 21.8], [75.2, 21.1], [72.6, 21.1]], "#b91c1c", 2.0)}
  ${rv([[74.8, 22.6], [74.2, 23.8], [73.4, 23.2], [72.6, 22.3]], "#b91c1c", 1.5)}
  ${rv([[74.6, 26.5], [72.4, 25.4], [71.1, 24.6]], "#b91c1c", 1.5)}

  ${lbl(75.3, 35.1, "Indus")}
  ${lbl(75.6, 31.3, "Sutlej")}
  ${lbl(81.5, 27.1, "Ganga", "#1e3a8a", 4, 12)}
  ${lbl(78.6, 27.4, "Yamuna")}
  ${lbl(87.2, 26.6, "Kosi")}
  ${lbl(92.4, 26.8, "Brahmaputra")}
  ${lbl(84.4, 21.0, "Mahanadi", "#047857")}
  ${lbl(78.6, 18.8, "Godavari", "#047857")}
  ${lbl(77.8, 16.2, "Krishna", "#047857")}
  ${lbl(77.9, 10.9, "Kaveri", "#047857", 0, 12)}
  ${lbl(76.8, 22.8, "Narmada", "#b91c1c")}
  ${lbl(75.8, 20.8, "Tapi", "#b91c1c", 0, 11)}
  ${lbl(72.3, 25.8, "Luni", "#b91c1c")}
  ${lbl(73.8, 23.8, "Mahi", "#b91c1c")}
  `;
  const legend = legendBox(bn ? "নদী ব্যবস্থা" : "River Systems", [
    { t: "line", c: "#1e3a8a", l: bn ? "হিমালয়ান নদী" : "Himalayan Rivers" },
    { t: "line", c: "#047857", l: bn ? "পূর্ববাহিনী উপদ্বীপীয়" : "East-flowing Peninsular" },
    { t: "line", c: "#b91c1c", l: bn ? "পশ্চিমবাহিনী উপদ্বীপীয়" : "West-flowing Peninsular" },
  ], 26, 434, 210);

  return atlasShell({ title: bn ? "ভারতের প্রধান নদ-নদী ব্যবস্থা (Survey of India)" : "Major River Systems of India (Survey of India)", body, legend, landFill: "#f7f3eb", bn });
}

// 7. Ch 3.4: Lengths of Major Indian Rivers (Bar Chart)
function svgRiverLengths(bn = false) {
  const rivers = bn
    ? [
        { name: "গঙ্গা", km: 2525, type: "h" }, { name: "গোদাবরী", km: 1465, type: "e" },
        { name: "কৃষ্ণা", km: 1400, type: "e" }, { name: "যমুনা", km: 1376, type: "h" },
        { name: "নর্মদা", km: 1312, type: "w" }, { name: "মহানদী", km: 851, type: "e" },
        { name: "কাবেরী", km: 800, type: "e" }, { name: "তাপী", km: 724, type: "w" },
      ]
    : [
        { name: "Ganga", km: 2525, type: "h" }, { name: "Godavari", km: 1465, type: "e" },
        { name: "Krishna", km: 1400, type: "e" }, { name: "Yamuna", km: 1376, type: "h" },
        { name: "Narmada", km: 1312, type: "w" }, { name: "Mahanadi", km: 851, type: "e" },
        { name: "Kaveri", km: 800, type: "e" }, { name: "Tapi", km: 724, type: "w" },
      ];
  const color = { h: "#1e3a8a", e: "#047857", w: "#b91c1c" };
  const t = bn
    ? { title: "ভারতের প্রধান নদীগুলোর দৈর্ঘ্য (কিমি)", lh: "হিমালয়ান নদী", le: "পূর্ববাহিনী উপদ্বীপীয়", lw: "পশ্চিমবাহিনী উপদ্বীপীয়" }
    : { title: "Lengths of Major Indian Rivers (Approx. Total Length, km)", lh: "Himalayan river", le: "Peninsular — east-flowing (delta)", lw: "Peninsular — west-flowing (estuary)" };
  const rows = rivers.map((r, i) => {
    const y = 46 + i * 26;
    const w = Math.round((r.km / 2525) * 520);
    return `<text x="118" y="${y + 13}" text-anchor="end" font-size="11.5" font-weight="600" fill="#1e293b">${r.name}</text>
  <rect x="128" y="${y}" width="520" height="17" fill="#f1f5f9"/><rect x="128" y="${y}" width="${w}" height="17" fill="${color[r.type]}"/>
  <text x="${136 + w}" y="${y + 13}" font-size="11" font-weight="700" fill="${color[r.type]}">${r.km.toLocaleString("en-IN")} km</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 296" width="760" height="296" role="img" ${FONT}>
  <rect width="760" height="296" fill="#ffffff"/><text x="20" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <line x1="20" y1="34" x2="740" y2="34" stroke="#e5e7eb"/>${rows}<line x1="20" y1="260" x2="740" y2="260" stroke="#e5e7eb"/>
  <rect x="24" y="271" width="12" height="10" fill="#1e3a8a"/><text x="42" y="280" font-size="10.5" fill="#334155">${t.lh}</text>
  <rect x="180" y="271" width="12" height="10" fill="#047857"/><text x="198" y="280" font-size="10.5" fill="#334155">${t.le}</text>
  <rect x="420" y="271" width="12" height="10" fill="#b91c1c"/><text x="438" y="280" font-size="10.5" fill="#334155">${t.lw}</text>
</svg>`;
}

// 8. Ch 5: Natural Vegetation Map (Real SOI Map)
function svgVegMap(bn = false) {
  const ox = 165, oy = 42, w = 440, h = 478;
  const poly = (pts, fill) => `<polygon points="${pts.map(([lo, la]) => project(lo, la, ox, oy, w, h).join(",")).join(" ")}" fill="${fill}" opacity="0.86"/>`;
  const body = `<g clip-path="url(#indClip)">
    <!-- Base: Tropical Deciduous -->
    <rect x="18" y="36" width="724" height="490" fill="#84cc16" opacity="0.58"/>
    <!-- Tropical Thorn / Scrub -->
    ${poly([[68, 30.8], [75.8, 30.4], [75.5, 23], [68, 22]], "#e9c46a")}
    ${poly([[74.5, 19.8], [78.6, 19.2], [78.5, 13.8], [75.2, 13.8]], "#e9c46a")}
    <!-- Tropical Evergreen -->
    ${poly([[72.5, 19], [74.4, 18], [76.5, 10], [77.6, 8], [74, 8], [72, 14]], "#166534")}
    ${poly([[88.5, 26.8], [97.5, 28], [97.5, 21.5], [90, 21.5]], "#166534")}
    ${poly([[91.5, 14.5], [95, 14.5], [95, 6], [91.5, 6]], "#166534")}
    <!-- Montane / Alpine -->
    ${poly([[72, 38], [80.8, 32], [89, 28.5], [97.8, 29.8], [97.8, 27.6], [89, 27], [80, 30.4], [74, 33]], "#64748b")}
  </g>
  ${pin(88.9, 21.9, "Sundarbans", "#b91c1c", 6, 4)}
  ${pin(86.9, 20.7, "Bhitarkanika", "#b91c1c", 6, 4)}
  ${pin(79.77, 11.43, "Pichavaram", "#b91c1c", 6, 4)}
  ${pin(69.5, 22.8, "Kutch Mangroves", "#b91c1c", -6, 14, "end")}
  `;
  const legend = legendBox(bn ? "স্বাভাবিক উদ্ভিদ" : "Vegetation Zones", [
    { c: "#166534", l: bn ? "চিরহরিৎ অরণ্য" : "Tropical Evergreen" },
    { c: "#84cc16", l: bn ? "পর্ণমোচী / মৌসুমি" : "Tropical Deciduous" },
    { c: "#e9c46a", l: bn ? "কাঁটা ও ঝোপ অরণ্য" : "Tropical Thorn / Scrub" },
    { c: "#64748b", l: bn ? "পার্বত্য / আলপাইন" : "Montane / Alpine" },
    { t: "circle", c: "#b91c1c", l: bn ? "ম্যানগ্রোভ অঞ্চল" : "Mangrove Sites" },
  ], 26, 412, 194);
  return atlasShell({ title: bn ? "ভারতের স্বাভাবিক উদ্ভিদ অঞ্চল (৫টি প্রধান ধরন)" : "Natural Vegetation Zones of India (Five Major Types)", body, legend, bn });
}

// 9. Ch 5.7: ISFR 2023 Forest & Tree Cover Bar Chart
function svgForestCover(bn = false) {
  const rowsData = bn
    ? [
        { label: "অরণ্য আচ্ছাদন (Forest)", pct: 21.76, col: "#047857" },
        { label: "বৃক্ষ আচ্ছাদন (Tree)", pct: 3.41, col: "#10b981" },
        { label: "মোট অরণ্য + বৃক্ষ", pct: 25.17, col: "#1e3a8a" },
        { label: "নীতিগত লক্ষ্য (NFP 1988)", pct: 33.0, col: "#b91c1c" },
      ]
    : [
        { label: "Forest cover", pct: 21.76, col: "#047857" },
        { label: "Tree cover", pct: 3.41, col: "#10b981" },
        { label: "Forest + tree cover", pct: 25.17, col: "#1e3a8a" },
        { label: "Policy target (NFP 1988)", pct: 33.0, col: "#b91c1c" },
      ];
  const title = bn ? "ভারতের অরণ্য ও বৃক্ষ আচ্ছাদন (ISFR 2023)" : "Forest & Tree Cover of India (ISFR 2023)";
  const sub = bn ? "ভারতের মোট ভৌগোলিক ক্ষেত্রফলের শতাংশ — ISFR 2023" : "% of India's geographical area — ISFR 2023";
  const bars = rowsData.map((r, i) => {
    const y = 50 + i * 36;
    const w = Math.round((r.pct / 35) * 460);
    return `<text x="196" y="${y + 16}" text-anchor="end" font-size="11.5" font-weight="600" fill="#1e293b">${r.label}</text>
  <rect x="210" y="${y}" width="460" height="22" fill="#f1f5f9"/><rect x="210" y="${y}" width="${w}" height="22" fill="${r.col}"/>
  <text x="${220 + w}" y="${y + 16}" font-size="11.5" font-weight="700" fill="${r.col}">${r.pct}%</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 218" width="760" height="218" role="img" ${FONT}>
  <rect width="760" height="218" fill="#ffffff"/><text x="20" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${title}</text>
  <line x1="20" y1="36" x2="740" y2="36" stroke="#e5e7eb"/>${bars}<line x1="20" y1="196" x2="740" y2="196" stroke="#e5e7eb"/>
  <text x="740" y="210" text-anchor="end" font-size="10" fill="#64748b">${sub}</text>
</svg>`;
}

// 10. Ch 6: Soil Profile Cross-Section Diagram
function svgSoilProfile(bn = false) {
  const t = bn
    ? {
        title: "মৃত্তিকা প্রোফাইল — প্রধান স্তর বা দিগন্ত (প্রস্থচ্ছেদ)",
        note: "জলবায়ু সবচেয়ে গুরুত্বপূর্ণ উপাদান · 1 সেমি শীর্ষ মৃত্তিকা তৈরি হতে শত-হাজার বছর লাগে",
        l: [
          ["O স্তর", "জৈব / হিউমাস স্তর (ঝরা পাতা ও পচা জৈব পদার্থ)", "#3f2e1f", "#ffffff"],
          ["A স্তর", "শীর্ষ মৃত্তিকা — সবচেয়ে উর্বর, মূল ও হিউমাস সমৃদ্ধ", "#5c3d2e", "#ffffff"],
          ["B স্তর", "উপ-মৃত্তিকা — কাদামাটি, লোহা ও খনিজ সঞ্চয়", "#b45309", "#ffffff"],
          ["C স্তর", "মূল শিলা / রেগোলিথ — আংশিক ক্ষয়প্রাপ্ত শিলাখণ্ড", "#a8a29e", "#1e293b"],
          ["R স্তর", "অক্ষত ভিত্তি শিলা (Solid Bedrock)", "#475569", "#ffffff"],
        ],
      }
    : {
        title: "Soil Profile — Major Horizons (Cross-Section)",
        note: "Climate is the most important factor · Takes hundreds–thousands of years to form 1 cm of topsoil",
        l: [
          ["O Horizon", "Organic / Humus layer (leaf litter, decaying matter)", "#3f2e1f", "#ffffff"],
          ["A Horizon", "Topsoil — darkest, most fertile, rich in roots & humus", "#5c3d2e", "#ffffff"],
          ["B Horizon", "Subsoil — clay, iron & mineral accumulation", "#b45309", "#ffffff"],
          ["C Horizon", "Parent Rock / Regolith — weathered rock fragments", "#a8a29e", "#1e293b"],
          ["R Horizon", "Unweathered Bedrock (solid parent rock)", "#475569", "#ffffff"],
        ],
      };
  const heights = [28, 48, 52, 48, 40];
  let y = 52;
  const layers = t.l.map(([code, desc, bg, fg], i) => {
    const h = heights[i];
    const cy = y + h / 2 + 4;
    const out = `<rect x="44" y="${y}" width="240" height="${h}" fill="${bg}" stroke="#ffffff" stroke-width="1"/>
  <text x="164" y="${cy}" text-anchor="middle" font-size="12" font-weight="700" fill="${fg}">${code}</text>
  <line x1="284" y1="${y + h / 2}" x2="322" y2="${y + h / 2}" stroke="#475569" stroke-width="1.2"/>
  <text x="332" y="${cy}" font-size="11.5" font-weight="600" fill="#1e293b">${desc}</text>`;
    y += h;
    return out;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 302" width="760" height="302" role="img" ${FONT}>
  <rect width="760" height="302" fill="#ffffff"/><text x="20" y="25" font-size="13.5" font-weight="700" fill="#1e3a8a">${t.title}</text>
  <line x1="44" y1="52" x2="284" y2="52" stroke="#15803d" stroke-width="4"/>
  <path d="M90,52 Q94,38 98,52 M140,52 Q145,35 150,52 M198,52 Q203,37 208,52 M248,52 Q252,40 256,52" fill="none" stroke="#15803d" stroke-width="2.2"/>
  ${layers}
  <line x1="20" y1="278" x2="740" y2="278" stroke="#e5e7eb"/>
  <text x="380" y="293" text-anchor="middle" font-size="10.2" fill="#475569">${t.note}</text>
</svg>`;
}

// 11. Ch 7: Minerals, Coalfields, Oilfields & Nuclear Map (Real SOI Map)
function svgMineralsMap(bn = false) {
  const body = `
  ${pin(81.2, 18.7, "Bailadila", "#1e3a8a", 6, 4, "start", "tri")}
  ${pin(85.8, 22.0, "Singhbhum", "#1e3a8a", 6, -4, "start", "tri")}
  ${pin(75.25, 13.22, "Kudremukh", "#1e3a8a", -7, 4, "end", "tri")}
  ${pin(86.42, 23.75, "Jharia", "#1e293b", 6, 4, "start", "sq")}
  ${pin(87.13, 23.62, "Raniganj", "#1e293b", 6, 13, "start", "sq")}
  ${pin(82.66, 24.2, "Singrauli", "#1e293b", -7, -4, "end", "sq")}
  ${pin(85.22, 20.95, "Talcher", "#1e293b", 6, 4, "start", "sq")}
  ${pin(79.48, 11.59, "Neyveli", "#1e293b", 6, 4, "start", "sq")}
  ${pin(71.35, 19.42, "Mumbai High", "#b91c1c", -7, 4, "end")}
  ${pin(95.62, 27.39, "Digboi", "#b91c1c", -6, -6, "end")}
  ${pin(73.0, 21.62, "Ankleshwar", "#b91c1c", -7, 11, "end")}
  ${pin(70.07, 22.47, "Jamnagar", "#b91c1c", -7, -2, "end")}
  ${pin(71.39, 25.75, "Barmer", "#b91c1c", -7, 4, "end")}
  ${pin(75.79, 27.99, "Khetri", "#b45309", 6, 4, "start", "dia")}
  ${pin(80.18, 24.72, "Panna", "#b45309", 6, 4, "start", "dia")}
  ${pin(85.6, 24.47, "Koderma", "#b45309", 6, -5, "start", "dia")}
  ${pin(86.35, 22.65, "Jaduguda", "#047857", -7, 11)}
  ${pin(78.26, 14.32, "Tummalapalli", "#047857", 6, 4)}
  ${pin(76.53, 8.99, "Chavara (Th)", "#047857", -7, 4, "end")}
  `;
  const legend = legendBox(bn ? "খনিজ ও শক্তি" : "Minerals & Energy", [
    { t: "tri", c: "#1e3a8a", l: bn ? "লৌহ আকরিক" : "Iron Ore" },
    { t: "sq", c: "#1e293b", l: bn ? "কয়লাক্ষেত্র" : "Coalfield" },
    { t: "circle", c: "#b91c1c", l: bn ? "তেল ও শোধনাগার" : "Oil & Refinery" },
    { t: "dia", c: "#b45309", l: bn ? "তামা / অভ্র / হীরা" : "Copper / Mica / Diamond" },
    { t: "circle", c: "#047857", l: bn ? "পারমাণবিক (U / Th)" : "Nuclear (U / Th)" },
  ], 26, 412, 198);
  return atlasShell({ title: bn ? "ভারতের প্রধান খনিজ, কয়লা, তেল ও পারমাণবিক ক্ষেত্র" : "Major Minerals, Coalfields, Oilfields & Nuclear Sites", body, legend, bn });
}

// 12. Ch 8: Major Industrial Hubs of India (Real SOI Map)
function svgIndustriesMap(bn = false) {
  const body = `
  ${pin(86.2, 22.8, "Jamshedpur", "#b91c1c", 6, -2, "start", "sq")}
  ${pin(86.15, 23.67, "Bokaro", "#b91c1c", 6, -5, "start", "sq")}
  ${pin(81.38, 21.21, "Bhilai", "#b91c1c", -7, 11, "end", "sq")}
  ${pin(84.86, 22.25, "Rourkela", "#b91c1c", -7, -4, "end", "sq")}
  ${pin(87.31, 23.52, "Durgapur", "#b91c1c", 6, 10, "start", "sq")}
  ${pin(83.22, 17.68, "Vizag", "#b91c1c", 6, 4, "start", "sq")}
  ${pin(78.15, 11.66, "Salem", "#b91c1c", -7, 4, "end", "sq")}
  ${pin(72.88, 19.07, "Mumbai", "#b45309", -7, 4, "end")}
  ${pin(72.57, 23.02, "Ahmedabad", "#b45309", -7, 4, "end")}
  ${pin(76.96, 11.01, "Coimbatore", "#b45309", -7, 11, "end")}
  ${pin(88.35, 22.72, "Rishra/Hugli", "#b45309", 6, 12)}
  ${pin(77.59, 12.97, "Bengaluru", "#1e3a8a", -7, 4, "end", "dia")}
  ${pin(78.48, 17.38, "Hyderabad", "#1e3a8a", 6, 4, "start", "dia")}
  ${pin(77.08, 28.45, "NCR/Gurgaon", "#1e3a8a", 6, 4, "start", "dia")}
  ${pin(76.8, 30.95, "Baddi", "#1e3a8a", 6, -4, "start", "dia")}
  ${pin(76.93, 8.52, "Technopark", "#1e3a8a", -7, 11, "end", "dia")}
  ${pin(80.27, 13.08, "Chennai", "#047857", 6, 4, "start", "tri")}
  ${pin(70.07, 22.47, "Jamnagar", "#047857", -7, -4, "end", "tri")}
  ${pin(88.06, 22.06, "Haldia", "#047857", 6, -4, "start", "tri")}
  `;
  const legend = legendBox(bn ? "শিল্প কেন্দ্র" : "Industrial Hubs", [
    { t: "sq", c: "#b91c1c", l: bn ? "লৌহ ও ইস্পাত" : "Iron & Steel" },
    { t: "circle", c: "#b45309", l: bn ? "বস্ত্র শিল্প" : "Textile Hub" },
    { t: "dia", c: "#1e3a8a", l: bn ? "IT ও ফার্মা" : "IT & Pharma" },
    { t: "tri", c: "#047857", l: bn ? "অটো ও পেট্রোরসায়ন" : "Auto & Petrochemical" },
  ], 26, 424, 200);
  return atlasShell({ title: bn ? "ভারতের প্রধান শিল্প কেন্দ্রসমূহ" : "Major Industrial Hubs of India", body, legend, bn });
}

// 13. Ch 9: Protected Areas at a Glance (6 stat cards)
function svgProtectedAreas(bn = false) {
  const title = bn ? "একনজরে ভারতের সংরক্ষিত অঞ্চল নেটওয়ার্ক (আনুমানিক, 2026)" : "India's Protected-Area Network at a Glance (Approx., 2026)";
  const items = bn
    ? [{ n: "107", label: "জাতীয় উদ্যান", c: "#047857" }, { n: "567", label: "বন্যপ্রাণ অভয়ারণ্য", c: "#1e3a8a" }, { n: "58", label: "ব্যাঘ্র প্রকল্প", c: "#b91c1c" }, { n: "101", label: "রামসার সাইট", c: "#0369a1" }, { n: "18", label: "বায়োস্ফিয়ার রিজার্ভ", c: "#6d28d9" }, { n: "13", label: "UNESCO MAB", c: "#b45309" }]
    : [{ n: "107", label: "National Parks", c: "#047857" }, { n: "567", label: "Wildlife Sanctuaries", c: "#1e3a8a" }, { n: "58", label: "Tiger Reserves", c: "#b91c1c" }, { n: "101", label: "Ramsar Sites", c: "#0369a1" }, { n: "18", label: "Biosphere Reserves", c: "#6d28d9" }, { n: "13", label: "in UNESCO MAB", c: "#b45309" }];
  const cards = items.map((it, i) => {
    const x = 20 + i * 121;
    return `<rect x="${x}" y="48" width="113" height="92" fill="#f8fafc" stroke="#cbd5e1"/><rect x="${x}" y="48" width="113" height="4" fill="${it.c}"/>
  <text x="${x + 56.5}" y="94" text-anchor="middle" font-size="28" font-weight="700" fill="${it.c}">${it.n}</text>
  <text x="${x + 56.5}" y="120" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">${it.label}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 162" width="760" height="162" role="img" ${FONT}><rect width="760" height="162" fill="#ffffff"/><text x="20" y="26" font-size="13.5" font-weight="700" fill="#1e3a8a">${title}</text>${cards}</svg>`;
}

// 14. Ch 9: Major National Parks, Tiger Reserves & UNESCO MAB (Real SOI Map)
function svgParksMap(bn = false) {
  const body = `
  ${pin(77.2, 33.9, "Hemis", "#047857", 6, 4)}
  ${pin(78.8, 29.5, "Jim Corbett", "#047857", 6, 4)}
  ${pin(70.8, 21.1, "Gir NP", "#047857", -7, 4, "end")}
  ${pin(93.8, 24.5, "Keibul Lamjao", "#047857", -7, 13, "end")}
  ${pin(93.3, 26.6, "Kaziranga", "#047857", -7, -6, "end")}
  ${pin(70.6, 26.7, "Desert NP", "#047857", -7, 4, "end")}
  ${pin(76.4, 26.0, "Ranthambore", "#047857", -7, -5, "end")}
  ${pin(80.6, 22.3, "Kanha", "#047857", 6, 12)}
  ${pin(81.0, 23.7, "Bandhavgarh", "#047857", 6, -4)}
  ${pin(76.4, 11.1, "Silent Valley", "#047857", -7, 4, "end")}
  ${pin(93.8, 7.0, "Campbell Bay", "#047857", -7, 4, "end")}
  ${pin(78.9, 16.1, "Nagarjunasagar TR", "#b91c1c", 6, 4, "start", "sq")}
  ${pin(96.5, 27.5, "Namdapha", "#b91c1c", -7, -5, "end", "sq")}
  ${pin(86.4, 21.9, "Simlipal", "#b91c1c", 6, 4, "start", "sq")}
  ${pin(88.9, 21.9, "Sundarbans", "#b91c1c", 6, 12, "start", "sq")}
  ${pin(77.7, 25.4, "Madhav TR (58th)", "#b91c1c", 6, 4, "start", "sq")}
  ${pin(78.0, 32.3, "Cold Desert MAB '25", "#1e3a8a", 8, -4, "start", "ring")}
  ${pin(88.3, 27.6, "Khangchendzonga", "#1e3a8a", 8, -4, "start", "ring")}
  ${pin(76.6, 11.4, "Nilgiri MAB", "#1e3a8a", 8, 8, "start", "ring")}
  ${pin(79.1, 9.2, "Gulf of Mannar", "#1e3a8a", 8, 4, "start", "ring")}
  ${pin(90.3, 25.4, "Nokrek", "#1e3a8a", -9, 14, "end", "ring")}
  `;
  const legend = legendBox(bn ? "সংরক্ষিত অঞ্চল" : "Protected Areas", [
    { t: "circle", c: "#047857", l: bn ? "প্রধান জাতীয় উদ্যান" : "Key National Park" },
    { t: "sq", c: "#b91c1c", l: bn ? "বৃহৎ ব্যাঘ্র প্রকল্প" : "Major Tiger Reserve" },
    { t: "ring", c: "#1e3a8a", l: bn ? "UNESCO MAB রিজার্ভ" : "UNESCO MAB Reserve" },
  ], 26, 434, 208);
  return atlasShell({ title: bn ? "প্রধান জাতীয় উদ্যান, ব্যাঘ্র প্রকল্প ও UNESCO MAB রিজার্ভ" : "Major National Parks, Tiger Reserves & UNESCO MAB Sites", body, legend, landFill: "#f4f7f2", bn });
}

const xmlSafe = (s) => s.replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);)/g, "&amp;");

const RAW_INDGEO_VISUALS = [
  { id: "indgeo-india-extent", title: "Fig 1.1 · Latitudinal & Longitudinal Extent of India", caption: "Survey of India outline: 8°4′N–37°6′N (3,214 km), 68°7′E–97°25′E (2,933 km), Tropic of Cancer & IST 82°30′E.", bnTitle: "চিত্র ১.১ · ভারতের অক্ষাংশীয় ও দ্রাঘিমাগত বিস্তার", bnCaption: "Survey of India মানচিত্র: 8°4′N–37°6′N, 68°7′E–97°25′E, কর্কটক্রান্তি ও IST 82°30′E।", svg: svgIndiaExtent(false), bnSvg: svgIndiaExtent(true), width: 760, height: 540 },
  { id: "indgeo-physio-map", title: "Fig 2.1 · Five Major Physiographic Divisions of India", caption: "Himalayas, Northern Plains, Thar Desert, Peninsular Plateau, Coastal Plains, and Islands.", bnTitle: "চিত্র ২.১ · ভারতের ৫টি প্রধান ভূপ্রাকৃতিক বিভাগ", bnCaption: "হিমালয়, উত্তর সমভূমি, থর মরুভূমি, উপদ্বীপীয় মালভূমি ও উপকূলীয় সমভূমি।", svg: svgPhysioMap(false), bnSvg: svgPhysioMap(true), width: 760, height: 540 },
  { id: "indgeo-himalaya-cross-section", title: "Fig 2.2 · South–North Cross-Section of the Himalayas", caption: "MFT, MBT & MCT separate the Northern Plains, Shivaliks, Himachal, Himadri, and Trans-Himalayas.", bnTitle: "চিত্র ২.২ · হিমালয়ের দক্ষিণ–উত্তর প্রস্থচ্ছেদ", bnCaption: "MFT, MBT ও MCT যথাক্রমে সমভূমি, শিবালিক, হিমাচল, হিমাদ্রি ও ট্রান্স-হিমালয়কে পৃথক করে।", svg: svgHimalayaCrossSection(false), bnSvg: svgHimalayaCrossSection(true), width: 760, height: 250 },
  { id: "indgeo-himalaya-passes-map", title: "Fig 2.3 · Himalayan Ranges, Syntaxial Bends & Passes", caption: "Major peaks (K2, Nanda Devi, Everest, Kanchenjunga), syntaxial bends, and strategic passes.", bnTitle: "চিত্র ২.৩ · হিমালয়ের শৃঙ্গ, বাঁক ও গিরিপথ", bnCaption: "প্রধান শৃঙ্গ, সিনট্যাক্সিয়াল বাঁক ও কৌশলগত গিরিপথ।", svg: svgHimalayaPassesMap(false), bnSvg: svgHimalayaPassesMap(true), width: 760, height: 540 },
  { id: "indgeo-ghats-coasts-map", title: "Fig 2.4 · Western & Eastern Ghats, Coasts & Island Channels", caption: "Konkan/Malabar/Coromandel/Utkal coasts, coastal lakes, and 10°, 9°, 8° channels.", bnTitle: "চিত্র ২.৪ · পশ্চিম ও পূর্বঘাট, উপকূল ও দ্বীপ প্রণালী", bnCaption: "কোঙ্কন/মালাবার/করমণ্ডল/উৎকল উপকূল, হ্রদ এবং 10°, 9°, 8° চ্যানেল।", svg: svgGhatsCoastsMap(false), bnSvg: svgGhatsCoastsMap(true), width: 760, height: 540 },
  { id: "indgeo-rivers-map", title: "Fig 3.1 · Major River Systems of India", caption: "Himalayan (navy), east-flowing Peninsular (green), and west-flowing Peninsular (crimson) rivers.", bnTitle: "চিত্র ৩.১ · ভারতের প্রধান নদ-নদী ব্যবস্থা", bnCaption: "হিমালয়ান (নীল), পূর্ববাহিনী (সবুজ) ও পশ্চিমবাহিনী (লাল) নদীসমূহ।", svg: svgRiversMap(false), bnSvg: svgRiversMap(true), width: 760, height: 540 },
  { id: "indgeo-river-lengths", title: "Fig 3.2 · Lengths of Major Indian Rivers", caption: "Ganga (2,525 km) is India's longest river; Godavari (1,465 km) is longest Peninsular river.", bnTitle: "চিত্র ৩.২ · ভারতের প্রধান নদীগুলোর দৈর্ঘ্য", bnCaption: "গঙ্গা (2,525 কিমি) দীর্ঘতম নদী; গোদাবরী (1,465 কিমি) দীর্ঘতম উপদ্বীপীয় নদী।", svg: svgRiverLengths(false), bnSvg: svgRiverLengths(true), width: 760, height: 296 },
  { id: "indgeo-veg-map", title: "Fig 5.1 · Natural Vegetation Zones of India", caption: "Distribution of Evergreen, Deciduous, Thorn/Scrub, Montane, and Mangrove forests.", bnTitle: "চিত্র ৫.১ · ভারতের স্বাভাবিক উদ্ভিদ অঞ্চল", bnCaption: "চিরহরিৎ, পর্ণমোচী, কাঁটা/ঝোপ, পার্বত্য ও ম্যানগ্রোভ অরণ্য।", svg: svgVegMap(false), bnSvg: svgVegMap(true), width: 760, height: 540 },
  { id: "indgeo-forest-cover", title: "Fig 5.2 · Forest & Tree Cover of India (ISFR 2023)", caption: "Combined forest + tree cover stands at 25.17% against the 33% NFP 1988 target.", bnTitle: "চিত্র ৫.২ · ভারতের অরণ্য ও বৃক্ষ আচ্ছাদন (ISFR 2023)", bnCaption: "মোট অরণ্য ও বৃক্ষ আচ্ছাদন 25.17%; লক্ষ্য 33%।", svg: svgForestCover(false), bnSvg: svgForestCover(true), width: 760, height: 218 },
  { id: "indgeo-soil-profile", title: "Fig 6.1 · Soil Profile — Major Horizons", caption: "Cross-section from organic O Horizon and fertile A Horizon (topsoil) down to R bedrock.", bnTitle: "চিত্র ৬.১ · মৃত্তিকা প্রোফাইল — প্রধান স্তর", bnCaption: "O জৈব স্তর ও উর্বর A স্তর থেকে R ভিত্তি শিলা পর্যন্ত প্রস্থচ্ছেদ।", svg: svgSoilProfile(false), bnSvg: svgSoilProfile(true), width: 760, height: 302 },
  { id: "indgeo-minerals-map", title: "Fig 7.1 · Major Minerals, Coalfields, Oilfields & Nuclear Sites", caption: "Iron ore, coal, petroleum/refineries, copper/mica/diamond, and uranium/thorium deposits.", bnTitle: "চিত্র ৭.১ · প্রধান খনিজ, কয়লা, তেল ও পারমাণবিক ক্ষেত্র", bnCaption: "লৌহ, কয়লা, তেল/শোধনাগার, তামা/অভ্র/হীরা ও ইউরেনিয়াম/থোরিয়াম।", svg: svgMineralsMap(false), bnSvg: svgMineralsMap(true), width: 760, height: 540 },
  { id: "indgeo-industries-map", title: "Fig 8.1 · Major Industrial Hubs of India", caption: "Iron & Steel plants, Textile belts, IT & Pharma hubs, Auto & Petrochemical centres.", bnTitle: "চিত্র ৮.১ · ভারতের প্রধান শিল্প কেন্দ্রসমূহ", bnCaption: "ইস্পাত কারখানা, বস্ত্র বলয়, IT ও ফার্মা এবং অটো ও পেট্রোরসায়ন কেন্দ্র।", svg: svgIndustriesMap(false), bnSvg: svgIndustriesMap(true), width: 760, height: 540 },
  { id: "indgeo-protected-areas", title: "Fig 9.1 · Protected-Area Network at a Glance (2026)", caption: "107 National Parks, 567 WLS, 58 Tiger Reserves, 101 Ramsar sites, 18 BRs (13 UNESCO MAB).", bnTitle: "চিত্র ৯.১ · একনজরে সংরক্ষিত অঞ্চল নেটওয়ার্ক (2026)", bnCaption: "107 NP, 567 WLS, 58 ব্যাঘ্র প্রকল্প, 101 রামসার, 18 BR (13 UNESCO MAB)।", svg: svgProtectedAreas(false), bnSvg: svgProtectedAreas(true), width: 760, height: 162 },
  { id: "indgeo-parks-map", title: "Fig 9.2 · Major National Parks, Tiger Reserves & UNESCO MAB", caption: "Key National Parks, Tiger Reserves (incl. Madhav 58th), and UNESCO MAB sites (incl. Cold Desert 2025).", bnTitle: "চিত্র ৯.২ · প্রধান জাতীয় উদ্যান, ব্যাঘ্র প্রকল্প ও MAB রিজার্ভ", bnCaption: "প্রধান NP, ব্যাঘ্র প্রকল্প (মাধব ৫৮তম) ও UNESCO MAB (কোল্ড ডেজার্ট ২০২৫)।", svg: svgParksMap(false), bnSvg: svgParksMap(true), width: 760, height: 540 },
];

export const INDGEO_VISUALS = RAW_INDGEO_VISUALS.map((v) => ({ ...v, svg: xmlSafe(v.svg), bnSvg: xmlSafe(v.bnSvg) }));
