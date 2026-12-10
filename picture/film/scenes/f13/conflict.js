/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  documentMark,
  force,
  later,
  personMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import {
  box,
  line,
  stroke,
} from "../../drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import {
  LABEL,
  P,
} from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { ramp } from "../../timing/easing.js";
import {
  ids,
  widest,
} from "./stage.js";

export function conflictStage(s, t, q) {
  if (q <= 0) return;
  const [conflict, owner, technical, grant] = ids(s, [
      "conflict",
      "domain-owner",
      "technical",
      "grant",
    ]),
    lead = q * arrive(t, conflict);
  documentMark(CX - 115, DOC_Y, 70, 90, { alpha: lead });
  documentMark(CX + 45, DOC_Y - 6, 80, 102, { alpha: lead });
  stroke(
    () => {
      ctx.moveTo(CX - 12, DOC_Y + 10);
      ctx.lineTo(CX + 10, DOC_Y + 32);
      ctx.lineTo(CX - 10, DOC_Y + 50);
      ctx.lineTo(CX + 12, DOC_Y + 72);
    },
    { color: P.unknown, width: WEIGHT, alpha: lead },
  );
  nameText(L("含义冲突", "Conflicting meanings"), CX, DOC_Y + 130, { alpha: lead });
  const o = q * arrive(t, owner),
    ownerName = L("经授权的领域负责人", "Authorized domain owners");
  // The way from the conflict to the authorized domain owners stands whole from the cut, as the structure the thought
  // names: it is the ink the opening frame carries (design decision 4), and the two documents alone come to 0.9 % of
  // the band against the gate's 4 %. Its far end takes its mark 1.36 s later, on 「经授权的领域负责人」; marking it from
  // the cut instead measured 152 px off the content centre against the gate's 138 (review finding 8, read on 8 Dec).
  link(CX + 133, DOC_Y + 45, OWNER_AT.x, OWNER_AT.y - 40, {
    route: "hv",
    color: P.authority,
    width: WEIGHT,
    alpha: q,
  });
  personMark(OWNER_AT.x, OWNER_AT.y, { color: P.authority, alpha: o });
  force("must", OWNER_AT.x - widest(ownerName) / 2 - 24, OWNER_AT.y + 58, 32, o);
  nameText(ownerName, OWNER_AT.x, OWNER_AT.y + 58, { alpha: o });
  // A convenient schema does not resolve it (picture words, data.md:250-251).
  const sch = q * later(t, owner, 0.7);
  tableMark(SCHEMA_X - 55, 522, 110, 76, { alpha: sch });
  nameText(L("图省事的表结构", "A convenient schema"), SCHEMA_X, 634, { alpha: sch });
  // The quiet point grows over the ramp's last 35 %, not its last tenth: at a tenth of this 0.4 s ramp the 13 px point
  // went from nothing to whole within one frame and the motion audit read a pop at 688.87 s (8 December).
  link(SCHEMA_X, 516, CX - 123, DOC_Y + 45, {
    route: "vh",
    width: WEIGHT,
    alpha: sch,
    upto: later(t, owner, 0.85),
    land: 0.35,
  });
  cross(SCHEMA_X, 430, 26, { alpha: q * later(t, owner, 1.2), width: WEIGHT });
  // A technical decision cannot grant business or use permission.
  const tech = q * arrive(t, technical),
    g = q * arrive(t, grant),
    tw = L(260, 320),
    tx = L(820, 760);
  tile(L("技术决定", "Technical decision"), tx, TECH_Y, tw, tech, { edge: P.line, size: LABEL });
  link(tx + tw / 2 + 2, TECH_Y, tx + tw / 2 + 150, TECH_Y, {
    width: WEIGHT,
    alpha: g,
    draw: { t, at: grant },
  });
  cross(tx + tw / 2 + 76, TECH_Y, 26, { alpha: q * later(t, grant, 0.4), width: WEIGHT });
  nameText(
    L("授予业务或使用的权限", ["Grant business", "or use permission"]),
    tx + tw / 2 + 172,
    TECH_Y,
    { align: "left", alpha: g },
  );
}

/* The data page's five more lists (13.8): the data page as the map lights it (its approved name, gold); under it the
 * heading with the must bar; five list pages, each with as many rows as its list holds (6, 6, 5, 5, 7) and its name
 * and count under it (picture words for the three the narration does not name, data.md:32-41, 104-128, 202-208,
 * 242-248, 334-343); as "the picture shows each" is said, each page's rows draw on, one page after another. In
 * Chinese the first page is named about 2 s before the last, so the pages stand as close as their names allow and the
 * row a little right of centre: it leans left by half its last step while four stand, right while five do (D-69 rule
 * 3). In English the first page enters on the last word of its name, 0.4 s before the last page enters on its own. */
// The Chinese pages 180 px apart, so the names of neighbouring pages stand 1.5 em and more apart (the Chinese reading
// of 26 November, finding 4), the row 36 px right of centre: its box stands 48 px left while four stand.
// In English each name stands centred under its page and the pages one pitch apart, LIST_PITCH, centred on the
// heading's stem (035o: each name on its page). No setting within the wrapping rule brings the widest name nearer the
// rest ("Six questions / from a signal / to controlled use" 0.79 and 0.76; 035k), and spacing the pages by their names'
// widths, the names 120 px apart, is the engine's gated uneven_pitch ("the trace of spacing by name width": pitch 414
// and 345 px under gaps of 120 px while the three middle pages stand; 035p). The third name stands broken at its phrase,
// "Five kinds / of responsibility", its first line 0.63 of the second against the rule's 0.8, an exception declared in
// the film's configuration (the owner's choice of 1 December 2026): on one line it stood 64 px from the name before it
// and read as one run with it; broken, the names stand 121 to 192 px apart. The fourth name is the labels sheet's
// row 1, three lines (approved 29 November). The Chinese pages keep their 180 px pitch.

const CX = 960,
  DOC_Y = 290,
  OWNER_AT = { x: 1250, y: 560 },
  SCHEMA_X = 640,
  TECH_Y = 750;
