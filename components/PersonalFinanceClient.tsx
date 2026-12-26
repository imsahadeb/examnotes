"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

export function PersonalFinanceClient() {
  const [principal, setPrincipal] = useState(2500000);
  const [rate, setRate] = useState(8.75);
  const [years, setYears] = useState(20);

  const months = years * 12;
  const r = rate / 12 / 100;
  const emi =
    r > 0
      ? (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
      : principal / months;
  const totalPay = emi * months;
  const totalInterest = Math.max(0, totalPay - principal);
  const principalPct = totalPay > 0 ? Math.round((principal / totalPay) * 100) : 50;

  return (
    <section className="rounded-[8px] border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center gap-2">
        <Calculator className="h-5 w-5 text-[#be1f24]" />
        <h2 className="font-serif italic text-[22px] font-bold text-[#171725]">
          Home Loan EMI Calculator
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-5 md:col-span-7">
          <div>
            <div className="mb-1.5 flex justify-between text-[13px]">
              <span className="font-medium text-gray-700">Loan Amount (₹)</span>
              <span className="font-mono font-bold text-[#171725]">
                ₹{principal.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min={100000}
              max={20000000}
              step={100000}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-[#be1f24]"
            />
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-[13px]">
              <span className="font-medium text-gray-700">Interest Rate (p.a.)</span>
              <span className="font-mono font-bold text-[#171725]">{rate}%</span>
            </div>
            <input
              type="range"
              min={6}
              max={18}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-[#be1f24]"
            />
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-[13px]">
              <span className="font-medium text-gray-700">Loan Tenure (Years)</span>
              <span className="font-mono font-bold text-[#171725]">{years} yrs</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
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
              <span className="text-gray-600">Monthly EMI</span>
              <span className="font-mono text-[17px] font-bold text-[#be1f24]">
                ₹{Math.round(emi).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Principal Amount</span>
              <span className="font-mono font-bold text-[#171725]">
                ₹{Math.round(principal).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Interest</span>
              <span className="font-mono font-bold text-[#1e3a8a]">
                ₹{Math.round(totalInterest).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2.5">
              <span className="font-bold text-[#171725]">Total Payable</span>
              <span className="font-mono font-bold text-[#171725]">
                ₹{Math.round(totalPay).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-[#1e3a8a] transition-all"
                style={{ width: `${principalPct}%` }}
              />
              <div
                className="h-full bg-[#be1f24] transition-all"
                style={{ width: `${100 - principalPct}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] font-medium text-gray-500">
              <span className="text-[#1e3a8a]">Principal {principalPct}%</span>
              <span className="text-[#be1f24]">Interest {100 - principalPct}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
