/* Scene helpers shared by scene.js and the stages split out of it on 10 December 2026, when the declared formatter
 * took scene.js past the 500-line ceiling. */

import { at } from "../../timing/anchors.js";

export const ids = (s, names) => names.map((v) => at(s, v));
