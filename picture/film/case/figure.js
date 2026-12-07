/* The case's figure: the price series and its correction as a chart, and the small chart a stage's corner holds. */

import { line, path } from "../drawing/strokes.js";
import { P } from "../palette.js";
import { CORR, CORR_DATE, DEC, X0, X1, corrected, priceAt } from "../scenes/p11/prices.js";
import { WEIGHT } from "./weight.js";

/* The price chart: one history on a time axis, the full film's series re-scaled to the width a stage gives it. */
export function chartOf({
  x0 = 300,
  x1 = 1080,
  axis = 720,
  cy = 590,
  sy = 1.05,
} = {}) {
  const domain = (x) => X0 + ((x - x0) / (x1 - x0)) * (X1 - X0),
    xOf = (d) => x0 + ((d - X0) / (X1 - X0)) * (x1 - x0),
    yOf = (v) => cy + (v - 552) * sy;
  const sample = (fn, a = x0, b = x1, step = 3) => {
    const out = [];
    for (let x = a; x <= b; x += step) out.push([x, yOf(fn(domain(x)))]);
    return out;
  };
  const published = sample(priceAt),
    top = Math.min(
      ...published.map(([, y]) => y),
      ...sample(corrected).map(([, y]) => y),
    );
  return {
    x0,
    x1,
    axis,
    top,
    published: (a, b) => sample(priceAt, a, b),
    revised: (a, b) => sample(corrected, a, b),
    decisions: DEC.map(xOf),
    window: CORR.map(xOf),
    republished: xOf(CORR_DATE),
  };
}
export function axes(c, alpha) {
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha });
  line(c.x0, c.axis, c.x0, c.axis - 300, {
    color: P.line,
    width: WEIGHT,
    alpha,
  });
}
/* A series drawn on from its first close: `draw` is the {t, at} of the words that bring it. */
export const trace = (
  points,
  { draw = null, color = P.ink, alpha = 1, upto = 1, dash = null } = {},
) => path(points, { draw, upto, color, alpha, width: WEIGHT, dash });
/* The vendor's correction: the published stretch steps back to 0.62 of its ink, solid, and the corrected values,
 * today's, stand over it in rust. Dashes keep their two meanings (design.md §1): the film's own beat, a value not held. */
export function correction(c, alpha, { published = 1 } = {}) {
  const [a, b] = c.window;
  trace(c.published(c.x0, a), { alpha });
  trace(c.published(a, b), { alpha: alpha * published });
  trace(c.published(b, c.x1), { alpha });
  trace(c.revised(a, b), { color: P.unknown, alpha });
}
/* The republication date on the time axis. */
export function republication(c, alpha) {
  line(c.republished, c.axis - 16, c.republished, c.axis + 16, {
    color: P.unknown,
    width: WEIGHT,
    alpha,
  });
}

/* The case's series at the size of a stage's corner: its axis, a short value axis and the correction over it. */
export const CHART_SMALL = chartOf({
  x0: 560,
  x1: 1060,
  axis: 500,
  cy: 430,
  sy: 0.4,
});
export function miniSeries(c, alpha) {
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha });
  line(c.x0, c.axis, c.x0, c.axis - 150, {
    color: P.line,
    width: WEIGHT,
    alpha,
  });
  correction(c, alpha, { published: 0.62 });
}
