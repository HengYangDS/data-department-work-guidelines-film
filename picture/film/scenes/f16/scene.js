/* 16 delegation transfers work, not duty (human-agent.md:54-77, 116-180; data.md:168-169). Each spoken sentence is its
 * own shot; sub-shots cut on a word of the sentence, and no frame holds more than three scene name rows beside the
 * running head and one role colour. The shots live in first.js and second.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";

scenes["16"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
};
