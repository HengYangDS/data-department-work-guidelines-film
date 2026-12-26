/* Scene 10's drawn parts and shared geometry: the six-kind board (three rows of two cells between rails), the change
 * row, the case record and the smallest sufficient model's four steps. */

import { ctx } from "../../canvas.js";
import { WEIGHT, rails } from "../../case/objects.js";
import { line, measure, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";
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
  L("事实", "Fact"),
  L("假设", "Hypothesis"),
  L("推论", "Inference"),
  L("判断", "Judgment"),
  L("决定", "Decision"),
  L("行动", "Action"),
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
export function kind(t, g, i, colour, a) {
  const [x, top] = place(i);
  nameText(KINDS[i], x, top + NAME_DY, { color: colour, alpha: g * a });
}

/* The other four kinds' case statements and what each is stated with. */
export const OTHERS = [
  {
    statement: L(
      ["结果可能依赖模拟决策时还没有的信息"],
      ["The result could depend on information", "unavailable at the simulated decision"],
    ),
    withIt: L(["推理和其他解释"], ["Reasoning and alternative explanations"]),
  },
  {
    statement: L(
      ["这项结果当时的有效性仍未证明"],
      ["The result’s point-in-time validity remains unproved"],
    ),
    withIt: L(["标准、把握和限度"], ["Criterion, confidence and limits"]),
  },
  {
    statement: L(["这次发布不含这项结果"], ["The release goes ahead without this result"]),
    withIt: L(
      ["决策负责人、取舍和重新审视的条件"],
      ["Decision owner, trade-off and revisit condition"],
    ),
  },
  {
    statement: L(
      ["研究员在比对开始之前把假设写进工作记录"],
      ["The researcher writes the hypothesis", "into the work record before any comparison"],
    ),
    withIt: L(["负责人、期限和完成条件"], ["Owner, deadline and completion condition"]),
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
  [L("理清关系", "Model the relationships"), "must"],
  [L("注明来源", "Bind the observations"), "should"],
  [L("检验假设", "Test the hypotheses"), "should"],
  [L("限定结论", "Bound the conclusion"), "must"],
];
