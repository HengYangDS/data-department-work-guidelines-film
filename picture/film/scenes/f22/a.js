/* 22.1 and 22.2 (deliver.md:115-121): every completion claim answers the same questions; where the evidence is missing the claim is narrowed, not the wording inflated. The narrowing is drawn on the earlier snapshot's series, with the dates 21.4 leaves without a delivery as the stretch the evidence does not reach, at the same dates as in 21. Every change stands on an anchor of the script, or, for 22.1's way to its questions, on a cue of its own thought. */

import {
  WEIGHT,
  arrive,
  chartOf,
  documentMark,
  extensionTag,
  force,
  refusedName,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
const bracket = (x1, x2, y, o) => {
  line(x1, y, x2, y, o);
  line(x1, y - 12, x1, y + 12, o);
  line(x2, y - 12, x2, y + 12, o);
};

/* 22.1: the claim, a document with the must bar, and the questions it answers, each on its words, on one way from the document; the last, what is left unproved, in the ink of the unproved. No count is drawn: the narration gives none. The claim stands on top at the centre and the questions hang below it in two rows, four then three, in the narration's order (D-69, design.md §14 rule 3). The way from the claim to its questions leaves the document's side and lands on the first row's bar midway between two questions, so it joins no one of them (reading-preview-034-ch6-11-zh.md: it landed 11 px from 「何时」 and read as joining it; straight down from the document's foot it would cross the claim's name, and with the name moved above the document the sync audit read the joined way as a seat); it opens on 「都必须回答」 ("must answer"), so the claim does not stand alone through the first seconds (the engine's cover gates). */
const DOC = { x: 960, y: 380, w: 120, h: 125 },
  BAR_Y = [600, 680],
  ITEM_X = L(
    [
      [570, 830, 1090, 1350],
      [700, 960, 1220],
    ],
    [
      [420, 780, 1140, 1500],
      [600, 960, 1320],
    ],
  ),
  // Where the way lands on the first row's bar: midway between the third and fourth questions.
  WAY_X = (ITEM_X[0][2] + ITEM_X[0][3]) / 2,
  at7 = (k) => (k < 4 ? [ITEM_X[0][k], BAR_Y[0]] : [ITEM_X[1][k - 4], BAR_Y[1]]);
export function claimStage(s, t, q) {
  if (q <= 0) return;
  const [claim, ...asked] = ids(s, [
      "claim",
      "claimed",
      "subject",
      "when",
      "whom",
      "method",
      "covered",
      "unproved",
    ]),
    lead = q * arrive(t, claim),
    title = L("每个完成的说法", "Every completion claim"),
    names = L(
      ["说的是什么", "对象和版本", "何时", "由谁", "用什么方法", "覆盖了什么", "什么没有证明"],
      [
        "What is claimed",
        "Subject and version",
        "Verified when",
        "By whom",
        "By what method",
        "Covering what",
        "Leaving what unproved",
      ],
    );
  documentMark(DOC.x - DOC.w / 2, DOC.y, DOC.w, DOC.h, { alpha: lead, rows: 4 });
  force("must", DOC.x - widest(title) / 2 - 24, DOC.y + DOC.h + 40, 32, lead);
  nameText(title, DOC.x, DOC.y + DOC.h + 40, { alpha: lead });
  // The way: from the claim's side down to the first row's bar, and on through the middle to the second row's bar.
  const answer = cue(s, "都必须回答", "must answer"),
    spine = q * arrive(t, answer),
    side = DOC.x + DOC.w / 2 + 4;
  link(side, DOC.y + DOC.h / 2, WAY_X, BAR_Y[0], {
    route: "hv",
    width: WEIGHT,
    alpha: spine,
    draw: { t, at: answer },
    end: false,
  });
  line(ITEM_X[0][0], BAR_Y[0], ITEM_X[0][3], BAR_Y[0], {
    color: P.line,
    width: WEIGHT,
    alpha: spine,
  });
  line(ITEM_X[1][1], BAR_Y[0], ITEM_X[1][1], BAR_Y[1], {
    color: P.line,
    width: WEIGHT,
    alpha: spine,
  });
  line(ITEM_X[1][0], BAR_Y[1], ITEM_X[1][2], BAR_Y[1], {
    color: P.line,
    width: WEIGHT,
    alpha: spine,
  });
  names.forEach((name, k) => {
    const a = q * arrive(t, asked[k]),
      [x, y] = at7(k);
    link(x, y, x, y + 10, { width: WEIGHT, alpha: a, end: false });
    nameText(name, x, y + 40, {
      alpha: a * listLevel(t, asked, k),
      set: "questions",
      color: k === 6 ? P.unknown : P.ink,
      size: L(LABEL, NOTE),
    });
  });
}

/* 22.2: the earlier snapshot's series without the stretch of dates that have no delivery; that stretch a rust band under the axis, named on its words; the claim narrowed to the dates the evidence reaches (two brackets, one mark, named with the must bar); the claim over the whole series, wording inflated, a muted bracket refused. */
const D = chartOf({ x0: 340, x1: 1580, axis: 440, cy: 320, sy: 0.45 }),
  GAP = [(D.window[0] + D.window[1]) / 2, D.window[1]],
  MIDX = (GAP[0] + GAP[1]) / 2;
export function narrowStage(s, t, q) {
  if (q <= 0) return;
  const [short, narrow, inflate] = ids(s, ["short", "narrow", "inflate"]),
    lead = q * arrive(t, short),
    n = q * arrive(t, narrow),
    w = q * arrive(t, inflate),
    rule = L("必须收窄说法", "The claim must be narrowed");
  illustrative(lead);
  line(D.x0, D.axis, D.x1, D.axis, { color: P.line, width: WEIGHT, alpha: lead });
  trace(D.published(D.x0, GAP[0]), { alpha: lead });
  trace(D.published(GAP[1], D.x1), { alpha: lead });
  // The tag at the series' upper right, where 21.4 and 21.5 place it on the same series (chapter 1's rule for a tag).
  extensionTag(D.x1, 286, lead);
  line(GAP[0], 484, GAP[1], 484, { color: P.unknown, width: WEIGHT, alpha: lead });
  nameText(L("证据不够", "Evidence is missing"), MIDX, 526, { color: P.unknown, alpha: lead });
  bracket(D.x0, D.x1, 596, { color: P.muted, width: WEIGHT, alpha: w });
  refusedName(L("抬高措辞", "The wording inflated"), MIDX, 640, { alpha: w });
  bracket(D.x0, GAP[0] - 12, 720, { color: P.ink, width: WEIGHT, alpha: n });
  bracket(GAP[1] + 12, D.x1, 720, { color: P.ink, width: WEIGHT, alpha: n });
  force("must", MIDX - widest(rule) / 2 - 24, 774, 32, n);
  nameText(rule, MIDX, 774, { alpha: n });
}
