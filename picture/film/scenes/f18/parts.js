/* Scene 18's shared helpers: the times of a list of anchors, the widest measure of a name, an open ring and a fact's
 * ring and point in ink, and a rule's name with its force bar centred before it. */

import { ctx } from "../../canvas.js";
import { P, LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { WEIGHT, force, rowBar } from "../../case/objects.js";
import { dot, measure, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
/* A rule's name centred on x with its force bar before it, the bar on its own ink (it may arrive on later words). */
export function forcedName(name, x, y, alpha, kind, bar = alpha) {
  force(kind, x - widest(name) / 2 - 24, y, rowBar(LABEL, [name].flat().length - 1), bar);
  nameText(name, x, y, { alpha });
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
/* An observed fact's ring and point in ink, where blue would be a second role colour. */
export function inkFact(x, y, { alpha = 1, size = 1 } = {}) {
  stroke(() => ctx.ellipse(x, y, 32 * size, 32 * size, 0, 0, Math.PI * 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
  });
  dot(x, y, 10 * size, { color: P.ink, alpha });
}
