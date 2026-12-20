/* Shared helpers of scene 11: the anchors of a list of names, the first word ahead of a mark, and the widest measure of
 * one line. They stood in scene.js until the declared formatter took that file past the 500-line ceiling (10 December
 * 2026), and both files that draw chapter 11 use them. */

import { LABEL } from "../../palette.js";
import { at } from "../../timing/anchors.js";
import { measure } from "filmkit/drawing/strokes.js";

export const ids = (s, names) => names.map((v) => at(s, v));
/* The first word of segment s that starts no more than `lead` seconds before `word`: where a mark may enter ahead of
 * the words that name it and stay within the owner's allowance of 1.5 s (its entrance ramps from 0.15 s before the
 * word it is keyed to). The reading of 26 November, finding 6. */
export const within = (s, word, lead = 1.3) =>
  s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;
export const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
