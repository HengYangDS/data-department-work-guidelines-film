/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { saidAt } from "../../case/objects.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { formStage, weightsStage } from "./weights.js";
import { levelsStage } from "./levels.js";
import { lowCallCut, lowCallStage, reviewStage } from "./review.js";
import { caseTierStage } from "./case-level.js";
import { sixStage } from "./six.js";

const ids = (s, names) => names.map((v) => at(s, v));

scenes["07"] = function (s, t) {
  const [form, levels, review, task] = ids(s, ["form", "levels", "review", "this-task"]),
    // The six boundaries cut in on their noun, 「边界」 / "boundaries": cut on "six", 1.76 s into the English thought,
    // the stage had just replaced the case at the reviewers' two-second instant and was still building
    // (check-picture:en, 2026-12-14: 07.11 two, 4.9% lit, 8%/-12% off centre); cut on the thought's first words, the
    // Chinese stage stood 2.7 s with nothing lit before 「六条边界」.
    six = saidAt(s, "six", L("边界", "boundaries")),
    lowCall = lowCallCut(s);
  weightsStage(s, t, stageOut(t, form));
  formStage(s, t, stageIn(t, form) * stageOut(t, levels));
  levelsStage(s, t, stageIn(t, levels) * stageOut(t, review));
  reviewStage(s, t, stageIn(t, review) * stageOut(t, lowCall));
  lowCallStage(s, t, stageIn(t, lowCall) * stageOut(t, task));
  caseTierStage(s, t, stageIn(t, task) * stageOut(t, six));
  sixStage(s, t, stageIn(t, six));
};
