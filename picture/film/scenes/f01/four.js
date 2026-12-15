/* Scene 01's four things, split out of scene.js on 15 December 2026, when the declared formatter took that file past
 * the 500-line ceiling. */

import {
  PLACE,
  WEIGHT,
  arrive,
  documentBox,
  documentMark,
  factBox,
  factMark,
  listArrive,
  personBox,
  personMark,
  placeFor,
  recordBox,
  recordMark,
} from "../../case/objects.js";
import { toneShare } from "../../drawing/colour.js";
import { line } from "../../drawing/strokes.js";
import { SCREEN, STAGE_MIDDLE, box, column, place, row } from "../../layout.js";
import { beats } from "../../naming/lists.js";
import { NAME_GAP, nameBox, nameIn } from "../../naming/names.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at, ats } from "../../timing/anchors.js";
import { WORK_TRACE_W } from "./work.js";

/* The four things the guidelines keep apart: four columns that never merge, the dividers drawn as "tell apart" is
 * said. Facts and evidence share the blue of what is observed or recorded and are told apart by their marks: an
 * observed point, and a record that holds such points. The stage is composed from its marks' boxes and their relations
 * (layout-sheet.md); only its declared sizes and gaps are numbers here. Decision 6: the guidelines' document is the
 * stage's one focus (its box over 1.5% of the frame), the columns' marks under it at a smaller size, on one pitch that
 * reaches the frame's outer quarters, and the whole stage centred on the stage middle. */
const FOUR_DOC = box(180, 225), // the guidelines' document, the stage's focus (2.0% of the frame): its page
  FOUR_SIZE = 1.5, // the columns' marks at this share of their own drawing
  FOUR_PERSON = 1.25 * FOUR_SIZE, // the responsible person, a quarter larger than the other marks' share
  // The beat that marks "tell apart" rings this far outside the document's corners, and its centreline stays this far
  // above the document's name, so at the beat's widest (3.5 px) its outer stroke clears the name by about 11 px
  // (geometry-check:zh, 2026-12-14: at the columns' name gap the ring crossed the name).
  FOUR_RING_PAD = 15,
  FOUR_RING_CLEAR = 13,
  FOUR_LINE_GAP = 26, // the document's name to the rule under it
  FOUR_ROW_GAP = 31, // the rule to the tallest of the columns' marks
  FOUR_PITCH = 360, // between the columns' centres; the rule spans the four columns' slots
  FOUR_RECORD = box(68 * FOUR_SIZE, 88 * FOUR_SIZE), // the evidence's record: its page
  FOUR_ACT = 131, // the act's line: its length
  FOUR_ACT_TONE = toneShare(P.muted), // the act's line: ink at its name's tone
  // Each column's mark by its own box: what its drawing covers, stroke included. The act's line is a stroke of the
  // work stage's trace weight with round ends, so its box reaches half that weight past each end and to either side.
  FOUR_MARKS = [
    factBox(FOUR_SIZE),
    personBox(FOUR_PERSON),
    { ...box(FOUR_ACT + WORK_TRACE_W, WORK_TRACE_W), ax: WORK_TRACE_W / 2, ay: WORK_TRACE_W / 2 },
    recordBox(FOUR_RECORD.w, FOUR_RECORD.h),
  ],
  FOUR_NAMES = [
    [L("事实", "Facts"), P.evidence],
    [L("责任", "Responsibility"), P.authority],
    // 行动's name carries the annotation tone, never the focus's ink: at ink it outshone the document and with the
    // record's ink outline put three elements at the frame's brightest (the round-5 judge's B1: 44.3% of the frame's
    // ≥ 197 pixels inside the focus box where §4 asks 97%). Its line is drawn apart (FOUR_ACT_TONE above).
    [L("行动", "Action"), P.muted],
    [L("证据", "Evidence"), P.evidence],
  ];
export function fourStage(s, t, q) {
  if (q <= 0) return;
  const head = q * arrive(t, at(s, "guidelines")),
    apart = at(s, "apart"),
    ring = Math.hypot(FOUR_DOC.w, FOUR_DOC.h) / 2 + FOUR_RING_PAD,
    guideName = L("数据部门工作指南", "Data Department Work Guidelines"),
    guideDoc = documentBox(FOUR_DOC.w, FOUR_DOC.h),
    guideGroup = column([guideDoc, nameBox(guideName)], {
      gap: ring - guideDoc.h / 2 + FOUR_RING_CLEAR,
      align: "center",
    }),
    // Each mark one name gap over its own name, and the four names on one line: the columns stand on their feet.
    cells = FOUR_NAMES.map(([name], i) =>
      column([FOUR_MARKS[i], nameBox(name)], { gap: NAME_GAP, align: "center" }),
    ),
    colGroup = row(cells, { pitch: FOUR_PITCH, align: "bottom" }),
    height = guideGroup.h + FOUR_LINE_GAP + FOUR_ROW_GAP + colGroup.h,
    guide = place(guideGroup, { centerX: SCREEN.w / 2, y: STAGE_MIDDLE - height / 2 }),
    [docCell, guideNameCell] = guide.cells;
  documentMark(docCell.x + docCell.ax, docCell.y + docCell.ay, FOUR_DOC.w, FOUR_DOC.h, {
    alpha: head,
    rows: 3,
  });
  nameIn(guideName, guideNameCell, { alpha: head });
  const ruleY = guide.y + guide.h + FOUR_LINE_GAP;
  // "Tell apart": the guidelines' document beats, and the columns follow, each divider with its column's name.
  beats(t, docCell.x + docCell.w / 2, docCell.y + docCell.h / 2, ring, [apart], { alpha: head });
  const things = ats(s, ["facts", "responsibility", "action", "evidence"]),
    cols = place(colGroup, { centerX: SCREEN.w / 2, y: ruleY + FOUR_ROW_GAP }),
    centres = cols.cells.map((c) => c.x + c.w / 2);
  line(centres[0] - FOUR_PITCH / 2, ruleY, centres[centres.length - 1] + FOUR_PITCH / 2, ruleY, {
    color: P.line,
    width: WEIGHT,
    alpha: head,
  });
  // Each column's mark stands at its place from the cut, lit and under the firm floor (`placeFor`), so the stage's box
  // holds its whole height while the document is named (the document alone stood about 95 px over the stage middle for
  // 2 to 3 s); each comes to full ink with its divider and name on its word. The act's line, 2.5 px, is lit only above
  // the floor, so it waits at PLACE, faint, and the other three hold the row.
  cols.cells.forEach((cell, i) => {
    const [name, color] = FOUR_NAMES[i],
      a = q * listArrive(t, things, i),
      ink = Math.max(q * (i === 2 ? PLACE : placeFor(color)), a),
      [markCell, nameCell] = cell.cells,
      x = markCell.x + markCell.ax,
      y = markCell.y + markCell.ay;
    if (i) {
      const divider = centres[i] - FOUR_PITCH / 2;
      line(divider, ruleY, divider, nameCell.y + nameCell.h, {
        color: P.line,
        width: WEIGHT,
        alpha: a,
      });
    }
    if (i === 0) factMark(x, y, { alpha: ink, size: FOUR_SIZE });
    if (i === 1) personMark(x, y, { color, alpha: ink, size: FOUR_PERSON });
    // 「行动」 is a line leaving (design-language §六). The gear the case world draws for an action is the generic icon
    // the design language refuses (rule 8), so the column draws the act itself, at the work stage's trace weight.
    // Its line is ink drawn at its name's tone, not the muted colour itself: a structure colour's alpha is raised by
    // `stroke()` (1 - (1 - a)^2), so at PLACE the muted line drew at 0.51, over the seat check's floor, and stood 2.90 s
    // as a firm mark waiting for its name (zh audit, 2026-12-15).
    if (i === 2)
      line(x, y, x + FOUR_ACT, y, {
        color: P.ink,
        width: WORK_TRACE_W,
        alpha: ink * FOUR_ACT_TONE,
      });
    // The record's outline is the evidence blue, not the focus's ink: 证据 is what is observed and recorded, and it
    // shares the fact ring's blue (this stage's own rule), one tier under the document (§4; round-5 B1).
    if (i === 3) recordMark(x, y, FOUR_RECORD.w, FOUR_RECORD.h, { alpha: ink, color: P.evidence });
    nameIn(name, nameCell, { color, alpha: a, set: "four" });
  });
}
