/**
 * Tiny external store for the quote list, persisted in localStorage.
 * Used with useSyncExternalStore so server rendering stays safe and
 * the list is restored on the client after hydration.
 */
import { products } from "@/data/products";

export type QuoteItem = {
  id: string; // productId + colour + finishing
  productId: string;
  slug: string;
  name: string;
  colour: string;
  quantity: number;
  finishing: string;
  /** Smallest allowed quantity for this product. */
  minimumQuantity: number;
};

const KEY = "exadd.quote.v1";
const EMPTY: QuoteItem[] = [];

let state: QuoteItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

type StoredItem = Omit<QuoteItem, "minimumQuantity"> & { minimumQuantity?: number };

const isItem = (v: unknown): v is StoredItem => {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.productId === "string" &&
    typeof o.slug === "string" &&
    typeof o.name === "string" &&
    typeof o.colour === "string" &&
    typeof o.finishing === "string" &&
    typeof o.quantity === "number"
  );
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      // Older saved lists have no minimum: take it from the product data and lift the quantity if needed.
      state = parsed.filter(isItem).map((i) => {
        const min = i.minimumQuantity ?? products.find((p) => p.id === i.productId)?.minimumQuantity ?? 1;
        return { ...i, minimumQuantity: min, quantity: Math.max(min, Math.round(i.quantity)) };
      });
    }
  } catch {
    state = EMPTY;
  }
}

function emit() {
  listeners.forEach((l) => l());
}

export const quoteStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        loaded = false;
        load();
        emit();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): QuoteItem[] {
    load();
    return state;
  },
  getServerSnapshot(): QuoteItem[] {
    return EMPTY;
  },
  set(next: QuoteItem[]) {
    load();
    state = next;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable (private mode): keep the list in memory only */
    }
    emit();
  },
};
