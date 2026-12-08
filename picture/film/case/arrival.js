/* The case world's timing: when a stage and each of its things arrives, on the words that name them, and never
 * inside a pause between thoughts. */

import { listLevel } from "../naming/lists.js";
import { ramp } from "../timing/easing.js";
import { pausedAt, thoughtEnd, thoughtJoins, voiceTime } from "../timing/pauses.js";

/* A chapter's first stage stands whole on the chapter's first word, as the full film's chapters open: its marks
 * arrive over the 0.45 s before it, after the chapter card has left; its names still arrive on their own words. */
export const opens = (t, s) => ramp(t, s.words[0].start - 0.45, 0.4);
/* A thing arrives on its words: from 0.15 s before them, or, where that would start in the quiet before its thought,
 * from 0.05 s after the thought's first word, so nothing changes in a pause. An entrance that starts within speech is
 * never held back, so a name is never late for its words. */
export const arriveAt = (at) => {
  const from = at - 0.15;
  for (const [end, next] of thoughtJoins)
    if (from > end && from < next) return next + 0.05;
  return from;
};
export const arrive = (t, at) => ramp(t, arriveAt(at), 0.4);
/* A thing that follows another's entrance by `delay` seconds of the voice's clock, so that a run of them, or a mark
 * that completes one, waits through a pause between thoughts instead of changing in it. With `whole`, one whose
 * entrance the pause would hold part-way waits whole through it instead, so it never stands faint and still through
 * the pause (13's fifth condition stood at 1.10:1 through the pause after 「必须全部成立」: the picture gate's text
 * contrast, 27 November). */
export const later = (t, at, delay, d = 0.4, { whole = false } = {}) => {
  const start = voiceTime(arriveAt(at)) + delay,
    held = whole ? pausedAt.find((v) => start < v && v < start + d) : undefined;
  return ramp(voiceTime(t), held ?? start, d);
};
/* A mark that completes another's entrance `delay` seconds later, on the film's clock and brought forward where it
 * must be, so that it is whole before its thought's last word ends: a refusal's cross, or a list's rows coming to full
 * ink. On the voice's clock (`later`) such a mark started as the clock slowed to rest and stood faint through the pause
 * (13.6's cross at 1.67:1 to the cut, 13.3's at 3.86:1: the Chinese reading of the 85ea26e9 preview, findings 1 and 3). */
export const completes = (t, at, delay, d = 0.4) => {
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
