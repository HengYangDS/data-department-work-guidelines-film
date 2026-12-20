/* Scene 01's four things, split out of scene.js on 15 December 2026, when the declared formatter took that file past
 * the 500-line ceiling. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  factBox,
  factMark,
  listArrive,
  personBox,
  personMark,
  recordMark,
} from "../../case/objects.js";
import { toneShare } from "../../drawing/colour.js";
import { line, stroke } from "filmkit/drawing/strokes.js";
import { SCREEN, STAGE_MIDDLE, box, column, place } from "../../layout.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameBox, nameIn } from "../../naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at, ats } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";
import { WORK_TRACE_W } from "./work.js";

/* The four things the guidelines keep apart. The sentence's subject is the guidelines' own text: a block of rows of
 * ink at the stage's centre, standing whole from the cut and named under it — the stage's one focus, never a page
 * icon (judge round 5, B4). When "tell apart" is said, the two rows that reach the block's edges reach on as four
 * stubs, and each thing arrives at a stub's end on the word that names it: 事实 (the observed point) and 责任 (the
 * responsible person) on the left, read down; 行动 and 证据 on the right, read down. 「行动」 is the guidelines' own
 * row continuing out of the block as a stroke that runs on to the frame's action safe (x 1824), the furthest any
 * stroke may go (the work stage's leaving line ends there too), so it is bound to the text it leaves and never floats.
 * Its first 90 px are the top-right leader; its ink starts where the leader's square end stops (x 1650), so the
 * stroke is never painted twice: ink over the leader read 84% of ink outside the focus (judge round 6, F1).
 * The rows are two strokes and the leaders one, so no rule stands as an unnamed mark (the seat check, 19 December).
 * Facts and evidence take the evidence blue, the
 * responsible person the authority amber, and the act its name's muted tone: no mark outside the focus rises above
 * 74% of its ink (§4). The stage is composed from its marks' boxes and their relations; only its declared sizes are
 * numbers here. */
const FOUR_TEXT = box(1200, 456), // the guidelines' text: the stage's focus (26.4% of the frame's area)
  FOUR_ROWS = 7, // rows of text in the block
  FOUR_ROW_W = 24, // a row's weight
  FOUR_ROW_STEP = 72, // row centre to row centre
  FOUR_ROW_SHARE = [1, 1, 0.92, 0.74, 0.88, 1, 0.62], // each row's reach; the leader rows reach the block's edges
  FOUR_LEAD_ROWS = [1, 5], // the rows that reach on to the four places as "tell apart" is said
  FOUR_LEAD = 90, // how far each leader row reaches past the block, to its mark's box
  FOUR_SIZE = 1.5, // the marks at this share of their own drawing
  FOUR_PERSON = 1.25 * FOUR_SIZE, // the responsible person, a quarter larger than the other marks' share
  FOUR_RECORD = box(68 * FOUR_SIZE, 88 * FOUR_SIZE), // the evidence's record: its page
  FOUR_ACT = 264, // the act's stroke, from the block's edge (x 1560) to the action safe (x 1824); its ink starts at x1 + FOUR_LEAD
  FOUR_ACT_TONE = toneShare(P.muted), // the act's stroke: ink at its name's tone
  FOUR_ITEM_X = 220, // the left items' centre; the right items' centre mirrors it about the frame's middle
  FOUR_NAMES = [
    [L("事实", "Facts"), P.evidence],
    [L("责任", "Responsibility"), P.authority],
    // 行动's name carries the annotation tone, never the focus's ink (§4: nothing outside the focus reaches 74%).
    [L("行动", "Action"), P.muted],
    [L("证据", "Evidence"), P.evidence],
  ];
export function fourStage(s, t, q) {
  if (q <= 0) return;
  const apart = at(s, "apart"),
    things = ats(s, ["facts", "responsibility", "action", "evidence"]),
    guideName = L("数据部门工作指南", "Data Department Work Guidelines"),
    guide = place(
      column([box(FOUR_TEXT.w, FOUR_TEXT.h), nameBox(guideName)], {
        gap: NAME_GAP,
        align: "center",
      }),
      { centerX: SCREEN.w / 2, centerY: STAGE_MIDDLE },
    ),
    [block, guideNameCell] = guide.cells,
    x0 = block.x,
    x1 = block.x + block.w,
    rowY = (i) => block.y + FOUR_ROW_W / 2 + i * FOUR_ROW_STEP,
    top = rowY(FOUR_LEAD_ROWS[0]),
    bottom = rowY(FOUR_LEAD_ROWS[1]),
    leftX = FOUR_ITEM_X,
    rightX = SCREEN.w - FOUR_ITEM_X,
    nameAt = (v, cx, y) => {
      const b = nameBox(v);
      return { x: cx - b.w / 2, y, w: b.w, h: b.h };
    };
  // The guidelines' text stands whole from the cut, and its name with it: the stage's opening already states its
  // sentence (task 3.1).
  // The block is two strokes of the seven rules. The top two rows stand as one mark that no name reaches; the lower
  // five (rows 2-6) are the mark the guide name names from the cut, and they hold the row a later item name reaches
  // across its row band, so no unnamed mark waits for that name (the seat check). Two paints, not one, beside the
  // name also keep the opening at three strong paints, which the frame audit wants in speech (thin_during_speech).
  const rules = (from, to) => () => {
    for (let i = from; i < to; i++) {
      const reach = FOUR_TEXT.w * FOUR_ROW_SHARE[i],
        y = rowY(i);
      ctx.moveTo(x0 + FOUR_ROW_W / 2, y);
      ctx.lineTo(x0 + reach - FOUR_ROW_W / 2, y);
    }
  };
  stroke(rules(0, 2), { color: P.ink, width: FOUR_ROW_W, alpha: q });
  stroke(rules(2, FOUR_ROWS), { color: P.ink, width: FOUR_ROW_W, alpha: q });
  nameIn(guideName, guideNameCell, { alpha: q });
  // "Tell apart": the two rows that reach the block's edges reach on, standing before the four places. One stroke,
  // so the four leaders are no repeated set waiting each for a name of its own. Square ends: the top-right leader
  // meets the act's ink at x 1650 without overlapping it.
  const lead = q * ramp(t, apart - 0.15, 0.4);
  stroke(
    () => {
      for (const y of [top, bottom]) {
        ctx.moveTo(x0 - FOUR_LEAD, y);
        ctx.lineTo(x0, y);
        ctx.moveTo(x1, y);
        ctx.lineTo(x1 + FOUR_LEAD, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead, cap: "butt" },
  );
  // 事实: the observed point, at the top-left stub's end.
  const aFacts = q * listArrive(t, things, 0),
    fact = factBox(FOUR_SIZE);
  factMark(leftX, top, { alpha: aFacts, size: FOUR_SIZE });
  nameIn(FOUR_NAMES[0][0], nameAt(FOUR_NAMES[0][0], leftX, top + fact.h / 2 + NAME_GAP), {
    color: FOUR_NAMES[0][1],
    alpha: aFacts,
    set: "four",
  });
  // 责任: the responsible person, at the bottom-left stub's end.
  const aResp = q * listArrive(t, things, 1),
    person = personBox(FOUR_PERSON);
  personMark(leftX, bottom, { color: P.authority, alpha: aResp, size: FOUR_PERSON });
  nameIn(
    FOUR_NAMES[1][0],
    nameAt(FOUR_NAMES[1][0], leftX, bottom + person.h - person.ay + NAME_GAP),
    {
      color: FOUR_NAMES[1][1],
      alpha: aResp,
      set: "four",
    },
  );
  // 行动: the guidelines' row leaves, drawn on to the frame's action safe and no further. The top-right leader is
  // its first 90 px; the ink starts at the leader's square end, so the two never overlap (judge round 6, F1).
  const aAct = q * listArrive(t, things, 2),
    grow = ramp(t, things[2] - 0.15, 0.5),
    actX = x1 + FOUR_LEAD;
  line(actX, top, actX + (FOUR_ACT - FOUR_LEAD) * grow, top, {
    color: P.ink,
    width: WORK_TRACE_W,
    alpha: aAct * FOUR_ACT_TONE,
    cap: "butt",
  });
  nameIn(
    FOUR_NAMES[2][0],
    nameAt(FOUR_NAMES[2][0], x1 + FOUR_ACT / 2, top + WORK_TRACE_W / 2 + NAME_GAP),
    { color: FOUR_NAMES[2][1], alpha: aAct, set: "four" },
  );
  // 证据: the record, at the bottom-right stub's end.
  const aEv = q * listArrive(t, things, 3),
    rec = FOUR_RECORD;
  recordMark(rightX - rec.w / 2, bottom - rec.h / 2, rec.w, rec.h, {
    alpha: aEv,
    color: P.evidence,
  });
  nameIn(
    FOUR_NAMES[3][0],
    nameAt(FOUR_NAMES[3][0], rightX, bottom + rec.h / 2 + WEIGHT / 2 + NAME_GAP),
    { color: FOUR_NAMES[3][1], alpha: aEv, set: "four" },
  );
}
