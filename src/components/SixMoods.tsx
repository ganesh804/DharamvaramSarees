"use client";

import React from "react";
import { ScrollReveal } from "./ScrollReveal";

const MOODS = [
  { title: "WEDDING EDIT", image: "/images/mood-wedding.jpg" },
  { title: "DHARMAVARAM ICONS", image: "/images/mood-kanchipuram.jpg" },
  { title: "UPPADA HEIRLOOMS", image: "/images/mood-banarasi.jpg" },
  { title: "FESTIVE RADIANCE", image: "/images/mood-festive.jpg" },
  { title: "ZARI SIGNATURES", image: "/images/mood-zari.jpg" },
  { title: "BRIDAL ÉLAN", image: "/images/mood-bridal.jpg" },
];

export function SixMoods() {
  return (
    <section id="six-moods" className="w-full bg-white py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-stone-500 uppercase font-medium mb-3">
              <span className="w-6 h-px bg-[#C89B3C]" />
              <span>The Dharmavaram Archive</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1412]">
              Six Moods.{" "}
              <span className="text-gradient-maroon-gold">Timeless Drapes</span>
            </h2>
          </div>

          <p className="text-sm text-stone-500 max-w-xs lg:text-right leading-relaxed">
            Woven by hand, worn for a lifetime. Six Andhra silk stories, from quiet mornings to festive evenings.
          </p>
        </ScrollReveal>

        {/* Six Gopuram Arch Windows with 3D Scroll Reveal */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-7">
          {MOODS.map((mood, idx) => (
            <ScrollReveal key={mood.title} variant="tilt3d" delayMs={idx * 80}>
              <a
                href="#the-rack"
                className="group flex flex-col items-center cursor-pointer [perspective:900px]"
              >
                {/* Gopuram Arch Frame */}
                <div className="relative w-full transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:[transform:rotateX(5deg)_scale(1.03)] group-hover:drop-shadow-[0_22px_36px_rgba(200,155,60,0.3)]">
                  {/* Finial (Kalasam) on top */}
                  <svg
                    viewBox="0 0 180 42"
                    className="w-full h-auto -mb-px text-[#C89B3C]"
                    fill="none"
                  >
                    <circle cx="90" cy="7" r="2.2" fill="#C89B3C" />
                    <path d="M90 9 L93 15 L87 15 Z" fill="#C89B3C" />
                    <ellipse cx="90" cy="17.5" rx="4.5" ry="1.8" fill="#C89B3C" />
                    <path
                      d="M12 42 L12 31 L28 31 C45 31 72 25 90 18 C108 25 135 31 152 31 L168 31 L168 42"
                      stroke="#C89B3C"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>

                  {/* Arch Image Container */}
                  <div className="relative w-full aspect-[3/4] overflow-hidden border-x border-b border-[#C89B3C]/80 bg-stone-100">
                    <img
                      src={mood.image}
                      alt={mood.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#7A1228]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                <span className="mt-4 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-stone-700 group-hover:text-[#7A1228] text-center uppercase transition-colors">
                  {mood.title}
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
