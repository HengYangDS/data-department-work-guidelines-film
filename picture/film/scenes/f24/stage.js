/* Scene helpers shared by scene.js and the stages split out of it on 10 December 2026. */

import { at } from "../../timing/anchors.js";

export const ids = (s, names) => names.map((v) => at(s, v));
