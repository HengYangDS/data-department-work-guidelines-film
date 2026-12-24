/* 07 form follows risk (charter.md:100-118, decide.md:49-58). Each spoken sentence is its own shot; sub-shots cut on
 * a word of the same sentence, and no frame holds more than three scene names beside the running head and one role
 * colour. The drawn parts live in parts.js and the shots in first.js and second.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";

scenes["07"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
};
