/* 13 from a signal to controlled use (data.md:80-134, 238-252, 332-348; the feed proposal, an extension, applies
 * data.md:141-142). Each spoken sentence is its own shot; sub-shots cut on a word of the sentence, and no frame holds
 * more than three scene names beside the running head and one role colour. The shots live in first.js and second.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";

scenes["13"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
};
