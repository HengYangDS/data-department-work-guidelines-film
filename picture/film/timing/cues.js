/* Spoken cues: the times of the words that name each mark, and the clauses they are said in, from the aligned words
 * of each edition. */

import { film } from "filmkit/timeline.js";
import { L } from "../wording.js";

export const units = (v) => v.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
export const phraseEnd = new Map();
// Keyed on the segment itself, so a re-derived timeline that reuses the ids never reads a stale time.
const cueCache = new WeakMap();

/* Clause boundaries of a segment's spoken text, as counts of spoken letters and digits before each boundary. */
const clauseCache = new WeakMap();
/* The ends of s's clauses, in spoken units: the one scan every timing helper shares. */
export function clauseEnds(s) {
  if (!clauseCache.has(s)) {
    const ends = [];
    let n = 0;
    for (const ch of s.spoken_text ?? s.text) {
      if (/[\p{L}\p{N}]/u.test(ch)) n += units(ch).length;
      else if (/[，。；：！？,.;:!?—]/u.test(ch)) ends.push(n);
    }
    clauseCache.set(s, ends);
  }
  return clauseCache.get(s);
}
/* The first word of the clause spoken at `at` (a cue may lead its word by a little): the start of the latest word that
 * begins a clause of its segment at or before `at` + 0.2 s, or -Infinity outside the words. */
const clauseStartCache = new WeakMap();
export function clauseStart(at) {
  const s = film.segments.find(
    (v) => v.words.length && v.words[0].start - 0.5 <= at && at <= v.words.at(-1).end + 0.5,
  );
  if (!s) return -Infinity;
  if (!clauseStartCache.has(s)) {
    const ends = clauseEnds(s),
      starts = [];
    let before = 0,
      previous = 0;
    s.words.forEach((w, k) => {
      if (!k || ends.some((e) => e > previous && e <= before)) starts.push(w.start);
      previous = before;
      before += units(w.text).length;
    });
    clauseStartCache.set(s, starts);
  }
  let start = -Infinity;
  for (const v of clauseStartCache.get(s)) {
    if (v <= at + 0.2) start = v;
    else break;
  }
  return start;
}
/* Spoken cues: the first (or last) word that begins the named phrase in this edition. */
export function cue(s, zh, english, { last = false, end = false } = {}) {
  let memo = cueCache.get(s);
  if (!memo) cueCache.set(s, (memo = new Map()));
  const key = `${zh}:${english}:${last}:${end}`;
  if (memo.has(key)) return memo.get(key);
  const target = units(L(zh, english));
  const spoken = s.words.map((w) => units(w.text)).join("");
  const index = last ? spoken.lastIndexOf(target) : spoken.indexOf(target);
  if (index < 0 || !target) throw Error(`Missing spoken cue ${key}`);
  // A label keeps its emphasis until the clause that names it has been spoken, for at most 4.5 seconds.
  const clause = clauseEnds(s).find((n) => n >= index + target.length) ?? spoken.length;
  let cursor = 0,
    first = null,
    close = null,
    said = null;
  for (const w of s.words) {
    const n = units(w.text).length;
    if (first === null && cursor + n > index) first = w.start;
    if (close === null && cursor + n >= index + target.length) close = w.end;
    if (cursor + n >= clause) {
      said = w.end;
      break;
    }
    cursor += n;
  }
  if (first === null || close === null) throw Error(`Unresolved spoken cue ${key}`);
  phraseEnd.set(
    first,
    Math.max(phraseEnd.get(first) ?? 0, Math.min(said ?? close, first + 4.5), close),
  );
  const value = end ? close : first;
  memo.set(key, value);
  return value;
}
export const cues = (s, pairs) => pairs.map((pair) => cue(s, ...pair));
/* The first word of the named phrase spoken at or after `from`, for phrases the segment repeats. */
export function cueFrom(s, zh, english, from) {
  const target = units(L(zh, english));
  let spoken = "";
  const starts = s.words.map((w) => {
    const at = spoken.length;
    spoken += units(w.text);
    return at;
  });
  const k = s.words.findIndex((w) => w.start >= from - 1e-6);
  const index = spoken.indexOf(target, k < 0 ? spoken.length : starts[k]);
  if (index < 0 || !target)
    throw Error(`Missing spoken cue ${s.id}:${zh}:${english} after ${from}`);
  let i = starts.length - 1;
  while (starts[i] > index) i--;
  return s.words[i].start;
}
