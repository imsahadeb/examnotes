import type { StockFundamentals } from "@/lib/market-extras";
import { cn } from "@/lib/utils";

function fmtNum(v: number | null | undefined, digits = 2, suffix = ""): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  return `${v.toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}${suffix}`;
}

function RangeBar({
  label,
  low,
  high,
  current,
}: {
  label: string;
  low: number | null;
  high: number | null;
  current: number;
}) {
  const valid =
    low !== null && high !== null && Number.isFinite(low) && Number.isFinite(high) && high > low;
  const pct = valid
    ? Math.min(98, Math.max(2, ((current - (low as number)) / ((high as number) - (low as number))) * 100))
    : 50;

  return (
    <div className="min-w-[180px] flex-1">
      <div className="mb-1 flex items-center justify-between text-[11px] text-gray-500">
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold tabular-nums text-[#171725]">
        <span>{valid ? `₹${(low as number).toLocaleString("en-IN", { maximumFractionDigits: 2 })}` : "—"}</span>
        <div className="relative h-1.5 flex-1 rounded-full bg-gradient-to-r from-[#047857] via-amber-400 to-[#be1f24]">
          {valid && (
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#171725] shadow-xs"
              style={{ left: `${pct}%` }}
            />
          )}
        </div>
        <span>{valid ? `₹${(high as number).toLocaleString("en-IN", { maximumFractionDigits: 2 })}` : "—"}</span>
      </div>
    </div>
  );
}

export function StockSummaryPanel({
  fundamentals,
  currentPrice,
}: {
  fundamentals: StockFundamentals;
  currentPrice: number;
}) {
  const rows: Array<{ label: string; value: string }> = [
    { label: "Market Cap (₹ Cr)", value: fmtNum(fundamentals.marketCapCr) },
    { label: "TTM P/E", value: fmtNum(fundamentals.peRatio) },
    { label: "P/B Ratio", value: fmtNum(fundamentals.pbRatio) },
    { label: "Debt / Equity", value: fmtNum(fundamentals.debtToEquity) },
    { label: "ROE (%)", value: fmtNum(fundamentals.roe, 2, "%") },
    { label: "TTM EPS (₹)", value: fmtNum(fundamentals.eps) },
    { label: "Dividend Yield (%)", value: fmtNum(fundamentals.dividendYield, 2, "%") },
    { label: "Book Value (₹)", value: fmtNum(fundamentals.bookValue) },
    { label: "Revenue TTM (₹ Cr)", value: fmtNum(fundamentals.revenueCr) },
    { label: "Net Profit TTM (₹ Cr)", value: fmtNum(fundamentals.netIncomeCr) },
  ];

  return (
    <section
      id="financials"
      className="scroll-mt-24 space-y-6 rounded-[8px] border border-gray-200 bg-white p-5"
    >
      {/* Top Range Bars + Sector Row */}
      <div className="flex flex-wrap items-center justify-between gap-5 border-b border-gray-200 pb-4">
        <div className="min-w-0">
          <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
            Stock Summary &amp; Fundamentals
          </h2>
          <p className="mt-0.5 text-[12px] text-gray-500">
            {fundamentals.sector || "Equity"}
            {fundamentals.industry ? ` · ${fundamentals.industry}` : ""} ·{" "}
            <span className="font-mono">{fundamentals.exchange}</span>
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-5 lg:w-auto lg:min-w-[500px]">
          {fundamentals.volume !== null && (
            <div>
              <div className="text-[11px] text-gray-500">Volume</div>
              <div className="font-mono text-[13px] font-bold tabular-nums text-[#171725]">
                {fundamentals.volume.toLocaleString("en-IN")}
              </div>
            </div>
          )}
          <RangeBar
            label="Today's Low / High"
            low={fundamentals.dayLow}
            high={fundamentals.dayHigh}
            current={currentPrice}
          />
          <RangeBar
            label="52W Low / High"
            low={fundamentals.low52}
            high={fundamentals.high52}
            current={currentPrice}
          />
        </div>
      </div>

      {/* Key Ratios Grid */}
      <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-5">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between border-b border-gray-100 py-2.5 sm:flex-col sm:items-start sm:gap-1"
          >
            <span className="text-[11.5px] font-medium text-gray-500">
              {r.label}
            </span>
            <span className="font-mono text-[14.5px] font-bold tabular-nums text-[#171725]">
              {r.value}
            </span>
          </div>
        ))}
      </div>

      {/* Margins Summary Pills */}
      {(fundamentals.operatingMargin !== null ||
        fundamentals.grossMargin !== null ||
        fundamentals.revenueGrowthYoY !== null) && (
        <div className="flex flex-wrap gap-3 text-[12px]">
          {fundamentals.operatingMargin !== null && (
            <div className="rounded-[4px] border border-gray-200 bg-[#f8fafc] px-3 py-1.5">
              <span className="text-gray-500">Operating Margin: </span>
              <span className="font-mono font-bold text-[#171725]">
                {fundamentals.operatingMargin.toFixed(2)}%
              </span>
            </div>
          )}
          {fundamentals.grossMargin !== null && (
            <div className="rounded-[4px] border border-gray-200 bg-[#f8fafc] px-3 py-1.5">
              <span className="text-gray-500">Gross Margin: </span>
              <span className="font-mono font-bold text-[#171725]">
                {fundamentals.grossMargin.toFixed(2)}%
              </span>
            </div>
          )}
          {fundamentals.revenueGrowthYoY !== null && (
            <div className="rounded-[4px] border border-gray-200 bg-[#f8fafc] px-3 py-1.5">
              <span className="text-gray-500">Revenue Growth (YoY): </span>
              <span
                className={cn(
                  "font-mono font-bold",
                  fundamentals.revenueGrowthYoY >= 0
                    ? "text-[#047857]"
                    : "text-[#be1f24]"
                )}
              >
                {fundamentals.revenueGrowthYoY >= 0 ? "+" : ""}
                {fundamentals.revenueGrowthYoY.toFixed(2)}%
              </span>
            </div>
          )}
        </div>
      )}

      {/* Quarterly Results Table */}
      <div id="quarterly" className="scroll-mt-24 pt-2">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#be1f24]">
            Quarterly Financial Results
          </h3>
          <span className="text-[11px] text-gray-400">
            Source: {fundamentals.source} · Cached 12h
          </span>
        </div>

        {fundamentals.quarterlyResults.length > 0 ? (
          <div className="overflow-x-auto rounded-[6px] border border-gray-200">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-gray-200 bg-[#f8fafc] text-[11.5px] font-semibold text-gray-600">
                <tr>
                  <th className="px-4 py-2.5">Quarter Ended</th>
                  <th className="px-3 py-2.5 text-right">Revenue (₹ Cr)</th>
                  <th className="px-3 py-2.5 text-right">Net Profit (₹ Cr)</th>
                  <th className="px-3 py-2.5 text-right">EPS (₹)</th>
                  <th className="px-4 py-2.5 text-right">Net Margin (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {fundamentals.quarterlyResults.map((q, idx) => (
                  <tr key={`${q.period}-${idx}`} className="hover:bg-[#f8fafc]">
                    <td className="px-4 py-2.5 font-semibold text-[#171725]">
                      {q.period}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {fmtNum(q.revenueCr)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {fmtNum(q.netProfitCr)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {fmtNum(q.eps)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                      {fmtNum(q.operatingMargin, 2, "%")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-[6px] border border-dashed border-gray-200 bg-[#f8fafc] px-4 py-4 text-[12.5px] text-gray-600">
            Trailing 12-month (TTM) summary shown above: Revenue{" "}
            <strong className="font-mono">{fmtNum(fundamentals.revenueCr)} ₹ Cr</strong>, Net Profit{" "}
            <strong className="font-mono">{fmtNum(fundamentals.netIncomeCr)} ₹ Cr</strong>, EPS{" "}
            <strong className="font-mono">₹{fmtNum(fundamentals.eps)}</strong>.
            Detailed quarterly filing table updates automatically when NSE filing feed responds.
          </div>
        )}
      </div>

      <p className="text-[11px] text-gray-400">
        * Values as of latest reported period / market close. For informational purposes only.
      </p>
    </section>
  );
}
