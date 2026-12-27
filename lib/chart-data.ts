import { resolveInstrument } from "./tradingview";

export type ChartRange = "1D" | "5D" | "1M" | "3M" | "6M" | "1Y";
export type CandleInterval = "1m" | "5m" | "15m" | "30m" | "1h" | "1d" | "1wk";

export const INTERVAL_LABELS: Record<CandleInterval, string> = {
  "1m": "1m",
  "5m": "5m",
  "15m": "15m",
  "30m": "30m",
  "1h": "1H",
  "1d": "1D",
  "1wk": "1W",
};

export interface CandleBar {
  time: number; // unix seconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface LiveQuoteSnapshot {
  symbol: string;
  name: string;
  price: number;
  prevClose: number;
  change: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  week52High: number | null;
  week52Low: number | null;
  volume: number | null;
  currency: string;
  exchange: string;
  marketState: string;
  source: string;
  updatedAt: string;
}

export interface IndicatorRow {
  name: string;
  value: string;
  signal: "Buy" | "Sell" | "Neutral";
}

export interface TechnicalSummary {
  rating: "Strong Sell" | "Sell" | "Neutral" | "Buy" | "Strong Buy";
  score: number; // -1 to +1
  buyCount: number;
  neutralCount: number;
  sellCount: number;
  movingAverages: IndicatorRow[];
  oscillators: IndicatorRow[];
  basedOnBars: number;
}

export interface ChartPayload {
  instrument: {
    symbol: string;
    slug: string;
    name: string;
    assetClass: string;
    tvSymbol: string;
    binanceSymbol?: string;
    description: string;
  };
  range: ChartRange;
  interval: CandleInterval;
  candles: CandleBar[];
  quote: LiveQuoteSnapshot;
  technicals: TechnicalSummary;
}

const DEFAULT_RANGE_FOR_INTERVAL: Record<CandleInterval, ChartRange> = {
  "1m": "1D",
  "5m": "5D",
  "15m": "5D",
  "30m": "1M",
  "1h": "1M",
  "1d": "6M",
  "1wk": "1Y",
};

const DEFAULT_INTERVAL_FOR_RANGE: Record<ChartRange, CandleInterval> = {
  "1D": "5m",
  "5D": "15m",
  "1M": "1h",
  "3M": "1d",
  "6M": "1d",
  "1Y": "1wk",
};

const YAHOO_RANGE_PARAM: Record<ChartRange, string> = {
  "1D": "1d",
  "5D": "5d",
  "1M": "1mo",
  "3M": "3mo",
  "6M": "6mo",
  "1Y": "1y",
};

const BINANCE_INTERVAL_PARAM: Record<CandleInterval, string> = {
  "1m": "1m",
  "5m": "5m",
  "15m": "15m",
  "30m": "30m",
  "1h": "1h",
  "1d": "1d",
  "1wk": "1w",
};

function binanceLimit(interval: CandleInterval, range: ChartRange): number {
  const days =
    range === "1D" ? 1 : range === "5D" ? 5 : range === "1M" ? 30 : range === "3M" ? 90 : range === "6M" ? 180 : 365;
  const minsPerBar =
    interval === "1m"
      ? 1
      : interval === "5m"
      ? 5
      : interval === "15m"
      ? 15
      : interval === "30m"
      ? 30
      : interval === "1h"
      ? 60
      : interval === "1d"
      ? 1440
      : 10080;
  return Math.max(40, Math.min(500, Math.round((days * 1440) / minsPerBar)));
}

function clampRangeForYahoo(interval: CandleInterval, range: ChartRange): ChartRange {
  if (interval === "1m" && range !== "1D" && range !== "5D") return "5D";
  if (
    (interval === "5m" || interval === "15m" || interval === "30m") &&
    (range === "3M" || range === "6M" || range === "1Y")
  ) {
    return "1M";
  }
  return range;
}

function calcSMA(values: number[], period: number): number | null {
  if (values.length < period) return null;
  let sum = 0;
  for (let i = values.length - period; i < values.length; i++) sum += values[i];
  return sum / period;
}

function calcEMA(values: number[], period: number): number | null {
  if (values.length < period) return null;
  const k = 2 / (period + 1);
  let ema = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < values.length; i++) {
    ema = values[i] * k + ema * (1 - k);
  }
  return ema;
}

function calcRSI(values: number[], period = 14): number | null {
  if (values.length <= period) return null;
  let gains = 0;
  let losses = 0;
  for (let i = 1; i <= period; i++) {
    const diff = values[i] - values[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  let avgGain = gains / period;
  let avgLoss = losses / period;
  for (let i = period + 1; i < values.length; i++) {
    const diff = values[i] - values[i - 1];
    avgGain = (avgGain * (period - 1) + Math.max(diff, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-diff, 0)) / period;
  }
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

function fmt(n: number, price: number): string {
  if (price < 5) return n.toFixed(4);
  if (price < 500) return n.toFixed(2);
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function computeTechnicals(candles: CandleBar[]): TechnicalSummary {
  const closes = candles.map((c) => c.close);
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const last = closes[closes.length - 1] ?? 0;

  const movingAverages: IndicatorRow[] = [];
  const oscillators: IndicatorRow[] = [];

  for (const period of [10, 20, 50, 100, 200]) {
    const sma = calcSMA(closes, period);
    if (sma !== null) {
      movingAverages.push({
        name: `SMA (${period})`,
        value: fmt(sma, last),
        signal: last > sma * 1.0005 ? "Buy" : last < sma * 0.9995 ? "Sell" : "Neutral",
      });
    }
    const ema = calcEMA(closes, period);
    if (ema !== null) {
      movingAverages.push({
        name: `EMA (${period})`,
        value: fmt(ema, last),
        signal: last > ema * 1.0005 ? "Buy" : last < ema * 0.9995 ? "Sell" : "Neutral",
      });
    }
  }

  // RSI 14
  const rsi = calcRSI(closes, 14);
  if (rsi !== null) {
    oscillators.push({
      name: "RSI (14)",
      value: rsi.toFixed(1),
      signal: rsi < 35 ? "Buy" : rsi > 65 ? "Sell" : "Neutral",
    });
  }

  // MACD (12, 26)
  const ema12 = calcEMA(closes, 12);
  const ema26 = calcEMA(closes, 26);
  if (ema12 !== null && ema26 !== null) {
    const macd = ema12 - ema26;
    oscillators.push({
      name: "MACD (12, 26)",
      value: macd.toFixed(last < 5 ? 4 : 2),
      signal: macd > 0 ? "Buy" : macd < 0 ? "Sell" : "Neutral",
    });
  }

  // Momentum (10)
  if (closes.length > 10) {
    const mom = last - closes[closes.length - 11];
    oscillators.push({
      name: "Momentum (10)",
      value: mom.toFixed(last < 5 ? 4 : 2),
      signal: mom > 0 ? "Buy" : mom < 0 ? "Sell" : "Neutral",
    });
  }

  // Stochastic %K (14)
  if (candles.length >= 14) {
    const hi14 = Math.max(...highs.slice(-14));
    const lo14 = Math.min(...lows.slice(-14));
    const stoch = hi14 === lo14 ? 50 : ((last - lo14) / (hi14 - lo14)) * 100;
    oscillators.push({
      name: "Stochastic %K (14)",
      value: stoch.toFixed(1),
      signal: stoch < 25 ? "Buy" : stoch > 75 ? "Sell" : "Neutral",
    });

    // Williams %R (14)
    const wr = hi14 === lo14 ? -50 : ((hi14 - last) / (hi14 - lo14)) * -100;
    oscillators.push({
      name: "Williams %R (14)",
      value: wr.toFixed(1),
      signal: wr < -80 ? "Buy" : wr > -20 ? "Sell" : "Neutral",
    });
  }

  const all = [...movingAverages, ...oscillators];
  let buyCount = 0;
  let sellCount = 0;
  let neutralCount = 0;
  for (const row of all) {
    if (row.signal === "Buy") buyCount++;
    else if (row.signal === "Sell") sellCount++;
    else neutralCount++;
  }
  const total = all.length || 1;
  const score = Number(((buyCount - sellCount) / total).toFixed(2));
  const rating: TechnicalSummary["rating"] =
    score <= -0.5
      ? "Strong Sell"
      : score <= -0.1
      ? "Sell"
      : score < 0.1
      ? "Neutral"
      : score < 0.5
      ? "Buy"
      : "Strong Buy";

  return {
    rating,
    score,
    buyCount,
    neutralCount,
    sellCount,
    movingAverages,
    oscillators,
    basedOnBars: candles.length,
  };
}

const chartCache = new Map<string, { payload: ChartPayload; fetchedAt: number }>();

export async function getChartPayload(
  symbolSlug: string,
  range?: ChartRange,
  interval?: CandleInterval
): Promise<ChartPayload> {
  const inst = resolveInstrument(symbolSlug);
  const resolvedInterval: CandleInterval =
    interval ?? (range ? DEFAULT_INTERVAL_FOR_RANGE[range] : "1d");
  const resolvedRange: ChartRange = clampRangeForYahoo(
    resolvedInterval,
    range ?? DEFAULT_RANGE_FOR_INTERVAL[resolvedInterval]
  );
  const cacheKey = `${inst.symbol}:${resolvedInterval}:${resolvedRange}`;
  const ttlMs =
    resolvedInterval === "1m" || resolvedInterval === "5m" ? 6_000 : 20_000;
  const hit = chartCache.get(cacheKey);
  if (hit && Date.now() - hit.fetchedAt < ttlMs) {
    return hit.payload;
  }

  let candles: CandleBar[] = [];
  let quote: LiveQuoteSnapshot | null = null;

  // Crypto: fetch ultra-fast Binance REST klines + 24h ticker
  if (inst.binanceSymbol) {
    try {
      const bInterval = BINANCE_INTERVAL_PARAM[resolvedInterval];
      const limit = binanceLimit(resolvedInterval, resolvedRange);
      const [kRes, tRes] = await Promise.all([
        fetch(
          `https://api.binance.com/api/v3/klines?symbol=${inst.binanceSymbol}&interval=${bInterval}&limit=${limit}`,
          { signal: AbortSignal.timeout(5000), cache: "no-store" }
        ),
        fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbol=${inst.binanceSymbol}`,
          { signal: AbortSignal.timeout(5000), cache: "no-store" }
        ),
      ]);
      if (kRes.ok) {
        const raw = (await kRes.json()) as Array<
          [number, string, string, string, string, string]
        >;
        candles = raw.map((r) => ({
          time: Math.floor(r[0] / 1000),
          open: Number(r[1]),
          high: Number(r[2]),
          low: Number(r[3]),
          close: Number(r[4]),
          volume: Number(r[5]),
        }));
      }
      if (tRes.ok) {
        const t = (await tRes.json()) as {
          lastPrice: string;
          prevClosePrice: string;
          priceChange: string;
          priceChangePercent: string;
          highPrice: string;
          lowPrice: string;
          volume: string;
        };
        quote = {
          symbol: inst.symbol,
          name: inst.name,
          price: Number(t.lastPrice),
          prevClose: Number(t.prevClosePrice),
          change: Number(t.priceChange),
          changePercent: Number(t.priceChangePercent),
          dayHigh: Number(t.highPrice),
          dayLow: Number(t.lowPrice),
          week52High: null,
          week52Low: null,
          volume: Number(t.volume),
          currency: "USD",
          exchange: "Binance Spot (24/7)",
          marketState: "LIVE",
          source: "Binance Live",
          updatedAt: new Date().toISOString(),
        };
      }
    } catch {
      // Fall through to Yahoo Finance fallback
    }
  }

  // Stocks, Indices, Commodities, FX (and crypto fallback): Yahoo Finance Chart API
  if (candles.length === 0 || !quote) {
    try {
      const yRange = YAHOO_RANGE_PARAM[resolvedRange];
      const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
        inst.yahooSymbol
      )}?interval=${resolvedInterval}&range=${yRange}`;
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; InvestingRadar/1.0)" },
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as {
          chart?: {
            result?: Array<{
              meta?: {
                currency?: string;
                exchangeName?: string;
                longName?: string;
                shortName?: string;
                regularMarketPrice?: number;
                chartPreviousClose?: number;
                previousClose?: number;
                regularMarketDayHigh?: number;
                regularMarketDayLow?: number;
                fiftyTwoWeekHigh?: number;
                fiftyTwoWeekLow?: number;
                regularMarketVolume?: number;
              };
              timestamp?: number[];
              indicators?: {
                quote?: Array<{
                  open?: Array<number | null>;
                  high?: Array<number | null>;
                  low?: Array<number | null>;
                  close?: Array<number | null>;
                  volume?: Array<number | null>;
                }>;
              };
            }>;
          };
        };
        const result = json.chart?.result?.[0];
        const ts = result?.timestamp ?? [];
        const q0 = result?.indicators?.quote?.[0];
        const meta = result?.meta;

        if (candles.length === 0 && ts.length > 0 && q0) {
          const seen = new Set<number>();
          for (let i = 0; i < ts.length; i++) {
            const time = ts[i];
            const open = q0.open?.[i];
            const high = q0.high?.[i];
            const low = q0.low?.[i];
            const close = q0.close?.[i];
            const volume = q0.volume?.[i] ?? 0;
            if (
              time &&
              !seen.has(time) &&
              typeof open === "number" &&
              typeof high === "number" &&
              typeof low === "number" &&
              typeof close === "number"
            ) {
              seen.add(time);
              candles.push({ time, open, high, low, close, volume });
            }
          }
          candles.sort((a, b) => a.time - b.time);
        }

        if (!quote && meta && typeof meta.regularMarketPrice === "number") {
          const price = meta.regularMarketPrice;
          // On multi-month Yahoo ranges (e.g. 6mo), meta.previousClose is often omitted
          // and chartPreviousClose points to the START of the 6M window — NOT yesterday!
          // Prefer the previous daily candle close when available.
          let prevClose = meta.previousClose;
          if (typeof prevClose !== "number" && candles.length >= 2) {
            if (resolvedInterval === "1d") {
              prevClose = candles[candles.length - 2].close;
            }
          }
          if (typeof prevClose !== "number") {
            prevClose = meta.chartPreviousClose ?? price;
          }
          const change = price - prevClose;
          const changePercent = prevClose ? (change / prevClose) * 100 : 0;
          const rawEx = (meta.exchangeName ?? inst.assetClass).toUpperCase();
          const exchangeLabel =
            rawEx === "NSI" ? "NSE" : rawEx === "BOM" ? "BSE" : (meta.exchangeName ?? inst.assetClass);
          const resolvedName =
            inst.name === inst.symbol
              ? meta.longName || meta.shortName || inst.name
              : inst.name;
          quote = {
            symbol: inst.symbol,
            name: resolvedName,
            price,
            prevClose,
            change,
            changePercent,
            dayHigh: meta.regularMarketDayHigh ?? price,
            dayLow: meta.regularMarketDayLow ?? price,
            week52High: meta.fiftyTwoWeekHigh ?? null,
            week52Low: meta.fiftyTwoWeekLow ?? null,
            volume: meta.regularMarketVolume ?? null,
            currency: meta.currency ?? "USD",
            exchange: exchangeLabel,
            marketState: "LIVE",
            source: "Yahoo Finance Live",
            updatedAt: new Date().toISOString(),
          };
        }
      }
    } catch {
      // Keep fallback below
    }
  }

  // Fallback synthetic quote if network is temporarily offline
  if (!quote) {
    const last = candles[candles.length - 1]?.close ?? 100;
    quote = {
      symbol: inst.symbol,
      name: inst.name,
      price: last,
      prevClose: last,
      change: 0,
      changePercent: 0,
      dayHigh: last,
      dayLow: last,
      week52High: null,
      week52Low: null,
      volume: null,
      currency: inst.currency ?? "USD",
      exchange: inst.assetClass,
      marketState: "DELAYED",
      source: "Reference",
      updatedAt: new Date().toISOString(),
    };
  }

  const technicals = computeTechnicals(candles);

  const finalName =
    inst.name === inst.symbol && quote.name && quote.name !== inst.symbol
      ? quote.name
      : inst.name;
  const payload: ChartPayload = {
    instrument: {
      symbol: inst.symbol,
      slug: inst.slug,
      name: finalName,
      assetClass: inst.assetClass,
      tvSymbol: inst.tvSymbol,
      binanceSymbol: inst.binanceSymbol,
      description: inst.description,
    },
    range: resolvedRange,
    interval: resolvedInterval,
    candles,
    quote,
    technicals,
  };

  if (candles.length > 0) {
    chartCache.set(cacheKey, { payload, fetchedAt: Date.now() });
  }
  return payload;
}
