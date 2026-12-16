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
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    variant === "tilt3d"
      ? "opacity-0 blur-[10px] translate-y-10 [transform:perspective(1200px)_rotateX(11deg)_scale(0.95)]"
      : variant === "scale"
      ? "opacity-0 blur-[8px] scale-95 translate-y-6"
      : variant === "blur"
      ? "opacity-0 blur-[14px] scale-[0.98]"
      : variant === "fade"
      ? "opacity-0 blur-[6px]"
      : "opacity-0 blur-[8px] translate-y-8";

  const visibleTransform =
    "opacity-100 blur-0 translate-y-0 [transform:perspective(1200px)_rotateX(0deg)_scale(1)]";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity,filter] ${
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
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-[100] h-[2.5px] bg-transparent pointer-events-none">
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-gradient-to-r from-[#7A1228] via-[#C89B3C] to-[#E2BE6B] transition-[width] duration-100 ease-out shadow-[0_0_8px_rgba(226,190,107,0.65)]"
      />
    </div>
  );
}
