import Image from "next/image";
import Link from "next/link";
import { Award, CalendarCheck, UserRound } from "lucide-react";
import { de } from "@/content/de";
import { categoryLabel, getProduct } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Hero: navy / white split with a diagonal orange stripe (echoing the slash in the logo).
 * Product cards sit on the stripe. One markup for all sizes:
 * - from lg: cards are positioned absolutely across the stripe (percentages of the hero)
 * - below lg: navy block with a diagonal edge, cards in a grid overlapping that edge.
 */
const NAVY = "#172c3d";
const ORANGE = "#da8921";

// Positions only apply from lg (left / top in % of the hero).
const CARDS = [
  { slug: "taschenschirm-nordwind", pos: "lg:left-[49%] lg:top-[7%]" },
  { slug: "thermosflasche-thermo-500", pos: "lg:left-[45%] lg:top-[52%]" },
  { slug: "notizbuch-leder-optik-a5", pos: "lg:left-[70%] lg:top-[27%]" },
  { slug: "kugelschreiber-classic-alu", pos: "lg:left-[65%] lg:top-[66%]" },
];

const trustIcons = [CalendarCheck, Award, UserRound];

export function Hero() {
  const h = de.hero;
  const mobileEdge = "polygon(0 0, 100% 0, 100% 86%, 0 100%)";

  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
        <div className="relative lg:min-h-[640px]">
          {/* Below lg: orange edge offset behind the navy block */}
          <div
            aria-hidden
            className="absolute inset-0 translate-y-3 lg:hidden"
            style={{ background: ORANGE, clipPath: mobileEdge }}
          />
          <div aria-hidden className="absolute inset-0 lg:hidden" style={{ background: NAVY, clipPath: mobileEdge }} />
          {/* From lg: navy area, orange stripe */}
          <div
            aria-hidden
            className="absolute inset-0 hidden lg:block"
            style={{ background: NAVY, clipPath: "polygon(0 0, 60% 0, 46% 100%, 0 100%)" }}
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden lg:block"
            style={{ background: ORANGE, clipPath: "polygon(60% 0, 64% 0, 50% 100%, 46% 100%)" }}
          />

          <Container className="relative pb-24 pt-12 sm:pt-14 lg:flex lg:min-h-[640px] lg:items-center lg:py-0">
            <div data-theme="dark" className="lg:max-w-[40%]">
              <h1 id="hero-title" className="text-4xl leading-[1.15] text-white sm:text-5xl lg:text-[3.1rem]">
                {h.title}
              </h1>
              <p className="mt-6 text-lg text-white/90 sm:text-xl">{h.text}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button href="/anfrage" className="sm:min-w-52">
                  {h.primary}
                </Button>
                <Button href="/#produkte" variant="secondaryOnDark" className="sm:min-w-52">
                  {h.secondary}
                </Button>
              </div>
            </div>
          </Container>
        </div>

        {/* Product cards (real photos from ex-add.de, draft) */}
        <div className="relative mx-auto -mt-14 w-full max-w-[1200px] px-5 pb-12 sm:px-8 lg:absolute lg:inset-0 lg:z-10 lg:mx-0 lg:mt-0 lg:max-w-none lg:p-0">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:relative lg:block lg:h-full">
            {CARDS.map(({ slug, pos }) => {
              const p = getProduct(slug);
              if (!p?.image) return null;
              return (
                <li key={slug} className={`lg:absolute lg:w-[17%] ${pos}`}>
                  <Link
                    href={`/produkt/${p.slug}`}
                    className="hero-card relative block aspect-[4/3] overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_40px_rgb(23_44_61/0.28)]"
                  >
                    <span
                      className={`absolute left-3 top-3 z-10 rounded-md px-2.5 py-1 text-sm font-bold ${
                        p.badge === "Angebot" || p.badge === "Neu" ? "bg-amber text-navy" : "bg-navy text-white"
                      }`}
                    >
                      {p.badge ?? categoryLabel(p.category)}
                    </span>
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      loading="eager"
                      sizes="(min-width: 1024px) 245px, (min-width: 640px) 25vw, 50vw"
                      className="absolute inset-0 h-full w-full object-contain p-4 pt-8"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-label={de.trustLine.label} className="bg-white">
        <Container className="pb-2 pt-6">
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {de.trust.map((item, i) => {
              const Icon = trustIcons[i];
              return (
                <li key={item.title} className="flex items-start gap-4 rounded-xl border border-line bg-white p-6 shadow-card">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <p className="text-lg font-bold text-heading">{item.title}</p>
                    <p className="text-base text-muted">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}
