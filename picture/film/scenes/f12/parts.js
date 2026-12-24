/* Scene 12's shared helpers: the times of a list of anchors, an entrance's ramp and the widest measure of a name. */

import { LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { arriveAt } from "../../case/arrival.js";
import { measure } from "filmkit/drawing/strokes.js";
import { ramp } from "filmkit/timing/easing.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const alpha = (t, a) => ramp(t, arriveAt(a), 0.4);
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
