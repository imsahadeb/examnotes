"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface MfSearchHit {
  schemeCode: number;
  schemeName: string;
}

const POPULAR_SCHEMES = [
  { code: 122639, label: "Parag Parikh Flexi Cap Direct (G)", tag: "Flexi Cap" },
  { code: 118989, label: "HDFC Mid-Cap Opportunities Direct (G)", tag: "Mid Cap" },
  { code: 120503, label: "Axis ELSS Tax Saver Direct (G)", tag: "ELSS" },
  { code: 118778, label: "Nippon India Small Cap Direct (G)", tag: "Small Cap" },
  { code: 120716, label: "UTI Nifty 50 Index Direct (G)", tag: "Index Fund" },
  { code: 120586, label: "ICICI Prudential Bluechip Direct (G)", tag: "Large Cap" },
];

export function MutualFundsClient() {
  // Live AMFI NAV search
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [hits, setHits] = useState<MfSearchHit[]>([]);

  // Interactive SIP Calculator
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const months = years * 12;
  const i = rate / 12 / 100;
  const invested = monthly * months;
  const futureValue =
    i > 0
      ? monthly * (((Math.pow(1 + i, months) - 1) / i) * (1 + i))
      : invested;
  const estReturns = Math.max(0, futureValue - invested);
  const investedPct = futureValue > 0 ? Math.round((invested / futureValue) * 100) : 50;

  async function searchSchemes(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q.length < 2) return;
    setSearching(true);
    setHits([]);
    try {
      const res = await fetch(
        `https://api.mfapi.in/mf/search?q=${encodeURIComponent(q)}`
      );
      if (res.ok) {
        const data = (await res.json()) as MfSearchHit[];
        setHits(Array.isArray(data) ? data.slice(0, 8) : []);
      }
    } catch {
      setHits([]);
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Live AMFI NAV Lookup + Popular Direct Funds */}
      <section className="rounded-[8px] border border-gray-200 bg-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
              Live Mutual Fund NAV Lookup
            </h2>
            <p className="text-[12px] text-gray-500">
              Search any Indian AMFI scheme or tap a popular Direct Growth fund below.
            </p>
          </div>
          <span className="rounded bg-[#f8fafc] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-gray-500">
            AMFI / mfapi.in
          </span>
        </div>

        <form onSubmit={searchSchemes} className="flex max-w-lg gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search HDFC, SBI Nifty 50, Parag Parikh..."
              className="h-10 w-full rounded-[5px] border border-gray-300 pl-9 pr-3 text-[13px] focus:border-[#be1f24] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="inline-flex h-10 items-center gap-1.5 rounded-[5px] bg-[#be1f24] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#9f191d] disabled:opacity-60"
          >
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
          </button>
        </form>

        {hits.length > 0 && (
          <div className="mt-3 divide-y divide-gray-100 rounded-[5px] border border-gray-200 bg-[#f8fafc]">
            {hits.map((h) => (
              <Link
                key={h.schemeCode}
                href={`/mutual-funds/${h.schemeCode}`}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-[12.5px] transition hover:bg-white"
              >
                <span className="font-medium text-[#171725]">{h.schemeName}</span>
                <span className="shrink-0 font-mono text-[11px] font-semibold text-[#1e3a8a]">
                  Full Analysis ›
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_SCHEMES.map((s) => (
            <Link
              key={s.code}
              href={`/mutual-funds/${s.code}`}
              className="group rounded-[6px] border border-gray-200 bg-white p-3.5 text-left transition hover:border-[#be1f24] hover:bg-[#fef2f2]/40"
            >
              <span className="inline-block rounded bg-[#f1f5f9] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1e3a8a]">
                {s.tag}
              </span>
              <div className="mt-1.5 text-[13px] font-semibold leading-snug text-[#171725] group-hover:text-[#be1f24]">
                {s.label}
              </div>
              <div className="mt-1 text-[11px] font-medium text-[#1e3a8a]">
                Open Full Analysis ›
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive SIP Calculator */}
      <section className="rounded-[8px] border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Calculator className="h-5 w-5 text-[#be1f24]" />
          <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
            SIP Return Calculator
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          <div className="space-y-5 md:col-span-7">
            <div>
              <div className="mb-1.5 flex justify-between text-[13px]">
                <span className="font-medium text-gray-700">Monthly Investment (₹)</span>
                <span className="font-mono font-bold text-[#171725]">
                  ₹{monthly.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={100000}
                step={500}
                value={monthly}
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="w-full accent-[#be1f24]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-[13px]">
                <span className="font-medium text-gray-700">Expected Return Rate (p.a.)</span>
                <span className="font-mono font-bold text-[#171725]">{rate}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                step={0.5}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-[#be1f24]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-[13px]">
                <span className="font-medium text-gray-700">Time Period (Years)</span>
                <span className="font-mono font-bold text-[#171725]">{years} yrs</span>
              </div>
              <input
                type="range"
                min={1}
                max={35}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-[#be1f24]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[6px] border border-gray-200 bg-[#f8fafc] p-4 md:col-span-5">
            <div className="space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-gray-600">Invested Amount</span>
                <span className="font-mono font-bold text-[#171725]">
                  ₹{Math.round(invested).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Est. Returns</span>
                <span className="font-mono font-bold text-[#047857]">
                  ₹{Math.round(estReturns).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2.5 text-[15px]">
                <span className="font-bold text-[#171725]">Total Value</span>
                <span className="font-mono font-bold text-[#be1f24]">
                  ₹{Math.round(futureValue).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className={cn("h-full bg-[#1e3a8a] transition-all")}
                  style={{ width: `${investedPct}%` }}
                />
                <div
                  className="h-full bg-[#047857] transition-all"
                  style={{ width: `${100 - investedPct}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-gray-500">
                <span className="text-[#1e3a8a]">Invested {investedPct}%</span>
                <span className="text-[#047857]">Returns {100 - investedPct}%</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
