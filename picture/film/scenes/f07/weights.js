/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive, documentMark, force, listArrive, rails, saidAt } from "../../case/objects.js";
import { stroke } from "../../drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { opens as opensScene } from "../../case/objects.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The three weights: three rows between two rails, each its words' force bar (solid for must, hollow for should, none
 * for may), the words, and what they leave to the responsible person. */
const WEIGHT_Y = [400, 520, 640],
  // Fourth pass: in Chinese the names stand 120 px and the notes 60 px further right than first composed, so each row,
  // a short name and its note, keeps the stage's weight within 90 px of the centre as the rows arrive; English keeps
  // its places, its names being longer.
  WEIGHT_X = L(650, 530),
  // In English 15 px further left (pass r1-11b), so the one-line note "Leaves the choice to the responsible person"
  // keeps 10 px from the right rail by the headless width estimate as well as by the film's font.
  NOTE_X = L(960, 885);

export function weightsStage(s, t, q) {
  if (q <= 0) return;
  const [words, weights, must, should, may] = ids(s, [
      "guide-words",
      "weights",
      "must",
      "should",
      "may",
    ]),
    lead = q * Math.max(opensScene(t, s), arrive(t, words));
  nameText(L("指南的用语", "The guidelines’ words"), 960, 250, {
    alpha: q * arrive(t, words),
  });
  nameText(L("三种分量", "Three weights"), 960, 296, {
    color: P.muted,
    alpha: q * arrive(t, weights),
    size: NOTE,
  });
  rails(440, 1480, 340, 700, lead);
  // The three rows' places stand with the rails, so the stage has its extent from the first word.
  stroke(
    () => {
      for (const y of [460, 580]) {
        ctx.moveTo(460, y);
        ctx.lineTo(1460, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  const rows = [must, should, may];
  [
    ["must", L("必须和不得", "Must and must not")],
    ["should", L("应当和不应当", "Should and should not")],
    ["may", L("可以", "May")],
  ].forEach(([kind, name], i) => {
    const a = q * listArrive(t, rows, i);
    force(kind, WEIGHT_X - 30, WEIGHT_Y[i], 44, a);
    nameText(name, WEIGHT_X, WEIGHT_Y[i], {
      align: "left",
      alpha: a,
      set: "weights",
    });
  });
  const note = (id, v, y, o = {}) =>
    nameText(v, NOTE_X, y, {
      align: "left",
      color: P.muted,
      size: NOTE,
      alpha: q * arrive(t, at(s, id)),
      ...o,
    });
  note("must-q", L("不容偏离", "Allow no departure"), WEIGHT_Y[0]);
  note("default", L("默认做法", "Set the default"), WEIGHT_Y[1] - 18);
  note(
    "should-q",
    L("讲明理由可以偏离", "A stated reason allows departure"),
    WEIGHT_Y[1] + 18,
  );
  // One line: with the film's own font it measures 487 px against 580 px of room (fourth pass; the headless estimate
  // had broken it).
  note("may-q", L("把选择留给负责的人", "Leaves the choice to the responsible person"), WEIGHT_Y[2]);
}

/* Risk sets the form, not whether the duty exists: three forms growing with risk, centred, named on its words, and
 * under them the duty's existence, refused as what risk decides, with its must bar. */
export function formStage(s, t, q) {
  if (q <= 0) return;
  const lead = q * arrive(t, at(s, "form"));
  documentMark(610, 440, 64, 80, { alpha: lead, rows: 2 });
  documentMark(900, 412, 84, 108, { alpha: lead, rows: 3 });
  documentMark(1190, 384, 104, 136, { alpha: lead, rows: 4 });
  nameText(L("风险决定的是形式", "Risk determines the form"), 960, 580, {
    alpha: lead,
  });
  // The narration's own negation, under the form as one statement: risk determines the form, not whether the duty
  // exists. A cross on "Whether the duty exists" could read as "no duty".
  nameText(L("不决定义务是否存在", "not whether the duty exists"), 960, 632, {
    color: P.muted,
    alpha:
      q *
      arrive(
        t,
        saidAt(
          s,
          "not-duty",
          L("不决定义务是否存在", "not whether the duty exists"),
        ),
      ),
  });
}
