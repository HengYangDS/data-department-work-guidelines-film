/* Scene 29's shared helpers: anchor times, a fact's ring in ink where evidence blue would be a second role colour, and
 * the accepted backtest card with its dates band in ink. */

import { WEIGHT, backtestCard } from "../../case/objects.js";
import { check } from "../../drawing/symbols.js";
import { dot, line } from "filmkit/drawing/strokes.js";
import { stroke } from "filmkit/drawing/strokes.js";
import { ctx } from "../../canvas.js";
import { P } from "../../palette.js";
import { at } from "../../timing/anchors.js";

export const ats = (s, names) => names.map((v) => at(s, v));

export function inkFact(x, y, alpha = 1) {
  stroke(() => ctx.ellipse(x, y, 12, 12, 0, 0, Math.PI * 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
  });
  dot(x, y, 4, { color: P.ink, alpha });
}

export function acceptedInk(x, y, w, h, alpha, { band = true } = {}) {
  backtestCard(x, y, w, h, { alpha, name: 0, dashed: 1, rise: h - 80 });
  check(x + w - 46, y + 44, 34, { color: P.authority, alpha, width: WEIGHT });
  if (!band) return;
  const by = y + h + 22,
    a = x + w * 0.354,
    b = x + w * 0.585;
  line(x, by, a - 10, by, { color: P.ink, width: WEIGHT * 2, alpha });
  line(a, by, b, by, { color: P.muted, width: WEIGHT * 2, alpha });
  line(b + 10, by, x + w, by, { color: P.ink, width: WEIGHT * 2, alpha });
}
