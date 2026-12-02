"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Check, ChevronRight, Phone, Plus } from "lucide-react";
import { de } from "@/content/de";
import { categoryLabel, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useQuote } from "@/components/quote/QuoteProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductImage } from "./ProductImage";

type TabId = "description" | "specs" | "delivery";
const TABS: TabId[] = ["description", "specs", "delivery"];

export function ProductDetail({ product }: { product: Product }) {
  const t = de.product;
  const { add } = useQuote();
  const uid = useId();
  const [colourIdx, setColourIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(String(product.minimumQuantity));
  const [finishing, setFinishing] = useState(product.finishingOptions[0]);
  const [tab, setTab] = useState<TabId>("description");
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({ description: null, specs: null, delivery: null });

  const colour = product.colours[colourIdx];

  /** Whole numbers only; anything below the minimum snaps up to it. */
  const snapQuantity = () => {
    const n = Math.round(Number(quantity));
    const q = Number.isFinite(n) ? Math.max(product.minimumQuantity, n) : product.minimumQuantity;
    setQuantity(String(q));
    return q;
  };

  const onAdd = () => {
    const q = snapQuantity();
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      colour: colour.name,
      quantity: q,
      minimumQuantity: product.minimumQuantity,
      finishing,
    });
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = TABS[(i + delta + TABS.length) % TABS.length];
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const field = "h-12 w-full rounded-lg border-2 border-line bg-white px-4 text-lg text-ink focus:border-navy";

  return (
    <Container className="py-8 md:py-12">
      <nav aria-label={de.a11y.breadcrumb} className="mb-8">
        <ol className="flex flex-wrap items-center gap-1 text-base text-muted">
          <li>
            <Link href="/" className="rounded px-1 py-2 hover:text-navy hover:underline">
              {t.breadcrumbHome}
            </Link>
          </li>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <li>
            <Link href="/#produkte" className="rounded px-1 py-2 hover:text-navy hover:underline">
              {categoryLabel(product.category)}
            </Link>
          </li>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <li aria-current="page" className="px-1 font-semibold text-navy">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery (placeholder illustrations) */}
        <div>
          <div className="overflow-hidden rounded-2xl border border-line shadow-card">
            <ProductImage
              imageKey={product.imageKey}
              colour={colour.hex}
              photo={product.image}
              priority
              variant={imageIdx}
              label={`${de.a11y.placeholderImage}: ${product.name}, ${colour.name}`}
              className="!aspect-[5/4]"
            />
          </div>
          <ul className={`mt-4 grid grid-cols-4 gap-3 ${product.image ? "hidden" : ""}`}>
            {[0, 1, 2, 3].map((i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setImageIdx(i)}
                  aria-label={t.imageLabel(i + 1)}
                  aria-pressed={imageIdx === i}
                  className={`block w-full overflow-hidden rounded-lg border-2 ${
                    imageIdx === i ? "border-navy" : "border-line hover:border-navy/50"
                  }`}
                >
                  <ProductImage
                    imageKey={product.imageKey}
                    colour={colour.hex}
                    variant={i}
                    label={`${de.a11y.placeholderImage}: ${t.imageLabel(i + 1)}`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Buying panel */}
        <div>
          {product.badge && (
            <span
              className={`mb-3 inline-block rounded-md px-2.5 py-1 text-sm font-bold ${
                product.badge === "Neu" ? "bg-navy text-white" : "bg-amber text-navy"
              }`}
            >
              {product.badge}
            </span>
          )}
          <h1 className="text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-[2.6rem]">{product.name}</h1>
          <p className="mt-2 text-base text-muted">
            {t.articleNumber}: {product.articleNumber}
          </p>
          <p className="mt-5 text-lg text-ink">{product.shortDescription}</p>

          <h2 className="sr-only">{t.featuresHeading}</h2>
          <ul className="mt-5 space-y-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-base text-ink">
                <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-6 rounded-2xl border border-line bg-mist p-6">
            <fieldset>
              <legend className="mb-3 text-base font-bold text-navy">
                {t.colour}: <span className="font-semibold text-ink">{colour.name}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {product.colours.map((c, i) => (
                  <label key={c.name} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name={`${uid}-colour`}
                      checked={colourIdx === i}
                      onChange={() => setColourIdx(i)}
                      className="peer sr-only"
                    />
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-line peer-checked:border-navy peer-checked:ring-2 peer-checked:ring-navy peer-checked:ring-offset-2 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-navy"
                      style={{ backgroundColor: c.hex }}
                    >
                      <span className="sr-only">{c.name}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-qty`} className="mb-2 block text-base font-bold text-navy">
                  {t.quantity}
                </label>
                <input
                  id={`${uid}-qty`}
                  type="number"
                  inputMode="numeric"
                  min={product.minimumQuantity}
                  value={quantity}
                  step={1}
                  onChange={(e) => setQuantity(e.target.value.replace(/\D/g, ""))}
                  onBlur={snapQuantity}
                  aria-describedby={`${uid}-qty-hint`}
                  className={field}
                />
                <p id={`${uid}-qty-hint`} className="mt-1.5 text-sm text-muted">
                  {t.quantityHint(product.minimumQuantity)}
                </p>
              </div>
              <div>
                <label htmlFor={`${uid}-fin`} className="mb-2 block text-base font-bold text-navy">
                  {t.finishing}
                </label>
                <select
                  id={`${uid}-fin`}
                  value={finishing}
                  onChange={(e) => setFinishing(e.target.value)}
                  className={field}
                >
                  {product.finishingOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl border border-navy/20 bg-white p-5">
              <p className="text-sm font-bold uppercase tracking-wider text-navy/80">{t.priceTitle}</p>
              <p className="mt-1 text-2xl font-extrabold text-navy">
                {t.priceLine(formatPrice(product.priceFrom))}
              </p>
              <p className="mt-2 text-sm text-muted">{t.priceNote}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button className="flex-1" onClick={onAdd}>
                <Plus className="h-5 w-5" aria-hidden />
                {t.add}
              </Button>
              <Button variant="secondary" href={`/anfrage?rueckruf=${product.slug}`}>
                <Phone className="h-5 w-5" aria-hidden />
                {t.callback}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14 md:mt-20">
        <div role="tablist" aria-label={product.name} className="flex flex-wrap gap-1 border-b-2 border-line">
          {TABS.map((id, i) => (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              role="tab"
              type="button"
              id={`${uid}-tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`${uid}-panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`-mb-0.5 min-h-12 rounded-t-lg border-b-4 px-5 text-base font-bold ${
                tab === id ? "border-amber text-navy" : "border-transparent text-muted hover:text-navy"
              }`}
            >
              {t.tabs[id]}
            </button>
          ))}
        </div>
        {TABS.map((id) => (
          <div
            key={id}
            role="tabpanel"
            id={`${uid}-panel-${id}`}
            aria-labelledby={`${uid}-tab-${id}`}
            hidden={tab !== id}
            className="max-w-3xl py-8"
          >
            {id === "description" && <p className="text-lg text-ink">{product.description}</p>}
            {id === "specs" && (
              <dl className="divide-y divide-line rounded-xl border border-line">
                {(["size", "material", "printArea"] as const).map((k) => (
                  <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[12rem_1fr]">
                    <dt className="font-bold text-navy">{t.specLabels[k]}</dt>
                    <dd className="text-ink">{product.specs[k]}</dd>
                  </div>
                ))}
              </dl>
            )}
            {id === "delivery" && (
              <ul className="space-y-3">
                {t.delivery.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-lg text-ink">
                    <Check className="mt-1.5 h-5 w-5 shrink-0 text-success" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Container>
  );
}
