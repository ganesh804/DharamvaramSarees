"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PICK_SILK_CARDS, BRIDAL_SAREES, RACK_ITEMS } from "@/data/dharmavaramData";
import { useStore } from "@/context/StoreContext";
import { ArrowLeftIcon, BagIcon, HeartIcon } from "@/components/Icons";

interface ProductView {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  bgColor?: string;
  description: string;
  weave: string;
  origin: string;
}

function findProduct(id: string): ProductView | null {
  const silk = PICK_SILK_CARDS.find((c) => c.id === id);
  if (silk) {
    return {
      id: silk.id,
      title: `${silk.titleLine1} ${silk.titleLine2}`,
      subtitle: "Sri Dharmavaram Silks · Signature Collection",
      price: silk.price,
      image: silk.image,
      bgColor: silk.bgColor,
      weave: "Pure Mulberry Silk · Silver-Core Zari Border",
      origin: "Handwoven in Dharmavaram, Andhra Pradesh",
      description:
        "Woven on traditional pit looms by master weavers of Andhra Pradesh. Features a lustrous mulberry silk body, temple-inspired korvai zari border, and an heirloom-grade pallu finished with hand-knotted tassels.",
    };
  }

  const bridal = BRIDAL_SAREES.find((b) => b.id === id);
  if (bridal) {
    return {
      id: bridal.id,
      title: bridal.name,
      subtitle: "Sri Dharmavaram Silks · Bridal Muhurtham Edit",
      price: bridal.price,
      image: bridal.image,
      weave: bridal.note,
      origin: "Handwoven in Dharmavaram, Andhra Pradesh",
      description:
        "Crafted for the muhurtham and every vow after. Richly brocaded pure zari motifs across the pallu and border, paired with a matching contrast silk blouse piece.",
    };
  }

  const rack = RACK_ITEMS.find((r) => r.id === id);
  if (rack) {
    return {
      id: rack.id,
      title: rack.name,
      subtitle: "Sri Dharmavaram Silks · The Rack Collection",
      price: rack.price,
      image: rack.image,
      weave: rack.fabricNote,
      origin: "Handwoven in Andhra Pradesh",
      description:
        "Part of our curated studio rail. Woven with certified pure silk yarns and finished by hand for effortless drape and timeless sheen.",
    };
  }

  return null;
}

const DRAPE_OPTIONS = ["5.5m Saree + 0.8m Blouse", "Pre-Pleated Ready-to-Drape"];
const BLOUSE_SIZES = ["Unstitched", "34", "36", "38", "40", "42"];

function SareeDetailContent() {
  const params = useParams<{ id: string }>();
  const product = findProduct(params.id);
  const { bag, setBagOpen, addToBag, toggleWishlist, isWishlisted } = useStore();

  const [drape, setDrape] = useState(DRAPE_OPTIONS[0]);
  const [size, setSize] = useState("Unstitched");

  if (!product) {
    return (
      <main className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-3xl font-bold text-[#1A1412]">Saree not found</h1>
        <Link
          href="/#pick-a-silk"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7A1228] text-white text-sm font-semibold"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Showcase
        </Link>
      </main>
    );
  }

  const liked = isWishlisted(product.id);
  const bagCount = bag.reduce((s, i) => s + i.qty, 0);
  const related = PICK_SILK_CARDS.filter((c) => c.id !== product.id).slice(0, 4);

  return (
    <main className="min-h-screen bg-white text-[#1A1412]">
      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-stone-200/80 px-6 sm:px-10 py-4 flex items-center justify-between">
        <Link
          href="/#pick-a-silk"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#7A1228] transition"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Pick a Silk</span>
        </Link>

        <Link href="/" className="font-serif text-base sm:text-lg tracking-[0.18em] font-semibold text-[#1A1412]">
          SRI DHARMAVARAM SILKS
        </Link>

        <button
          onClick={() => setBagOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7A1228] text-white text-xs font-semibold hover:bg-[#5E0D1E] transition"
        >
          <BagIcon className="w-4 h-4" />
          <span>Bag ({bagCount})</span>
        </button>
      </header>

      {/* Full Product Showcase */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Product Visual Stage */}
        <div className="lg:col-span-6">
          <div
            style={{ backgroundColor: product.bgColor || "#FBF9F6" }}
            className="relative h-[460px] sm:h-[580px] rounded-3xl overflow-hidden shadow-2xl border border-stone-200/70 flex items-end justify-center p-6 animate-hero-in"
          >
            {product.bgColor && (
              <div className="absolute inset-x-6 top-8 font-condensed font-extrabold text-6xl sm:text-7xl leading-[0.88] text-white/25 uppercase text-center pointer-events-none">
                {product.title}
              </div>
            )}
            <img
              src={product.image}
              alt={product.title}
              className="relative z-10 h-[92%] w-auto object-contain object-bottom drop-shadow-[0_24px_34px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="lg:col-span-6 space-y-6 animate-hero-in-delay-1">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#C89B3C] uppercase font-semibold">
              {product.subtitle}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1412] mt-2">
              {product.title}
            </h1>
            <p className="text-2xl font-bold text-[#7A1228] mt-3">
              ₹{product.price.toLocaleString("en-IN")}
              <span className="text-xs font-normal text-stone-400 ml-2">Inclusive of all taxes</span>
            </p>
          </div>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FBF9F6] border border-stone-200/80 text-xs">
            <div>
              <p className="text-stone-400 uppercase tracking-wider">Weave &amp; Zari</p>
              <p className="font-semibold text-stone-800 mt-0.5">{product.weave}</p>
            </div>
            <div>
              <p className="text-stone-400 uppercase tracking-wider">Provenance</p>
              <p className="font-semibold text-stone-800 mt-0.5">{product.origin}</p>
            </div>
          </div>

          {/* Drape Option */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              Drape Format
            </p>
            <div className="flex flex-wrap gap-2">
              {DRAPE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setDrape(opt)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition ${
                    drape === opt
                      ? "bg-[#1A1412] text-white border-[#1A1412]"
                      : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Blouse Size */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              Blouse Tailoring
            </p>
            <div className="flex flex-wrap gap-2">
              {BLOUSE_SIZES.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSize(sz)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                    size === sz
                      ? "bg-[#7A1228] text-white border-[#7A1228]"
                      : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() =>
                addToBag({
                  id: `${product.id}-${size}`,
                  name: product.title,
                  price: product.price,
                  image: product.image,
                  meta: `${drape} · Blouse ${size}`,
                })
              }
              className="btn-gold-shimmer flex-1 py-4 px-8 rounded-full bg-[#7A1228] hover:bg-[#5E0D1E] text-white text-sm font-semibold transition shadow-xl flex items-center justify-center gap-2.5"
            >
              <BagIcon className="w-4 h-4" />
              <span>Add Saree to Bag</span>
            </button>

            <button
              onClick={() =>
                toggleWishlist({
                  id: product.id,
                  name: product.title,
                  price: product.price,
                  image: product.image,
                })
              }
              className={`w-13 h-13 rounded-full border flex items-center justify-center transition ${
                liked
                  ? "border-[#7A1228] text-[#7A1228] bg-[#7A1228]/5"
                  : "border-stone-200 text-stone-600 hover:border-stone-400"
              }`}
              aria-label="Save to wishlist"
            >
              <HeartIcon className="w-5 h-5" filled={liked} />
            </button>
          </div>
        </div>
      </section>

      {/* More Silks */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12 border-t border-stone-100">
        <h2 className="text-2xl font-bold tracking-tight mb-6">
          More from <span className="text-[#7A1228]">Sri Dharmavaram Silks</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/saree/${item.id}`}
              className="group rounded-2xl overflow-hidden border border-stone-200/70 hover:shadow-xl transition"
            >
              <div
                style={{ backgroundColor: item.bgColor }}
                className="h-56 flex items-end justify-center pt-4 overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={`${item.titleLine1} ${item.titleLine2}`}
                  className="h-full w-auto object-contain object-bottom group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-3.5 bg-white">
                <p className="text-xs font-bold tracking-wide text-stone-900">
                  {item.titleLine1} {item.titleLine2}
                </p>
                <p className="text-xs text-[#7A1228] font-semibold mt-0.5">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function SareeDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SareeDetailContent />
    </Suspense>
  );
}
