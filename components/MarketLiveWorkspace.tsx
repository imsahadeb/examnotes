"use client";

import { useEffect, useRef, useState } from "react";
import {
  AreaSeries,
  CandlestickSeries,
  ColorType,
  HistogramSeries,
  createChart,
  type IChartApi,
  type ISeriesApi,
  type UTCTimestamp,
} from "lightweight-charts";
import {
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
} from "lucide-react";
import type {
  CandleBar,
  CandleInterval,
  ChartPayload,
  ChartRange,
  LiveQuoteSnapshot,
  TechnicalSummary,
} from "@/lib/chart-data";
import { TechnicalSummaryCard } from "./TechnicalSummaryCard";
import { MarketInsightsGrid } from "@/components/MarketInsightsGrid";
import { StockBadge } from "@/components/StockBadge";
import type { Nifty50Snapshot } from "@/lib/nifty50-live";
import type { NseLiveSnapshot } from "@/lib/nse-live";
import type { MarketQuote } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

const INTERVALS: Array<{ value: CandleInterval; label: string }> = [
  { value: "1m", label: "1m" },
  { value: "5m", label: "5m" },
  { value: "15m", label: "15m" },
  { value: "30m", label: "30m" },
  { value: "1h", label: "1H" },
  { value: "1d", label: "1D" },
  { value: "1wk", label: "1W" },
];
const RANGES: ChartRange[] = ["1D", "5D", "1M", "3M", "6M", "1Y"];

export interface PeerInstrumentItem {
  symbol: string;
  slug: string;
  name: string;
  assetClass: string;
  exchange?: "NSE" | "BSE" | "GLOBAL";
  currency?: string;
  price?: number;
  changePercent?: number;
}

function RangeBar({
  label,
  low,
  high,
  current,
  assetClass,
  currency,
}: {
  label: string;
  low: number;
  high: number;
  current: number;
  assetClass: string;
  currency?: string;
}) {
  const span = high - low || 1;
  const pct = Math.max(0, Math.min(100, ((current - low) / span) * 100));
  return (
    <div className="min-w-[160px] flex-1">
      <div className="flex items-center justify-between text-[11px] font-semibold text-gray-500">
        <span>{label}</span>
      </div>
      <div className="relative mt-1.5 h-1.5 w-full rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-slate-500"
          style={{ width: `${pct}%` }}
        />
        <span
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#1e3a8a] shadow"
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-gray-700 tabular-nums">
        <span>{formatPrice(low, assetClass, currency)}</span>
        <span>{formatPrice(high, assetClass, currency)}</span>
      </div>
    </div>
  );
}

export function MarketLiveWorkspace({
  initialData,
  peers = [],
  marketQuotes = [],
  nseLive,
  nifty50,
}: {
  initialData: ChartPayload;
  peers?: PeerInstrumentItem[];
  marketQuotes?: MarketQuote[];
  nseLive?: NseLiveSnapshot;
  nifty50?: Nifty50Snapshot;
}) {
  const [peerGroup, setPeerGroup] = useState<"ALL" | "NSE" | "BSE" | "GLOBAL">("NSE");
  const [instrument, setInstrument] = useState(initialData.instrument);
  const [range, setRange] = useState<ChartRange>(initialData.range);
  const [interval, setIntervalState] = useState<CandleInterval>(
    initialData.interval
  );
  const [chartType, setChartType] = useState<"candles" | "area">("candles");
  const [candles, setCandles] = useState<CandleBar[]>(initialData.candles);
  const [quote, setQuote] = useState<LiveQuoteSnapshot>(initialData.quote);
  const [technicals, setTechnicals] = useState<TechnicalSummary>(
    initialData.technicals
  );
  const [loadingData, setLoadingData] = useState(false);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);
  const [hoverBar, setHoverBar] = useState<CandleBar | null>(null);
  const [wsLive, setWsLive] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const chartPanelRef = useRef<HTMLDivElement>(null);
  const chartHostRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const mainSeriesRef = useRef<
    ISeriesApi<"Candlestick"> | ISeriesApi<"Area"> | null
  >(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const lastPriceRef = useRef(initialData.quote.price);
  const lastCandleRef = useRef<CandleBar | null>(
    initialData.candles[initialData.candles.length - 1] ?? null
  );

  // Listen for native fullscreen exit (e.g. Esc key)
  useEffect(() => {
    const onFsChange = () => {
      const fs = document.fullscreenElement === chartPanelRef.current;
      setIsFullscreen(fs);
      // Let layout settle before resizing canvas
      window.setTimeout(() => {
        if (!chartHostRef.current || !chartRef.current) return;
        const h = fs
          ? Math.max(360, window.innerHeight - 146)
          : window.innerWidth < 768
          ? 330
          : 460;
        chartRef.current.applyOptions({
          width: chartHostRef.current.clientWidth,
          height: h,
        });
        chartRef.current.timeScale().fitContent();
      }, 60);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  async function toggleFullscreen() {
    const el = chartPanelRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Fallback if browser disallows fullscreen
    }
  }

  // Build / rebuild lightweight-charts canvas instantly on client
  useEffect(() => {
    const host = chartHostRef.current;
    if (!host) return;

    const getHeight = () => {
      if (document.fullscreenElement === chartPanelRef.current) {
        return Math.max(360, window.innerHeight - 146);
      }
      return window.innerWidth < 768 ? 330 : 460;
    };

    const chart = createChart(host, {
      width: host.clientWidth,
      height: getHeight(),
      layout: {
        background: { type: ColorType.Solid, color: "#ffffff" },
        textColor: "#374151",
        fontSize: 12,
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      },
      grid: {
        vertLines: { color: "#f1f5f9" },
        horzLines: { color: "#e5e7eb" },
      },
      rightPriceScale: {
        borderColor: "#e5e7eb",
      },
      timeScale: {
        borderColor: "#e5e7eb",
        timeVisible: interval !== "1d" && interval !== "1wk",
        secondsVisible: false,
      },
      crosshair: {
        vertLine: { color: "#9ca3af", labelBackgroundColor: "#1e3a8a" },
        horzLine: { color: "#9ca3af", labelBackgroundColor: "#b91c1c" },
      },
    });
    chartRef.current = chart;

    const pricePrecision =
      instrument.assetClass === "Currencies" ? 4 : quote.price < 5 ? 4 : 2;
    const minMove = pricePrecision === 4 ? 0.0001 : 0.01;

    if (chartType === "candles") {
      const series = chart.addSeries(CandlestickSeries, {
        upColor: "#047857",
        downColor: "#dc2626",
        borderUpColor: "#047857",
        borderDownColor: "#dc2626",
        wickUpColor: "#047857",
        wickDownColor: "#dc2626",
        priceFormat: { type: "price", precision: pricePrecision, minMove },
      });
      series.setData(
        candles.map((c) => ({
          time: c.time as UTCTimestamp,
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
        }))
      );
      mainSeriesRef.current = series;
    } else {
      const isUp =
        (candles[candles.length - 1]?.close ?? 0) >= (candles[0]?.open ?? 0);
      const lineColor = isUp ? "#1e3a8a" : "#dc2626";
      const series = chart.addSeries(AreaSeries, {
        lineColor,
        topColor: isUp ? "rgba(30, 58, 138, 0.2)" : "rgba(220, 38, 38, 0.2)",
        bottomColor: "rgba(255, 255, 255, 0.0)",
        lineWidth: 2,
        priceFormat: { type: "price", precision: pricePrecision, minMove },
      });
      series.setData(
        candles.map((c) => ({
          time: c.time as UTCTimestamp,
          value: c.close,
        }))
      );
      mainSeriesRef.current = series;
    }

    if (candles.some((c) => c.volume > 0)) {
      const vol = chart.addSeries(HistogramSeries, {
        priceFormat: { type: "volume" },
        priceScaleId: "",
      });
      vol.priceScale().applyOptions({
        scaleMargins: { top: 0.82, bottom: 0 },
      });
      vol.setData(
        candles.map((c) => ({
          time: c.time as UTCTimestamp,
          value: c.volume,
          color:
            c.close >= c.open
              ? "rgba(4, 120, 87, 0.25)"
              : "rgba(220, 38, 38, 0.25)",
        }))
      );
      volumeSeriesRef.current = vol;
    }

    lastCandleRef.current = candles[candles.length - 1] ?? null;
    chart.timeScale().fitContent();

    chart.subscribeCrosshairMove((param) => {
      if (!param.time) {
        setHoverBar(null);
        return;
      }
      const match = candles.find((c) => c.time === Number(param.time));
      setHoverBar(match ?? null);
    });

    const onResize = () => {
      if (!chartHostRef.current || !chartRef.current) return;
      chartRef.current.applyOptions({
        width: chartHostRef.current.clientWidth,
        height: getHeight(),
      });
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      chart.remove();
      chartRef.current = null;
      mainSeriesRef.current = null;
      volumeSeriesRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candles, chartType, range, instrument.assetClass, instrument.symbol]);

  // Smooth in-place fetch for candle interval, chart range, and peer symbol clicks
  async function loadChart(
    targetSlug: string,
    opts: { range?: ChartRange; interval?: CandleInterval },
    pushUrl = false
  ) {
    setLoadingData(true);
    setHoverBar(null);
    try {
      const qs = new URLSearchParams({ symbol: targetSlug });
      if (opts.range) qs.set("range", opts.range);
      if (opts.interval) qs.set("interval", opts.interval);
      const res = await fetch(`/api/chart?${qs.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as ChartPayload;
      setInstrument(data.instrument);
      setRange(data.range);
      setIntervalState(data.interval);
      setCandles(data.candles);
      setQuote(data.quote);
      setTechnicals(data.technicals);
      lastPriceRef.current = data.quote.price;
      if (pushUrl && typeof window !== "undefined") {
        window.history.replaceState(null, "", `/markets/${data.instrument.slug}`);
        document.title = `${data.instrument.name} (${data.instrument.symbol}) Live Price & Chart | InvestingRadar`;
      }
    } finally {
      setLoadingData(false);
    }
  }

  // Real-time millisecond ticks for Crypto via Binance WebSocket
  useEffect(() => {
    const binance = instrument.binanceSymbol;
    if (!binance) return;
    let closed = false;
    let ws: WebSocket | null = null;

    try {
      ws = new WebSocket(
        `wss://stream.binance.com:9443/ws/${binance.toLowerCase()}@trade`
      );
      ws.onopen = () => {
        if (!closed) setWsLive(true);
      };
      ws.onmessage = (event) => {
        if (closed) return;
        const msg = JSON.parse(event.data) as { p?: string };
        const nextPrice = Number(msg.p);
        if (!nextPrice || Number.isNaN(nextPrice)) return;

        const prev = lastPriceRef.current;
        if (nextPrice !== prev) {
          setFlash(nextPrice > prev ? "up" : "down");
          window.setTimeout(() => setFlash(null), 450);
          lastPriceRef.current = nextPrice;
        }

        setQuote((q) => {
          const change = nextPrice - q.prevClose;
          const changePercent = q.prevClose ? (change / q.prevClose) * 100 : 0;
          return {
            ...q,
            price: nextPrice,
            change,
            changePercent,
            dayHigh: Math.max(q.dayHigh, nextPrice),
            dayLow: Math.min(q.dayLow, nextPrice),
            updatedAt: new Date().toISOString(),
          };
        });

        const lastBar = lastCandleRef.current;
        const series = mainSeriesRef.current;
        if (lastBar && series) {
          const updatedBar: CandleBar = {
            ...lastBar,
            high: Math.max(lastBar.high, nextPrice),
            low: Math.min(lastBar.low, nextPrice),
            close: nextPrice,
          };
          lastCandleRef.current = updatedBar;
          try {
            if (chartType === "candles") {
              (series as ISeriesApi<"Candlestick">).update({
                time: updatedBar.time as UTCTimestamp,
                open: updatedBar.open,
                high: updatedBar.high,
                low: updatedBar.low,
                close: updatedBar.close,
              });
            } else {
              (series as ISeriesApi<"Area">).update({
                time: updatedBar.time as UTCTimestamp,
                value: updatedBar.close,
              });
            }
          } catch {
            // ignore transient update timing
          }
        }
      };
      ws.onerror = () => {
        if (!closed) setWsLive(false);
      };
      ws.onclose = () => {
        if (!closed) setWsLive(false);
      };
    } catch {
      // ignore WebSocket construction failure
    }

    return () => {
      closed = true;
      ws?.close();
    };
  }, [instrument.binanceSymbol, chartType]);

  // Fast background polling every 12 seconds for Stocks, Indices, FX, Commodities
  useEffect(() => {
    if (instrument.binanceSymbol) return;
    const timer = window.setInterval(async () => {
      try {
        const res = await fetch(
          `/api/chart?symbol=${encodeURIComponent(instrument.slug)}&range=${range}&interval=${interval}`,
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = (await res.json()) as ChartPayload;
        const prev = lastPriceRef.current;
        if (data.quote.price !== prev) {
          setFlash(data.quote.price > prev ? "up" : "down");
          window.setTimeout(() => setFlash(null), 600);
          lastPriceRef.current = data.quote.price;
        }
        setQuote(data.quote);
        setTechnicals(data.technicals);
      } catch {
        // Keep displaying current live snapshot
      }
    }, 12_000);
    return () => window.clearInterval(timer);
  }, [instrument.binanceSymbol, instrument.slug, range, interval]);

  const pos = quote.changePercent >= 0;
  const displayBar = hoverBar ?? candles[candles.length - 1] ?? null;
  const tradingViewUrl = `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(
    instrument.tvSymbol
  )}`;

  return (
    <div className="space-y-6">
      {/* Live Native Quote Header (updates smoothly in-place!) */}
      <section className="border-b-2 border-[#b91c1c] pb-5">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span className="font-mono font-bold uppercase tracking-wider text-[#1e3a8a]">
                {instrument.symbol}
              </span>
              <span className="text-gray-300">·</span>
              <span className="font-semibold uppercase tracking-wider text-gray-500">
                {quote.exchange}
              </span>
              <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#047857]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#047857]" />
                {wsLive ? "Real-Time WS" : quote.marketState}
              </span>
              {loadingData && (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#b91c1c]" />
              )}
            </div>
            <div className="mt-1.5 flex items-center gap-3">
              <StockBadge symbol={instrument.symbol} className="h-10 w-10 text-[12px]" />
              <h1 className="font-serif text-[30px] font-medium leading-tight text-gray-900 sm:text-[36px]">
                {instrument.name}
              </h1>
            </div>
            <p className="mt-1 text-[13.5px] text-gray-600">
              {instrument.description}
            </p>
          </div>

          <div
            className={cn(
              "rounded-sm px-3 py-2 font-mono tabular-nums transition-colors duration-300 sm:text-right",
              flash === "up" && "bg-emerald-50",
              flash === "down" && "bg-red-50"
            )}
          >
            <div className="text-[32px] font-bold leading-none text-gray-900 sm:text-[36px]">
              {formatPrice(quote.price, instrument.assetClass, quote.currency)}
              <span className="ml-1.5 text-[12px] font-semibold text-gray-400">
                {quote.currency}
              </span>
            </div>
            <div
              className={cn(
                "mt-1.5 text-[15px] font-semibold",
                pos ? "text-[#047857]" : "text-[#dc2626]"
              )}
            >
              {pos ? "+" : ""}
              {quote.change.toFixed(instrument.assetClass === "Currencies" ? 4 : 2)}{" "}
              ({pos ? "+" : ""}
              {quote.changePercent.toFixed(2)}%)
            </div>
          </div>
        </div>

        {/* Day & 52-Week Range Bars */}
        <div className="mt-5 flex flex-wrap gap-6 border-t border-gray-100 pt-4">
          <RangeBar
            label="Day's Range"
            low={quote.dayLow}
            high={quote.dayHigh}
            current={quote.price}
            assetClass={instrument.assetClass}
            currency={quote.currency}
          />
          {quote.week52Low !== null && quote.week52High !== null && (
            <RangeBar
              label="52-Week Range"
              low={quote.week52Low}
              high={quote.week52High}
              current={quote.price}
              assetClass={instrument.assetClass}
              currency={quote.currency}
            />
          )}
          <div className="min-w-[130px]">
            <div className="text-[11px] font-semibold text-gray-500">Prev. Close</div>
            <div className="mt-1 font-mono text-[14px] font-bold text-gray-900 tabular-nums">
              {formatPrice(quote.prevClose, instrument.assetClass, quote.currency)}
            </div>
          </div>
          {quote.volume !== null && quote.volume > 0 && (
            <div className="min-w-[120px]">
              <div className="text-[11px] font-semibold text-gray-500">Volume</div>
              <div className="mt-1 font-mono text-[14px] font-bold text-gray-900 tabular-nums">
                {quote.volume >= 1_000_000
                  ? `${(quote.volume / 1_000_000).toFixed(2)}M`
                  : quote.volume >= 1_000
                  ? `${(quote.volume / 1_000).toFixed(1)}K`
                  : quote.volume.toLocaleString("en-US")}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Chart + Technical Summary Grid */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8 xl:col-span-9">
          <div
            ref={chartPanelRef}
            className={cn(
              "border border-gray-200 bg-white",
              isFullscreen && "flex h-screen w-screen flex-col border-0 p-3"
            )}
          >
            {/* Crisp Toolbar with Fullscreen & View in TradingView */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-gray-200 bg-[#f8fafc] px-3 py-2 sm:px-4">
              {/* Top bar: Candle Intervals (like TradingView / Investing.com) */}
              <div className="flex flex-wrap items-center gap-1">
                {isFullscreen && (
                  <span className="mr-2 font-mono text-[13px] font-bold text-[#1e3a8a]">
                    {instrument.symbol}
                  </span>
                )}
                {INTERVALS.map((iv) => (
                  <button
                    key={iv.value}
                    type="button"
                    onClick={() =>
                      void loadChart(instrument.slug, { interval: iv.value }, false)
                    }
                    className={cn(
                      "rounded-sm px-2.5 py-1 text-[12px] font-bold transition",
                      interval === iv.value
                        ? "bg-[#b91c1c] text-white"
                        : "text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    {iv.label}
                  </button>
                ))}
              </div>

              {/* Right controls: Candles/Area + View in TradingView + Fullscreen */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-sm border border-gray-200 bg-white p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setChartType("candles")}
                    className={cn(
                      "rounded-sm px-2.5 py-1 transition",
                      chartType === "candles"
                        ? "bg-[#1e3a8a] text-white"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Candles
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartType("area")}
                    className={cn(
                      "rounded-sm px-2.5 py-1 transition",
                      chartType === "area"
                        ? "bg-[#1e3a8a] text-white"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Area
                  </button>
                </div>

                <a
                  href={tradingViewUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 rounded-sm border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-bold text-gray-800 transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
                >
                  View in TradingView
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  type="button"
                  onClick={() => void toggleFullscreen()}
                  title={isFullscreen ? "Exit fullscreen" : "Fullscreen chart"}
                  className="inline-flex items-center gap-1 rounded-sm border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-bold text-gray-800 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Exit</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Fullscreen</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* OHLC live readout */}
            {displayBar && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-gray-100 px-3 py-1.5 font-mono text-[11.5px] text-gray-600 tabular-nums sm:px-4">
                <span>
                  O <strong className="text-gray-900">{formatPrice(displayBar.open, instrument.assetClass, quote.currency)}</strong>
                </span>
                <span>
                  H <strong className="text-[#047857]">{formatPrice(displayBar.high, instrument.assetClass, quote.currency)}</strong>
                </span>
                <span>
                  L <strong className="text-[#dc2626]">{formatPrice(displayBar.low, instrument.assetClass, quote.currency)}</strong>
                </span>
                <span>
                  C <strong className="text-gray-900">{formatPrice(displayBar.close, instrument.assetClass, quote.currency)}</strong>
                </span>
              </div>
            )}

            {/* Instant Canvas Chart */}
            <div ref={chartHostRef} className={cn("w-full", isFullscreen && "flex-1")} />

            {/* Bottom Timeframe Switch (TradingView / Investing.com style) */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-[#f8fafc] px-3 py-2 sm:px-4">
              <div className="flex items-center gap-1">
                {RANGES.map((r) => (
                  <button
                    key={`btm-${r}`}
                    type="button"
                    onClick={() =>
                      void loadChart(instrument.slug, { range: r }, false)
                    }
                    className={cn(
                      "rounded-sm px-2.5 py-1 text-[11.5px] font-bold transition",
                      range === r
                        ? "bg-white text-[#b91c1c] shadow-sm ring-1 ring-gray-200"
                        : "text-gray-600 hover:bg-gray-200/70 hover:text-gray-900"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-gray-500">
                {wsLive ? "Live WebSocket" : quote.source}
              </span>
            </div>

            {candles.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                Chart data temporarily unavailable for this symbol.
              </div>
            )}
          </div>

          {nseLive && (
            <MarketInsightsGrid
              symbol={instrument.symbol}
              candles={candles}
              dayHigh={quote.dayHigh}
              dayLow={quote.dayLow}
              price={quote.price}
              technicals={technicals}
              marketQuotes={marketQuotes}
              nse={nseLive}
              nifty50={nifty50}
              assetClass={instrument.assetClass}
            />
          )}
        </div>

        {/* Right Sidebar: Technical Summary + Compact Grouped Switcher + Upcoming Events */}
        <aside className="space-y-5 lg:col-span-4 xl:col-span-3">
          <TechnicalSummaryCard
            technicals={technicals}
            range={
              INTERVALS.find((i) => i.value === interval)?.label ?? interval
            }
          />

          {peers.length > 0 && (() => {
            const isIndices = instrument.assetClass === "Indices";
            const visiblePeers = isIndices && peerGroup !== "ALL"
              ? peers.filter((p) => (p.exchange ?? "GLOBAL") === peerGroup)
              : peers;
            return (
              <div className="rounded-[6px] border border-gray-200 bg-white">
                <div className="border-b-2 border-[#b91c1c] px-4 py-2.5">
                  <h3 className="text-[12px] font-bold uppercase tracking-wider text-gray-900">
                    More {instrument.assetClass}
                  </h3>
                </div>

                {isIndices && (
                  <div className="flex items-center gap-1 border-b border-gray-200 bg-[#f8fafc] px-3 py-1.5 text-[10.5px] font-bold uppercase">
                    {(["NSE", "BSE", "GLOBAL"] as const).map((grp) => (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setPeerGroup(grp)}
                        className={cn(
                          "rounded px-2.5 py-1 transition",
                          peerGroup === grp
                            ? "bg-[#171725] text-white"
                            : "text-gray-600 hover:bg-gray-200"
                        )}
                      >
                        {grp === "GLOBAL" ? "Global" : grp}
                      </button>
                    ))}
                  </div>
                )}

                <ul className="max-h-[340px] divide-y divide-gray-100 overflow-y-auto px-2 text-[12.5px]">
                  {visiblePeers.map((p) => {
                    const active = p.slug.toUpperCase() === instrument.slug.toUpperCase();
                    const pPos = (p.changePercent ?? 0) >= 0;
                    return (
                      <li key={p.slug}>
                        <button
                          type="button"
                          onClick={() =>
                            void loadChart(p.slug, { range, interval }, true)
                          }
                          className={cn(
                            "flex w-full items-center justify-between gap-2 px-2 py-2 text-left transition hover:bg-[#f8fafc]",
                            active && "border-l-2 border-[#b91c1c] bg-[#fef2f2]/60"
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <StockBadge symbol={p.symbol} size="sm" />
                            <div className="min-w-0">
                              <div
                                className={cn(
                                  "truncate font-semibold",
                                  active ? "text-[#b91c1c]" : "text-gray-900"
                                )}
                              >
                                {p.name}
                              </div>
                              <div className="font-mono text-[10px] text-[#1e3a8a]">
                                {p.symbol}
                              </div>
                            </div>
                          </div>
                          {typeof p.price === "number" && (
                            <div className="shrink-0 text-right font-mono tabular-nums">
                              <div className="text-[12px] font-semibold text-gray-900">
                                {formatPrice(p.price, p.assetClass, p.currency)}
                              </div>
                              <div
                                className={cn(
                                  "text-[10.5px] font-semibold",
                                  pPos ? "text-[#047857]" : "text-[#dc2626]"
                                )}
                              >
                                {pPos ? "+" : ""}
                                {(p.changePercent ?? 0).toFixed(2)}%
                              </div>
                            </div>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })()}

          {nseLive && nseLive.events.length > 0 && (
            <div className="rounded-[6px] border border-gray-200 bg-white">
              <div className="border-b-2 border-[#1e3a8a] px-4 py-2.5">
                <h3 className="text-[11.5px] font-bold uppercase tracking-wider text-gray-900">
                  Upcoming Events Watch
                </h3>
              </div>
              <ul className="divide-y divide-gray-100 px-3 py-1 text-[12px]">
                {nseLive.events.slice(0, 5).map((ev, i) => (
                  <li key={`${ev.symbol}-${ev.date}-${i}`} className="py-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-semibold text-[#171725]">
                        {ev.symbol}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-semibold text-[#b91c1c]">
                        {ev.date}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-gray-500">
                      {ev.purpose}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
