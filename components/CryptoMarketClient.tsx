"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  SortableTh,
  compareValues,
  toggleSort,
  type SortState,
} from "@/components/SortableTh";
import type { CryptoCoinRow } from "@/lib/market-extras";
import { cn } from "@/lib/utils";

function formatCompactUsd(val: number): string {
  if (val >= 1e12) return `$${(val / 1e12).toFixed(2)}T`;
  if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
  if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`;
  return `$${val.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function formatCoinPrice(val: number): string {
  if (val >= 1000) return `$${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (val >= 1) return `$${val.toFixed(2)}`;
  return `$${val.toFixed(6)}`;
}

export function CryptoMarketClient({ coins }: { coins: CryptoCoinRow[] }) {
  const [tab, setTab] = useState<"gainers" | "losers">("gainers");
  const [search, setSearch] = useState("");
  const [coinSort, setCoinSort] = useState<SortState | null>(null);

  const topMovers = useMemo(() => {
    const copy = [...coins];
    copy.sort((a, b) =>
      tab === "gainers" ? b.change24h - a.change24h : a.change24h - b.change24h
    );
    return copy.slice(0, 5);
  }, [coins, tab]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = !q
      ? coins
      : coins.filter(
          (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
        );
    if (!coinSort) return base;
    const { key, dir } = coinSort;
    return [...base].sort((a, b) => {
      if (key === "rank") return compareValues(a.rank, b.rank, dir);
      if (key === "name") return compareValues(a.name, b.name, dir);
      if (key === "price") return compareValues(a.price, b.price, dir);
      if (key === "change1h") return compareValues(a.change1h, b.change1h, dir);
      if (key === "change24h") return compareValues(a.change24h, b.change24h, dir);
      if (key === "change7d") return compareValues(a.change7d, b.change7d, dir);
      if (key === "marketCap") return compareValues(a.marketCap, b.marketCap, dir);
      if (key === "volume24h") return compareValues(a.volume24h, b.volume24h, dir);
      return 0;
    });
  }, [coins, search, coinSort]);

  return (
    <div className="space-y-8">
      {/* Top Gainers / Top Losers Card */}
      <section>
        <div className="mb-3 flex gap-5 border-b border-gray-200 text-[12px] font-bold uppercase tracking-wide">
          <button
            type="button"
            onClick={() => setTab("gainers")}
            className={cn(
              "border-b-2 pb-2 transition",
              tab === "gainers"
                ? "border-[#be1f24] text-[#be1f24]"
                : "border-transparent text-gray-500 hover:text-[#171725]"
            )}
          >
            ↑ Top Gainers (24H)
          </button>
          <button
            type="button"
            onClick={() => setTab("losers")}
            className={cn(
              "border-b-2 pb-2 transition",
              tab === "losers"
                ? "border-[#be1f24] text-[#be1f24]"
                : "border-transparent text-gray-500 hover:text-[#171725]"
            )}
          >
            ↓ Top Losers (24H)
          </button>
        </div>

        <div className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-gray-200 bg-[#f0fdf4]/70 text-[11.5px] font-semibold text-gray-600">
              <tr>
                <th className="px-4 py-2.5">#</th>
                <th className="px-3 py-2.5">Name</th>
                <th className="px-3 py-2.5 text-right">Price</th>
                <th className="px-3 py-2.5 text-right">24H %</th>
                <th className="hidden px-4 py-2.5 text-right sm:table-cell">24H Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topMovers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    Crypto feed is refreshing — please reload shortly.
                  </td>
                </tr>
              ) : (
                topMovers.map((coin, idx) => {
                  const pos = coin.change24h >= 0;
                  return (
                    <tr key={coin.id} className="hover:bg-[#f8fafc]">
                      <td className="px-4 py-3 font-sans font-normal tabular-nums text-[#64748b]">{idx + 1}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2.5">
                          {coin.image && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={coin.image}
                              alt={coin.symbol}
                              loading="lazy"
                              className="h-6 w-6 rounded-full"
                            />
                          )}
                          <span className="font-bold text-[#171725]">{coin.name}</span>
                          <span className="font-mono text-[11px] text-gray-400">
                            ({coin.symbol})
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right font-sans font-medium tabular-nums text-[#1f2937]">
                        {formatCoinPrice(coin.price)}
                      </td>
                      <td
                        className={cn(
                          "px-3 py-3 text-right font-sans font-semibold tabular-nums",
                          pos ? "text-[#047857]" : "text-[#be1f24]"
                        )}
                      >
                        {pos ? "+" : ""}
                        {coin.change24h.toFixed(2)}%
                      </td>
                      <td className="hidden px-4 py-3 text-right font-sans font-normal tabular-nums text-[#475569] sm:table-cell">
                        {formatCompactUsd(coin.volume24h)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Full Market Cap Table */}
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif italic text-[24px] font-bold text-[#171725]">
              Cryptocurrency Prices Today by Market Cap
            </h2>
            <p className="text-[12.5px] text-gray-500">
              Live prices, 1H/24H/7D changes, market cap, and trading volume powered by CoinGecko.
            </p>
          </div>
          <div className="relative w-full max-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coin or symbol..."
              className="h-9 w-full rounded-full border border-gray-300 bg-white pl-8 pr-3 text-[12.5px] focus:border-[#be1f24] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#e5e7eb] bg-[#f8fafc] text-[11.5px] font-medium text-[#64748b]">
              <tr>
                <SortableTh label="#" sortKey="rank" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "asc"))} className="px-4 py-2.5" />
                <SortableTh label="Name" sortKey="name" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "asc"))} className="px-3 py-2.5" />
                <SortableTh label="Price" sortKey="price" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5" />
                <SortableTh label="1H %" sortKey="change1h" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "desc"))} align="right" className="hidden px-3 py-2.5 sm:table-cell" />
                <SortableTh label="24H %" sortKey="change24h" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "desc"))} align="right" className="px-3 py-2.5" />
                <SortableTh label="7D %" sortKey="change7d" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "desc"))} align="right" className="hidden px-3 py-2.5 md:table-cell" />
                <SortableTh label="Market Cap" sortKey="marketCap" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "desc"))} align="right" className="hidden px-3 py-2.5 lg:table-cell" />
                <SortableTh label="24H Volume" sortKey="volume24h" sort={coinSort} onSort={(k) => setCoinSort((p) => toggleSort(p, k, "desc"))} align="right" className="hidden px-4 py-2.5 lg:table-cell" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((coin) => (
                <tr key={coin.id} className="hover:bg-[#f8fafc]">
                  <td className="px-4 py-3 font-sans font-normal tabular-nums text-[#64748b]">{coin.rank}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      {coin.image && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={coin.image}
                          alt={coin.symbol}
                          loading="lazy"
                          className="h-6 w-6 rounded-full"
                        />
                      )}
                      <span className="font-bold text-[#171725]">{coin.name}</span>
                      <span className="font-mono text-[11px] text-gray-400">
                        {coin.symbol}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right font-sans font-medium tabular-nums text-[#1f2937]">
                    {formatCoinPrice(coin.price)}
                  </td>
                  <td
                    className={cn(
                      "hidden px-3 py-3 text-right font-sans font-semibold tabular-nums sm:table-cell",
                      coin.change1h >= 0 ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {coin.change1h >= 0 ? "+" : ""}
                    {coin.change1h.toFixed(2)}%
                  </td>
                  <td
                    className={cn(
                      "px-3 py-3 text-right font-sans font-semibold tabular-nums",
                      coin.change24h >= 0 ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {coin.change24h >= 0 ? "+" : ""}
                    {coin.change24h.toFixed(2)}%
                  </td>
                  <td
                    className={cn(
                      "hidden px-3 py-3 text-right font-sans font-semibold tabular-nums md:table-cell",
                      coin.change7d >= 0 ? "text-[#047857]" : "text-[#be1f24]"
                    )}
                  >
                    {coin.change7d >= 0 ? "+" : ""}
                    {coin.change7d.toFixed(2)}%
                  </td>
                  <td className="hidden px-3 py-3 text-right font-sans font-normal tabular-nums text-[#334155] lg:table-cell">
                    {formatCompactUsd(coin.marketCap)}
                  </td>
                  <td className="hidden px-4 py-3 text-right font-sans font-normal tabular-nums text-[#475569] lg:table-cell">
                    {formatCompactUsd(coin.volume24h)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
