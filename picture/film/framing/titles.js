/* Title cards: the film's signature, on the cover and the opening, and its credits. */

import { line, text } from "filmkit/drawing/strokes.js";
import { P } from "../palette.js";
import { L, en, film } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";

/* The title card's place, one for the opening and the cover: 107 px above the signature's drawn place, so its rule and
 * its words keep within 50 px of y 510 (the engine's vertical gate). The cover is the title card, so it is painted at the
 * same place; it was painted at the drawn place until the December edition's round-0 review found the title jump 107 px
 * as play begins (EN-01, material, 8 December). `dy` moves the whole signature; the credits pass 0, the place where the
 * signature closes over the note on the synthetic voice. */
export const TITLE_DY = -107;
export function titleSignature(alpha, signed = alpha, dy = TITLE_DY) {
  text("DDWG", 237, 300 + dy, 300, {
    bold: true,
    tracking: -4,
    alpha,
    baseline: "top",
    role: "title",
  });
  line(260, 652 + dy, 1624, 652 + dy, { color: P.line, width: 2, alpha });
  text(L("数据部门工作指南", "Data Department Work Guidelines"), 260, 724 + dy, en ? 42 : 50, {
    alpha,
    role: "title",
  });
  text("Yang HENG", 1624, 846 + dy, 34, { align: "right", alpha: signed, role: "title" });
}
export function credits(t) {
  const start = film.duration - film.credits_duration;
  const a = ramp(t, start, 0.5);
  titleSignature(a, ramp(t, start + 0.2, 0.5), 0);
  text(L("旁白为合成语音", "Narration: synthetic voice"), 1624, 902, 24, {
    align: "right",
    color: P.muted,
    alpha: ramp(t, start + 0.1, 0.35),
    role: "title",
  });
}
