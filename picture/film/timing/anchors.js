/* Anchors: the times of the words a script marks by id (filmkit.narration.anchors). A scene names a moment by its id
 * and reads its times from the segment's own `anchors` object, never from a copy, so the engine's checks see each id a
 * picture reads. The clause a name is said in is found by counting the segment's spoken letters and digits, as cue()
 * does; the anchor's `units` are used for that clause logic alone. */

import { phraseEnd, units } from "./cues.js";

const clauses = new Map();
function clauseEnds(s) {
  if (!clauses.has(s.id)) {
    const ends = [];
    let n = 0;
    for (const ch of s.spoken_text ?? s.text) {
      if (/[\p{L}\p{N}]/u.test(ch)) n += units(ch).length;
      else if (/[，。；：！？,.;:!?]/u.test(ch)) ends.push(n);
    }
    clauses.set(s.id, ends);
  }
  return clauses.get(s.id);
}
const kept = new Set();
/* The anchor `id` of segment s, as the timeline holds it; an id the script does not mark is refused. */
export function anchor(s, id) {
  const a = s.anchors?.[id];
  if (!a) throw Error(`Segment ${s.id} marks no anchor ${id}`);
  return a;
}
/* When the voice says the anchor's words: the start of the first of them, or with `end` the end of the last. A name
 * keeps its emphasis until the clause that says it has been spoken, for at most 4.5 s, as with a spoken cue. */
export function at(s, id, { end = false } = {}) {
  const a = anchor(s, id);
  const key = `${s.id}:${id}`;
  if (!kept.has(key) && Array.isArray(a.units)) {
    kept.add(key);
    const clause = clauseEnds(s).find((n) => n >= a.units[1]) ?? Infinity;
    let cursor = 0,
      said = a.end;
    for (const w of s.words) {
      cursor += units(w.text).length;
      if (cursor >= clause) {
        said = w.end;
        break;
      }
    }
    phraseEnd.set(
      a.start,
      Math.max(
        phraseEnd.get(a.start) ?? 0,
        Math.min(said, a.start + 4.5),
        a.end,
      ),
    );
  }
  return end ? a.end : a.start;
}
/* Several anchors at once, in the order given. */
export const ats = (s, ids) => ids.map((id) => at(s, id));
/* The times at which `n` parts of a long label join it while its anchor's words are said: the first on the anchor's
 * first word and the others at even steps through its span, so a long phrase builds as it is spoken without the
 * picture quoting its words. */
export function spanParts(s, id, n) {
  const a = anchor(s, id),
    from = at(s, id);
  return [...Array(n)].map((_, k) => from + ((a.end - a.start) * k) / n);
}
/* The segment's spoken units and, for each, the start of the word that says it. */
const spokenUnits = new Map();
function spoken(s) {
  if (!spokenUnits.has(s.id)) {
    let text = "";
    const starts = [];
    for (const w of s.words) {
      const u = units(w.text);
      text += u;
      for (let k = 0; k < u.length; k++) starts.push(w.start);
    }
    spokenUnits.set(s.id, { text, starts });
  }
  return spokenUnits.get(s.id);
}
/* The time each authored part of a long label is said, near the anchor `id`: the start of the word that says the
 * part's first unit, found in the segment's spoken units from the anchor on (the first part may open a few words
 * before it and end where it begins), and never before the anchor's own first word. A part not said there is refused. */
export function partTimes(s, id, parts) {
  const a = anchor(s, id),
    from = at(s, id),
    { text, starts } = spoken(s);
  let cursor = null;
  return parts.map((part) => {
    const u = units(part);
    if (!u) return from;
    const k = text.indexOf(
      u,
      cursor ?? Math.max(0, (a.units?.[0] ?? 0) - u.length),
    );
    if (k < 0)
      throw Error(
        `Segment ${s.id} does not say ${JSON.stringify(part)} at ${id}`,
      );
    cursor = k + u.length;
    return Math.max(from, starts[k]);
  });
}
