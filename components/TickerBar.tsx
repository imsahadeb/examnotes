import Link from "next/link";
import type { MarketQuote } from "@/lib/types";
import { symbolToSlug } from "@/lib/tradingview";
import { cn, formatPrice } from "@/lib/utils";

function TickerCard({ q }: { q: MarketQuote }) {
  const pos = q.changePercent >= 0;
  return (
    <Link
      href={`/markets/${symbolToSlug(q.symbol)}`}
      className="flex min-w-[178px] shrink-0 flex-col justify-between rounded-[6px] bg-[#e8e8e9] px-3.5 py-2 transition hover:bg-[#dcdcdf]"
    >
      <div className="flex items-center justify-between gap-2 text-[12px]">
        <span className="truncate font-medium text-[#171725]">{q.name.split(" ")[0] === "S&P" ? "S&P 500" : q.symbol}</span>
        <span
          className={cn(
            "font-mono text-[12px] font-bold tabular-nums",
            pos ? "text-[#047857]" : "text-[#be1f24]"
          )}
        >
          {formatPrice(q.price, q.assetClass, q.currency)}
        </span>
      </div>
      <div
        className={cn(
          "mt-0.5 font-mono text-[11px] font-semibold tabular-nums",
          pos ? "text-[#047857]" : "text-[#be1f24]"
        )}
      >
        {pos ? "▲" : "▼"} {q.change >= 0 ? "+" : ""}
        {q.change.toFixed(2)} ({pos ? "+" : ""}
        {q.changePercent.toFixed(2)}%)
      </div>
    </Link>
  );
}

export function TickerBar({ quotes }: { quotes: MarketQuote[] }) {
  const items = quotes.slice(0, 16);
  if (items.length === 0) return null;

  return (
    <div className="w-full bg-white" aria-label="Live market ticker">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="border-b border-black/10 py-2">
          <div className="ticker-track relative overflow-hidden rounded-[6px]">
            <div className="animate-ticker-marquee gap-2">
              {items.map((q) => (
                <TickerCard key={`t1-${q.symbol}`} q={q} />
              ))}
              {items.map((q) => (
                <TickerCard key={`t2-${q.symbol}`} q={q} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
