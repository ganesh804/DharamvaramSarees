import React from "react";
import { NavbarAndHero } from "@/components/NavbarAndHero";
import { SixMoods } from "@/components/SixMoods";
import { TryTheLook } from "@/components/TryTheLook";
import { PickASilk } from "@/components/PickASilk";
import { TheRack } from "@/components/TheRack";
import { MuseFilm } from "@/components/MuseFilm";
import { MuseReels } from "@/components/MuseReels";
import { BridalCollection } from "@/components/BridalCollection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#1A1412]">
        <NavbarAndHero />
        <SixMoods />
        <TryTheLook />
        <PickASilk />
        <TheRack />
        <MuseFilm />
        <MuseReels />
        <BridalCollection />

        {/* Heritage Footer */}
        <footer className="w-full bg-[#24070D] text-white/80 py-12 px-6 sm:px-10 border-t border-[#C89B3C]/25">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="font-serif text-xl tracking-[0.2em] text-white font-semibold">
                SRI DHARMAVARAM SILKS
              </p>
              <p className="text-[11px] tracking-[0.2em] text-[#E2BE6B] uppercase mt-1">
                Dharmavaram Pure Pattu &amp; Zari · Andhra Pradesh
              </p>
            </div>
            <p className="text-xs text-white/60 text-center">
              Handwoven in Dharmavaram · Vijayawada Heritage Showroom · Andhra Pradesh
            </p>
          </div>
        </footer>

        {/* Floating SD Monogram Badge */}
        <a
          href="#hero"
          aria-label="Back to top"
          className="fixed bottom-5 left-5 z-40 w-9 h-9 rounded-full bg-[#1A1412] text-white border border-white/20 shadow-lg flex items-center justify-center font-serif text-xs font-semibold hover:bg-[#7A1228] transition"
        >
          SD
        </a>
      </main>
  );
}
