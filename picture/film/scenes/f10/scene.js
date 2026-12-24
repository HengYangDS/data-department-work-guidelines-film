/* 10 the six kinds of statement (decide.md:62-76), the reasoning's model and its limits (decide.md:78-145), on the case
 * (an extension, derivation-2026-11-23.md:226). Each spoken sentence is its own shot; sub-shots cut on a word of the
 * sentence or at a fixed pace of it, and no frame holds more than three scene names beside the running head and one
 * role colour. The drawn parts live in parts.js and the shots in first.js and second.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";

scenes["10"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
};
