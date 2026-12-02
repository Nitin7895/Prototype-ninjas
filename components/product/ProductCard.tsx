"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { de } from "@/content/de";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useQuote } from "@/components/quote/QuoteProvider";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useQuote();
  const href = `/produkt/${product.slug}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow duration-200 hover:shadow-[0_8px_28px_rgb(23_44_61/0.14)]">
      <Link href={href} className="relative block" tabIndex={-1} aria-hidden>
        <ProductImage
          imageKey={product.imageKey}
          colour={product.colours[0].hex}
          photo={product.image}
          label={`${de.a11y.placeholderImage}: ${product.name}`}
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-sm font-bold ${
              product.badge === "Neu" ? "bg-navy text-white" : "bg-amber text-navy"
            }`}
          >
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold leading-snug text-heading">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-base text-muted">{product.shortDescription}</p>
        <p className="mt-4 text-base text-ink">
          <span className="text-muted">{de.card.pricePrefix} </span>
          <strong className="text-lg font-bold">{formatPrice(product.priceFrom)}</strong>
          <span className="text-muted">
            {" "}
            / {product.unit}, {de.card.priceSuffix}
          </span>
        </p>
        <div className="mt-auto pt-5">
          <Button
            variant="navy"
            className="w-full whitespace-nowrap"
            aria-label={de.card.addLabel(product.name)}
            onClick={() =>
              add({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                colour: product.colours[0].name,
                quantity: product.minimumQuantity,
                minimumQuantity: product.minimumQuantity,
                finishing: product.finishingOptions[0],
              })
            }
          >
            <Plus className="h-5 w-5" aria-hidden />
            {de.card.add}
          </Button>
        </div>
      </div>
    </article>
  );
}
