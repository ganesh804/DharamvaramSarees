"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowUpRightIcon, VolumeOffIcon, VolumeOnIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

const LEFT_PHOTOS = [
  "/images/mood-wedding.jpg",
  "/images/mood-festive.jpg",
  "/images/mood-bridal.jpg",
  "/images/mood-kanchipuram.jpg",
];

const RIGHT_PHOTOS = [
  "/images/mood-banarasi.jpg",
  "/images/mood-zari.jpg",
  "/images/model-emerald.jpg",
  "/images/model-ivory.jpg",
];

export function MuseFilm() {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Clean Web Audio API ambient tanpura-inspired warm drone
  const toggleSound = () => {
    if (!soundOn) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.06;
        master.connect(ctx.destination);

        const freqs = [130.81, 196.0, 261.63]; // C3, G3, C4 warm tanpura fifth
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.value = f;
          osc.connect(master);
          osc.start();
        });
        audioCtxRef.current = ctx;
        gainRef.current = master;
      } else {
        audioCtxRef.current.resume();
        if (gainRef.current) gainRef.current.gain.value = 0.06;
      }
      setSoundOn(true);
    } else {
      if (gainRef.current) gainRef.current.gain.value = 0;
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  return (
    <section id="muse-film" className="relative w-full bg-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-4 sm:px-8">
        {/* Left Scrolling Column */}
        <div className="hidden lg:block lg:col-span-2 relative h-[520px] overflow-hidden">
          <div className="flex flex-col gap-5 animate-scroll-up">
            {[...LEFT_PHOTOS, ...LEFT_PHOTOS].map((src, i) => (
              <div key={i} className="w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
                <img src={src} alt="Sri Dharmavaram Silks lifestyle" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>

        {/* Center 16:9 Brand Film */}
        <ScrollReveal variant="tilt3d" className="lg:col-span-8 flex flex-col items-center">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-stone-500 uppercase font-medium mb-2">
            <span className="w-6 h-px bg-[#C89B3C]" />
            <span>The Muse Film</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-center mb-10">
            <span className="text-[#1A1412]">Feel the </span>
            <span className="text-gradient-maroon-gold">drape</span>
          </h2>

          {/* Thin Gold Frame with Corner Brackets */}
          <div className="relative w-full max-w-3xl p-2.5 sm:p-3 border border-[#C89B3C]/35 rounded-2xl bg-white shadow-xl transition-transform duration-500 hover:[transform:perspective(1000px)_rotateX(2deg)_scale(1.01)]">
            {/* Corner Brackets */}
            <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#C89B3C]" />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#C89B3C]" />
            <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#C89B3C]" />
            <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#C89B3C]" />

            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#1A0D0B]">
              <img
                src="/images/muse-film.jpg"
                alt="Sri Dharmavaram Silks Muse Film"
                className="w-full h-full object-cover animate-[pulse_10s_ease-in-out_infinite]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              {/* Sound Off / On Pill */}
              <button
                onClick={toggleSound}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/25 text-white text-[11px] tracking-[0.16em] uppercase font-medium transition"
              >
                {soundOn ? (
                  <>
                    <VolumeOnIcon className="w-3.5 h-3.5 text-[#E2BE6B]" />
                    <span>Sound On</span>
                  </>
                ) : (
                  <>
                    <VolumeOffIcon className="w-3.5 h-3.5" />
                    <span>Sound Off</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href="#the-rack"
            className="btn-gold-shimmer mt-8 inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#7A1228] hover:bg-[#5E0D1E] text-white text-sm font-semibold transition-all duration-300 shadow-xl hover:-translate-y-0.5"
          >
            <span>Purchase the Collection</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#7A1228] flex items-center justify-center">
              <ArrowUpRightIcon className="w-4 h-4" />
            </span>
          </a>
        </ScrollReveal>

        {/* Right Scrolling Column (opposite direction) */}
        <div className="hidden lg:block lg:col-span-2 relative h-[520px] overflow-hidden">
          <div className="flex flex-col gap-5 animate-scroll-down">
            {[...RIGHT_PHOTOS, ...RIGHT_PHOTOS].map((src, i) => (
              <div key={i} className="w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
                <img src={src} alt="Sri Dharmavaram Silks lifestyle" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
