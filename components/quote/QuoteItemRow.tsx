"use client";

import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { de } from "@/content/de";
import type { QuoteItem } from "@/lib/quote-store";
import { useQuote } from "./QuoteProvider";

const stepBtn =
  "flex h-12 w-12 items-center justify-center text-navy transition-colors hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40";

export function QuoteItemRow({ item }: { item: QuoteItem }) {
  const { setQuantity, remove } = useQuote();
  const t = de.drawer;
  // While typing, keep the raw text; it snaps to a valid whole number on blur or Enter.
  const [draft, setDraft] = useState<string | null>(null);
  const atMinimum = item.quantity <= item.minimumQuantity;

  const commit = () => {
    if (draft !== null) {
      const n = Math.round(Number(draft));
      setQuantity(item.id, Number.isFinite(n) ? n : item.minimumQuantity);
      setDraft(null);
    }
  };

  return (
    <li className="rounded-xl border border-line bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-lg font-bold leading-snug text-heading">{item.name}</p>
          <p className="mt-1 text-base text-muted">
            {t.colour}: {item.colour} · {t.finishing}: {item.finishing}
          </p>
        </div>
        <button
          type="button"
          onClick={() => remove(item.id)}
          aria-label={t.removeLabel(item.name)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-navy-50 hover:text-heading"
        >
          <Trash2 className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-base font-semibold text-ink" aria-hidden>
          {t.quantity}
        </span>
        <div className="flex items-center rounded-lg border-2 border-navy/30">
          <button
            type="button"
            className={`${stepBtn} rounded-l-md`}
            onClick={() => {
              setDraft(null);
              setQuantity(item.id, item.quantity - 1);
            }}
            disabled={atMinimum}
            aria-label={t.decrease(item.name)}
          >
            <Minus className="h-5 w-5" aria-hidden />
          </button>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={draft ?? String(item.quantity)}
            onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), commit())}
            aria-label={t.quantityOf(item.name)}
            aria-describedby={`min-${item.id}`}
            className="h-12 w-24 border-x-2 border-navy/30 bg-white text-center text-lg font-semibold text-ink"
          />
          <button
            type="button"
            className={`${stepBtn} rounded-r-md`}
            onClick={() => {
              setDraft(null);
              setQuantity(item.id, item.quantity + 1);
            }}
            aria-label={t.increase(item.name)}
          >
            <Plus className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
      <p id={`min-${item.id}`} className="mt-2 text-sm text-muted">
        {t.minimumHint(item.minimumQuantity)}
      </p>
    </li>
  );
}
