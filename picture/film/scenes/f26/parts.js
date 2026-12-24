/* Scene 26's shared helpers: anchor times of a sentence, in the sentence's order. */

import { at } from "../../timing/anchors.js";

export const ats = (s, names) => names.map((v) => at(s, v));
