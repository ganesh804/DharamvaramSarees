"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PICK_SILK_CARDS, SilkCard } from "@/data/dharmavaramData";
import { useStore } from "@/context/StoreContext";
import { ArrowLeftIcon, ArrowRightIcon, HeartIcon, PlusIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

function SilkTiltCard({
  card,
  arcX,
  arcY,
  arcRot,
  arcScale,
  opacity,
  zIndex,
  onSelect,
}: {
  card: SilkCard;
  arcX: number;
  arcY: number;
  arcRot: number;
  arcScale: number;
  opacity: number;
  zIndex: number;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false, pressed: false });
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const liked = isWishlisted(card.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt((prev) => ({
      ...prev,
      rx: -(y - 0.5) * 16,
      ry: (x - 0.5) * 16,
      hovered: true,
    }));
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false, pressed: false });
  };

  return (
    <div
      style={{
        transform: `translate3d(${arcX}px, ${arcY}px, 0) rotate(${arcRot}deg) scale(${arcScale})`,
        opacity,
        zIndex,
      }}
      className="absolute w-[210px] sm:w-[235px] will-change-transform"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseDown={() => setTilt((p) => ({ ...p, pressed: true }))}
        onMouseUp={() => setTilt((p) => ({ ...p, pressed: false }))}
        onClick={onSelect}
        style={{
          backgroundColor: card.bgColor,
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
            tilt.pressed ? 0.96 : tilt.hovered ? 1.04 : 1
          })`,
        }}
        className="relative h-[335px] sm:h-[370px] rounded-2xl p-4 overflow-hidden shadow-xl transition-transform duration-200 ease-out cursor-pointer select-none border border-white/25"
      >
        {/* Dashed inner border */}
        <div className="absolute inset-2 rounded-xl border border-dashed border-white/25 pointer-events-none" />

        {/* Heart button top right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist({
              id: card.id,
              name: `${card.titleLine1} ${card.titleLine2}`,
              price: card.price,
              image: card.image,
            });
          }}
          className={`absolute top-3.5 right-3.5 z-30 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center transition hover:scale-110 ${
            liked ? "text-[#7A1228]" : "text-stone-700"
          }`}
          aria-label="Wishlist saree"
        >
          <HeartIcon className="w-4 h-4" filled={liked} />
        </button>

        {/* Huge Condensed Title behind model */}
        <div
          style={{ color: card.titleColor }}
          className="relative z-10 font-condensed font-extrabold text-[40px] sm:text-[46px] leading-[0.88] tracking-tight uppercase pt-2 pointer-events-none text-center"
        >
          <div>{card.titleLine1}</div>
          <div>{card.titleLine2}</div>
        </div>

        {/* Cutout Model standing in front of title (warm editorial tone, no white glare) */}
        <div className="absolute inset-x-0 bottom-0 top-12 z-20 flex items-end justify-center pointer-events-none">
          <img
            src={card.image}
            alt={`${card.titleLine1} ${card.titleLine2}`}
            draggable={false}
            className="h-[95%] w-auto object-contain object-bottom contrast-[1.08] saturate-[1.08] brightness-[0.93] drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Price bottom left */}
        <div className="absolute bottom-4 left-4 z-30 text-xs font-bold tracking-wide px-2 py-0.5 rounded bg-black/25 text-white backdrop-blur-xs">
          ₹{card.price.toLocaleString("en-IN")}
        </div>

        {/* Round Black Plus Button bottom right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToBag({
              id: card.id,
              name: `${card.titleLine1} ${card.titleLine2}`,
              price: card.price,
              image: card.image,
              meta: "Pick a Silk",
            });
          }}
          className="absolute bottom-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-[#111111] hover:bg-[#7A1228] text-white border-2 border-white shadow-lg flex items-center justify-center transition hover:scale-110 active:scale-95"
          aria-label={`Add ${card.titleLine1} ${card.titleLine2} to bag`}
        >
          <PlusIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function PickASilk() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const N = PICK_SILK_CARDS.length;
  const [phase, setPhase] = useState(3); // Start centered on index 3 (Mangalagiri Garden)
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragStartPhase = useRef<number>(3);
  const didDrag = useRef<boolean>(false);

  // Only run rAF loop when section is visible in viewport (smooth mobile scrolling)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Continuous circular arc rotation (+0.3s faster pace); pauses on hover/drag/off-screen
  useEffect(() => {
    if (paused || !inView) return;
    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      setPhase((prev) => (prev + dt * 0.00058) % N);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, inView, N]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    dragStartPhase.current = phase;
    didDrag.current = false;
    setPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) didDrag.current = true;
    const next = (((dragStartPhase.current - dx / 245) % N) + N) % N;
    setPhase(next);
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
    setPaused(false);
  };

  const stepBy = (delta: number) => {
    setPhase((prev) => (((prev + delta) % N) + N) % N);
  };

  return (
    <section ref={sectionRef} id="pick-a-silk" className="w-full bg-white py-20 sm:py-24 overflow-hidden">
      <ScrollReveal className="max-w-7xl mx-auto px-6 sm:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1A1412]">
            Pick a <span className="text-[#7A1228]">Silk</span>
          </h2>
          <div className="hidden sm:flex items-center gap-1.5 pt-1">
            <button
              onClick={() => stepBy(-1)}
              className="w-8 h-8 rounded-full border border-stone-200 hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
              aria-label="Rotate left"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => stepBy(1)}
              className="w-8 h-8 rounded-full border border-stone-200 hover:border-[#7A1228] flex items-center justify-center text-stone-700 transition"
              aria-label="Rotate right"
            >
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-500 max-w-xs sm:text-right leading-relaxed">
          Tilt a card, press it, poke the silk. Hit{" "}
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-black text-white text-[10px] align-middle mx-0.5">
            +
          </span>{" "}
          to drop a saree into your bag.
        </p>
      </ScrollReveal>

      {/* Circular Infinite Fanned Arc Stage */}
      <ScrollReveal variant="tilt3d" delayMs={100}>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            dragStartX.current = null;
            setPaused(false);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative w-full h-[460px] sm:h-[500px] flex items-start justify-center pt-10 cursor-grab active:cursor-grabbing select-none overflow-hidden touch-pan-y"
        >
          {PICK_SILK_CARDS.map((card, idx) => {
            let offset = idx - phase;
            if (offset > N / 2) offset -= N;
            if (offset < -N / 2) offset += N;

            const absOffset = Math.abs(offset);
            const arcX = offset * 245;
            const arcY = absOffset * absOffset * 10;
            const arcRot = offset * 3.2;
            const arcScale = Math.max(0.84, 1 - absOffset * 0.035);
            const opacity = absOffset > 3.55 ? 0 : 1;
            const zIndex = Math.round(30 - absOffset * 3);

            return (
              <SilkTiltCard
                key={card.id}
                card={card}
                arcX={arcX}
                arcY={arcY}
                arcRot={arcRot}
                arcScale={arcScale}
                opacity={opacity}
                zIndex={zIndex}
                onSelect={() => {
                  if (!didDrag.current) {
                    router.push(`/saree/${card.id}`);
                  }
                }}
              />
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
