/** A stand-in for the render page and the film's authored timelines, for the composition's tests. The modules run as
 * themselves, one edition per process, because each reads the timeline of the page it loads in, and film.js runs on
 * the engine's headless runtime. */
import assert from "node:assert/strict";

import { engineModule } from "../engine.mjs";

const { canvasStandIn } = await import(
  engineModule("picture/headless-composition.mjs")
);
const { derivedTimeline } = await import(engineModule("picture/testing.mjs"));

/** A timeline from an edition's script, through the engine's own test entry: every word 0.2 s long, thoughts and scenes
 * joined by short gaps, with the anchors its marks place, so each cue a scene asks for resolves and each of its stages
 * is reached. The tests therefore read no build output and so run before a build. */
export async function authoredTimeline(code) {
  return derivedTimeline(code);
}

/** Load the composition's modules on `film` as the render page would: its timeline on the window, its canvas and film
 * element in the document. Returns `render(t, onPaint)`, as the engine's headless runtime offers it. */
export async function openModules(film) {
  let onPaint = null;
  const context = canvasStandIn((paint) => {
    if (!onPaint) return;
    paint.scene = globalThis.window.__sceneId ?? null;
    onPaint(paint);
  });
  const elements = {
    picture: { getContext: () => context },
    film: { dataset: { width: "1920" } },
  };
  globalThis.window = { FILM: film };
  globalThis.document = { getElementById: (id) => elements[id] };
  await import("../../picture/film/playback.js");
  return {
    render(t, paints = () => {}) {
      onPaint = paints;
      try {
        globalThis.window.renderFrame(t);
      } finally {
        onPaint = null;
      }
      return globalThis.window.__filmLayout;
    },
  };
}

/** The scenes that paint a word while their voice runs, sampled through each segment; every word painted there has a
 * place. */
export function scenesThatPaint(composition, film) {
  const painted = new Set();
  for (const segment of film.segments) {
    for (const q of [0.15, 0.5, 0.85, 1]) {
      const { texts } = composition.render(
        segment.voice_start + q * (segment.voice_end - segment.voice_start),
      );
      for (const v of texts) if (v.scene) painted.add(v.scene);
      assert.ok(
        texts.every((v) => v.bounds.every(Number.isFinite)),
        segment.id,
      );
    }
  }
  return painted;
}

/** Every run of speech longer than half a second over a frame with no firm mark or word of a scene. A firm stroke or
 * fill counts for the scene that paints it, as the film publishes while it draws, so the film's own cuts and camera
 * apply: no scene function is replaced. */
export function emptySpeech(composition, film) {
  let marks = 0;
  const count = (paint) => {
    if (paint.scene && paint.kind !== "text" && paint.alpha > 0.35) marks++;
  };
  const runs = [];
  for (const segment of film.segments) {
    let run = null;
    for (let t = segment.voice_start; t < segment.voice_end; t += 0.1) {
      marks = 0;
      const { texts } = composition.render(t, count);
      const empty = !marks && !texts.some((v) => v.scene && v.alpha > 0.35);
      if (empty) run ??= { segment: segment.id, start: t, end: t };
      if (empty) run.end = t + 0.1;
      if (!empty && run) {
        runs.push(run);
        run = null;
      }
    }
    if (run) runs.push(run);
  }
  return runs
    .filter((run) => run.end - run.start > 0.5)
    .map((run) => `${run.segment}@${run.start.toFixed(1)}`);
}
