/* Captions: the cue shown at each time, held across the short gaps of one speech. */

import { text } from "filmkit/drawing/strokes.js";
import { P } from "../palette.js";
import { film } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";

/* Cues less than this apart are lines of one speech: the earlier holds through the gap and the next replaces it in
 * place, so the caption band does not fade to ground and back between them; a cue fades only beside a pause of this or
 * more. Half a second is subtitling practice (Netflix's Timed Text Style Guide, subtitle timing: a gap between
 * subtitles is either two frames or at least half a second, and a subtitle is not held more than half a second past
 * its speech); at 0.3 s the Chinese films' band went dark in 50 gaps of 0.31 to 0.50 s (the 035o readings, item 8 of
 * 035p). */
const CAPTION_JOIN = 0.5;
export function caption(t) {
  const caps = film.captions;
  const joined = (a, b) => a && b && b.start - a.end < CAPTION_JOIN;
  let i = caps.findIndex((v) => v.start <= t && t < v.end);
  if (i < 0)
    i = caps.findIndex((v, k) => v.end <= t && t < caps[k + 1]?.start && joined(v, caps[k + 1]));
  if (i < 0) return;
  const c = caps[i];
  const a =
    (joined(caps[i - 1], c) ? 1 : ramp(t, c.start - 0.04, 0.12)) *
    (joined(c, caps[i + 1]) ? 1 : 1 - ramp(t, c.end - 0.1, 0.1));
  text((c.display_text ?? c.text).trim(), 960, 970, 26, {
    align: "center",
    color: P.ink,
    alpha: 0.94 * Math.max(a, 0.001),
    role: "caption",
  });
}
