"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { ArrowUpRightIcon, BagIcon, HeartIcon } from "./Icons";
import { TickerStrip } from "./TickerStrip";

const NAV_LINKS = [
  { label: "Home", href: "#hero", active: true },
  { label: "Try the Look", href: "#try-the-look" },
  { label: "Pick a Silk", href: "#pick-a-silk" },
  { label: "The Rack", href: "#the-rack" },
  { label: "The Muse", href: "#muse-film" },
  { label: "Bridal", href: "#bridal" },
  { label: "The Weave", href: "#six-moods" },
];

export function NavbarAndHero() {
  const { bag, wishlist, setBagOpen, setWishlistOpen, setStoreModalOpen } = useStore();
  const bagCount = bag.reduce((s, i) => s + i.qty, 0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(Math.min(window.scrollY, 600));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero" className="relative w-full min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#22090D]">
      {/* Full-bleed Showroom Background with subtle 3D scroll parallax */}
      <img
        src="/images/hero-showroom.jpg"
        alt="Sri Dharmavaram Silks Showroom"
        style={{ transform: `translateY(${scrollY * 0.16}px) scale(${1.02 + scrollY * 0.00015})` }}
        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform transition-transform duration-75"
      />
      {/* Light warm vignette so showroom colours shine through */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

      {/* Glass Pill Navbar */}
      <header className="relative z-30 pt-5 px-4 sm:px-8 flex justify-center">
        <nav className="w-full max-w-6xl rounded-full bg-[#2E1612]/65 backdrop-blur-xl border border-[#E2BE6B]/35 px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-2xl">
          {/* Logo */}
          <a href="#hero" className="flex flex-col items-center leading-none pl-1">
            <span className="text-[10px] text-[#E2BE6B] tracking-widest mb-0.5">✦</span>
            <span className="font-serif text-base sm:text-lg tracking-[0.14em] text-white font-semibold whitespace-nowrap">
              SRI DHARMAVARAM
            </span>
            <span className="text-[8px] tracking-[0.26em] text-[#E2BE6B]/85 uppercase mt-0.5">
              Silks · Andhra Pradesh
            </span>
          </a>

          {/* Section Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={
                  link.active
                    ? "px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D4A442] to-[#E5C16C] text-[#2A0E0B] text-xs font-semibold shadow-sm"
                    : "px-3.5 py-1.5 rounded-full text-white/85 hover:text-white text-xs font-medium transition hover:bg-white/10"
                }
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWishlistOpen(true)}
              className="relative w-9 h-9 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition"
              aria-label="Open wishlist"
            >
              <HeartIcon className="w-4 h-4" filled={wishlist.length > 0} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E2BE6B] text-[#2A0E0B] text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setBagOpen(true)}
              className="relative w-9 h-9 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition"
              aria-label="Open shopping bag"
            >
              <BagIcon className="w-4 h-4" />
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E2BE6B] text-[#2A0E0B] text-[10px] font-bold flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setStoreModalOpen(true)}
              className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#7A1228] hover:bg-[#911630] border border-[#E2BE6B]/40 text-white text-xs font-semibold transition shadow-lg"
            >
              <span>Visit the Store</span>
              <span className="w-6 h-6 rounded-full bg-white text-[#7A1228] flex items-center justify-center">
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 sm:px-10 pt-24 pb-12">
        <h1 className="animate-hero-in text-5xl sm:text-7xl lg:text-[82px] font-bold tracking-tight text-white leading-[0.98] drop-shadow-lg max-w-4xl">
          Draped in a Lifetime of Love.
        </h1>

        <p className="animate-hero-in-delay-1 mt-4 text-sm sm:text-base text-white/95 max-w-xl leading-relaxed font-normal">
          Before the vows are spoken, before the lamps are lit — a Dharmavaram silk carries the warmth of home, a mother’s quiet pride, and a blessing that never fades.
        </p>

        <div className="animate-hero-in-delay-2 mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#try-the-look"
            className="btn-gold-shimmer inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#7A1228] hover:bg-[#941630] border border-[#E2BE6B]/45 text-white text-sm font-semibold transition-all duration-300 shadow-xl hover:shadow-[0_12px_30px_rgba(122,18,40,0.45)] hover:-translate-y-0.5"
          >
            <span>Try the Look</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#7A1228] flex items-center justify-center">
              <ArrowUpRightIcon className="w-4 h-4" />
            </span>
          </a>

          <a
            href="#the-rack"
            className="btn-gold-shimmer inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-white hover:bg-[#FBF7F0] text-[#1A1412] text-sm font-semibold transition-all duration-300 shadow-xl hover:-translate-y-0.5"
          >
            <span>Browse the Rack</span>
            <span className="w-8 h-8 rounded-full bg-[#F3E9DC] text-[#7A1228] flex items-center justify-center">
              <ArrowUpRightIcon className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>

      {/* Maroon Ticker Strip */}
      <div className="relative z-20">
        <TickerStrip />
      </div>
    </section>
  );
}
