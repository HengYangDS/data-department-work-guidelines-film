/* Scene 25's shared helpers: anchor times, an entrance up to `lead` seconds before its own words but never before
 * `floor`, a numbered step mark, and a ruled record in ink where evidence blue would be a second role colour. */

import { at } from "../../timing/anchors.js";
import { WEIGHT } from "../../case/objects.js";
import { box, line } from "filmkit/drawing/strokes.js";
import { P } from "../../palette.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
export const wordsBefore = (s, id, n) => {
  const from = at(s, id),
    k = s.words.findIndex((w) => w.start >= from - 1e-6);
  return s.words[k - n].start;
};
/* A step of a two-step duty: a ring holding one point or two. */
export function stepMark(x, y, n, alpha) {
  box(x - 22, y - 22, 44, 44, { stroke: P.ink, width: WEIGHT, alpha, radius: 22 });
  for (let k = 0; k < n; k++)
    box(x - 5 + (n === 2 ? (k ? 8 : -8) : 0), y - 5, 10, 10, { fill: P.ink, alpha, radius: 5 });
}
export function inkRecord(x, y, w, h, { alpha = 1, rows = 0 } = {}) {
  box(x, y, w, h, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha, radius: 6 });
  for (let i = 0; i < rows; i++) {
    const ry = y + h * (0.3 + (i * 0.5) / Math.max(1, rows));
    line(x + w * 0.18, ry, x + w * (i % 2 ? 0.6 : 0.82), ry, { color: P.ink, width: WEIGHT, alpha });
  }
}
