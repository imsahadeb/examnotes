"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

function fmtInrShort(val: number): string {
  if (val >= 1e7) return `₹${(val / 1e7).toFixed(2)} Cr`;
  if (val >= 1e5) return `₹${(val / 1e5).toFixed(2)} L`;
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
}

function calcSipFutureValue(monthly: number, annualRatePct: number, years: number): number {
  const n = years * 12;
  if (annualRatePct <= 0) return monthly * n;
  const r = annualRatePct / 100 / 12;
  return monthly * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
}

export function LearnSipCalculator() {
  const [monthly, setMonthly] = useState(15000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(12);

  const stats = useMemo(() => {
    const invested = monthly * years * 12;
    const fdVal = calcSipFutureValue(monthly, 6.5, years);
    const equityVal = calcSipFutureValue(monthly, rate, years);
    const maxVal = Math.max(invested, fdVal, equityVal, 1);
    return { invested, fdVal, equityVal, maxVal };
  }, [monthly, years, rate]);

  const gain = Math.max(0, stats.equityVal - stats.invested);

  return (
    <div className="my-7 border-y border-[#e5e7eb] py-5">
      <div className="mb-4 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.04em] text-[#374151]">
        <Calculator className="h-3.5 w-3.5 text-[#1e3a8a]" />
        <span>Interactive SIP &amp; Compounding Simulator</span>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-6">
          <div>
            <div className="mb-1 flex items-center justify-between text-[13px]">
              <label className="font-semibold text-[#334155]">Monthly Investment</label>
              <span className="font-bold tabular-nums text-[#1e3a8a]">
                ₹{monthly.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="w-full accent-[#1e3a8a]"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-[13px]">
              <label className="font-semibold text-[#334155]">Time Horizon</label>
              <span className="font-bold tabular-nums text-[#1e3a8a]">
                {years} Years
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={35}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-[#1e3a8a]"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-[13px]">
              <label className="font-semibold text-[#334155]">Expected Annual Return</label>
              <span className="font-bold tabular-nums text-[#047857]">
                {rate}% p.a.
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={18}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-[#047857]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] p-3">
            <div>
              <div className="text-[11px] font-semibold uppercase text-[#64748b]">
                Total Invested
              </div>
              <div className="mt-0.5 text-[16px] font-bold tabular-nums text-[#111827]">
                {fmtInrShort(stats.invested)}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase text-[#64748b]">
                Wealth Gained
              </div>
              <div className="mt-0.5 text-[16px] font-bold tabular-nums text-[#047857]">
                +{fmtInrShort(gain)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-4 md:col-span-6">
          {[
            {
              label: "Idle Cash (0%)",
              val: stats.invested,
              color: "#b91c1c",
            },
            {
              label: "Fixed Deposit (~6.5%)",
              val: stats.fdVal,
              color: "#1e3a8a",
            },
            {
              label: `Invested (${rate}% p.a.)`,
              val: stats.equityVal,
              color: "#047857",
            },
          ].map((row) => {
            const pct = Math.max(4, Math.round((row.val / stats.maxVal) * 100));
            return (
              <div key={row.label}>
                <div className="mb-1 flex items-center justify-between text-[12.5px]">
                  <span className="font-semibold text-[#334155]">{row.label}</span>
                  <span
                    className="font-bold tabular-nums"
                    style={{ color: row.color }}
                  >
                    {fmtInrShort(row.val)}
                  </span>
                </div>
                <div className="h-4 w-full overflow-hidden rounded bg-[#f1f5f9]">
                  <div
                    className="h-full rounded transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: row.color }}
                  />
                </div>
              </div>
            );
          })}
          <p className="text-[11px] text-[#64748b]">
            Illustrative pre-tax estimate assuming monthly compounding. Market returns fluctuate and are never guaranteed.
          </p>
        </div>
      </div>
    </div>
  );
}
