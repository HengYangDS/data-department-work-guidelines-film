/* Scene 13's shared helpers: the times of a list of anchors, an entrance's ramp, the widest measure of a name, and the
 * Agent's mark in ink where a frame also carries a role colour. */

import { ctx } from "../../canvas.js";
import { P, LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { arriveAt } from "../../case/arrival.js";
import { WEIGHT } from "../../case/objects.js";
import { box, dot, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { ramp } from "filmkit/timing/easing.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const alpha = (t, a) => ramp(t, arriveAt(a), 0.4);
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
/* The Agent's diamond and hub in ink, so a refused way's cross is the frame's one role colour. */
export function inkAgent(x, y, { alpha = 1, size = 1 } = {}) {
  const r = 22 * size;
  stroke(
    () => {
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.closePath();
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
  stroke(() => ctx.arc(x, y, 4 * size, 0, Math.PI * 2), { color: P.ink, width: 6, alpha });
}

/* A fact's ring and point in ink, and a ruled record in ink, where blue would be a second role colour. */
export function inkFact(x, y, { alpha = 1, size = 1 } = {}) {
  stroke(() => ctx.ellipse(x, y, 32 * size, 32 * size, 0, 0, Math.PI * 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
  });
  dot(x, y, 10 * size, { color: P.ink, alpha });
}
export function inkRecord(x, y, w, h, { alpha = 1, rows = 3 } = {}) {
  box(x, y, w, h, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha, radius: 6 });
  for (let i = 0; i < rows; i++) {
    const ry = y + h * (0.3 + (i * 0.5) / Math.max(1, rows));
    line(x + w * 0.18, ry, x + w * (i % 2 ? 0.6 : 0.82), ry, {
      color: P.ink,
      width: WEIGHT,
      alpha,
    });
  }
}
