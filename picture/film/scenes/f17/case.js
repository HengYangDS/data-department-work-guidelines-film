/* The case's release in chapter 7, drawn by the escalation's options (17.5, 17.6) and by the head of research's choice
 * (19.1) at the same places, so the choice lands where the options stood: the time line, the result's card, the
 * report's release and its window. */

import { WEIGHT, backtestCard, documentMark } from "../../case/objects.js";
import { line } from "filmkit/drawing/strokes.js";
import { P } from "../../palette.js";

// Placed for D-69's rule 3 (design.md §14): the card nearer the centre and lower, the release right of centre, so
// each state of 17.5 and 19.1 stands balanced without a frame.
export const LINE_Y = 600,
  PAGE_X = 1120,
  CARD = { x: 540, y: 380, w: 180, h: 100 };

/* The time line the release stands on. */
export const releaseLine = (alpha) =>
  line(280, LINE_Y, 1640, LINE_Y, { color: P.line, width: WEIGHT, alpha });
/* The case's result: its card, the curve the hindsight values (rust). */
export const resultCard = (alpha) =>
  backtestCard(CARD.x, CARD.y, CARD.w, CARD.h, { alpha, name: 0, on: 1, rise: 44 });
/* The report's release: a page on the time line, its stem to its place; gold once it is decided. */
export function releaseMark(alpha, color = P.ink) {
  documentMark(PAGE_X - 36, 470, 72, 90, { alpha, color, rows: 3 });
  line(PAGE_X, 560, PAGE_X, LINE_Y - 4, { color: P.line, width: WEIGHT, alpha });
}
/* The report's release window on the time line: a gold stretch between two short gold bars, as chapter 4 draws it;
 * without its bars (`ends` false) where another gold bar stands just before it, so the window is one mark for its name. */
export function windowMark([a, b], alpha, { ends = true } = {}) {
  line(a, LINE_Y, b, LINE_Y, { color: P.authority, width: WEIGHT * 2, alpha });
  if (!ends) return;
  line(a, LINE_Y - 18, a, LINE_Y + 18, { color: P.authority, width: WEIGHT, alpha });
  line(b, LINE_Y - 18, b, LINE_Y + 18, { color: P.authority, width: WEIGHT, alpha });
}
