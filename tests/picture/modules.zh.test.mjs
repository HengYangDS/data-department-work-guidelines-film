/** The Chinese edition on the modules under picture/film/ themselves, as authored: each test process loads them once,
 * on one edition's timeline. */
import test from "node:test";
import assert from "node:assert/strict";

import {
  PLAYBACK,
  authoredTimeline,
  emptySpeech,
  openModules,
  scenesThatPaint,
} from "./page.mjs";

const film = await authoredTimeline("zh");
const composition = await openModules("zh", film, PLAYBACK);

test("zh modules paint every authored scene from its own spoken cues", () => {
  assert.equal(scenesThatPaint(composition, film).size, film.segments.length);
  assert.ok(
    composition
      .render(film.duration - 1)
      .texts.some((v) => v.text === "Yang HENG"),
  );
});

test("zh speech never plays over an empty picture of the modules", () => {
  assert.deepEqual(emptySpeech(composition, film), []);
});
