/* 27 evidence is a record (grow.md:76-110, 171-206 at DDWG v10.0.3): what counts as evidence, its nine kinds and the
 * leads that are not; the records this period's work left; the tiers read at the member's own grade, D's conditions,
 * the questions of C, B, A and S and what A and S rest on; one grade and one body of evidence, one tier, with no
 * quota. Thirteen stages in three modules; every change stands on an anchor of the script; no stage has a frame (D-69). */

import { saidAt } from "../../case/objects.js";
import { en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { evidenceStage, kindsCut, kindsStage, leadsStage, shelfStage } from "./a.js";
import { dStage, kindStage, tiersStage, withinStage } from "./b.js";
import { delegateStage, nextStage, sameStage, stepStage, thresholdStage } from "./c.js";

scenes["27"] = function (s, t) {
  const cut = (...v) => Math.min(...v.map((id) => at(s, id)));
  const cuts = [
    kindsCut(s),
    cut("self"),
    cut("left-by", "delegation"),
    cut("read-at"),
    cut("any", "whatever", "is-d"),
    cut("adjacent"),
    // 27.8 cuts in on 「能否到 C」 / "for C", the words that name its first mark; 27.7's picture holds over
    // 「在本职级之内」 / "Within the member's grade" (the second pass: a cut on the words naming the stage's first mark).
    cut("for-c"),
    cut("a-and-s"),
    cut("a-must"),
    // In Chinese 27.12's stage cuts in on 「同样的证据」, the second of its first two marks' words, so the stage does
    // not open thin for two seconds; 27.11's picture holds over 「同样的职级」 (the second pass: a cut may move to
    // another word of its thought).
    en ? cut("same") : saidAt(s, "same", "同样的证据"),
    // 27.13 cuts in on 「每个评定等级，也指向下一步」, the words that name its ladder; it holds to 27.14's clause.
    cut("next-step"),
    // 27.14 cuts in on 「只能委托给」, the words that name its gear and its first member; 27.13's picture holds to it.
    cut("delegated-ok"),
  ];
  const stages = [
    evidenceStage,
    kindsStage,
    leadsStage,
    shelfStage,
    tiersStage,
    dStage,
    kindStage,
    withinStage,
    nextStage,
    thresholdStage,
    sameStage,
    stepStage,
    delegateStage,
  ];
  stages.forEach((stage, i) => {
    const q = (i ? stageIn(t, cuts[i - 1]) : 1) * (i < cuts.length ? stageOut(t, cuts[i]) : 1);
    stage(s, t, q);
  });
};
