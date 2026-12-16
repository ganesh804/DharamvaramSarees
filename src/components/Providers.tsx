"use client";

import React from "react";
import { StoreProvider } from "@/context/StoreContext";
import { CartAndModals } from "@/components/CartAndModals";
import { ScrollProgressBar } from "@/components/ScrollReveal";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <ScrollProgressBar />
      {children}
      <CartAndModals />
    </StoreProvider>
  );
}
