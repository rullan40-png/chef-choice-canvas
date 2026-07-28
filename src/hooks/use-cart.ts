import { useCallback, useMemo, useState } from "react";

export type CartLine = { id: string; title: string; price: number; qty: number };

/**
 * Local cart state. Structured so it can later be swapped for a
 * Cloud-backed cart (realtime + RLS) without touching UI components.
 */
export function useCart() {
  const [lines, setLines] = useState<Record<string, CartLine>>({});

  const addItem = useCallback((item: { id: string; title: string; price: number }, qty = 1) => {
    setLines((prev) => {
      const existing = prev[item.id];
      return { ...prev, [item.id]: { ...item, qty: (existing?.qty ?? 0) + qty } };
    });
  }, []);

  const removeItem = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const next = { ...prev };
      if (existing.qty <= qty) delete next[id];
      else next[id] = { ...existing, qty: existing.qty - qty };
      return next;
    });
  }, []);

  const count = useMemo(() => Object.values(lines).reduce((a, l) => a + l.qty, 0), [lines]);
  const subtotal = useMemo(
    () => Object.values(lines).reduce((a, l) => a + l.qty * l.price, 0),
    [lines],
  );
  const qtyOf = useCallback((id: string) => lines[id]?.qty ?? 0, [lines]);

  return { lines, addItem, removeItem, count, subtotal, qtyOf };
}