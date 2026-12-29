/* The edition's words and layout pair. filmkit 0.55 names every drawn word by id in
 * content/<code>/picture.json and exports only `film` and `word(id)` from filmkit/timeline.js; this module keeps the
 * edition flag the film's layout reads and the edition pair for what is not a drawn word: layout numbers and the
 * spoken words a cue looks for. A word authored in lines declares them joined by "\n", which wordLines splits. */
import { film, word as declared } from "filmkit/timeline.js";

export const en = film.edition === "en";
export const L = (zh, english) => (en ? english : zh);
export const word = (id) => declared(id);
export const wordLines = (id) => declared(id).split("\n");
