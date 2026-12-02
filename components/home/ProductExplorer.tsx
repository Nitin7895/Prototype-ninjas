"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import {
  BatteryCharging,
  CalendarDays,
  Candy,
  Coffee,
  Gift,
  PenLine,
  Search,
  Shirt,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { de } from "@/content/de";
import { categories, categoryLabel, featuredProducts, products, type CategoryId } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  schreibgeraete: PenLine,
  taschen: ShoppingBag,
  textilien: Shirt,
  "tassen-flaschen": Coffee,
  elektronik: BatteryCharging,
  kalender: CalendarDays,
  suesswaren: Candy,
  praesentpakete: Gift,
};

/** The quick filters (Alle / Angebote / Neuheiten) are plain anchor links driven by the URL hash. */
const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHash = () => window.location.hash;
const getServerHash = () => "";

export function ProductExplorer() {
  const t = de.explorer;
  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const chip = hash === "#angebote" ? "Angebot" : hash === "#neuheiten" ? "Neu" : null;
  const term = query.trim().toLowerCase();
  const searching = term.length > 0 || category !== null;

  let list = featuredProducts;
  if (searching) {
    list = products.filter(
      (p) =>
        (!category || p.category === category) &&
        (!term ||
          [p.name, p.shortDescription, categoryLabel(p.category), ...p.features]
            .join(" ")
            .toLowerCase()
            .includes(term)),
    );
  } else if (chip) {
    list = products.filter((p) => p.badge === chip);
  }

  const scrollToGrid = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gridRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const chipCls = (active: boolean) =>
    `inline-flex min-h-12 items-center rounded-full border-2 px-5 text-base font-semibold ${
      active ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
    }`;

  const heading = searching
    ? [term && t.resultsFor(query.trim()), category && t.resultsIn(categoryLabel(category))].filter(Boolean).join(" · ")
    : t.featuredHeading;

  return (
    <>
      <section id="suche" aria-labelledby="explorer-title" className="bg-mist py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading id="explorer-title" title={t.heading} />
            <form role="search" onSubmit={(e) => { e.preventDefault(); scrollToGrid(); }} className="mt-8">
              <label htmlFor="produktsuche" className="sr-only">
                {t.searchLabel}
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-muted" aria-hidden />
                  <input
                    id="produktsuche"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    autoComplete="off"
                    className="h-16 w-full rounded-xl border-2 border-line bg-white pl-14 pr-4 text-lg text-ink shadow-card placeholder:text-muted focus:border-navy"
                  />
                </div>
                <Button type="submit" className="h-16 sm:min-w-44">
                  <Search className="h-5 w-5" aria-hidden />
                  {t.searchButton}
                </Button>
              </div>
            </form>

            <h3 className="mb-4 mt-10 text-lg font-bold text-heading">{t.categoriesHeading}</h3>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {categories.map((c) => {
                const Icon = CATEGORY_ICONS[c.id];
                const active = category === c.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setCategory(active ? null : c.id);
                        if (!active) setTimeout(scrollToGrid, 0);
                      }}
                      className={`group flex min-h-36 w-full flex-col items-center justify-center gap-3 rounded-xl border-2 px-3 py-5 text-center text-base font-bold transition-colors duration-200 ${
                        active
                          ? "border-navy bg-navy text-white"
                          : "border-line bg-white text-heading shadow-card hover:border-amber"
                      }`}
                    >
                      <span
                        className={`flex h-16 w-16 items-center justify-center rounded-full transition-colors duration-200 ${
                          active ? "bg-white/10" : "bg-navy-50 group-hover:bg-amber/15"
                        }`}
                      >
                        <Icon className={`h-9 w-9 ${active ? "text-amber" : "text-navy"}`} strokeWidth={1.6} aria-hidden />
                      </span>
                      {c.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section id="produkte" aria-labelledby="grid-title" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div id="angebote" className="scroll-mt-24" />
          <div id="neuheiten" className="scroll-mt-24" />
          <div ref={gridRef} className="scroll-mt-24">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <SectionHeading id="grid-title" title={heading}>
                  {searching ? t.resultsCount(list.length) : t.featuredText}
                </SectionHeading>
                {searching ? (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setQuery("");
                      setCategory(null);
                    }}
                  >
                    {t.reset}
                  </Button>
                ) : (
                  <nav aria-label={t.filterLabel} className="flex flex-wrap gap-2">
                    <a href="#produkte" className={chipCls(!chip)} aria-current={!chip ? "true" : undefined}>
                      {t.filterAll}
                    </a>
                    <a href="#angebote" className={chipCls(chip === "Angebot")} aria-current={chip === "Angebot" ? "true" : undefined}>
                      {t.filterOffers}
                    </a>
                    <a href="#neuheiten" className={chipCls(chip === "Neu")} aria-current={chip === "Neu" ? "true" : undefined}>
                      {t.filterNew}
                    </a>
                  </nav>
                )}
              </div>
            </Reveal>

            {list.length === 0 ? (
              <div className="mt-10 rounded-xl border border-line bg-mist p-10 text-center">
                <p className="text-xl font-bold text-navy">{t.noResultsTitle}</p>
                <p className="mx-auto mt-2 max-w-md text-base text-muted">{t.noResultsText}</p>
              </div>
            ) : (
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((p) => (
                  <li key={p.id}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
