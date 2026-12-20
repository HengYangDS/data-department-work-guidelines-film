/** The film's picture tests through the engine's test entry: the authored timelines, the composed composition, the
 * film's modules opened as the render page opens them, and the resolve hooks a test registers to import a film module
 * directly. */
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { engineModule } from "../engine.mjs";

const TESTING = engineModule("picture/testing.mjs");
const { derivedTimeline, openComposition, openModules } = await import(TESTING);

/** Where the engine's drawing library stands, which a film module imports as `filmkit/<path>`. */
const LIBRARY = fileURLToPath(new URL("./library/", TESTING));

/** The entry of the film's modules: the playback. */
export const PLAYBACK = "picture/film/playback.js";

/** A timeline from an edition's script, through the engine's own test entry: every word 0.2 s long, thoughts and scenes
 * joined by short gaps, with the anchors its marks place, so each cue a scene asks for resolves and each of its stages
 * is reached. The tests therefore read no build output and so run before a build. */
export const authoredTimeline = derivedTimeline;

/** The engine's `openComposition(code, timeline)` and `openModules(code, timeline, entry)`. */
export { openComposition, openModules };

/** The resolve hooks the engine's `openModules` registers: `filmkit/<path>` is the engine's library and `film/<path>`
 * the film's picture/film/. A test that imports a film module directly registers them before its import and calls
 * `deregister()` after it. */
export function registerFilmHooks() {
  const root = process.cwd();
  return registerHooks({
    resolve(specifier, context, nextResolve) {
      const library = /^filmkit\/(.+)$/.exec(specifier);
      if (library)
        return { url: pathToFileURL(join(LIBRARY, library[1])).href, shortCircuit: true };
      const film = /^film\/(.+)$/.exec(specifier);
      if (film)
        return { url: pathToFileURL(join(root, "picture/film", film[1])).href, shortCircuit: true };
      return nextResolve(specifier, context);
    },
  });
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
