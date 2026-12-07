/* The case's words: refused names and the rule that a cross never stands beside a negation, and long phrases built
 * in parts on their own words. */

import { box, labelSize, line, measure, stroke, text } from "../drawing/strokes.js";
import { cross } from "../drawing/symbols.js";
import { growName, growTexts } from "../naming/parts.js";
import { rejectedName } from "../naming/rejected.js";
import { LEADING, nameText, wholeOf } from "../naming/names.js";
import { NOTE } from "../naming/terms.js";
import { LABEL, P } from "../palette.js";
import { ramp } from "../timing/easing.js";
import { partTimes } from "../timing/anchors.js";
import { WEIGHT } from "./weight.js";
import { arrive, arriveAt } from "./arrival.js";
import { force, rowBar, ruleRow } from "./forms.js";

/* A refused name: the full film's placement (`rejectedName`), its cross redrawn at 4 px where that one is 3 px. The
 * cross refuses the words beside it, so they name the act or thing refused and hold no negation: a cross on
 * 「不授予…」 or "Cannot establish…" reads as the opposite of the narration (the chapters 2 and 3 preview, 24 November).
 * Such a phrase is refused here, and the scene that draws it throws. */
// 别 as "do not", not in 别人 ("others"): 「要求别人做超出自己权限的事」 refuses asking others, and holds no negation.
const NEGATED =
  /不|没有|无|未|别(?!人)|勿|\b(no|not|cannot|never|neither|nor|none)\b/iu;
/* The same rule for every cross a scene draws (`cross()`, which records each): no legible label within a name's reach
 * of a cross may hold a negation, or the cross reads as refusing the narration's own refusal (design.md, after §12).
 * Checked on every frame after its scene is drawn; a frame that breaks it throws, naming the scene, cross and words.
 * No scene is excused. */
const REACH = 60;
const apartBy = (a, b) =>
  Math.max(0, a[0] - b[2], b[0] - a[2], a[1] - b[3], b[1] - a[3]);
export function refusals(record) {
  const found = [];
  for (const c of record.crosses ?? []) {
    if (c.alpha < 0.3) continue;
    for (const v of record.texts)
      if (
        v.alpha >= 0.3 &&
        v.role !== "caption" &&
        v.scene === c.scene &&
        apartBy(c.box, v.bounds) <= REACH &&
        NEGATED.test(v.whole)
      )
        found.push({ scene: c.scene, cross: c.box.map(Math.round), words: v.whole });
  }
  if (found.length)
    throw Error(`A cross stands beside a negated phrase: ${JSON.stringify(found)}`);
  return found;
}
export function refusedName(v, x, y, o = {}) {
  const words = (Array.isArray(v) ? v.join(" ") : v).trim();
  if (NEGATED.test(words))
    throw Error(`A cross would negate a negative phrase: ${words}`);
  const { alpha = 1, size = LABEL } = o,
    block = rejectedName(v, x, y, { ...o, mark: 0 }),
    s = Math.min(26, labelSize(size) * 0.9);
  cross(block.right - s / 2, (block.top + block.bottom) / 2, s, {
    alpha,
    width: WEIGHT,
  });
  return block;
}

/* A long phrase of the narration set in authored parts that join it as their words are said: `spans` is one
 * [anchor id, parts] pair or a list of them, each part timed within its anchor (`partTimes`) and arriving from 0.15 s
 * before its words or, at a thought's start, after them (`arriveAt`); set by the full film's growName at the note
 * size, its lines laid out for their whole text. Its lines share one left edge and each part joins in its place, so
 * the block keeps its alignment while it builds; `align` places the block's widest line on x (left from it, centred
 * on it or ending at it). With `centred`, each line is centred on x instead and, unless `wholeLines` is false, joins
 * whole on its first part's words, for a short block that hangs under a mark; with `wholeLines`, each line joins whole
 * on its first part's words in the block's own alignment. `valign` is top by default. */
export function builtNote(
  t,
  s,
  spans,
  x,
  y,
  { align = "left", width = Infinity, size = NOTE, centred = false, wholeLines = centred, ...o } = {},
) {
  const list = typeof spans[0] === "string" ? [spans] : spans,
    parts = [],
    ats = [];
  for (const [id, own] of list) {
    parts.push(...own);
    ats.push(...partTimes(s, id, own).map((v) => arriveAt(v) + 0.15));
  }
  const lines = growTexts(parts, width, size),
    widest = Math.max(
      ...lines.map((line) => measure(line.map(([, v]) => v).join(""), size)),
    ),
    left =
      centred || align === "center"
        ? x - widest / 2
        : align === "right"
          ? x - widest
          : x,
    joins = [...ats];
  if (wholeLines)
    for (const line of lines)
      for (const [k] of line) joins[k] = ats[line[0][0]];
  return {
    ...growName(t, parts, joins, centred ? x : left, y, {
      size,
      width,
      build: true,
      ...o,
      align: centred ? "center" : "left",
    }),
    parts,
    left,
    widest,
    size,
    // When each line begins to join: the join of its earliest part.
    lineJoins: lines.map((line) => Math.min(...line.map(([k]) => joins[k]))),
    first: ats[0] - 0.15,
  };
}
/* The time the words `words` begin within the anchor `id`: a name that is one phrase inside a longer anchor. */
export const saidAt = (s, id, words) => partTimes(s, id, [words])[0];
/* A boundary where a case meets it: a small closed frame in ink, one mark, named by the case beside it. */
export function boundaryFrame(left, top, right, bottom, { alpha = 1 } = {}) {
  box(left, top, right - left, bottom - top, {
    stroke: P.ink,
    width: WEIGHT,
    alpha,
  });
}
/* A rule set in a long phrase of the narration, built in parts on its words (`builtNote`), its block placed on x as
 * `align` says, from `y` down, with its force bar before it (design.md §1, force). The bar stands beside the lines
 * shown and grows as each further line joins (the readings of pass 041a: a bar at the whole block's height stood beside
 * one line). By default it is the block's: from the block's top, one line deep on the rule's first words and a line
 * deeper as each further line joins, em + em × LEADING × the lines joined after the first, set as the block's foot
 * raised by the lines not yet joined, so a one-line rule's bar and a whole rule's are the block's own. With
 * `bar: "row"` it takes the form of the list the rule stands in: `rowBar` tall for the lines joined after the first,
 * centred on the block's middle raised by half the lines not yet joined, so a whole rule's bar is `ruleRow`'s and the
 * rule ends with its list's bar form (pass 041d: one list's rules share one bar form). Returns the block. */
export function builtRule(
  t,
  s,
  spans,
  x,
  y,
  { kind = "must", alpha = 1, align = "center", bar = "block", ...o } = {},
) {
  const block = builtNote(t, s, spans, x, y, { alpha, align, ...o });
  if (kind === "must" || kind === "should") {
    const step = labelSize(block.size) * LEADING,
      joined = block.lineJoins
        .slice(1)
        .reduce((n, at) => n + ramp(t, at - 0.15, 0.4), 0),
      unjoined = block.lines - 1 - joined,
      reach = block.bottom - step * unjoined,
      [middle, h] =
        bar === "row"
          ? [
              (block.top + block.bottom) / 2 - (step * unjoined) / 2,
              rowBar(block.size, joined),
            ]
          : [(block.top + reach) / 2, reach - block.top];
    force(kind, block.left - 24, middle, h, alpha * ramp(t, block.first, 0.4));
  }
  return block;
}
/* A label set whole in its lines, each line joining as its share of the anchor's words is said (`ats`, one a line);
 * its lines are authored, so a long phrase builds on screen as it is spoken. Its lines stand where nameText sets a
 * name's, though it hangs no final mark: centred on x, or starting (`align` left) or ending (right) on it, and centred
 * on y, or hung from it (`valign` top). Pass 041e: the aligned and hung forms, for lines of chapters 6 to 11 that stood
 * more than the film's lead before their words. */
export function builtLabel(
  t,
  lines,
  ats,
  x,
  y,
  { alpha = 1, size = NOTE, color = P.ink, set = null, align = "center", valign = "middle" } = {},
) {
  const parts = Array.isArray(lines) ? lines : [lines],
    em = labelSize(size),
    step = em * LEADING,
    top = valign === "top" ? y + em / 2 : y - (step * (parts.length - 1)) / 2,
    whole = wholeOf(parts);
  parts.forEach((line, k) =>
    text(line, x, top + k * step, size, {
      align,
      color,
      alpha: alpha * arrive(t, ats[Math.min(k, ats.length - 1)]),
      whole,
      set,
    }),
  );
}
