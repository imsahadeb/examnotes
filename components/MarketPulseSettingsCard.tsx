"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { DEFAULT_MARKET_PULSE_GROUPS } from "@/lib/seed";
import { INSTRUMENTS } from "@/lib/tradingview";
import type { AutomationSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

type SlotKey = "nse" | "bse" | "world";

const SLOT_META: Array<{
  key: SlotKey;
  tabLabel: string;
  exchange: "NSE" | "BSE" | "GLOBAL";
  hint: string;
}> = [
  {
    key: "nse",
    tabLabel: "Left: NSE / Nifty",
    exchange: "NSE",
    hint: "Rotates bottom-to-top in the left Market Pulse slot.",
  },
  {
    key: "bse",
    tabLabel: "Middle: BSE",
    exchange: "BSE",
    hint: "Rotates bottom-to-top in the middle Market Pulse slot.",
  },
  {
    key: "world",
    tabLabel: "Right: World",
    exchange: "GLOBAL",
    hint: "Rotates bottom-to-top in the right Market Pulse slot.",
  },
];

export function MarketPulseSettingsCard({
  settings,
  onChange,
  onSave,
  saving,
  cardClass,
}: {
  settings: AutomationSettings;
  onChange: (next: AutomationSettings) => void;
  onSave: (patch: Partial<AutomationSettings>) => void;
  saving: boolean;
  cardClass: string;
}) {
  const [activeSlot, setActiveSlot] = useState<SlotKey>("nse");

  const groups = {
    nse:
      settings.marketPulseGroups?.nse && settings.marketPulseGroups.nse.length > 0
        ? settings.marketPulseGroups.nse
        : DEFAULT_MARKET_PULSE_GROUPS.nse,
    bse:
      settings.marketPulseGroups?.bse && settings.marketPulseGroups.bse.length > 0
        ? settings.marketPulseGroups.bse
        : DEFAULT_MARKET_PULSE_GROUPS.bse,
    world:
      settings.marketPulseGroups?.world && settings.marketPulseGroups.world.length > 0
        ? settings.marketPulseGroups.world
        : DEFAULT_MARKET_PULSE_GROUPS.world,
  };

  const meta = SLOT_META.find((s) => s.key === activeSlot)!;
  const available = INSTRUMENTS.filter(
    (i) => i.assetClass === "Indices" && i.exchange === meta.exchange
  );
  const selected = groups[activeSlot];

  const updateSlot = (nextList: string[]) => {
    onChange({
      ...settings,
      marketPulseGroups: { ...groups, [activeSlot]: nextList },
    });
  };

  const toggleSymbol = (sym: string) => {
    if (selected.includes(sym)) {
      if (selected.length <= 1) return;
      updateSlot(selected.filter((s) => s !== sym));
    } else if (selected.length < 10) {
      updateSlot([...selected, sym]);
    }
  };

  const moveSymbol = (idx: number, delta: number) => {
    const next = [...selected];
    const target = idx + delta;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    updateSlot(next);
  };

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef3] px-6 py-4">
        <div>
          <h2 className="text-[17px] font-semibold text-[#111827]">
            Market Pulse (3 Fixed Slots · Bottom-to-Top Reveal)
          </h2>
          <p className="mt-0.5 text-[13px] text-[#6b7280]">
            Configure up to 10 live indices per fixed slot: Left (NSE / Nifty), Middle (BSE), and Right (World).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChange({
                ...settings,
                marketPulseGroups: DEFAULT_MARKET_PULSE_GROUPS,
              })
            }
            className="rounded-lg border border-[#d1d5db] bg-white px-3 py-1.5 text-[13px] font-medium text-[#374151] hover:bg-gray-50"
          >
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={() => onSave({ marketPulseGroups: groups })}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#487fff] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[#376ee8] disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            Save Market Pulse
          </button>
        </div>
      </div>

      {/* 3-slot selector tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#ebeef3] bg-[#f8fafc] px-6 py-2.5">
        {SLOT_META.map((slot) => {
          const active = activeSlot === slot.key;
          return (
            <button
              key={slot.key}
              type="button"
              onClick={() => setActiveSlot(slot.key)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition",
                active
                  ? "bg-[#2d2d55] text-white"
                  : "bg-white text-[#374151] border border-[#e5e7eb] hover:border-[#2d2d55]"
              )}
            >
              {slot.tabLabel}{" "}
              <span
                className={cn(
                  "ml-1 rounded px-1.5 py-0.5 font-mono text-[11px]",
                  active ? "bg-white/20 text-white" : "bg-gray-100 text-[#6b7280]"
                )}
              >
                {groups[slot.key].length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-2">
        <div>
          <div className="mb-1 text-[12px] font-semibold uppercase tracking-wider text-[#6b7280]">
            Available {meta.exchange} Indices
          </div>
          <p className="mb-3 text-[12.5px] text-[#6b7280]">{meta.hint}</p>
          <div className="flex flex-wrap gap-2">
            {available.map((opt) => {
              const active = selected.includes(opt.symbol);
              const disabled = !active && selected.length >= 10;
              return (
                <button
                  key={opt.symbol}
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleSymbol(opt.symbol)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition",
                    active
                      ? "border-[#487fff] bg-[#487fff] text-white"
                      : "border-[#d1d5db] bg-white text-[#374151] hover:border-[#487fff] hover:text-[#487fff]",
                    disabled && "cursor-not-allowed opacity-40"
                  )}
                >
                  {active ? "✓ " : "+ "}
                  {opt.name}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-[#6b7280]">
            {meta.tabLabel} Order ({selected.length}/10)
          </div>
          <div className="divide-y divide-[#ebeef3] rounded-lg border border-[#ebeef3] bg-[#f8fafc]">
            {selected.map((sym, idx) => {
              const info = available.find((o) => o.symbol === sym);
              return (
                <div
                  key={sym}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-[13px]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#2d2d55] font-mono text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="truncate font-semibold text-[#111827]">
                      {info?.name ?? sym}
                    </span>
                    <span className="font-mono text-[11px] text-[#6b7280]">
                      {sym}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveSymbol(idx, -1)}
                      className="rounded border border-[#d1d5db] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#374151] hover:bg-gray-100 disabled:opacity-35"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === selected.length - 1}
                      onClick={() => moveSymbol(idx, 1)}
                      className="rounded border border-[#d1d5db] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#374151] hover:bg-gray-100 disabled:opacity-35"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={selected.length <= 1}
                      onClick={() => toggleSymbol(sym)}
                      className="rounded border border-red-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-red-600 hover:bg-red-50 disabled:opacity-35"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
