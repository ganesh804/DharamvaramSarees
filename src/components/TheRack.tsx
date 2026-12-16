"use client";

import React, { useState, useMemo } from "react";
import { RACK_CATEGORIES, RACK_ITEMS, RackCategory, RackItem } from "@/data/dharmavaramData";
import { useStore } from "@/context/StoreContext";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, HeartIcon } from "./Icons";
import { TickerStrip } from "./TickerStrip";
import { ScrollReveal } from "./ScrollReveal";

const SIZES = [34, 36, 38, 40, 42];

function BlouseHangerSvg({ color, backView }: { color: string; backView?: boolean }) {
  return (
    <svg viewBox="0 0 180 230" className="w-full h-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.16)]">
      {/* Steel hook */}
      <path
        d="M90 8 C90 2, 102 2, 102 12 C102 18, 90 20, 90 28"
        fill="none"
        stroke="#6B7280"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Wooden hanger */}
      <path
        d="M90 27 L34 62 C30 64, 32 70, 38 70 L142 70 C148 70, 150 64, 146 62 Z"
        fill="#7C4728"
        stroke="#5A3119"
        strokeWidth="2"
      />
      {/* Blouse body */}
      <path
        d={
          backView
            ? "M44 64 L26 114 L46 122 L54 96 L56 174 L124 174 L126 96 L134 122 L154 114 L136 64 L112 58 C105 92, 75 92, 68 58 Z"
            : "M44 64 L26 114 L46 122 L54 96 L56 174 L124 174 L126 96 L134 122 L154 114 L136 64 L112 58 C105 84, 75 84, 68 58 Z"
        }
        fill={color}
        stroke="#3A2312"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      {/* Gold zari neckline & sleeve borders */}
      <path
        d={backView ? "M68 58 C75 92, 105 92, 112 58" : "M68 58 C75 84, 105 84, 112 58"}
        fill="none"
        stroke="#E2BE6B"
        strokeWidth="5"
        strokeDasharray="3 2"
      />
      <path d="M27 111 L46 119" stroke="#E2BE6B" strokeWidth="5" />
      <path d="M153 111 L134 119" stroke="#E2BE6B" strokeWidth="5" />
    </svg>
  );
}

function getBlouseColor(id: string): string {
  switch (id) {
    case "rack-10":
      return "#C96A09";
    case "rack-11":
      return "#7E947B";
    case "rack-12":
      return "#A8184B";
    case "rack-13":
      return "#5B748A";
    default:
      return "#C96A09";
  }
}

function HangerVisual({ item, backView }: { item: RackItem; backView?: boolean }) {
  const isBlouse = item.name.includes("BLOUSE");
  if (isBlouse) {
    return (
      <div className="w-full h-full flex items-center justify-center p-2">
        <BlouseHangerSvg color={getBlouseColor(item.id)} backView={backView} />
      </div>
    );
  }
  return (
    <img
      src={item.image}
      alt={item.name}
      style={{
        filter: backView ? "brightness(0.95) contrast(1.06)" : undefined,
        transform: backView ? "scaleX(-1)" : undefined,
      }}
      className={`w-full h-full object-contain mix-blend-multiply drop-shadow-[0_14px_18px_rgba(0,0,0,0.14)] transition-transform duration-300 ${
        item.hueFilter || ""
      }`}
    />
  );
}

export function TheRack() {
  const [activeCategory, setActiveCategory] = useState<RackCategory>("Silk Sarees");
  const [hoveredId, setHoveredId] = useState<string | null>("rack-6");
  const [selectedItem, setSelectedItem] = useState<RackItem | null>(null);
  const [viewSide, setViewSide] = useState<"FRONT" | "BACK">("FRONT");
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [availabilityMsg, setAvailabilityMsg] = useState<string | null>(null);

  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const categoryCounts = useMemo(() => {
    const map: Record<RackCategory, number> = {
      "All pieces": RACK_ITEMS.length,
      "Silk Sarees": 0,
      "Half Sarees": 0,
      "Full-Sleeve Blouses": 0,
      "Half-Sleeve Blouses": 0,
      "Checked Sarees": 0,
      "Zari & Brocade": 0,
    };
    for (const item of RACK_ITEMS) {
      for (const cat of item.categories) {
        map[cat] = (map[cat] || 0) + 1;
      }
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All pieces") return RACK_ITEMS;
    return RACK_ITEMS.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeHoverItem =
    filteredItems.find((i) => i.id === hoveredId) ||
    filteredItems[Math.floor(filteredItems.length / 2)] ||
    filteredItems[0];

  const openDetail = (item: RackItem) => {
    setSelectedItem(item);
    setViewSide("FRONT");
    setSelectedSize(null);
    setAvailabilityMsg(null);
  };

  const navigateDetail = (dir: -1 | 1) => {
    if (!selectedItem) return;
    const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    openDetail(filteredItems[nextIdx]);
  };

  return (
    <section id="the-rack" className="relative w-full bg-white pt-16 sm:pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Heading */}
        <ScrollReveal className="text-center mb-8">
          <div className="inline-flex items-center gap-3 text-[11px] tracking-[0.22em] text-stone-500 uppercase font-medium mb-3">
            <span className="w-6 h-px bg-[#C89B3C]" />
            <span>The Collection</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1412]">
            Every silk, <span className="text-gradient-gold-maroon">on the rail.</span>
          </h2>
        </ScrollReveal>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {RACK_CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setHoveredId(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all duration-300 ${
                  isActive
                    ? "bg-[#7A1228] text-white border-[#7A1228] ring-2 ring-[#C89B3C]/45 ring-offset-2"
                    : "bg-white text-stone-700 border-stone-200 hover:border-[#C89B3C]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    isActive ? "bg-white text-[#7A1228]" : "bg-[#F6EFE6] text-[#9E4133]"
                  }`}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clothes Rail Stage */}
        <ScrollReveal variant="scale" className="relative py-6">
          {/* Thin Chrome Rod */}
          <div className="relative mx-auto max-w-5xl h-2.5 rounded-full bg-gradient-to-b from-stone-300 via-stone-100 to-stone-400 shadow-sm flex items-center justify-between">
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-stone-200 to-stone-500 shadow -ml-1" />
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-stone-200 to-stone-500 shadow -mr-1" />
          </div>

          {/* Hangers */}
          <div className="relative -mt-2 flex items-start justify-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-4 px-4 min-h-[300px] sm:min-h-[340px]">
            {filteredItems.map((item) => {
              const isFocused = activeHoverItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onClick={() => openDetail(item)}
                  className={`group hover-hanger-sway relative shrink-0 transition-all duration-500 ease-out focus:outline-none ${
                    isFocused
                      ? "w-[140px] sm:w-[175px] h-[250px] sm:h-[295px] z-20 scale-105 translate-y-2 mx-2"
                      : "w-[92px] sm:w-[116px] h-[210px] sm:h-[240px] z-10 opacity-90 hover:opacity-100"
                  }`}
                  aria-label={`Inspect ${item.name}`}
                >
                  <HangerVisual item={item} />
                </button>
              );
            })}
          </div>

          {/* Active Hanger Caption */}
          {activeHoverItem && (
            <div className="text-center mt-2">
              <p className="text-[11px] sm:text-xs tracking-[0.2em] text-stone-600 uppercase font-medium">
                {activeHoverItem.name} · ₹{activeHoverItem.price.toLocaleString("en-IN")}.00
              </p>
            </div>
          )}

          {/* Bottom Captions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-stone-400 uppercase mt-8 pb-6">
            <span>Explore the collection · {filteredItems.length} pieces</span>
            <span>Dharmavaram Loom Imagery · Heritage Showcase</span>
          </div>
        </ScrollReveal>
      </div>

      {/* Rack Detail Overlay (Prompt 6) */}
      {selectedItem && (
        <div className="fixed inset-0 z-[85] bg-white/88 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 animate-hero-in">
          {/* Top right Close */}
          <div className="flex justify-end">
            <button
              onClick={() => setSelectedItem(null)}
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-stone-600 hover:text-[#7A1228] transition"
            >
              <span>Close</span>
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Centre Stage with Prev/Next */}
          <div className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto">
            <button
              onClick={() => navigateDetail(-1)}
              className="w-10 h-10 rounded-full border border-stone-200 bg-white shadow-sm hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
              aria-label="Previous piece"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>

            <div className="flex-1 flex flex-col items-center justify-center px-4">
              <div className="w-[210px] sm:w-[260px] h-[270px] sm:h-[320px] mb-4">
                <HangerVisual item={selectedItem} backView={viewSide === "BACK"} />
              </div>

              <h3 className="text-xs sm:text-sm tracking-[0.2em] font-bold text-[#1A1412] uppercase text-center">
                {selectedItem.name}
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                ₹{selectedItem.price.toLocaleString("en-IN")}.00
              </p>

              {/* Front / Back Toggle */}
              <div className="mt-4 inline-flex items-center rounded-full border border-stone-300 p-0.5 bg-white">
                {(["FRONT", "BACK"] as const).map((side) => (
                  <button
                    key={side}
                    onClick={() => setViewSide(side)}
                    className={`px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.16em] transition ${
                      viewSide === side
                        ? "bg-[#111111] text-white"
                        : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    {side}
                  </button>
                ))}
              </div>

              {/* Size Chips 34-42 */}
              <div className="mt-4 flex items-center gap-2">
                {SIZES.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`w-8 h-8 rounded-full text-xs font-medium border transition ${
                      selectedSize === sz
                        ? "bg-[#7A1228] text-white border-[#7A1228]"
                        : "border-stone-200 text-stone-700 hover:border-stone-400"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {/* Select a size / Add to bag + Heart */}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  disabled={!selectedSize}
                  onClick={() => {
                    if (!selectedSize) return;
                    addToBag({
                      id: `${selectedItem.id}-${selectedSize}`,
                      name: selectedItem.name,
                      price: selectedItem.price,
                      image: selectedItem.image,
                      meta: `Size ${selectedSize} · ${viewSide}`,
                    });
                  }}
                  className={`px-10 py-2.5 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                    selectedSize
                      ? "bg-[#7A1228] text-white hover:bg-[#5E0D1E] shadow-lg"
                      : "bg-stone-300 text-white cursor-not-allowed"
                  }`}
                >
                  {selectedSize ? `Add Size ${selectedSize} to Bag` : "Select a size"}
                </button>
                <button
                  onClick={() =>
                    toggleWishlist({
                      id: selectedItem.id,
                      name: selectedItem.name,
                      price: selectedItem.price,
                      image: selectedItem.image,
                    })
                  }
                  className={`w-9 h-9 rounded-full border border-stone-200 flex items-center justify-center transition ${
                    isWishlisted(selectedItem.id)
                      ? "text-[#7A1228] border-[#7A1228]"
                      : "text-stone-600 hover:border-stone-400"
                  }`}
                  aria-label="Wishlist item"
                >
                  <HeartIcon className="w-4 h-4" filled={isWishlisted(selectedItem.id)} />
                </button>
              </div>

              <button
                onClick={() =>
                  setAvailabilityMsg(
                    "In stock at Dharmavaram Loom Atelier & Vijayawada Heritage House · Ready to ship in 48h"
                  )
                }
                className="mt-3 text-[10px] tracking-[0.18em] uppercase font-semibold text-stone-700 underline underline-offset-4 hover:text-[#7A1228]"
              >
                See availability
              </button>
              {availabilityMsg && (
                <p className="mt-2 text-xs text-[#7A1228] font-medium text-center">
                  {availabilityMsg}
                </p>
              )}
            </div>

            <button
              onClick={() => navigateDetail(1)}
              className="w-10 h-10 rounded-full border border-stone-200 bg-white shadow-sm hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
              aria-label="Next piece"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          <div />
        </div>
      )}

      <TickerStrip />
    </section>
  );
}
