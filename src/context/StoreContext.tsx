"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  meta?: string;
  qty: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  meta?: string;
}

interface StoreContextValue {
  bag: CartItem[];
  wishlist: WishlistItem[];
  bagOpen: boolean;
  wishlistOpen: boolean;
  storeModalOpen: boolean;
  toast: string | null;
  setBagOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setStoreModalOpen: (open: boolean) => void;
  addToBag: (item: Omit<CartItem, "qty">) => void;
  addManyToBag: (items: Omit<CartItem, "qty">[], label?: string) => void;
  removeFromBag: (id: string) => void;
  updateQty: (id: string, delta: number) => void;
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (id: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const addToBag = useCallback(
    (item: Omit<CartItem, "qty">) => {
      setBag((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { ...item, qty: 1 }];
      });
      showToast(`Added ${item.name} to bag`);
    },
    [showToast]
  );

  const addManyToBag = useCallback(
    (items: Omit<CartItem, "qty">[], label?: string) => {
      setBag((prev) => {
        const next = [...prev];
        for (const item of items) {
          const idx = next.findIndex((i) => i.id === item.id);
          if (idx >= 0) {
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          } else {
            next.push({ ...item, qty: 1 });
          }
        }
        return next;
      });
      showToast(label || `Added ${items.length} pieces to bag`);
    },
    [showToast]
  );

  const removeFromBag = useCallback((id: string) => {
    setBag((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const toggleWishlist = useCallback(
    (item: WishlistItem) => {
      setWishlist((prev) => {
        const exists = prev.some((i) => i.id === item.id);
        if (exists) {
          showToast(`Removed ${item.name} from wishlist`);
          return prev.filter((i) => i.id !== item.id);
        }
        showToast(`Saved ${item.name} to wishlist`);
        return [...prev, item];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (id: string) => wishlist.some((i) => i.id === id),
    [wishlist]
  );

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagOpen,
        wishlistOpen,
        storeModalOpen,
        toast,
        setBagOpen,
        setWishlistOpen,
        setStoreModalOpen,
        addToBag,
        addManyToBag,
        removeFromBag,
        updateQty,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
