/* The case world's timing: when a stage and each of its things arrives, on the words that name them, and never
 * inside a pause between thoughts. */

import { luma } from "../drawing/colour.js";
import { layout } from "../canvas.js";
import { listLevel } from "../naming/lists.js";
import { P } from "../palette.js";
import { ramp } from "filmkit/timing/easing.js";
import { thoughtEnd, thoughtJoins, voiceTime } from "filmkit/timing/pauses.js";
import { STAGE_CUT, stageCuts } from "filmkit/timing/stages.js";
import { pausedAt } from "../timing/pauses.js";
import { WEIGHT } from "./weight.js";

/* An entrance's length, in seconds. */
export const ENTER = 0.4;
/* A chapter's first stage stands whole on the chapter's first word, as the full film's chapters open: its marks
 * arrive over the 0.45 s before it, after the chapter card has left; its names still arrive on their own words. */
export const opens = (t, s) => ramp(t, s.words[0].start - 0.45, ENTER);
/* A thing arrives on its words: from 0.15 s before them, or, where that would start in the quiet before its thought,
 * from 0.05 s after the thought's first word, so nothing changes in a pause. An entrance that starts within speech is
 * never held back, so a name is never late for its words.
 *
 * A thing that arrives on a word the scene cuts its stage on is lit from the cut frame on, where its stage begins:
 * the cut shows it at CUT_SHARE of its ink, held CUT_FLAT seconds so a frame sampled just after the cut stays under
 * the firm floor (a mark that appeared at firm ink in its first frame popped: picture.motion, declared cut keeping
 * its stage), then eased to full ink over CUT_RISE. The share is lit enough not to dim the frame (a muted mark at
 * 0.22 rises 33 levels) and low enough that a structure stroke, whose alpha is raised, stays under the firm floor. */
const CUT_SHARE = 0.2,
  CUT_FLAT = 0.02,
  CUT_RISE = 0.3;
const ease = (q) => q * q * (3 - 2 * q);
const cutAt = (at) => {
  const cut = at + STAGE_CUT;
  return stageCuts.get(layout.scene)?.has(cut) ? cut : null;
};
const cutArrival = (t, cut, d) => {
  if (t < cut) return 0;
  const k = d / ENTER,
    q = Math.min(1, Math.max(0, (t - cut - CUT_FLAT * k) / (CUT_RISE * k)));
  return CUT_SHARE + (1 - CUT_SHARE) * ease(q);
};
export const arriveAt = (at) => {
  const cut = cutAt(at);
  if (cut !== null) return cut - CUT_SHARE * ENTER;
  const from = at - 0.15;
  for (const [end, next] of thoughtJoins) if (from > end && from < next) return next + 0.05;
  return from;
};
/* An entrance over `d` seconds, ENTER unless a stage needs it quicker. */
export const arrive = (t, at, d = ENTER) => {
  const cut = cutAt(at);
  return cut !== null ? cutArrival(t, cut, d) : ramp(t, arriveAt(at), d);
};
/* A thing that follows another's entrance by `delay` seconds of the voice's clock, so that a run of them, or a mark
 * that completes one, waits through a pause between thoughts instead of changing in it. With `whole`, one whose
 * entrance the pause would hold part-way waits whole through it instead, so it never stands faint and still through
 * the pause (13's fifth condition stood at 1.10:1 through the pause after 「必须全部成立」: the picture gate's text
 * contrast, 27 November). */
export const later = (t, at, delay, d = ENTER, { whole = false } = {}) => {
  const start = voiceTime(arriveAt(at)) + delay,
    held = whole ? pausedAt.find((v) => start < v && v < start + d) : undefined;
  return ramp(voiceTime(t), held ?? start, d);
};
/* A mark that completes another's entrance `delay` seconds later, on the film's clock and brought forward where it
 * must be, so that it is whole before its thought's last word ends: a refusal's cross, or a list's rows coming to full
 * ink. On the voice's clock (`later`) such a mark started as the clock slowed to rest and stood faint through the pause
 * (13.6's cross at 1.67:1 to the cut, 13.3's at 3.86:1: the Chinese reading of the 85ea26e9 preview, findings 1 and 3). */
export const completes = (t, at, delay, d = ENTER) => {
  const from = arriveAt(at);
  return ramp(t, Math.max(from, Math.min(from + delay, thoughtEnd(at) - d)), d);
};
/* A spoken list's member: it arrives on its words and steps back to the list's second level while the next is said,
 * the whole set returning to full ink once it has been said (the full film's list levels). */
export const listArrive = (t, ats, i, until = Infinity) =>
  arrive(t, ats[i]) * listLevel(t, ats, i, until);

/* A mark's place before its name: under the engine's floor for a firm mark (0.35 of full ink), so it waits for no name,
 * and lit, so the stage's box holds its extent while the words wait (13.8's Chinese pages since pass 041b; 26.8's
 * English seal since 041f). Give it in ink: a structure colour (`P.line`) is drawn with its alpha raised by `stroke()`
 * to 1 - (1 - a)^2, so PLACE in it draws at 0.51, over the floor, and the mark waits for a name again (26.3, round 0 of
 * the December edition, 8 December). */
export const PLACE = 0.3;
/* The engine's two measures a place stands between (filmkit 0.45.0): a mark is lit when its cell of the reviewers'
 * 480×270 grey scan rises above grey 48, a stroke counted at its worst share of the 7 px cell it can straddle
 * (`picture/rules/ink.mjs`), and firm above 0.35 of full ink (`picture/frame-audit/composition.mjs`). */
const LIT_GRAY = 48,
  FIRM = 0.35,
  strokeShare = (width) => Math.min(1, width / 7);
/* A mark's place in `color`, its outline `width` px (a fill counts whole from 7 px): PLACE where that is lit and not
 * firm, otherwise the middle of the levels that are. Ink is lit at PLACE; since the role colours dimmed to 72% of the
 * focus, a 4 px outline in evidence or authority is lit only above 0.332, so at PLACE it held no place (code review r2,
 * 2026-12-15). A mark with no such level, such as a 2.5 px line, has no place. For ink and the role colours only: a
 * structure colour's stroke is raised by `stroke()` (see PLACE). */
export function placeFor(color, width = WEIGHT) {
  const ground = luma(P.ground),
    lit = (LIT_GRAY - ground) / ((luma(color) - ground) * strokeShare(width));
  if (lit >= FIRM)
    throw new Error(`placeFor: ${color} at ${width} px is lit only above the firm floor`);
  return PLACE > lit ? PLACE : (lit + FIRM) / 2;
}
