"use client";

import { CheckCircle2 } from "lucide-react";
import { de } from "@/content/de";
import { useQuote } from "./QuoteProvider";

export function Toast() {
  const { toast, openDrawer, drawerOpen } = useQuote();
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
    >
      {toast && !drawerOpen && (
        <div
          key={toast.key}
          className="pointer-events-auto flex max-w-lg items-center gap-3 rounded-xl bg-navy px-5 py-3 text-white shadow-[0_8px_28px_rgb(23_44_61/0.35)]"
          data-theme="dark"
        >
          <CheckCircle2 className="h-6 w-6 shrink-0 text-amber" aria-hidden />
          <span className="text-base font-medium">{toast.message}</span>
          <button
            type="button"
            onClick={openDrawer}
            className="ml-1 shrink-0 rounded-md px-3 py-2 text-base font-bold text-amber underline underline-offset-4 hover:text-white"
          >
            {de.toast.show}
          </button>
        </div>
      )}
    </div>
  );
}
