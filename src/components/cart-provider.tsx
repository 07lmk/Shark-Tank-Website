"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (item: CartItem) => void;
  remove: (configurationId: string) => void;
  setQuantity: (configurationId: string, quantity: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "autolaundry.cart.v2";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter((item) => item && typeof item.configurationId === "string"),
          );
        }
      }
    } catch {
      // ignore malformed storage
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage may be unavailable
    }
  }, [items, ready]);

  const add = useCallback((item: CartItem) => {
    setItems((current) => {
      const signature = (entry: CartItem) =>
        [
          entry.modelSlug,
          entry.finishName,
          entry.sizeName,
          JSON.stringify(entry.summary),
        ].join("|");

      const match = current.find(
        (entry) =>
          entry.configurationId === item.configurationId || signature(entry) === signature(item),
      );

      if (match) {
        return current.map((entry) =>
          entry.configurationId === match.configurationId
            ? { ...entry, quantity: Math.min(10, entry.quantity + item.quantity) }
            : entry,
        );
      }
      return [...current, { ...item, quantity: Math.min(10, Math.max(1, item.quantity)) }];
    });
  }, []);

  const remove = useCallback((configurationId: string) => {
    setItems((current) => current.filter((item) => item.configurationId !== configurationId));
  }, []);

  const setQuantity = useCallback((configurationId: string, quantity: number) => {
    setItems((current) =>
      current.map((item) =>
        item.configurationId === configurationId
          ? { ...item, quantity: Math.min(10, Math.max(1, Math.round(quantity))) }
          : item,
      ),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    return { items, count, subtotal, ready, add, remove, setQuantity, clear };
  }, [items, ready, add, remove, setQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
