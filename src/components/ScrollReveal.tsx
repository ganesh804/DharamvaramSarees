"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "up" | "tilt3d" | "scale" | "fade" | "blur";
}

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // GPU-composited transform + opacity only (no expensive mobile blur repaints)
  const hiddenTransform =
    variant === "tilt3d"
      ? "opacity-0 translate-y-6 [transform:perspective(1100px)_rotateX(7deg)_scale(0.97)]"
      : variant === "scale"
      ? "opacity-0 scale-97 translate-y-4"
      : variant === "fade" || variant === "blur"
      ? "opacity-0 translate-y-3"
      : "opacity-0 translate-y-5";

  const visibleTransform =
    "opacity-100 translate-y-0 [transform:perspective(1100px)_rotateX(0deg)_scale(1)]";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delayMs, 180)}ms` }}
      className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
        visible ? visibleTransform : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-[100] h-[2.5px] bg-transparent pointer-events-none">
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-gradient-to-r from-[#7A1228] via-[#C89B3C] to-[#E2BE6B]"
      />
    </div>
  );
}
