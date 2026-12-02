const eur = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

export const formatPrice = (value: number) => eur.format(value);

/** Mix a hex colour toward white (t > 0) or black (t < 0). */
export function shade(hex: string, t: number): string {
  const h = hex.replace("#", "");
  const target = t < 0 ? 0 : 255;
  const k = Math.abs(t);
  return (
    "#" +
    [0, 2, 4]
      .map((i) => {
        const v = parseInt(h.slice(i, i + 2), 16);
        return Math.round(v + (target - v) * k)
          .toString(16)
          .padStart(2, "0");
      })
      .join("")
  );
}

/** Pick white or navy for content placed on a given hex colour. */
export function readableOn(hex: string): "#ffffff" | "#172c3d" {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return lum > 0.35 ? "#172c3d" : "#ffffff";
}
