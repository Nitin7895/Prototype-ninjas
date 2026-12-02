"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { quoteStore, type QuoteItem } from "@/lib/quote-store";

export type NewQuoteItem = Omit<QuoteItem, "id">;

type QuoteContextValue = {
  items: QuoteItem[];
  /** Number of positions on the list (shown in the header badge). */
  count: number;
  add: (item: NewQuoteItem) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toast: { key: number; message: string } | null;
  dismissToast: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children, addedMessage }: { children: ReactNode; addedMessage: string }) {
  const items = useSyncExternalStore(
    quoteStore.subscribe,
    quoteStore.getSnapshot,
    quoteStore.getServerSnapshot,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<QuoteContextValue["toast"]>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const add = useCallback(
    (item: NewQuoteItem) => {
      const id = [item.productId, item.colour, item.finishing].join("|");
      const current = quoteStore.getSnapshot();
      const existing = current.find((i) => i.id === id);
      quoteStore.set(
        existing
          ? current.map((i) => (i.id === id ? { ...i, quantity: i.quantity + item.quantity } : i))
          : [...current, { ...item, id }],
      );
      setToast({ key: Date.now(), message: `${addedMessage}: ${item.name}` });
    },
    [addedMessage],
  );

  const setQuantity = useCallback((id: string, quantity: number) => {
    quoteStore.set(
      quoteStore.getSnapshot().map((i) => {
        if (i.id !== id) return i;
        const q = Math.min(99999, Math.round(quantity) || 0);
        return { ...i, quantity: Math.max(i.minimumQuantity, q) };
      }),
    );
  }, []);

  const remove = useCallback((id: string) => {
    quoteStore.set(quoteStore.getSnapshot().filter((i) => i.id !== id));
  }, []);

  const clear = useCallback(() => quoteStore.set([]), []);
  const openDrawer = useCallback(() => {
    setToast(null);
    setDrawerOpen(true);
  }, []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      count: items.length,
      add,
      setQuantity,
      remove,
      clear,
      drawerOpen,
      openDrawer,
      closeDrawer,
      toast,
      dismissToast,
    }),
    [items, add, setQuantity, remove, clear, drawerOpen, openDrawer, closeDrawer, toast, dismissToast],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}
