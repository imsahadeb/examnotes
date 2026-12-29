"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CALCULATORS, type CalculatorSlug } from "@/lib/calculators";
import { cn } from "@/lib/utils";
import { CalculatorIcon } from "./CalculatorIcon";
import {
  CalculatorGrowthChart,
  type ChartSeriesPoint,
} from "./CalculatorGrowthChart";
import { CalculatorDonutChart } from "./CalculatorDonutChart";

const fmtINR = (n: number) => `₹ ${Math.round(n).toLocaleString("en-IN")}`;
const fmtShortINR = (n: number) => {
  const abs = Math.abs(n);
  if (abs >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  if (abs >= 1e3) return `₹${Math.round(n / 1e3)} K`;
  return `₹${Math.round(n)}`;
};

type Frequency = "monthly" | "quarterly" | "yearly";

function periodsPerYear(freq: Frequency): number {
  if (freq === "quarterly") return 4;
  if (freq === "yearly") return 1;
  return 12;
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (next: number) => void;
}) {
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState("");

  const formattedDisplay = (() => {
    const numStr =
      prefix === "₹"
        ? Math.round(value).toLocaleString("en-IN")
        : Number.isInteger(step)
        ? String(Math.round(value))
        : String(Number(value.toFixed(2)));
    return [prefix, numStr, suffix].filter(Boolean).join(" ");
  })();

  const pct = Math.max(
    0,
    Math.min(100, ((Math.min(max, Math.max(min, value)) - min) / Math.max(max - min, 1)) * 100)
  );

  return (
    <div className="rounded-[4px] border border-[#f0f0f0] bg-white px-4 py-3.5 transition focus-within:border-[#e0e0e0]">
      <div className="mb-3.5 flex items-center justify-between gap-4">
        <label className="text-[14px] text-[#424242]">{label}</label>
        <input
          type="text"
          inputMode="decimal"
          value={focused ? draft : formattedDisplay}
          onFocus={() => {
            setDraft(String(value));
            setFocused(true);
          }}
          onBlur={() => {
            setFocused(false);
            const cleaned = Number(draft.replace(/[^0-9.]/g, ""));
            if (Number.isFinite(cleaned) && draft.trim() !== "") {
              onChange(Math.max(min, Math.min(max, cleaned)));
            }
          }}
          onChange={(e) => {
            setDraft(e.target.value);
            const cleaned = Number(e.target.value.replace(/[^0-9.]/g, ""));
            if (Number.isFinite(cleaned) && e.target.value.trim() !== "") {
              onChange(cleaned);
            }
          }}
          className="w-[140px] rounded-[3px] border border-[#e6e6e6] bg-white px-3 py-1.5 text-right text-[14px] font-normal text-[#424242] tabular-nums outline-none transition focus:border-[#be1f24]"
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, #f2b7b9 0%, #f2b7b9 ${pct}%, #e9ecef ${pct}%, #e9ecef 100%)`,
        }}
        className="ir-calc-slider"
      />
    </div>
  );
}

function FrequencyRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Frequency;
  onChange: (next: Frequency) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[4px] border border-[#f0f0f0] bg-white px-4 py-3">
      <label className="text-[14px] text-[#424242]">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as Frequency)}
          className="w-[140px] appearance-none rounded-[3px] border border-[#e6e6e6] bg-white px-3 py-1.5 pr-8 text-[14px] text-[#424242] outline-none transition focus:border-[#be1f24]"
        >
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]" />
      </div>
    </div>
  );
}

export function CalculatorToolClient({ slug }: { slug: CalculatorSlug }) {
  // NPS
  const [npsFreq, setNpsFreq] = useState<Frequency>("monthly");
  const [npsAmount, setNpsAmount] = useState(5000);
  const [npsRate, setNpsRate] = useState(8);
  const [npsAge, setNpsAge] = useState(30);
  const [npsRetireAge, setNpsRetireAge] = useState(60);
  const [npsAnnuityPct, setNpsAnnuityPct] = useState(40);
  const [npsAnnuityRate, setNpsAnnuityRate] = useState(6);

  // EPF
  const [epfBasic, setEpfBasic] = useState(45000);
  const [epfAge, setEpfAge] = useState(28);
  const [epfBalance, setEpfBalance] = useState(250000);
  const [epfHike, setEpfHike] = useState(6);
  const [epfRate, setEpfRate] = useState(8.25);

  // EPS
  const [epsHigherWage, setEpsHigherWage] = useState(false);
  const [epsSalary, setEpsSalary] = useState(15000);
  const [epsService, setEpsService] = useState(25);
  const [epsRetireAge, setEpsRetireAge] = useState(58);

  // PPF
  const [ppfYearly, setPpfYearly] = useState(150000);
  const [ppfYears, setPpfYears] = useState(15);
  const [ppfRate, setPpfRate] = useState(7.1);

  // SIP / Step-up SIP
  const [sipFreq, setSipFreq] = useState<Frequency>("monthly");
  const [sipAmount, setSipAmount] = useState(10000);
  const [sipYears, setSipYears] = useState(10);
  const [sipRate, setSipRate] = useState(12);
  const [sipStepUp, setSipStepUp] = useState(10);

  // Lumpsum
  const [lumpAmount, setLumpAmount] = useState(200000);
  const [lumpYears, setLumpYears] = useState(10);
  const [lumpRate, setLumpRate] = useState(12);

  // SWP
  const [swpCorpus, setSwpCorpus] = useState(2500000);
  const [swpWithdraw, setSwpWithdraw] = useState(20000);
  const [swpRate, setSwpRate] = useState(9);
  const [swpYears, setSwpYears] = useState(15);

  // FD
  const [fdAmount, setFdAmount] = useState(500000);
  const [fdRate, setFdRate] = useState(7.25);
  const [fdYears, setFdYears] = useState(5);

  // EMI
  const [emiPrincipal, setEmiPrincipal] = useState(2500000);
  const [emiRate, setEmiRate] = useState(8.75);
  const [emiYears, setEmiYears] = useState(20);

  const [showAllYears, setShowAllYears] = useState(false);

  const computed = useMemo(() => {
    const rows: string[][] = [];
    const chartPoints: ChartSeriesPoint[] = [];
    let chartTitle = "Returns over time";
    let chartLegendA = "Invested";
    let chartLegendB = "Total value";
    let chartCaption =
      "Projected nominal growth assuming steady annual compounding. Actual market returns vary.";
    let headers: string[] = [];
    let gridMetrics: Array<{ label: string; value: string; dotColor?: string }> = [];
    let chartColorA = "#64748b";
    let chartColorB = "#059669";
    let chartAreaColorB = "#ecfdf5";
    let donut = {
      labelA: "Invested",
      valueA: 0,
      labelB: "Est. returns",
      valueB: 0,
      pctA: 50,
      centerValue: "₹0",
      centerLabel: "Total value",
      colorA: "#cbd5e1",
      colorB: "#059669",
      textColorA: "#475569",
      textColorB: "#047857",
      isYears: false,
    };
    let warning = "";

    if (slug === "nps") {
      const safeRetire = Math.max(npsAge + 1, Math.min(70, npsRetireAge));
      const yrs = Math.max(1, safeRetire - npsAge);
      const ppy = periodsPerYear(npsFreq);
      const r = npsRate / ppy / 100;
      let bal = 0;
      let inv = 0;
      for (let y = 1; y <= yrs; y++) {
        for (let p = 0; p < ppy; p++) {
          bal = (bal + npsAmount) * (1 + r);
          inv += npsAmount;
        }
        rows.push([`Age ${npsAge + y}`, fmtINR(inv), fmtINR(bal - inv), fmtINR(bal)]);
        chartPoints.push({ label: `Age ${npsAge + y}`, a: inv, b: bal });
      }
      chartTitle = "NPS corpus growth over time";
      chartLegendA = "Total invested";
      chartLegendB = "Maturity value";
      const annCorpus = bal * (npsAnnuityPct / 100);
      const lumpSum = bal - annCorpus;
      const monthlyPension = (annCorpus * (npsAnnuityRate / 100)) / 12;
      gridMetrics = [
        { label: "Maturity amount", value: fmtINR(bal) },
        { label: "Pension/month", value: fmtINR(monthlyPension) },
        { label: "Total invested", value: fmtINR(inv) },
        { label: "Expected returns", value: fmtINR(bal - inv) },
        { label: "Lump Sum Withdrawal", value: fmtINR(lumpSum) },
        { label: "Annuity Corpus", value: fmtINR(annCorpus) },
      ];
      donut = {
        labelA: `Annuity (${npsAnnuityPct}%)`,
        valueA: annCorpus,
        labelB: `Lump sum (${100 - npsAnnuityPct}%)`,
        valueB: lumpSum,
        pctA: npsAnnuityPct,
        centerValue: fmtShortINR(bal),
        centerLabel: "Maturity value",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Age", "Invested", "Wealth gain", "Maturity value"];
    } else if (slug === "epf") {
      const yrs = Math.max(1, 58 - Math.min(57, Math.max(18, epfAge)));
      let bal = epfBalance;
      let basic = epfBasic;
      let empTot = 0;
      let emprTot = 0;
      for (let y = 1; y <= yrs; y++) {
        let ye = 0;
        let yr = 0;
        for (let m = 0; m < 12; m++) {
          const emp = basic * 0.12;
          const eps = Math.min(basic, 15000) * 0.0833;
          const emprEpf = Math.max(0, basic * 0.12 - eps);
          ye += emp;
          yr += emprEpf;
          bal += emp + emprEpf;
        }
        bal *= 1 + epfRate / 100;
        empTot += ye;
        emprTot += yr;
        const totC = epfBalance + empTot + emprTot;
        rows.push([`Age ${epfAge + y}`, fmtINR(basic), fmtINR(ye + yr), fmtINR(bal)]);
        chartPoints.push({ label: `Age ${epfAge + y}`, a: totC, b: bal });
        basic *= 1 + epfHike / 100;
      }
      chartTitle = "EPF balance growth over time";
      chartLegendA = "Total contributed";
      chartLegendB = "EPF balance";
      chartCaption =
        "Assumes constant annual EPFO interest rate and yearly salary increments. Actual rates are declared annually.";
      const contrib = epfBalance + empTot + emprTot;
      gridMetrics = [
        { label: "EPF maturity value", value: fmtINR(bal) },
        { label: "Interest earned", value: fmtINR(bal - contrib), dotColor: "#059669" },
        { label: "Employee share (12%)", value: fmtINR(empTot), dotColor: "#cbd5e1" },
        { label: "Employer EPF share", value: fmtINR(emprTot) },
      ];
      donut = {
        labelA: "Contributed",
        valueA: contrib,
        labelB: "Interest earned",
        valueB: Math.max(0, bal - contrib),
        pctA: (contrib / Math.max(bal, 1)) * 100,
        centerValue: fmtShortINR(bal),
        centerLabel: "Maturity value",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Age", "Basic + DA", "Yearly contrib.", "Balance"];
    } else if (slug === "eps") {
      const cap = epsHigherWage ? epsSalary : Math.min(epsSalary, 15000);
      const bonus = epsService >= 20 ? 2 : 0;
      const eff = Math.min(35, epsService + bonus);
      const base = (cap * eff) / 70;
      const yearsEarly = epsRetireAge < 58 ? 58 - epsRetireAge : 0;
      const factor = yearsEarly > 0 ? Math.pow(0.96, yearsEarly) : 1;
      const monthly = Math.max(1000, base * factor);
      for (let age = 50; age <= 60; age++) {
        const f = age < 58 ? Math.pow(0.96, 58 - age) : 1;
        const p = Math.max(1000, base * f);
        rows.push([
          `Age ${age}${age === 58 ? " (Standard)" : ""}`,
          `${Math.round((1 - f) * 100)}%`,
          fmtINR(p),
          fmtINR(p * 12),
        ]);
        chartPoints.push({ label: `Age ${age}`, a: Math.max(1000, base), b: p });
      }
      chartTitle = "Monthly pension by retirement age";
      chartLegendA = "Standard (Age 58)";
      chartLegendB = "Adjusted pension";
      chartCaption =
        "Starting EPS-95 pension between age 50 and 57 applies a 4% compounding reduction per year prior to age 58.";
      gridMetrics = [
        { label: "Monthly pension", value: fmtINR(monthly) },
        { label: "Annual pension", value: fmtINR(monthly * 12) },
        { label: "Pensionable salary", value: fmtINR(cap) },
        { label: "Service (+ bonus)", value: `${eff} years` },
        { label: "Early reduction", value: yearsEarly > 0 ? `${Math.round((1 - factor) * 100)}%` : "0%" },
        { label: "Statutory minimum", value: "₹ 1,000 / mo" },
      ];
      const servicePct = (eff / 35) * 100;
      donut = {
        labelA: "Remaining",
        valueA: Math.max(0, 35 - eff),
        labelB: "Service yrs",
        valueB: eff,
        pctA: 100 - servicePct,
        centerValue: `${eff} / 35`,
        centerLabel: "Service yrs",
        colorA: "#e2e8f0",
        colorB: "#059669",
        textColorA: "#64748b",
        textColorB: "#047857",
        isYears: true,
      };
      headers = ["Start age", "Reduction", "Monthly pension", "Annual pension"];
    } else if (slug === "ppf") {
      const yrs = Math.max(15, Math.min(50, Math.round(ppfYears)));
      const r = ppfRate / 100;
      let bal = 0;
      let inv = 0;
      for (let y = 1; y <= yrs; y++) {
        bal = (bal + ppfYearly) * (1 + r);
        inv += ppfYearly;
        rows.push([`Year ${y}`, fmtINR(inv), fmtINR(bal - inv), fmtINR(bal)]);
        chartPoints.push({ label: `Yr ${y}`, a: inv, b: bal });
      }
      chartTitle = "PPF balance growth over time";
      chartLegendA = "Total invested";
      chartLegendB = "Maturity value";
      chartCaption =
        "Assumes yearly deposit before April 5 with annual compounding. PPF interest rates are reviewed quarterly by the Government of India.";
      gridMetrics = [
        { label: "Invested amount", value: fmtINR(inv), dotColor: "#cbd5e1" },
        { label: "Maturity value", value: fmtINR(bal) },
        { label: "Total interest", value: fmtINR(bal - inv), dotColor: "#059669" },
      ];
      donut = {
        labelA: "Total invested",
        valueA: inv,
        labelB: "Total interest",
        valueB: Math.max(0, bal - inv),
        pctA: (inv / Math.max(bal, 1)) * 100,
        centerValue: fmtShortINR(bal),
        centerLabel: "Maturity value",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Year", "Invested", "Interest earned", "Closing balance"];
    } else if (slug === "sip" || slug === "step-up-sip") {
      const ppy = periodsPerYear(sipFreq);
      const r = sipRate / ppy / 100;
      const step = slug === "step-up-sip" ? sipStepUp : 0;
      let bal = 0;
      let inv = 0;
      let pAmt = sipAmount;
      for (let y = 1; y <= sipYears; y++) {
        for (let p = 0; p < ppy; p++) {
          bal = (bal + pAmt) * (1 + r);
          inv += pAmt;
        }
        rows.push([`Year ${y}`, fmtINR(pAmt), fmtINR(inv), fmtINR(bal)]);
        chartPoints.push({ label: `Yr ${y}`, a: inv, b: bal });
        pAmt *= 1 + step / 100;
      }
      chartTitle =
        slug === "step-up-sip"
          ? "Step up SIP returns over time"
          : "SIP returns over time";
      chartLegendA = "Invested amount";
      chartLegendB = "Total value";
      gridMetrics = [
        { label: "Invested amount", value: fmtINR(inv), dotColor: "#cbd5e1" },
        { label: "Total value", value: fmtINR(bal) },
        { label: "Estimated returns", value: fmtINR(bal - inv), dotColor: "#059669" },
      ];
      donut = {
        labelA: "Invested",
        valueA: inv,
        labelB: "Est. returns",
        valueB: Math.max(0, bal - inv),
        pctA: (inv / Math.max(bal, 1)) * 100,
        centerValue: fmtShortINR(bal),
        centerLabel: "Total value",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Year", "Installment", "Invested", "Value"];
    } else if (slug === "lumpsum") {
      let bal = lumpAmount;
      for (let y = 1; y <= lumpYears; y++) {
        bal *= 1 + lumpRate / 100;
        rows.push([`Year ${y}`, fmtINR(lumpAmount), fmtINR(bal - lumpAmount), fmtINR(bal)]);
        chartPoints.push({ label: `Yr ${y}`, a: lumpAmount, b: bal });
      }
      chartTitle = "Lumpsum compounding over time";
      chartLegendA = "Invested amount";
      chartLegendB = "Total value";
      gridMetrics = [
        { label: "Invested amount", value: fmtINR(lumpAmount), dotColor: "#cbd5e1" },
        { label: "Total value", value: fmtINR(bal) },
        { label: "Estimated returns", value: fmtINR(bal - lumpAmount), dotColor: "#059669" },
      ];
      donut = {
        labelA: "Invested",
        valueA: lumpAmount,
        labelB: "Est. returns",
        valueB: Math.max(0, bal - lumpAmount),
        pctA: (lumpAmount / Math.max(bal, 1)) * 100,
        centerValue: fmtShortINR(bal),
        centerLabel: "Total value",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Year", "Invested", "Gain", "Value"];
    } else if (slug === "swp") {
      const r = swpRate / 12 / 100;
      let bal = swpCorpus;
      let withdrawn = 0;
      let depletedYear: number | null = null;
      for (let y = 1; y <= swpYears; y++) {
        for (let m = 0; m < 12; m++) {
          bal = bal * (1 + r) - swpWithdraw;
          if (bal > 0) {
            withdrawn += swpWithdraw;
          } else {
            bal = 0;
            if (!depletedYear) depletedYear = y;
            break;
          }
        }
        rows.push([`Year ${y}`, fmtINR(withdrawn), fmtINR(bal)]);
        chartPoints.push({ label: `Yr ${y}`, a: withdrawn, b: bal });
      }
      chartTitle = "SWP balance vs withdrawals over time";
      chartLegendA = "Cumulative withdrawn";
      chartLegendB = "Remaining balance";
      chartCaption =
        "Shows how steady monthly withdrawals impact your remaining invested balance across the chosen duration.";
      gridMetrics = [
        { label: "Initial corpus", value: fmtINR(swpCorpus) },
        { label: "Total withdrawn", value: fmtINR(withdrawn), dotColor: "#cbd5e1" },
        { label: "Final balance", value: fmtINR(bal), dotColor: "#059669" },
      ];
      if (depletedYear) {
        warning = `At this withdrawal rate, the corpus exhausts in Year ${depletedYear}.`;
      }
      donut = {
        labelA: "Withdrawn",
        valueA: withdrawn,
        labelB: "Remaining",
        valueB: bal,
        pctA: (withdrawn / Math.max(withdrawn + bal, 1)) * 100,
        centerValue: fmtShortINR(bal),
        centerLabel: "Final balance",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Year", "Cumulative withdrawn", "Ending balance"];
    } else if (slug === "fd") {
      let bal = fdAmount;
      for (let y = 1; y <= fdYears; y++) {
        bal = fdAmount * Math.pow(1 + fdRate / 100 / 4, 4 * y);
        rows.push([`Year ${y}`, fmtINR(fdAmount), fmtINR(bal - fdAmount), fmtINR(bal)]);
        chartPoints.push({ label: `Yr ${y}`, a: fdAmount, b: bal });
      }
      chartTitle = "FD maturity growth over time";
      chartLegendA = "Deposit principal";
      chartLegendB = "Maturity value";
      chartCaption = "Pre-tax growth calculated using quarterly compounding (standard Indian bank FD).";
      gridMetrics = [
        { label: "Deposit amount", value: fmtINR(fdAmount), dotColor: "#cbd5e1" },
        { label: "Maturity value", value: fmtINR(bal) },
        { label: "Interest earned", value: fmtINR(bal - fdAmount), dotColor: "#059669" },
      ];
      donut = {
        labelA: "Principal",
        valueA: fdAmount,
        labelB: "Interest",
        valueB: Math.max(0, bal - fdAmount),
        pctA: (fdAmount / Math.max(bal, 1)) * 100,
        centerValue: fmtShortINR(bal),
        centerLabel: "Maturity value",
        colorA: "#cbd5e1",
        colorB: "#059669",
        textColorA: "#475569",
        textColorB: "#047857",
        isYears: false,
      };
      headers = ["Year", "Principal", "Interest", "Maturity"];
    } else {
      const n = emiYears * 12;
      const r = emiRate / 12 / 100;
      const emi =
        r > 0
          ? (emiPrincipal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
          : emiPrincipal / n;
      const total = emi * n;
      let bal = emiPrincipal;
      let cumPrin = 0;
      for (let y = 1; y <= emiYears; y++) {
        let yp = 0;
        let yi = 0;
        for (let m = 0; m < 12; m++) {
          const intr = bal * r;
          const pr = Math.min(bal, emi - intr);
          bal = Math.max(0, bal - pr);
          yp += pr;
          yi += intr;
        }
        cumPrin += yp;
        rows.push([`Year ${y}`, fmtINR(yp), fmtINR(yi), fmtINR(bal)]);
        chartPoints.push({ label: `Yr ${y}`, a: cumPrin, b: bal });
      }
      chartTitle = "Loan balance vs principal repaid";
      chartLegendA = "Principal repaid";
      chartLegendB = "Remaining balance";
      chartCaption = "Tracks declining outstanding balance against cumulative principal repaid each year.";
      chartColorA = "#64748b";
      chartColorB = "#be1f24";
      chartAreaColorB = "#fef2f2";
      gridMetrics = [
        { label: "Monthly EMI", value: fmtINR(emi) },
        { label: "Total interest", value: fmtINR(total - emiPrincipal), dotColor: "#be1f24" },
        { label: "Total payable", value: fmtINR(total) },
      ];
      donut = {
        labelA: "Principal",
        valueA: emiPrincipal,
        labelB: "Total interest",
        valueB: Math.max(0, total - emiPrincipal),
        pctA: (emiPrincipal / Math.max(total, 1)) * 100,
        centerValue: fmtShortINR(emi),
        centerLabel: "Monthly EMI",
        colorA: "#cbd5e1",
        colorB: "#be1f24",
        textColorA: "#475569",
        textColorB: "#be1f24",
        isYears: false,
      };
      headers = ["Year", "Principal paid", "Interest paid", "Balance"];
    }

    return {
      headers,
      rows,
      chartPoints,
      chartTitle,
      chartLegendA,
      chartLegendB,
      chartCaption,
      chartColorA,
      chartColorB,
      chartAreaColorB,
      gridMetrics,
      donut,
      warning,
    };
  }, [
    slug,
    npsFreq,
    npsAmount,
    npsRate,
    npsAge,
    npsRetireAge,
    npsAnnuityPct,
    npsAnnuityRate,
    epfBasic,
    epfAge,
    epfBalance,
    epfHike,
    epfRate,
    epsHigherWage,
    epsSalary,
    epsService,
    epsRetireAge,
    ppfYearly,
    ppfYears,
    ppfRate,
    sipFreq,
    sipAmount,
    sipYears,
    sipRate,
    sipStepUp,
    lumpAmount,
    lumpYears,
    lumpRate,
    swpCorpus,
    swpWithdraw,
    swpRate,
    swpYears,
    fdAmount,
    fdRate,
    fdYears,
    emiPrincipal,
    emiRate,
    emiYears,
  ]);

  const isRetirementGroup =
    slug === "nps" || slug === "epf" || slug === "eps" || slug === "ppf";
  const isSipGroup = slug === "sip" || slug === "step-up-sip" || slug === "lumpsum";
  const visibleRows = showAllYears ? computed.rows : computed.rows.slice(0, 5);
  const twoColSummary = computed.gridMetrics.length >= 4;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Main Clean Calculator Card */}
      <div className="lg:col-span-9">
        <div className="rounded-[6px] border border-[#efefef] bg-white p-5 sm:p-6">
          {(isRetirementGroup || isSipGroup) && (
            <div className="mb-5 flex gap-6 overflow-x-auto border-b border-[#f0f0f0] text-[13.5px] font-medium whitespace-nowrap">
              {isRetirementGroup
                ? [
                    { s: "nps", l: "NPS" },
                    { s: "epf", l: "EPF" },
                    { s: "eps", l: "EPS-95" },
                    { s: "ppf", l: "PPF" },
                  ].map((t) => (
                    <Link
                      key={t.s}
                      href={`/calculators/${t.s}`}
                      className={cn(
                        "border-b-2 pb-2.5 transition",
                        t.s === slug
                          ? "border-[#be1f24] text-[#222222]"
                          : "border-transparent text-[#888888] hover:text-[#222222]"
                      )}
                    >
                      {t.l}
                    </Link>
                  ))
                : [
                    { s: "sip", l: "SIP" },
                    { s: "step-up-sip", l: "Step up SIP" },
                    { s: "lumpsum", l: "Lumpsum" },
                  ].map((t) => (
                    <Link
                      key={t.s}
                      href={`/calculators/${t.s}`}
                      className={cn(
                        "border-b-2 pb-2.5 transition",
                        t.s === slug
                          ? "border-[#be1f24] text-[#222222]"
                          : "border-transparent text-[#888888] hover:text-[#222222]"
                      )}
                    >
                      {t.l}
                    </Link>
                  ))}
            </div>
          )}

          {/* Stacked Input Rows + Live Donut Pie Chart */}
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="space-y-3.5 md:col-span-7">
            {slug === "nps" && (
              <>
                <FrequencyRow label="Investment frequency" value={npsFreq} onChange={setNpsFreq} />
                <SliderRow
                  label="Investment amount"
                  value={npsAmount}
                  min={500}
                  max={npsFreq === "yearly" ? 500000 : npsFreq === "quarterly" ? 250000 : 150000}
                  step={500}
                  prefix="₹"
                  onChange={setNpsAmount}
                />
                <SliderRow label="Expected rate of return" value={npsRate} min={6} max={15} step={0.5} suffix="%" onChange={setNpsRate} />
                <SliderRow label="Current age" value={npsAge} min={18} max={59} step={1} suffix="year" onChange={setNpsAge} />
                <SliderRow label="Retirement age" value={npsRetireAge} min={Math.max(50, npsAge + 1)} max={70} step={1} suffix="year" onChange={setNpsRetireAge} />
                <SliderRow label="Annuity %" value={npsAnnuityPct} min={40} max={100} step={5} suffix="%" onChange={setNpsAnnuityPct} />
                <SliderRow label="Annuity rate" value={npsAnnuityRate} min={4} max={9} step={0.25} suffix="%" onChange={setNpsAnnuityRate} />
              </>
            )}

            {slug === "epf" && (
              <>
                <SliderRow label="Monthly Basic + DA" value={epfBasic} min={10000} max={250000} step={1000} prefix="₹" onChange={setEpfBasic} />
                <SliderRow label="Current age" value={epfAge} min={18} max={57} step={1} suffix="year" onChange={setEpfAge} />
                <SliderRow label="Current EPF balance" value={epfBalance} min={0} max={5000000} step={25000} prefix="₹" onChange={setEpfBalance} />
                <SliderRow label="Annual salary increase" value={epfHike} min={0} max={15} step={0.5} suffix="%" onChange={setEpfHike} />
                <SliderRow label="EPF interest rate (p.a.)" value={epfRate} min={6} max={10} step={0.05} suffix="%" onChange={setEpfRate} />
              </>
            )}

            {slug === "eps" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#f0f0f0] bg-white px-4 py-3">
                  <div>
                    <div className="text-[14px] text-[#424242]">Wage ceiling</div>
                    <div className="text-[12px] text-[#888888]">
                      Standard EPS-95 caps pensionable salary at ₹15,000/month.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !epsHigherWage;
                      setEpsHigherWage(next);
                      if (!next && epsSalary > 15000) setEpsSalary(15000);
                    }}
                    className={cn(
                      "rounded-[3px] border px-3 py-1.5 text-[12.5px] font-medium transition",
                      epsHigherWage
                        ? "border-[#be1f24] bg-[#be1f24] text-white"
                        : "border-[#e0e0e0] bg-white text-[#424242] hover:border-[#be1f24] hover:text-[#be1f24]"
                    )}
                  >
                    {epsHigherWage ? "Higher wage ON" : "₹15,000 cap"}
                  </button>
                </div>
                <SliderRow
                  label="Avg. monthly pensionable salary"
                  value={epsSalary}
                  min={5000}
                  max={epsHigherWage ? 200000 : 15000}
                  step={500}
                  prefix="₹"
                  onChange={setEpsSalary}
                />
                <SliderRow label="Pensionable service" value={epsService} min={10} max={35} step={1} suffix="year" onChange={setEpsService} />
                <SliderRow label="Pension start age" value={epsRetireAge} min={50} max={60} step={1} suffix="year" onChange={setEpsRetireAge} />
              </>
            )}

            {slug === "ppf" && (
              <>
                <SliderRow label="Yearly investment" value={ppfYearly} min={500} max={150000} step={500} prefix="₹" onChange={setPpfYearly} />
                <SliderRow label="Time period (in years)" value={ppfYears} min={15} max={50} step={1} suffix="year" onChange={setPpfYears} />
                <SliderRow label="Rate of interest (p.a.)" value={ppfRate} min={6} max={9} step={0.1} suffix="%" onChange={setPpfRate} />
              </>
            )}

            {(slug === "sip" || slug === "step-up-sip") && (
              <>
                <FrequencyRow label="Frequency" value={sipFreq} onChange={setSipFreq} />
                <SliderRow
                  label="SIP amount"
                  value={sipAmount}
                  min={500}
                  max={sipFreq === "yearly" ? 1000000 : 200000}
                  step={500}
                  prefix="₹"
                  onChange={setSipAmount}
                />
                {slug === "step-up-sip" && (
                  <SliderRow label="Annual step-up" value={sipStepUp} min={0} max={25} step={1} suffix="%" onChange={setSipStepUp} />
                )}
                <SliderRow label="Investment duration" value={sipYears} min={1} max={40} step={1} suffix="year" onChange={setSipYears} />
                <SliderRow label="Expected rate of return" value={sipRate} min={5} max={25} step={0.5} suffix="%" onChange={setSipRate} />
              </>
            )}

            {slug === "lumpsum" && (
              <>
                <SliderRow label="Total investment" value={lumpAmount} min={5000} max={10000000} step={5000} prefix="₹" onChange={setLumpAmount} />
                <SliderRow label="Investment duration" value={lumpYears} min={1} max={40} step={1} suffix="year" onChange={setLumpYears} />
                <SliderRow label="Expected rate of return" value={lumpRate} min={5} max={25} step={0.5} suffix="%" onChange={setLumpRate} />
              </>
            )}

            {slug === "swp" && (
              <>
                <SliderRow label="Initial corpus" value={swpCorpus} min={100000} max={20000000} step={50000} prefix="₹" onChange={setSwpCorpus} />
                <SliderRow label="Monthly withdrawal" value={swpWithdraw} min={1000} max={200000} step={1000} prefix="₹" onChange={setSwpWithdraw} />
                <SliderRow label="Expected return (p.a.)" value={swpRate} min={4} max={15} step={0.25} suffix="%" onChange={setSwpRate} />
                <SliderRow label="Duration" value={swpYears} min={1} max={35} step={1} suffix="year" onChange={setSwpYears} />
              </>
            )}

            {slug === "fd" && (
              <>
                <SliderRow label="Deposit amount" value={fdAmount} min={5000} max={10000000} step={5000} prefix="₹" onChange={setFdAmount} />
                <SliderRow label="Interest rate (p.a.)" value={fdRate} min={3} max={10} step={0.05} suffix="%" onChange={setFdRate} />
                <SliderRow label="Tenure" value={fdYears} min={1} max={20} step={1} suffix="year" onChange={setFdYears} />
              </>
            )}

            {slug === "emi" && (
              <>
                <SliderRow label="Loan amount" value={emiPrincipal} min={100000} max={20000000} step={50000} prefix="₹" onChange={setEmiPrincipal} />
                <SliderRow label="Interest rate (p.a.)" value={emiRate} min={6} max={18} step={0.05} suffix="%" onChange={setEmiRate} />
                <SliderRow label="Loan tenure" value={emiYears} min={1} max={30} step={1} suffix="year" onChange={setEmiYears} />
              </>
            )}
            </div>

            <div className="md:col-span-5">
              <CalculatorDonutChart
                labelA={computed.donut.labelA}
                valueA={computed.donut.valueA}
                labelB={computed.donut.labelB}
                valueB={computed.donut.valueB}
                pctA={computed.donut.pctA}
                centerValue={computed.donut.centerValue}
                centerLabel={computed.donut.centerLabel}
                colorA={computed.donut.colorA}
                colorB={computed.donut.colorB}
                textColorA={computed.donut.textColorA}
                textColorB={computed.donut.textColorB}
                formatValue={
                  computed.donut.isYears
                    ? (n) => `${Math.round(n)} yrs`
                    : fmtINR
                }
              />
            </div>
          </div>

          {/* Calm Airy Summary Panel (Zerodha layout in InvestingRadar theme) */}
          <div className="mt-6 rounded-[4px] bg-[#fafafa] p-6">
            <div
              className={cn(
                "grid gap-x-8 gap-y-5",
                twoColSummary ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-3"
              )}
            >
              {computed.gridMetrics.map((m) => (
                <div key={m.label}>
                  <div className="flex items-center gap-1.5 text-[12.5px] text-[#777777]">
                    {m.dotColor && (
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: m.dotColor }}
                      />
                    )}
                    <span>{m.label}</span>
                  </div>
                  <div className="mt-1 text-[19px] font-medium text-[#333333] tabular-nums">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {computed.warning && (
              <p className="mt-4 border-t border-[#eaeaea] pt-3 text-[13px] text-[#be1f24]">
                {computed.warning}
              </p>
            )}
          </div>
        </div>

        {/* Returns Over Time Interactive SVG Chart */}
        <CalculatorGrowthChart
          title={computed.chartTitle}
          legendA={computed.chartLegendA}
          legendB={computed.chartLegendB}
          points={computed.chartPoints}
          caption={computed.chartCaption}
          colorA={computed.chartColorA}
          colorB={computed.chartColorB}
          areaColorB={computed.chartAreaColorB}
        />

        {/* Yearly Projection Table */}
        <div className="mt-6 rounded-[6px] border border-[#efefef] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-medium text-[#333333]">
              Yearly projection
            </h2>
            {computed.rows.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllYears((v) => !v)}
                className="text-[13px] font-medium text-[#be1f24] hover:underline"
              >
                {showAllYears ? "Show first 5 years" : `Show all ${computed.rows.length} years`}
              </button>
            )}
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[400px] border-collapse text-[13px] tabular-nums">
              <thead>
                <tr className="border-b border-[#efefef] text-[12px] font-medium text-[#888888]">
                  {computed.headers.map((h, i) => (
                    <th
                      key={h}
                      className={cn("py-2", i === 0 ? "text-left" : "text-right")}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f5]">
                {visibleRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={`${row[0]}-${i}`}
                        className={cn(
                          "py-2",
                          i === 0
                            ? "text-left text-[#424242]"
                            : "text-right text-[#666666]"
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Rail: Minimal Clean Popular Calculators */}
      <aside className="lg:col-span-3">
        <div className="rounded-[6px] border border-[#efefef] bg-white p-6 lg:sticky lg:top-20">
          <h2 className="mb-5 text-[17px] font-medium text-[#333333]">
            Popular calculators
          </h2>
          <ul className="space-y-5 text-[14px]">
            {CALCULATORS.map((item) => {
              const active = item.slug === slug;
              return (
                <li key={item.slug}>
                  <Link
                    href={`/calculators/${item.slug}`}
                    className={cn(
                      "flex items-center gap-3.5 transition",
                      active
                        ? "font-medium text-[#be1f24]"
                        : "text-[#424242] hover:text-[#be1f24]"
                    )}
                  >
                    <CalculatorIcon
                      name={item.icon}
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-[#be1f24]" : "text-[#be1f24]/80"
                      )}
                    />
                    <span>{item.shortLabel}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
}
