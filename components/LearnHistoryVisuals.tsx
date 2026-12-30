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
      battle: "Siege of Arcot (Clive, 1751)",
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
      title="Figure 1.1 · Anglo-French Carnatic Wars Ladder (1740–1763)"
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
    { year: "1740–48", label: "1st Carnatic War", sub: "Treaty of Aix-la-Chapelle (1748)", color: "#1e3a8a" },
    { year: "1757", label: "Battle of Plassey", sub: "Clive defeats Siraj-ud-Daulah", color: "#b91c1c" },
    { year: "1760", label: "Battle of Wandiwash", sub: "Eyre Coote defeats Lally (French end)", color: "#b91c1c" },
    { year: "1764–65", label: "Buxar & Allahabad", sub: "Diwani rights + Dual System of Bengal", color: "#047857" },
    { year: "1773", label: "Regulating Act", sub: "1st GG Bengal (Hastings) + SC Calcutta", color: "#1e3a8a" },
    { year: "1784", label: "Pitt's India Act", sub: "Board of Control (Double Government)", color: "#1e3a8a" },
    { year: "1793", label: "Permanent Settlement", sub: "Cornwallis — Zamindari (Sunset Law)", color: "#ca8a04" },
    { year: "1798–99", label: "Wellesley Expansion", sub: "Subsidiary Alliance; Tipu killed (1799)", color: "#b91c1c" },
    { year: "1813–33", label: "Charter Acts", sub: "₹1L education; Bentinck 1st GG India", color: "#047857" },
    { year: "1848–56", label: "Dalhousie Era", sub: "Lapse, Railways (1853), Wood's (1854)", color: "#b91c1c" },
  ];

  const rowH = 40;
  const startY = 30;
  const H = startY + events.length * rowH + 22;

  return (
    <HistoryFigureFrame
      title="Chronology 4.1 · Expansion & Constitutional Acts (1740–1856)"
      caption="Vertical scan-friendly chronology covering major battles, treaties, annexations, and Company Acts before 1857."
    >
      <svg viewBox={`0 0 600 ${H}`} className="mx-auto block w-full max-w-[590px]" role="img" aria-label="Vertical timeline 1740 to 1856">
        <line x1="128" y1="20" x2="128" y2={H - 18} stroke="#1e3a8a" strokeWidth="2.5" strokeDasharray="4 2" />
        {events.map((e, i) => {
          const y = startY + i * rowH;
          return (
            <g key={e.year}>
              <rect x="14" y={y - 11} width="96" height="24" rx="4" fill={e.color} />
              <text x="62" y={y + 5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                {e.year}
              </text>
              <circle cx="128" cy={y + 1} r="5.5" fill="#ffffff" stroke={e.color} strokeWidth="2.5" />
              <line x1="134" y1={y + 1} x2="154" y2={y + 1} stroke={e.color} strokeWidth="1.6" />
              <rect x="154" y={y - 14} width="430" height="30" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <text x="166" y={y + 5} fontSize="11.5" fontWeight="700" fill="#172e6e">
                {e.label}
              </text>
              <text x="330" y={y + 5} fontSize="10.2" fill="#475569">
                {e.sub}
              </text>
            </g>
          );
        })}
      </svg>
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

function ReformsMindMap() {
  const clusters = [
    {
      title: "Hindu Reform",
      bg: "#fef9c3",
      c: "#854d0e",
      items: ["Brahmo Samaj (1828) — Raja Ram Mohan Roy", "Arya Samaj (1875) — Dayanand Saraswati", "Prarthana Samaj (1867) — Atmaram Pandurang", "Ramakrishna Mission (1897) — Vivekananda"],
    },
    {
      title: "Anti-Caste & South",
      bg: "#dcfce7",
      c: "#14532d",
      items: ["Satyashodhak (1873) — Jyotirao Phule", "Justice Party (1917) — T. M. Nair & Chetty", "Self-Respect (1925) — Periyar", "SNDP — Sri Narayana Guru"],
    },
    {
      title: "Muslim Reform",
      bg: "#dbeafe",
      c: "#1e3a8a",
      items: ["Aligarh Movement — Sir Syed Ahmad Khan", "Deoband (1866) — Revivalist seminary", "Wahabi Movement — Syed Ahmad Barelvi", "Faraizi — Haji Shariatullah (Bengal)"],
    },
    {
      title: "Parsi & Theosophical",
      bg: "#fce7f3",
      c: "#9d174d",
      items: ["Rahnumai Mazdayasnan (1851) — Naoroji", "Paper: Rast Goftar (Voice of Truth)", "Theosophical (1875 NY / 1882 Adyar)", "Annie Besant — Central Hindu College (1898)"],
    },
  ];

  return (
    <HistoryFigureFrame
      title="Figure 7.1 · Socio-Religious Reform Movements Mind Map"
      caption="Quick cluster view of 19th-century Hindu, Anti-Caste, Muslim, Parsi, and Theosophical movements."
    >
      <svg viewBox="0 0 640 288" className="mx-auto block w-full max-w-[620px]" role="img" aria-label="Socio-Religious Reform Movements Mind Map">
        {clusters.map((cl, i) => {
          const x = (i % 2) * 316 + 10;
          const y = Math.floor(i / 2) * 140 + 10;
          return (
            <g key={cl.title}>
              <rect x={x} y={y} width="302" height="126" rx="6" fill={cl.bg} stroke={cl.c} strokeWidth="1.8" />
              <rect x={x} y={y} width="302" height="26" rx="5" fill={cl.c} />
              <text x={x + 151} y={y + 17} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                {cl.title}
              </text>
              {cl.items.map((it, j) => (
                <text key={j} x={x + 12} y={y + 48 + j * 21} fontSize="10.2" fontWeight="600" fill="#172e6e">
                  • {it}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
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

export function renderHistoryVisual(id: string): ReactNode | null {
  switch (id) {
    case "history-map-carnatic-bengal":
      return <CarnaticBengalMap />;
    case "history-carnatic-wars-matrix":
      return <CarnaticWarsMatrix />;
    case "history-dual-system-flow":
      return <DualSystemBengalFlow />;
    case "history-map-expansion":
      return <ExpansionMap />;
    case "history-timeline-1740-1856":
      return <Timeline1740To1856 />;
    case "history-map-land-revenue":
      return <LandRevenueMap />;
    case "history-princely-states-stages":
      return <PrincelyStatesStages />;
    case "history-map-1857-revolt":
      return <Revolt1857Map />;
    case "history-reforms-matrix":
      return <ReformsMindMap />;
    case "history-timeline-1857-1909":
      return <Timeline1857To1909 />;
    default:
      return null;
  }
}
