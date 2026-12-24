/* 07 form follows risk (charter.md:100-118, decide.md:49-58), declared: seven stages, each a tree the engine places.
 * Every change stands on an anchor of the script. The six boundaries cut in on their noun, 「边界」 / "boundaries", not
 * on "six", so the English stage is not still building as it replaces the case. */

import { declareScene } from "filmkit/layout/declared.js";
import { L } from "filmkit/timeline.js";
import { scenes } from "filmkit/scenes/registry.js";
import { saidAt } from "../../case/objects.js";
import { at } from "../../timing/anchors.js";
import "../../declared/kinds.js";
import { placer } from "../../declared/placer.js";
import { formStage, levelsStage, reviewStage, weightsStage } from "../../declared/ch07-risk.js";
import { caseTierStage, lowCallCut, lowCallStage, sixStage } from "../../declared/ch07-case.js";

scenes["07"] = declareScene((s, t) => {
  const [form, levels, review, task] = ["form", "levels", "review", "this-task"].map((id) => at(s, id)),
    six = saidAt(s, "six", L("边界", "boundaries")),
    lowCall = lowCallCut(s);
  return {
    placer: placer(),
    stages: [
      { close: form, ...weightsStage(s, t) },
      { open: form, close: levels, ...formStage(s, t) },
      { open: levels, close: review, ...levelsStage(s, t) },
      { open: review, close: lowCall, ...reviewStage(s, t) },
      { open: lowCall, close: task, ...lowCallStage(s, t) },
      { open: task, close: six, ...caseTierStage(s, t) },
      { open: six, ...sixStage(s, t) },
    ],
  };
});
