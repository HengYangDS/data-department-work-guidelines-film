/* 19 the decision, and fidelity, clarity, elegance (decide.md:147-186; communicate.md:83-112; the head of research's
 * choice an extension, derivation-2026-11-23.md:232). Each spoken sentence is its own shot; sub-shots cut on a word of
 * the sentence, and no frame holds more than three scene name rows beside the running head and one role colour. The
 * shots live in first.js and second.js. */

import { sentenceShots } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import { firstShots } from "./first.js";
import { secondShots } from "./second.js";

scenes["19"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);
  firstShots(s, t, edge);
  secondShots(s, t, edge);
};
