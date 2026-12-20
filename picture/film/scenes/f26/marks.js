/* Chapter 10's own marks (segments 26 to 28; grow.md at DDWG v10.0.3), designed once here and drawn by its three
 * scenes, each with one meaning (design.md §1):
 * - a scale: a ruler in the line colour with one ink tick a level, the levels a judgment can take (a work score 1 to
 *   5, a tier S to D, eight grades, grow.md:28-32); with `lit`, an ink point on one tick, a reading on that scale;
 * - the tiers stated together: two open rails (one stroke, §1) holding the tier letters S, A, B, C, D, top to bottom
 *   (grow.md:93-99);
 * - the grades as steps: eight ink bars rising left to right, one a grade, in the guidelines' order (grow.md:46-55);
 * - a period: a stretch of a time line between two ink ticks.
 * None of them moves after its stage's cut; each scene passes its inks. */

import { WEIGHT, arriveAt } from "../../case/objects.js";
import { fill, line, stroke } from "filmkit/drawing/strokes.js";
import { ctx } from "../../canvas.js";
import { nameText } from "../../naming/names.js";
import { P } from "../../palette.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { at } from "../../timing/anchors.js";
import { units } from "../../timing/cues.js";

/* Scales of `levels` levels on rulers from top to bottom at each x of `xs`, one mark: one stroke for the rulers, one
 * for their ticks and one fill for their readings, as the tiers' rails are one stroke; `lit[i]` (0 at the top) places
 * scale i's reading on a tick. Scales stated together are one mark that the stage names once (pass 041f: drawn one by
 * one, 26.6's three periods were three members of a list to the engine's seat check, each waiting for a name of its
 * own, though "Tiers over several periods" names them). */
export function scalesMark(
  xs,
  top,
  bottom,
  levels,
  { alpha = 1, lit = [], reading = alpha, tick = 14 } = {},
) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of xs) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  const step = (bottom - top) / (levels - 1);
  stroke(
    () => {
      for (const x of xs)
        for (let k = 0; k < levels; k++) {
          ctx.moveTo(x - tick, top + k * step);
          ctx.lineTo(x + tick, top + k * step);
        }
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
  const read = xs.flatMap((x, i) => ((lit[i] ?? -1) >= 0 ? [[x, top + lit[i] * step]] : []));
  if (read.length && reading > 0)
    fill(
      () =>
        read.forEach(([x, y], i) => {
          if (i) ctx.moveTo(x + 10, y);
          ctx.arc(x, y, 10, 0, Math.PI * 2);
        }),
      { color: P.ink, alpha: reading },
    );
}
/* One scale (`scalesMark`): `lit` (0 at the top) places its reading on a tick. */
export const scaleMark = (x, top, bottom, levels, { lit = -1, ...o } = {}) =>
  scalesMark([x], top, bottom, levels, { ...o, lit: [lit] });
/* The tier letters, top to bottom. */
export const TIERS = ["S", "A", "B", "C", "D"];
/* The tiers stated together: two open rails from `top` to `bottom` at left and right, the letters centred between them
 * at `rows`. `shown[i]` is each letter's ink (S, A, B, C, D). */
export function tierRails(
  left,
  right,
  top,
  bottom,
  rows,
  { alpha = 1, shown = [1, 1, 1, 1, 1], colors = [] } = {},
) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of [left, right]) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  TIERS.forEach((v, i) => {
    if ((shown[i] ?? 0) > 0)
      nameText(v, (left + right) / 2, rows[i], {
        alpha: alpha * shown[i],
        color: colors[i] ?? P.ink,
        set: "tiers",
      });
  });
}
/* The eight grades as steps rising left to right: step k's bar is `w` wide, centred on xs[k], at y0 - k * rise.
 * `shown[k]` is each step's ink; `colors[k]` its colour (ink by default). */
export function gradeSteps(xs, y0, rise, w, { shown = [], colors = [] } = {}) {
  xs.forEach((x, k) => {
    const a = shown[k] ?? 0;
    if (a > 0)
      line(x - w / 2, y0 - k * rise, x + w / 2, y0 - k * rise, {
        color: colors[k] ?? P.ink,
        width: WEIGHT,
        alpha: a,
      });
  });
}
/* A period on a time line at y: its two ticks, ink. */
export function periodTicks(x0, x1, y, { alpha = 1, h = 18 } = {}) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of [x0, x1]) {
        ctx.moveTo(x, y - h);
        ctx.lineTo(x, y + h);
      }
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
}
/* A full cycle: a ring around a mark, open at its top right where the cycle closes, ink. */
export function cycleRing(x, y, r, { alpha = 1 } = {}) {
  if (alpha <= 0) return;
  stroke(() => ctx.arc(x, y, r, -Math.PI * 0.25, Math.PI * 1.6), {
    color: P.ink,
    width: WEIGHT,
    alpha,
  });
}
/* A yes-or-no question of a tier: a small open square, ink, ticked in blue where the answer is yes (`yes`). */
export function questionBox(x, y, { alpha = 1, s = 26 } = {}) {
  if (alpha <= 0) return;
  stroke(() => ctx.roundRect(x - s / 2, y - s / 2, s, s, 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
  });
}
/* A gear's turn on the voice's clock: a quarter turn over the 3 s of voice after it arrives at `at`, then at rest, as
 * chapters 6 and 9 turn theirs, so nothing turns in the quiet between thoughts. */
// A gear turns at one pace, a quarter turn in 3 s of the voice's clock, from its word: by default a quarter turn from
// rest; `from` and `by` let a gear start at another angle and turn less, as 28.5's does, so that it comes to rest with a
// tooth on its way's line.
export const turning = (t, at, { from = 0, by = Math.PI / 2 } = {}) =>
  from + clamp((voiceTime(t) - voiceTime(arriveAt(at))) / ((6 * by) / Math.PI)) * by;
/* A flow's running time on the voice's clock since it arrived at `at`, for `link`'s `flowing`. */
export const flowingSince = (t, at) => Math.max(0, voiceTime(t) - voiceTime(arriveAt(at)));
/* The earliest a name of the anchor `id` may stand legible under the engine's sync audit
 * (filmkit.picture.sync_audit, label_matches.BOUNDARY): not more than 0.3 s before the clause that says its words
 * opens (after a Chinese comma or any stop or colon of the segment's text; an English comma opens none), nor more than
 * 1.5 s ahead of its words, each kept with a margin. A name may hold words from anywhere in its anchor, so the lead is
 * taken from the anchor's end; with `start`, the name begins with the anchor's first words and the lead is taken from
 * them. The second pass's means (brief-recompose.md, "Second pass"): an entrance may move to another word of its
 * thought within the sync rules, so a member enters with the first words of its clause where its own come later. Used
 * only where a stage would otherwise open thin or lean; every such move is listed in changes-ch10-11.zh.md. */
const STOPS = /[，。；：！？.;:!?]/u;
const clauseCache = new Map();
function clauseOpens(s) {
  if (!clauseCache.has(s.id)) {
    const opens = [0];
    let n = 0;
    for (const ch of s.text) {
      if (/[\p{L}\p{N}]/u.test(ch)) n += units(ch).length;
      else if (STOPS.test(ch)) opens.push(n);
    }
    // The start of the word each spoken unit begins in.
    const starts = [];
    for (const w of s.words) for (let k = 0; k < units(w.text).length; k++) starts.push(w.start);
    clauseCache.set(s.id, { opens, starts });
  }
  return clauseCache.get(s.id);
}
/* The time `seconds` before the start of the words of anchor `id`, never before the clause that says them opens (less
 * 0.15 s, as `early`): the sync audit refuses a name legible more than 0.3 s before its clause. Used to end a lean of
 * the mass in time (rule 3's build-up limit; the gate pass). */
export function ahead(s, id, seconds) {
  const from = at(s, id),
    a = s.anchors[id],
    { opens, starts } = clauseOpens(s),
    unit = Array.isArray(a.units) ? a.units[0] : null;
  if (unit === null) return from - seconds;
  const clause = starts[Math.max(...opens.filter((n) => n <= unit))] ?? from;
  return Math.max(from - seconds, clause - 0.15);
}
export function early(s, id, { start = false } = {}) {
  const from = at(s, id),
    a = s.anchors[id],
    { opens, starts } = clauseOpens(s);
  const unit = Array.isArray(a.units) ? a.units[0] : null;
  if (unit === null) return from;
  const open = Math.max(...opens.filter((n) => n <= unit)),
    clause = starts[open] ?? from;
  return Math.min(from, Math.max(clause - 0.15, start ? from - 1.3 : a.end - 1.4));
}
