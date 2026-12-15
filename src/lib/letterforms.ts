/**
 * The KISHORE letters, drawn as functions of their height. Stroke weight stays
 * constant while a letter grows, which stretching a font cannot do.
 * Width is in units of one standard letter; `u` is that unit in pixels.
 */
const GAP = 0.065;
const STROKE = 0.36;
const widths = [1.04, STROKE, 0.98, 1, 1, 1.02, 0.86];
const total = widths.reduce((a, b) => a + b, 0) + GAP * (widths.length - 1);

/** Left edge and width of each letter as fractions of the full word. */
export const columns = widths.map((w, i) => ({
  left: (widths.slice(0, i).reduce((a, b) => a + b, 0) + GAP * i) / total,
  width: w / total,
}));

/** Index of the letter at a horizontal position from 0 to 1. */
export function letterAt(x: number) {
  const i = columns.findIndex((c) => x < c.left + c.width + GAP / total / 2);
  return i === -1 ? columns.length - 1 : i;
}

const f = (n: number) => Math.round(n * 10) / 10;
const p = (parts: TemplateStringsArray, ...v: number[]) =>
  parts.reduce((out, part, i) => out + part + (i < v.length ? f(v[i]) : ""), "");

/** SVG path of letter `i`, standing on `floor`, inside a word `W` wide. */
export function letterPath(i: number, W: number, height: number, floor: number) {
  const u = W / total;
  const x = columns[i].left * W;
  const w = columns[i].width * W;
  const t = STROKE * u;
  const h = height;
  const y = floor - h;
  const b = floor;
  const r = Math.min(0.3 * u, h * 0.2);
  const ri = Math.min(0.1 * u, h * 0.06);
  const R = x + w;
  const L = x + t; // inner edge of the left stem
  const Q = R - t; // inner edge of the right stem
  const bar3 = Math.min(0.27 * u, h * 0.235); // bars in three-bar letters
  const bar2 = Math.min(0.28 * u, h * 0.3);

  switch (i) {
    case 0: {
      const m = y + h / 2;
      const q = Math.min(h * 0.14, t * 0.75);
      const a = t * 1.1;
      const waist = x + w * 0.74;
      return p`M${x} ${y}H${L}V${m - q}L${R - a} ${y}H${R}L${waist} ${m}L${R} ${b}H${R - a}L${L} ${m + q}V${b}H${x}Z`;
    }
    case 1:
      return p`M${x} ${y}H${R}V${b}H${x}Z`;
    case 2: {
      const k = bar3;
      const m = y + h / 2;
      const end = Math.max(h * 0.32, k + 1);
      return (
        p`M${R} ${y + end}V${y + r}A${r} ${r} 0 0 0 ${R - r} ${y}H${x + r}A${r} ${r} 0 0 0 ${x} ${y + r}` +
        p`V${m + k / 2 - r}A${r} ${r} 0 0 0 ${x + r} ${m + k / 2}H${Q - ri}A${ri} ${ri} 0 0 1 ${Q} ${m + k / 2 + ri}V${b - k}H${L}V${b - end}H${x}` +
        p`V${b - r}A${r} ${r} 0 0 0 ${x + r} ${b}H${R - r}A${r} ${r} 0 0 0 ${R} ${b - r}` +
        p`V${m - k / 2 + r}A${r} ${r} 0 0 0 ${R - r} ${m - k / 2}H${L + ri}A${ri} ${ri} 0 0 1 ${L} ${m - k / 2 - ri}V${y + k}H${Q}V${y + end}Z`
      );
    }
    case 3: {
      const m = y + h / 2;
      const k = bar2 / 2;
      return p`M${x} ${y}H${L}V${m - k}H${Q}V${y}H${R}V${b}H${Q}V${m + k}H${L}V${b}H${x}Z`;
    }
    case 4: {
      const k = bar2 * 0.9;
      return (
        p`M${x + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${x + r}A${r} ${r} 0 0 1 ${x} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z` +
        p`M${L + ri} ${y + k}A${ri} ${ri} 0 0 0 ${L} ${y + k + ri}V${b - k - ri}A${ri} ${ri} 0 0 0 ${L + ri} ${b - k}H${Q - ri}A${ri} ${ri} 0 0 0 ${Q} ${b - k - ri}V${y + k + ri}A${ri} ${ri} 0 0 0 ${Q - ri} ${y + k}Z`
      );
    }
    case 5: {
      const k = bar3;
      const m = y + h * 0.54;
      const n = Math.min(0.12 * u, h * 0.07);
      return (
        p`M${x} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${m - n}L${R - n} ${m}L${R} ${m + n}V${b}H${Q}V${m + k / 2 + ri}A${ri} ${ri} 0 0 0 ${Q - ri} ${m + k / 2}H${L}V${b}H${x}Z` +
        p`M${L} ${y + k}V${m - k / 2}H${Q - ri}A${ri} ${ri} 0 0 0 ${Q} ${m - k / 2 - ri}V${y + k + ri}A${ri} ${ri} 0 0 0 ${Q - ri} ${y + k}Z`
      );
    }
    default: {
      const k = bar3;
      const m = y + h / 2;
      return p`M${x} ${y}H${R}V${y + k}H${L}V${m - k / 2}H${R - 0.06 * u}V${m + k / 2}H${L}V${b - k}H${R}V${b}H${x}Z`;
    }
  }
}
