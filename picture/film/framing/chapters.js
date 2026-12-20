/* Chapters: the library's chapter card, opening and running head, and the film's Illustrative chip: the library's
 * illustrative takes the film's pill, bound here so every scene calls illustrative(alpha). */

import { illustrative as illustrativeChip } from "filmkit/framing/chapters.js";
import { pill } from "../drawing/symbols.js";

export { chapterCard, opensChapter, opening, runningHead } from "filmkit/framing/chapters.js";

export const illustrative = (alpha) => illustrativeChip(alpha, pill);
