"use client";

import React, { useState } from "react";
import { BRIDAL_SAREES } from "@/data/dharmavaramData";
import { useStore } from "@/context/StoreContext";
import { ArrowLeftIcon, ArrowRightIcon, HeartIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

export function BridalCollection() {
  const [activeIdx, setActiveIdx] = useState(3); // Default Manjal Kalyanam Pattu
  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const current = BRIDAL_SAREES[activeIdx];
  const liked = isWishlisted(current.id);

  const goPrev = () => setActiveIdx((i) => (i - 1 + BRIDAL_SAREES.length) % BRIDAL_SAREES.length);
  const goNext = () => setActiveIdx((i) => (i + 1) % BRIDAL_SAREES.length);

  return (
    <section id="bridal" className="w-full bg-white py-20 sm:py-28 overflow-hidden">
      <ScrollReveal className="max-w-7xl mx-auto px-6 sm:px-10 text-center">
        <div className="inline-flex items-center gap-3 text-[11px] tracking-[0.22em] text-stone-500 uppercase font-medium mb-3">
          <span className="w-6 h-px bg-[#C89B3C]" />
          <span>For the Muhurtham and every vow after</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1412]">
          The Bridal <span className="text-[#7A1228]">Collection</span>
        </h2>
      </ScrollReveal>

      {/* Arch-topped Curved Carousel */}
      <ScrollReveal variant="tilt3d" delayMs={100} className="relative h-[410px] sm:h-[460px] w-full flex items-center justify-center mt-8 select-none">
        {/* Warm Gold Spotlight behind centre bridal arch */}
        <div className="pointer-events-none absolute w-[360px] h-[360px] rounded-full bg-radial from-[#E2BE6B]/20 via-[#7A1228]/5 to-transparent blur-2xl" />
        {BRIDAL_SAREES.map((saree, idx) => {
          let offset = idx - activeIdx;
          if (offset > BRIDAL_SAREES.length / 2) offset -= BRIDAL_SAREES.length;
          if (offset < -BRIDAL_SAREES.length / 2) offset += BRIDAL_SAREES.length;

          const absOffset = Math.abs(offset);
          if (absOffset > 3) return null;

          const isCenter = offset === 0;
          const translateX = offset * 215;
          const translateY = absOffset * absOffset * 12;
          const rotateDeg = offset * 8;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : absOffset === 2 ? 0.74 : 0.62;
          const opacity = isCenter ? 1 : absOffset === 1 ? 0.85 : absOffset === 2 ? 0.58 : 0.34;
          const zIndex = 30 - absOffset * 5;

          return (
            <button
              key={saree.id}
              onClick={() => setActiveIdx(idx)}
              style={{
                transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className={`absolute w-[235px] sm:w-[270px] h-[350px] sm:h-[400px] rounded-t-[135px] rounded-b-lg overflow-hidden transition-all duration-500 ease-out focus:outline-none ${
                isCenter
                  ? "border-2 border-[#E2BE6B] shadow-[0_24px_48px_rgba(122,18,40,0.18)]"
                  : "border border-stone-200/80 shadow-lg"
              }`}
              aria-label={`Select ${saree.name}`}
            >
              <img
                src={saree.image}
                alt={saree.name}
                className="w-full h-full object-cover"
              />
              {saree.discount && (
                <span className="absolute top-14 right-4 px-2 py-0.5 rounded bg-[#7A1228] text-white text-[10px] font-bold shadow">
                  {saree.discount}
                </span>
              )}
            </button>
          );
        })}
      </ScrollReveal>

      {/* Selected Bridal Saree Details */}
      <div key={current.id} className="max-w-md mx-auto px-6 text-center mt-2 animate-hero-in">
        <h3 className="text-2xl font-bold text-[#1A1412] tracking-tight">{current.name}</h3>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">{current.note}</p>
        <p className="text-lg font-bold text-[#C89B3C] mt-2">
          ₹{current.price.toLocaleString("en-IN")}
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            onClick={goPrev}
            className="w-10 h-10 rounded-full border border-stone-200 hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
            aria-label="Previous bridal saree"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>

          <button
            onClick={() =>
              addToBag({
                id: current.id,
                name: current.name,
                price: current.price,
                image: current.image,
                meta: current.note,
              })
            }
            className="btn-gold-shimmer px-10 py-3 rounded-full bg-[#7A1228] hover:bg-[#5E0D1E] text-white text-xs sm:text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-[0_12px_28px_rgba(122,18,40,0.35)]"
          >
            Add to cart
          </button>

          <button
            onClick={() =>
              toggleWishlist({
                id: current.id,
                name: current.name,
                price: current.price,
                image: current.image,
              })
            }
            className={`w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center transition ${
              liked ? "text-[#7A1228] border-[#7A1228]" : "text-stone-600 hover:border-stone-400"
            }`}
            aria-label="Wishlist bridal saree"
          >
            <HeartIcon className="w-4 h-4" filled={liked} />
          </button>

          <button
            onClick={goNext}
            className="w-10 h-10 rounded-full border border-stone-200 hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
            aria-label="Next bridal saree"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
