/* 21 two findings (data.md:61-78, 136-171; deliver.md:44-50, 80-93; the occurrence of each branch is the case's own, an
 * extension, derivation-2026-11-23.md:235-237). The first: the corrected values became available only after the
 * simulated decisions, so they are replaced or excluded and the results rerun before use admission (a.js); the rerun
 * changes the scope, and the researcher returns to the head of research (b.js). The second: for other dates there is no
 * delivery, the Agent stops there as delegated, validity stays unproved, and the next step runs from the vendor (c.js).
 * Every change stands on an anchor of the script. */

import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { dutyStage, firstStage } from "./a.js";
import { scopeStage } from "./b.js";
import { exploreStage, gapStage, nextStage } from "./c.js";

scenes["21"] = function (s, t) {
  const [values, scope, other, unknown, limit, explore] = [
      "values",
      "scope",
      "other",
      "unknown",
      "limit",
      "explore",
    ].map((v) => at(s, v)),
    last = Math.min(limit, explore);
  firstStage(s, t, stageOut(t, values));
  dutyStage(s, t, stageIn(t, values) * stageOut(t, scope));
  scopeStage(s, t, stageIn(t, scope) * stageOut(t, other));
  gapStage(s, t, stageIn(t, other) * stageOut(t, unknown));
  nextStage(s, t, stageIn(t, unknown) * stageOut(t, last));
  exploreStage(s, t, stageIn(t, last));
};
