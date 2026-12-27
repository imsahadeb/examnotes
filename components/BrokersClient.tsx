"use client";

import { useState } from "react";
import {
  SortableTh,
  compareValues,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrokerRow {
  name: string;
  type: "Discount" | "Full-Service";
  equityDelivery: string;
  intraday: string;
  fno: string;
  amc: string;
  accountOpening: string;
  highlight: string;
  url: string;
}

const BROKERS: BrokerRow[] = [
  {
    name: "Zerodha",
    type: "Discount",
    equityDelivery: "₹0",
    intraday: "0.03% or ₹20",
    fno: "₹20 / order",
    amc: "₹300/yr + GST",
    accountOpening: "₹0–₹200",
    highlight: "Kite platform, Coin mutual funds, Varsity education",
    url: "https://zerodha.com",
  },
  {
    name: "Groww",
    type: "Discount",
    equityDelivery: "0.05% / ₹20 max",
    intraday: "0.05% or ₹20",
    fno: "₹20 / order",
    amc: "₹0",
    accountOpening: "₹0",
    highlight: "Beginner-friendly app for stocks, SIPs & IPOs",
    url: "https://groww.in",
  },
  {
    name: "Angel One",
    type: "Discount",
    equityDelivery: "₹0",
    intraday: "0.03% or ₹20",
    fno: "₹20 / order",
    amc: "₹240/yr (after yr 1)",
    accountOpening: "₹0",
    highlight: "SmartAPI, research ideas & free delivery trades",
    url: "https://www.angelone.in",
  },
  {
    name: "Upstox",
    type: "Discount",
    equityDelivery: "0.1% / ₹20 max",
    intraday: "0.05% or ₹20",
    fno: "₹20 / order",
    amc: "₹0–₹300/yr",
    accountOpening: "₹0",
    highlight: "Fast trading charts & options strategy builder",
    url: "https://upstox.com",
  },
  {
    name: "Dhan",
    type: "Discount",
    equityDelivery: "₹0",
    intraday: "0.03% or ₹20",
    fno: "₹20 / order",
    amc: "₹0",
    accountOpening: "₹0",
    highlight: "Built for active traders, TradingView integration",
    url: "https://dhan.co",
  },
  {
    name: "ICICI Direct",
    type: "Full-Service",
    equityDelivery: "Plan-based (up to 0.55%)",
    intraday: "Plan-based / ₹20",
    fno: "₹20 / order (Prime)",
    amc: "₹300–₹700/yr",
    accountOpening: "₹0",
    highlight: "3-in-1 bank + demat + trading with research desk",
    url: "https://www.icicidirect.com",
  },
  {
    name: "HDFC Sky",
    type: "Full-Service",
    equityDelivery: "₹20 flat / order",
    intraday: "₹20 flat / order",
    fno: "₹20 flat / order",
    amc: "₹0 (yr 1)",
    accountOpening: "₹0",
    highlight: "Backed by HDFC Securities with flat ₹20 pricing",
    url: "https://hdfcsky.com",
  },
];

export function BrokersClient() {
  const [filter, setFilter] = useState<"All" | "Discount" | "Full-Service">("All");
  const [brokerSort, setBrokerSort] = useState<SortState | null>(null);
  const baseVisible =
    filter === "All" ? BROKERS : BROKERS.filter((b) => b.type === filter);
  const visible = brokerSort
    ? [...baseVisible].sort((a, b) => {
        const { key, dir } = brokerSort;
        if (key === "name") return compareValues(a.name, b.name, dir);
        if (key === "type") return compareValues(a.type, b.type, dir);
        if (key === "equityDelivery") return compareValues(a.equityDelivery, b.equityDelivery, dir);
        if (key === "intraday") return compareValues(a.intraday, b.intraday, dir);
        if (key === "fno") return compareValues(a.fno, b.fno, dir);
        if (key === "amc") return compareValues(a.amc, b.amc, dir);
        return 0;
      })
    : baseVisible;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(["All", "Discount", "Full-Service"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-[12px] font-semibold transition",
              filter === t
                ? "border-[#be1f24] bg-[#be1f24] text-white"
                : "border-gray-300 bg-white text-gray-700 hover:border-[#be1f24] hover:text-[#be1f24]"
            )}
          >
            {t === "All" ? "All Brokers" : `${t} Brokers`}
          </button>
        ))}
      </div>

      <div className="thin-scrollbar overflow-x-auto rounded-[6px] border border-gray-200 bg-white">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-gray-200 bg-[#f1f5f9] text-[11px] font-semibold uppercase tracking-wide text-gray-600">
            <tr>
              <SortableTh label="Broker" sortKey="name" sort={brokerSort} onSort={(k) => setBrokerSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-3" />
              <SortableTh label="Type" sortKey="type" sort={brokerSort} onSort={(k) => setBrokerSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-3" />
              <SortableTh label="Equity Delivery" sortKey="equityDelivery" sort={brokerSort} onSort={(k) => setBrokerSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-3" />
              <SortableTh label="Intraday" sortKey="intraday" sort={brokerSort} onSort={(k) => setBrokerSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-3" />
              <SortableTh label="F&O" sortKey="fno" sort={brokerSort} onSort={(k) => setBrokerSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-3" />
              <SortableTh label="AMC" sortKey="amc" sort={brokerSort} onSort={(k) => setBrokerSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-3" />
              <th className="hidden px-3 py-3 lg:table-cell">Best For</th>
              <th className="px-4 py-3 text-right">Official Site</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visible.map((b) => (
              <tr key={b.name} className="odd:bg-white even:bg-[#f8fafc] hover:bg-[#eef2f6]/80">
                <td className="px-4 py-3.5 font-bold text-[#171725]">{b.name}</td>
                <td className="px-3 py-3.5">
                  <span
                    className={cn(
                      "rounded px-2 py-0.5 text-[10.5px] font-bold",
                      b.type === "Discount"
                        ? "bg-emerald-50 text-[#047857]"
                        : "bg-blue-50 text-[#1e3a8a]"
                    )}
                  >
                    {b.type}
                  </span>
                </td>
                <td className="px-3 py-3.5 font-mono text-[12px] font-semibold text-[#171725]">
                  {b.equityDelivery}
                </td>
                <td className="px-3 py-3.5 font-mono text-[12px] text-gray-700">
                  {b.intraday}
                </td>
                <td className="px-3 py-3.5 font-mono text-[12px] text-gray-700">
                  {b.fno}
                </td>
                <td className="px-3 py-3.5 text-[12px] text-gray-600">{b.amc}</td>
                <td className="hidden max-w-[230px] px-3 py-3.5 text-[12px] text-gray-600 lg:table-cell">
                  {b.highlight}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-1 rounded-[4px] border border-[#1e3a8a] px-2.5 py-1 text-[11.5px] font-semibold text-[#1e3a8a] transition hover:bg-[#1e3a8a] hover:text-white"
                  >
                    Visit
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11.5px] text-gray-500">
        * Brokerage charges and AMC plans change periodically. Always verify latest fee schedules directly on the SEBI-registered broker&apos;s official website before opening an account. Statutory charges (STT, GST, stamp duty, SEBI turnover fee) apply separately.
      </p>
    </div>
  );
}
