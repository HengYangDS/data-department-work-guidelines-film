/* Scene 27's shared helpers: anchor times of a sentence, in the sentence's order, and a ruled record in ink where
 * evidence blue would be a second role colour. */

import { at } from "../../timing/anchors.js";
import { WEIGHT } from "../../case/objects.js";
import { box, line } from "filmkit/drawing/strokes.js";
import { P } from "../../palette.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export function inkRecord(x, y, w, h, { alpha = 1, rows = 0 } = {}) {
  box(x, y, w, h, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha, radius: 6 });
  for (let i = 0; i < rows; i++) {
    const ry = y + h * (0.3 + (i * 0.5) / Math.max(1, rows));
    line(x + w * 0.18, ry, x + w * (i % 2 ? 0.6 : 0.82), ry, { color: P.ink, width: WEIGHT, alpha });
  }
}
