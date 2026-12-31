import type { ReactNode } from "react";

function HistoryFigureFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-5 rounded-[6px] border-2 border-[#1e3a8a]/25 bg-white/95 p-3 sm:p-4">
      <div className="mb-2.5 flex items-center gap-2 border-b border-[#cbd5e1] pb-1.5">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#b91c1c]" />
        <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#b91c1c]">
          {title}
        </div>
      </div>
      <div className="overflow-x-auto">{children}</div>
      {caption && (
        <figcaption className="mt-2.5 border-t border-dashed border-[#cbd5e1] pt-2 text-[12px] leading-relaxed text-[#26418f]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Clean simplified India silhouette (viewBox 0 0 360 400) for historical maps.
 * Designed in crisp editorial navy-ink style so labels remain 100% legible.
 */
const INDIA_OUTLINE_PATH =
  "M128,16 L154,26 L168,48 L158,72 L176,94 L208,110 L238,118 L256,112 L278,104 L294,116 L284,132 L298,144 L292,162 L278,158 L266,144 L250,148 L244,166 L224,182 L212,202 L194,220 L182,254 L168,286 L154,324 L142,354 L132,370 L122,358 L112,328 L100,296 L88,262 L80,226 L64,210 L46,204 L42,188 L56,174 L68,176 L72,156 L58,136 L72,118 L92,102 L100,76 L112,50 L118,28 Z";

function MapPin({
  x,
  y,
  label,
  dx = 8,
  dy = 4,
  anchor = "start",
  color = "#b91c1c",
  sub,
}: {
  x: number;
  y: number;
  label: string;
  dx?: number;
  dy?: number;
  anchor?: "start" | "end" | "middle";
  color?: string;
  sub?: string;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={4.5} fill={color} stroke="#ffffff" strokeWidth="1.5" />
      <text
        x={x + dx}
        y={y + dy}
        textAnchor={anchor}
        fontSize="10.5"
        fontWeight="700"
        fill="#172e6e"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + dx}
          y={y + dy + 11}
          textAnchor={anchor}
          fontSize="8.8"
          fill="#475569"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function EuropeanChronology() {
  const rows = [
    {
      power: "1. Portuguese",
      company: "Estado da India (1505)",
      arrival: "1498 · Calicut",
      factory: "Cochin (1503)",
      exit: "1961 · Goa (LAST)",
      exitColor: "#b91c1c",
      barStart: 12,
      barWidth: 266,
      fill: "#b91c1c",
    },
    {
      power: "2. Dutch",
      company: "VOC (1602)",
      arrival: "1605 · Masulipatnam",
      factory: "Masulipatnam (1605)",
      exit: "1759 loss / 1825",
      exitColor: "#334155",
      barStart: 78,
      barWidth: 118,
      fill: "#475569",
    },
    {
      power: "3. English",
      company: "EIC (1600)*",
      arrival: "1608 · Surat",
      factory: "1611 (T) / 1613 (P)",
      exit: "15 Aug 1947",
      exitColor: "#1e3a8a",
      barStart: 86,
      barWidth: 184,
      fill: "#1e3a8a",
    },
    {
      power: "4. Danes",
      company: "Danish EIC (1616)",
      arrival: "1620 · Tranquebar",
      factory: "Tranquebar (1620)",
      exit: "1845 · Sold to UK",
      exitColor: "#047857",
      barStart: 94,
      barWidth: 112,
      fill: "#047857",
    },
    {
      power: "5. French",
      company: "French EIC (1664)",
      arrival: "1668 · Surat",
      factory: "Surat (1668)",
      exit: "1954 / 1962",
      exitColor: "#6d28d9",
      barStart: 118,
      barWidth: 162,
      fill: "#64748b",
    },
  ];

  return (
    <HistoryFigureFrame
      title="Timeline · Arrival vs. Departure Order of European Powers (1498–1961)"
      caption="Order of arrival follows P–D–E–Dan–Fren. *Exam trap: English EIC was chartered in 1600 (before Dutch VOC in 1602), yet the Dutch arrived and opened a factory first (1605). Portuguese came first and left last."
    >
      <svg viewBox="0 0 660 286" className="mx-auto block w-full max-w-[650px]" role="img" aria-label="Chronology of arrival and departure of European powers in India">
        <rect x="0" y="0" width="660" height="286" fill="#ffffff" />
        {/* Top header rule */}
        <line x1="12" y1="30" x2="648" y2="30" stroke="#1e3a8a" strokeWidth="2" />
        <text x="16" y="21" fontSize="10.5" fontWeight="700" fill="#1e3a8a">POWER (ARRIVAL ORDER)</text>
        <text x="150" y="21" fontSize="10.5" fontWeight="700" fill="#1e3a8a">COMPANY</text>
        <text x="278" y="21" fontSize="10.5" fontWeight="700" fill="#1e3a8a">PRESENCE SPAN (1498 → 1961)</text>
        <text x="556" y="21" fontSize="10.5" fontWeight="700" fill="#b91c1c">LEFT INDIA</text>

        {/* Scale ticks */}
        <line x1="278" y1="46" x2="544" y2="46" stroke="#cbd5e1" strokeWidth="1" />
        {[
          { label: "1498", x: 278 },
          { label: "1600", x: 334 },
          { label: "1750", x: 422 },
          { label: "1850", x: 480 },
          { label: "1947", x: 534 },
          { label: "1961", x: 544 },
        ].map((t) => (
          <g key={t.label}>
            <line x1={t.x} y1="42" x2={t.x} y2="232" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 3" />
            <text x={t.x} y="40" textAnchor={t.label === "1947" ? "end" : "middle"} fontSize="8.5" fill="#64748b">
              {t.label}
            </text>
          </g>
        ))}

        {rows.map((r, i) => {
          const y = 70 + i * 35;
          return (
            <g key={r.power}>
              {i % 2 === 1 && <rect x="12" y={y - 16} width="636" height="35" fill="#f8fafc" />}
              <text x="16" y={y + 3} fontSize="11.2" fontWeight="700" fill="#0f172a">{r.power}</text>
              <text x="150" y={y + 1} fontSize="9.8" fill="#334155">{r.company}</text>
              <text x="150" y={y + 12} fontSize="8.6" fill="#64748b">{r.arrival}</text>

              {/* Presence span bar */}
              <rect x={266 + r.barStart} y={y - 6} width={r.barWidth} height="13" fill={r.fill} opacity="0.88" />
              <circle cx={266 + r.barStart} cy={y + 0.5} r="3" fill="#ffffff" stroke={r.fill} strokeWidth="1.5" />
              <text x={556} y={y + 4} fontSize="10" fontWeight="700" fill={r.exitColor}>{r.exit}</text>
              <line x1="12" y1={y + 19} x2="648" y2={y + 19} stroke="#e5e7eb" strokeWidth="1" />
            </g>
          );
        })}

        {/* Bottom summary strip */}
        <line x1="12" y1="244" x2="648" y2="244" stroke="#cbd5e1" strokeWidth="1" />
        <text x="16" y="262" fontSize="10" fontWeight="700" fill="#1e3a8a">FIRST TO COME:</text>
        <text x="108" y="262" fontSize="10" fill="#0f172a">Portuguese (1498)</text>
        <text x="234" y="262" fontSize="10" fontWeight="700" fill="#b91c1c">LAST TO LEAVE:</text>
        <text x="326" y="262" fontSize="10" fill="#0f172a">Portuguese (19 Dec 1961 — Operation Vijay)</text>
        <text x="16" y="277" fontSize="9.2" fill="#475569">Departure order (effective end): Dutch (1759/1825) → Danes (1845, sold) → British (1947) → French (1954/62) → Portuguese (1961)</text>
      </svg>
    </HistoryFigureFrame>
  );
}

function EuropeanFactoriesMap() {
  return (
    <HistoryFigureFrame
      title="Map · Key European Landing Points & First Factories in India"
      caption="West coast (Portuguese & Surat hubs) and east coast (Coromandel & Bengal factories). Color dots denote the primary European power associated with each early settlement."
    >
      <svg viewBox="0 0 640 400" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Map of early European factories and landing sites in India">
        <rect x="0" y="0" width="640" height="400" fill="#f8fafc" />
        <g transform="translate(10,0)">
          <path d={INDIA_OUTLINE_PATH} fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
          <text x="48" y="275" fontSize="9.5" fill="#64748b" fontStyle="italic">Arabian Sea</text>
          <text x="206" y="285" fontSize="9.5" fill="#64748b" fontStyle="italic">Bay of Bengal</text>

          {/* West Coast */}
          <MapPin x={80} y={208} label="Surat" dx={-9} dy={-4} anchor="end" color="#1e3a8a" sub="Eng 1613 (P) · Fr 1668" />
          <MapPin x={86} y={224} label="Bombay" dx={-9} dy={4} anchor="end" color="#1e3a8a" sub="Eng 1668" />
          <MapPin x={95} y={258} label="Goa" dx={-9} dy={2} anchor="end" color="#b91c1c" sub="Port 1510 · HQ 1530" />
          <MapPin x={106} y={294} label="Cannanore" dx={-9} dy={-4} anchor="end" color="#b91c1c" sub="Port 2nd (1505)" />
          <MapPin x={110} y={310} label="Calicut" dx={-9} dy={2} anchor="end" color="#b91c1c" sub="Vasco 1498 · Zamorin" />
          <MapPin x={116} y={330} label="Cochin" dx={-9} dy={4} anchor="end" color="#b91c1c" sub="Port 1st (1503)" />
          <MapPin x={125} y={356} label="Colachel" dx={-9} dy={10} anchor="end" color="#475569" sub="1741 · Marthanda Varma" />

          {/* East Coast & Bengal */}
          <MapPin x={236} y={190} label="Hooghly / Chinsurah" dx={10} dy={-4} color="#475569" sub="Port · Dutch · Serampore" />
          <MapPin x={238} y={204} label="Calcutta" dx={10} dy={8} color="#1e3a8a" sub="Eng 1690 (Fort William)" />
          <MapPin x={176} y={262} label="Masulipatnam" dx={10} dy={-2} color="#475569" sub="Dutch 1605 · Eng 1611 (T)" />
          <MapPin x={156} y={288} label="Madras" dx={10} dy={-6} color="#1e3a8a" sub="Eng 1639 (Fort St. George)" />
          <MapPin x={155} y={308} label="Pondicherry" dx={10} dy={2} color="#6d28d9" sub="Fr HQ 1673–74" />
          <MapPin x={151} y={326} label="Tranquebar" dx={10} dy={8} color="#047857" sub="Danes 1620 (Sold 1845)" />
        </g>

        {/* Legend Card */}
        <g transform="translate(366,30)">
          <rect x="0" y="0" width="252" height="334" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="252" height="28" fill="#1e3a8a" />
          <text x="126" y="18" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
            First Factories Quick Key
          </text>

          <circle cx="18" cy="48" r="4.5" fill="#b91c1c" />
          <text x="30" y="52" fontSize="10.5" fontWeight="700" fill="#0f172a">Portuguese (1498)</text>
          <text x="30" y="66" fontSize="9.6" fill="#334155">1st: Cochin (1503) · 2nd: Cannanore (1505)</text>
          <text x="30" y="79" fontSize="9.6" fill="#475569">HQ: Goa (1530) · Left: 1961</text>

          <line x1="14" y1="92" x2="238" y2="92" stroke="#e5e7eb" />
          <circle cx="18" cy="110" r="4.5" fill="#475569" />
          <text x="30" y="114" fontSize="10.5" fontWeight="700" fill="#0f172a">Dutch (1605)</text>
          <text x="30" y="128" fontSize="9.6" fill="#334155">1st: Masulipatnam (1605) · Pulicat HQ</text>
          <text x="30" y="141" fontSize="9.6" fill="#475569">Lost Colachel (1741) &amp; Bedara (1759)</text>

          <line x1="14" y1="154" x2="238" y2="154" stroke="#e5e7eb" />
          <circle cx="18" cy="172" r="4.5" fill="#1e3a8a" />
          <text x="30" y="176" fontSize="10.5" fontWeight="700" fill="#0f172a">English (1608 / 1611 / 1613)</text>
          <text x="30" y="190" fontSize="9.6" fill="#334155">Temp: Machilipatnam (1611)</text>
          <text x="30" y="203" fontSize="9.6" fill="#334155">Perm: Surat (1613) · 3 Presidencies</text>

          <line x1="14" y1="216" x2="238" y2="216" stroke="#e5e7eb" />
          <circle cx="18" cy="234" r="4.5" fill="#047857" />
          <text x="30" y="238" fontSize="10.5" fontWeight="700" fill="#0f172a">Danes (1620)</text>
          <text x="30" y="252" fontSize="9.6" fill="#334155">1st: Tranquebar, TN (1620)</text>
          <text x="30" y="265" fontSize="9.6" fill="#475569">Serampore (1755) · Sold in 1845</text>

          <line x1="14" y1="278" x2="238" y2="278" stroke="#e5e7eb" />
          <circle cx="18" cy="296" r="4.5" fill="#6d28d9" />
          <text x="30" y="300" fontSize="10.5" fontWeight="700" fill="#0f172a">French (1668)</text>
          <text x="30" y="314" fontSize="9.6" fill="#334155">1st: Surat (1668) · HQ: Pondicherry</text>
          <text x="30" y="326" fontSize="9.6" fill="#475569">Left: 1954 de facto / 1962 de jure</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function CarnaticBengalMap() {
  return (
    <HistoryFigureFrame
      title="Map 1 · Carnatic & Bengal War Theatres (1740–1772)"
      caption="Key coastal bases and decisive battlefields of Anglo-French rivalry (South India) and Company rule expansion (Bengal & Bihar)."
    >
      <svg viewBox="0 0 640 400" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Map of Carnatic and Bengal war theatres">
        <rect x="0" y="0" width="640" height="400" fill="#f8fafc" rx="6" />
        {/* Map panel */}
        <g transform="translate(10,0)">
          <path d={INDIA_OUTLINE_PATH} fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
          {/* Highlight regions */}
          <ellipse cx="222" cy="176" rx="34" ry="26" fill="#fef08a" fillOpacity="0.65" stroke="#ca8a04" strokeWidth="1" strokeDasharray="3 2" />
          <ellipse cx="152" cy="306" rx="22" ry="38" fill="#dbeafe" fillOpacity="0.7" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="3 2" />
          {/* Sea labels */}
          <text x="58" y="305" fontSize="9.5" fill="#64748b" fontStyle="italic">Arabian Sea</text>
          <text x="206" y="295" fontSize="9.5" fill="#64748b" fontStyle="italic">Bay of Bengal</text>

          {/* Bengal & Bihar Pins */}
          <MapPin x={196} y={160} label="Allahabad" dx={-8} dy={-6} anchor="end" color="#1e3a8a" sub="Treaty 1765" />
          <MapPin x={212} y={166} label="Buxar" dx={8} dy={-10} color="#b91c1c" sub="1764" />
          <MapPin x={224} y={172} label="Munger" dx={10} dy={4} color="#047857" sub="Capital" />
          <MapPin x={232} y={182} label="Plassey" dx={10} dy={4} color="#b91c1c" sub="1757" />
          <MapPin x={236} y={194} label="Calcutta" dx={10} dy={10} color="#1e3a8a" sub="Fort William" />

          {/* South / Carnatic Pins */}
          <MapPin x={144} y={248} label="Hyderabad" dx={-8} dy={-2} anchor="end" color="#1e3a8a" sub="Asaf Jah" />
          <MapPin x={156} y={292} label="Madras" dx={10} dy={-4} color="#1e3a8a" sub="English HQ" />
          <MapPin x={146} y={300} label="Arcot" dx={-9} dy={2} anchor="end" color="#047857" sub="Clive 1751" />
          <MapPin x={152} y={310} label="Wandiwash" dx={10} dy={6} color="#b91c1c" sub="1760" />
          <MapPin x={156} y={322} label="Pondicherry" dx={10} dy={12} color="#9333ea" sub="French HQ" />
          <MapPin x={144} y={336} label="Tanjore" dx={-9} dy={6} anchor="end" color="#475569" />

          {/* Region tags */}
          <rect x="200" y="122" width="108" height="20" rx="3" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1" />
          <text x="254" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#854d0e">BENGAL &amp; BIHAR</text>
          <rect x="198" y="346" width="118" height="20" rx="3" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1" />
          <text x="257" y="359" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">CARNATIC REGION</text>
        </g>

        {/* Legend Card on Right */}
        <g transform="translate(366,30)">
          <rect x="0" y="0" width="252" height="334" rx="6" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="252" height="28" rx="5" fill="#1e3a8a" />
          <text x="126" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
            Battle &amp; HQ Quick Key
          </text>

          <circle cx="18" cy="48" r="4.5" fill="#b91c1c" />
          <text x="30" y="52" fontSize="11" fontWeight="700" fill="#172e6e">Decisive Battles</text>
          <text x="30" y="67" fontSize="10" fill="#334155">• Adyar (1746) — French win</text>
          <text x="30" y="81" fontSize="10" fill="#334155">• Plassey (1757) — Clive vs Siraj</text>
          <text x="30" y="95" fontSize="10" fill="#334155">• Wandiwash (1760) — Coote vs Lally</text>
          <text x="30" y="109" fontSize="10" fill="#334155">• Buxar (1764) — Munro vs Trio</text>

          <line x1="14" y1="126" x2="238" y2="126" stroke="#e2e8f0" />
          <circle cx="18" cy="144" r="4.5" fill="#1e3a8a" />
          <text x="30" y="148" fontSize="11" fontWeight="700" fill="#172e6e">English Coastal Bases (3)</text>
          <text x="30" y="163" fontSize="10" fill="#334155">Calcutta · Bombay · Madras</text>
          <text x="30" y="177" fontSize="10" fill="#475569">(Fort William · Bombay · Fort St. George)</text>

          <line x1="14" y1="192" x2="238" y2="192" stroke="#e2e8f0" />
          <circle cx="18" cy="210" r="4.5" fill="#9333ea" />
          <text x="30" y="214" fontSize="11" fontWeight="700" fill="#172e6e">French HQ (1 Main)</text>
          <text x="30" y="229" fontSize="10" fill="#334155">Pondicherry (+ Chandernagore, Mahe)</text>

          <line x1="14" y1="244" x2="238" y2="244" stroke="#e2e8f0" />
          <rect x="14" y="256" width="224" height="62" rx="4" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1" />
          <text x="24" y="274" fontSize="10.5" fontWeight="700" fill="#854d0e">Treaty Route Trick: A – P – P</text>
          <text x="24" y="290" fontSize="10" fill="#172e6e">1st War (1748): Aix-la-Chapelle</text>
          <text x="24" y="303" fontSize="10" fill="#172e6e">2nd War (1754): Pondicherry</text>
          <text x="24" y="316" fontSize="10" fill="#172e6e">3rd War (1763): Paris</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function CarnaticWarsMatrix() {
  const wars = [
    {
      num: "1st War",
      years: "1740–48",
      cause: "Austrian War of Succession (Europe)",
      battle: "Battle of Adyar (1746)",
      treaty: "Aix-la-Chapelle (1748)",
      outcome: "Madras returned to British",
      bg: "#dbeafe",
      stroke: "#1e3a8a",
    },
    {
      num: "2nd War",
      years: "1749–54",
      cause: "Succession dispute: Hyderabad & Arcot",
      battle: "Ambur (1749) & Arcot (1751)",
      treaty: "Pondicherry (1754)",
      outcome: "Dupleix recalled; Mohd. Ali Nawab",
      bg: "#fef9c3",
      stroke: "#ca8a04",
    },
    {
      num: "3rd War",
      years: "1758–63",
      cause: "Seven Years' War (Europe, 1756–63)",
      battle: "Wandiwash (22 Jan 1760)",
      treaty: "Treaty of Paris (1763)",
      outcome: "French political power ended",
      bg: "#fee2e2",
      stroke: "#b91c1c",
    },
  ];

  return (
    <HistoryFigureFrame
      title="Figure 2.1 · Anglo-French Carnatic Wars Ladder (1740–1763)"
      caption="Remember the treaty sequence A–P–P: Aix-la-Chapelle (1748) → Pondicherry (1754) → Paris (1763)."
    >
      <svg viewBox="0 0 640 218" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Three Carnatic Wars comparison flow">
        {wars.map((w, i) => {
          const x = 14 + i * 210;
          return (
            <g key={w.num}>
              <rect x={x} y="14" width="192" height="190" rx="6" fill={w.bg} stroke={w.stroke} strokeWidth="2" />
              <rect x={x} y="14" width="192" height="32" rx="5" fill={w.stroke} />
              <text x={x + 96} y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                {w.num} ({w.years})
              </text>
              <text x={x + 12} y="66" fontSize="9.5" fontWeight="700" fill={w.stroke}>CAUSE</text>
              <text x={x + 12} y="80" fontSize="10.2" fill="#172e6e">{w.cause.slice(0, 32)}</text>
              {w.cause.length > 32 && (
                <text x={x + 12} y="92" fontSize="10.2" fill="#172e6e">{w.cause.slice(32)}</text>
              )}
              <line x1={x + 12} y1="102" x2={x + 180} y2="102" stroke={w.stroke} strokeOpacity="0.3" />
              <text x={x + 12} y="118" fontSize="9.5" fontWeight="700" fill={w.stroke}>KEY BATTLE</text>
              <text x={x + 12} y="132" fontSize="10.5" fontWeight="700" fill="#172e6e">{w.battle}</text>
              <line x1={x + 12} y1="142" x2={x + 180} y2="142" stroke={w.stroke} strokeOpacity="0.3" />
              <text x={x + 12} y="158" fontSize="9.5" fontWeight="700" fill={w.stroke}>TREATY</text>
              <text x={x + 12} y="172" fontSize="10.8" fontWeight="700" fill="#b91c1c">{w.treaty}</text>
              <text x={x + 12} y="191" fontSize="9.8" fill="#334155">{w.outcome}</text>
              {i < 2 && (
                <polygon
                  points={`${x + 195},104 ${x + 207},109 ${x + 195},114`}
                  fill="#1e3a8a"
                />
              )}
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

function DualSystemBengalFlow() {
  return (
    <HistoryFigureFrame
      title="Figure 2.1 · Dual System of Bengal (1765–1772)"
      caption="Introduced by Robert Clive after the Treaty of Allahabad (1765); abolished by Warren Hastings in 1772."
    >
      <svg viewBox="0 0 620 250" className="mx-auto block w-full max-w-[600px]" role="img" aria-label="Dual System of Bengal diagram">
        {/* Top node */}
        <rect x="175" y="10" width="270" height="44" rx="6" fill="#1e3a8a" />
        <text x="310" y="29" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">Treaty of Allahabad (1765)</text>
        <text x="310" y="45" textAnchor="middle" fontSize="10.5" fill="#dbeafe">Shah Alam II grants Bengal, Bihar &amp; Odisha</text>

        {/* Branch lines */}
        <path d="M310,54 L310,74 L150,74 L150,92" fill="none" stroke="#1e3a8a" strokeWidth="2" />
        <path d="M310,54 L310,74 L470,74 L470,92" fill="none" stroke="#b91c1c" strokeWidth="2" />

        {/* Left: Diwani */}
        <rect x="28" y="92" width="244" height="106" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
        <text x="150" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#854d0e">DIWANI (Revenue Rights)</text>
        <text x="150" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="#172e6e">Held by: East India Company</text>
        <text x="150" y="151" textAnchor="middle" fontSize="10.2" fill="#334155">• Collects all taxes &amp; customs</text>
        <text x="150" y="166" textAnchor="middle" fontSize="10.2" fill="#334155">• Paid ₹26 lakh/yr to Mughal Emperor</text>
        <text x="150" y="185" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">Power WITHOUT Responsibility</text>

        {/* Right: Nizamat */}
        <rect x="348" y="92" width="244" height="106" rx="6" fill="#fee2e2" stroke="#b91c1c" strokeWidth="2" />
        <text x="470" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b91c1c">NIZAMAT (Law &amp; Admin)</text>
        <text x="470" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="#172e6e">Held by: Nawab of Bengal</text>
        <text x="470" y="151" textAnchor="middle" fontSize="10.2" fill="#334155">• Police, justice &amp; daily governance</text>
        <text x="470" y="166" textAnchor="middle" fontSize="10.2" fill="#334155">• Via EIC-approved Deputy Subahdar</text>
        <text x="470" y="185" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">Responsibility WITHOUT Power</text>

        {/* Bottom outcome */}
        <rect x="70" y="212" width="480" height="30" rx="5" fill="#172e6e" />
        <text x="310" y="231" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
          Result: Great Bengal Famine (1770) → Abolished by Warren Hastings (1772)
        </text>
      </svg>
    </HistoryFigureFrame>
  );
}

function AngloMysoreMap() {
  return (
    <HistoryFigureFrame
      title="Map · Anglo-Mysore Wars, Shifting Borders & 1799 Partition"
      caption="Focused South India map showing Mysore's extent before 1792 (dashed), after the Treaty of Seringapatam (1792, lost half), and the key battle, treaty, and alliance territories."
    >
      <svg viewBox="0 0 650 385" className="mx-auto block w-full max-w-[640px]" role="img" aria-label="Map of Anglo-Mysore Wars territories, alliances and treaty locations">
        <rect x="0" y="0" width="650" height="385" fill="#f8fafc" />

        {/* Simplified South India Peninsula (x: 20..360) */}
        <g transform="translate(8,6)">
          <path
            d="M42,36 L340,36 L316,96 L284,154 L268,214 L250,264 L222,312 L192,350 L170,362 L152,340 L132,292 L110,234 L90,178 L72,118 L52,72 Z"
            fill="#ffffff"
            stroke="#1e3a8a"
            strokeWidth="2"
          />

          {/* Neighboring Empires */}
          <path d="M52,38 L194,38 L184,108 L92,126 L70,114 Z" fill="#fef3c7" fillOpacity="0.65" stroke="#d97706" strokeWidth="1" strokeDasharray="3 2" />
          <text x="122" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400e">MARATHA</text>
          <text x="122" y="86" textAnchor="middle" fontSize="8.8" fill="#92400e">EMPIRE</text>

          <path d="M196,38 L328,38 L302,118 L226,144 L184,110 Z" fill="#dbeafe" fillOpacity="0.65" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="3 2" />
          <text x="252" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1e3a8a">NIZAM OF</text>
          <text x="252" y="94" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#1e3a8a">HYDERABAD</text>

          {/* Mysore pre-1792 dashed footprint */}
          <ellipse cx="174" cy="212" rx="76" ry="72" fill="#fee2e2" fillOpacity="0.4" stroke="#b91c1c" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="176" y="156" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991b1b">Lost in 1792 / 1799</text>

          {/* Shrunk Mysore post-1799 Wodeyar state */}
          <ellipse cx="174" cy="218" rx="38" ry="34" fill="#dcfce7" fillOpacity="0.88" stroke="#047857" strokeWidth="1.8" />
          <text x="174" y="216" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#065f46">MYSORE</text>
          <text x="174" y="227" textAnchor="middle" fontSize="7.4" fill="#065f46">Wodeyar 1799 (SA)</text>

          {/* Sea Labels */}
          <text x="26" y="246" fontSize="9" fill="#64748b" fontStyle="italic">Arabian</text>
          <text x="32" y="258" fontSize="9" fill="#64748b" fontStyle="italic">Sea</text>
          <text x="288" y="268" fontSize="9" fill="#64748b" fontStyle="italic">Bay of</text>
          <text x="286" y="280" fontSize="9" fill="#64748b" fontStyle="italic">Bengal</text>

          {/* Key Sites */}
          <MapPin x={162} y={200} label="Seringapatam" dx={-8} dy={-8} anchor="end" color="#b91c1c" sub="Capital · 1792 & 1799" />
          <MapPin x={110} y={216} label="Mangalore" dx={-8} dy={4} anchor="end" color="#1e3a8a" sub="Treaty 1784" />
          <MapPin x={122} y={258} label="Mahe" dx={-8} dy={4} anchor="end" color="#6d28d9" sub="French port (1780)" />
          <MapPin x={144} y={292} label="Malabar" dx={-8} dy={6} anchor="end" color="#b91c1c" sub="Ceded 1792" />
          <MapPin x={166} y={338} label="Travancore" dx={-8} dy={6} anchor="end" color="#047857" sub="3rd War trigger" />
          <MapPin x={266} y={196} label="Madras" dx={9} dy={-4} color="#1e3a8a" sub="Treaty 1769" />
          <MapPin x={248} y={208} label="Pollilur" dx={9} dy={6} color="#475569" sub="1780" />
          <MapPin x={256} y={232} label="Porto Novo" dx={9} dy={8} color="#475569" sub="1781 (Coote)" />
          <MapPin x={218} y={248} label="Baramahal" dx={8} dy={4} color="#b91c1c" sub="Ceded 1792" />
          <MapPin x={200} y={288} label="Dindigul" dx={9} dy={4} color="#047857" sub="Hyder arms factory" />
        </g>

        {/* Right Side Panel: Alliances & Partition */}
        <g transform="translate(372,18)">
          <rect x="0" y="0" width="262" height="348" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="262" height="28" fill="#1e3a8a" />
          <text x="131" y="18" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
            Alliances, Treaties &amp; 1799 Partition
          </text>

          <text x="12" y="47" fontSize="9.8" fontWeight="700" fill="#b91c1c">1st War (1767–69) — Madras</text>
          <text x="12" y="60" fontSize="9" fill="#334155">Hyder broke EIC + Nizam + Marathas</text>
          <text x="12" y="72" fontSize="9" fill="#475569">Result: Defensive alliance treaty</text>

          <line x1="12" y1="81" x2="250" y2="81" stroke="#e5e7eb" />
          <text x="12" y="98" fontSize="9.8" fontWeight="700" fill="#1e3a8a">2nd War (1780–84) — Mangalore</text>
          <text x="12" y="111" fontSize="9" fill="#334155">Mysore + Nizam + Marathas vs EIC</text>
          <text x="12" y="123" fontSize="9" fill="#475569">Result: Equal terms, mutual restitution</text>

          <line x1="12" y1="132" x2="250" y2="132" stroke="#e5e7eb" />
          <text x="12" y="149" fontSize="9.8" fontWeight="700" fill="#047857">3rd War (1790–92) — Seringapatam</text>
          <text x="12" y="162" fontSize="9" fill="#334155">EIC + Nizam + Marathas vs Tipu</text>
          <text x="12" y="174" fontSize="9" fill="#475569">Result: Lost ½ kingdom + ₹3 Cr + 2 sons</text>

          <line x1="12" y1="183" x2="250" y2="183" stroke="#e5e7eb" />
          <text x="12" y="200" fontSize="9.8" fontWeight="700" fill="#b91c1c">4th War (1799) — No Treaty</text>
          <text x="12" y="213" fontSize="9" fill="#334155">EIC (Wellesley) + Nizam vs Tipu</text>
          <text x="12" y="225" fontSize="9" fill="#475569">Marathas stayed neutral · Tipu died</text>

          <line x1="12" y1="238" x2="250" y2="238" stroke="#cbd5e1" />
          <rect x="12" y="248" width="238" height="86" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <text x="22" y="265" fontSize="9.8" fontWeight="700" fill="#0f172a">1799 Mysore Empire Partition</text>
          <text x="22" y="281" fontSize="8.9" fill="#334155">• British: Kanara, Coimbatore,</text>
          <text x="28" y="293" fontSize="8.9" fill="#334155">Seringapatam &amp; coasts</text>
          <text x="22" y="307" fontSize="8.9" fill="#334155">• Nizam: North-eastern tracts</text>
          <text x="22" y="321" fontSize="8.9" fill="#334155">• Wodeyar (Krishnaraja III): Shrunk SA</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function AngloMarathaMap() {
  return (
    <HistoryFigureFrame
      title="Map · Maratha Confederacy Seats & Anglo-Maratha Wars (1775–1818)"
      caption="The 5 Maratha Confederacy houses (Pune, Gwalior, Indore, Nagpur, Baroda) alongside decisive battle and treaty sites across Western and Central India."
    >
      <svg viewBox="0 0 650 370" className="mx-auto block w-full max-w-[640px]" role="img" aria-label="Map of Maratha Confederacy seats and Anglo-Maratha Wars">
        <rect x="0" y="0" width="650" height="370" fill="#f8fafc" />
        <g transform="translate(8,6)">
          {/* Central/West India outline */}
          <path
            d="M36,36 L342,36 L326,186 L290,280 L236,348 L128,348 L88,284 L58,214 L40,152 Z"
            fill="#ffffff"
            stroke="#1e3a8a"
            strokeWidth="2"
          />
          {/* Maratha Confederacy footprint */}
          <ellipse cx="182" cy="192" rx="116" ry="96" fill="#fef3c7" fillOpacity="0.58" stroke="#d97706" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="186" y="114" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#92400e">MARATHA CONFEDERACY</text>

          {/* 5 Confederacy Seats */}
          <MapPin x={196} y={136} label="Gwalior" dx={9} dy={-4} color="#b91c1c" sub="Scindia" />
          <MapPin x={218} y={120} label="Salbai" dx={8} dy={-8} color="#047857" sub="Treaty 1782" />
          <MapPin x={264} y={96} label="Bithoor" dx={-8} dy={-6} anchor="end" color="#475569" sub="Baji Rao II exile" />
          <MapPin x={152} y={176} label="Indore" dx={-9} dy={-4} anchor="end" color="#b91c1c" sub="Holkar" />
          <MapPin x={98} y={194} label="Baroda" dx={-9} dy={4} anchor="end" color="#b91c1c" sub="Gaekwad" />
          <MapPin x={238} y={208} label="Nagpur" dx={9} dy={2} color="#b91c1c" sub="Bhonsle" />
          <MapPin x={182} y={224} label="Assaye" dx={9} dy={4} color="#1e3a8a" sub="1803 Battle" />
          <MapPin x={88} y={248} label="Bassein" dx={-8} dy={-2} anchor="end" color="#1e3a8a" sub="1802 (SA)" />
          <MapPin x={112} y={266} label="Pune" dx={9} dy={-4} color="#b91c1c" sub="Peshwa HQ" />
          <MapPin x={100} y={276} label="Wadgaon" dx={-8} dy={8} anchor="end" color="#475569" sub="1779" />
          <MapPin x={118} y={294} label="Satara" dx={9} dy={8} color="#047857" sub="Pratap Singh 1818" />
          <text x="34" y="294" fontSize="8.8" fill="#64748b" fontStyle="italic">Arabian</text>
          <text x="40" y="305" fontSize="8.8" fill="#64748b" fontStyle="italic">Sea</text>
        </g>

        {/* Legend Card */}
        <g transform="translate(372,20)">
          <rect x="0" y="0" width="262" height="330" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="262" height="28" fill="#1e3a8a" />
          <text x="131" y="18" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
            5 Maratha Houses &amp; Treaties
          </text>

          <text x="12" y="47" fontSize="9.8" fontWeight="700" fill="#b91c1c">5 Confederacy Seats</text>
          <text x="12" y="61" fontSize="9.1" fill="#334155">• Peshwa — Pune (head)</text>
          <text x="12" y="74" fontSize="9.1" fill="#334155">• Scindia — Gwalior</text>
          <text x="12" y="87" fontSize="9.1" fill="#334155">• Holkar — Indore</text>
          <text x="12" y="100" fontSize="9.1" fill="#334155">• Bhonsle — Nagpur</text>
          <text x="12" y="113" fontSize="9.1" fill="#334155">• Gaekwad — Baroda</text>

          <line x1="12" y1="126" x2="250" y2="126" stroke="#e5e7eb" />
          <text x="12" y="143" fontSize="9.8" fontWeight="700" fill="#1e3a8a">Key Treaty Sequence (S–B–P)</text>
          <text x="12" y="158" fontSize="9.1" fill="#334155">1st (1775–82): Surat → Salbai (20 yrs)</text>
          <text x="12" y="172" fontSize="9.1" fill="#334155">2nd (1803–05): Bassein (1802, SA)</text>
          <text x="12" y="186" fontSize="8.8" fill="#475569">  + Deogaon, Surji-Anjangaon, Rajpurghat</text>
          <text x="12" y="201" fontSize="9.1" fill="#334155">3rd (1817–18): Pindari War</text>
          <text x="12" y="215" fontSize="8.8" fill="#475569">  + Poona, Gwalior, Mandasor</text>

          <line x1="12" y1="229" x2="250" y2="229" stroke="#e5e7eb" />
          <rect x="12" y="241" width="238" height="74" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <text x="22" y="259" fontSize="9.6" fontWeight="700" fill="#0f172a">Final Result (1818)</text>
          <text x="22" y="274" fontSize="8.9" fill="#334155">• Peshwaship abolished (Lord Hastings)</text>
          <text x="22" y="288" fontSize="8.9" fill="#334155">• Baji Rao II pensioned at Bithoor</text>
          <text x="22" y="302" fontSize="8.9" fill="#334155">• Satara given to Pratap Singh</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function AngloBurmaMap() {
  return (
    <HistoryFigureFrame
      title="Map · Three Stages of British Annexation of Burma (1824–1886)"
      caption="Konbaung Burma was absorbed in three steps: Arakan & Tenasserim (1826, Treaty of Yandabo), Lower Burma/Pegu (1852), and Upper Burma/Mandalay (1 Jan 1886). Burma was later separated from India in 1937."
    >
      <svg viewBox="0 0 650 365" className="mx-auto block w-full max-w-[640px]" role="img" aria-label="Map of Anglo-Burmese Wars and 3-stage annexation">
        <rect x="0" y="0" width="650" height="365" fill="#f8fafc" />
        <g transform="translate(8,6)">
          {/* NE India & Burma simplified shape */}
          <rect x="18" y="22" width="336" height="320" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          {/* Assam / NE India */}
          <path d="M26,38 L184,38 L174,108 L112,138 L46,120 L26,90 Z" fill="#e2e8f0" fillOpacity="0.65" stroke="#475569" strokeWidth="1" />
          <text x="86" y="74" fontSize="9.4" fontWeight="700" fill="#334155">ASSAM /</text>
          <text x="82" y="86" fontSize="8.8" fill="#334155">NE INDIA</text>

          {/* Upper Burma (1886) */}
          <path d="M188,38 L296,38 L314,136 L278,186 L190,174 L178,112 Z" fill="#fee2e2" fillOpacity="0.72" stroke="#b91c1c" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="242" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#991b1b">UPPER BURMA</text>
          <text x="242" y="109" textAnchor="middle" fontSize="8.4" fill="#991b1b">3rd War · 1886</text>

          {/* Arakan (1826) */}
          <path d="M126,142 L176,136 L186,214 L154,230 Z" fill="#dcfce7" fillOpacity="0.82" stroke="#047857" strokeWidth="1.3" />
          <text x="150" y="186" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#065f46">ARAKAN</text>
          <text x="150" y="196" textAnchor="middle" fontSize="7" fill="#065f46">1826</text>

          {/* Lower Burma / Pegu (1852) */}
          <path d="M188,176 L278,188 L266,248 L192,254 L184,218 Z" fill="#dbeafe" fillOpacity="0.8" stroke="#1e3a8a" strokeWidth="1.3" />
          <text x="234" y="216" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1e3a8a">LOWER BURMA</text>
          <text x="234" y="227" textAnchor="middle" fontSize="7.8" fill="#1e3a8a">Pegu · 1852</text>

          {/* Tenasserim (1826) */}
          <path d="M254,250 L282,248 L302,332 L276,336 Z" fill="#dcfce7" fillOpacity="0.82" stroke="#047857" strokeWidth="1.3" />
          <text x="292" y="302" fontSize="7.5" fontWeight="700" fill="#065f46" transform="rotate(75,292,302)">TENASSERIM 1826</text>

          <text x="58" y="256" fontSize="9.2" fill="#64748b" fontStyle="italic">Bay of</text>
          <text x="56" y="268" fontSize="9.2" fill="#64748b" fontStyle="italic">Bengal</text>

          {/* Pins */}
          <MapPin x={144} y={96} label="Manipur" dx={-8} dy={-4} anchor="end" color="#475569" sub="Buffer" />
          <MapPin x={108} y={128} label="Chittagong" dx={-8} dy={6} anchor="end" color="#475569" sub="Shahpuri Is." />
          <MapPin x={236} y={126} label="Mandalay / Ava" dx={9} dy={-2} color="#b91c1c" sub="Royal Capital" />
          <MapPin x={208} y={152} label="Yandabo" dx={-8} dy={4} anchor="end" color="#047857" sub="Treaty 1826" />
          <MapPin x={236} y={244} label="Rangoon" dx={-9} dy={8} anchor="end" color="#1e3a8a" sub="1852 Port" />
        </g>

        {/* Legend Card */}
        <g transform="translate(372,20)">
          <rect x="0" y="0" width="262" height="324" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="262" height="28" fill="#b91c1c" />
          <text x="131" y="18" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
            Burma Wars Key (GG: A – D – D)
          </text>

          <rect x="14" y="42" width="12" height="12" fill="#dcfce7" stroke="#047857" strokeWidth="1" />
          <text x="32" y="52" fontSize="9.8" fontWeight="700" fill="#065f46">1st War (1824–26 · Company)</text>
          <text x="32" y="66" fontSize="8.9" fill="#334155">GG: Lord Amherst</text>
          <text x="32" y="79" fontSize="8.9" fill="#334155">Treaty of Yandabo (24 Feb 1826):</text>
          <text x="32" y="92" fontSize="8.7" fill="#475569">Arakan, Tenasserim, Assam &amp; ₹1 Cr</text>

          <line x1="12" y1="106" x2="250" y2="106" stroke="#e5e7eb" />
          <rect x="14" y="120" width="12" height="12" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1" />
          <text x="32" y="130" fontSize="9.8" fontWeight="700" fill="#1e3a8a">2nd War (1852–53 · Company)</text>
          <text x="32" y="144" fontSize="8.9" fill="#334155">GG: Lord Dalhousie (no treaty)</text>
          <text x="32" y="157" fontSize="8.9" fill="#475569">Annexed Lower Burma / Pegu &amp; Rangoon</text>

          <line x1="12" y1="172" x2="250" y2="172" stroke="#e5e7eb" />
          <rect x="14" y="186" width="12" height="12" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="32" y="196" fontSize="9.8" fontWeight="700" fill="#b91c1c">3rd War (1885 · Crown Rule)</text>
          <text x="32" y="210" fontSize="8.9" fill="#334155">Viceroy: Lord Dufferin (no treaty)</text>
          <text x="32" y="223" fontSize="8.9" fill="#475569">Upper Burma annexed (1 Jan 1886)</text>
          <text x="32" y="236" fontSize="8.9" fill="#475569">King Thibaw exiled to Ratnagiri</text>

          <line x1="12" y1="252" x2="250" y2="252" stroke="#cbd5e1" />
          <rect x="14" y="264" width="234" height="44" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <text x="24" y="282" fontSize="9.2" fontWeight="700" fill="#0f172a">GoI Act 1935 Connection</text>
          <text x="24" y="297" fontSize="8.7" fill="#334155">Burma separated from India in 1937.</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function AfghanSikhMap() {
  return (
    <HistoryFigureFrame
      title="Map · North-West Frontier: Anglo-Afghan & Anglo-Sikh Wars (1839–1919)"
      caption="Shows Afghanistan (buffer against Russia, Durand Line 1893) and the Sikh Kingdom of Punjab along the River Sutlej boundary (Treaty of Amritsar, 1809)."
    >
      <svg viewBox="0 0 650 365" className="mx-auto block w-full max-w-[640px]" role="img" aria-label="Map of Anglo-Afghan and Anglo-Sikh Wars on the North-West Frontier">
        <rect x="0" y="0" width="650" height="365" fill="#f8fafc" />
        <g transform="translate(8,6)">
          <rect x="18" y="22" width="336" height="320" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          {/* Afghanistan */}
          <path d="M26,48 L174,48 L184,126 L146,196 L108,242 L28,236 Z" fill="#fef3c7" fillOpacity="0.68" stroke="#d97706" strokeWidth="1.4" />
          <text x="96" y="136" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#92400e">AFGHANISTAN</text>
          <text x="96" y="148" textAnchor="middle" fontSize="8.2" fill="#92400e">Great Game Buffer</text>

          {/* Punjab / Sikh Empire */}
          <path d="M186,66 L326,66 L316,214 L240,264 L162,216 L184,126 Z" fill="#dbeafe" fillOpacity="0.72" stroke="#1e3a8a" strokeWidth="1.4" />
          <text x="260" y="160" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#1e3a8a">SIKH EMPIRE</text>
          <text x="260" y="172" textAnchor="middle" fontSize="8.2" fill="#1e3a8a">Ranjit Singh → 1849</text>

          {/* Durand Line 1893 */}
          <path d="M174,48 L184,126 L146,196 L108,242" fill="none" stroke="#b91c1c" strokeWidth="2" strokeDasharray="5 3" />
          <text x="150" y="180" fontSize="7.8" fontWeight="700" fill="#b91c1c" transform="rotate(-55,150,180)">Durand Line 1893</text>

          {/* River Sutlej (1809 boundary) */}
          <path d="M184,264 Q246,232 324,200" fill="none" stroke="#047857" strokeWidth="2" />
          <text x="258" y="250" fontSize="7.8" fontWeight="700" fill="#065f46">River Sutlej (1809)</text>

          {/* Kashmir */}
          <ellipse cx="268" cy="84" rx="44" ry="20" fill="#dcfce7" fillOpacity="0.82" stroke="#047857" strokeWidth="1" />
          <text x="268" y="87" textAnchor="middle" fontSize="8" fontWeight="700" fill="#065f46">Kashmir (sold 1846)</text>

          {/* Afghan Pins */}
          <MapPin x={112} y={98} label="Kabul" dx={-8} dy={-4} anchor="end" color="#b91c1c" sub="1842 Retreat" />
          <MapPin x={136} y={108} label="Gandamak" dx={-8} dy={10} anchor="end" color="#1e3a8a" sub="1879 Treaty" />
          <MapPin x={170} y={120} label="Khyber Pass" dx={9} dy={-6} color="#475569" />
          <MapPin x={68} y={208} label="Maiwand" dx={0} dy={13} anchor="middle" color="#b91c1c" sub="1880" />

          {/* Sikh Pins */}
          <MapPin x={208} y={118} label="Rawalpindi" dx={9} dy={-4} color="#047857" sub="Treaty 1919" />
          <MapPin x={228} y={142} label="Gujrat" dx={9} dy={2} color="#b91c1c" sub="1849 (Guns)" />
          <MapPin x={218} y={154} label="Chillianwala" dx={-8} dy={6} anchor="end" color="#475569" sub="1849" />
          <MapPin x={244} y={182} label="Lahore" dx={9} dy={-2} color="#1e3a8a" sub="Capital · 1846" />
          <MapPin x={274} y={196} label="Amritsar" dx={9} dy={4} color="#1e3a8a" sub="1809 Treaty" />
          <MapPin x={276} y={222} label="Sobraon" dx={9} dy={6} color="#b91c1c" sub="1846" />
          <MapPin x={198} y={226} label="Multan" dx={-8} dy={8} anchor="end" color="#b91c1c" sub="1848 revolt" />
        </g>

        {/* Legend Card */}
        <g transform="translate(372,20)">
          <rect x="0" y="0" width="262" height="324" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="262" height="28" fill="#1e3a8a" />
          <text x="131" y="18" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
            NW Frontier Treaties &amp; Tricks
          </text>

          <text x="12" y="47" fontSize="9.8" fontWeight="700" fill="#92400e">Anglo-Afghan (A – L – C)</text>
          <text x="12" y="61" fontSize="8.9" fill="#334155">1st (1839–42): Auckland · Kabul loss</text>
          <text x="12" y="74" fontSize="8.9" fill="#334155">2nd (1878–80): Lytton · Gandamak 1879</text>
          <text x="12" y="87" fontSize="8.7" fill="#475569">  Durand Line drawn 1893 (Lansdowne)</text>
          <text x="12" y="100" fontSize="8.9" fill="#334155">3rd (1919): Chelmsford · Rawalpindi</text>
          <text x="12" y="113" fontSize="8.7" fill="#475569">  Full Afghan foreign-policy freedom</text>

          <line x1="12" y1="128" x2="250" y2="128" stroke="#e5e7eb" />
          <text x="12" y="145" fontSize="9.8" fontWeight="700" fill="#1e3a8a">Anglo-Sikh (H – D)</text>
          <text x="12" y="159" fontSize="8.9" fill="#334155">1809: Amritsar Treaty (Sutlej line)</text>
          <text x="12" y="172" fontSize="8.9" fill="#334155">1st (1845–46): Hardinge I</text>
          <text x="12" y="185" fontSize="8.7" fill="#475569">  Battles: M – F – A – S</text>
          <text x="12" y="198" fontSize="8.7" fill="#475569">  Lahore (1846) &amp; Bhairowal (1846)</text>
          <text x="12" y="211" fontSize="8.9" fill="#334155">2nd (1848–49): Dalhousie</text>
          <text x="12" y="224" fontSize="8.7" fill="#475569">  Gujrat (1849) → Punjab annexed</text>

          <line x1="12" y1="242" x2="250" y2="242" stroke="#cbd5e1" />
          <rect x="12" y="254" width="238" height="56" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <text x="22" y="272" fontSize="9.2" fontWeight="700" fill="#b91c1c">Company vs. Crown Reminder</text>
          <text x="22" y="287" fontSize="8.6" fill="#334155">Company: 1st Afghan + both Sikh wars</text>
          <text x="22" y="300" fontSize="8.6" fill="#334155">Crown: 2nd &amp; 3rd Afghan wars</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function ExpansionMap() {
  return (
    <HistoryFigureFrame
      title="Map 2 · British Expansion: Mysore, Marathas & Annexations"
      caption="Shows major conflict zones (Mysore & Marathas), early Subsidiary Alliance states (Wellesley), and Doctrine of Lapse annexations (Dalhousie)."
    >
      <svg viewBox="0 0 640 400" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Map of British expansion in India">
        <rect x="0" y="0" width="640" height="400" fill="#f8fafc" rx="6" />
        <g transform="translate(10,0)">
          <path d={INDIA_OUTLINE_PATH} fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
          {/* Punjab / Awadh / Maratha / Mysore tint */}
          <ellipse cx="114" cy="96" rx="28" ry="18" fill="#dbeafe" fillOpacity="0.65" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="3 2" />
          <ellipse cx="164" cy="144" rx="22" ry="16" fill="#fee2e2" fillOpacity="0.7" stroke="#b91c1c" strokeWidth="1" strokeDasharray="3 2" />
          <ellipse cx="122" cy="240" rx="34" ry="26" fill="#fef08a" fillOpacity="0.6" stroke="#ca8a04" strokeWidth="1" strokeDasharray="3 2" />
          <ellipse cx="126" cy="312" rx="22" ry="20" fill="#dcfce7" fillOpacity="0.75" stroke="#047857" strokeWidth="1" strokeDasharray="3 2" />

          {/* Pins */}
          <MapPin x={112} y={96} label="Punjab" dx={-8} dy={-4} anchor="end" color="#1e3a8a" sub="1849" />
          <MapPin x={166} y={142} label="Awadh" dx={10} dy={-4} color="#b91c1c" sub="1856" />
          <MapPin x={144} y={170} label="Jhansi" dx={10} dy={4} color="#b91c1c" sub="1853" />
          <MapPin x={156} y={194} label="Nagpur" dx={10} dy={6} color="#b91c1c" sub="1854" />
          <MapPin x={212} y={192} label="Sambalpur" dx={10} dy={2} color="#b91c1c" sub="1849" />
          <MapPin x={100} y={244} label="Pune" dx={-8} dy={-2} anchor="end" color="#ca8a04" sub="Peshwa" />
          <MapPin x={112} y={260} label="Satara" dx={-8} dy={10} anchor="end" color="#b91c1c" sub="1st 1848" />
          <MapPin x={146} y={252} label="Hyderabad" dx={10} dy={2} color="#1e3a8a" sub="SA 1798" />
          <MapPin x={126} y={310} label="Seringapatam" dx={-10} dy={-4} anchor="end" color="#047857" sub="Tipu 1799" />
        </g>

        <g transform="translate(366,24)">
          <rect x="0" y="0" width="252" height="350" rx="6" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="252" height="28" rx="5" fill="#b91c1c" />
          <text x="126" y="18" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
            Annexation Memory Tricks
          </text>

          <text x="14" y="48" fontSize="10.8" fontWeight="700" fill="#1e3a8a">Doctrine of Lapse Order (Dalhousie)</text>
          <text x="14" y="64" fontSize="10" fill="#b91c1c" fontWeight="700">“S – J/S – B – U – J – N”</text>
          <text x="14" y="79" fontSize="9.8" fill="#334155">1. Satara (1848) — FIRST</text>
          <text x="14" y="93" fontSize="9.8" fill="#334155">2. Jaitpur &amp; Sambalpur (1849)</text>
          <text x="14" y="107" fontSize="9.8" fill="#334155">3. Baghat (1850)</text>
          <text x="14" y="121" fontSize="9.8" fill="#334155">4. Udaipur (1852)</text>
          <text x="14" y="135" fontSize="9.8" fill="#334155">5. Jhansi (1853)</text>
          <text x="14" y="149" fontSize="9.8" fill="#334155">6. Nagpur (1854)</text>
          <rect x="14" y="158" width="224" height="24" rx="3" fill="#fee2e2" />
          <text x="126" y="174" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991b1b">
            Awadh (1856): Misgovernance (NOT Lapse!)
          </text>

          <line x1="14" y1="196" x2="238" y2="196" stroke="#e2e8f0" />
          <text x="14" y="214" fontSize="10.8" fontWeight="700" fill="#1e3a8a">Subsidiary Alliance (Wellesley)</text>
          <text x="14" y="230" fontSize="10" fill="#047857" fontWeight="700">“H – M – T – A – P”</text>
          <text x="14" y="246" fontSize="9.8" fill="#334155">Hyderabad (1798) — FIRST</text>
          <text x="14" y="260" fontSize="9.8" fill="#334155">Mysore (1799) · Tanjore (1799)</text>
          <text x="14" y="274" fontSize="9.8" fill="#334155">Awadh (1801) · Peshwa (1802)</text>

          <line x1="14" y1="288" x2="238" y2="288" stroke="#e2e8f0" />
          <text x="14" y="306" fontSize="10.5" fontWeight="700" fill="#854d0e">4 Anglo-Mysore Treaties</text>
          <text x="14" y="322" fontSize="10" fill="#172e6e">M – M – S – Dead (1769, 1784, 1792, 1799)</text>
          <text x="14" y="336" fontSize="9.5" fill="#475569">Madras · Mangalore · Seringapatam</text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function Timeline1740To1856() {
  const events = [
    { year: "1740–48", label: "1st Carnatic War", sub: "Treaty of Aix-la-Chapelle (1748)", era: "Rivalry", accent: "#1e3a8a" },
    { year: "1757", label: "Battle of Plassey", sub: "Robert Clive defeats Siraj-ud-Daulah (23 June 1757)", era: "Company", accent: "#b91c1c" },
    { year: "1760", label: "Battle of Wandiwash", sub: "Sir Eyre Coote defeats Count de Lally (French end)", era: "Company", accent: "#b91c1c" },
    { year: "1764–65", label: "Buxar & Allahabad", sub: "Diwani rights (B-B-O) + Dual System of Bengal", era: "Company", accent: "#047857" },
    { year: "1772–85", label: "Warren Hastings", sub: "Abolished Dual Govt & Dastak · Ijaradari · Madrasa (1781) · Asiatic Society (1784)", era: "GG", accent: "#1e3a8a" },
    { year: "1773", label: "Regulating Act", sub: "1st GG of Bengal (Hastings) + Supreme Court Calcutta (1774)", era: "Act", accent: "#b91c1c" },
    { year: "1784", label: "Pitt's India Act", sub: "Double Govt (COD + 6-member Crown BOC) · Council 4→3", era: "Act", accent: "#b91c1c" },
    { year: "1786–93", label: "Lord Cornwallis", sub: "Civil Services · Daroga (1792) · Permanent Settlement (1793)", era: "GG", accent: "#047857" },
    { year: "1793–98", label: "Sir John Shore", sub: "Non-intervention policy · Charter Act of 1793", era: "GG", accent: "#475569" },
    { year: "1798–05", label: "Lord Wellesley", sub: "Subsidiary Alliance (Hyderabad 1st) · Fort William (1800) · Madras Pres. (1801)", era: "GG", accent: "#1e3a8a" },
    { year: "1805–07", label: "Sir George Barlow", sub: "Vellore Mutiny (10 July 1806) · Rajpurghat Treaty", era: "GG", accent: "#475569" },
    { year: "1807–13", label: "Lord Minto I & Act 1813", sub: "Treaty of Amritsar (1809) · ₹1L edu · missionaries · monopoly cut (tea/China kept)", era: "Act", accent: "#b91c1c" },
    { year: "1813–23", label: "Lord Francis Hastings", sub: "Sugauli (1816) · Hindu College (1817) · Pindaris (1818) · Ryotwari (1820)", era: "GG", accent: "#047857" },
    { year: "1823–28", label: "Lord Amherst", sub: "1st Anglo-Burmese War · Treaty of Yandabo (1826)", era: "GG", accent: "#475569" },
    { year: "1828–35", label: "Bentinck & Charter Act 1833", sub: "1st GG India · all trade ended · Sati (1829) · Medical College & Macaulay (1835)", era: "Act", accent: "#b91c1c" },
    { year: "1835–36", label: "Sir Charles Metcalfe", sub: "“Liberator of the Indian Press” — Press Act of 1835", era: "GG", accent: "#475569" },
    { year: "1836–42", label: "Lord Auckland", sub: "1st Anglo-Afghan War (1839–42) · Kabul retreat", era: "GG", accent: "#475569" },
    { year: "1842–44", label: "Lord Ellenborough", sub: "Sindh annexed (1843) · Slavery abolished (1843)", era: "GG", accent: "#475569" },
    { year: "1844–48", label: "Lord Hardinge I", sub: "1st Anglo-Sikh War (1845–46) · Khond Meriah human sacrifice ended", era: "GG", accent: "#475569" },
    { year: "1848–56", label: "Lord Dalhousie Era", sub: "Doctrine of Lapse (Satara 1st) · Railways (1853) · Wood's Despatch (1854)", era: "GG", accent: "#1e3a8a" },
  ];

  return (
    <HistoryFigureFrame
      title="Chronology 5.1 · Complete Year-by-Year Timeline (1740–1856)"
      caption="Directional timeline covering every Governor-General, major battle, treaty, and Company Act before 1857."
    >
      <div className="border-t-2 border-[#1e3a8a] bg-white">
        {events.map((e, i) => {
          const isLast = i === events.length - 1;
          return (
            <div
              key={`${e.year}-${e.label}`}
              className={`relative grid grid-cols-[100px_28px_1fr] gap-2 px-2 py-2.5 sm:grid-cols-[108px_32px_210px_1fr] sm:items-center sm:gap-3 sm:px-3 ${
                i % 2 === 1 ? "bg-[#f8fafc]" : "bg-white"
              } ${isLast ? "" : "border-b border-[#e5e7eb]"}`}
            >
              {/* Year */}
              <div className="pt-0.5 text-[13px] font-bold tabular-nums text-[#111827] sm:pt-0 sm:text-right">
                {e.year}
              </div>

              {/* Directional Arrow Spine */}
              <div className="relative flex h-full flex-col items-center justify-center">
                <span
                  className="z-10 inline-flex h-3 w-3 shrink-0 rounded-full border-2 border-white"
                  style={{ backgroundColor: e.accent, boxShadow: `0 0 0 1.5px ${e.accent}` }}
                  aria-hidden="true"
                />
                {!isLast && (
                  <span
                    className="pointer-events-none absolute top-[55%] flex flex-col items-center leading-none text-[#1e3a8a]"
                    style={{ height: "calc(100% + 4px)" }}
                    aria-hidden="true"
                  >
                    <span className="h-full w-[2px] bg-[#1e3a8a]/35" />
                    <span className="-mt-[6px] text-[12px] font-bold text-[#1e3a8a]">↓</span>
                  </span>
                )}
              </div>

              {/* Event Label + Detail */}
              <div className="col-start-3 sm:col-auto">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[14px] font-semibold leading-snug text-[#1e3a8a]">
                    {e.label}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#64748b]">
                    · {e.era}
                  </span>
                </div>
                <div className="mt-0.5 text-[13px] leading-snug text-[#334155] sm:hidden">
                  {e.sub}
                </div>
              </div>

              <div className="hidden text-[13.5px] leading-snug text-[#334155] sm:block">
                {e.sub}
              </div>
            </div>
          );
        })}
      </div>
    </HistoryFigureFrame>
  );
}

function SettlementPyramids({ lang = "en" }: { lang?: "en" | "bn" }) {
  const isBn = lang === "bn";
  const cards = [
    {
      title: isBn ? "Permanent / Zamindari / Jagirdari" : "Permanent / Zamindari / Jagirdari",
      meta: isBn ? "1793 · Cornwallis (John Shore)" : "1793 · Cornwallis (John Shore)",
      area: "~19%",
      note: isBn
        ? "Sunset Law · 3-স্তর (মধ্যস্বত্বভোগী: জমিদার)"
        : "Sunset Law · 3 tiers (middleman: Zamindar)",
      layers: [
        { label: isBn ? "EIC (89% / 10/11)" : "EIC (89% / 10/11)", bg: "#1e3a8a", fg: "#ffffff", width: "w-[56%]" },
        { label: isBn ? "জমিদার (11% / 1/11)" : "Zamindar (11% / 1/11)", bg: "#e2e8f0", fg: "#111827", width: "w-[78%]" },
        { label: isBn ? "কৃষক (Peasant)" : "Peasant", bg: "#f8fafc", fg: "#334155", width: "w-full" },
      ],
    },
    {
      title: isBn ? "Ryotwari System" : "Ryotwari System",
      meta: isBn ? "1820 · Thomas Munro" : "1820 · Thomas Munro",
      area: "~51%",
      note: isBn
        ? "কোনো মধ্যস্বত্বভোগী নেই · কৃষকই জমির মালিক"
        : "No middleman · peasant owns the land",
      layers: [
        { label: "EIC", bg: "#1e3a8a", fg: "#ffffff", width: "w-[58%]" },
        { label: isBn ? "কৃষক / রায়ত (Ryot)" : "Peasant / Ryot", bg: "#f8fafc", fg: "#111827", width: "w-full" },
      ],
    },
    {
      title: isBn ? "Mahalwari System" : "Mahalwari System",
      meta: isBn ? "1822 / 1833 · Mackenzie & Bentinck" : "1822 / 1833 · Mackenzie & Bentinck",
      area: "~30%",
      note: isBn
        ? "গ্রামপ্রধান (Lambardar / Sarpanch) যৌথ কর তোলেন"
        : "Village head (Lambardar / Sarpanch) collects tax",
      layers: [
        { label: "EIC", bg: "#1e3a8a", fg: "#ffffff", width: "w-[56%]" },
        { label: isBn ? "Lambardar / Sarpanch" : "Lambardar / Sarpanch", bg: "#e2e8f0", fg: "#111827", width: "w-[78%]" },
        { label: isBn ? "কৃষক / গ্রাম (Mahal)" : "Peasants / Village (Mahal)", bg: "#f8fafc", fg: "#334155", width: "w-full" },
      ],
    },
  ];

  return (
    <HistoryFigureFrame
      title={
        isBn
          ? "Figure 6.1 · 3টি ভূমি রাজস্ব ব্যবস্থার স্তরবিন্যাস (Pyramids)"
          : "Figure 6.1 · Hierarchy Pyramids: 3 Land Revenue Systems"
      }
      caption={
        isBn
          ? "Permanent (3 স্তর, 89% EIC / 11% জমিদার), Ryotwari (2 স্তর, সরাসরি কৃষক), ও Mahalwari (3 স্তর, Lambardar / Sarpanch-এর মাধ্যমে যৌথ আদায়)।"
          : "Note: Exact Permanent Settlement split was 10/11 (EIC) and 1/11 (Zamindar), commonly rounded as 89% / 11% in objective exams."
      }
    >
      <div
        className="grid grid-cols-1 gap-4 border-t-2 border-[#1e3a8a] pt-4 md:grid-cols-3"
        style={isBn ? { fontFamily: "var(--font-bengali), sans-serif" } : undefined}
      >
        {cards.map((c) => (
          <div
            key={c.title}
            className="flex flex-col justify-between border border-[#e5e7eb] bg-white p-3.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2 border-b border-[#e5e7eb] pb-2">
                <div>
                  <h4 className="text-[14px] font-bold leading-snug text-[#111827]">
                    {c.title}
                  </h4>
                  <p className="mt-0.5 text-[11.5px] text-[#64748b]">{c.meta}</p>
                </div>
                <span className="shrink-0 text-[12px] font-bold tabular-nums text-[#b91c1c]">
                  {c.area}
                </span>
              </div>

              <div className="my-4 flex min-h-[122px] flex-col items-center justify-end gap-1.5">
                {c.layers.map((layer) => (
                  <div
                    key={layer.label}
                    className={`${layer.width} border border-[#cbd5e1] px-2 py-2.5 text-center text-[12.5px] font-semibold leading-tight`}
                    style={{ backgroundColor: layer.bg, color: layer.fg }}
                  >
                    {layer.label}
                  </div>
                ))}
              </div>
            </div>

            <p className="border-t border-[#f1f5f9] pt-2 text-[12px] leading-snug text-[#475569]">
              {c.note}
            </p>
          </div>
        ))}
      </div>
    </HistoryFigureFrame>
  );
}

function LandRevenueMap() {
  return (
    <HistoryFigureFrame
      title="Map 3 · British Land Revenue Systems (19% / 51% / 30%)"
      caption="Approximate share of British India area under Permanent Settlement (19%), Ryotwari (51%), and Mahalwari (30%)."
    >
      <svg viewBox="0 0 640 390" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Map of British land revenue systems">
        <rect x="0" y="0" width="640" height="390" fill="#f8fafc" rx="6" />
        <g transform="translate(10,-6)">
          <path d={INDIA_OUTLINE_PATH} fill="#f1f5f9" stroke="#1e3a8a" strokeWidth="2" />
          {/* Mahalwari: NW / Punjab / Gangetic Valley / Central */}
          <path d="M98,84 L162,92 L192,138 L156,168 L112,166 L88,128 Z" fill="#fef08a" fillOpacity="0.88" stroke="#ca8a04" strokeWidth="1.4" />
          <text x="136" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#854d0e">Mahalwari</text>
          <text x="136" y="143" textAnchor="middle" fontSize="9.5" fill="#854d0e">~30%</text>

          {/* Permanent Settlement: Bengal / Bihar / Odisha / Varanasi */}
          <path d="M188,144 L244,148 L242,202 L202,212 L186,182 Z" fill="#fca5a5" fillOpacity="0.82" stroke="#b91c1c" strokeWidth="1.4" />
          <text x="215" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7f1d1d">Zamindari</text>
          <text x="215" y="188" textAnchor="middle" fontSize="9" fill="#7f1d1d">~19%</text>

          {/* Ryotwari: Bombay / Madras / South / Assam */}
          <path d="M84,218 L184,226 L166,304 L132,360 L102,300 L82,254 Z" fill="#93c5fd" fillOpacity="0.82" stroke="#1e3a8a" strokeWidth="1.4" />
          <text x="130" y="274" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">Ryotwari</text>
          <text x="130" y="287" textAnchor="middle" fontSize="9.5" fill="#1e3a8a">~51%</text>
        </g>

        {/* Legend / Quick Table */}
        <g transform="translate(362,24)">
          <rect x="0" y="0" width="256" height="338" rx="6" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="256" height="28" rx="5" fill="#1e3a8a" />
          <text x="128" y="18" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
            Land Revenue Quick Key
          </text>

          <rect x="14" y="42" width="16" height="16" fill="#fca5a5" stroke="#b91c1c" />
          <text x="38" y="54" fontSize="11" fontWeight="700" fill="#7f1d1d">Permanent Settlement (19%)</text>
          <text x="38" y="70" fontSize="9.8" fill="#334155">• 1793 — Lord Cornwallis</text>
          <text x="38" y="84" fontSize="9.8" fill="#334155">• Owner: Zamindar (10/11 EIC, 1/11 Zam.)</text>
          <text x="38" y="98" fontSize="9.8" fill="#334155">• Sunset Law · Bengal, Bihar, Odisha</text>

          <line x1="14" y1="114" x2="242" y2="114" stroke="#e2e8f0" />
          <rect x="14" y="128" width="16" height="16" fill="#93c5fd" stroke="#1e3a8a" />
          <text x="38" y="140" fontSize="11" fontWeight="700" fill="#1e3a8a">Ryotwari System (51%)</text>
          <text x="38" y="156" fontSize="9.8" fill="#334155">• 1820 — Thomas Munro &amp; Capt. Read</text>
          <text x="38" y="170" fontSize="9.8" fill="#334155">• Direct settlement with Ryot (peasant)</text>
          <text x="38" y="184" fontSize="9.8" fill="#334155">• Madras, Bombay, Assam, Coorg</text>

          <line x1="14" y1="200" x2="242" y2="200" stroke="#e2e8f0" />
          <rect x="14" y="214" width="16" height="16" fill="#fef08a" stroke="#ca8a04" />
          <text x="38" y="226" fontSize="11" fontWeight="700" fill="#854d0e">Mahalwari System (30%)</text>
          <text x="38" y="242" fontSize="9.8" fill="#334155">• 1822 / 1833 — Holt Mackenzie &amp; Bentinck</text>
          <text x="38" y="256" fontSize="9.8" fill="#334155">• Village headman (Lambardar) pays</text>
          <text x="38" y="270" fontSize="9.8" fill="#334155">• Gangetic Valley, NW Prov., Punjab</text>

          <rect x="14" y="288" width="228" height="36" rx="4" fill="#dcfce7" stroke="#047857" />
          <text x="128" y="303" textAnchor="middle" fontSize="10" fontWeight="700" fill="#14532d">
            Mnemonic: Z – R – M = 19 – 51 – 30
          </text>
          <text x="128" y="317" textAnchor="middle" fontSize="9.4" fill="#14532d">
            (Largest share = Ryotwari, 51%!)
          </text>
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function PrincelyStatesStages() {
  const stages = [
    { step: "1", title: "Equality", years: "1740–1765", desc: "EIC equal to Indian powers", bg: "#dbeafe", c: "#1e3a8a" },
    { step: "2", title: "Ring Fence", years: "1765–1813", desc: "Buffer states (Hastings)", bg: "#fef9c3", c: "#854d0e" },
    { step: "3", title: "Sub. Isolation", years: "1813–1857", desc: "Paramountcy & Lapse", bg: "#fee2e2", c: "#b91c1c" },
    { step: "4", title: "Sub. Union", years: "1857–1935", desc: "Crown links; Chamber 1921", bg: "#dcfce7", c: "#14532d" },
    { step: "5", title: "Equal Fed.", years: "1935–1947", desc: "GoI Act 1935 proposal", bg: "#f3e8ff", c: "#6b21a8" },
  ];

  return (
    <HistoryFigureFrame
      title="Figure 5.1 · 5 Stages of British Policy Toward Princely States"
      caption="Mnemonic: E – R – SI – SU – EF (Equality → Ring Fence → Subordinate Isolation → Subordinate Union → Equal Federation)."
    >
      <svg viewBox="0 0 640 132" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Five stages of British policy toward princely states">
        {stages.map((s, i) => {
          const x = 8 + i * 126;
          return (
            <g key={s.step}>
              <rect x={x} y="16" width="114" height="100" rx="6" fill={s.bg} stroke={s.c} strokeWidth="1.8" />
              <circle cx={x + 57} cy="16" r="11" fill={s.c} />
              <text x={x + 57} y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                {s.step}
              </text>
              <text x={x + 57} y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={s.c}>
                {s.title}
              </text>
              <text x={x + 57} y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#172e6e">
                {s.years}
              </text>
              <line x1={x + 12} y1="74" x2={x + 102} y2="74" stroke={s.c} strokeOpacity="0.3" />
              <text x={x + 57} y="92" textAnchor="middle" fontSize="9.3" fill="#334155">
                {s.desc}
              </text>
              {i < 4 && (
                <polygon
                  points={`${x + 116},62 ${x + 124},66 ${x + 116},70`}
                  fill="#1e3a8a"
                />
              )}
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

function Revolt1857Map() {
  return (
    <HistoryFigureFrame
      title="Map 4 · Revolt of 1857: Key Centres & Leaders"
      caption="Major epicentres of the 1857 uprising with Indian leaders and British commanders who suppressed them."
    >
      <svg viewBox="0 0 640 400" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Map of Revolt of 1857 centres and leaders">
        <rect x="0" y="0" width="640" height="400" fill="#f8fafc" rx="6" />
        <g transform="translate(10,0)">
          <path d={INDIA_OUTLINE_PATH} fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
          {/* Core North India Revolt Belt */}
          <ellipse cx="166" cy="148" rx="66" ry="38" fill="#fee2e2" fillOpacity="0.6" stroke="#b91c1c" strokeWidth="1.2" strokeDasharray="4 2" />

          <MapPin x={132} y={118} label="Delhi" dx={-9} dy={-4} anchor="end" color="#b91c1c" sub="Bahadur Shah II" />
          <MapPin x={144} y={112} label="Meerut" dx={8} dy={-10} color="#1e3a8a" sub="10 May 1857" />
          <MapPin x={156} y={122} label="Bareilly" dx={8} dy={-2} color="#b91c1c" sub="Khan Bahadur" />
          <MapPin x={166} y={140} label="Lucknow" dx={10} dy={-4} color="#b91c1c" sub="Begum Hazrat" />
          <MapPin x={160} y={154} label="Kanpur" dx={-8} dy={10} anchor="end" color="#b91c1c" sub="Nana Saheb" />
          <MapPin x={182} y={152} label="Faizabad" dx={8} dy={4} color="#047857" sub="Ahmadullah" />
          <MapPin x={198} y={162} label="Arrah" dx={10} dy={8} color="#b91c1c" sub="Kunwar Singh" />
          <MapPin x={142} y={172} label="Jhansi" dx={-9} dy={10} anchor="end" color="#b91c1c" sub="Rani Lakshmibai" />
          <MapPin x={128} y={162} label="Gwalior" dx={-9} dy={-2} anchor="end" color="#ca8a04" sub="Tantia Tope" />

          <rect x="190" y="294" width="126" height="24" rx="3" fill="#fef9c3" stroke="#ca8a04" />
          <text x="253" y="310" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#854d0e">
            Mostly North &amp; Central India
          </text>
        </g>

        <g transform="translate(362,22)">
          <rect x="0" y="0" width="258" height="354" rx="6" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
          <rect x="0" y="0" width="258" height="28" rx="5" fill="#b91c1c" />
          <text x="129" y="18" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
            Centre → Leader → Suppressed By
          </text>

          {[
            ["Delhi", "Bahadur Shah II / Bakht Khan", "John Nicholson"],
            ["Kanpur", "Nana Saheb / Tantia Tope", "Colin Campbell"],
            ["Lucknow", "Begum Hazrat Mahal", "Colin Campbell"],
            ["Jhansi", "Rani Lakshmibai", "Hugh Rose"],
            ["Bareilly", "Khan Bahadur Khan", "Colin Campbell"],
            ["Arrah (Bihar)", "Kunwar Singh", "William Taylor"],
            ["Allahabad", "Liaquat Ali", "Col. Neill"],
            ["Faizabad", "Maulvi Ahmadullah", "Renard / Campbell"],
          ].map(([city, leader, brit], idx) => (
            <g key={city} transform={`translate(12, ${44 + idx * 36})`}>
              <text x="0" y="0" fontSize="10.2" fontWeight="700" fill="#b91c1c">{city}</text>
              <text x="0" y="13" fontSize="9.2" fill="#172e6e">{leader}</text>
              <text x="234" y="0" textAnchor="end" fontSize="8.8" fill="#475569">{brit}</text>
              {idx < 7 && <line x1="0" y1="22" x2="234" y2="22" stroke="#e2e8f0" />}
            </g>
          ))}
        </g>
      </svg>
    </HistoryFigureFrame>
  );
}

function ReformsMindMap({ lang = "en" }: { lang?: "en" | "bn" }) {
  const isBn = lang === "bn";
  const clusters = isBn
    ? [
        {
          num: "01",
          title: "হিন্দু সংস্কার (Hindu Reform)",
          items: [
            "ব্রাহ্মসমাজ (Brahmo Samaj, 1828) — রাজা রামমোহন রায়",
            "আর্য সমাজ (Arya Samaj, 1875) — দয়ানন্দ সরস্বতী",
            "প্রার্থনা সমাজ (Prarthana Samaj, 1867) — আত্মারাম পাণ্ডুরঙ্গ",
            "রামকৃষ্ণ মিশন (Ramakrishna Mission, 1897) — স্বামী বিবেকানন্দ",
          ],
        },
        {
          num: "02",
          title: "জাতিভেদ বিরোধী ও দক্ষিণ ভারত",
          items: [
            "সত্যশোধক সমাজ (Satyashodhak, 1873) — জ্যোতিরাও ফুলে",
            "জাস্টিস পার্টি (Justice Party, 1917) — টি. এম. নায়ার ও চেট্টি",
            "আত্মসম্মান আন্দোলন (Self-Respect, 1925) — পেরিয়ার",
            "SNDP আন্দোলন — শ্রী নারায়ণ গুরু",
          ],
        },
        {
          num: "03",
          title: "মুসলিম সংস্কার (Muslim Reform)",
          items: [
            "আলিগড় আন্দোলন (Aligarh Movement) — স্যার সৈয়দ আহমদ খান",
            "দেওবন্দ আন্দোলন (Deoband, 1866) — পুনরুজ্জীবনবাদী মাদ্রাসা",
            "ওয়াহাবি আন্দোলন (Wahabi Movement) — সৈয়দ আহমদ বেরেলভি",
            "ফরাজি আন্দোলন (Faraizi, বাংলা) — হাজি শরিয়তউল্লাহ",
          ],
        },
        {
          num: "04",
          title: "পারসি ও থিওসফিক্যাল",
          items: [
            "রহনুমাই মজদায়াসনান (1851) — দাদাভাই নওরোজি",
            "পত্রিকা: রাস্ট গোফতার (Rast Goftar — সত্যের কণ্ঠস্বর)",
            "থিওসফিক্যাল সোসাইটি (1875 NY / 1882 আদিয়ার)",
            "অ্যানি বেসান্ত — সেন্ট্রাল হিন্দু কলেজ (1898)",
          ],
        },
      ]
    : [
        {
          num: "01",
          title: "Hindu Reform",
          items: [
            "Brahmo Samaj (1828) — Raja Ram Mohan Roy",
            "Arya Samaj (1875) — Dayanand Saraswati",
            "Prarthana Samaj (1867) — Atmaram Pandurang",
            "Ramakrishna Mission (1897) — Swami Vivekananda",
          ],
        },
        {
          num: "02",
          title: "Anti-Caste & South",
          items: [
            "Satyashodhak Samaj (1873) — Jyotirao Phule",
            "Justice Party (1917) — T. M. Nair & Chetty",
            "Self-Respect Movement (1925) — Periyar",
            "SNDP Movement — Sri Narayana Guru",
          ],
        },
        {
          num: "03",
          title: "Muslim Reform",
          items: [
            "Aligarh Movement — Sir Syed Ahmad Khan",
            "Deoband (1866) — Revivalist seminary",
            "Wahabi Movement — Syed Ahmad Barelvi",
            "Faraizi Movement — Haji Shariatullah (Bengal)",
          ],
        },
        {
          num: "04",
          title: "Parsi & Theosophical",
          items: [
            "Rahnumai Mazdayasnan (1851) — Dadabhai Naoroji",
            "Paper: Rast Goftar (Voice of Truth)",
            "Theosophical Society (1875 NY / 1882 Adyar)",
            "Annie Besant — Central Hindu College (1898)",
          ],
        },
      ];

  return (
    <HistoryFigureFrame
      title={
        isBn
          ? "Figure 8.1 · সামাজিক-ধর্মীয় সংস্কার আন্দোলনের সংক্ষিপ্ত তালিকা"
          : "Figure 8.1 · Socio-Religious Reform Movements Overview"
      }
      caption={
        isBn
          ? "19 শতকের হিন্দু, জাতিভেদ বিরোধী, মুসলিম, পারসি ও থিওসফিক্যাল আন্দোলনগুলোর এক নজরে শ্রেণিবিন্যাস।"
          : "Quick cluster view of 19th-century Hindu, Anti-Caste, Muslim, Parsi, and Theosophical movements."
      }
    >
      <div
        className="grid grid-cols-1 border-t-2 border-[#1e3a8a] bg-white sm:grid-cols-2"
        style={
          isBn ? { fontFamily: "var(--font-bengali), sans-serif" } : undefined
        }
      >
        {clusters.map((cl, i) => (
          <div
            key={cl.title}
            className={`p-4 ${
              i % 2 === 0 ? "sm:border-r sm:border-[#e5e7eb]" : ""
            } ${i < 2 ? "border-b border-[#e5e7eb]" : i === 2 ? "border-b border-[#e5e7eb] sm:border-b-0" : ""}`}
          >
            <div className="mb-2.5 flex items-baseline gap-2 border-b border-[#e5e7eb] pb-1.5">
              <span className="text-[12px] font-bold tabular-nums text-[#b91c1c]">
                {cl.num}
              </span>
              <h4 className="text-[15px] font-bold tracking-[0.01em] text-[#1e3a8a]">
                {cl.title}
              </h4>
            </div>
            <ul className="space-y-1.5 text-[14px] leading-relaxed text-[#1f2937]">
              {cl.items.map((it) => (
                <li key={it} className="flex items-baseline gap-2">
                  <span className="text-[#94a3b8]" aria-hidden="true">
                    •
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </HistoryFigureFrame>
  );
}

function Timeline1857To1909() {
  const events = [
    { year: "1857–58", label: "Revolt & GoI Act 1858", sub: "Crown rule; Canning 1st Viceroy", color: "#b91c1c" },
    { year: "1861", label: "Indian Councils Act", sub: "Portfolio system; 3 Indians (1862)", color: "#1e3a8a" },
    { year: "1872", label: "Lord Mayo", sub: "1st Census (incomplete); assassinated", color: "#047857" },
    { year: "1878", label: "VPA & Arms Act", sub: "Lytton's Gagging Act (repealed 1882)", color: "#b91c1c" },
    { year: "1881–84", label: "Lord Ripon", sub: "1st Factory Act; Local Govt; Ilbert Bill", color: "#047857" },
    { year: "1885", label: "INC Founded", sub: "Bombay, W. C. Bonnerjee, A. O. Hume", color: "#1e3a8a" },
    { year: "1892–93", label: "1892 Act & Durand Line", sub: "Lansdowne; 2nd Factory Act (1891)", color: "#ca8a04" },
    { year: "1904", label: "Curzon's Acts", sub: "Univ., Official Secrets & Monuments", color: "#b91c1c" },
    { year: "1905–06", label: "Partition & League", sub: "Swadeshi; Muslim League (Dhaka)", color: "#b91c1c" },
    { year: "1907–09", label: "Surat & Morley-Minto", sub: "INC split; separate electorates (1909)", color: "#1e3a8a" },
  ];

  const rowH = 38;
  const startY = 28;
  const H = startY + events.length * rowH + 20;

  return (
    <HistoryFigureFrame
      title="Chronology 10.1 · Crown Rule to Morley–Minto (1857–1909)"
      caption="Clean vertical scan timeline linking Viceroys, reform acts, early nationalism, and Partition of Bengal."
    >
      <svg viewBox={`0 0 600 ${H}`} className="mx-auto block w-full max-w-[590px]" role="img" aria-label="Vertical timeline 1857 to 1909">
        <line x1="128" y1="20" x2="128" y2={H - 18} stroke="#1e3a8a" strokeWidth="2.5" strokeDasharray="4 2" />
        {events.map((e, i) => {
          const y = startY + i * rowH;
          return (
            <g key={e.year}>
              <rect x="14" y={y - 11} width="96" height="23" rx="4" fill={e.color} />
              <text x="62" y={y + 4} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
                {e.year}
              </text>
              <circle cx="128" cy={y + 1} r="5.5" fill="#ffffff" stroke={e.color} strokeWidth="2.5" />
              <line x1="134" y1={y + 1} x2="154" y2={y + 1} stroke={e.color} strokeWidth="1.6" />
              <rect x="154" y={y - 13} width="430" height="28" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <text x="166" y={y + 5} fontSize="11.2" fontWeight="700" fill="#172e6e">
                {e.label}
              </text>
              <text x="336" y={y + 5} fontSize="10" fill="#475569">
                {e.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

function RevolutionaryCentresMap({ lang = "en" }: { lang?: "en" | "bn" }) {
  const isBn = lang === "bn";
  const domestic = isBn
    ? [
        {
          title: "বাংলা — অনুশীলন ও যুগান্তর",
          accent: "border-l-[#b91c1c]",
          titleColor: "text-[#b91c1c]",
          lines: [
            "1902: পি. মিত্র, অরবিন্দ ও বারীন্দ্র ঘোষ",
            "1908: আলিপুর বোমা মামলা · ক্ষুদিরাম বসু ও প্রফুল্ল চাকী",
          ],
        },
        {
          title: "মহারাষ্ট্র — অভিনব ভারত",
          accent: "border-l-[#1e3a8a]",
          titleColor: "text-[#1e3a8a]",
          lines: [
            "1897: চাপেকার ভ্রাতৃদ্বয় (Rand) · 1899: মিত্র মেলা",
            "1904: ভি. ডি. সাভারকর · 1909: নাসিক (Jackson)",
          ],
        },
        {
          title: "পাঞ্জাব ও দিল্লি — পাগড়ি সামহাল জাট্টা",
          accent: "border-l-[#047857]",
          titleColor: "text-[#047857]",
          lines: [
            "অজিত সিং (ভারত মাতা সোসাইটি) · লালা লাজপত রায়",
            "1912: দিল্লি বোমা (হার্ডিঞ্জ) — রাসবিহারী বসু",
          ],
        },
      ]
    : [
        {
          title: "Bengal — Anushilan & Jugantar",
          accent: "border-l-[#b91c1c]",
          titleColor: "text-[#b91c1c]",
          lines: [
            "1902: P. Mitra, Aurobindo & Barindra Ghosh",
            "1908: Alipore Bomb Case · Khudiram Bose & Prafulla Chaki",
          ],
        },
        {
          title: "Maharashtra — Abhinav Bharat",
          accent: "border-l-[#1e3a8a]",
          titleColor: "text-[#1e3a8a]",
          lines: [
            "1897: Chapekar Bros (Rand) · 1899: Mitra Mela",
            "1904: V. D. Savarkar · 1909: Nasik (Jackson)",
          ],
        },
        {
          title: "Punjab & Delhi — Pagri Sambhal Jatta",
          accent: "border-l-[#047857]",
          titleColor: "text-[#047857]",
          lines: [
            "Ajit Singh (Bharat Mata Society) · Lala Lajpat Rai",
            "1912: Delhi Bomb (Hardinge) — Rash Behari Bose",
          ],
        },
      ];

  const overseas = isBn
    ? [
        {
          title: "লন্ডন (1905) — ইন্ডিয়া হাউস",
          accent: "border-l-[#b91c1c]",
          detail: "শ্যামজি কৃষ্ণ বর্মা · মদনলাল ধিংড়া",
        },
        {
          title: "প্যারিস ও জেনেভা — মাদাম কামা",
          accent: "border-l-[#1e3a8a]",
          detail: "স্টুটগার্ট 1907 পতাকা · বন্দে মাতরম পত্রিকা",
        },
        {
          title: "সান ফ্রান্সিসকো (1913) — গদর পার্টি",
          accent: "border-l-[#047857]",
          detail: "যুগান্তর আশ্রম · লালা হরদয়াল · সোহন সিং ভাকনা",
        },
        {
          title: "বার্লিন ও কাবুল (1915)",
          accent: "border-l-[#ca8a04]",
          detail: "জিমারম্যান পরিকল্পনা · রাজা মহেন্দ্র প্রতাপ সরকার",
        },
      ]
    : [
        {
          title: "London (1905) — India House",
          accent: "border-l-[#b91c1c]",
          detail: "Shyamji Krishna Varma · Madan Lal Dhingra",
        },
        {
          title: "Paris & Geneva — Madame Cama",
          accent: "border-l-[#1e3a8a]",
          detail: "Stuttgart 1907 Flag · Bande Mataram paper",
        },
        {
          title: "San Francisco (1913) — Ghadar",
          accent: "border-l-[#047857]",
          detail: "Yugantar Ashram · Lala Har Dayal · Sohan S. Bhakna",
        },
        {
          title: "Berlin & Kabul (1915)",
          accent: "border-l-[#ca8a04]",
          detail: "Zimmerman Plan · Raja Mahendra Pratap Govt",
        },
      ];

  return (
    <HistoryFigureFrame
      title={
        isBn
          ? "মানচিত্র 5 · বিপ্লবী কেন্দ্রসমূহ — প্রথম পর্যায় ও গদর নেটওয়ার্ক (1897–1918)"
          : "Map 5 · Revolutionary Centres — Phase I & Ghadar Network (1897–1918)"
      }
      caption={
        isBn
          ? "বাংলা, মহারাষ্ট্র ও পাঞ্জাবের গুপ্ত সমিতি এবং লন্ডন, প্যারিস, সান ফ্রান্সিসকো ও বার্লিনের প্রবাসী কেন্দ্রসমূহ।"
          : "Domestic secret societies across Maharashtra, Bengal, and Punjab paired with diaspora hubs in London, Paris, San Francisco, and Berlin."
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-md border border-[#bfdbfe] bg-[#f8fafc] p-3.5">
          <div className="mb-3 border-b-2 border-[#1e3a8a] pb-1.5 text-center text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
            {isBn ? "দেশীয় কেন্দ্র (ভারত)" : "Domestic Centres (India)"}
          </div>
          <div className="flex flex-col gap-2.5">
            {domestic.map((item) => (
              <div
                key={item.title}
                className={`rounded border border-slate-200 border-l-4 ${item.accent} bg-white px-3 py-2.5`}
              >
                <div className={`text-[13.5px] font-bold ${item.titleColor}`}>{item.title}</div>
                {item.lines.map((line) => (
                  <div key={line} className="mt-0.5 text-[12.5px] leading-snug text-slate-700">
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-[#fecaca] bg-[#fffafa] p-3.5">
          <div className="mb-3 border-b-2 border-[#b91c1c] pb-1.5 text-center text-xs font-bold uppercase tracking-wider text-[#991b1b]">
            {isBn ? "প্রবাসী কেন্দ্র (বিদেশ)" : "Overseas Hubs (Abroad)"}
          </div>
          <div className="flex flex-col gap-2.5">
            {overseas.map((item) => (
              <div
                key={item.title}
                className={`rounded border border-slate-200 border-l-4 ${item.accent} bg-white px-3 py-2`}
              >
                <div className="text-[13.5px] font-bold text-[#172e6e]">{item.title}</div>
                <div className="mt-0.5 text-[12.5px] leading-snug text-slate-700">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </HistoryFigureFrame>
  );
}

function GandhiEarlySatyagrahasMatrix({ lang = "en" }: { lang?: "en" | "bn" }) {
  const isBn = lang === "bn";
  const cols = isBn
    ? [
        {
          badge: "C · 1917 · চম্পারণ",
          title: "চম্পারণ (বিহার)",
          type: "১ম আইন অমান্য",
          issue: "তিনকাঠিয়া প্রথা (3/20 জমিতে নীল চাষ)",
          leader: "রাজকুমার শুক্লা গান্ধীজিকে আমন্ত্রণ জানান",
          result: "25% অর্থ ফেরত; তিনকাঠিয়া বাতিল",
          headerBg: "bg-[#1e3a8a]",
          border: "border-[#1e3a8a]",
          resultText: "text-[#1e3a8a]",
        },
        {
          badge: "A · 1918 · আমেদাবাদ",
          title: "আমেদাবাদ মিল ধর্মঘট",
          type: "১ম অনশন ধর্মঘট",
          issue: "প্লেগ বোনাস বিরোধ (দাবি 35% বনাম 20%)",
          leader: "অনসূয়া সারাভাই",
          result: "35% মজুরি বৃদ্ধি মঞ্জুর",
          headerBg: "bg-[#b91c1c]",
          border: "border-[#b91c1c]",
          resultText: "text-[#b91c1c]",
        },
        {
          badge: "K · 1918 · খেদা",
          title: "খেদা (গুজরাট)",
          type: "১ম অসহযোগ",
          issue: "ফসল নষ্ট (<25% ফলন), তবু পূর্ণ কর দাবি",
          leader: "সর্দার প্যাটেল ও ইন্দুলাল যাগনিক",
          result: "দরিদ্র কৃষকদের কর স্থগিত",
          headerBg: "bg-[#047857]",
          border: "border-[#047857]",
          resultText: "text-[#047857]",
        },
      ]
    : [
        {
          badge: "C · 1917 · Champaran",
          title: "Champaran (Bihar)",
          type: "1st Civil Disobedience",
          issue: "Tinkathia (3/20 land indigo)",
          leader: "Rajkumar Shukla invited Gandhi",
          result: "25% refund; Tinkathia ended",
          headerBg: "bg-[#1e3a8a]",
          border: "border-[#1e3a8a]",
          resultText: "text-[#1e3a8a]",
        },
        {
          badge: "A · 1918 · Ahmedabad",
          title: "Ahmedabad Mill Strike",
          type: "1st Hunger Strike",
          issue: "Plague bonus dispute (35% vs 20%)",
          leader: "Anasuya Sarabhai",
          result: "35% wage hike granted",
          headerBg: "bg-[#b91c1c]",
          border: "border-[#b91c1c]",
          resultText: "text-[#b91c1c]",
        },
        {
          badge: "K · 1918 · Kheda",
          title: "Kheda (Gujarat)",
          type: "1st Non-Cooperation",
          issue: "Crop failure (<25% yield), full tax",
          leader: "Sardar Patel & Indulal Yagnik",
          result: "Tax suspended for needy peasants",
          headerBg: "bg-[#047857]",
          border: "border-[#047857]",
          resultText: "text-[#047857]",
        },
      ];

  return (
    <HistoryFigureFrame
      title={
        isBn
          ? "চিত্র 14.1 · গান্ধীজির প্রাথমিক সত্যাগ্রহ: C – A – K ট্রিক"
          : "Figure 14.1 · Early Gandhian Satyagrahas: C – A – K Trick"
      }
      caption={
        isBn
          ? "ভারতে গান্ধীজির প্রথম তিনটি ঐতিহাসিক আন্দোলন — মনে রাখুন 'CAKE': চম্পারণ (1917), আমেদাবাদ (1918), খেদা (1918)।"
          : "Sequence of Gandhi's first three landmark struggles in India — remember 'CAKE': Champaran (1917), Ahmedabad (1918), Kheda (1918)."
      }
    >
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {cols.map((c) => (
          <div
            key={c.badge}
            className={`flex flex-col overflow-hidden rounded-md border ${c.border} bg-white`}
          >
            <div className={`${c.headerBg} px-3 py-2 text-center text-[13px] font-bold text-white`}>
              {c.badge}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-3.5">
              <div className="text-[14px] font-bold text-[#172e6e]">{c.title}</div>
              <div className="rounded border border-amber-400 bg-amber-50 px-2.5 py-1 text-center text-[12.5px] font-bold text-amber-900">
                {c.type}
              </div>
              <div className="text-[12.5px] leading-snug text-slate-700">
                <span className="font-bold text-slate-800">{isBn ? "কারণ: " : "Issue: "}</span>
                {c.issue}
              </div>
              <div className="text-[12.5px] leading-snug text-slate-700">
                <span className="font-bold text-slate-800">{isBn ? "মূল সহযোগী: " : "Key Ally: "}</span>
                {c.leader}
              </div>
              <div className={`mt-auto border-t border-slate-100 pt-2 text-[12.5px] font-bold ${c.resultText}`}>
                ✓ {c.result}
              </div>
            </div>
          </div>
        ))}
      </div>
    </HistoryFigureFrame>
  );
}

function Timeline1909To1927() {
  const events = [
    { year: "1909", label: "Morley–Minto Reforms", sub: "Separate electorates for Muslims; S. P. Sinha", color: "#1e3a8a" },
    { year: "1911", label: "Delhi Durbar", sub: "Bengal annulled; capital → Delhi (George V)", color: "#b91c1c" },
    { year: "1913–14", label: "Ghadar & Komagata Maru", sub: "Har Dayal (SF); Budge Budge tragedy", color: "#047857" },
    { year: "1916", label: "Home Rule & Lucknow Pact", sub: "Tilak + Besant; INC–League + reunion", color: "#1e3a8a" },
    { year: "1917–18", label: "C – A – K Satyagrahas", sub: "Champaran, Ahmedabad, Kheda", color: "#047857" },
    { year: "1919", label: "Rowlatt, Jallianwala & Act", sub: "13 Apr tragedy; Hunter Comm.; Dyarchy", color: "#b91c1c" },
    { year: "1920–22", label: "NCM & Khilafat", sub: "Ali Bros + Gandhi; boycott & constructive work", color: "#ca8a04" },
    { year: "Feb 1922", label: "Chauri Chaura", sub: "Gorakhpur violence → Bardoli suspension", color: "#b91c1c" },
    { year: "1923–25", label: "Swaraj Party & Kakori", sub: "C. R. Das & Motilal Nehru; HRA (1924)", color: "#1e3a8a" },
  ];
  const rowH = 38;
  const startY = 28;
  const H = startY + events.length * rowH + 20;

  return (
    <HistoryFigureFrame
      title="Chronology 15.1 · Morley–Minto to Swarajists (1909–1927)"
      caption="Vertical revision timeline connecting separate electorates, revolutionary hubs, Gandhian mass politics, and council entry."
    >
      <svg viewBox={`0 0 600 ${H}`} className="mx-auto block w-full max-w-[590px]" role="img" aria-label="Vertical timeline 1909 to 1927">
        <line x1="128" y1="20" x2="128" y2={H - 18} stroke="#1e3a8a" strokeWidth="2.5" strokeDasharray="4 2" />
        {events.map((e, i) => {
          const y = startY + i * rowH;
          return (
            <g key={e.year}>
              <rect x="14" y={y - 11} width="96" height="23" rx="4" fill={e.color} />
              <text x="62" y={y + 4} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
                {e.year}
              </text>
              <circle cx="128" cy={y + 1} r="5.5" fill="#ffffff" stroke={e.color} strokeWidth="2.5" />
              <line x1="134" y1={y + 1} x2="154" y2={y + 1} stroke={e.color} strokeWidth="1.6" />
              <rect x="154" y={y - 13} width="430" height="28" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <text x="166" y={y + 5} fontSize="11" fontWeight="700" fill="#172e6e">
                {e.label}
              </text>
              <text x="342" y={y + 5} fontSize="9.8" fill="#475569">
                {e.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

function RtcAndPactsMatrix({ lang = "en" }: { lang?: "en" | "bn" }) {
  const isBn = lang === "bn";
  const cols = isBn
    ? [
        {
          title: "১ম গোলটেবিল বৈঠক (Nov 1930–Jan 1931)",
          inc: "INC বয়কট করে",
          note: "Dr. B. R. Ambedkar, জিন্না, তেজবাহাদুর সপ্রু ও দেশীয় রাজন্যবর্গ যোগ দেন।",
          headerBg: "bg-[#b91c1c]",
          border: "border-[#b91c1c]",
        },
        {
          title: "২য় গোলটেবিল বৈঠক (Sep–Dec 1931)",
          inc: "গান্ধীজি যোগ দেন (একমাত্র INC)",
          note: "Gandhi–Irwin Pact (5 Mar 1931)-এর পর অনুষ্ঠিত; সংখ্যালঘু প্রশ্নে অচলাবস্থা তৈরি হয়।",
          headerBg: "bg-[#1e3a8a]",
          border: "border-[#1e3a8a]",
        },
        {
          title: "৩য় গোলটেবিল বৈঠক (Nov–Dec 1932)",
          inc: "INC পুনরায় বয়কট করে",
          note: "এর ভিত্তিতেই White Paper (1933) ও পরে GoI Act, 1935 প্রণীত হয়।",
          headerBg: "bg-[#047857]",
          border: "border-[#047857]",
        },
      ]
    : [
        {
          title: "1st RTC (Nov 1930–Jan 1931)",
          inc: "INC Boycotted",
          note: "Dr. B. R. Ambedkar, Jinnah, Tej Bahadur Sapru & Princely States attended.",
          headerBg: "bg-[#b91c1c]",
          border: "border-[#b91c1c]",
        },
        {
          title: "2nd RTC (Sep–Dec 1931)",
          inc: "Gandhi Attended (Sole INC)",
          note: "After Gandhi–Irwin Pact (5 Mar 1931); deadlocked over minority separate electorates.",
          headerBg: "bg-[#1e3a8a]",
          border: "border-[#1e3a8a]",
        },
        {
          title: "3rd RTC (Nov–Dec 1932)",
          inc: "INC Boycotted Again",
          note: "Led directly to the White Paper (1933) and the Government of India Act, 1935.",
          headerBg: "bg-[#047857]",
          border: "border-[#047857]",
        },
      ];

  return (
    <HistoryFigureFrame
      title={
        isBn
          ? "চিত্র 18.1 · তিনটি গোলটেবিল বৈঠক (লন্ডন, 1930–1932)"
          : "Figure 18.1 · Three Round Table Conferences (London, 1930–1932)"
      }
      caption={
        isBn
          ? "Dr. B. R. Ambedkar ও তেজবাহাদুর সপ্রু তিনটি বৈঠকেই যোগ দেন; মহাত্মা গান্ধী কেবল ২য় বৈঠকে (1931) যোগ দেন।"
          : "Dr. B. R. Ambedkar & Tej Bahadur Sapru attended ALL THREE conferences; Mahatma Gandhi attended ONLY the Second RTC (1931)."
      }
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {cols.map((c) => (
            <div
              key={c.title}
              className={`flex flex-col overflow-hidden rounded-md border ${c.border} bg-white`}
            >
              <div className={`${c.headerBg} px-3 py-2 text-center text-[12.5px] font-bold text-white`}>
                {c.title}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-3">
                <div className="rounded border border-amber-400 bg-amber-50 px-2.5 py-1 text-center text-[12px] font-bold text-amber-900">
                  {c.inc}
                </div>
                <p className="m-0 text-[12.5px] leading-snug text-slate-700">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded border border-[#93c5fd] bg-[#eff6ff] px-3 py-2 text-center text-[12.5px] font-bold text-[#172e6e]">
          {isBn
            ? "Aug 1932: Communal Award (Ramsay MacDonald) → 24 Sep 1932: Poona Pact (যৌথ নির্বাচন + 148 সংরক্ষিত আসন)"
            : "Aug 1932: Communal Award (Ramsay MacDonald) → 24 Sep 1932: Poona Pact (Joint Electorate + 148 Reserved Seats)"}
        </div>
      </div>
    </HistoryFigureFrame>
  );
}

function InaCampaignFlow() {
  const steps = [
    { top: "1941", label: "Great Escape", sub: "Calcutta → Berlin", color: "#1e3a8a" },
    { top: "1942–43", label: "Singapore", sub: "INA Reorg (Bose)", color: "#b91c1c" },
    { top: "Oct 1943", label: "Azad Hind Govt", sub: "Rani Jhansi Regt", color: "#047857" },
    { top: "1944", label: "Imphal & Kohima", sub: "Andaman: Shaheed", color: "#ca8a04" },
    { top: "1945", label: "Red Fort Trials", sub: "Sehgal, Dhillon, Shah Nawaz", color: "#b91c1c" },
  ];
  return (
    <HistoryFigureFrame
      title="Figure 20.1 · Subhas Chandra Bose & INA Campaign Arc (1941–1945)"
      caption="Originally raised by Capt. Mohan Singh (1942), revitalised by Netaji in Singapore (1943), culminating in the Red Fort Trials (1945)."
    >
      <svg viewBox="0 0 640 120" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="INA campaign flow">
        {steps.map((s, i) => {
          const x = 10 + i * 126;
          return (
            <g key={s.top}>
              <rect x={x} y="16" width="114" height="84" rx="7" fill="#ffffff" stroke={s.color} strokeWidth="1.5" />
              <rect x={x} y="16" width="114" height="24" rx="7" fill={s.color} />
              <rect x={x} y="30" width="114" height="10" fill={s.color} />
              <text x={x + 57} y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">{s.top}</text>
              <text x={x + 57} y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#172e6e">{s.label}</text>
              <text x={x + 57} y="80" textAnchor="middle" fontSize="8.8" fill="#475569">{s.sub}</text>
              {i < steps.length - 1 && (
                <text x={x + 120} y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b91c1c">→</text>
              )}
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

function TitleEvolutionLadder() {
  const tiers = [
    { act: "Before 1773", title: "Governor of Bengal", holder: "1st: Robert Clive", color: "#475569" },
    { act: "Regulating Act 1773", title: "Governor-General of Bengal", holder: "1st: Warren Hastings", color: "#1e3a8a" },
    { act: "Charter Act 1833", title: "Governor-General of India", holder: "1st: Lord William Bentinck", color: "#047857" },
    { act: "GoI Act 1858", title: "Viceroy of India", holder: "1st: Lord Canning", color: "#b91c1c" },
    { act: "Independence 1947", title: "Free India's GG", holder: "Mountbatten → C. Rajagopalachari (1st Indian)", color: "#ca8a04" },
  ];
  return (
    <HistoryFigureFrame
      title="Figure 22.1 · Evolution of the Top Executive Title (1757–1950)"
      caption="The single most tested Governor-General / Viceroy sequence across SSC, RRB, UPSC, and State PSC exams."
    >
      <svg viewBox="0 0 600 220" className="mx-auto block w-full max-w-[590px]" role="img" aria-label="Evolution of Governor General and Viceroy titles">
        <line x1="142" y1="20" x2="142" y2="198" stroke="#1e3a8a" strokeWidth="2.5" />
        {tiers.map((t, i) => {
          const y = 26 + i * 40;
          return (
            <g key={t.act}>
              <rect x="12" y={y - 11} width="118" height="24" rx="4" fill={t.color} />
              <text x="71" y={y + 5} textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#ffffff">{t.act}</text>
              <circle cx="142" cy={y + 1} r="5" fill="#ffffff" stroke={t.color} strokeWidth="2.5" />
              <rect x="160" y={y - 13} width="426" height="29" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <text x="172" y={y + 5} fontSize="10.8" fontWeight="700" fill="#172e6e">{t.title}</text>
              <text x="350" y={y + 5} fontSize="9.8" fill="#475569">{t.holder}</text>
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

function Timeline1927To1947() {
  const events = [
    { year: "1927–28", label: "Simon & Nehru Report", sub: "All-white comm.; Dominion Status draft", color: "#1e3a8a" },
    { year: "Dec 1929", label: "Lahore INC Session", sub: "Purna Swaraj; 26 Jan 1930 pledge", color: "#b91c1c" },
    { year: "1930–31", label: "Dandi March & G–I Pact", sub: "Salt Satyagraha; 2nd RTC (Gandhi)", color: "#047857" },
    { year: "1932", label: "Communal Award & Poona", sub: "Joint electorate; 148 reserved seats", color: "#ca8a04" },
    { year: "1935–37", label: "GoI Act & Elections", sub: "Provincial Autonomy; INC in 8 provs", color: "#1e3a8a" },
    { year: "1939–40", label: "Forward Bloc & Aug Offer", sub: "Tripuri split; Individual Satyagraha", color: "#b91c1c" },
    { year: "1942", label: "Cripps & Quit India", sub: "8 Aug Gowalia Tank; 'Do or Die'", color: "#b91c1c" },
    { year: "1943–45", label: "INA & Wavell Plan", sub: "Azad Hind Govt; Simla Conf.; INA trials", color: "#047857" },
    { year: "1946", label: "RIN, Cabinet Miss. & DAD", sub: "Interim Govt; Direct Action Day", color: "#ca8a04" },
    { year: "1947", label: "Mountbatten & Freedom", sub: "June 3 Plan → 15 Aug 1947 Act", color: "#1e3a8a" },
  ];
  const rowH = 36;
  const startY = 26;
  const H = startY + events.length * rowH + 18;

  return (
    <HistoryFigureFrame
      title="Chronology 21.1 · Road to Independence (1927–1947)"
      caption="Complete high-yield vertical timeline spanning Simon Commission to Indian Independence."
    >
      <svg viewBox={`0 0 600 ${H}`} className="mx-auto block w-full max-w-[590px]" role="img" aria-label="Vertical timeline 1927 to 1947">
        <line x1="128" y1="18" x2="128" y2={H - 16} stroke="#b91c1c" strokeWidth="2.5" strokeDasharray="4 2" />
        {events.map((e, i) => {
          const y = startY + i * rowH;
          return (
            <g key={e.year}>
              <rect x="14" y={y - 11} width="96" height="22" rx="4" fill={e.color} />
              <text x="62" y={y + 4} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#ffffff">{e.year}</text>
              <circle cx="128" cy={y + 1} r="5" fill="#ffffff" stroke={e.color} strokeWidth="2.5" />
              <line x1="133" y1={y + 1} x2="152" y2={y + 1} stroke={e.color} strokeWidth="1.5" />
              <rect x="152" y={y - 12} width="432" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <text x="164" y={y + 5} fontSize="10.6" fontWeight="700" fill="#172e6e">{e.label}</text>
              <text x="342" y={y + 5} fontSize="9.6" fill="#475569">{e.sub}</text>
            </g>
          );
        })}
      </svg>
    </HistoryFigureFrame>
  );
}

export function renderHistoryVisual(
  id: string,
  lang: "en" | "bn" = "en"
): ReactNode | null {
  switch (id) {
    case "history-european-chronology":
      return <EuropeanChronology />;
    case "history-map-european-factories":
      return <EuropeanFactoriesMap />;
    case "history-map-carnatic-bengal":
      return <CarnaticBengalMap />;
    case "history-carnatic-wars-matrix":
      return <CarnaticWarsMatrix />;
    case "history-dual-system-flow":
      return <DualSystemBengalFlow />;
    case "history-map-anglo-mysore":
      return <AngloMysoreMap />;
    case "history-map-anglo-maratha":
      return <AngloMarathaMap />;
    case "history-map-anglo-burma":
      return <AngloBurmaMap />;
    case "history-map-afghan-sikh":
      return <AfghanSikhMap />;
    case "history-map-expansion":
      return <ExpansionMap />;
    case "history-timeline-1740-1856":
      return <Timeline1740To1856 />;
    case "history-settlement-pyramids":
      return <SettlementPyramids lang={lang} />;
    case "history-map-land-revenue":
      return <LandRevenueMap />;
    case "history-princely-states-stages":
      return <PrincelyStatesStages />;
    case "history-map-1857-revolt":
      return <Revolt1857Map />;
    case "history-reforms-matrix":
      return <ReformsMindMap lang={lang} />;
    case "history-timeline-1857-1909":
      return <Timeline1857To1909 />;
    case "history-map-revolutionary-centres":
      return <RevolutionaryCentresMap lang={lang} />;
    case "history-gandhi-early-satyagrahas":
      return <GandhiEarlySatyagrahasMatrix lang={lang} />;
    case "history-timeline-1909-1927":
      return <Timeline1909To1927 />;
    case "history-rtc-and-pacts-matrix":
      return <RtcAndPactsMatrix lang={lang} />;
    case "history-ina-campaign-map":
      return <InaCampaignFlow />;
    case "history-title-evolution-ladder":
      return <TitleEvolutionLadder />;
    case "history-timeline-1927-1947":
      return <Timeline1927To1947 />;
    default:
      return null;
  }
}
