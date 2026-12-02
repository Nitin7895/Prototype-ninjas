import Image from "next/image";
import type { ReactNode } from "react";
import { useId } from "react";
import type { ImageKey, ProductPhoto } from "@/data/products";
import { readableOn, shade } from "@/lib/format";
import { LogoMark } from "./LogoMark";

/**
 * PLACEHOLDER ARTWORK: studio-style SVG product mockups in one shared look
 * (gradient shading, soft floor shadow, reflection, a printed "LOGO" placeholder).
 * Replace with real product photos (e.g. next/image) once available.
 */

export type ArtProps = {
  c: string; // product colour
  d: string; // darker tone
  l: string; // lighter tone
  fg: string; // readable logo colour on c
  edge: string; // outline
  sheen: string; // url(#...) horizontal light-to-shadow overlay
  g: string; // horizontal body gradient (cylinders, boxes)
  gy: string; // vertical body gradient (pens, bars)
  gloss: string; // white fade for highlights
  weave: string; // fabric texture pattern
  metal: string; // brushed metal gradient
};

type Art = { focus: [number, number]; render: (p: ArtProps) => ReactNode };

const METAL_EDGE = "#8b95a5";
const GREY = "#5b6472";

const ART: Record<ImageKey, Art> = {
  umbrella: {
    focus: [200, 112],
    render: ({ c, d, l, fg, edge, gloss, metal }) => (
      <g>
        <rect x={198} y={158} width={4.5} height={96} rx={2} fill={metal} stroke={METAL_EDGE} strokeWidth={0.6} />
        <path d="M200 254 Q200 277 225 275 Q245 273 245 256" fill="none" stroke="#3b2a22" strokeWidth={10} strokeLinecap="round" />
        <path d="M200 254 Q200 277 225 275 Q245 273 245 256" fill="none" stroke="#7a5a48" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
        <path d="M200 38 L200 54" stroke={METAL_EDGE} strokeWidth={4.5} strokeLinecap="round" />
        <path
          d="M60 160 Q62 70 200 52 Q338 70 340 160 Q305 134 270 160 Q235 134 200 160 Q165 134 130 160 Q95 134 60 160 Z"
          fill={c}
          stroke={edge}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        <path d="M200 52 L130 160 Q165 134 200 160 Z" fill={d} opacity={0.4} />
        <path d="M200 52 L270 160 Q305 134 340 160 Q338 70 200 52 Z" fill={d} opacity={0.4} />
        <path d="M200 52 L60 160 Q62 70 200 52 Z" fill={l} opacity={0.35} />
        <g stroke={d} strokeWidth={1.2} opacity={0.55}>
          <path d="M200 52 L130 160M200 52 L270 160M200 52 L60 160M200 52 L340 160M200 52 L200 160" />
        </g>
        <path d="M64 150 Q70 84 196 56 Q120 90 96 150 Z" fill={gloss} opacity={0.55} />
        <LogoMark x={200} y={112} s={0.62} color={fg} />
      </g>
    ),
  },
  pen: {
    focus: [177, 159],
    render: ({ d, fg, edge, gy, gloss, metal }) => (
      <g transform="rotate(-22 200 150)">
        <rect x={52} y={142} width={16} height={16} rx={4} fill={d} />
        <rect x={64} y={136} width={226} height={28} rx={14} fill={gy} stroke={edge} strokeWidth={1.2} />
        <rect x={74} y={139} width={206} height={5} rx={2.5} fill="#fff" opacity={0.55} />
        <rect x={64} y={136} width={226} height={28} rx={14} fill={gloss} opacity={0.4} />
        <path d="M288 138 Q322 142 348 150 Q322 158 288 162 Z" fill={metal} stroke={METAL_EDGE} strokeWidth={1.2} />
        <rect x={266} y={136} width={24} height={28} fill={metal} opacity={0.9} stroke={METAL_EDGE} strokeWidth={0.8} />
        <rect x={98} y={126} width={80} height={9} rx={4.5} fill={metal} stroke={METAL_EDGE} strokeWidth={1} />
        <LogoMark x={190} y={151} s={0.74} color={fg} />
        <rect x={64} y={154} width={226} height={6} rx={3} fill="#000" opacity={0.1} />
      </g>
    ),
  },
  bag: {
    focus: [200, 198],
    render: ({ c, d, fg, edge, sheen, weave }) => (
      <g>
        <path d="M150 114 C148 54 252 54 250 114" fill="none" stroke={shade(c, -0.25)} strokeWidth={9} strokeLinecap="round" />
        <path d="M130 116 C128 28 272 28 270 116" fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" />
        <path d="M130 116 C128 28 272 28 270 116" fill="none" stroke={edge} strokeWidth={1} strokeLinecap="round" opacity={0.6} />
        <rect x={92} y={108} width={216} height={166} rx={4} fill={c} stroke={edge} strokeWidth={1.2} />
        <rect x={92} y={108} width={216} height={166} rx={4} fill={weave} />
        <rect x={92} y={108} width={216} height={166} rx={4} fill={sheen} />
        <path d="M120 130 Q150 200 128 272 M280 130 Q262 190 286 272" fill="none" stroke={d} strokeWidth={10} opacity={0.07} strokeLinecap="round" />
        <rect x={92} y={108} width={216} height={14} rx={3} fill={d} opacity={0.25} />
        <path d="M95 128 H305" stroke={edge} strokeWidth={1} strokeDasharray="4 3" opacity={0.7} />
        <LogoMark x={200} y={196} s={1.45} color={fg} />
      </g>
    ),
  },
  bottle: {
    focus: [200, 175],
    render: ({ d, fg, edge, g, gloss, metal }) => (
      <g>
        <rect x={170} y={44} width={60} height={38} rx={9} fill={d} stroke={edge} strokeWidth={1} />
        <path d="M178 50 V80 M186 50 V80 M194 50 V80 M202 50 V80 M210 50 V80 M218 50 V80" stroke="#000" strokeWidth={1} opacity={0.18} />
        <rect x={163} y={78} width={74} height={14} rx={4} fill={metal} stroke={METAL_EDGE} strokeWidth={1} />
        <rect x={152} y={88} width={96} height={182} rx={26} fill={g} stroke={edge} strokeWidth={1.2} />
        <rect x={162} y={104} width={9} height={150} rx={4.5} fill="#fff" opacity={0.4} />
        <rect x={152} y={88} width={96} height={182} rx={26} fill={gloss} opacity={0.25} />
        <rect x={152} y={240} width={96} height={5} fill="#000" opacity={0.12} />
        <LogoMark x={204} y={172} s={0.8} color={fg} />
      </g>
    ),
  },
  notebook: {
    focus: [196, 120],
    render: ({ c, d, edge, weave, sheen }) => (
      <g>
        <rect x={120} y={46} width={170} height={222} rx={8} fill="#ffffff" stroke="#cfd6e0" strokeWidth={1.2} />
        <path d="M124 262 H288M124 258 H288M124 254 H288" stroke="#cfd6e0" strokeWidth={0.8} />
        <rect x={112} y={38} width={172} height={222} rx={8} fill={c} stroke={edge} strokeWidth={1.2} />
        <rect x={112} y={38} width={172} height={222} rx={8} fill={weave} />
        <rect x={112} y={38} width={172} height={222} rx={8} fill={sheen} />
        <rect x={112} y={38} width={20} height={222} rx={8} fill={d} opacity={0.55} />
        <path d="M132 40 V258" stroke="#fff" strokeWidth={1} opacity={0.18} />
        <rect x={258} y={38} width={9} height={222} fill={d} opacity={0.85} />
        <path d="M236 260 V284 L242 278 L248 284 V260" fill="#da8921" />
        <rect x={146} y={88} width={104} height={58} rx={5} fill="#ffffff" opacity={0.97} stroke="#e1e6ee" strokeWidth={1} />
        <LogoMark x={198} y={117} s={0.9} color="#172c3d" />
        <path d="M146 176 H250M146 190 H228" stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" opacity={0.3} />
      </g>
    ),
  },
  polo: {
    focus: [246, 130],
    render: ({ c, d, l, fg, edge, sheen, weave }) => {
      const body =
        "M140 60 L98 80 L48 132 L86 162 L110 142 L110 256 L290 256 L290 142 L314 162 L352 132 L302 80 L260 60 Q200 88 140 60 Z";
      return (
        <g>
          <path d={body} fill={c} stroke={edge} strokeWidth={1.2} strokeLinejoin="round" />
          <path d={body} fill={weave} />
          <path d={body} fill={sheen} />
          <path d="M122 150 Q150 190 126 250 M278 150 Q250 195 276 250 M170 180 Q190 215 172 254" fill="none" stroke={d} strokeWidth={9} opacity={0.08} strokeLinecap="round" />
          <path d="M98 80 L48 132 L86 162 L104 146" fill="none" stroke={d} strokeWidth={1.2} opacity={0.5} />
          <path d="M140 60 L176 74 L200 104 L182 112 L150 88 Z" fill={l} stroke={edge} strokeWidth={1} strokeLinejoin="round" />
          <path d="M260 60 L224 74 L200 104 L218 112 L250 88 Z" fill={l} stroke={edge} strokeWidth={1} strokeLinejoin="round" />
          <path d="M200 104 V158" stroke={d} strokeWidth={2} />
          <circle cx={200} cy={122} r={3.2} fill={d} stroke={edge} strokeWidth={0.6} />
          <circle cx={200} cy={142} r={3.2} fill={d} stroke={edge} strokeWidth={0.6} />
          <path d="M110 246 H290" stroke={d} strokeWidth={1.2} opacity={0.4} />
          <LogoMark x={246} y={128} s={0.5} color={fg} />
        </g>
      );
    },
  },
  usb: {
    focus: [206, 150],
    render: ({ fg, edge, gy, gloss, metal }) => (
      <g transform="rotate(-10 200 150)">
        <rect x={266} y={124} width={76} height={52} rx={4} fill={metal} stroke={METAL_EDGE} strokeWidth={1.2} />
        <rect x={316} y={135} width={14} height={8} rx={1.5} fill={GREY} />
        <rect x={316} y={157} width={14} height={8} rx={1.5} fill={GREY} />
        <rect x={104} y={106} width={176} height={88} rx={16} fill={gy} stroke={edge} strokeWidth={1.2} />
        <rect x={112} y={110} width={160} height={6} rx={3} fill="#fff" opacity={0.45} />
        <rect x={104} y={106} width={176} height={88} rx={16} fill={gloss} opacity={0.3} />
        <circle cx={128} cy={150} r={9} fill="#ffffff" stroke={edge} strokeWidth={1.2} />
        <circle cx={128} cy={150} r={9} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={3} />
        <LogoMark x={208} y={150} s={0.8} color={fg} />
      </g>
    ),
  },
  powerbank: {
    focus: [200, 165],
    render: ({ d, l, fg, edge, g, gloss }) => (
      <g>
        <path d="M200 250 C204 282 300 290 336 252" fill="none" stroke="#e6eaf1" strokeWidth={7} strokeLinecap="round" />
        <path d="M200 250 C204 282 300 290 336 252" fill="none" stroke={METAL_EDGE} strokeWidth={1} opacity={0.4} />
        <rect x={112} y={60} width={176} height={192} rx={22} fill={g} stroke={edge} strokeWidth={1.2} />
        <rect x={124} y={66} width={152} height={7} rx={3.5} fill="#fff" opacity={0.4} />
        <rect x={112} y={60} width={176} height={192} rx={22} fill={gloss} opacity={0.22} />
        {[158, 184, 210, 236].map((x, i) => (
          <circle key={x} cx={x} cy={96} r={5} fill={i < 3 ? "#da8921" : l} stroke={d} strokeWidth={0.8} />
        ))}
        <rect x={176} y={244} width={48} height={8} rx={3} fill={d} opacity={0.75} />
        <LogoMark x={200} y={165} s={1.05} color={fg} />
      </g>
    ),
  },
  mug: {
    focus: [190, 172],
    render: ({ d, fg, edge, g, gloss }) => (
      <g>
        <path d="M260 128 C318 124 316 204 252 200" fill="none" stroke={d} strokeWidth={15} strokeLinecap="round" />
        <path d="M260 128 C318 124 316 204 252 200" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.25} />
        <path d="M120 100 H260 V216 Q260 238 238 238 H142 Q120 238 120 216 Z" fill={g} stroke={edge} strokeWidth={1.2} />
        <rect x={132} y={112} width={9} height={108} rx={4.5} fill="#fff" opacity={0.4} />
        <path d="M120 100 H260 V216 Q260 238 238 238 H142 Q120 238 120 216 Z" fill={gloss} opacity={0.2} />
        <ellipse cx={190} cy={100} rx={70} ry={10} fill="#ffffff" stroke={edge} strokeWidth={1.2} />
        <ellipse cx={190} cy={102} rx={62} ry={7} fill="#4a2c1d" />
        <LogoMark x={192} y={176} s={0.95} color={fg} />
      </g>
    ),
  },
  calendar: {
    focus: [200, 88],
    render: ({ c, fg, g }) => (
      <g>
        <rect x={102} y={36} width={196} height={240} rx={6} fill="#ffffff" stroke="#cfd6e0" strokeWidth={1.2} />
        <rect x={102} y={36} width={196} height={96} rx={6} fill={g} />
        <rect x={102} y={120} width={196} height={12} fill={c} />
        <LogoMark x={200} y={86} s={1.05} color={fg} />
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 7 }).map((__, k) => (
            <rect key={`${r}-${k}`} x={116 + k * 24} y={148 + r * 24} width={18} height={15} rx={3} fill={r === 1 && k === 3 ? "#da8921" : "#e4e9f1"} />
          )),
        )}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i}>
            <circle cx={124 + i * 22} cy={36} r={5} fill="#c3cad4" stroke={GREY} strokeWidth={1} />
            <circle cx={124 + i * 22} cy={36} r={1.8} fill="#fff" />
          </g>
        ))}
      </g>
    ),
  },
  giftset: {
    focus: [142, 205],
    render: ({ d, fg, edge, g, gloss }) => (
      <g>
        <rect x={100} y={140} width={200} height={128} rx={6} fill={g} stroke={edge} strokeWidth={1.2} />
        <rect x={100} y={140} width={200} height={128} rx={6} fill={gloss} opacity={0.2} />
        <rect x={90} y={110} width={220} height={40} rx={6} fill={d} stroke={edge} strokeWidth={1.2} />
        <rect x={90} y={110} width={220} height={8} rx={4} fill="#fff" opacity={0.2} />
        <rect x={184} y={110} width={32} height={158} fill="#da8921" />
        <rect x={184} y={110} width={8} height={158} fill="#fff" opacity={0.25} />
        <ellipse cx={176} cy={100} rx={24} ry={13} fill="#da8921" stroke="#c9700f" strokeWidth={1} transform="rotate(-18 176 100)" />
        <ellipse cx={224} cy={100} rx={24} ry={13} fill="#da8921" stroke="#c9700f" strokeWidth={1} transform="rotate(18 224 100)" />
        <circle cx={200} cy={104} r={9} fill="#f29c3f" stroke="#c9700f" strokeWidth={1} />
        <LogoMark x={142} y={206} s={0.74} color={fg} />
      </g>
    ),
  },
  board: {
    focus: [218, 156],
    render: ({ c, d, edge, g }) => (
      <g>
        <rect x={70} y={92} width={260} height={130} rx={30} fill={g} stroke={edge} strokeWidth={1.2} />
        <g fill="none" stroke={d} strokeWidth={1.4} opacity={0.35} strokeLinecap="round">
          <path d="M140 104 C200 112 260 98 316 108" />
          <path d="M132 188 C200 180 270 196 318 186" />
          <path d="M150 146 C210 138 270 152 310 142" />
          <path d="M120 126 C190 120 250 130 300 122" />
          <path d="M126 168 C190 162 260 172 312 164" />
        </g>
        <circle cx={106} cy={157} r={10} fill="#e8edf5" stroke={edge} strokeWidth={1.2} />
        <LogoMark x={220} y={157} s={1.1} color={shade(c, -0.55)} opacity={0.85} />
      </g>
    ),
  },
  sweets: {
    focus: [200, 164],
    render: ({ c, d, edge, gy }) => (
      <g>
        <g transform="rotate(-8 200 150)">
          <rect x={120} y={84} width={160} height={104} rx={6} fill={shade(c, 0.18)} stroke={edge} strokeWidth={1} />
        </g>
        <rect x={104} y={114} width={196} height={104} rx={6} fill={gy} stroke={edge} strokeWidth={1.2} />
        <path d="M153 114 V218M202 114 V218M251 114 V218M104 148 H300M104 182 H300" stroke={d} strokeWidth={1.4} opacity={0.7} />
        <rect x={150} y={108} width={100} height={116} rx={4} fill="#f5ead4" stroke="#d9c9a8" strokeWidth={1} />
        <LogoMark x={200} y={166} s={0.92} color="#172c3d" />
      </g>
    ),
  },
  cap: {
    focus: [200, 138],
    render: ({ d, fg, edge, g, gloss, weave }) => (
      <g>
        <path d="M92 196 Q200 172 308 196 Q334 232 200 240 Q66 232 92 196 Z" fill={d} stroke={edge} strokeWidth={1.2} />
        <path d="M112 196 Q106 82 200 76 Q294 82 288 196 Q200 212 112 196 Z" fill={g} stroke={edge} strokeWidth={1.2} />
        <path d="M112 196 Q106 82 200 76 Q294 82 288 196 Q200 212 112 196 Z" fill={weave} />
        <path d="M112 196 Q106 82 200 76 Q294 82 288 196 Q200 212 112 196 Z" fill={gloss} opacity={0.2} />
        <path d="M200 76 Q170 130 176 204M200 76 Q230 130 224 204" fill="none" stroke={d} strokeWidth={1.2} opacity={0.5} />
        <circle cx={200} cy={77} r={6} fill={d} stroke={edge} strokeWidth={1} />
        <LogoMark x={200} y={142} s={0.66} color={fg} />
      </g>
    ),
  },
};

export function artFocus(key: ImageKey) {
  return ART[key].focus;
}

export function artProps(colour: string, id: string): ArtProps {
  const fg = readableOn(colour);
  return {
    c: colour,
    d: shade(colour, -0.28),
    l: shade(colour, 0.3),
    fg,
    edge: fg === "#172c3d" ? "#aab5c6" : shade(colour, -0.4),
    sheen: `url(#sh${id})`,
    g: `url(#g${id})`,
    gy: `url(#gy${id})`,
    gloss: `url(#gl${id})`,
    weave: `url(#wv${id})`,
    metal: `url(#mt${id})`,
  };
}

/** Gradients and patterns one product colour needs. Place inside <defs>. */
export function ArtDefs({ id, colour }: { id: string; colour: string }) {
  const l = shade(colour, 0.3);
  const d = shade(colour, -0.32);
  return (
    <>
      <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={l} />
        <stop offset="0.32" stopColor={colour} />
        <stop offset="1" stopColor={d} />
      </linearGradient>
      <linearGradient id={`gy${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={l} />
        <stop offset="0.4" stopColor={colour} />
        <stop offset="1" stopColor={d} />
      </linearGradient>
      <linearGradient id={`sh${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
        <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.16" />
      </linearGradient>
      <linearGradient id={`gl${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`mt${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#eef1f5" />
        <stop offset="0.5" stopColor="#bcc4cf" />
        <stop offset="1" stopColor="#e3e7ed" />
      </linearGradient>
      <pattern id={`wv${id}`} width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 0 L4 4 M4 0 L0 4" stroke="#000" strokeOpacity="0.07" strokeWidth="0.7" />
      </pattern>
    </>
  );
}

export function renderArt(key: ImageKey, colour: string, id: string): ReactNode {
  return ART[key].render(artProps(colour, id));
}

/** Soft studio backdrop (wall + floor) shared by single images and the hero scene. */
export function StudioBackdrop({ id, w, h, floor }: { id: string; w: number; h: number; floor: number }) {
  return (
    <>
      <defs>
        <radialGradient id={`wall${id}`} cx="50%" cy="42%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#eef2f8" />
          <stop offset="1" stopColor="#dbe3ee" />
        </radialGradient>
        <linearGradient id={`floor${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9e1ec" />
          <stop offset="1" stopColor="#f3f6fa" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#wall${id})`} />
      <rect y={floor} width={w} height={h - floor} fill={`url(#floor${id})`} />
      <rect y={floor} width={w} height={1.5} fill="#c9d3e1" opacity={0.7} />
    </>
  );
}

export function ProductImage({
  imageKey,
  colour = "#172c3d",
  variant = 0,
  label,
  className = "",
  fill = false,
  photo,
  priority = false,
}: {
  imageKey: ImageKey;
  colour?: string;
  variant?: number;
  label: string;
  className?: string;
  /** Fill the parent instead of using a 4:3 box. */
  fill?: boolean;
  /** Real photo; replaces the drawing (variant is ignored). */
  photo?: ProductPhoto;
  /** Load eagerly (main image above the fold). */
  priority?: boolean;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [fx, fy] = artFocus(imageKey);
  const transforms = [
    undefined,
    `translate(200 150) scale(1.9) translate(${-fx} ${-fy})`,
    "translate(200 150) rotate(-5) scale(0.9) translate(-200 -150)",
    "translate(200 150) scale(0.78) translate(-200 -150)",
  ];
  const FLOOR = 274;

  if (photo) {
    // Fixed width/height: the box keeps its 4:3 shape, so there is no layout shift.
    return (
      <div className={`relative overflow-hidden bg-white ${fill ? "h-full w-full" : "aspect-[4/3]"} ${className}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          priority={priority}
          sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden bg-[#e9eef6] ${fill ? "h-full w-full" : "aspect-[4/3]"} ${className}`}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <ArtDefs id={uid} colour={colour} />
          <filter id={`bl${uid}`} x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id={`ds${uid}`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#172c3d" floodOpacity="0.16" />
          </filter>
          <linearGradient id={`rm${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`rk${uid}`}>
            <rect x="0" y={FLOOR} width="400" height="40" fill={`url(#rm${uid})`} />
          </mask>
        </defs>
        <StudioBackdrop id={uid} w={400} h={300} floor={FLOOR - 4} />
        <g transform={transforms[variant % 4]}>
          <ellipse cx={200} cy={FLOOR + 3} rx={125} ry={8} fill="#172c3d" opacity={0.16} filter={`url(#bl${uid})`} />
          <ellipse cx={200} cy={FLOOR + 1} rx={80} ry={4} fill="#172c3d" opacity={0.3} filter={`url(#bl${uid})`} />
          <g mask={`url(#rk${uid})`}>
            <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`}>{renderArt(imageKey, colour, uid)}</g>
          </g>
          <g filter={`url(#ds${uid})`}>{renderArt(imageKey, colour, uid)}</g>
        </g>
      </svg>
    </div>
  );
}
