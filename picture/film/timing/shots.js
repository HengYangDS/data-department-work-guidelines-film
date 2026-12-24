/* Sentence shots: a spoken sentence is one shot of the picture, cut from the next on its first word (design.md,
 * Decision 1). The sentences come from the segment's utterance groups, matched to its aligned words, so a shot's time
 * is the first word the sentence is spoken on and its end the next sentence's. A shot stands from the cut on its
 * entering word until the cut on the word that replaces it, as every stage of the film cuts on a word. */

import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { units } from "./cues.js";

const cache = new WeakMap();

/* Each sentence of a segment as { text, from, to }: it stands from the first word its first character is spoken in to
 * the first word of the next sentence (the segment's end for the last). */
export function sentenceShots(s) {
  if (cache.has(s)) return cache.get(s);
  const groups = s.utterance_groups ?? [s.text],
    words = s.words;
  let k = 0;
  const rows = groups.map((g) => {
    const need = units(g).length,
      from = words[k].start;
    let got = 0;
    while (k < words.length && got < need) got += units(words[k++].text).length;
    if (got !== need)
      throw Error(
        `Segment ${s.id}: sentence units do not match its words: ${g.slice(0, 24)}`,
      );
    return { text: g.trim(), from };
  });
  if (k !== words.length)
    throw Error(
      `Segment ${s.id}: ${words.length - k} words stand after the last sentence`,
    );
  rows.forEach(
    (r, i) => (r.to = i + 1 < rows.length ? rows[i + 1].from : s.end),
  );
  cache.set(s, rows);
  return rows;
}

/* A shot that enters on `enter` and is replaced on `leave`, in the film's cut 0.18 s after the word; the first shot of
 * a scene has no entering word, the last no replacing one. 1 while it stands, else 0. */
export const shot = (t, enter = null, leave = null) =>
  (enter === null ? 1 : stageIn(t, enter)) *
  (leave === null ? 1 : stageOut(t, leave));
