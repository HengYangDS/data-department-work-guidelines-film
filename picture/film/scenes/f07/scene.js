/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { rails, saidAt } from "../../case/objects.js";
import { en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import { formStage, weightsStage } from "./weights.js";
import { levelsStage } from "./levels.js";
import { lowCallStage, reviewStage } from "./review.js";
import { caseTierStage } from "./case-level.js";
import { sixStage } from "./six.js";

/* No task called low risk to avoid a necessary record; at every level the five must remain clear. The record and
 * the refused call stand in one row at the top; the five, with their must bar, between rails below, the rails
 * standing from the stage's first mark. Fourth pass: the refused tile stands 40 px further left, clear of the right
 * rail, which ran through it (the Chinese reading, finding 3). The rails around the rule of five only were tried and
 * undone: before 「事实、范围……」 / "facts, scope …", 4 s into the stage, the record and the call alone covered 1.7 to
 * 4.2% of the band, under filmkit's thin-run limit of 10%. */
/* Pass r1-11b, Chinese only: the record comes on its own words, 「必要的记录」, and the call at the start of its clause,
 * 「就把任务说成低风险」, so the record does not stand alone at the left for 1.5 s (the engine's mass audit read −163 px
 * for exactly 1.5 s); the stage, its rails with it, cuts in on the first of the two. English says the call first and
 * keeps its times. */
const lowCallTimes = (s) =>
  en
    ? [at(s, "to-avoid"), at(s, "low-call")]
    : [saidAt(s, "to-avoid", "必要的记录"), saidAt(s, "low-call", "就") - 0.15];

const ids = (s, names) => names.map((v) => at(s, v));



scenes["07"] = function (s, t) {
  const [form, levels, review, task, six] = ids(s, [
      "form",
      "levels",
      "review",
      "this-task",
      "six",
    ]),
    lowCall = Math.min(...lowCallTimes(s));
  weightsStage(s, t, stageOut(t, form));
  formStage(s, t, stageIn(t, form) * stageOut(t, levels));
  levelsStage(s, t, stageIn(t, levels) * stageOut(t, review));
  reviewStage(s, t, stageIn(t, review) * stageOut(t, lowCall));
  lowCallStage(s, t, stageIn(t, lowCall) * stageOut(t, task));
  caseTierStage(s, t, stageIn(t, task) * stageOut(t, six));
  sixStage(s, t, stageIn(t, six));
};
