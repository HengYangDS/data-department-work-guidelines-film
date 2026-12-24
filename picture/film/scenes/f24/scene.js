/* 24 when work may be called complete (deliver.md:52-74; evolve.md:14-76). Each spoken sentence is its own shot and
 * its sub-shots cut on a word of the sentence; no frame holds more than three scene name rows beside the running head
 * and one role colour. The shots live in first.js, second.js and third.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";
import { thirdShots } from "./third.js";

scenes["24"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
  thirdShots(s, t, edge);
};
