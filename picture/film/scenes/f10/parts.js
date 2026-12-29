/* Scene 10's drawn parts and shared geometry: the six-kind board (three rows of two cells between rails), the change
 * row, the case record and the smallest sufficient model's four steps. */

import { ctx } from "../../canvas.js";
import { WEIGHT, rails } from "../../case/objects.js";
import { line, measure, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, word, wordLines } from "../../wording.js";
import { at } from "../../timing/anchors.js";
import { arrive } from "../../case/arrival.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const alpha = (t, a) => arrive(t, a, 0.4);
export const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));

/* The six kinds: three rows of two cells between rails. */
export const BOARD = { left: 200, right: 1720, top: 200, bottom: 818 },
  CELL_X = [580, 1340],
  ROW_TOP = [200, 406, 612],
  NAME_DY = 30;
export const KINDS = [
  word("scenes.f10.parts.01"),
  word("scenes.f10.parts.02"),
  word("scenes.f10.parts.03"),
  word("scenes.f10.parts.04"),
  word("scenes.f02.parts.12"),
  word("scenes.f01.scene.21"),
];
export const place = (i) => [CELL_X[i % 2], ROW_TOP[Math.floor(i / 2)]];
export function board(t, g) {
  rails(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, g, [960]);
  stroke(
    () => {
      for (const y of ROW_TOP.slice(1)) {
        ctx.moveTo(BOARD.left, y);
        ctx.lineTo(BOARD.right, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: g },
  );
}
/* One cell of the six kinds alone, closed, under its kind's name: the form of the sentences that name one kind (or
 * the four that follow). The six-cell board is drawn and named only in its own sentence. */
export const CELL = { left: 580, top: 260, w: 760, h: 300 };
/* Open rails and two open rules, not a closed box: a closed frame over the shot's names reads as a container whose
 * contents must fill half of it (the engine's underfilled container audit). */
export function cellFrame(g, low = g) {
  rails(CELL.left, CELL.left + CELL.w, CELL.top, CELL.top + CELL.h, g);
  line(CELL.left, CELL.top, CELL.left + CELL.w, CELL.top, { color: P.line, width: WEIGHT, alpha: g });
  line(CELL.left, CELL.top + CELL.h, CELL.left + CELL.w, CELL.top + CELL.h, { color: P.line, width: WEIGHT, alpha: low });
}
export function kind(t, g, i, colour, a, set = "kinds") {
  const [x, top] = place(i);
  nameText(KINDS[i], x, top + NAME_DY, { color: colour, alpha: g * a, set });
}

/* The other four kinds' case statements and what each is stated with. */
export const OTHERS = [
  {
    statement: wordLines("scenes.f10.parts.05"),
    withIt: wordLines("scenes.f10.parts.06"),
  },
  {
    statement: wordLines("scenes.f10.parts.07"),
    withIt: wordLines("scenes.f10.parts.08"),
  },
  {
    statement: wordLines("scenes.f10.parts.09"),
    withIt: wordLines("scenes.f10.parts.10"),
  },
  {
    statement: wordLines("scenes.f10.parts.11"),
    withIt: wordLines("scenes.f10.parts.12"),
  },
];

/* The change row: four places between rails with dividers. */
export const FOUR_X = [480, 800, 1120, 1440];
export function changeFrame(t, g) {
  rails(320, 1600, 410, 700, g);
  stroke(
    () => {
      for (const x of [640, 960, 1280]) {
        ctx.moveTo(x, 420);
        ctx.lineTo(x, 560);
      }
    },
    { color: P.line, width: WEIGHT, alpha: g },
  );
}

/* The case record: writer, hypothesis and observation, the record and the time line. */
export const LINE_Y = 640,
  WRITER_X = L(520, 480),
  HYP_X = L(660, 620),
  REC_X = L(1180, 1240),
  HYP_Y = [415, 475];

/* The smallest sufficient model's four steps. */
export const STEP_X = [400, 773, 1147, 1520];
export const STEPS = [
  [word("scenes.f10.parts.13"), "must"],
  [word("scenes.f10.parts.14"), "should"],
  [word("scenes.f10.parts.15"), "should"],
  [word("scenes.f10.parts.16"), "must"],
];
