/* 25 signals, emergencies and management (evolve.md:55-64, 97-126, 163-169, 200-229, 231-257). The practice page lists
 * four conditions that require prevention before a failure, three periodic reviews and eight hard risks; high-risk
 * signals are escalated when observed; for a data error, production failure or breach, responsibility falls in two
 * steps: containment by whoever finds it, then the response and follow-through by the person responsible for the
 * affected work, who preserves inputs and versions and escalates when more permission is needed; urgency makes no
 * uncertain result reliable and grants no authority; containment comes before the record when recording first would
 * delay it; the correction is then verified, and repeated exceptions are a mechanism problem; managers protect those who
 * expose problems and may not penalize honest uncertainty, make one person's rescue the norm, or use the guidelines for
 * fault-finding, ceremony or micromanagement; the management system is repaired before a member's capability is blamed.
 * Every change stands on an anchor of the script. This is the skeleton: ten stages and their cuts, drawn in as each
 * stage is written. */

import { at } from "../../timing/anchors.js";
import { en } from "filmkit/timeline.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { pointerStage, signalStage, threatStage } from "./signal.js";
import { firstStage, keepStage, secondStage } from "./duty.js";
import { managersStage, recordStage, repairStage, urgencyStage, verifyStage } from "./response.js";

const ids = (s, names) => names.map((v) => at(s, v));

scenes["25"] = function (s, t) {
  const [
    signal,
    failures,
    first,
    second,
    person,
    urgency,
    recordingFirst,
    controlled,
    managers,
    conflict,
  ] = ids(s, [
    "signal",
    "failures",
    "first",
    "second",
    "person",
    "urgency",
    "recording-first",
    "controlled",
    "managers",
    "conflict",
  ]);
  // 25.11 cuts in on its first mark's words: in Chinese the first case, 「目标冲突」, which opens the thought; in English,
  // which since the round-1 sheet says the rule before the five cases, the management system.
  const repairCut = en ? at(s, "repair") : conflict;
  pointerStage(s, t, stageOut(t, signal));
  signalStage(s, t, stageIn(t, signal) * stageOut(t, failures));
  threatStage(s, t, stageIn(t, failures) * stageOut(t, first));
  firstStage(s, t, stageIn(t, first) * stageOut(t, second));
  secondStage(s, t, stageIn(t, second) * stageOut(t, person));
  keepStage(s, t, stageIn(t, person) * stageOut(t, urgency));
  urgencyStage(s, t, stageIn(t, urgency) * stageOut(t, recordingFirst));
  recordStage(s, t, stageIn(t, recordingFirst) * stageOut(t, controlled));
  verifyStage(s, t, stageIn(t, controlled) * stageOut(t, managers));
  managersStage(s, t, stageIn(t, managers) * stageOut(t, repairCut));
  repairStage(s, t, stageIn(t, repairCut));
};
