"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct } from "@/lib/products";

type Lines = Record<string, number>; // slug -> quantity

type CartCtx = {
  lines: Lines;
  count: number;
  subtotal: number;
  add: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "guava-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Lines>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Lines;
        // keep only known products with sane quantities
        const clean: Lines = {};
        for (const [slug, q] of Object.entries(parsed)) {
          if (getProduct(slug)?.price != null && Number.isInteger(q) && q > 0) clean[slug] = Math.min(q, 10);
        }
        setLines(clean);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const value = useMemo<CartCtx>(() => {
    const count = Object.values(lines).reduce((a, b) => a + b, 0);
    const subtotal = Object.entries(lines).reduce((sum, [slug, q]) => sum + (getProduct(slug)?.price ?? 0) * q, 0);
    return {
      lines,
      count,
      subtotal,
      add: (slug) => setLines((l) => ({ ...l, [slug]: Math.min((l[slug] ?? 0) + 1, 10) })),
      setQty: (slug, qty) =>
        setLines((l) => {
          const next = { ...l };
          if (qty <= 0) delete next[slug];
          else next[slug] = Math.min(qty, 10);
          return next;
        }),
      remove: (slug) =>
        setLines((l) => {
          const next = { ...l };
          delete next[slug];
          return next;
        }),
      clear: () => setLines({}),
    };
  }, [lines]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
