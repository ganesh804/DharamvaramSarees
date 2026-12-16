"use client";

import React from "react";

const TICKER_ITEMS = [
  { tag: "TRY THE LOOK", text: "Eight Dharmavaram looks, styled head to toe" },
  { tag: "PURE ZARI", text: "Silver-core zari woven into every temple border" },
  { tag: "THE RACK", text: "Browse the full rail of Andhra silks" },
  { tag: "BRIDAL", text: "Heirloom bridal pattu for the muhurtham" },
  { tag: "THE LOOMS", text: "Handwoven in Dharmavaram, Andhra Pradesh" },
];

export function TickerStrip({ id }: { id?: string }) {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      id={id}
      className="w-full bg-[#3A0A14] text-white py-2.5 overflow-hidden border-y border-[#C89B3C]/25 select-none"
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {repeated.map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-3 mx-5 text-xs sm:text-[13px] tracking-wide">
            <span className="text-[#E2BE6B] text-[10px]">◆</span>
            <span className="font-bold tracking-[0.14em] text-[#E2BE6B] uppercase">
              {item.tag}
            </span>
            <span className="text-white/90 font-normal">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
