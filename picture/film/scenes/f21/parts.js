/* Scene 21's shared helpers: the times of a list of anchors, the widest measure of a name, the Agent's diamond and hub
 * and a ruled record in ink, and a dashed open ring in ink, where the frame's one role colour is the rust unknown or
 * the gold authority. */

import { ctx } from "../../canvas.js";
import { P, LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { WEIGHT } from "../../case/objects.js";
import { box, line, measure, stroke } from "filmkit/drawing/strokes.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
/* The Agent's diamond and hub in ink, so the frame's one role colour stays with its rust stop sign. */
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
/* A value the work needs and does not hold: a dashed open ring in ink, where blue would be a second role colour. */
export function ring(x, y, { alpha = 1, r = 20 } = {}) {
  stroke(() => ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
    dash: [8, 7],
  });
}
/* A ruled record in ink, its rows ink too, beside the frame's one role colour. */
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
