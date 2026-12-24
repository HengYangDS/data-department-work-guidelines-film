/* Scene 24's shared helpers: the times of a list of anchors, an entrance up to `lead` seconds before its own words but
 * never before `floor`, and a dashed open ring in ink where evidence blue would be a second role colour. */

import { ctx } from "../../canvas.js";
import { P } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { WEIGHT } from "../../case/objects.js";
import { measure, stroke } from "filmkit/drawing/strokes.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
export function ring(x, y, { alpha = 1, r = 20 } = {}) {
  stroke(() => ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
    dash: [8, 7],
  });
}
export const textWidth = (v, size) => measure(v, size);
