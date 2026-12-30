import type { ReactNode } from "react";

function PolityPlateFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-7 border-y border-[#e5e7eb] bg-white py-5">
      <div className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#374151]">
        {title}
      </div>
      <div className="overflow-x-auto">{children}</div>
      {caption && (
        <figcaption className="mt-3 text-[12px] leading-relaxed text-[#6b7280]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** 1. Editorial Reference Art: Constituent Assembly + Historical Timeline */
function PolityAssemblyArt() {
  return (
    <PolityPlateFrame
      title="Reference Plate · The Constituent Assembly Hall (1946–1949)"
      caption="An ink-and-paper architectural sketch of the semicircular Central Hall where 299 delegates debated every Article for 2 years, 11 months, and 18 days."
    >
      <svg viewBox="0 0 720 260" className="mx-auto h-auto w-full max-w-[700px]" role="img" aria-label="Architectural sketch of the semicircular Constituent Assembly hall">
        <rect x="0" y="0" width="720" height="260" fill="#fafaf8" />
        {/* Clerestory arched windows */}
        {[90, 190, 290, 390, 490, 590].map((x) => (
          <g key={x}>
            <path d={`M${x} 95 V50 A22 22 0 0 1 ${x + 44} 50 V95 Z`} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.4" />
            <line x1={x + 22} y1="28" x2={x + 22} y2="95" stroke="#93c5fd" strokeWidth="1" />
          </g>
        ))}
        {/* Sunbeams */}
        <polygon points="112,48 160,210 215,210 134,48" fill="#1e3a8a" fillOpacity="0.035" />
        <polygon points="412,48 450,210 510,210 434,48" fill="#b91c1c" fillOpacity="0.03" />
        {/* Pillars */}
        {[60, 162, 262, 362, 462, 562, 658].map((x) => (
          <rect key={x} x={x} y="18" width="12" height="106" fill="#e5e7eb" stroke="#111827" strokeWidth="1.2" />
        ))}
        <line x1="20" y1="18" x2="700" y2="18" stroke="#111827" strokeWidth="2.2" />
        <line x1="20" y1="124" x2="700" y2="124" stroke="#b91c1c" strokeWidth="1.8" />
        {/* Presiding Chair */}
        <rect x="330" y="132" width="60" height="24" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <rect x="348" y="114" width="24" height="18" fill="#b91c1c" fillOpacity="0.16" stroke="#b91c1c" strokeWidth="1.4" />
        {/* Concentric semicircular delegate benches */}
        <path d="M190 190 A175 68 0 0 1 530 190" fill="none" stroke="#1e3a8a" strokeWidth="10" strokeOpacity="0.14" />
        <path d="M190 190 A175 68 0 0 1 530 190" fill="none" stroke="#111827" strokeWidth="1.8" />
        <path d="M120 220 A250 96 0 0 1 600 220" fill="none" stroke="#1e3a8a" strokeWidth="12" strokeOpacity="0.12" />
        <path d="M120 220 A250 96 0 0 1 600 220" fill="none" stroke="#111827" strokeWidth="1.8" />
        <path d="M55 248 A318 118 0 0 1 665 248" fill="none" stroke="#b91c1c" strokeWidth="10" strokeOpacity="0.12" />
        <path d="M55 248 A318 118 0 0 1 665 248" fill="none" stroke="#111827" strokeWidth="1.6" />
        {/* Subtle delegate silhouettes */}
        {[215, 255, 295, 360, 425, 465, 505].map((cx) => (
          <circle key={`r1-${cx}`} cx={cx} cy="176" r="4.5" fill="#1e3a8a" />
        ))}
        {[155, 200, 245, 290, 335, 385, 430, 475, 520, 565].map((cx) => (
          <circle key={`r2-${cx}`} cx={cx} cy="206" r="4.5" fill="#374151" />
        ))}
        <text x="360" y="248" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="#6b7280">
          9 DEC 1946 (FIRST SITTING)  ·  26 NOV 1949 (ADOPTED)  ·  26 JAN 1950 (COMMENCED)
        </text>
      </svg>
    </PolityPlateFrame>
  );
}

function PolityTimeline1773To1950() {
  const milestones = [
    { year: "1773", label: "Regulating Act", sub: "First Parliamentary control · Gov.-Gen. of Bengal (Warren Hastings)" },
    { year: "1833", label: "Charter Act", sub: "Peak centralisation · Gov.-Gen. of India (Lord William Bentinck)" },
    { year: "1858", label: "Government of India Act", sub: "Direct Crown rule · First Viceroy (Lord Canning)" },
    { year: "1909", label: "Morley–Minto Reforms", sub: "Separate electorates for Muslims · Indian in Executive Council" },
    { year: "1919", label: "Montagu–Chelmsford Reforms", sub: "Provincial Dyarchy · Bicameralism & direct elections" },
    { year: "1935", label: "Government of India Act, 1935", sub: "Provincial Autonomy · 3 Lists · Blueprint of Constitution" },
    { year: "1950", label: "Constitution of India", sub: "Sovereign, Democratic Republic commenced (26 Jan 1950)" },
  ];
  const rowH = 54;
  const topY = 26;
  const totalH = topY + milestones.length * rowH + 6;
  return (
    <PolityPlateFrame
      title="Figure 1.1 · Constitutional Milestones (1773–1950)"
      caption="Seven landmark milestones tracing India's journey from Company regulation to the Republic."
    >
      <svg
        viewBox={`0 0 600 ${totalH}`}
        className="mx-auto h-auto w-full max-w-[580px]"
        role="img"
        aria-label="Vertical timeline of constitutional acts from 1773 to 1950"
      >
        <line
          x1="92"
          y1={topY}
          x2="92"
          y2={topY + (milestones.length - 1) * rowH}
          stroke="#cbd5e1"
          strokeWidth="2.5"
        />
        {milestones.map((m, i) => {
          const y = topY + i * rowH;
          const accent = i === 5 || i === 6 ? "#b91c1c" : "#1e3a8a";
          return (
            <g key={m.year}>
              <rect
                x="16"
                y={y - 13}
                width="54"
                height="26"
                rx="4"
                fill={i === 5 || i === 6 ? "#fef2f2" : "#eff6ff"}
                stroke={accent}
                strokeWidth="1.4"
              />
              <text
                x="43"
                y={y + 4.5}
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="700"
                fill={accent}
              >
                {m.year}
              </text>
              <line x1="70" y1={y} x2="85" y2={y} stroke={accent} strokeWidth="1.5" />
              <circle cx="92" cy={y} r="5.5" fill={accent} stroke="#ffffff" strokeWidth="2" />
              <text x="112" y={y - 3} fontSize="14" fontWeight="700" fill="#172e6e">
                {m.label}
              </text>
              <text x="112" y={y + 14} fontSize="11.8" fill="#26418f">
                {m.sub}
              </text>
              {i < milestones.length - 1 && (
                <line x1="112" y1={y + 27} x2="584" y2={y + 27} stroke="#f1f5f9" strokeWidth="1" />
              )}
            </g>
          );
        })}
      </svg>
    </PolityPlateFrame>
  );
}

/** 2. Preamble Charter Artwork & 4-Pillar Diagram */
function PolityPreambleArt() {
  return (
    <PolityPlateFrame
      title="Reference Plate · The Illuminated Preamble Charter"
      caption="The Preamble opens with 'We, the People of India' and serves as the philosophical compass of the Constitution — amended only once by the 42nd Amendment (1976)."
    >
      <svg viewBox="0 0 700 220" className="mx-auto h-auto w-full max-w-[680px]" role="img" aria-label="Open constitutional charter illustrating the four pillars of the Preamble">
        <rect x="0" y="0" width="700" height="220" fill="#fafaf8" />
        {/* Open book spread */}
        <rect x="90" y="24" width="260" height="172" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <rect x="350" y="24" width="260" height="172" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        {/* Inner decorative border */}
        <rect x="104" y="38" width="232" height="144" fill="none" stroke="#b91c1c" strokeWidth="1.2" strokeDasharray="4 3" />
        <rect x="364" y="38" width="232" height="144" fill="none" stroke="#1e3a8a" strokeWidth="1.2" strokeDasharray="4 3" />
        {/* Crimson bookmark ribbon */}
        <path d="M350 24 L362 24 L362 208 L356 198 L350 208 Z" fill="#b91c1c" />
        {/* Left Page: Nature of State */}
        <text x="220" y="64" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1" fill="#b91c1c">
          NATURE OF INDIA
        </text>
        {["Sovereign", "Socialist (1976)", "Secular (1976)", "Democratic", "Republic"].map((w, i) => (
          <g key={w}>
            <line x1="130" y1={88 + i * 21} x2="310" y2={88 + i * 21} stroke="#f1f5f9" strokeWidth="1" />
            <text x="220" y={83 + i * 21} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#111827">
              {w}
            </text>
          </g>
        ))}
        {/* Right Page: Objectives */}
        <text x="480" y="64" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1" fill="#1e3a8a">
          FOUR CORE OBJECTIVES
        </text>
        {[
          ["JUSTICE", "Social · Economic · Political"],
          ["LIBERTY", "Thought · Expression · Belief"],
          ["EQUALITY", "Status & Opportunity"],
          ["FRATERNITY", "Dignity & Integrity (1976)"],
        ].map(([head, sub], i) => (
          <g key={head}>
            <text x="480" y={88 + i * 26} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">
              {head}
            </text>
            <text x="480" y={101 + i * 26} textAnchor="middle" fontSize="9.8" fill="#6b7280">
              {sub}
            </text>
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

/** 3. Union & Territory Flow (Art 1–4) */
function PolityUnionFlow() {
  const steps = [
    { step: "01", title: "Presidential Recommendation", sub: "Prior approval required (Art. 3)" },
    { step: "02", title: "Reference to State", sub: "Views invited, NOT binding" },
    { step: "03", title: "Bill in Parliament", sub: "Either House can introduce" },
    { step: "04", title: "Simple Majority", sub: "NOT an Art. 368 amendment" },
  ];
  return (
    <PolityPlateFrame
      title="Figure 3.1 · How Parliament Redraws State Boundaries (Article 3)"
      caption="India is an 'indestructible Union of destructible States' — Parliament can rename or split a state by simple majority even without the state legislature's consent."
    >
      <svg viewBox="0 0 720 120" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Four-step process to reorganize a state under Article 3">
        {steps.map((s, i) => {
          const x = 14 + i * 178;
          return (
            <g key={s.step}>
              <rect x={x} y="16" width="156" height="84" fill="#fafaf8" stroke="#111827" strokeWidth="1.5" />
              <line x1={x} y1="16" x2={x + 156} y2="16" stroke={i === 3 ? "#b91c1c" : "#1e3a8a"} strokeWidth="3" />
              <text x={x + 14} y="38" fontSize="11" fontWeight="700" fill={i === 3 ? "#b91c1c" : "#1e3a8a"}>
                STEP {s.step}
              </text>
              <text x={x + 14} y="59" fontSize="11.5" fontWeight="700" fill="#111827">
                {s.title}
              </text>
              <text x={x + 14} y="78" fontSize="10" fill="#6b7280">
                {s.sub}
              </text>
              {i < 3 && (
                <path d={`M${x + 156} 58 L${x + 178} 58`} stroke="#b91c1c" strokeWidth="2" markerEnd="url(#arr)" />
              )}
            </g>
          );
        })}
        <defs>
          <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0 0 L8 4 L0 8 Z" fill="#b91c1c" />
          </marker>
        </defs>
      </svg>
    </PolityPlateFrame>
  );
}

/** 4. Citizenship Modes (Citizenship Act 1955) */
function PolityCitizenshipChart() {
  const acquire = ["By Birth", "By Descent", "By Registration", "By Naturalisation", "By Incorporation of Territory"];
  const lose = ["Renunciation (Voluntary)", "Termination (Acquires Foreign)", "Deprivation (Compulsory by GoI)"];
  return (
    <PolityPlateFrame
      title="Figure 4.1 · Acquisition & Loss of Citizenship (Citizenship Act, 1955)"
      caption="Mnemonic: BRAND (5 ways to acquire) vs RTD (3 ways to lose). Note: India follows Single Citizenship across all states."
    >
      <svg viewBox="0 0 720 190" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Five ways to acquire and three ways to lose Indian citizenship">
        <rect x="24" y="14" width="318" height="162" fill="#fafaf8" stroke="#1e3a8a" strokeWidth="1.6" />
        <rect x="24" y="14" width="318" height="28" fill="#1e3a8a" />
        <text x="183" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" letterSpacing="0.8">
          5 WAYS TO ACQUIRE (B-R-A-N-D)
        </text>
        {acquire.map((a, i) => (
          <g key={a}>
            <text x="44" y={68 + i * 24} fontSize="12" fontWeight="600" fill="#111827">
              {i + 1}. {a}
            </text>
            {i < 4 && <line x1="40" y1={76 + i * 24} x2="326" y2={76 + i * 24} stroke="#e5e7eb" />}
          </g>
        ))}

        <rect x="378" y="14" width="318" height="162" fill="#ffffff" stroke="#b91c1c" strokeWidth="1.6" />
        <rect x="378" y="14" width="318" height="28" fill="#b91c1c" />
        <text x="537" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" letterSpacing="0.8">
          3 WAYS TO LOSE (R-T-D)
        </text>
        {lose.map((l, i) => (
          <g key={l}>
            <text x="398" y={78 + i * 34} fontSize="12" fontWeight="600" fill="#111827">
              {i + 1}. {l}
            </text>
            {i < 2 && <line x1="394" y1={90 + i * 34} x2="680" y2={90 + i * 34} stroke="#e5e7eb" />}
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

/** 5. Fundamental Rights Art & 5 Writs Map */
function PolityRightsArt() {
  const groups = [
    { art: "14–18", name: "Right to Equality" },
    { art: "19–22", name: "Right to Freedom" },
    { art: "23–24", name: "Against Exploitation" },
    { art: "25–28", name: "Freedom of Religion" },
    { art: "29–30", name: "Cultural & Educational" },
    { art: "32", name: "Constitutional Remedies" },
  ];
  return (
    <PolityPlateFrame
      title="Reference Plate · The Six Fundamental Rights (Part III, Articles 12–35)"
      caption="Originally 7 rights; the Right to Property (Art. 31) was moved to a legal right under Article 300A by the 44th Amendment (1978). Article 32 was called the 'heart and soul' by Dr. B.R. Ambedkar."
    >
      <svg viewBox="0 0 720 210" className="mx-auto h-auto w-full min-w-[580px]" role="img" aria-label="Scales of justice flanked by the six Fundamental Rights categories">
        <rect x="0" y="0" width="720" height="210" fill="#fafaf8" />
        {/* Center Scales of Justice */}
        <line x1="360" y1="32" x2="360" y2="178" stroke="#111827" strokeWidth="3" />
        <line x1="322" y1="178" x2="398" y2="178" stroke="#111827" strokeWidth="4" />
        <line x1="306" y1="54" x2="414" y2="54" stroke="#b91c1c" strokeWidth="2.8" />
        <circle cx="360" cy="30" r="6" fill="#b91c1c" />
        <path d="M306 54 L288 106 Q306 118 324 106 Z" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.8" />
        <path d="M414 54 L396 106 Q414 118 432 106 Z" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.8" />
        <text x="360" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" letterSpacing="1" fill="#6b7280">
          MAGNA CARTA OF INDIA
        </text>
        {/* Left 3 rights */}
        {groups.slice(0, 3).map((g, i) => (
          <g key={g.art}>
            <rect x="24" y={28 + i * 54} width="234" height="44" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1.2" />
            <line x1="24" y1={28 + i * 54} x2="24" y2={72 + i * 54} stroke="#1e3a8a" strokeWidth="3.5" />
            <text x="38" y={46 + i * 54} fontSize="10.5" fontWeight="700" fill="#1e3a8a">ART. {g.art}</text>
            <text x="38" y={63 + i * 54} fontSize="12.5" fontWeight="700" fill="#111827">{g.name}</text>
          </g>
        ))}
        {/* Right 3 rights */}
        {groups.slice(3).map((g, i) => (
          <g key={g.art}>
            <rect x="462" y={28 + i * 54} width="234" height="44" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1.2" />
            <line x1="696" y1={28 + i * 54} x2="696" y2={72 + i * 54} stroke="#b91c1c" strokeWidth="3.5" />
            <text x="476" y={46 + i * 54} fontSize="10.5" fontWeight="700" fill="#b91c1c">ART. {g.art}</text>
            <text x="476" y={63 + i * 54} fontSize="12.5" fontWeight="700" fill="#111827">{g.name}</text>
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

function PolityWritsDiagram() {
  const writs = [
    ["Habeas Corpus", "To have the body", "Illegal detention"],
    ["Mandamus", "We command", "Public duty refusal"],
    ["Prohibition", "To forbid", "Stop lower court"],
    ["Certiorari", "To be certified", "Quash passed order"],
    ["Quo Warranto", "By what authority", "Illegal public office"],
  ];
  return (
    <PolityPlateFrame
      title="Figure 5.2 · The Five Constitutional Writs (Art. 32 SC · Art. 226 HC)"
      caption="High Courts (Art. 226) actually have WIDER writ jurisdiction than the Supreme Court (Art. 32) because HCs can issue writs for both Fundamental and ordinary legal rights."
    >
      <svg viewBox="0 0 720 128" className="mx-auto h-auto w-full min-w-[580px]" role="img" aria-label="Five constitutional writs comparison chart">
        {writs.map(([name, meaning, use], i) => {
          const x = 10 + i * 142;
          return (
            <g key={name}>
              <rect x={x} y="14" width="132" height="98" fill="#ffffff" stroke="#111827" strokeWidth="1.4" />
              <line x1={x} y1="14" x2={x + 132} y2="14" stroke={i % 2 === 0 ? "#b91c1c" : "#1e3a8a"} strokeWidth="3.5" />
              <text x={x + 66} y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827">{name}</text>
              <text x={x + 66} y="62" textAnchor="middle" fontSize="10" fontStyle="italic" fill="#1e3a8a">&ldquo;{meaning}&rdquo;</text>
              <line x1={x + 16} y1="74" x2={x + 116} y2="74" stroke="#e5e7eb" />
              <text x={x + 66} y="93" textAnchor="middle" fontSize="10" fill="#4b5563">{use}</text>
            </g>
          );
        })}
      </svg>
    </PolityPlateFrame>
  );
}

/** 6. FR vs DPSP vs FD Triangle */
function PolityTrinityDiagram() {
  return (
    <PolityPlateFrame
      title="Figure 6.1 · The Constitutional Trinity: Part III, Part IV & Part IV-A"
      caption="The Supreme Court in Minerva Mills (1980) held that Indian harmony lies in the balance between Fundamental Rights (Part III) and DPSP (Part IV)."
    >
      <svg viewBox="0 0 720 170" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Comparison of Fundamental Rights, DPSP, and Fundamental Duties">
        {[
          { x: 20, color: "#b91c1c", tag: "PART III · ART 12–35", title: "Fundamental Rights", line1: "Justiciable (Courts)", line2: "Political Democracy", line3: "Borrowed: USA" },
          { x: 256, color: "#1e3a8a", tag: "PART IV · ART 36–51", title: "Directive Principles", line1: "Non-Justiciable", line2: "Socio-Economic Democracy", line3: "Borrowed: Ireland" },
          { x: 492, color: "#111827", tag: "PART IV-A · ART 51A", title: "Fundamental Duties", line1: "Non-Justiciable (11)", line2: "Moral Civic Obligation", line3: "Borrowed: USSR (1976)" },
        ].map((c) => (
          <g key={c.tag}>
            <rect x={c.x} y="16" width="208" height="136" fill="#fafaf8" stroke="#e5e7eb" strokeWidth="1.4" />
            <line x1={c.x} y1="16" x2={c.x + 208} y2="16" stroke={c.color} strokeWidth="4" />
            <text x={c.x + 16} y="42" fontSize="10" fontWeight="700" fill={c.color} letterSpacing="0.6">{c.tag}</text>
            <text x={c.x + 16} y="66" fontSize="14" fontWeight="700" fill="#111827">{c.title}</text>
            <line x1={c.x + 16} y1="78" x2={c.x + 192} y2="78" stroke="#e5e7eb" />
            <text x={c.x + 16} y="98" fontSize="11.5" fill="#374151">• {c.line1}</text>
            <text x={c.x + 16} y="118" fontSize="11.5" fill="#374151">• {c.line2}</text>
            <text x={c.x + 16} y="138" fontSize="11.5" fill="#6b7280">• {c.line3}</text>
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

/** 7. Amendment Majorities (Art 368) */
function PolityAmendmentChart() {
  return (
    <PolityPlateFrame
      title="Figure 8.1 · Three Ways to Amend the Indian Constitution"
      caption="Only Types 2 and 3 fall under Article 368. Simple majority amendments (e.g., Art. 2, 3, 4) are outside the scope of Article 368."
    >
      <svg viewBox="0 0 720 155" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Three types of constitutional amendment majorities">
        {[
          { x: 20, h: 66, color: "#64748b", title: "Simple Majority", sub: "Outside Art. 368", rule: ">50% present & voting", ex: "New states, citizenship" },
          { x: 256, h: 98, color: "#1e3a8a", title: "Special Majority", sub: "Under Art. 368(2)", rule: "2/3 present + >50% total", ex: "Fundamental Rights, DPSP" },
          { x: 492, h: 126, color: "#b91c1c", title: "Special + ½ States", sub: "Federal Provisions", rule: "+ ½ State Assemblies", ex: "GST, SC/HC, President" },
        ].map((b) => (
          <g key={b.title}>
            <rect x={b.x} y={136 - b.h} width="208" height={b.h} fill={b.color} fillOpacity="0.1" stroke={b.color} strokeWidth="1.8" />
            <text x={b.x + 104} y={136 - b.h + 22} textAnchor="middle" fontSize="13" fontWeight="700" fill={b.color}>{b.title}</text>
            <text x={b.x + 104} y={136 - b.h + 38} textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151">{b.sub}</text>
            <text x={b.x + 104} y={136 - b.h + 56} textAnchor="middle" fontSize="10.5" fill="#111827">{b.rule}</text>
            {b.h >= 98 && (
              <text x={b.x + 104} y={136 - b.h + 76} textAnchor="middle" fontSize="10" fill="#6b7280">Ex: {b.ex}</text>
            )}
          </g>
        ))}
        <text x="124" y="150" textAnchor="middle" fontSize="9.8" fill="#6b7280">Ex: New states, citizenship</text>
      </svg>
    </PolityPlateFrame>
  );
}

/** 8. Union Executive Org Chart */
function PolityExecutiveChart() {
  return (
    <PolityPlateFrame
      title="Figure 9.1 · The Union Executive (Part V, Articles 52–78)"
      caption="The President is the nominal (de jure) head of State; real executive power rests with the Prime Minister and Council of Ministers (de facto head)."
    >
      <svg viewBox="0 0 720 175" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Hierarchy of the Union Executive of India">
        <rect x="260" y="10" width="200" height="44" fill="#1e3a8a" />
        <text x="360" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">President of India</text>
        <text x="360" y="45" textAnchor="middle" fontSize="9.5" fill="#dbeafe">Art. 52 · Nominal Head</text>

        <line x1="360" y1="54" x2="360" y2="82" stroke="#111827" strokeWidth="1.6" />
        <line x1="120" y1="70" x2="600" y2="70" stroke="#9ca3af" strokeWidth="1.4" />
        <line x1="120" y1="70" x2="120" y2="84" stroke="#9ca3af" strokeWidth="1.4" />
        <line x1="600" y1="70" x2="600" y2="84" stroke="#9ca3af" strokeWidth="1.4" />

        <rect x="25" y="84" width="190" height="46" fill="#fafaf8" stroke="#111827" strokeWidth="1.4" />
        <text x="120" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">Vice-President</text>
        <text x="120" y="120" textAnchor="middle" fontSize="9.8" fill="#6b7280">Art. 63 · Chair of Rajya Sabha</text>

        <rect x="260" y="84" width="200" height="46" fill="#b91c1c" />
        <text x="360" y="105" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">Prime Minister</text>
        <text x="360" y="120" textAnchor="middle" fontSize="9.8" fill="#fee2e2">Art. 75 · Real Executive Head</text>

        <rect x="505" y="84" width="190" height="46" fill="#fafaf8" stroke="#111827" strokeWidth="1.4" />
        <text x="600" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">Attorney General</text>
        <text x="600" y="120" textAnchor="middle" fontSize="9.8" fill="#6b7280">Art. 76 · First Law Officer</text>

        <line x1="360" y1="130" x2="360" y2="142" stroke="#b91c1c" strokeWidth="1.6" />
        <rect x="190" y="142" width="340" height="28" fill="#ffffff" stroke="#b91c1c" strokeWidth="1.4" />
        <text x="360" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">
          Council of Ministers (Cabinet · MoS · Deputy) — Max 15% of LS
        </text>
      </svg>
    </PolityPlateFrame>
  );
}

/** 9. Parliament Art & Bill Lifecycle */
function PolityParliamentArt() {
  return (
    <PolityPlateFrame
      title="Reference Plate · Parliament of India & Lawmaking Chamber"
      caption="Under Article 79, the Parliament consists of three organs: the President of India, the Rajya Sabha (Council of States), and the Lok Sabha (House of the People)."
    >
      <svg viewBox="0 0 720 190" className="mx-auto h-auto w-full max-w-[700px]" role="img" aria-label="Architectural sketch of the circular pillared Indian Parliament building">
        <rect x="0" y="0" width="720" height="190" fill="#fafaf8" />
        {/* Roofline & central dome */}
        <path d="M295 62 A65 44 0 0 1 425 62 Z" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.8" />
        <line x1="360" y1="12" x2="360" y2="20" stroke="#b91c1c" strokeWidth="2.5" />
        <rect x="88" y="62" width="544" height="18" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <line x1="88" y1="68" x2="632" y2="68" stroke="#b91c1c" strokeWidth="2" />
        {/* Colonnade pillars */}
        {Array.from({ length: 19 }).map((_, i) => (
          <rect key={i} x={102 + i * 27.5} y="80" width="11" height="62" fill="#e5e7eb" stroke="#1e3a8a" strokeWidth="1" />
        ))}
        {/* Plinth & lawns */}
        <rect x="74" y="142" width="572" height="12" fill="#111827" />
        <line x1="30" y1="154" x2="690" y2="154" stroke="#047857" strokeWidth="3" strokeOpacity="0.45" />
        <text x="360" y="176" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1" fill="#374151">
          ARTICLE 79:   PRESIDENT   +   RAJYA SABHA (MAX 250)   +   LOK SABHA (MAX 550)
        </text>
      </svg>
    </PolityPlateFrame>
  );
}

function PolityBillFlow() {
  const steps = [
    ["1st Reading", "Introduction & Gazette"],
    ["2nd Reading", "Clause-by-Clause Debate"],
    ["3rd Reading", "Vote in First House"],
    ["Other House", "Pass / Amend / Hold"],
    ["President", "Assent → Becomes Act"],
  ];
  return (
    <PolityPlateFrame
      title="Figure 10.2 · How an Ordinary Bill Becomes an Act"
      caption="For Money Bills (Art. 110), Rajya Sabha can only recommend changes and must return the bill within 14 days — Joint Sitting (Art. 108) is NOT allowed for Money or Constitutional Amendment Bills."
    >
      <svg viewBox="0 0 720 96" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Five stages of a bill becoming an Act of Parliament">
        {steps.map(([t, s], i) => {
          const x = 10 + i * 142;
          return (
            <g key={t}>
              <rect x={x} y="16" width="126" height="62" fill={i === 4 ? "#b91c1c" : "#ffffff"} stroke={i === 4 ? "#b91c1c" : "#111827"} strokeWidth="1.4" />
              <text x={x + 63} y="41" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={i === 4 ? "#ffffff" : "#1e3a8a"}>{t}</text>
              <text x={x + 63} y="60" textAnchor="middle" fontSize="9.8" fill={i === 4 ? "#fee2e2" : "#4b5563"}>{s}</text>
              {i < 4 && <path d={`M${x + 126} 47 L${x + 142} 47`} stroke="#111827" strokeWidth="1.6" />}
            </g>
          );
        })}
      </svg>
    </PolityPlateFrame>
  );
}

/** 10. Supreme Court Art & Judiciary Pyramid */
function PolityJudiciaryArt() {
  return (
    <PolityPlateFrame
      title="Reference Plate · India's Single Integrated Judiciary Pyramid"
      caption="Unlike the US dual court system, India has one integrated hierarchy enforcing both Union and State laws, topped by the Supreme Court (Art. 124)."
    >
      <svg viewBox="0 0 720 205" className="mx-auto h-auto w-full max-w-[680px]" role="img" aria-label="Pyramid showing Supreme Court, High Courts, and Subordinate Courts">
        <rect x="0" y="0" width="720" height="205" fill="#fafaf8" />
        {/* Supreme Court Dome silhouette behind top */}
        <polygon points="360,18 460,72 260,72" fill="#b91c1c" />
        <text x="360" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">SUPREME COURT</text>
        <text x="360" y="67" textAnchor="middle" fontSize="9.5" fill="#fee2e2">Art. 124 · 33+1 Judges</text>

        <polygon points="252,78 468,78 525,128 195,128" fill="#1e3a8a" />
        <text x="360" y="102" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">HIGH COURTS (25)</text>
        <text x="360" y="118" textAnchor="middle" fontSize="10" fill="#dbeafe">Art. 214 · Writ Power Art. 226</text>

        <polygon points="187,134 533,134 596,184 124,184" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="360" y="157" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#111827">DISTRICT &amp; SUBORDINATE COURTS</text>
        <text x="360" y="173" textAnchor="middle" fontSize="10" fill="#6b7280">Art. 233–237 · Civil, Sessions &amp; Family Courts</text>
      </svg>
    </PolityPlateFrame>
  );
}

/** 11. Three Lists (7th Schedule) */
function PolityThreeLists() {
  return (
    <PolityPlateFrame
      title="Figure 13.1 · Division of Powers — Seventh Schedule (Article 246)"
      caption="Residuary powers (subjects not in any list, like cyber laws) belong exclusively to the Union Parliament under Article 248."
    >
      <svg viewBox="0 0 720 155" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Seventh Schedule lists: Union, State, and Concurrent">
        {[
          { x: 20, color: "#b91c1c", title: "UNION LIST (I)", count: "98 Subjects", ex: "Defence, Banking, Railways, Foreign Affairs, Atomic Energy" },
          { x: 256, color: "#1e3a8a", title: "STATE LIST (II)", count: "59 Subjects", ex: "Police, Public Health, Agriculture, Local Gov., Land" },
          { x: 492, color: "#111827", title: "CONCURRENT LIST (III)", count: "52 Subjects", ex: "Education, Forests, Marriage, Electricity, Criminal Law" },
        ].map((l) => (
          <g key={l.title}>
            <rect x={l.x} y="16" width="208" height="122" fill="#ffffff" stroke={l.color} strokeWidth="1.6" />
            <rect x={l.x} y="16" width="208" height="30" fill={l.color} />
            <text x={l.x + 104} y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">{l.title}</text>
            <text x={l.x + 104} y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill={l.color}>{l.count}</text>
            <text x={l.x + 104} y="92" textAnchor="middle" fontSize="10.2" fill="#4b5563">{l.ex.slice(0, 28)}</text>
            <text x={l.x + 104} y="108" textAnchor="middle" fontSize="10.2" fill="#4b5563">{l.ex.slice(28)}</text>
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

/** 12. Three Emergencies */
function PolityEmergencyChart() {
  return (
    <PolityPlateFrame
      title="Figure 14.1 · The Three Emergency Provisions (Part XVIII)"
      caption="Note: Articles 20 and 21 can NEVER be suspended even during a National Emergency (44th Amendment, 1978). Financial Emergency has NEVER been imposed in India."
    >
      <svg viewBox="0 0 720 148" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Comparison of Articles 352, 356, and 360 Emergencies">
        {[
          { x: 20, art: "ARTICLE 352", name: "National Emergency", trigger: "War / Ext. Aggression / Armed Rebellion", approve: "Within 1 month (Special)", count: "Imposed 3 times" },
          { x: 256, art: "ARTICLE 356", name: "President's Rule", trigger: "Constitutional failure in State", approve: "Within 2 months (Simple)", count: "Max 3 years" },
          { x: 492, art: "ARTICLE 360", name: "Financial Emergency", trigger: "Threat to financial stability", approve: "Within 2 months (Simple)", count: "Imposed 0 times" },
        ].map((e, i) => (
          <g key={e.art}>
            <rect x={e.x} y="14" width="208" height="118" fill="#fafaf8" stroke="#e5e7eb" strokeWidth="1.4" />
            <line x1={e.x} y1="14" x2={e.x + 208} y2="14" stroke={i === 0 ? "#b91c1c" : i === 1 ? "#1e3a8a" : "#374151"} strokeWidth="4" />
            <text x={e.x + 14} y="38" fontSize="10.5" fontWeight="700" fill={i === 0 ? "#b91c1c" : "#1e3a8a"}>{e.art}</text>
            <text x={e.x + 14} y="58" fontSize="13.5" fontWeight="700" fill="#111827">{e.name}</text>
            <text x={e.x + 14} y="79" fontSize="10" fill="#4b5563">{e.trigger}</text>
            <text x={e.x + 14} y="97" fontSize="10" fontWeight="600" fill="#111827">Approval: {e.approve}</text>
            <text x={e.x + 14} y="116" fontSize="10" fontWeight="700" fill="#b91c1c">{e.count}</text>
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

/** 13. Three-Tier Panchayati Raj */
function PolityPanchayatArt() {
  return (
    <PolityPlateFrame
      title="Reference Plate · Three-Tier Panchayati Raj (73rd Amendment, 1992)"
      caption="Added Part IX (Art. 243–243O) and the 11th Schedule (29 subjects). One-third of all seats are reserved for women at every tier."
    >
      <svg viewBox="0 0 720 156" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Three-tier Panchayati Raj system from Gram Panchayat to Zila Parishad">
        <rect x="0" y="0" width="720" height="156" fill="#fafaf8" />
        {[
          { x: 36, y: 24, w: 196, color: "#1e3a8a", tier: "DISTRICT LEVEL", name: "Zila Parishad", sub: "Apex Rural Body" },
          { x: 262, y: 42, w: 196, color: "#334155", tier: "BLOCK / MANDAL LEVEL", name: "Panchayat Samiti", sub: "Intermediate Tier" },
          { x: 488, y: 60, w: 196, color: "#b91c1c", tier: "VILLAGE LEVEL", name: "Gram Panchayat", sub: "Foundation · Gram Sabha" },
        ].map((t, i) => (
          <g key={t.name}>
            <rect x={t.x} y={t.y} width={t.w} height={134 - t.y} fill="#ffffff" stroke={t.color} strokeWidth="1.8" />
            <rect x={t.x} y={t.y} width={t.w} height="22" fill={t.color} />
            <text x={t.x + t.w / 2} y={t.y + 15} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff" letterSpacing="0.8">{t.tier}</text>
            <text x={t.x + t.w / 2} y={t.y + 48} textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">{t.name}</text>
            <text x={t.x + t.w / 2} y={t.y + 66} textAnchor="middle" fontSize="10.5" fill="#6b7280">{t.sub}</text>
            {i < 2 && <line x1={t.x + t.w} y1="100" x2={t.x + t.w + 30} y2="100" stroke="#9ca3af" strokeWidth="1.6" strokeDasharray="4 3" />}
          </g>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

/** 14. Constitutional vs Non-Constitutional Bodies */
function PolityBodiesMap() {
  const constBodies = ["Election Commission (324)", "CAG of India (148)", "UPSC & SPSC (315)", "Finance Commission (280)", "Attorney General (76)", "NC for SC/ST/BC (338)"];
  const nonConst = ["NITI Aayog (Executive)", "NHRC (Statutory, 1993)", "CVC (Statutory, 2003)", "CIC / RTI (Statutory, 2005)", "Lokpal (Statutory, 2013)", "CBI (DSPE Act, 1946)"];
  return (
    <PolityPlateFrame
      title="Figure 16.1 · Constitutional vs Statutory / Extra-Constitutional Bodies"
      caption="A favorite UPSC & SSC trap: NITI Aayog, NHRC, CVC, and CBI are NOT Constitutional bodies — they are never directly created by an Article of the Constitution."
    >
      <svg viewBox="0 0 720 198" className="mx-auto h-auto w-full min-w-[560px]" role="img" aria-label="Side-by-side comparison of Constitutional and Non-Constitutional bodies">
        <rect x="24" y="14" width="320" height="170" fill="#fafaf8" stroke="#1e3a8a" strokeWidth="1.6" />
        <rect x="24" y="14" width="320" height="28" fill="#1e3a8a" />
        <text x="184" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" letterSpacing="0.8">CONSTITUTIONAL (BY ARTICLE)</text>
        {constBodies.map((b, i) => (
          <text key={b} x="40" y={64 + i * 21} fontSize="11.5" fontWeight="600" fill="#111827">• {b}</text>
        ))}

        <rect x="376" y="14" width="320" height="170" fill="#ffffff" stroke="#b91c1c" strokeWidth="1.6" />
        <rect x="376" y="14" width="320" height="28" fill="#b91c1c" />
        <text x="536" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" letterSpacing="0.8">STATUTORY / EXTRA-CONSTITUTIONAL</text>
        {nonConst.map((b, i) => (
          <text key={b} x="392" y={64 + i * 21} fontSize="11.5" fontWeight="600" fill="#111827">• {b}</text>
        ))}
      </svg>
    </PolityPlateFrame>
  );
}

export function renderPolityVisual(id: string): ReactNode {
  switch (id) {
    case "polity-assembly-art":
      return <PolityAssemblyArt />;
    case "polity-timeline-1773-1950":
      return <PolityTimeline1773To1950 />;
    case "polity-preamble-art":
      return <PolityPreambleArt />;
    case "polity-union-flow":
      return <PolityUnionFlow />;
    case "polity-citizenship-chart":
      return <PolityCitizenshipChart />;
    case "polity-rights-art":
      return <PolityRightsArt />;
    case "polity-writs-diagram":
      return <PolityWritsDiagram />;
    case "polity-trinity-diagram":
      return <PolityTrinityDiagram />;
    case "polity-amendment-chart":
      return <PolityAmendmentChart />;
    case "polity-executive-chart":
      return <PolityExecutiveChart />;
    case "polity-parliament-art":
      return <PolityParliamentArt />;
    case "polity-bill-flow":
      return <PolityBillFlow />;
    case "polity-judiciary-art":
      return <PolityJudiciaryArt />;
    case "polity-three-lists":
      return <PolityThreeLists />;
    case "polity-emergency-chart":
      return <PolityEmergencyChart />;
    case "polity-panchayat-art":
      return <PolityPanchayatArt />;
    case "polity-bodies-map":
      return <PolityBodiesMap />;
    default:
      return null;
  }
}
