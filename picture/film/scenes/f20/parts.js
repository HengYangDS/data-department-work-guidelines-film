/* Scene 20's shared helpers: the times of a list of anchors, the widest measure of a name, and the Agent's diamond and
 * hub in ink where the chart's corrected values hold the frame's one role colour. */

import { ctx } from "../../canvas.js";
import { P, LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { WEIGHT } from "../../case/objects.js";
import { measure, stroke } from "filmkit/drawing/strokes.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));
/* The Agent's diamond and hub in ink, so the frame's one role colour stays with the corrected values' rust. */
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
