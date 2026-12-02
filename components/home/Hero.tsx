import Image from "next/image";
import { Award, CalendarCheck, UserRound } from "lucide-react";
import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductImage } from "@/components/product/ProductImage";
import { getProduct } from "@/data/products";

const trustIcons = [CalendarCheck, Award, UserRound];
const HERO_PRODUCTS = ["taschenschirm-nordwind", "thermosflasche-thermo-500"];

export function Hero() {
  const h = de.hero;

  return (
    <section
      aria-labelledby="hero-title"
      data-theme="dark"
      className="bg-navy text-white"
    >
      <Container className="grid items-center gap-12 pb-14 pt-14 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-16 lg:pt-20">
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-amber">
            <span className="h-px w-10 bg-amber" aria-hidden />
            {h.eyebrow}
          </p>
          <h1 id="hero-title" className="text-4xl leading-[1.15] text-white sm:text-5xl">
            {h.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">{h.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/anfrage" className="sm:min-w-52">
              {h.primary}
            </Button>
            <Button href="/#produkte" variant="secondaryOnDark" className="sm:min-w-52">
              {h.secondary}
            </Button>
          </div>
        </div>

        {/* Hero collage: real photos from ex-add.de (draft). */}
        <div className="rounded-xl border border-white/15 bg-white/5 p-3 sm:p-4">
          <div className="grid grid-cols-[1.15fr_1fr] gap-3 sm:gap-4">
            <div className="relative min-h-[18rem] overflow-hidden rounded-xl bg-white/10">
              <Image
                src="/products/hero-praesent-set.webp"
                alt={h.photoAlt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 300px, 45vw"
                className="object-cover"
              />
            </div>
            <ul className="grid gap-3 sm:gap-4">
              {HERO_PRODUCTS.map((slug) => {
                const p = getProduct(slug);
                return p ? (
                  <li key={slug} className="overflow-hidden rounded-xl bg-white">
                    <ProductImage photo={p.image} />
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </Container>

      <Container className="pb-12 md:pb-14">
        <ul className="grid gap-5 rounded-xl border border-white/15 bg-white/5 p-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15 md:p-0">
          {de.trust.map((item, i) => {
            const Icon = trustIcons[i];
            return (
              <li key={item.title} className="flex items-start gap-4 md:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-amber">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="text-lg font-bold text-white">{item.title}</p>
                  <p className="text-base text-white/80">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
