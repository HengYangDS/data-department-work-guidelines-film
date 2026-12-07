/* The screen: which scene stands at each time, and the fade every mark of it carries. The playback draws it; the
 * captions read it, so the caption band yields only to what is on screen. */

import { layout, measuring, sceneFade, setDrawing, wordFade, ctx } from "../canvas.js";
import { contrastOf } from "../drawing/colour.js";
import { scenes } from "../scenes/registry.js";
import { film } from "../timeline.js";
import { ramp } from "../timing/easing.js";
import { push } from "./camera.js";
import { measuringContext } from "./measuring.js";

/* Within a chapter the picture changes as the next voice begins, in the same cut as a stage within a scene: the
 * outgoing scene holds and the incoming one replaces it in one frame, so the change reads as one cut rather than a
 * double exposure or a blink. The cut falls on the incoming scene's first label at reading contrast, no earlier than its
 * first word and at most CUT_LAG after it, so the outgoing picture holds over the first syllables instead of leaving
 * the frame without a legible mark while the new scene waits for its first named place. */
const CUT_LAG = 0.6;
const continues = (i) =>
  i > 0 && film.segments[i - 1].chapter === film.segments[i].chapter;
const firstTexts = new Map();
function firstTextOf(s) {
  if (firstTexts.has(s.id)) return firstTexts.get(s.id);
  const saved = {
    ctx,
    layout,
    sceneFade,
    wordFade,
    scene: window.__sceneId,
    measuring,
  };
  const meter = measuringContext();
  let found = Infinity;
  setDrawing({ measuring: true, ctx: meter });
  try {
    for (
      let t = s.voice_start - 0.3;
      t <= s.voice_start + CUT_LAG + 0.2;
      t += 1 / 60
    ) {
      setDrawing({
        layout: { texts: [], scene: s.id },
        sceneFade: 1,
        wordFade: 1,
      });
      meter.setTransform(1, 0, 0, 1, 0, 0);
      meter.save();
      push(s, t);
      scenes[s.id](s, t);
      meter.restore();
      if (layout.texts.some((v) => contrastOf(v.color, v.alpha) >= 4.5)) {
        found = t;
        break;
      }
    }
  } finally {
    setDrawing(saved);
    window.__sceneId = saved.scene;
  }
  firstTexts.set(s.id, found);
  return found;
}
/* A scene that carries objects across the cut changes on its first word: it draws them where the previous scene
 * left them, so the frame stays continuous, and they leave their old places only once the new scene has been cut in. */
const cutAt = (v) => {
  // The voice clip may open a few hundredths before its first aligned word; the cut waits for the word itself.
  const voice = Math.max(
    v.start,
    v.voice_start,
    v.words?.[0]?.start ?? -Infinity,
  );
  return scenes[v.id]?.carries
    ? voice
    : Math.min(voice + CUT_LAG, Math.max(voice, firstTextOf(v)));
};
const visualStart = (i) =>
  continues(i) ? cutAt(film.segments[i]) : film.segments[i].start;
/* The scene on screen at t: the segment whose time it is (`s`, and the `next`), the segment whose scene is drawn
 * (`shown`; the outgoing scene of a chapter holds until its successor's cut), and the fade every mark of it carries
 * (`keep`; chapters fade through the ground, so checks see what is shown). */
export function onScreen(t) {
  const index = Math.max(
    0,
    film.segments.findLastIndex((v) => v.start <= t),
  );
  const s = film.segments[index];
  const next = film.segments[index + 1],
    prev = film.segments[index - 1];
  let shown = index;
  while (shown > 0 && continues(shown) && t < visualStart(shown)) shown--;
  if (next && continues(index + 1) && t >= visualStart(index + 1))
    shown = index + 1;
  const fadeIn =
    index === 0 || (prev && prev.chapter === s.chapter)
      ? 1
      : ramp(t, s.start, 0.6);
  const fadeOut =
    next && next.chapter === s.chapter ? 1 : 1 - ramp(t, s.end - 0.5, 0.5);
  return { s, next, shown: film.segments[shown], keep: Math.min(fadeIn, fadeOut) };
}
