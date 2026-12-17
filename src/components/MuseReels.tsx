"use client";

import React, { useState, useEffect, useRef } from "react";
import { MUSE_REELS, MuseReel } from "@/data/dharmavaramData";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, PauseIcon, PlayIcon, VolumeOnIcon } from "./Icons";
import { TickerStrip } from "./TickerStrip";
import { ScrollReveal } from "./ScrollReveal";

export function MuseReels() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(3); // Default Reel 04 Pachai Pattu
  const [autoPlay, setAutoPlay] = useState(true);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(35);
  const [fullScreenReel, setFullScreenReel] = useState<MuseReel | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || fullScreenReel || !inView) return;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setActiveIdx((i) => (i + 1) % MUSE_REELS.length);
          return 0;
        }
        return p + 2;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [autoPlay, fullScreenReel, inView]);

  const goPrev = () => {
    setProgress(0);
    setActiveIdx((i) => (i - 1 + MUSE_REELS.length) % MUSE_REELS.length);
  };

  const goNext = () => {
    setProgress(0);
    setActiveIdx((i) => (i + 1) % MUSE_REELS.length);
  };

  return (
    <section ref={sectionRef} id="muse-reels" className="w-full bg-white pt-16 sm:pt-20 overflow-hidden">
      <ScrollReveal className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header & Top-Right Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-stone-500 uppercase font-medium mb-2">
              <span className="w-6 h-px bg-[#C89B3C]" />
              <span>The Muse Reels</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1412]">
              Silk, <span className="text-gradient-gold-maroon">in motion.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-xs sm:text-sm text-stone-500 max-w-sm sm:text-right leading-relaxed">
              Five drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to watch it full screen, with sound.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={goPrev}
                className="w-9 h-9 rounded-full border border-stone-200 hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
                aria-label="Previous reel"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAutoPlay((p) => !p)}
                className="w-9 h-9 rounded-full bg-[#1A1412] hover:bg-[#7A1228] text-white flex items-center justify-center transition"
                aria-label={autoPlay ? "Pause reels" : "Play reels"}
              >
                {autoPlay ? <PauseIcon className="w-3.5 h-3.5" /> : <PlayIcon className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={goNext}
                className="w-9 h-9 rounded-full border border-stone-200 hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
                aria-label="Next reel"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 3D Curved Arc Stage */}
      <div className="relative h-[430px] sm:h-[490px] w-full flex items-center justify-center perspective-[1200px] select-none pb-8">
        {MUSE_REELS.map((reel, idx) => {
          let offset = idx - activeIdx;
          if (offset > MUSE_REELS.length / 2) offset -= MUSE_REELS.length;
          if (offset < -MUSE_REELS.length / 2) offset += MUSE_REELS.length;

          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const translateX = offset * 215;
          const translateZ = -absOffset * 90;
          const rotateY = -offset * 14;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.85 : 0.7;
          const opacity = isCenter ? 1 : absOffset === 1 ? 0.9 : 0.65;
          const zIndex = 30 - absOffset * 5;

          return (
            <div
              key={reel.id}
              onClick={() => {
                if (isCenter) setFullScreenReel(reel);
                else {
                  setProgress(0);
                  setActiveIdx(idx);
                }
              }}
              style={{
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className="absolute w-[225px] sm:w-[250px] h-[360px] sm:h-[400px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 ease-out border border-white/20 bg-stone-900"
            >
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />

              {/* Top metadata */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isCenter ? "bg-rose-500" : "bg-[#E2BE6B]"}`} />
                  {reel.number}
                </span>
                <span>{reel.duration}</span>
              </div>

              {/* Center Play Button */}
              {isCenter && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 text-[#1A1412] flex items-center justify-center shadow-xl hover:scale-110 transition">
                    <PlayIcon className="w-5 h-5 ml-0.5" />
                  </div>
                </div>
              )}

              {/* Bottom metadata */}
              <div className="absolute bottom-4 inset-x-4 text-white">
                <p className="text-[9px] tracking-[0.18em] text-[#E2BE6B] uppercase font-semibold">
                  {reel.fabric}
                </p>
                <h3 className="text-xl font-bold tracking-tight leading-tight mt-0.5">
                  {reel.title}
                </h3>
                <p className="text-[11px] text-white/75 mt-0.5">{reel.location}</p>

                {/* Gold progress bar on centre reel */}
                {isCenter && (
                  <div className="mt-2.5 h-0.5 w-full bg-white/25 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${progress}%` }}
                      className="h-full bg-[#E2BE6B] transition-all duration-150"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Reel Modal */}
      {fullScreenReel && (
        <div
          className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setFullScreenReel(null)}
        >
          <div
            className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden bg-stone-950 border border-[#C89B3C]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullScreenReel.image}
              alt={fullScreenReel.title}
              className="w-full h-full object-cover animate-[pulse_6s_ease-in-out_infinite]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/50" />

            <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-black/45 px-3 py-1 rounded-full">
                <VolumeOnIcon className="w-3.5 h-3.5 text-[#E2BE6B]" />
                Sound On · {fullScreenReel.number}
              </span>
              <button
                onClick={() => setFullScreenReel(null)}
                className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80"
                aria-label="Close fullscreen reel"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-6 inset-x-6 text-white">
              <p className="text-[10px] tracking-[0.2em] text-[#E2BE6B] uppercase font-semibold">
                {fullScreenReel.fabric}
              </p>
              <h3 className="text-2xl font-bold mt-1">{fullScreenReel.title}</h3>
              <p className="text-xs text-white/80 mt-1">{fullScreenReel.location}</p>
            </div>
          </div>
        </div>
      )}

      <TickerStrip />
    </section>
  );
}
