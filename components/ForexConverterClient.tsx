"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";

const CURRENCIES = ["INR", "USD", "EUR", "GBP", "AED", "SGD", "JPY", "CHF"] as const;

export function ForexConverterClient({
  inrRates,
}: {
  inrRates: Record<string, number>;
}) {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState<string>("USD");
  const [to, setTo] = useState<string>("INR");

  const num = Number(amount);
  const fromInr = inrRates[from] ?? 1;
  const toInr = inrRates[to] ?? 1;
  const converted =
    Number.isFinite(num) && toInr > 0 ? (num * fromInr) / toInr : 0;

  return (
    <div className="rounded-[6px] border border-gray-200 bg-white p-5">
      <h2 className="mb-3 font-serif italic text-[22px] font-bold text-[#171725]">
        Currency Converter
      </h2>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
            Amount &amp; From
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="h-10 w-full rounded-[5px] border border-gray-300 px-3 font-sans text-[14px] tabular-nums text-[#1f2937] focus:border-[#be1f24] focus:outline-none"
            />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="h-10 rounded-[5px] border border-gray-300 bg-[#f8fafc] px-2.5 font-sans text-[13px] font-medium text-[#1f2937]"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          aria-label="Swap currencies"
          className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-[#171725] transition hover:border-[#be1f24] hover:text-[#be1f24]"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>

        <div className="space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
            Converted To
          </label>
          <div className="flex gap-2">
            <div className="flex h-10 w-full items-center rounded-[5px] border border-gray-200 bg-[#f8fafc] px-3 font-sans text-[15px] font-semibold text-[#1f2937] tabular-nums">
              {converted.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 4,
              })}
            </div>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="h-10 rounded-[5px] border border-gray-300 bg-[#f8fafc] px-2.5 font-sans text-[13px] font-medium text-[#1f2937]"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11.5px] text-gray-400">
        Reference rate: 1 {from} ={" "}
        <span className="font-sans font-medium tabular-nums text-[#475569]">
          {((fromInr || 1) / (toInr || 1)).toFixed(4)} {to}
        </span>{" "}
        (Frankfurter ECB feed)
      </p>
    </div>
  );
}
