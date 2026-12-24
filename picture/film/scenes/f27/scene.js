/* 27 evidence is a record (grow.md:76-110, 171-206 at DDWG v10.0.3). Each spoken sentence is its own shot and its
 * sub-shots cut on a word of the sentence; no frame holds more than three scene name rows beside the running head and
 * one role colour. The shots live in first.js to fourth.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";
import { thirdShots } from "./third.js";
import { fourthShots } from "./fourth.js";

scenes["27"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
  thirdShots(s, t, edge);
  fourthShots(s, t, edge);
};
