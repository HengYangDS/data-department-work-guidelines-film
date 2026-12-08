/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import { formStage, weightsStage } from "./weights.js";
import { levelsStage } from "./levels.js";
import { lowCallCut, lowCallStage, reviewStage } from "./review.js";
import { caseTierStage } from "./case-level.js";
import { sixStage } from "./six.js";

const ids = (s, names) => names.map((v) => at(s, v));

scenes["07"] = function (s, t) {
  const [form, levels, review, task, six] = ids(s, [
      "form",
      "levels",
      "review",
      "this-task",
      "six",
    ]),
    lowCall = lowCallCut(s);
  weightsStage(s, t, stageOut(t, form));
  formStage(s, t, stageIn(t, form) * stageOut(t, levels));
  levelsStage(s, t, stageIn(t, levels) * stageOut(t, review));
  reviewStage(s, t, stageIn(t, review) * stageOut(t, lowCall));
  lowCallStage(s, t, stageIn(t, lowCall) * stageOut(t, task));
  caseTierStage(s, t, stageIn(t, task) * stageOut(t, six));
  sixStage(s, t, stageIn(t, six));
};
