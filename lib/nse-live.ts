export interface NseMoverItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  turnover?: string;
  volume?: string;
  high52?: number;
}

export interface NseIpoItem {
  symbol: string;
  companyName: string;
  issueStartDate: string;
  issueEndDate: string;
  issuePrice: string;
  issueSize: string;
  status: string;
  issueType?: string;
}

export interface NseEventItem {
  symbol: string;
  company: string;
  purpose: string;
  description: string;
  date: string;
}

export interface NseCorporateActionItem {
  symbol: string;
  company: string;
  subject: string;
  announcementDate: string;
  exDate: string;
  recordDate: string;
  bcStartDate: string;
  faceVal?: string;
}

export interface NseLiveSnapshot {
  gainers: NseMoverItem[];
  losers: NseMoverItem[];
  mostActive: NseMoverItem[];
  high52: NseMoverItem[];
  low52: NseMoverItem[];
  ipos: NseIpoItem[];
  events: NseEventItem[];
  corporateActions?: NseCorporateActionItem[];
  updatedAt: string;
  source: "NSE Live" | "Cached";
}

const NSE_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  Accept: "application/json,*/*",
  "Accept-Language": "en-US,en;q=0.9",
};

const CACHE_TTL_MS = 120_000;
const ANN_CACHE_TTL_MS = 6 * 3600_000;
let cachedSnapshot: { data: NseLiveSnapshot; fetchedAt: number } | null = null;
let nseRefreshInFlight: Promise<void> | null = null;
const annDateCache = new Map<string, { date: string | null; fetchedAt: number }>();

function toNum(v: unknown, fallback = 0): number {
  const n = typeof v === "number" ? v : Number(String(v ?? "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : fallback;
}

async function fetchNseJson<T>(url: string, timeoutMs = 2500): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: NSE_HEADERS,
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface VariationRow {
  symbol?: string;
  ltp?: number;
  prev_price?: number;
  perChange?: number;
  net_price?: number;
  turnover?: string;
  trade_quantity?: string;
}

interface ActiveRow {
  symbol?: string;
  lastPrice?: number;
  previousClose?: number;
  change?: number;
  pChange?: number;
  totalTradedValue?: string;
  totalTradedVolume?: string;
}

interface High52Row {
  symbol?: string;
  comapnyName?: string;
  companyName?: string;
  ltp?: number;
  change?: number;
  pChange?: number;
  new52WHL?: number;
}

interface RawIpoRow {
  symbol?: string;
  companyName?: string;
  issueStartDate?: string;
  issueEndDate?: string;
  issuePrice?: string;
  issueSize?: string;
  status?: string;
  issueType?: string;
}

interface RawEventRow {
  symbol?: string;
  company?: string;
  purpose?: string;
  bm_desc?: string;
  date?: string;
}

interface RawCorpActionRow {
  symbol?: string;
  comp?: string;
  subject?: string;
  caBroadcastDate?: string | null;
  exDate?: string;
  recDate?: string;
  bcStartDate?: string;
  faceVal?: string;
}

interface RawAnnouncementRow {
  symbol?: string;
  desc?: string;
  attchmntText?: string;
  an_dt?: string;
}

function formatAnnDate(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const datePart = raw.trim().split(" ")[0];
  return datePart && datePart !== "-" ? datePart : null;
}

function dedupeBySymbol(items: NseMoverItem[]): NseMoverItem[] {
  const seen = new Set<string>();
  const out: NseMoverItem[] = [];
  for (const item of items) {
    const key = item.symbol.trim().toUpperCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function mapVariations(
  json: { NIFTY?: { data?: VariationRow[] }; allSec?: { data?: VariationRow[] } } | null,
  limit = 15
): NseMoverItem[] {
  const rows = json?.NIFTY?.data ?? json?.allSec?.data ?? [];
  const mapped = rows
    .filter((r) => Boolean(r.symbol) && typeof r.ltp === "number")
    .map((r) => {
      const price = toNum(r.ltp);
      const prev = toNum(r.prev_price, price);
      const change = Number((price - prev).toFixed(2));
      const changePercent = Number(toNum(r.perChange, toNum(r.net_price)).toFixed(2));
      return {
        symbol: String(r.symbol),
        name: String(r.symbol),
        price,
        change,
        changePercent,
        turnover: r.turnover,
        volume: r.trade_quantity,
      };
    });
  return dedupeBySymbol(mapped).slice(0, limit);
}

function formatNseDate(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

async function refreshNseSnapshot(): Promise<NseLiveSnapshot> {
  const fromDate = formatNseDate(new Date(Date.now() - 30 * 86_400_000));
  const toDate = formatNseDate(new Date(Date.now() + 30 * 86_400_000));
  const annFromDate = formatNseDate(new Date(Date.now() - 60 * 86_400_000));
  const annToDate = formatNseDate(new Date());
  const [gainersRaw, losersRaw, activeRaw, high52Raw, low52Raw, ipoRaw, eventsRaw, corpActionsRaw] =
    await Promise.all([
      fetchNseJson<{ NIFTY?: { data?: VariationRow[] }; allSec?: { data?: VariationRow[] } }>(
        "https://www.nseindia.com/api/live-analysis-variations?index=gainers"
      ),
      fetchNseJson<{ NIFTY?: { data?: VariationRow[] }; allSec?: { data?: VariationRow[] } }>(
        "https://www.nseindia.com/api/live-analysis-variations?index=loosers"
      ),
      fetchNseJson<{ data?: ActiveRow[] }>(
        "https://www.nseindia.com/api/live-analysis-most-active-securities?index=value"
      ),
      fetchNseJson<{ data?: High52Row[] }>(
        "https://www.nseindia.com/api/live-analysis-data-52weekhighstock"
      ),
      fetchNseJson<{ data?: High52Row[] }>(
        "https://www.nseindia.com/api/live-analysis-data-52weeklowstock"
      ),
      fetchNseJson<RawIpoRow[]>(
        "https://www.nseindia.com/api/all-upcoming-issues?category=ipo"
      ),
      fetchNseJson<RawEventRow[]>(
        "https://www.nseindia.com/api/event-calendar"
      ),
      fetchNseJson<RawCorpActionRow[]>(
        `https://www.nseindia.com/api/corporates-corporateActions?index=equities&from_date=${fromDate}&to_date=${toDate}`
      ),
    ]);

  const gainers = mapVariations(gainersRaw, 12);
  const losers = mapVariations(losersRaw, 12);

  const mostActive: NseMoverItem[] = dedupeBySymbol(
    (activeRaw?.data ?? [])
      .filter((r) => Boolean(r.symbol) && typeof r.lastPrice === "number")
      .map((r) => ({
        symbol: String(r.symbol),
        name: String(r.symbol),
        price: toNum(r.lastPrice),
        change: Number(toNum(r.change).toFixed(2)),
        changePercent: Number(toNum(r.pChange).toFixed(2)),
        turnover: r.totalTradedValue,
        volume: r.totalTradedVolume,
      }))
  ).slice(0, 15);

  const high52: NseMoverItem[] = dedupeBySymbol(
    (high52Raw?.data ?? [])
      .filter((r) => Boolean(r.symbol) && typeof r.ltp === "number")
      .map((r) => ({
        symbol: String(r.symbol),
        name: String(r.comapnyName || r.companyName || r.symbol),
        price: toNum(r.ltp),
        change: Number(toNum(r.change).toFixed(2)),
        changePercent: Number(toNum(r.pChange).toFixed(2)),
        high52: r.new52WHL ? toNum(r.new52WHL) : undefined,
      }))
  ).slice(0, 15);

  const low52: NseMoverItem[] = dedupeBySymbol(
    (low52Raw?.data ?? [])
      .filter((r) => Boolean(r.symbol) && typeof r.ltp === "number")
      .map((r) => ({
        symbol: String(r.symbol),
        name: String(r.comapnyName || r.companyName || r.symbol),
        price: toNum(r.ltp),
        change: Number(toNum(r.change).toFixed(2)),
        changePercent: Number(toNum(r.pChange).toFixed(2)),
        high52: r.new52WHL ? toNum(r.new52WHL) : undefined,
      }))
  ).slice(0, 15);

  const ipos: NseIpoItem[] = (Array.isArray(ipoRaw) ? ipoRaw : [])
    .filter((r) => Boolean(r.companyName))
    .slice(0, 10)
    .map((r) => ({
      symbol: String(r.symbol || ""),
      companyName: String(r.companyName),
      issueStartDate: String(r.issueStartDate || "TBA"),
      issueEndDate: String(r.issueEndDate || "TBA"),
      issuePrice: String(r.issuePrice || "TBA"),
      issueSize: String(r.issueSize || ""),
      status: String(r.status || "Upcoming"),
      issueType: r.issueType ? String(r.issueType) : undefined,
    }));

  const events: NseEventItem[] = (Array.isArray(eventsRaw) ? eventsRaw : [])
    .filter((r) => Boolean(r.symbol) && Boolean(r.company))
    .slice(0, 16)
    .map((r) => ({
      symbol: String(r.symbol),
      company: String(r.company),
      purpose: String(r.purpose || "Corporate Update"),
      description: String(r.bm_desc || ""),
      date: String(r.date || ""),
    }));

  const filteredCorpRaw = (
    Array.isArray(corpActionsRaw) ? corpActionsRaw : []
  )
    .filter((r) => {
      const sym = String(r.symbol || "").trim().toUpperCase();
      const subj = String(r.subject || "").trim();
      if (!sym || !subj) return false;
      // Exclude Government of India bond interest payment rows
      if (/^\d+GS\d+$/i.test(sym) || /^interest payment$/i.test(subj)) return false;
      return true;
    })
    .sort((a, b) => {
      const ta = Date.parse(String(a.exDate || "")) || 0;
      const tb = Date.parse(String(b.exDate || "")) || 0;
      return tb - ta;
    })
    .slice(0, 150);

  // Per-symbol NSE announcement lookup (cached 6h) for rows where caBroadcastDate is null
  const now = Date.now();
  const missingSymbols = Array.from(
    new Set(
      filteredCorpRaw
        .filter((r) => !formatAnnDate(r.caBroadcastDate))
        .map((r) => String(r.symbol || "").trim().toUpperCase())
        .filter((sym) => {
          if (!sym) return false;
          const cached = annDateCache.get(sym);
          return !cached || now - cached.fetchedAt > ANN_CACHE_TTL_MS;
        })
    )
  ).slice(0, 25);

  const BATCH_SIZE = 6;
  for (let i = 0; i < missingSymbols.length; i += BATCH_SIZE) {
    const batch = missingSymbols.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (sym) => {
        const rows = await fetchNseJson<RawAnnouncementRow[]>(
          `https://www.nseindia.com/api/corporate-announcements?index=equities&symbol=${encodeURIComponent(
            sym
          )}&from_date=${annFromDate}&to_date=${annToDate}`,
          4000
        );
        let found: string | null = null;
        if (Array.isArray(rows)) {
          const match = rows.find((a) =>
            /split|bonus|dividend|right|buy ?back|record date|sub-division|demerger|merger/i.test(
              `${a.desc || ""} ${a.attchmntText || ""}`
            )
          );
          if (match) found = formatAnnDate(match.an_dt);
        }
        annDateCache.set(sym, { date: found, fetchedAt: now });
      })
    );
  }

  const corporateActions: NseCorporateActionItem[] = filteredCorpRaw.map((r) => {
    const sym = String(r.symbol || "").trim().toUpperCase();
    const annDate =
      formatAnnDate(r.caBroadcastDate) ?? annDateCache.get(sym)?.date ?? "—";
    return {
      symbol: sym,
      company: String(r.comp || sym),
      subject: String(r.subject || "Corporate Action"),
      announcementDate: annDate,
      exDate: String(r.exDate || "—"),
      recordDate: String(r.recDate && r.recDate !== "-" ? r.recDate : "—"),
      bcStartDate: String(r.bcStartDate && r.bcStartDate !== "-" ? r.bcStartDate : "—"),
      faceVal: r.faceVal ? String(r.faceVal) : undefined,
    };
  });

  const hasAny =
    gainers.length > 0 ||
    losers.length > 0 ||
    mostActive.length > 0 ||
    ipos.length > 0 ||
    events.length > 0 ||
    corporateActions.length > 0;

  if (!hasAny && cachedSnapshot) {
    return { ...cachedSnapshot.data, source: "Cached" };
  }

  const snapshot: NseLiveSnapshot = {
    gainers: gainers.length > 0 ? gainers : cachedSnapshot?.data.gainers ?? [],
    losers: losers.length > 0 ? losers : cachedSnapshot?.data.losers ?? [],
    mostActive:
      mostActive.length > 0 ? mostActive : cachedSnapshot?.data.mostActive ?? [],
    high52: high52.length > 0 ? high52 : cachedSnapshot?.data.high52 ?? [],
    low52: low52.length > 0 ? low52 : cachedSnapshot?.data.low52 ?? [],
    ipos: ipos.length > 0 ? ipos : cachedSnapshot?.data.ipos ?? [],
    events: events.length > 0 ? events : cachedSnapshot?.data.events ?? [],
    corporateActions:
      corporateActions.length > 0
        ? corporateActions
        : cachedSnapshot?.data.corporateActions ?? [],
    updatedAt: new Date().toISOString(),
    source: hasAny ? "NSE Live" : "Cached",
  };

  if (hasAny) {
    cachedSnapshot = { data: snapshot, fetchedAt: Date.now() };
  }
  return snapshot;
}

export async function getNseLiveSnapshot(): Promise<NseLiveSnapshot> {
  if (cachedSnapshot) {
    const isStale = Date.now() - cachedSnapshot.fetchedAt >= CACHE_TTL_MS;
    if (isStale && !nseRefreshInFlight) {
      // Stale-While-Revalidate: return cached snapshot immediately in 0ms
      nseRefreshInFlight = refreshNseSnapshot()
        .then(() => undefined)
        .finally(() => {
          nseRefreshInFlight = null;
        });
    }
    return cachedSnapshot.data;
  }

  if (!nseRefreshInFlight) {
    nseRefreshInFlight = refreshNseSnapshot()
      .then(() => undefined)
      .finally(() => {
        nseRefreshInFlight = null;
      });
  }
  await nseRefreshInFlight;
  const latest = cachedSnapshot as { data: NseLiveSnapshot; fetchedAt: number } | null;
  return (
    latest?.data ?? {
      gainers: [],
      losers: [],
      mostActive: [],
      high52: [],
      low52: [],
      ipos: [],
      events: [],
      updatedAt: new Date().toISOString(),
      source: "Cached",
    }
  );
}
