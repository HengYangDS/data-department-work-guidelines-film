/* The quiet between thoughts, which no change of the picture may fall into, and the voice's own clock, which rests in
 * it. The library holds the thought joins, the pause hold, the thought's end and the voice clock; the film keeps the
 * fades that hold through a pause, the start of the thought speaking at a time, and the clock's reading in each pause. */

import { ramp } from "filmkit/timing/easing.js";
import { HOLD, pauseHold, thoughtJoins, voiceTime } from "filmkit/timing/pauses.js";

/* Visible from `a` to `b`. A fade that would run into the quiet between two thoughts waits for the next thought's
 * words (see pauseHold), so neither edge changes the picture in a pause. */
export const span = (t, a, b, fade = 0.45) =>
  ramp(t, pauseHold(a, fade), fade) * (1 - ramp(t, pauseHold(b - fade, fade), fade));
/* The first word's start of the thought speaking at `at` (a cue may lead its word by a little), or -Infinity in the
 * film's first thought. */
export const thoughtStart = (at) => {
  let start = -Infinity;
  for (const [, next] of thoughtJoins) {
    if (next > at + 0.2) break;
    start = next;
  }
  return start;
};
/* The voice clock's reading through each pause between thoughts, where it stands still. */
export const pausedAt = thoughtJoins.map(([end, next]) =>
  voiceTime(Math.min(end + HOLD, (end + next) / 2)),
);
