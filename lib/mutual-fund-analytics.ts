export interface NavPoint {
  date: string; // YYYY-MM-DD
  iso: number;
  nav: number;
}

export interface MutualFundReturns {
  w1: number | null;
  m1: number | null;
  m3: number | null;
  m6: number | null;
  y1: number | null;
  y3: number | null;
  y5: number | null;
  inception: number | null;
}

export interface MutualFundQuant {
  stdDev: number | null;
  meanReturn: number | null;
  sharpe: number | null;
  sortino: number | null;
  alpha: number | null;
  beta: number | null;
  maxDrawdown: number | null;
  riskLevel:
    | "Low"
    | "Low to Moderate"
    | "Moderate"
    | "Moderately High"
    | "High"
    | "Very High";
  riskScore: number; // 1..6
  dataPointsUsed: number;
}

export interface MutualFundPeerSummary {
  code: number;
  name: string;
  category: string;
  nav: number;
  date: string;
  returns: MutualFundReturns;
}

export interface MutualFundAnalysis {
  code: number;
  schemeName: string;
  fundHouse: string;
  schemeType: string;
  schemeCategory: string;
  latestNav: number;
  latestDate: string;
  prevNav: number | null;
  dayChange: number | null;
  dayChangePct: number | null;
  high52: number | null;
  low52: number | null;
  inceptionDate: string;
  chartSeries: NavPoint[]; // chronological ascending, downsampled <= 360 pts
  returns: MutualFundReturns;
  quant: MutualFundQuant;
  peers: MutualFundPeerSummary[];
  updatedAt: string;
}

const RISK_FREE_RATE = 0.065; // ~6.5% India 91-day T-bill proxy

export const PEER_GROUPS: Record<string, number[]> = {
  flexicap: [122639, 125497, 118834, 120586],
  largecap: [120586, 118825, 119062, 120716],
  midcap: [118989, 119775, 127042, 120505],
  smallcap: [118778, 120828, 125497, 125354],
  elss: [120503, 122639, 119242, 120847],
  index: [120716, 120620, 147794, 149325],
};

function parseMfDate(raw: string): { date: string; iso: number } | null {
  // Format: DD-MM-YYYY
  const parts = raw.split("-");
  if (parts.length !== 3) return null;
  const dd = Number(parts[0]);
  const mm = Number(parts[1]);
  const yyyy = Number(parts[2]);
  if (!dd || !mm || !yyyy) return null;
  const dt = Date.UTC(yyyy, mm - 1, dd);
  return {
    date: `${yyyy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`,
    iso: dt,
  };
}

function findNavAtOrBefore(seriesAsc: NavPoint[], targetIso: number): NavPoint | null {
  let lo = 0;
  let hi = seriesAsc.length - 1;
  let best = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (seriesAsc[mid].iso <= targetIso) {
      best = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return best >= 0 ? seriesAsc[best] : null;
}

function computeReturn(
  seriesAsc: NavPoint[],
  daysAgo: number,
  annualizeYears?: number
): number | null {
  if (seriesAsc.length < 2) return null;
  const last = seriesAsc[seriesAsc.length - 1];
  const target = last.iso - daysAgo * 86_400_000;
  const start = findNavAtOrBefore(seriesAsc, target);
  if (!start || start.nav <= 0 || start.iso >= last.iso) return null;
  // Require start to be within reasonable tolerance of target
  const maxDriftDays = daysAgo <= 14 ? 5 : 20;
  if (Math.abs(target - start.iso) > maxDriftDays * 86_400_000) return null;

  const ratio = last.nav / start.nav;
  if (annualizeYears && annualizeYears >= 1) {
    return Number(((Math.pow(ratio, 1 / annualizeYears) - 1) * 100).toFixed(2));
  }
  return Number(((ratio - 1) * 100).toFixed(2));
}

function computeInceptionCagr(seriesAsc: NavPoint[]): number | null {
  if (seriesAsc.length < 2) return null;
  const first = seriesAsc[0];
  const last = seriesAsc[seriesAsc.length - 1];
  const years = (last.iso - first.iso) / (365.25 * 86_400_000);
  if (years < 0.05 || first.nav <= 0) return null;
  const ratio = last.nav / first.nav;
  if (years < 1) return Number(((ratio - 1) * 100).toFixed(2));
  return Number(((Math.pow(ratio, 1 / years) - 1) * 100).toFixed(2));
}

async function fetchNiftyDailyMap(): Promise<Map<string, number>> {
  const map = new Map<string, number>();
  try {
    const res = await fetch(
      "https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEI?range=3y&interval=1d",
      {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      }
    );
    if (!res.ok) return map;
    const json = (await res.json()) as {
      chart?: {
        result?: Array<{
          timestamp?: number[];
          indicators?: { quote?: Array<{ close?: Array<number | null> }> };
        }>;
      };
    };
    const result = json.chart?.result?.[0];
    const ts = result?.timestamp ?? [];
    const closes = result?.indicators?.quote?.[0]?.close ?? [];
    for (let i = 0; i < ts.length; i++) {
      const c = closes[i];
      if (typeof c === "number" && Number.isFinite(c) && c > 0) {
        const d = new Date(ts[i] * 1000).toISOString().slice(0, 10);
        map.set(d, c);
      }
    }
  } catch {
    // Non-fatal: Alpha/Beta simply show N/A
  }
  return map;
}

function classifyRisk(category: string, stdDev: number | null): {
  level: MutualFundQuant["riskLevel"];
  score: number;
} {
  const cat = category.toLowerCase();
  if (/overnight|liquid/.test(cat)) return { level: "Low", score: 1 };
  if (/money market|ultra short|low duration/.test(cat))
    return { level: "Low to Moderate", score: 2 };
  if (/short duration|corporate bond|banking and psu|gilt|debt/.test(cat))
    return { level: "Moderate", score: 3 };
  if (/conservative hybrid|arbitrage/.test(cat))
    return { level: "Moderately High", score: 4 };
  if (stdDev !== null) {
    if (stdDev < 3) return { level: "Low", score: 1 };
    if (stdDev < 6) return { level: "Low to Moderate", score: 2 };
    if (stdDev < 10) return { level: "Moderate", score: 3 };
    if (stdDev < 13) return { level: "Moderately High", score: 4 };
    if (stdDev < 16) return { level: "High", score: 5 };
    return { level: "Very High", score: 6 };
  }
  if (/balanced|hybrid/.test(cat)) return { level: "High", score: 5 };
  return { level: "Very High", score: 6 };
}

function pickPeerGroup(category: string, name: string): number[] {
  const text = `${category} ${name}`.toLowerCase();
  if (/small cap/.test(text)) return PEER_GROUPS.smallcap;
  if (/mid cap/.test(text)) return PEER_GROUPS.midcap;
  if (/elss|tax/.test(text)) return PEER_GROUPS.elss;
  if (/index|nifty|sensex/.test(text)) return PEER_GROUPS.index;
  if (/flexi|multi cap/.test(text)) return PEER_GROUPS.flexicap;
  return PEER_GROUPS.largecap;
}

function downsample(points: NavPoint[], maxPoints = 360): NavPoint[] {
  if (points.length <= maxPoints) return points;
  const step = Math.ceil(points.length / maxPoints);
  const out: NavPoint[] = [];
  for (let i = 0; i < points.length; i += step) {
    out.push(points[i]);
  }
  const last = points[points.length - 1];
  if (out[out.length - 1]?.date !== last.date) out.push(last);
  return out;
}

async function fetchSchemeRaw(code: number): Promise<{
  meta: {
    scheme_name?: string;
    fund_house?: string;
    scheme_type?: string;
    scheme_category?: string;
  };
  seriesAsc: NavPoint[];
} | null> {
  try {
    const res = await fetch(`https://api.mfapi.in/mf/${code}`, {
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      meta?: {
        scheme_name?: string;
        fund_house?: string;
        scheme_type?: string;
        scheme_category?: string;
      };
      data?: Array<{ date?: string; nav?: string }>;
    };
    const raw = json.data ?? [];
    if (raw.length === 0) return null;

    const points: NavPoint[] = [];
    for (const row of raw) {
      if (!row.date || !row.nav) continue;
      const parsedDate = parseMfDate(row.date);
      const nav = Number(row.nav);
      if (!parsedDate || !Number.isFinite(nav) || nav <= 0) continue;
      points.push({ date: parsedDate.date, iso: parsedDate.iso, nav });
    }
    points.sort((a, b) => a.iso - b.iso);
    if (points.length === 0) return null;

    return { meta: json.meta ?? {}, seriesAsc: points };
  } catch {
    return null;
  }
}

function buildReturns(seriesAsc: NavPoint[]): MutualFundReturns {
  return {
    w1: computeReturn(seriesAsc, 7),
    m1: computeReturn(seriesAsc, 30),
    m3: computeReturn(seriesAsc, 91),
    m6: computeReturn(seriesAsc, 182),
    y1: computeReturn(seriesAsc, 365, 1),
    y3: computeReturn(seriesAsc, 365 * 3, 3),
    y5: computeReturn(seriesAsc, 365 * 5, 5),
    inception: computeInceptionCagr(seriesAsc),
  };
}

function computeQuant(
  seriesAsc: NavPoint[],
  category: string,
  niftyMap: Map<string, number>
): MutualFundQuant {
  const last = seriesAsc[seriesAsc.length - 1];
  const threeYrCutoff = last.iso - 3 * 365.25 * 86_400_000;
  const windowPts = seriesAsc.filter((p) => p.iso >= threeYrCutoff);
  const sample = windowPts.length >= 40 ? windowPts : seriesAsc.slice(-260);

  if (sample.length < 15) {
    const risk = classifyRisk(category, null);
    return {
      stdDev: null,
      meanReturn: null,
      sharpe: null,
      sortino: null,
      alpha: null,
      beta: null,
      maxDrawdown: null,
      riskLevel: risk.level,
      riskScore: risk.score,
      dataPointsUsed: sample.length,
    };
  }

  const dailyReturns: number[] = [];
  const alignedBench: number[] = [];
  const alignedFund: number[] = [];

  let peak = sample[0].nav;
  let maxDD = 0;

  for (let i = 1; i < sample.length; i++) {
    const prev = sample[i - 1];
    const curr = sample[i];
    const r = (curr.nav - prev.nav) / prev.nav;
    if (Number.isFinite(r) && Math.abs(r) < 0.5) {
      dailyReturns.push(r);
      const bPrev = niftyMap.get(prev.date);
      const bCurr = niftyMap.get(curr.date);
      if (bPrev && bCurr && bPrev > 0) {
        alignedFund.push(r);
        alignedBench.push((bCurr - bPrev) / bPrev);
      }
    }
    if (curr.nav > peak) peak = curr.nav;
    const dd = (curr.nav - peak) / peak;
    if (dd < maxDD) maxDD = dd;
  }

  const n = dailyReturns.length;
  const annFactor = 252;
  const meanDaily = dailyReturns.reduce((a, b) => a + b, 0) / Math.max(1, n);
  const annMean = meanDaily * annFactor;

  const variance =
    dailyReturns.reduce((acc, r) => acc + Math.pow(r - meanDaily, 2), 0) /
    Math.max(1, n - 1);
  const dailyStd = Math.sqrt(variance);
  const annStd = dailyStd * Math.sqrt(annFactor);

  const rfDaily = RISK_FREE_RATE / annFactor;
  const downside = dailyReturns.filter((r) => r < rfDaily);
  const downsideVar =
    downside.length > 0
      ? downside.reduce((acc, r) => acc + Math.pow(r - rfDaily, 2), 0) / n
      : 0;
  const annDownsideStd = Math.sqrt(downsideVar) * Math.sqrt(annFactor);

  const sharpe = annStd > 0.0001 ? (annMean - RISK_FREE_RATE) / annStd : null;
  const sortino =
    annDownsideStd > 0.0001 ? (annMean - RISK_FREE_RATE) / annDownsideStd : null;

  let beta: number | null = null;
  let alpha: number | null = null;
  if (alignedBench.length >= 60) {
    const m = alignedBench.length;
    const meanF = alignedFund.reduce((a, b) => a + b, 0) / m;
    const meanB = alignedBench.reduce((a, b) => a + b, 0) / m;
    let cov = 0;
    let varB = 0;
    for (let i = 0; i < m; i++) {
      const df = alignedFund[i] - meanF;
      const db = alignedBench[i] - meanB;
      cov += df * db;
      varB += db * db;
    }
    if (varB > 1e-8) {
      beta = cov / varB;
      const annF = meanF * annFactor;
      const annB = meanB * annFactor;
      alpha = (annF - (RISK_FREE_RATE + beta * (annB - RISK_FREE_RATE))) * 100;
    }
  }

  const stdDevPct = Number((annStd * 100).toFixed(2));
  const risk = classifyRisk(category, stdDevPct);

  return {
    stdDev: stdDevPct,
    meanReturn: Number((annMean * 100).toFixed(2)),
    sharpe: sharpe !== null ? Number(sharpe.toFixed(2)) : null,
    sortino: sortino !== null ? Number(sortino.toFixed(2)) : null,
    alpha: alpha !== null ? Number(alpha.toFixed(2)) : null,
    beta: beta !== null ? Number(beta.toFixed(2)) : null,
    maxDrawdown: Number((Math.abs(maxDD) * 100).toFixed(2)),
    riskLevel: risk.level,
    riskScore: risk.score,
    dataPointsUsed: n,
  };
}

export async function getMutualFundAnalysis(
  code: number
): Promise<MutualFundAnalysis | null> {
  if (!Number.isFinite(code) || code <= 0) return null;

  const [schemeRaw, niftyMap] = await Promise.all([
    fetchSchemeRaw(code),
    fetchNiftyDailyMap(),
  ]);
  if (!schemeRaw) return null;

  const { meta, seriesAsc } = schemeRaw;
  const last = seriesAsc[seriesAsc.length - 1];
  const prev = seriesAsc.length >= 2 ? seriesAsc[seriesAsc.length - 2] : null;
  const dayChange = prev ? Number((last.nav - prev.nav).toFixed(4)) : null;
  const dayChangePct =
    prev && prev.nav > 0
      ? Number((((last.nav - prev.nav) / prev.nav) * 100).toFixed(2))
      : null;

  const oneYrCutoff = last.iso - 365 * 86_400_000;
  const lastYr = seriesAsc.filter((p) => p.iso >= oneYrCutoff);
  const high52 =
    lastYr.length > 0 ? Math.max(...lastYr.map((p) => p.nav)) : last.nav;
  const low52 =
    lastYr.length > 0 ? Math.min(...lastYr.map((p) => p.nav)) : last.nav;

  const category = meta.scheme_category || "Mutual Fund";
  const schemeName = meta.scheme_name || `Scheme ${code}`;
  const returns = buildReturns(seriesAsc);
  const quant = computeQuant(seriesAsc, category, niftyMap);

  // Fetch up to 4 peer schemes in parallel (excluding self)
  const peerCodes = pickPeerGroup(category, schemeName)
    .filter((c) => c !== code)
    .slice(0, 4);

  const peerRaws = await Promise.all(
    peerCodes.map(async (pCode) => {
      const p = await fetchSchemeRaw(pCode);
      if (!p) return null;
      const pLast = p.seriesAsc[p.seriesAsc.length - 1];
      return {
        code: pCode,
        name: p.meta.scheme_name || `Scheme ${pCode}`,
        category: p.meta.scheme_category || category,
        nav: pLast.nav,
        date: pLast.date,
        returns: buildReturns(p.seriesAsc),
      } satisfies MutualFundPeerSummary;
    })
  );

  return {
    code,
    schemeName,
    fundHouse: meta.fund_house || "AMFI",
    schemeType: meta.scheme_type || "Open Ended",
    schemeCategory: category,
    latestNav: last.nav,
    latestDate: last.date,
    prevNav: prev ? prev.nav : null,
    dayChange,
    dayChangePct,
    high52,
    low52,
    inceptionDate: seriesAsc[0].date,
    chartSeries: downsample(seriesAsc, 360),
    returns,
    quant,
    peers: peerRaws.filter((p): p is MutualFundPeerSummary => Boolean(p)),
    updatedAt: new Date().toISOString(),
  };
}
