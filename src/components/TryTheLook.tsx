"use client";

import React, { useState, useRef } from "react";
import { TRY_LOOKS } from "@/data/dharmavaramData";
import { useStore } from "@/context/StoreContext";
import { ArrowLeftIcon, ArrowRightIcon, BagIcon, HeartIcon, PlusIcon } from "./Icons";
import { TickerStrip } from "./TickerStrip";
import { ScrollReveal } from "./ScrollReveal";

export function TryTheLook() {
  const [activeIdx, setActiveIdx] = useState(6); // Default to "7 of 8 · Lepakshi Ivory"
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);
  const wheelLock = useRef(false);
  const { addToBag, addManyToBag, toggleWishlist, isWishlisted } = useStore();

  const currentLook = TRY_LOOKS[activeIdx];
  const rawTotal = currentLook.pieces.reduce((sum, p) => sum + p.price, 0);
  const bundlePrice = Math.round(rawTotal * 0.9);

  const goPrev = () => setActiveIdx((i) => (i - 1 + TRY_LOOKS.length) % TRY_LOOKS.length);
  const goNext = () => setActiveIdx((i) => (i + 1) % TRY_LOOKS.length);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    didDrag.current = false;
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 36) {
      didDrag.current = true;
      if (diff > 0) goPrev();
      else goNext();
      dragStartX.current = e.clientX;
    }
  };
  const handlePointerUp = () => {
    dragStartX.current = null;
  };
  const handleWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (Math.abs(delta) < 12 || wheelLock.current) return;
    wheelLock.current = true;
    if (delta > 0) goNext();
    else goPrev();
    setTimeout(() => {
      wheelLock.current = false;
    }, 260);
  };

  const handleAddFullLook = () => {
    addManyToBag(
      currentLook.pieces.map((p) => ({
        id: p.id,
        name: p.name,
        price: Math.round(p.price * 0.9),
        image: p.image,
        meta: `${currentLook.title} (10% Bundle)`,
      })),
      `Added ${currentLook.title} full look (10% off) to bag`
    );
  };

  return (
    <section id="try-the-look" className="w-full bg-white pt-14 sm:pt-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-t border-stone-100">
        {/* Left Stage: Drag/Scroll Model Carousel */}
        <ScrollReveal variant="tilt3d" className="lg:col-span-8 relative flex flex-col justify-between px-6 sm:px-10 pt-8 pb-8">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-stone-500 uppercase font-medium mb-2">
              <span className="w-6 h-px bg-[#C89B3C]" />
              <span>Styled Head to Toe</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1412]">
              Try the <span className="text-[#7A1228]">Look.</span>
            </h2>
            <p className="text-sm text-stone-500 mt-2">
              Eight looks, styled head to toe. Tap a look to see the pieces
            </p>
          </div>

          {/* Model Carousel Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onWheel={handleWheel}
            className="relative h-[430px] sm:h-[500px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none my-4 touch-pan-y"
          >
            {/* Subtle warm spotlight behind centre model */}
            <div className="pointer-events-none absolute w-[340px] h-[340px] rounded-full bg-radial from-[#E2BE6B]/15 via-[#7A1228]/5 to-transparent blur-2xl" />
            {TRY_LOOKS.map((look, idx) => {
              let offset = idx - activeIdx;
              if (offset > TRY_LOOKS.length / 2) offset -= TRY_LOOKS.length;
              if (offset < -TRY_LOOKS.length / 2) offset += TRY_LOOKS.length;

              const absOffset = Math.abs(offset);
              if (absOffset > 3) return null;

              const isCenter = offset === 0;
              const translateX = offset * 195;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.78 : absOffset === 2 ? 0.6 : 0.46;
              const blur = isCenter ? "blur-0" : absOffset === 1 ? "blur-[1.5px]" : "blur-[3.5px]";
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.85 : absOffset === 2 ? 0.5 : 0.22;
              const zIndex = 30 - absOffset * 5;

              return (
                <button
                  key={look.id}
                  onClick={() => {
                    if (!didDrag.current) setActiveIdx(idx);
                  }}
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className={`absolute transition-all duration-500 ease-out focus:outline-none ${blur}`}
                  aria-label={`Select look ${look.title}`}
                >
                  <img
                    src={look.modelImage}
                    alt={look.title}
                    draggable={false}
                    className="h-[380px] sm:h-[450px] w-auto object-contain rounded-xl contrast-[1.06] saturate-[1.06] brightness-[0.94] drop-shadow-[0_18px_28px_rgba(0,0,0,0.12)]"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Counter & Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs text-stone-500">
            <button
              onClick={goPrev}
              className="p-2 rounded-full hover:bg-stone-100 text-stone-700 transition"
              aria-label="Previous look"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1">
                {TRY_LOOKS.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => setActiveIdx(i)}
                    className={`h-0.5 transition-all rounded-full ${
                      i === activeIdx ? "w-7 bg-[#7A1228]" : "w-3 bg-stone-300"
                    }`}
                    aria-label={`Go to look ${i + 1}`}
                  />
                ))}
              </div>
              <span className="font-medium text-stone-700">
                {activeIdx + 1} of {TRY_LOOKS.length} · {currentLook.title}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-[11px] text-stone-400">• Scroll or drag</span>
              <button
                onClick={goNext}
                className="p-2 rounded-full hover:bg-stone-100 text-stone-700 transition"
                aria-label="Next look"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Panel: In this look */}
        <div className="lg:col-span-4 border-l border-stone-200 bg-white flex flex-col justify-between px-6 py-7">
          <div>
            <h3 className="text-sm font-medium text-stone-800 pb-4 border-b border-stone-100">
              In this look
            </h3>

            <div key={currentLook.id} className="divide-y divide-stone-100 animate-hero-in">
              {currentLook.pieces.map((piece, idx) => {
                const liked = isWishlisted(piece.id);
                return (
                  <div key={piece.id} className="py-3.5 flex items-center gap-3.5 group">
                    <div className="relative w-12 h-14 rounded-lg bg-[#FBF9F6] border border-stone-200/80 overflow-hidden shrink-0">
                      <span className="absolute top-0.5 left-1 text-[9px] font-semibold text-stone-400">
                        {idx + 1}
                      </span>
                      <img
                        src={piece.image}
                        alt={piece.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] tracking-[0.16em] text-stone-400 uppercase font-medium">
                        SRI DHARMAVARAM · {piece.category}
                      </p>
                      <p className="text-xs sm:text-[13px] font-medium text-stone-900 truncate mt-0.5">
                        {piece.name}
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5">
                        ₹{piece.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          toggleWishlist({
                            id: piece.id,
                            name: piece.name,
                            price: piece.price,
                            image: piece.image,
                          })
                        }
                        className={`p-1.5 rounded-full transition ${
                          liked ? "text-[#7A1228]" : "text-stone-400 hover:text-stone-700"
                        }`}
                        aria-label={`Save ${piece.name}`}
                      >
                        <HeartIcon className="w-4 h-4" filled={liked} />
                      </button>
                      <button
                        onClick={() =>
                          addToBag({
                            id: piece.id,
                            name: piece.name,
                            price: piece.price,
                            image: piece.image,
                            meta: currentLook.title,
                          })
                        }
                        className="p-1.5 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition"
                        aria-label={`Add ${piece.name} to bag`}
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bundle Footer */}
          <div className="pt-5 mt-3 border-t border-stone-200">
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-xs font-medium text-stone-800">Complete the look</p>
                <p className="text-[11px] text-stone-400">Bundle all 6 pieces · save 10%</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-stone-400 line-through mr-2">
                  ₹{rawTotal.toLocaleString("en-IN")}
                </span>
                <span className="text-lg font-bold text-stone-900">
                  ₹{bundlePrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleAddFullLook}
                className="btn-gold-shimmer flex-1 flex items-center justify-between pl-6 pr-2 py-2 rounded-full bg-[#7A1228] hover:bg-[#5E0D1E] text-white text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-[0_12px_28px_rgba(122,18,40,0.35)]"
              >
                <span>Add full look to bag</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#7A1228] flex items-center justify-center">
                  <BagIcon className="w-4 h-4" />
                </span>
              </button>
              <button
                onClick={() =>
                  toggleWishlist({
                    id: currentLook.id,
                    name: `${currentLook.title} Full Look`,
                    price: bundlePrice,
                    image: currentLook.modelImage,
                  })
                }
                className={`w-11 h-11 rounded-full border border-stone-200 flex items-center justify-center transition ${
                  isWishlisted(currentLook.id)
                    ? "text-[#7A1228] border-[#7A1228]"
                    : "text-stone-600 hover:border-stone-400"
                }`}
                aria-label="Save full look"
              >
                <HeartIcon className="w-4 h-4" filled={isWishlisted(currentLook.id)} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <TickerStrip />
    </section>
  );
}
