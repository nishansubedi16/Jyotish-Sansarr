import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Book } from "../types/api.ts";

export interface CartLine {
  id: string;
  titleEn: string;
  titleNe: string;
  price: number;
  qty: number;
}

interface Cart {
  lines: CartLine[];
  count: number;
  total: number;
  add: (book: Book) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const KEY = "cart";
const CartContext = createContext<Cart | null>(null);

function load(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const add = useCallback((b: Book) => {
    setLines((cur) => {
      const found = cur.find((l) => l.id === b._id);
      if (found) return cur.map((l) => (l.id === b._id ? { ...l, qty: l.qty + 1 } : l));
      return [...cur, { id: b._id, titleEn: b.title.en, titleNe: b.title.ne, price: b.price, qty: 1 }];
    });
  }, []);
  const setQty = useCallback(
    (id: string, qty: number) =>
      setLines((cur) => (qty < 1 ? cur.filter((l) => l.id !== id) : cur.map((l) => (l.id === id ? { ...l, qty } : l)))),
    [],
  );
  const remove = useCallback((id: string) => setLines((cur) => cur.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.price * l.qty, 0),
      add, setQty, remove, clear,
    }),
    [lines, add, setQty, remove, clear],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): Cart {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
