"use client";

import { useEffect, useRef } from "react";
import { ClipboardList, X } from "lucide-react";
import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { QuoteItemRow } from "./QuoteItemRow";
import { useQuote } from "./QuoteProvider";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function QuoteDrawer() {
  const { items, drawerOpen, closeDrawer, clear } = useQuote();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const t = de.drawer;

  // Focus management, Esc to close, focus trap, scroll lock.
  useEffect(() => {
    if (!drawerOpen) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus?.();
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-[visibility] duration-0 ${drawerOpen ? "visible" : "invisible delay-300"}`}
      inert={!drawerOpen}
    >
      <div
        className={`absolute inset-0 bg-navy-900/50 transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
        onClick={closeDrawer}
        aria-hidden
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-drawer-title"
        data-theme="light"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-mist shadow-drawer transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-4">
          <h2 id="quote-drawer-title" className="flex items-center gap-2 font-sans text-xl font-bold text-heading">
            <ClipboardList className="h-6 w-6" aria-hidden />
            {t.title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeDrawer}
            aria-label={t.close}
            className="flex h-12 w-12 items-center justify-center rounded-lg text-navy hover:bg-navy-50"
          >
            <X className="h-6 w-6" aria-hidden />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-100 text-navy">
              <ClipboardList className="h-8 w-8" aria-hidden />
            </span>
            <p className="mt-5 text-xl font-bold text-navy">{t.empty}</p>
            <p className="mt-2 text-base text-muted">{t.emptyText}</p>
            <Button href="/#produkte" className="mt-6" onClick={closeDrawer}>
              {t.browse}
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
              {items.map((item) => (
                <QuoteItemRow key={item.id} item={item} />
              ))}
            </ul>
            <div className="border-t border-line bg-white px-5 py-4">
              <p className="mb-3 text-sm text-muted">{t.note}</p>
              <Button href="/anfrage" className="w-full" onClick={closeDrawer}>
                {t.proceed}
              </Button>
              <button
                type="button"
                onClick={clear}
                className="mt-2 flex min-h-12 w-full items-center justify-center rounded-lg text-base font-semibold text-muted underline underline-offset-4 hover:text-heading"
              >
                {t.clear}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
