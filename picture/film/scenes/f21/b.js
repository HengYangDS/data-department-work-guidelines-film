/* 21.3, the scope changes (deliver.md:47-50, 90-92; that it happens here is an extension, derivation-2026-11-23.md:236): the rerun changes the scope of the work, a small frame round a gear that widens as the scope is said and carries the extension tag; the researcher goes back to the head of research on a gold way, and the conclusion is reframed; the change and the decision go into the record, the change from the frame, the decision from the head. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  extensionTag,
  gearMark,
  personMark,
  recordMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { mix, ramp } from "filmkit/timing/easing.js";

const ids = (s, names) => names.map((v) => at(s, v));
const SCOPE_X = 960,
  RESEARCHER_X = 560,
  HEAD_X = 1360,
  DECISION_Y = 470,
  // The scope's frame and everything under the way 20 px lower than it began, so its extension tag stands 10 px or more
  // clear of the gold decision above and the frame below (tools/tagclear.mjs; the English reading's finding 3).
  DROP = 20,
  NAMES_Y = 748 + DROP;

export function scopeStage(s, t, q) {
  if (q <= 0) return;
  const [scope, researcher, head, reframe, change, recorded] = ids(s, [
      "scope",
      "researcher",
      "head",
      "reframe",
      "change",
      "recorded",
    ]),
    lead = q * arrive(t, scope),
    grow = mix(0, 44, ramp(t, arriveAt(scope), 0.8)),
    r = q * arrive(t, researcher),
    h = q * arrive(t, head),
    rec = q * arrive(t, Math.min(change, recorded));
  illustrative(lead);
  // The scope: a small frame round a gear, widening as the scope is said. It stands at the centre, under the way between
  // the two people, and the record under the researcher, so each state of the stage holds its balance (D-69, design.md
  // §14 rule 3; the engine's gates).
  boundaryFrame(SCOPE_X - 120 - grow, 540 + DROP, SCOPE_X + 120 + grow, 700 + DROP, {
    alpha: lead,
  });
  gearMark(SCOPE_X, 620 + DROP, 34, { alpha: lead });
  extensionTag(SCOPE_X + 120 + grow, 508 + DROP, lead);
  nameText(L("工作的范围", "The scope"), SCOPE_X, NAMES_Y, { alpha: lead });
  // The researcher goes back to the head of research; the conclusion is reframed.
  personMark(RESEARCHER_X, 360, { alpha: r });
  nameText(L("研究员", "The researcher"), RESEARCHER_X, 426, { alpha: r });
  personMark(HEAD_X, 360, { color: P.authority, alpha: h });
  nameText(L("研究负责人", "The head of research"), HEAD_X, 426, { alpha: h });
  link(RESEARCHER_X + 44, 360, HEAD_X - 44, 360, {
    color: P.authority,
    width: WEIGHT,
    alpha: h,
    draw: { t, at: head },
  });
  nameText(
    L("重新界定结论能说什么", "What the conclusion may claim"),
    (RESEARCHER_X + HEAD_X) / 2,
    312,
    { alpha: q * arrive(t, reframe), size: NOTE },
  );
  // The change and the decision go into the record, under the researcher: the change from the scope's frame, the
  // decision, gold, down from the head of research and across over the frame.
  recordMark(RESEARCHER_X - 55, 560 + DROP, 110, 140, { alpha: rec, rows: 3 });
  nameText(L("改变和决定", "The change and the decision"), RESEARCHER_X, NAMES_Y, { alpha: rec });
  link(SCOPE_X - 200, 640 + DROP, RESEARCHER_X + 65, 640 + DROP, {
    width: WEIGHT,
    alpha: q * arrive(t, change),
    draw: { t, at: change },
  });
  link(HEAD_X, 456, RESEARCHER_X + 40, 552 + DROP, {
    route: "vhv",
    mid: DECISION_Y,
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, recorded),
    draw: { t, at: recorded },
  });
}
