/* Scene 28's shared helpers: anchor times of a sentence, a ruled record and a refused name in ink where evidence
 * blue or rust would be a second role colour. */

import { at } from "../../timing/anchors.js";
import { WEIGHT } from "../../case/objects.js";
import { cross } from "../../drawing/symbols.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export function inkRecord(x, y, w, h, { alpha = 1, rows = 0 } = {}) {
  box(x, y, w, h, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha, radius: 6 });
  for (let i = 0; i < rows; i++) {
    const ry = y + h * (0.3 + (i * 0.5) / Math.max(1, rows));
    line(x + w * 0.18, ry, x + w * (i % 2 ? 0.6 : 0.82), ry, { color: P.ink, width: WEIGHT, alpha });
  }
}
export function refusedInk(v, x, y, { alpha = 1, size = LABEL, color = P.muted, set = null } = {}) {
  const lines = Array.isArray(v) ? v : [v],
    w = Math.max(...lines.map((t) => measure(t, size)));
  nameText(v, x, y, { alpha, size, color, set });
  cross(x + w / 2 + 19, y, 24, { alpha, color: P.ink, width: WEIGHT });
}
