/* DDWG: a working guideline explained through its objects, processes and relations. The playback, the film's entry:
 * the frame it draws at each time, from the scene on screen then (framing/screen.js: its cuts and fades). */

import { ctx, layout, resolution, setDrawing } from "./canvas.js";
import { push } from "filmkit/framing/camera.js";
import { onScreen } from "./framing/screen.js";
import { caption } from "./framing/captions.js";
import { chapterCard, opensChapter, runningHead } from "./framing/chapters.js";
import { credits, titleSignature } from "./framing/titles.js";
import { SCREEN } from "./layout.js";
import { P } from "./palette.js";
import { scenes } from "filmkit/scenes/registry.js";
import { refusals } from "./case/objects.js";
import { film } from "filmkit/timeline.js";
import { drawShotGround } from "./timing/shots.js";
import "./scenes/f01/scene.js";
import "./scenes/f02/scene.js";
import "./scenes/f03/scene.js";
import "./scenes/f04/scene.js";
import "./scenes/f05/scene.js";
import "./scenes/f06/scene.js";
import "./scenes/f07/scene.js";
import "./scenes/f08/scene.js";
import "./scenes/f09/scene.js";
import "./scenes/f10/scene.js";
import "./scenes/f11/scene.js";
import "./scenes/f12/scene.js";
import "./scenes/f13/scene.js";
import "./scenes/f14/scene.js";
import "./scenes/f15/scene.js";
import "./scenes/f16/scene.js";
import "./scenes/f17/scene.js";
import "./scenes/f18/scene.js";
import "./scenes/f19/scene.js";
import "./scenes/f20/scene.js";
import "./scenes/f21/scene.js";
import "./scenes/f22/scene.js";
import "./scenes/f23/scene.js";
import "./scenes/f24/scene.js";
import "./scenes/f25/scene.js";
import "./scenes/f26/scene.js";
import "./scenes/f27/scene.js";
import "./scenes/f28/scene.js";
import "./scenes/f29/scene.js";
import "./scenes/pending/scene.js";

/* Marks fade with `fade`; words with `words`, so a stage can keep its marks while its words wait. */
function drawScene(s, t, fade, words = fade) {
  const scene = scenes[s.id];
  if (!scene) throw Error(`Unimplemented scene ${s.id}`);
  // The scene being drawn is published so a checker can attribute every mark to its scene.
  layout.scene = s.id;
  setDrawing({ sceneFade: fade, wordFade: words });
  window.__sceneId = s.id;
  ctx.save();
  push(s, t);
  scene(s, t);
  drawShotGround(s, t);
  ctx.restore();
  layout.scene = null;
  setDrawing({ sceneFade: 1, wordFade: 1 });
  window.__sceneId = null;
}
/* What a scene declares outside itself (`scenes[id].outside`, as the opening's signature): drawn with the scene's fades
 * and just before it, so the frame is painted in the same order, but outside every scene, as the cover and the credits
 * are, so that a check that weighs a scene's marks does not weigh it. */
function drawOutside(s, t, fade, words = fade) {
  const outside = scenes[s.id]?.outside;
  if (!outside) return;
  setDrawing({ sceneFade: fade, wordFade: words });
  // The fades are shared state: a scene's own code that throws must not leave them set for the next frame.
  try {
    outside(s, t);
  } finally {
    setDrawing({ sceneFade: 1, wordFade: 1 });
  }
}
function drawAt(t) {
  setDrawing({ layout: { texts: [], draws: [], crosses: [], scene: null, time: t } });
  ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = P.ground;
  ctx.fillRect(0, 0, SCREEN.w, SCREEN.h);
  const creditStart = film.duration - film.credits_duration;
  if (t >= creditStart) {
    credits(t);
    publish(t);
    return;
  }
  const { s, next, shown: v, keep } = onScreen(t);
  drawOutside(v, t, keep);
  drawScene(v, t, keep);
  refusals(layout);
  // A chapter card already shows while the previous chapter's last scene fades out.
  chapterCard(next && opensChapter(next) && t >= next.start - 0.15 ? next : s, t);
  runningHead(s, t);
  caption(t);
  publish(t);
}
function publish(t) {
  window.__filmLayout = { time: t, texts: layout.texts, draws: layout.draws };
}
window.renderFrame = (t) => drawAt(t + (film.render_offset || 0));
window.renderCover = () => {
  setDrawing({ layout: { texts: [] } });
  ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
  ctx.fillStyle = P.ground;
  ctx.fillRect(0, 0, SCREEN.w, SCREEN.h);
  titleSignature(1);
};
window.__filmScenes = scenes;
window.renderFrame(0);
