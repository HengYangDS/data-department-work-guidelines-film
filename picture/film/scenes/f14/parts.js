/* Scene 14's shared helpers: the times of a list of anchors, an entrance's ramp, the widest measure of a name, and a
 * ruled record in ink where blue would be a second role colour. */

import { P, LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { arriveAt } from "../../case/arrival.js";
import { WEIGHT } from "../../case/objects.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { ramp } from "filmkit/timing/easing.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const alpha = (t, a) => ramp(t, arriveAt(a), 0.4);
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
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
