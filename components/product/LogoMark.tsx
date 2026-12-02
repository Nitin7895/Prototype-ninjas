/**
 * PLACEHOLDER LOGO: a simple mark + "LOGO" wordmark, drawn in SVG user units.
 * Centered on (x, y); width is about 76 units at scale 1.
 * mode "stitch" renders it as embroidery (dashed thread).
 */
export function LogoMark({
  x,
  y,
  s = 1,
  color,
  opacity = 1,
  mode = "fill",
}: {
  x: number;
  y: number;
  s?: number;
  color: string;
  opacity?: number;
  mode?: "fill" | "stitch";
}) {
  const stitch = mode === "stitch";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <circle
        cx={-29}
        cy={0}
        r={9}
        fill={stitch ? "none" : color}
        stroke={stitch ? color : "none"}
        strokeWidth={2}
        strokeDasharray={stitch ? "3 2" : undefined}
      />
      <rect x={-33} y={-2} width={8} height={4} rx={2} fill={stitch ? "none" : "#ffffff"} opacity={stitch ? 0 : 0.9} />
      <text
        x={-14}
        y={6.5}
        fontSize={18}
        fontWeight={800}
        letterSpacing={1}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={stitch ? "none" : color}
        stroke={stitch ? color : "none"}
        strokeWidth={stitch ? 0.9 : 0}
        strokeDasharray={stitch ? "3 2.2" : undefined}
      >
        LOGO
      </text>
    </g>
  );
}
