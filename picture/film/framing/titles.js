/* Title cards: the film's signature, on the cover and the opening, and its credits. */

import { line, text } from "../drawing/strokes.js";
import { P } from "../palette.js";
import { L, en, film } from "../timeline.js";
import { ramp } from "../timing/easing.js";

/* `dy` moves the whole signature up or down; the cover and the credits keep it where it was (0). */
export function titleSignature(alpha, signed = alpha, dy = 0) {
  text("DDWG", 237, 300 + dy, 300, { bold: true, tracking: -4, alpha, baseline: "top", role: "title" });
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
  titleSignature(a, ramp(t, start + 0.2, 0.5));
  text(L("旁白为合成语音", "Narration: synthetic voice"), 1624, 902, 24, {
    align: "right",
    color: P.muted,
    alpha: ramp(t, start + 0.1, 0.35),
    role: "title",
  });
}
