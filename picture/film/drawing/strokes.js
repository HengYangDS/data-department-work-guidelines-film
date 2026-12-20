/* Drawing primitives the film keeps: a polyline that draws on along its length, and a diamond. The text, strokes,
 * fills and basic shapes are the engine library's (`filmkit/drawing/strokes.js`). */

import { ctx } from "../canvas.js";
import { P } from "../palette.js";
import { along, fill, lengthOf, stroke } from "filmkit/drawing/strokes.js";
import { clamp } from "filmkit/timing/easing.js";
import { drawnShare } from "../timing/pace.js";

export function path(points, { upto = 1, draw = null, ...o } = {}) {
  if (points.length < 2) return;
  // A polyline draws on along its length, so a check or a trace grows from its first point instead of adding whole
  // segments at once; with `draw` it draws on over `upto` of its length at the tip pace (drawnShare).
  if (draw) upto = drawnShare(draw, lengthOf(points), clamp(upto));
  if (upto <= 0) return;
  const drawn = upto >= 1 ? points : along(points, upto).kept;
  if (drawn.length < 2) return;
  stroke(() => drawn.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), {
    width: 2.5,
    color: P.ink,
    ...o,
  });
}
export function diamond(
  x,
  y,
  r,
  { color = P.evidence, alpha = 1, solid = false, width = 2.5 } = {},
) {
  const build = () => {
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r, y);
    ctx.closePath();
  };
  if (solid) fill(build, { color, alpha });
  else stroke(build, { color, alpha, width });
}
