/* Sentence shots: a spoken sentence is one shot of the picture, cut from the next on its first word (design.md,
 * Decision 1). The sentences come from the segment's utterance groups, matched to its aligned words, so a shot's time
 * is the first word the sentence is spoken on and its end the next sentence's. A shot stands from the cut on its
 * entering word until the cut on the word that replaces it, as every stage of the film cuts on a word. */

import { line } from "filmkit/drawing/strokes.js";
import { ramp } from "filmkit/timing/easing.js";
import { STAGE_CUT, stageIn, stageOut } from "filmkit/timing/stages.js";
import { layout } from "../canvas.js";
import { P } from "../palette.js";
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
 * the caption band, centred on the content centre, so the frame's lit box holds the frame's balance through every
 * shot of a scene, and a slider that rides along the bottom rule back and forth, so a held shot is never a still
 * picture. The ground stands for the whole scene from its first shot's cut, so it never dips at a sub-shot cut.
 * The rules are two open strokes, not one closed outline: the frame audit reads a closed outline or a fill as a
 * container whose contents must fill half of it, and a mark that encloses the shot's marks as the name of all of them.
 * They are drawn quiet, under the ink at which the frame audit counts a mark as firm (alpha 0.35) and the motion audit
 * weighs a cut (ink 60): a firm rule would be named by a late name near it and wait as a seat, and would keep a cut
 * from being read as one. The top rule stays clear of the head band; the bottom rule sits under the lowest name the
 * scenes draw, and the slider, a dark gap inside the bottom rule's own height, meets no text and no name. */
const GROUND = {
  x0: 160,
  x1: 1760,
  top: 132,
  bottom: 896,
  width: 16,
  ink: 0.26,
  slider: 120,
  gap: 0.35,
  pace: 140,
  fade: 0.4,
};
export function drawShotGround(s, t) {
  const spans = layout.shotSpans;
  if (!spans?.length) return;
  const { x0, x1, top, bottom, width, ink, slider, gap, pace } = GROUND;
  const first = spans.reduce((a, b) => ((b.enter ?? s.start) < (a.enter ?? s.start) ? b : a));
  const start = (first.enter ?? s.start) + STAGE_CUT,
    opening = first.enter === null || first.enter < s.voice_start + 0.5,
    alpha = opening ? ramp(t, start, GROUND.fade) : 1;
  if (alpha <= 0) return;
  line(x0, top, x1, top, { color: P.ink, width, alpha: alpha * ink, cap: "butt" });
  line(x0, bottom, x1, bottom, { color: P.ink, width, alpha: alpha * ink, cap: "butt" });
  const span = x1 - x0,
    half = slider / 2,
    phase = ((t - s.start) * pace) / span,
    q = 1 - Math.abs(1 - (phase % 2)),
    x = x0 + slider + q * (span - 2 * slider);
  line(x - half, bottom, x + half, bottom, { color: P.ground, width, alpha: alpha * gap, cap: "butt" });
}
