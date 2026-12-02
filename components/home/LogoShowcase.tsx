import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { de } from "@/content/de";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LogoMark } from "@/components/product/LogoMark";

/**
 * Flat illustrations of the four finishing methods (brand colours only, neutral "LOGO" placeholder).
 * Same canvas (400 × 300, shown at 4:3), same style, subject centred.
 */
const NAVY = "#172c3d";
const ORANGE = "#da8921";
const GREY_LINE = "#b4bfcc";
const GREY_FILL = "#e3e8ee";

const SCALE = [1.2, 1.15, 1.1, 1.2];

function Illustration({ kind }: { kind: number }) {
  const art = [
    // Siebdruck: T-shirt with a flat print
    <g key="siebdruck">
      <path
        d="M135 66 L92 92 L62 140 L97 160 L114 134 L114 242 L286 242 L286 134 L303 160 L338 140 L308 92 L265 66 Q200 98 135 66 Z"
        fill="#ffffff"
        stroke={GREY_LINE}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path d="M135 66 Q200 98 265 66" fill="none" stroke={GREY_LINE} strokeWidth={3} />
      <LogoMark x={200} y={158} s={1.05} color={NAVY} />
      <rect x={158} y={184} width={84} height={5} rx={2.5} fill={ORANGE} />
    </g>,
    // Tampondruck: ballpoint pen with a printed logo
    <g key="tampondruck">
      <rect x={68} y={134} width={216} height={32} rx={16} fill="#ffffff" stroke={GREY_LINE} strokeWidth={3} />
      <rect x={52} y={140} width={22} height={20} rx={6} fill={NAVY} />
      <path d="M282 134 L346 150 L282 166 Z" fill={NAVY} />
      <rect x={112} y={120} width={78} height={9} rx={4.5} fill={ORANGE} />
      <LogoMark x={176} y={151} s={0.74} color={NAVY} />
    </g>,
    // Gravur: engraved metal bottle
    <g key="gravur">
      <rect x={168} y={44} width={64} height={38} rx={9} fill={NAVY} />
      <rect x={152} y={76} width={96} height={178} rx={26} fill={GREY_FILL} stroke={GREY_LINE} strokeWidth={3} />
      <rect x={164} y={98} width={9} height={130} rx={4.5} fill="#ffffff" opacity={0.85} />
      <LogoMark x={204} y={158} s={0.8} color={NAVY} opacity={0.85} />
      <rect x={174} y={182} width={52} height={4} rx={2} fill={ORANGE} />
    </g>,
    // Stick: embroidered cap
    <g key="stick">
      <path d="M92 192 Q200 170 308 192 Q334 232 200 240 Q66 232 92 192 Z" fill={NAVY} />
      <path d="M112 194 Q106 80 200 74 Q294 80 288 194 Q200 212 112 194 Z" fill={NAVY} />
      <path d="M112 194 Q200 212 288 194" fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.5} />
      <circle cx={200} cy={76} r={7} fill={ORANGE} />
      <LogoMark x={200} y={142} s={0.85} color={ORANGE} mode="stitch" />
    </g>,
  ];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden>
      <rect width={400} height={300} fill="#f5f7fa" />
      <g transform={`translate(200 150) scale(${SCALE[kind]}) translate(-200 -150)`}>{art[kind]}</g>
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

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.items.map((item, i) => (
              <li key={item.title} className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
                <div role="img" aria-label={item.alt} className="aspect-[4/3] border-b border-line">
                  <Illustration kind={i} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 text-base text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-10">
            <Link
              href="/anfrage"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg px-1 text-lg font-semibold text-navy underline underline-offset-4 hover:bg-navy-50"
            >
              {t.cta}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
