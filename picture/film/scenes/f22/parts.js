/* Scene 22's shared helpers: the times of a list of anchors, the widest measure of a name, and a bracket of three
 * strokes. */

import { at } from "../../timing/anchors.js";
import { labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { WEIGHT } from "../../case/objects.js";
import { LABEL } from "../../palette.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
export const bracket = (x1, x2, y, o) => {
  line(x1, y, x2, y, o);
  line(x1, y - 12, x1, y + 12, o);
  line(x2, y - 12, x2, y + 12, o);
};
export const CROSS_S = Math.min(26, labelSize(LABEL) * 0.9);
export { WEIGHT };
