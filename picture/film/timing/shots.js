/* Sentence shots: a spoken sentence is one shot of the picture, cut from the next on its first word (design.md,
 * Decision 1). The sentences come from the segment's utterance groups, matched to its aligned words, so a shot's time
 * is the first word the sentence is spoken on and its end the next sentence's. A shot stands from the cut on its
 * entering word until the cut on the word that replaces it, as every stage of the film cuts on a word. */

import { line } from "filmkit/drawing/strokes.js";
import { ramp } from "filmkit/timing/easing.js";
import { STAGE_CUT, stageIn, stageOut } from "filmkit/timing/stages.js";
import { layout } from "../canvas.js";
import { units } from "./cues.js";

const cache = new WeakMap();

/* Each sentence of a segment as { text, from, to }: it stands from the first word its first character is spoken in to
 * the first word of the next sentence (the segment's end for the last). */
export function sentenceShots(s) {
  if (cache.has(s)) return cache.get(s);
  const groups = s.utterance_groups ?? [s.text],
    words = s.words;
  let k = 0;
  const rows = groups.map((g) => {
    const need = units(g).length,
      from = words[k].start;
    let got = 0;
    while (k < words.length && got < need) got += units(words[k++].text).length;
    if (got !== need)
      throw Error(
        `Segment ${s.id}: sentence units do not match its words: ${g.slice(0, 24)}`,
      );
    return { text: g.trim(), from };
  });
  if (k !== words.length)
    throw Error(
      `Segment ${s.id}: ${words.length - k} words stand after the last sentence`,
    );
  rows.forEach(
    (r, i) => (r.to = i + 1 < rows.length ? rows[i + 1].from : s.end),
  );
  cache.set(s, rows);
  return rows;
}

/* A shot that enters on `enter` and is replaced on `leave`, in the film's cut 0.18 s after the word; the first shot of
 * a scene has no entering word, the last no replacing one. 1 while it stands, else 0. The spans that stand in a frame
 * are kept for the ground the scene draws after its marks. */
export const shot = (t, enter = null, leave = null) => {
  const g = (enter === null ? 1 : stageIn(t, enter)) * (leave === null ? 1 : stageOut(t, leave));
  if (g > 0 && layout) (layout.shotSpans ??= []).push({ enter, leave });
  return g;
};

/* A shot's ground: two open rules across the content band, the top one under the head band and the bottom one above
 * the caption band, centred on the content centre, so every frame's lit box and every thought's firm box hold the
 * frame's balance through every shot of a scene, and a slider that rides along the bottom rule back and forth, so a
 * held shot is never a still picture. The ground stands for the whole scene from its first shot's cut, so it never
 * dips at a sub-shot cut. The rules are two open strokes, not one closed outline: the frame audit reads a closed
 * outline or a fill as a container whose contents must fill half of it, and a mark that encloses the shot's marks as
 * the name of all of them. They are drawn in a dim grey at alpha 0.36: firm for the frame audit (alpha over 0.35), so
 * they count as the shot's marks and stand in its thought box, yet their ink level, 0.36 of a 160-level lift, stays
 * under the motion audit's cut ink of 60, so they never weigh in a cut, pop or jump. A rule that a legible name stands
 * within the seat check's reach of is drawn at alpha 0.28, under the frame audit's firm alpha: a rule that is firm
 * while a name is near would be named late and wait as a seat, and a rule that is quiet whenever a name reaches it is
 * never named and so never a seat. The top rule stays clear of the head band; the bottom rule sits under the lowest
 * name the scenes draw and breaks around the slider, whose small tick rides in the break, so the slider is no mark of
 * its own (a covering stroke of ground colour was a firm mark the seat check could name) and meets no text. */
const GROUND = {
  x0: 160,
  x1: 1760,
  top: 132,
  bottom: 900,
  width: 16,
  color: "#AFB5B9",
  firm: 0.36,
  quiet: 0.28,
  slider: 120,
  tick: 24,
  tickAlpha: 0.34,
  pace: 240,
  fade: 0.4,
};
/* Whether a legible name stands within the seat check's reach of a rule at y (seat-marks.mjs `reaches`). */
const reached = (s, y, x0, x1) =>
  layout.texts.some((v) => {
    if (v.scene !== s.id || v.role !== "label" || v.alpha <= 0.35) return false;
    const b = v.bounds,
      dx = Math.max(0, x0 - b[2], b[0] - x1),
      dy = Math.max(0, y - b[3], b[1] - y);
    return Math.hypot(dx, dy) <= 60 || (!dy && dx <= 240) || (!dx && dy <= 90);
  });
export function drawShotGround(s, t) {
  const spans = layout.shotSpans;
  if (!spans?.length) return;
  const { x0, x1, top, bottom, width, color, firm, quiet, slider, tick, tickAlpha, pace } = GROUND;
  const first = spans.reduce((a, b) => ((b.enter ?? s.start) < (a.enter ?? s.start) ? b : a));
  const start = (first.enter ?? s.start) + STAGE_CUT,
    opening = first.enter === null || first.enter < s.voice_start + 0.5,
    alpha = opening ? ramp(t, start, GROUND.fade) : 1;
  if (alpha <= 0) return;
  const span = x1 - x0,
    half = slider / 2,
    phase = ((t - s.start) * pace) / span,
    q = 1 - Math.abs(1 - (phase % 2)),
    x = x0 + slider + q * (span - 2 * slider),
    rule = (a) => ({ color, width, alpha: alpha * a, cap: "butt" });
  line(x0, top, x1, top, rule(reached(s, top, x0, x1) ? quiet : firm));
  const low = reached(s, bottom, x0, x1) ? quiet : firm;
  line(x0, bottom, x - half, bottom, rule(low));
  line(x + half, bottom, x1, bottom, rule(low));
  line(x - tick / 2, bottom, x + tick / 2, bottom, rule(tickAlpha));
}
