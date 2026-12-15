/* Names: the gap and leading every name keeps, how a name is broken into balanced lines, and a name set as one
 * block at its anchor. */

import { labelSize, measure, text } from "../drawing/strokes.js";
import { box } from "../layout.js";
import { LABEL, P } from "../palette.js";

/* Visual system. A stage shows one structure, and its names stay with their marks while the stage stands, so a
 * structure is seen whole and never loses its words. Every name is placed by the rule of the structure it belongs to
 * (a rail, a ring, a column), at one gap from its mark and on one shared baseline or edge, so no scene sets words by
 * hand. Relations are carried by position, alignment and containment; where a relation must be drawn, it follows the
 * grid in straight runs and quarter turns, draws on from its source and ends in a quiet point, not an arrowhead. */
export const NAME_GAP = 22,
  LEADING = 1.3;
/* The rule a wrapped name keeps at rest, the one filmkit's picture gate holds every wrapped label to (its frame audit's
 * typography/breaks.mjs, with the film's [picture.wrapping], which keeps the engine's shares), stated once here for
 * every name the film sets. Within a block of lines, a line other than the last spans at least four fifths of the
 * widest and the last at least three fifths, each measured on its ink as the gate measures it, less the blank half em
 * of a full-width mark hung at either end of a Chinese line. An English name breaks at a phrase: no line but the last
 * ends on a word that leads into the words after it (an article, determiner, preposition, conjunction, relative or
 * question word, or an auxiliary: the engine's English lead words, word for word), and a name of three or more words
 * leaves more than one word on its last line. A Chinese line opens on no closing mark. */
const LEADS = new Set(
  (
    "a an the of in on at by to for with from into onto over under about after before between through " +
    "without within against per via as than like and or but nor its their his her our your my this that these those each " +
    "every any no some which who whose whom what when where why how whether if because although though while unless " +
    "until since is are was were be been can will would should may must not"
  ).split(" "),
);
const LINE_SHARE = 0.8,
  LAST_SHARE = 0.6;
const HAN = /[一-鿿]/u,
  CLOSING = "、，。；：！？）」』”》】’…",
  OPENING = "（「『“《【",
  CLOSES = new RegExp(`[${CLOSING}]$`, "u"),
  OPENS = new RegExp(`^[${OPENING}]`, "u"),
  OPENS_CLOSED = new RegExp(`^[${CLOSING}]`, "u");
/* The words of a line, its runs between spaces that hold a letter or a digit, and a word without its punctuation. */
const wordsOf = (v) =>
  v
    .trim()
    .split(/\s+/u)
    .filter((w) => /[\p{L}\p{N}]/u.test(w));
const bare = (v) =>
  v
    .toLowerCase()
    .replaceAll("’", "'")
    .replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "");
/* The breaks of an English name's lines that divide a phrase: a break is at a phrase where the line before ends on a
 * mark (a comma, semicolon or colon) or the line after opens on a lead word; any other break divides one. Of the
 * settings that keep the rule, the shared setter takes one that divides fewer (the readings of the 0.35.0 previews:
 * "owner, due / time" read as two phrases). */
export const dividedPhrases = (lines) =>
  HAN.test(lines.join(""))
    ? 0
    : lines
        .slice(1)
        .filter((v, i) => !/[,;:]$/u.test(lines[i].trim()) && !LEADS.has(bare(wordsOf(v)[0] ?? "")))
        .length;
export const phraseBreaks = (lines) =>
  lines.slice(0, -1).every((v) => !LEADS.has(bare(wordsOf(v).at(-1) ?? ""))) &&
  (lines.flatMap(wordsOf).length < 3 || wordsOf(lines.at(-1)).length > 1);
/* A line's span as the gate measures it: its advance width, which the picture gate's headless canvas and the native
 * canvas both take from the film's declared faces, so the lines the gate judges are the lines the film renders; less
 * the blank half em of a full-width mark at either end of a Chinese line. */
export const lineSpan = (v, size = LABEL) =>
  measure(v, size) - (HAN.test(v) ? 0.5 * labelSize(size) * (CLOSES.test(v) + OPENS.test(v)) : 0);
export function evenBlock(
  lines,
  size = LABEL,
  spans = lines.map((v) => lineSpan(v, size)),
  margin = 0,
) {
  const top = Math.max(...spans);
  return (
    spans.slice(0, -1).every((w) => w >= (LINE_SHARE + margin) * top) &&
    spans.at(-1) >= (LAST_SHARE + margin) * top
  );
}
/* Whether a name's lines keep the rule. */
export function keepsRule(lines, size = LABEL, spans = undefined, margin = 0) {
  if (lines.length < 2) return true;
  if (!evenBlock(lines, size, spans, margin)) return false;
  return HAN.test(lines.join(""))
    ? lines.slice(1).every((v) => !OPENS_CLOSED.test(v))
    : phraseBreaks(lines);
}
/* Every way to cut `count` units into `n` runs, as the index where each run starts. */
export function runStarts(count, n, from = 0) {
  if (n === 1) return from < count ? [[from]] : [];
  const out = [];
  for (let k = from + 1; k <= count - n + 1; k++)
    for (const rest of runStarts(count, n - 1, k)) out.push([from, ...rest]);
  return out;
}
/* The setting of a name's units (each `{ k, text }`, k the part it belongs to) into lines no wider than `width` that
 * keeps the rule, with the fewest lines from `from` up to two more, and of those the one that divides the fewest
 * phrases, then the narrowest widest line; null where none does. A line starts on no unit without a letter or a digit (a separator stays at the end of the line before),
 * and each line is returned as its pieces, [k, text] for each run of one part's units, its trailing space kept. */
/* A setting is taken with its shares this far inside the rule, so a kerned line on the native canvas, a little
 * narrower or wider than its advances add up to, keeps it too. */
const SET_MARGIN = 0.01;
export function ruledSetting(units, width, size = LABEL, from = 2) {
  const count = units.length,
    starts = units.map((u, i) => i === 0 || /[\p{L}\p{N}一-鿿]/u.test(u.text)),
    texts = new Map(),
    textOf = (a, b) => {
      const key = `${a},${b}`;
      if (!texts.has(key)) {
        const v = units
          .slice(a, b)
          .map((u) => u.text)
          .join("");
        texts.set(key, { v, trimmed: v.trim(), fits: measure(v.trim(), size) <= width });
      }
      return texts.get(key);
    },
    spans = new Map(),
    spanOf = (a, b) => {
      const key = `${a},${b}`;
      if (!spans.has(key)) spans.set(key, lineSpan(textOf(a, b).trimmed, size));
      return spans.get(key);
    };
  for (let n = Math.max(2, from); n <= Math.min(count, from + 2); n++) {
    let best = null;
    for (const cut of runStarts(count, n)) {
      if (!cut.every((a) => starts[a])) continue;
      const ends = [...cut.slice(1), count];
      if (!cut.every((a, i) => textOf(a, ends[i]).fits)) continue;
      const lines = cut.map((a, i) => textOf(a, ends[i]).trimmed),
        ws = cut.map((a, i) => spanOf(a, ends[i]));
      if (!keepsRule(lines, size, ws, SET_MARGIN)) continue;
      const worst = Math.max(...ws),
        divided = dividedPhrases(lines);
      if (!best || divided < best.divided || (divided === best.divided && worst < best.worst - 0.5))
        best = { cut, ends, worst, divided };
    }
    if (best)
      return best.cut.map((a, i) =>
        units.slice(a, best.ends[i]).reduce((pieces, u) => {
          const last = pieces.at(-1);
          if (last && last[0] === u.k) last[1] += u.text;
          else pieces.push([u.k, u.text]);
          return pieces;
        }, []),
      );
  }
  return null;
}
/* A text's units for the setting: English words, each with the space after it and the punctuation before it, and
 * Chinese runs that end at a list or clause mark. */
export const unitsOf = (v, k = 0) =>
  (HAN.test(v) ? v.split(/(?<=[、，。；：])/u) : v.split(/(?<=\s)/u))
    .filter(Boolean)
    .map((text) => ({ k, text }));
/* The lines of a name no wider than `width`, its place. A name that fits stays on one line. Authored lines are kept
 * as written: an array, or a string whose lines are separated by newlines. Otherwise the balanced break below stands
 * where it keeps the rule and divides no phrase that another setting in as many lines keeps whole; where it does not, the name takes the setting of its words (English) or of its runs between
 * marks (Chinese) that keeps the rule in the fewest lines (`ruledSetting`); and where none does within its place, the
 * balanced break stands, so a name stays within its place and a scene changes its place, not its lines.
 *
 * The balanced break: English between words, and a Chinese name only after a list or clause mark, a clause mark before
 * a list mark where its lines fit, so no line begins inside a word. A Chinese name without such a mark breaks between
 * characters. Of the breaks that fit, an English name keeps one at a phrase, and a break whose block keeps its shape is
 * preferred to a more balanced one. */
const NAME_JOINT = /[、，。；：,]$/u,
  CLAUSE_JOINT = /[，。；：,]$/u;
export function wrapName(v, width, size = LABEL) {
  if (Array.isArray(v)) return v;
  if (typeof v === "string" && v.includes("\n")) return v.split("\n");
  if (!Number.isFinite(width) || measure(v, size) <= width) return [v];
  const lines = balancedLines(v, width, size),
    joined = (ruled) =>
      ruled.map((line) =>
        line
          .map(([, text]) => text)
          .join("")
          .trim(),
      );
  if (keepsRule(lines, size)) {
    // A balanced break that divides a phrase gives way to a setting in as many lines that divides fewer.
    if (!dividedPhrases(lines)) return lines;
    const ruled = ruledSetting(unitsOf(v), width, size, lines.length),
      other = ruled && joined(ruled);
    return other && other.length === lines.length && dividedPhrases(other) < dividedPhrases(lines)
      ? other
      : lines;
  }
  const ruled = ruledSetting(unitsOf(v), width, size);
  return ruled ? joined(ruled) : lines;
}
function balancedLines(v, width, size) {
  const latin = !/[一-鿿]/u.test(v),
    tokens = latin ? v.split(/(?<= )/) : [...v],
    splits = [];
  for (let k = 1; k < tokens.length; k++) {
    const a = tokens.slice(0, k).join("").trimEnd(),
      b = tokens.slice(k).join("").trimStart();
    if (!a || !b || /^[、，。；：）”]/u.test(b)) continue;
    splits.push({
      a,
      b,
      joint: !latin && NAME_JOINT.test(a),
      worst: Math.max(measure(a, size), measure(b, size)),
    });
  }
  // A Chinese name splits at a mark whose lines fit, a clause mark first, else at any mark, and between characters
  // only when it has no mark; of the marks, one whose lines fit and keep the block's shape is kept before the others,
  // and then the split whose wider line is narrowest.
  const joints = splits.filter((s) => s.joint),
    fitting = joints.filter((s) => s.worst <= width);
  const clauses = fitting.filter((s) => CLAUSE_JOINT.test(s.a));
  const pool = clauses.length
    ? clauses
    : fitting.length
      ? fitting
      : joints.length
        ? joints
        : splits;
  if (!pool.length) return [v];
  const narrowest = (list) => list.reduce((x, s) => (s.worst < x.worst ? s : x));
  const even =
    latin || pool === splits
      ? []
      : pool.filter((s) => s.worst <= width && evenBlock([s.a, s.b], size));
  const best = narrowest(even.length ? even : pool);
  let lines;
  if (best.worst <= width || tokens.length < 3) lines = [best.a, best.b];
  else {
    const within = (x) => (measure(x, size) <= width ? [x] : balancedLines(x, width, size));
    const [head, ...rest] = within(best.a);
    lines = [head, ...within([...rest, best.b].join(latin ? " " : ""))];
  }
  if (!latin || tokens.length > 16 || (phraseBreaks(lines) && evenBlock(lines, size))) return lines;
  // An English name takes, of the breaks into as many lines that fit, one at a phrase, an even block first.
  const options = runStarts(tokens.length, lines.length)
    .map((starts) =>
      starts.map((k, i) =>
        tokens
          .slice(k, starts[i + 1])
          .join("")
          .trim(),
      ),
    )
    .filter((ls) => phraseBreaks(ls) && ls.every((line) => measure(line, size) <= width))
    .map((ls) => ({
      ls,
      even: evenBlock(ls, size),
      worst: Math.max(...ls.map((line) => measure(line, size))),
    }));
  if (!options.length) return lines;
  const kept = options.filter((o) => o.even);
  return (kept.length ? kept : options).reduce((x, o) => (o.worst < x.worst ? o : x)).ls;
}
/* A name of one or more lines anchored at (x, y): `valign` top hangs it below the point, bottom stands it above, and
 * middle centres it. Its lines share one edge, so a wrapped name stays one block, and it counts as one name. */
/* The ink of a final 、，。；：！？ fills only the left of its em, so a right-aligned line hangs it half an em past the
 * edge and a centred line moves 0.3 em right, and its ink keeps the edge or centre of the other lines. Every name sets
 * its lines by this rule. */
export const hangOf = (line, align, size = LABEL) =>
  /[、，。；：！？]$/u.test(line)
    ? (align === "right" ? 0.5 : align === "center" ? 0.3 : 0) * labelSize(size)
    : 0;
/* A name's whole text from its pieces (its lines, or its authored parts), as its edition reads it: English pieces meet
 * with a space where neither brings one and the next does not open on a closing mark; Chinese pieces meet without one.
 * Every record of the name carries it: the caption's match, the cross's negation and the checks read the name by it. */
export const wholeOf = (pieces) =>
  /[一-鿿]/u.test(pieces.join(""))
    ? pieces.join("")
    : pieces.reduce(
        (w, v) => (w && v && !/\s$/u.test(w) && !/^[\s,.;:!?)\]…]/u.test(v) ? `${w} ${v}` : w + v),
        "",
      );
export function nameText(
  v,
  x,
  y,
  {
    width = Infinity,
    size = LABEL,
    valign = "middle",
    align = "center",
    color = P.muted,
    ...o
  } = {},
) {
  const lines = Array.isArray(v) ? v : wrapName(v, width, size),
    em = labelSize(size),
    step = em * LEADING;
  const top =
    valign === "top"
      ? y + em / 2
      : valign === "bottom"
        ? y - em / 2 - step * (lines.length - 1)
        : y - (step * (lines.length - 1)) / 2;
  lines.forEach((line, k) =>
    text(line, x + hangOf(line, align, size), top + k * step, size, {
      align,
      color,
      ...o,
      whole: wholeOf(lines),
    }),
  );
  return { lines, top: top - em / 2, bottom: top + step * (lines.length - 1) + em / 2 };
}
/* A one-line name's box at the label size, measured, for a layout to place; and a name drawn in the cell a layout gave
 * it, centred in it, or from its left edge with `align: "left"`. */
export const nameBox = (v) => box(measure(v, LABEL), labelSize(LABEL));
export const nameIn = (v, cell, o = {}) =>
  nameText(v, o.align === "left" ? cell.x : cell.x + cell.w / 2, cell.y + cell.h / 2, o);
