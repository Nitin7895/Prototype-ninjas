import Image from "next/image";
import { de } from "@/content/de";
import type { ProductPhoto } from "@/data/products";

/**
 * Product photo in a fixed 4:3 box (no layout shift while loading).
 * Photos come from ex-add.de (draft). A product without a photo is not shown on the site:
 * see `productsAwaitingPhotos` in data/products.ts. The neutral box below is only a safety net.
 */
export function ProductImage({
  photo,
  className = "",
  priority = false,
}: {
  photo?: ProductPhoto;
  className?: string;
  /** Load eagerly (main image above the fold). */
  priority?: boolean;
}) {
  if (!photo) {
    return (
      <div
        role="img"
        aria-label={de.a11y.imageMissing}
        className={`flex aspect-[4/3] items-center justify-center bg-mist text-base text-muted ${className}`}
      >
        {de.a11y.imageMissing}
      </div>
    );
  }
  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-white ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}
