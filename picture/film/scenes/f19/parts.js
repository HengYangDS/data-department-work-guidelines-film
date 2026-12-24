/* Scene 19's shared helpers: the times of a list of anchors, the widest measure of a name, the width of a sentence set
 * in texts side by side, and that sentence, each text joining on its own words. */

import { box, line, measure, text } from "filmkit/drawing/strokes.js";
import { WEIGHT, arrive } from "../../case/objects.js";
import { LABEL, P } from "../../palette.js";
import { at } from "../../timing/anchors.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
export const widthOf = (texts, size = LABEL) =>
  texts.reduce((w, v) => w + measure(v, size), 0);
/* A ruled record in ink, its rows ink too, where the evidence blue would be a second role colour beside a must bar. */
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
/* A sentence of the narration set in texts side by side on one baseline, centred on x as a whole (or from `shift` px
 * right of centre, to leave room for a bar before it), each text joining on its own words. */
export function sentence(texts, words, x, y, q, t, shift = 0) {
  let left = x - widthOf(texts) / 2 + shift / 2;
  texts.forEach((v, k) => {
    text(v, left, y, LABEL, { align: "left", alpha: q * arrive(t, words[k]), whole: v.trim() });
    left += measure(v, LABEL);
  });
}
