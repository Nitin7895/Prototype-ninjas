import type { ReactNode } from "react";
import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LogoMark } from "@/components/product/LogoMark";
import { ProductImage } from "@/components/product/ProductImage";

/**
 * PLACEHOLDER swatches: small SVG close-ups of each print technique.
 * Replace with photos of real samples later.
 */
function Swatch({ kind }: { kind: number }) {
  const bg: ReactNode[] = [
    // Siebdruck: flat ink on cotton
    <g key="s">
      <rect width={200} height={140} fill="#efe6d4" />
      <path d="M0 0 H200 M0 6 H200" stroke="#e2d6bd" strokeWidth={1} strokeDasharray="2 3" />
      <rect width={200} height={140} fill="url(#weave)" />
      <LogoMark x={100} y={70} s={1.5} color="#172c3d" />
    </g>,
    // Tampondruck: ink on a curved pen barrel
    <g key="t">
      <rect width={200} height={140} fill="#e8edf5" />
      <rect x={-10} y={38} width={220} height={64} rx={32} fill="#ffffff" stroke="#c3cad4" strokeWidth={1.5} />
      <rect x={-10} y={38} width={220} height={64} rx={32} fill="url(#barrel)" />
      <LogoMark x={100} y={70} s={1.05} color="#172c3d" />
    </g>,
    // Gravur: engraved metal
    <g key="g">
      <rect width={200} height={140} fill="url(#metal)" />
      <path d="M0 30 H200 M0 60 H200 M0 90 H200 M0 120 H200" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1} />
      <LogoMark x={101.5} y={71.5} s={1.5} color="#ffffff" opacity={0.85} />
      <LogoMark x={100} y={70} s={1.5} color="#5b6472" />
    </g>,
    // Stick: embroidery on fabric
    <g key="e">
      <rect width={200} height={140} fill="#172c3d" />
      <rect width={200} height={140} fill="url(#weave)" opacity={0.5} />
      <LogoMark x={100} y={70} s={1.5} color="#da8921" mode="stitch" />
    </g>,
  ];
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="weave" width={4} height={4} patternUnits="userSpaceOnUse">
          <path d="M0 0 L4 4 M4 0 L0 4" stroke="#000" strokeOpacity={0.07} strokeWidth={0.8} />
        </pattern>
        <linearGradient id="barrel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6eaf0" />
          <stop offset="0.5" stopColor="#c3cad4" />
          <stop offset="1" stopColor="#dfe4eb" />
        </linearGradient>
      </defs>
      {bg[kind]}
    </svg>
  );
}

export function LogoShowcase() {
  const t = de.logoShowcase;
  return (
    <section aria-labelledby="logo-title" className="bg-mist py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading id="logo-title" title={t.heading}>
            {t.intro}
          </SectionHeading>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
            <figure className="self-start overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <ProductImage
                imageKey="bag"
                colour="#172c3d"
                label={`${de.a11y.placeholderImage}: ${t.productName}`}
                className="!aspect-[4/3]"
              />
              <figcaption className="border-t border-line px-6 py-4">
                <p className="text-lg font-bold text-navy">{t.productName}</p>
                <p className="text-base text-muted">{t.productNote}</p>
              </figcaption>
            </figure>

            <ul className="grid gap-4 sm:grid-cols-2">
              {t.items.map((item, i) => (
                <li key={item.title} className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
                  <div className="aspect-[10/7]">
                    <Swatch kind={i} />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-heading">{item.title}</h3>
                    <p className="mt-1 text-base text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <Button href="/anfrage" variant="secondary">
              {t.cta}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
