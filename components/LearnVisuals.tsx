import { renderPolityVisual } from "@/components/LearnPolityVisuals";
import { renderHistoryVisual } from "@/components/LearnHistoryVisuals";
import type { LearningVisual } from "@/lib/types";

function sanitizeSvgMarkup(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(?:href|xlink:href)\s*=\s*["']\s*javascript:[^"']*["']/gi, "");
}

function FigureFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-7 border-y border-[#e5e7eb] py-4">
      <div className="mb-3 text-[12px] font-bold uppercase tracking-[0.04em] text-[#374151]">
        {title}
      </div>
      <div>{children}</div>
      {caption && (
        <figcaption className="mt-3 text-[12px] leading-relaxed text-[#6b7280]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function WhyCashLosesGrid() {
  // Authentic publication-grade horizontal bar visual: real buying power of ₹1,00,000 over 20 yrs
  const years = [
    { label: "Today (Year 0)", at6: 100000, at8: 100000 },
    { label: "Year 5", at6: 74726, at8: 68058 },
    { label: "Year 10", at6: 55839, at8: 46319 },
    { label: "Year 15", at6: 41727, at8: 31524 },
    { label: "Year 20", at6: 31180, at8: 21455 },
  ];

  return (
    <FigureFrame
      title="Purchasing Power of ₹1,00,000 Kept as Idle Cash"
      caption="Real value in today's rupees assuming 6% headline inflation (navy) vs 8% lifestyle inflation (crimson). Source: InvestingRadar illustrative calculation."
    >
      <div className="mb-3 flex flex-wrap gap-5 text-[12px] text-[#374151]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#1e3a8a]" />
          6% annual inflation
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#b91c1c]" />
          8% lifestyle inflation
        </span>
      </div>
      <div className="space-y-3">
        {years.map((y) => (
          <div key={y.label} className="grid grid-cols-[110px_1fr] items-center gap-3 text-[12.5px]">
            <span className="font-medium text-[#374151]">{y.label}</span>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-full max-w-[420px] bg-[#f1f5f9]">
                  <div
                    className="h-full bg-[#1e3a8a]"
                    style={{ width: `${(y.at6 / 100000) * 100}%` }}
                  />
                </div>
                <span className="w-16 text-[12px] font-medium tabular-nums text-[#1f2937]">
                  ₹{Math.round(y.at6 / 1000)}k
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-full max-w-[420px] bg-[#f1f5f9]">
                  <div
                    className="h-full bg-[#b91c1c]"
                    style={{ width: `${(y.at8 / 100000) * 100}%` }}
                  />
                </div>
                <span className="w-16 text-[12px] font-medium tabular-nums text-[#b91c1c]">
                  ₹{Math.round(y.at8 / 1000)}k
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function InflationVsInvestingChart() {
  // Exact match to Aarav's 20-year table (₹2.4L Year-1 surplus rising with 10% income vs 8% expense growth)
  const years = [0, 5, 10, 15, 20];
  // Values in ₹ Crores (year-end deposits, pre-tax)
  const cashSeries = [0, 0.16, 0.43, 0.93, 1.79];
  const fdSeries = [0, 0.17, 0.55, 1.31, 2.76];
  const eqSeries = [0, 0.19, 0.68, 1.82, 4.27];

  const maxY = 4.6;
  const W = 640;
  const H = 260;
  const padL = 52;
  const padR = 24;
  const padT = 20;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const x = (i: number) => padL + (i / (years.length - 1)) * plotW;
  const y = (v: number) => padT + plotH - (v / maxY) * plotH;
  const poly = (vals: number[]) =>
    vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

  return (
    <FigureFrame
      title="Aarav's 20-Year Corpus — Idle Cash vs FD vs Equity"
      caption="Matches the exact 20-year table above (end-of-year deposits, pre-tax): Equity at 12% p.a. (green), Fixed Income at 6.5% p.a. (navy), and Idle Cash at 0% (crimson). Actual market returns fluctuate."
    >
      <div className="mb-3 flex flex-wrap items-center gap-4 text-[12px] font-semibold">
        <span className="inline-flex items-center gap-1.5 text-[#047857]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#047857]" />
          Equity (12% p.a.): ₹4.27 Cr
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#1e3a8a]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1e3a8a]" />
          Fixed Income (6.5% p.a.): ₹2.76 Cr
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#b91c1c]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#b91c1c]" />
          Idle Cash (0%): ₹1.79 Cr
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="20-year comparison chart of idle cash, fixed deposit, and equity investing"
      >
        {[0, 1.0, 2.0, 3.0, 4.0].map((tick) => (
          <g key={tick}>
            <line
              x1={padL}
              y1={y(tick)}
              x2={W - padR}
              y2={y(tick)}
              stroke="#e5e7eb"
              strokeDasharray={tick === 0 ? undefined : "3 3"}
            />
            <text
              x={padL - 8}
              y={y(tick) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#64748b"
            >
              ₹{tick.toFixed(1)}Cr
            </text>
          </g>
        ))}

        {/* Shaded gap under equity line */}
        <polygon
          points={`${padL},${y(0)} ${poly(eqSeries)} ${x(years.length - 1)},${y(0)}`}
          fill="#047857"
          fillOpacity="0.06"
        />

        <polyline
          fill="none"
          stroke="#b91c1c"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          points={poly(cashSeries)}
        />
        <polyline
          fill="none"
          stroke="#1e3a8a"
          strokeWidth="2.5"
          points={poly(fdSeries)}
        />
        <polyline
          fill="none"
          stroke="#047857"
          strokeWidth="3"
          points={poly(eqSeries)}
        />

        {years.map((yr, i) => (
          <g key={yr}>
            <text
              x={x(i)}
              y={H - 12}
              textAnchor="middle"
              fontSize="11"
              fill="#475569"
              fontWeight="600"
            >
              Year {yr}
            </text>
            <circle cx={x(i)} cy={y(cashSeries[i])} r="3.5" fill="#b91c1c" />
            <circle cx={x(i)} cy={y(fdSeries[i])} r="3.5" fill="#1e3a8a" />
            <circle cx={x(i)} cy={y(eqSeries[i])} r="4" fill="#047857" />
          </g>
        ))}

        {/* End value labels */}
        <text
          x={x(4) - 4}
          y={y(eqSeries[4]) - 10}
          textAnchor="end"
          fontSize="11"
          fontWeight="700"
          fill="#047857"
        >
          ₹4.27 Cr
        </text>
        <text
          x={x(4) - 4}
          y={y(fdSeries[4]) - 10}
          textAnchor="end"
          fontSize="11"
          fontWeight="700"
          fill="#1e3a8a"
        >
          ₹2.76 Cr
        </text>
        <text
          x={x(4) - 4}
          y={y(cashSeries[4]) - 10}
          textAnchor="end"
          fontSize="11"
          fontWeight="700"
          fill="#b91c1c"
        >
          ₹1.79 Cr
        </text>
      </svg>
    </FigureFrame>
  );
}

function AssetRiskReturnMatrix() {
  const points = [
    { label: "Savings / T-Bills", x: 14, y: 80, r: 9, color: "#64748b" },
    { label: "Bank FD / PPF", x: 24, y: 66, r: 11, color: "#1e3a8a" },
    { label: "Gold / SGB", x: 46, y: 50, r: 12, color: "#b45309" },
    { label: "Real Estate", x: 58, y: 44, r: 13, color: "#0f766e" },
    { label: "Large-Cap Equity", x: 69, y: 28, r: 14, color: "#047857" },
    { label: "Mid / Small-Cap", x: 86, y: 15, r: 12, color: "#b91c1c" },
  ];

  return (
    <FigureFrame
      title="Asset Class Map — Risk vs Long-Term Return Potential"
      caption="Higher potential returns generally come with higher short-term price swings. Diversification balances both."
    >
      <svg
        viewBox="0 0 600 265"
        className="h-auto w-full"
        role="img"
        aria-label="Risk versus return quadrant chart for major Indian asset classes"
      >
        <rect x="60" y="18" width="510" height="205" fill="#f8fafc" stroke="#e5e7eb" rx="4" />
        {/* Diagonal trend band */}
        <line
          x1="78"
          y1="205"
          x2="550"
          y2="35"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        {/* Axes labels */}
        <text x="315" y="250" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
          Volatility / Risk Level (Low → High)
        </text>
        <text
          x="20"
          y="120"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="700"
          fill="#334155"
          transform="rotate(-90 20 120)"
        >
          Long-Term Return Potential
        </text>

        {points.map((p) => {
          const cx = 60 + (p.x / 100) * 510;
          const cy = 18 + (p.y / 100) * 205;
          const anchor = p.x > 74 ? "end" : "start";
          const dx = p.x > 74 ? -(p.r + 7) : p.r + 7;
          return (
            <g key={p.label}>
              <circle
                cx={cx}
                cy={cy}
                r={p.r}
                fill={p.color}
                fillOpacity="0.18"
                stroke={p.color}
                strokeWidth="2.5"
              />
              <circle cx={cx} cy={cy} r="3.5" fill={p.color} />
              <text
                x={cx + dx}
                y={cy + 4}
                textAnchor={anchor}
                fontSize="11.5"
                fontWeight="600"
                fill="#111827"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
    </FigureFrame>
  );
}

function ThreeRulesGrid() {
  const rules = [
    {
      step: "01",
      title: "Build safety first",
      body: "Keep 6 months of living expenses in a liquid FD or savings account plus adequate health and term insurance before buying stocks.",
    },
    {
      step: "02",
      title: "Match asset to time horizon",
      body: "Short-term goals under 3 years belong in fixed income. Long-term wealth goals (5+ years) belong in diversified equities and index funds.",
    },
    {
      step: "03",
      title: "Stay consistent and diversified",
      body: "Automate monthly investing (SIP), ignore daily market noise, and allow compounding to work across full market cycles.",
    },
  ];
  return (
    <div className="my-6 divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
      {rules.map((r) => (
        <div key={r.step} className="grid grid-cols-[44px_1fr] gap-3 py-4">
          <span className="font-serif text-[20px] font-semibold text-[#b91c1c] tabular-nums">
            {r.step}
          </span>
          <div>
            <h3 className="font-sans text-[14.5px] font-semibold text-[#111827]">
              {r.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#4b5563]">
              {r.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function MarketEcosystemFlow() {
  const nodes = [
    { label: "Retail Investor", sub: "Places Buy/Sell Order", color: "#1e3a8a" },
    { label: "Stock Broker", sub: "Zerodha / Groww / etc.", color: "#0284c7" },
    { label: "Exchange", sub: "NSE / BSE Matching", color: "#047857" },
    { label: "Clearing Corp", sub: "Ensures Funds & Shares", color: "#b45309" },
    { label: "Depository", sub: "CDSL / NSDL Demat", color: "#b91c1c" },
  ];
  return (
    <FigureFrame
      title="Indian Stock Market Ecosystem (Overseen by SEBI)"
      caption="Every trade flows through regulated intermediaries to eliminate counterparty risk."
    >
      <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
        {nodes.map((n, idx) => (
          <div key={n.label} className="flex items-center gap-2">
            <div
              className="min-w-[110px] border border-[#e5e7eb] bg-[#fafafa] px-3 py-2.5 text-center"
            >
              <div className="text-[12px] font-semibold text-[#111827]">{n.label}</div>
              <div className="mt-0.5 text-[10.5px] text-[#64748b]">{n.sub}</div>
            </div>
            {idx < nodes.length - 1 && (
              <span className="hidden text-[14px] font-bold text-[#94a3b8] sm:inline">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function CandlestickAnatomy() {
  return (
    <FigureFrame
      title="Candlestick Anatomy — Bullish vs Bearish Session"
      caption="Green/white body means Close > Open (buyers won). Crimson body means Close < Open (sellers won)."
    >
      <svg viewBox="0 0 540 200" className="h-auto w-full" role="img" aria-label="Bullish and bearish candlestick anatomy">
        {/* Bullish */}
        <text x="140" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">
          Bullish Candle
        </text>
        <line x1="140" y1="40" x2="140" y2="170" stroke="#047857" strokeWidth="3" />
        <rect x="115" y="75" width="50" height="65" fill="#047857" rx="2" />
        <text x="178" y="46" fontSize="11" fill="#334155">High</text>
        <text x="178" y="79" fontSize="11" fontWeight="700" fill="#047857">Close</text>
        <text x="178" y="143" fontSize="11" fontWeight="700" fill="#047857">Open</text>
        <text x="178" y="173" fontSize="11" fill="#334155">Low</text>

        {/* Divider */}
        <line x1="270" y1="20" x2="270" y2="180" stroke="#e5e7eb" strokeDasharray="4 4" />

        {/* Bearish */}
        <text x="395" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b91c1c">
          Bearish Candle
        </text>
        <line x1="395" y1="40" x2="395" y2="170" stroke="#b91c1c" strokeWidth="3" />
        <rect x="370" y="75" width="50" height="65" fill="#b91c1c" rx="2" />
        <text x="433" y="46" fontSize="11" fill="#334155">High</text>
        <text x="433" y="79" fontSize="11" fontWeight="700" fill="#b91c1c">Open</text>
        <text x="433" y="143" fontSize="11" fontWeight="700" fill="#b91c1c">Close</text>
        <text x="433" y="173" fontSize="11" fill="#334155">Low</text>
      </svg>
    </FigureFrame>
  );
}

function RegulatorMapDiagram() {
  const bodies = [
    { name: "SEBI", scope: "Capital Markets", detail: "Stocks, F&O, Mutual Funds, Brokers, Depositories, IPOs", rule: "#1e3a8a" },
    { name: "RBI", scope: "Banking & Monetary", detail: "Banks, NBFCs, Repo Rate, Inflation, Forex, G-Secs", rule: "#171725" },
    { name: "IRDAI", scope: "Insurance", detail: "Life, Health, Motor, General Insurers & Claim Rules", rule: "#047857" },
    { name: "PFRDA", scope: "Pensions", detail: "National Pension System (NPS) & Atal Pension Yojana", rule: "#b91c1c" },
  ];
  return (
    <FigureFrame
      title="India's Financial Market Regulators"
      caption="Each regulator governs a distinct pillar of the financial system to prevent conflicts of interest and protect consumers."
    >
      <div className="divide-y divide-[#e5e7eb] border-t border-[#d1d5db]">
        {bodies.map((b) => (
          <div
            key={b.name}
            className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[90px_160px_1fr] sm:items-baseline sm:gap-4"
          >
            <span className="font-serif text-[16px] font-bold text-[#111827]">
              {b.name}
            </span>
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.03em] text-[#4b5563]">
              {b.scope}
            </span>
            <span className="text-[13.5px] text-[#374151]">{b.detail}</span>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function FundingStagesDiagram() {
  const stages = [
    { num: "01", label: "Bootstrapping", desc: "Founder savings & early cash flow" },
    { num: "02", label: "Angel & Seed", desc: "First outside cheques to validate product" },
    { num: "03", label: "Venture Capital", desc: "Series A–C capital to scale revenue" },
    { num: "04", label: "Private Equity", desc: "Late-stage growth before listing" },
    { num: "05", label: "IPO (Public)", desc: "Shares listed on NSE / BSE for all" },
  ];
  return (
    <FigureFrame
      title="Typical Startup Funding Progression (Pre-IPO to Public Listing)"
      caption="As business risk falls and revenue matures, companies unlock larger pools of capital — culminating in an Initial Public Offering."
    >
      <div className="grid grid-cols-1 gap-0 border-t border-[#d1d5db] sm:grid-cols-5">
        {stages.map((s, i) => (
          <div
            key={s.num}
            className="border-b border-[#e5e7eb] py-3 pr-3 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-3"
          >
            <div className="flex items-center justify-between text-[11px] font-bold text-[#94a3b8] tabular-nums">
              <span>{s.num}</span>
              {i < stages.length - 1 && <span className="hidden sm:inline">→</span>}
            </div>
            <div className="mt-1 text-[13.5px] font-semibold text-[#111827]">{s.label}</div>
            <div className="mt-0.5 text-[12px] leading-snug text-[#4b5563]">{s.desc}</div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function IpoProcessDiagram() {
  const steps = [
    { n: "1", t: "DRHP Filing", d: "Draft prospectus filed with SEBI detailing financials and risks." },
    { n: "2", t: "Price Band", d: "Company & merchant bankers announce indicative band (e.g. ₹480–₹505)." },
    { n: "3", t: "Bidding Window", d: "Open 3 working days for QIB, NII (HNI), and Retail investors." },
    { n: "4", t: "Allotment", d: "Shares credited to Demat; unallotted ASBA funds unlocked." },
    { n: "5", t: "Listing Day", d: "Stock begins trading live on NSE / BSE at 10:00 AM IST." },
  ];
  return (
    <FigureFrame
      title="How a Book-Built IPO Works in India (T+3 Timeline)"
      caption="Under SEBI's T+3 rule, shares typically list on the third working day after the IPO bidding window closes."
    >
      <div className="grid gap-4 border-t border-[#d1d5db] pt-3 sm:grid-cols-5">
        {steps.map((s) => (
          <div key={s.n} className="pt-1">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
              Step {s.n}
            </div>
            <div className="mt-1 text-[13.5px] font-semibold text-[#111827]">{s.t}</div>
            <p className="mt-1 text-[12px] leading-snug text-[#4b5563]">{s.d}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function PriceDiscoveryDiagram() {
  return (
    <FigureFrame
      title="Continuous Price Discovery — Bid vs Ask Matching"
      caption="A trade prints the instant a buyer's highest bid meets a seller's lowest ask. That execution price becomes the new Last Traded Price (LTP)."
    >
      <svg viewBox="0 0 600 180" className="h-auto w-full" role="img" aria-label="Bid and ask matching diagram">
        {/* Buyer side */}
        <rect x="24" y="34" width="180" height="106" fill="#fafafa" stroke="#d1d5db" />
        <text x="114" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">BEST BID (BUYER)</text>
        <text x="114" y="92" textAnchor="middle" fontSize="22" fontWeight="700" fill="#111827">₹1,249.50</text>
        <text x="114" y="118" textAnchor="middle" fontSize="11" fill="#4b5563">Highest price offered</text>

        {/* Center match */}
        <line x1="204" y1="87" x2="256" y2="87" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 3" />
        <rect x="256" y="54" width="88" height="66" fill="#ffffff" stroke="#d1d5db" />
        <text x="300" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6b7280">SPREAD</text>
        <text x="300" y="102" textAnchor="middle" fontSize="15" fontWeight="700" fill="#111827">₹0.50</text>
        <line x1="344" y1="87" x2="396" y2="87" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Seller side */}
        <rect x="396" y="34" width="180" height="106" fill="#fafafa" stroke="#d1d5db" />
        <text x="486" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b91c1c">BEST ASK (SELLER)</text>
        <text x="486" y="92" textAnchor="middle" fontSize="22" fontWeight="700" fill="#111827">₹1,250.00</text>
        <text x="486" y="118" textAnchor="middle" fontSize="11" fill="#4b5563">Lowest price demanded</text>

        <text x="300" y="164" textAnchor="middle" fontSize="11.5" fill="#4b5563">
          When a Market Buy hits ₹1,250.00 → Trade executes immediately &amp; LTP updates to ₹1,250.00
        </text>
      </svg>
    </FigureFrame>
  );
}

function IndexWeightingDiagram() {
  const weights = [
    { name: "Company A (High Free-Float)", total: 200000, floatPct: 75, color: "#1e3a8a" },
    { name: "Company B (Promoter-Heavy)", total: 200000, floatPct: 25, color: "#94a3b8" },
    { name: "Company C (Mid Size, High Float)", total: 120000, floatPct: 80, color: "#047857" },
  ];
  const floatMcaps = weights.map((w) => (w.total * w.floatPct) / 100);
  const sum = floatMcaps.reduce((a, b) => a + b, 0);

  return (
    <FigureFrame
      title="Illustrative Free-Float Market Cap Index Weighting"
      caption="Nifty 50 and Sensex weight stocks by shares available for public trading (free-float), not promoter-locked shares."
    >
      <div className="space-y-3.5">
        {weights.map((w, i) => {
          const share = (floatMcaps[i] / sum) * 100;
          return (
            <div key={w.name}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                <span className="font-semibold text-[#111827]">{w.name}</span>
                <span className="tabular-nums text-[#4b5563]">
                  Free-float mkt cap: ₹{(floatMcaps[i] / 1000).toFixed(0)}k Cr ({share.toFixed(1)}% index weight)
                </span>
              </div>
              <div className="h-3.5 w-full bg-[#f1f5f9]">
                <div
                  className="h-full"
                  style={{ width: `${share}%`, backgroundColor: w.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </FigureFrame>
  );
}

function TPlusOneDiagram() {
  const milestones = [
    { time: "T+0 · Trade Day", title: "Order Executed", desc: "Buyer and seller matched on NSE/BSE; contract note issued by evening." },
    { time: "T+0 · Evening", title: "Clearing & Netting", desc: "Clearing corp computes exact net shares & cash owed by each broker." },
    { time: "T+1 · Morning", title: "Pay-In", desc: "Cash debited from buyer's broker; shares pulled from seller's Demat." },
    { time: "T+1 · Afternoon", title: "Pay-Out & Credit", desc: "Shares credited to buyer's CDSL/NSDL Demat; cash sent to seller." },
  ];
  return (
    <FigureFrame
      title="India's T+1 Settlement Cycle"
      caption="T stands for Trade Day. Shares and cash settle one working day after the trade executes."
    >
      <div className="divide-y divide-[#e5e7eb] border-t-2 border-[#171725]">
        {milestones.map((m) => (
          <div
            key={m.time}
            className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[140px_160px_1fr] sm:items-baseline sm:gap-4"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.03em] text-[#b91c1c] tabular-nums">
              {m.time}
            </span>
            <span className="text-[13.5px] font-semibold text-[#111827]">{m.title}</span>
            <span className="text-[13px] text-[#4b5563]">{m.desc}</span>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function CorporateActionSplitDiagram() {
  return (
    <FigureFrame
      title="Illustrative 1:5 Stock Split (Face Value ₹10 → ₹2)"
      caption="A stock split increases share count and lowers share price proportionally — total investment value remains unchanged."
    >
      <svg viewBox="0 0 600 155" className="h-auto w-full" role="img" aria-label="Before and after 1 to 5 stock split comparison">
        <rect x="20" y="20" width="240" height="112" fill="#fafafa" stroke="#d1d5db" />
        <text x="140" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#374151">BEFORE SPLIT</text>
        <text x="140" y="74" textAnchor="middle" fontSize="14" fill="#374151">10 shares × ₹1,000</text>
        <text x="140" y="106" textAnchor="middle" fontSize="20" fontWeight="700" fill="#111827">Value: ₹10,000</text>

        <text x="300" y="82" textAnchor="middle" fontSize="22" fontWeight="700" fill="#6b7280">→</text>

        <rect x="340" y="20" width="240" height="112" fill="#fafafa" stroke="#d1d5db" />
        <text x="460" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827">AFTER 1:5 SPLIT</text>
        <text x="460" y="74" textAnchor="middle" fontSize="14" fill="#374151">50 shares × ₹200</text>
        <text x="460" y="106" textAnchor="middle" fontSize="20" fontWeight="700" fill="#111827">Value: ₹10,000</text>
      </svg>
    </FigureFrame>
  );
}

function MacroTransmissionDiagram() {
  const nodes = [
    { label: "RBI Repo Rate", sub: "Policy rate cut or hike" },
    { label: "Borrowing Costs", sub: "Loan & bond yields shift" },
    { label: "Demand & Margins", sub: "Consumer & corp spending" },
    { label: "Earnings & P/E", sub: "Profit growth & valuation" },
    { label: "Equity Prices", sub: "Nifty & sector repricing" },
  ];
  return (
    <FigureFrame
      title="How Interest Rates Flow Through to Stock Prices"
      caption="Higher rates lift borrowing costs and discount rates (often weighing on valuations); lower rates tend to support credit and equity multiples."
    >
      <div className="grid grid-cols-1 gap-0 border-t-2 border-[#171725] sm:grid-cols-5">
        {nodes.map((n, i) => (
          <div
            key={n.label}
            className="border-b border-[#e5e7eb] py-3 pr-2 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-3"
          >
            <div className="flex items-center justify-between text-[11px] font-bold text-[#94a3b8]">
              <span>0{i + 1}</span>
              {i < nodes.length - 1 && <span className="hidden sm:inline">→</span>}
            </div>
            <div className="mt-1 text-[13px] font-semibold text-[#111827]">{n.label}</div>
            <div className="mt-0.5 text-[11.5px] text-[#4b5563]">{n.sub}</div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function MarketDepthDiagram() {
  const bids = [
    { price: "₹1,249.50", qty: 420 },
    { price: "₹1,249.40", qty: 680 },
    { price: "₹1,249.30", qty: 1120 },
    { price: "₹1,249.20", qty: 350 },
    { price: "₹1,249.10", qty: 940 },
  ];
  const asks = [
    { price: "₹1,250.00", qty: 310 },
    { price: "₹1,250.10", qty: 590 },
    { price: "₹1,250.25", qty: 860 },
    { price: "₹1,250.40", qty: 1200 },
    { price: "₹1,250.50", qty: 440 },
  ];
  const maxQ = 1200;

  return (
    <FigureFrame
      title="Illustrative Level 2 Order Book (Top 5 Bid / Ask Depth)"
      caption="Horizontal bars visualize resting buyer demand (green) vs seller supply (crimson) at each price level."
    >
      <div className="grid gap-5 border-t-2 border-[#171725] pt-3 sm:grid-cols-2">
        <div>
          <div className="mb-2 flex justify-between text-[11px] font-bold uppercase tracking-wide text-[#047857]">
            <span>Bid Price</span>
            <span>Qty</span>
          </div>
          <div className="space-y-1.5">
            {bids.map((b) => (
              <div key={b.price} className="relative flex items-center justify-between px-2 py-1 text-[12.5px] tabular-nums">
                <div
                  className="absolute inset-y-0 right-0 bg-[#047857]/12"
                  style={{ width: `${(b.qty / maxQ) * 100}%` }}
                />
                <span className="relative font-semibold text-[#047857]">{b.price}</span>
                <span className="relative text-[#1f2937]">{b.qty.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-[11px] font-bold uppercase tracking-wide text-[#b91c1c]">
            <span>Ask Price</span>
            <span>Qty</span>
          </div>
          <div className="space-y-1.5">
            {asks.map((a) => (
              <div key={a.price} className="relative flex items-center justify-between px-2 py-1 text-[12.5px] tabular-nums">
                <div
                  className="absolute inset-y-0 left-0 bg-[#b91c1c]/12"
                  style={{ width: `${(a.qty / maxQ) * 100}%` }}
                />
                <span className="relative font-semibold text-[#b91c1c]">{a.price}</span>
                <span className="relative text-[#1f2937]">{a.qty.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FigureFrame>
  );
}

function EditorialIllustration({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-7 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="mx-auto block h-auto w-full max-w-[660px]"
        loading="lazy"
      />
      {caption && (
        <figcaption className="mt-2 text-[12.5px] italic text-[#6b7280]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Clean light-red editorial cover graphic shown at the top of chapters that do
 * not yet have a dedicated raster photo inside public/learn/. Matches the
 * dynamic 1200×630 LinkedIn / WhatsApp OG card palette.
 */
export function LearnChapterCoverGraphic({
  moduleSlug,
  chapterSlug,
  title,
}: {
  moduleSlug: string;
  chapterSlug: string;
  title: string;
}) {
  const src = `/api/learn/og?v=6&module=${encodeURIComponent(moduleSlug)}&chapter=${encodeURIComponent(chapterSlug)}`;
  return (
    <figure className="mt-6 overflow-hidden rounded-[3px] border border-[#d6c8be] bg-[#fffefb] shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={title}
        width={1200}
        height={630}
        className="block h-auto w-full"
        loading="eager"
      />
    </figure>
  );
}

function AllocationByAgeDiagram() {
  const bands = [
    { age: "Age 25 (Early Career)", equity: 75, debt: 15, gold: 10 },
    { age: "Age 35 (Growing Family)", equity: 65, debt: 25, gold: 10 },
    { age: "Age 45 (Peak Earning)", equity: 50, debt: 40, gold: 10 },
    { age: "Age 55+ (Near Retirement)", equity: 30, debt: 60, gold: 10 },
  ];
  return (
    <FigureFrame
      title="Illustrative Asset Allocation by Life Stage"
      caption="Rules of thumb only — actual mix depends on income stability, emergency fund readiness, dependents, and comfort with market swings."
    >
      <div className="mb-3 flex flex-wrap gap-5 text-[12px] text-[#374151]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#1e3a8a]" />
          Equity (Growth)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#64748b]" />
          Fixed Income / Debt (Stability)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#b45309]" />
          Gold (Inflation Hedge)
        </span>
      </div>
      <div className="space-y-3 border-t border-[#e5e7eb] pt-3">
        {bands.map((b) => (
          <div key={b.age}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[12.5px]">
              <span className="font-semibold text-[#111827]">{b.age}</span>
              <span className="tabular-nums text-[#4b5563]">
                {b.equity}% Eq · {b.debt}% Debt · {b.gold}% Gold
              </span>
            </div>
            <div className="flex h-5 w-full overflow-hidden bg-[#f1f5f9]">
              <div
                className="flex items-center justify-center bg-[#1e3a8a] text-[10.5px] font-semibold text-white tabular-nums"
                style={{ width: `${b.equity}%` }}
              >
                {b.equity}%
              </div>
              <div
                className="flex items-center justify-center bg-[#64748b] text-[10.5px] font-semibold text-white tabular-nums"
                style={{ width: `${b.debt}%` }}
              >
                {b.debt}%
              </div>
              <div
                className="flex items-center justify-center bg-[#b45309] text-[10.5px] font-semibold text-white tabular-nums"
                style={{ width: `${b.gold}%` }}
              >
                {b.gold}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function KiranaVsExchangeDiagram() {
  return (
    <FigureFrame
      title="How Trust Works: Neighborhood Kirana Store vs Stock Exchange"
      caption="In small face-to-face trade, personal familiarity enforces fairness. On national exchanges with crores of anonymous strangers, independent regulators replace handshakes."
    >
      <div className="grid gap-6 border-t border-[#d1d5db] pt-4 sm:grid-cols-2">
        <div>
          <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#4b5563]">
            Local Kirana Store
          </div>
          <ul className="mt-2 space-y-1.5 text-[13.5px] text-[#374151]">
            <li>• You know the shopkeeper by name</li>
            <li>• You see &amp; weigh rice in front of your eyes</li>
            <li>• Cash and goods swap hands instantly</li>
            <li>• Broken item? Walk back tomorrow morning</li>
          </ul>
        </div>
        <div className="border-t border-[#e5e7eb] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#1e3a8a]">
            Indian Stock Market (NSE / BSE)
          </div>
          <ul className="mt-2 space-y-1.5 text-[13.5px] text-[#374151]">
            <li>• Buyer &amp; seller never meet (anonymous strangers)</li>
            <li>• Audited quarterly reports replace visual checks</li>
            <li>• Clearing corps guarantee cash &amp; share delivery</li>
            <li>• Dispute or fraud? SEBI enforces &amp; SCORES resolves</li>
          </ul>
        </div>
      </div>
    </FigureFrame>
  );
}

function ThreeInOneAccountDiagram() {
  const accounts = [
    {
      num: "01",
      name: "Bank Account",
      holds: "Holds your money (₹)",
      example: "HDFC, SBI, ICICI Savings",
      action: "Funds debited on Buy; sale cash credited on T+1",
    },
    {
      num: "02",
      name: "Trading Account",
      holds: "Places Buy / Sell orders",
      example: "Your Broker App / Web Terminal",
      action: "Checks margins & routes orders to NSE / BSE",
    },
    {
      num: "03",
      name: "Demat Account",
      holds: "Holds your shares digitally",
      example: "CDSL or NSDL (via your DP)",
      action: "Shares credited on Buy (T+1); debited on Sell",
    },
  ];
  return (
    <FigureFrame
      title="How Your Three Linked Accounts Work Together"
      caption="Think of your Bank as your wallet, your Trading account as the checkout counter, and your Demat account as your locker."
    >
      <div className="grid grid-cols-1 gap-0 border-t-2 border-[#171725] sm:grid-cols-3">
        {accounts.map((a, i) => (
          <div
            key={a.num}
            className="border-b border-[#e5e7eb] py-4 pr-3 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-4"
          >
            <div className="flex items-center justify-between text-[11px] font-bold text-[#64748b] tabular-nums">
              <span>{a.num}</span>
              {i < accounts.length - 1 && <span className="hidden sm:inline">↔</span>}
            </div>
            <div className="mt-1 font-serif text-[16px] font-semibold text-[#111827]">
              {a.name}
            </div>
            <div className="mt-0.5 text-[12.5px] font-medium text-[#1e3a8a]">
              {a.holds}
            </div>
            <div className="mt-2 text-[12px] text-[#4b5563]">
              <strong>Where:</strong> {a.example}
            </div>
            <div className="mt-1 text-[12px] leading-snug text-[#4b5563]">
              <strong>Role:</strong> {a.action}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function KoraLoomsCapTableDiagram() {
  const rows = [
    { stage: "Day 1 · Incorporation", val: "₹1 Cr", rohan: 100, angels: 0, vc: 0, pe: 0, pub: 0, rohanVal: "₹1 Cr" },
    { stage: "Seed · Friends & Angels", val: "₹10 Cr", rohan: 80, angels: 20, vc: 0, pe: 0, pub: 0, rohanVal: "₹8 Cr" },
    { stage: "Series A · VC", val: "₹90 Cr", rohan: 66.67, angels: 16.67, vc: 16.67, pe: 0, pub: 0, rohanVal: "₹60 Cr" },
    { stage: "Series B · Growth VC", val: "₹200 Cr", rohan: 50, angels: 12.5, vc: 37.5, pe: 0, pub: 0, rohanVal: "₹100 Cr" },
    { stage: "Private Equity (PE)", val: "₹750 Cr", rohan: 40, angels: 10, vc: 30, pe: 20, pub: 0, rohanVal: "₹300 Cr" },
    { stage: "IPO (₹500/sh Fresh)", val: "₹1,500 Cr", rohan: 33.33, angels: 8.33, vc: 25, pe: 16.67, pub: 16.67, rohanVal: "₹500 Cr" },
  ];
  return (
    <FigureFrame
      title="Kora Looms — Smaller Slice %, Much Larger Rupee Pie"
      caption="As new shares are issued, Rohan's percentage stake shrinks from 100% to 33.3% — yet his paper net worth grows 500× from ₹1 Cr to ₹500 Cr."
    >
      <div className="mb-3 flex flex-wrap gap-4 text-[11.5px] text-[#374151]">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-[#1e3a8a]" />Rohan (Founder)</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-[#047857]" />Angels</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-[#64748b]" />VC (Series A+B)</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-[#b45309]" />PE</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-[#b91c1c]" />Public (IPO)</span>
      </div>
      <div className="space-y-2.5 border-t border-[#e5e7eb] pt-3">
        {rows.map((r) => (
          <div key={r.stage} className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_1fr_110px] sm:items-center sm:gap-3">
            <div className="text-[12px]">
              <div className="font-semibold text-[#111827]">{r.stage}</div>
              <div className="text-[11px] text-[#64748b] tabular-nums">Post-money: {r.val}</div>
            </div>
            <div className="flex h-5 w-full overflow-hidden bg-[#f1f5f9]">
              <div className="bg-[#1e3a8a]" style={{ width: `${r.rohan}%` }} title={`Rohan: ${r.rohan}%`} />
              {r.angels > 0 && <div className="bg-[#047857]" style={{ width: `${r.angels}%` }} title={`Angels: ${r.angels}%`} />}
              {r.vc > 0 && <div className="bg-[#64748b]" style={{ width: `${r.vc}%` }} title={`VC: ${r.vc}%`} />}
              {r.pe > 0 && <div className="bg-[#b45309]" style={{ width: `${r.pe}%` }} title={`PE: ${r.pe}%`} />}
              {r.pub > 0 && <div className="bg-[#b91c1c]" style={{ width: `${r.pub}%` }} title={`Public: ${r.pub}%`} />}
            </div>
            <div className="text-left text-[12px] font-semibold tabular-nums text-[#111827] sm:text-right">
              {r.rohan.toFixed(1)}% ({r.rohanVal})
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function IpoQuotasComparisonDiagram() {
  const routes = [
    {
      label: "Standard Profitable Route",
      sub: "Meets SEBI 3-year profit & net-worth norms",
      qib: 50,
      nii: 15,
      retail: 35,
    },
    {
      label: "Alternate / Non-Profit Track",
      sub: "Higher institutional vetting (e.g. high-growth loss-making firms)",
      qib: 75,
      nii: 15,
      retail: 10,
    },
  ];
  return (
    <FigureFrame
      title="Mainboard IPO Quota Split in India (SEBI Rules)"
      caption="NII (15%) is further divided into 1/3 for sNII (₹2–10 lakh applications) and 2/3 for bNII (₹10 lakh+ applications)."
    >
      <div className="mb-3 flex flex-wrap gap-5 text-[12px] text-[#374151]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#1e3a8a]" />
          QIB (Mutual Funds, FIIs, Banks)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#64748b]" />
          NII / HNI (&gt; ₹2 Lakh)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#b91c1c]" />
          Retail (≤ ₹2 Lakh)
        </span>
      </div>
      <div className="space-y-4 border-t border-[#e5e7eb] pt-3">
        {routes.map((r) => (
          <div key={r.label}>
            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
              <span className="font-semibold text-[#111827]">{r.label}</span>
              <span className="text-[11.5px] text-[#64748b]">{r.sub}</span>
            </div>
            <div className="flex h-6 w-full overflow-hidden bg-[#f1f5f9]">
              <div
                className="flex items-center justify-center bg-[#1e3a8a] text-[11px] font-semibold text-white tabular-nums"
                style={{ width: `${r.qib}%` }}
              >
                QIB {r.qib}%
              </div>
              <div
                className="flex items-center justify-center bg-[#64748b] text-[11px] font-semibold text-white tabular-nums"
                style={{ width: `${r.nii}%` }}
              >
                NII {r.nii}%
              </div>
              <div
                className="flex items-center justify-center bg-[#b91c1c] text-[11px] font-semibold text-white tabular-nums"
                style={{ width: `${r.retail}%` }}
              >
                {r.retail}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function CagrVsAbsoluteDiagram() {
  const cases = [
    { label: "Swing A (6 months)", abs: 12, cagr: 25.44, note: "₹1L → ₹1.12L" },
    { label: "Stock B (2 years)", abs: 50, cagr: 22.47, note: "₹1L → ₹1.50L" },
    { label: "Fund C (6 years)", abs: 100, cagr: 12.25, note: "₹1L → ₹2.00L" },
  ];
  return (
    <FigureFrame
      title="Why Absolute Return Tricks Beginners (Absolute % vs Annualized CAGR)"
      caption="Fund C doubled your money (+100%), yet Stock B grew almost twice as fast per year. Always compare different time horizons using CAGR."
    >
      <div className="mb-3 flex flex-wrap gap-5 text-[12px] text-[#374151]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#94a3b8]" />
          Absolute Total Return (%)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#047857]" />
          Annualized Return / CAGR (% p.a.)
        </span>
      </div>
      <div className="space-y-4 border-t border-[#e5e7eb] pt-3">
        {cases.map((c) => (
          <div key={c.label} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[155px_1fr] sm:items-center sm:gap-3">
            <div className="text-[12.5px]">
              <div className="font-semibold text-[#111827]">{c.label}</div>
              <div className="text-[11px] text-[#64748b] tabular-nums">{c.note}</div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-full max-w-[380px] bg-[#f1f5f9]">
                  <div className="h-full bg-[#94a3b8]" style={{ width: `${c.abs}%` }} />
                </div>
                <span className="w-16 text-[11.5px] font-medium tabular-nums text-[#475569]">
                  +{c.abs}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-full max-w-[380px] bg-[#f1f5f9]">
                  <div className="h-full bg-[#047857]" style={{ width: `${c.cagr}%` }} />
                </div>
                <span className="w-20 text-[11.5px] font-semibold tabular-nums text-[#047857]">
                  {c.cagr.toFixed(1)}% p.a.
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function LongVsShortDiagram() {
  return (
    <FigureFrame
      title="Going Long vs Going Short — Intraday Direction Visual"
      caption="In India's cash equity market, retail investors can go Short strictly intraday (MIS) and must buy back before 3:30 PM IST."
    >
      <div className="grid gap-6 border-t-2 border-[#171725] pt-4 sm:grid-cols-2">
        <div>
          <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#047857]">
            Going Long (Bullish View)
          </div>
          <div className="mt-2 space-y-1.5 text-[13px] text-[#374151] tabular-nums">
            <div><strong>Step 1:</strong> Buy 100 shares @ <strong>₹1,000</strong></div>
            <div><strong>Step 2:</strong> Price climbs to <strong>₹1,080</strong></div>
            <div><strong>Step 3:</strong> Sell 100 shares @ <strong>₹1,080</strong></div>
            <div className="pt-1 font-semibold text-[#047857]">Profit: +₹8,000 (if down to ₹950 → −₹5,000)</div>
          </div>
        </div>
        <div className="border-t border-[#e5e7eb] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#b91c1c]">
            Going Short (Bearish View)
          </div>
          <div className="mt-2 space-y-1.5 text-[13px] text-[#374151] tabular-nums">
            <div><strong>Step 1:</strong> Sell first 100 shares @ <strong>₹1,000</strong></div>
            <div><strong>Step 2:</strong> Price falls to <strong>₹920</strong></div>
            <div><strong>Step 3:</strong> Buy back 100 shares @ <strong>₹920</strong></div>
            <div className="pt-1 font-semibold text-[#047857]">Profit: +₹8,000 (if up to ₹1,120 → −₹12,000)</div>
          </div>
        </div>
      </div>
    </FigureFrame>
  );
}

function OrderTypesVisualDiagram() {
  const rows = [
    {
      name: "Market Order",
      rule: "Executes NOW at best available price",
      example: "Kora Looms Ask is ₹500.20 → fills immediately near ₹500.20",
      guarantees: "Guarantees fill · NOT exact price",
    },
    {
      name: "Limit Order",
      rule: "Executes ONLY at your price or better",
      example: "Buy Limit ₹495 → waits silently until price hits ₹495 or lower",
      guarantees: "Guarantees price · NOT fill",
    },
    {
      name: "Stop-Loss Limit (SL)",
      rule: "Dormant until Trigger hits, then fires Limit",
      example: "Trigger ₹480, Limit ₹478 → protects your ₹500 Buy if stock drops",
      guarantees: "Caps downside with price floor",
    },
    {
      name: "GTT (Good Till Triggered)",
      rule: "Stays active up to 1 year across sessions",
      example: "Auto-sells at ₹620 target OR ₹460 stop without watching daily",
      guarantees: "Set-and-forget automation",
    },
  ];
  return (
    <FigureFrame
      title="Four Core Order Types — Kora Looms Trading at ₹500"
      caption="Choose Limit orders for calm delivery buying; use Stop-Loss Limit (SL) to automate downside protection."
    >
      <div className="divide-y divide-[#e5e7eb] border-t-2 border-[#171725]">
        {rows.map((r) => (
          <div
            key={r.name}
            className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[165px_1fr_195px] sm:items-baseline sm:gap-4"
          >
            <div className="text-[13px] font-semibold text-[#111827]">{r.name}</div>
            <div className="text-[12.5px] text-[#374151]">
              <div>{r.rule}</div>
              <div className="mt-0.5 text-[11.5px] text-[#64748b]">{r.example}</div>
            </div>
            <div className="text-[11.5px] font-medium text-[#1e3a8a] sm:text-right">
              {r.guarantees}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function DividendTimelineDiagram() {
  const dates = [
    { step: "Step 1", label: "Declaration Date", desc: "Board announces ₹10/share dividend & future Record Date." },
    { step: "Step 2", label: "Last Day to Buy", desc: "Final trading day (1 day BEFORE Ex-Date) to qualify." },
    { step: "Step 3", label: "Ex-Date = Record Date*", desc: "Price drops ~₹10; buyers from today onward miss payout." },
    { step: "Step 4", label: "Payout Date", desc: "Cash credited straight to your linked bank account (~15–30 days)." },
  ];
  return (
    <FigureFrame
      title="Corporate Action Eligibility Timeline (India T+1 Rule)"
      caption="*Under T+1 settlement, Ex-Date and Record Date typically fall on the same working day. To qualify, buy at least 1 trading day BEFORE the Ex-Date."
    >
      <div className="grid grid-cols-1 gap-4 border-t-2 border-[#171725] pt-3 sm:grid-cols-4">
        {dates.map((d) => (
          <div key={d.label}>
            <div className="text-[10.5px] font-bold uppercase tracking-wide text-[#6b7280]">
              {d.step}
            </div>
            <div className="mt-1 text-[13px] font-semibold text-[#111827]">{d.label}</div>
            <p className="mt-1 text-[12px] leading-snug text-[#4b5563]">{d.desc}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function StreetExpectationsDiagram() {
  const items = [
    {
      label: "Case A: Big Beat",
      street: 20,
      actual: 32,
      reaction: "Stock rallies +6%",
      color: "#047857",
    },
    {
      label: "Case B: 'Good' Miss",
      street: 35,
      actual: 20,
      reaction: "Stock falls −7%",
      color: "#b91c1c",
    },
  ];
  return (
    <FigureFrame
      title="Why Great Profit Growth (+20%) Can Still Drop a Stock"
      caption="Stock prices react to Actual Earnings vs Street Expectations — not whether profit growth looks positive in isolation."
    >
      <div className="mb-3 flex flex-wrap gap-5 text-[12px] text-[#374151]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#94a3b8]" />
          Analyst / Street Expectation (YoY Profit Growth)
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#1e3a8a]" />
          Actual Reported Profit Growth
        </span>
      </div>
      <div className="space-y-4 border-t border-[#e5e7eb] pt-3">
        {items.map((it) => (
          <div key={it.label} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr_130px] sm:items-center sm:gap-3">
            <div className="text-[12.5px] font-semibold text-[#111827]">{it.label}</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-full max-w-[340px] bg-[#f1f5f9]">
                  <div className="h-full bg-[#94a3b8]" style={{ width: `${(it.street / 40) * 100}%` }} />
                </div>
                <span className="w-12 text-[11.5px] tabular-nums text-[#475569]">+{it.street}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-full max-w-[340px] bg-[#f1f5f9]">
                  <div className="h-full bg-[#1e3a8a]" style={{ width: `${(it.actual / 40) * 100}%` }} />
                </div>
                <span className="w-12 text-[11.5px] font-semibold tabular-nums text-[#1e3a8a]">+{it.actual}%</span>
              </div>
            </div>
            <div className="text-[12.5px] font-semibold sm:text-right" style={{ color: it.color }}>
              {it.reaction}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function AnalysisPillarsDiagram() {
  const pillars = [
    {
      name: "Fundamental Analysis",
      asks: "Is this business healthy & fairly priced?",
      tools: "P&L, Balance Sheet, Cash Flow, P/E, ROE, Debt",
      horizon: "Long term (3–15+ yrs)",
      next: "Covered in Module 4",
    },
    {
      name: "Technical Analysis",
      asks: "What are price & volume doing right now?",
      tools: "Candlesticks, Support/Resistance, Moving Avg, RSI",
      horizon: "Short to medium term (days–months)",
      next: "Covered in Module 5",
    },
    {
      name: "Quantitative Analysis",
      asks: "What do probabilities & rules show?",
      tools: "Backtesting, factor models, risk-reward math",
      horizon: "Systematic (any timeframe)",
      next: "Modules 8–10 & 12",
    },
  ];
  return (
    <FigureFrame
      title="Three Disciplined Ways to Study the Market (Instead of Tips)"
      caption="Successful market participants combine clear research frameworks with strict risk sizing — never WhatsApp tips or guesswork."
    >
      <div className="grid grid-cols-1 gap-0 border-t-2 border-[#171725] sm:grid-cols-3">
        {pillars.map((p) => (
          <div
            key={p.name}
            className="border-b border-[#e5e7eb] py-4 pr-3 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-4"
          >
            <div className="font-serif text-[16px] font-semibold text-[#111827]">
              {p.name}
            </div>
            <p className="mt-1 text-[12.5px] font-medium text-[#1e3a8a]">
              {p.asks}
            </p>
            <div className="mt-2.5 text-[12px] leading-snug text-[#374151]">
              <strong>Tools:</strong> {p.tools}
            </div>
            <div className="mt-1 text-[12px] text-[#4b5563]">
              <strong>Horizon:</strong> {p.horizon}
            </div>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#64748b]">
              {p.next}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function TerpRightsIssueDiagram() {
  return (
    <FigureFrame
      title="Illustrative 1:4 Rights Issue — Theoretical Ex-Rights Price (TERP)"
      caption="When existing owners buy 1 discounted share at ₹400 for every 4 held at ₹500, the blended post-issue fair price adjusts smoothly to ₹480."
    >
      <div className="grid grid-cols-1 gap-0 border-t-2 border-[#171725] text-[13px] sm:grid-cols-3">
        <div className="border-b border-[#e5e7eb] py-3.5 pr-3 sm:border-b-0 sm:border-r sm:px-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[#6b7280]">
            Existing Holding
          </div>
          <div className="mt-1 font-semibold tabular-nums text-[#111827]">
            100 shares × ₹500
          </div>
          <div className="mt-0.5 tabular-nums text-[#4b5563]">Value: ₹50,000</div>
        </div>
        <div className="border-b border-[#e5e7eb] py-3.5 pr-3 sm:border-b-0 sm:border-r sm:px-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[#6b7280]">
            Rights Bought (1:4)
          </div>
          <div className="mt-1 font-semibold tabular-nums text-[#111827]">
            +25 shares × ₹400
          </div>
          <div className="mt-0.5 tabular-nums text-[#4b5563]">Cash Paid: ₹10,000</div>
        </div>
        <div className="py-3.5 sm:px-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[#1e3a8a]">
            Blended Post-Rights (TERP)
          </div>
          <div className="mt-1 font-semibold tabular-nums text-[#1e3a8a]">
            125 shares × ₹480
          </div>
          <div className="mt-0.5 tabular-nums text-[#374151]">Total: ₹60,000 (₹60k ÷ 125)</div>
        </div>
      </div>
    </FigureFrame>
  );
}

export function LearnVisualBlock({
  id,
  dbVisual,
  lang = "en",
}: {
  id: string;
  dbVisual?: LearningVisual;
  lang?: "en" | "bn";
}) {
  if (dbVisual && dbVisual.svgMarkup.trim()) {
    const useBn = lang === "bn" && Boolean(dbVisual.bnSvgMarkup?.trim());
    const activeTitle = (lang === "bn" && dbVisual.bnTitle?.trim()) || dbVisual.title;
    const activeCaption = (lang === "bn" && dbVisual.bnCaption?.trim()) || dbVisual.caption;
    const activeSvg = useBn ? dbVisual.bnSvgMarkup! : dbVisual.svgMarkup;
    return (
      <figure className="my-3 border-y border-[#cbd5e1] py-2.5">
        <div
          className="mb-2 text-[12px] font-bold uppercase tracking-[0.04em] text-[#1e3a8a]"
          style={
            lang === "bn"
              ? { fontFamily: "var(--font-bengali), sans-serif" }
              : undefined
          }
        >
          {activeTitle}
        </div>
        <div
          className="w-full [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
          dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(activeSvg) }}
        />
        {activeCaption && (
          <figcaption
            className="mt-2 text-[12px] leading-snug text-[#475569]"
            style={
              lang === "bn"
                ? { fontFamily: "var(--font-bengali), sans-serif" }
                : undefined
            }
          >
            {activeCaption}
          </figcaption>
        )}
      </figure>
    );
  }
  switch (id) {
    case "img-ch1-saving":
      return (
        <EditorialIllustration
          src="/learn/ch1-saving-vs-inflation.jpg"
          alt="Illustration comparing idle cash leaking due to inflation versus disciplined investing growing like a tree"
          caption="Idle savings steadily leak purchasing power to inflation, while invested capital compounds over time."
        />
      );
    case "img-ch3-intermediaries":
      return (
        <EditorialIllustration
          src="/learn/ch3-market-intermediaries.jpg"
          alt="Illustration of market intermediaries connecting an investor to the exchange, clearing guarantee, and depository"
          caption="Regulated intermediaries work quietly behind the scenes every time you buy or sell a share."
        />
      );
    case "img-ch4-funding":
      return (
        <figure className="my-7 text-center">
          <svg
            viewBox="0 0 640 160"
            className="mx-auto h-auto w-full max-w-[600px]"
            role="img"
            aria-label="Line-art progression of a small workshop growing into a funded factory and public exchange"
          >
            {/* Ground line */}
            <line x1="30" y1="126" x2="610" y2="126" stroke="#111827" strokeWidth="1.5" />
            {/* Small shop (Seed) */}
            <rect x="65" y="88" width="64" height="38" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
            <path d="M58 88 L97 62 L136 88 Z" fill="#fafafa" stroke="#111827" strokeWidth="1.8" />
            <rect x="89" y="102" width="16" height="24" fill="#047857" fillOpacity="0.18" stroke="#111827" strokeWidth="1.2" />
            <text x="97" y="146" textAnchor="middle" fontSize="11.5" fill="#4b5563">Seed Workshop</text>

            {/* Connecting curve */}
            <path d="M148 96 Q190 70 232 90" fill="none" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Growth office (VC / PE) */}
            <rect x="255" y="56" width="90" height="70" fill="#fafafa" stroke="#111827" strokeWidth="1.8" />
            <line x1="273" y1="74" x2="293" y2="74" stroke="#111827" strokeWidth="1.4" />
            <line x1="307" y1="74" x2="327" y2="74" stroke="#111827" strokeWidth="1.4" />
            <line x1="273" y1="92" x2="293" y2="92" stroke="#111827" strokeWidth="1.4" />
            <line x1="307" y1="92" x2="327" y2="92" stroke="#111827" strokeWidth="1.4" />
            <rect x="290" y="104" width="20" height="22" fill="#047857" fillOpacity="0.18" stroke="#111827" strokeWidth="1.2" />
            <text x="300" y="146" textAnchor="middle" fontSize="11.5" fill="#4b5563">VC &amp; PE Expansion</text>

            {/* Connecting curve */}
            <path d="M362 82 Q410 48 456 68" fill="none" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Exchange building (IPO) */}
            <path d="M472 56 L530 28 L588 56 Z" fill="#fafafa" stroke="#111827" strokeWidth="1.8" />
            <rect x="480" y="56" width="100" height="70" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
            <line x1="498" y1="64" x2="498" y2="118" stroke="#1e3a8a" strokeWidth="3" />
            <line x1="519" y1="64" x2="519" y2="118" stroke="#1e3a8a" strokeWidth="3" />
            <line x1="541" y1="64" x2="541" y2="118" stroke="#1e3a8a" strokeWidth="3" />
            <line x1="562" y1="64" x2="562" y2="118" stroke="#1e3a8a" strokeWidth="3" />
            <text x="530" y="146" textAnchor="middle" fontSize="11.5" fill="#4b5563">Public Listing (IPO)</text>
          </svg>
          <figcaption className="mt-2 text-[12.5px] italic text-[#6b7280]">
            Every listed giant once started as a small private workshop funded by early believers before raising institutional growth capital.
          </figcaption>
        </figure>
      );
    case "img-ch5-ipo":
      return (
        <figure className="my-7 text-center">
          <svg
            viewBox="0 0 640 160"
            className="mx-auto h-auto w-full max-w-[600px]"
            role="img"
            aria-label="Line-art sketch of a company filing a prospectus, collecting bids, and listing on the exchange"
          >
            <line x1="30" y1="126" x2="610" y2="126" stroke="#111827" strokeWidth="1.5" />
            {/* Prospectus doc */}
            <rect x="70" y="46" width="66" height="80" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
            <line x1="84" y1="64" x2="122" y2="64" stroke="#111827" strokeWidth="1.6" />
            <line x1="84" y1="78" x2="122" y2="78" stroke="#6b7280" strokeWidth="1.3" />
            <line x1="84" y1="90" x2="116" y2="90" stroke="#6b7280" strokeWidth="1.3" />
            <line x1="84" y1="102" x2="122" y2="102" stroke="#6b7280" strokeWidth="1.3" />
            <text x="103" y="146" textAnchor="middle" fontSize="11.5" fill="#4b5563">RHP Filing</text>

            <path d="M156 86 L236 86" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Bid box */}
            <rect x="260" y="54" width="118" height="72" fill="#fafafa" stroke="#111827" strokeWidth="1.8" />
            <rect x="292" y="42" width="54" height="12" fill="#b91c1c" fillOpacity="0.16" stroke="#111827" strokeWidth="1.4" />
            <line x1="302" y1="48" x2="336" y2="48" stroke="#b91c1c" strokeWidth="2" />
            <text x="319" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">ASBA BIDS</text>
            <text x="319" y="146" textAnchor="middle" fontSize="11.5" fill="#4b5563">3-Day Bidding</text>

            <path d="M402 86 L482 86" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Exchange bell / chart */}
            <path d="M510 100 C510 68 522 50 538 50 C554 50 566 68 566 100 Z" fill="#fafafa" stroke="#111827" strokeWidth="1.8" />
            <circle cx="538" cy="44" r="5" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
            <line x1="504" y1="100" x2="572" y2="100" stroke="#111827" strokeWidth="2" />
            <circle cx="538" cy="107" r="5" fill="#b91c1c" />
            <text x="538" y="146" textAnchor="middle" fontSize="11.5" fill="#4b5563">Listing Bell (T+3)</text>
          </svg>
          <figcaption className="mt-2 text-[12.5px] italic text-[#6b7280]">
            From formal prospectus review to ASBA bidding and the opening bell on listing day.
          </figcaption>
        </figure>
      );
    case "why-cash-loses-grid":
      return <WhyCashLosesGrid />;
    case "inflation-vs-investing":
      return <InflationVsInvestingChart />;
    case "asset-risk-return":
      return <AssetRiskReturnMatrix />;
    case "three-rules-grid":
      return <ThreeRulesGrid />;
    case "market-ecosystem":
      return <MarketEcosystemFlow />;
    case "candlestick-anatomy":
      return <CandlestickAnatomy />;
    case "regulator-map":
      return <RegulatorMapDiagram />;
    case "funding-stages":
      return <FundingStagesDiagram />;
    case "ipo-process":
      return <IpoProcessDiagram />;
    case "price-discovery":
      return <PriceDiscoveryDiagram />;
    case "index-weighting":
      return <IndexWeightingDiagram />;
    case "t-plus-one":
      return <TPlusOneDiagram />;
    case "corporate-action-split":
      return <CorporateActionSplitDiagram />;
    case "macro-transmission":
      return <MacroTransmissionDiagram />;
    case "market-depth":
      return <MarketDepthDiagram />;
    case "ch1-allocation-age":
      return <AllocationByAgeDiagram />;
    case "ch2-kirana-to-exchange":
      return <KiranaVsExchangeDiagram />;
    case "ch3-three-in-one":
      return <ThreeInOneAccountDiagram />;
    case "ch4-cap-table-bars":
      return <KoraLoomsCapTableDiagram />;
    case "ch5-ipo-quotas":
      return <IpoQuotasComparisonDiagram />;
    case "ch6-cagr-vs-abs":
      return <CagrVsAbsoluteDiagram />;
    case "ch8-long-vs-short":
      return <LongVsShortDiagram />;
    case "ch9-order-types-flow":
      return <OrderTypesVisualDiagram />;
    case "ch11-dividend-timeline":
      return <DividendTimelineDiagram />;
    case "ch12-street-expectations":
      return <StreetExpectationsDiagram />;
    case "ch13-analysis-pillars":
      return <AnalysisPillarsDiagram />;
    case "ch14-terp-example":
      return <TerpRightsIssueDiagram />;
    default:
      return renderPolityVisual(id) ?? renderHistoryVisual(id, lang);
  }
}
