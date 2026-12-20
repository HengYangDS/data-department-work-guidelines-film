/* Scene 13's shared helpers: the anchors of a name list and the widest measure of one line, moved out of scene.js on
 * 10 December 2026 when the declared formatter took that file past the 500-line ceiling. */

import { measure } from "filmkit/drawing/strokes.js";
import { LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";

export const ids = (s, names) => names.map((v) => at(s, v));
export const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
