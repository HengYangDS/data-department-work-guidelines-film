/* 22 how far the claim reaches (deliver.md:95-132; data.md:315-330). Every completion claim answers its questions and, where the evidence is missing, is narrowed (a.js); the rerun stands at awaiting verification on the state ladder, which verification does not carry to publication, nor publication to use (b.js); the delivery page and the lists it holds, and passing checks that cannot grant the decisions (c.js). Every change stands on an anchor of the script. */

import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { claimStage, narrowStage } from "./a.js";
import { ladderStage } from "./b.js";
import { grantsStage, pagesStage } from "./c.js";

scenes["22"] = function (s, t) {
  const [short, rerun, page, grants] = ["short", "rerun", "page", "grants"].map((v) => at(s, v));
  claimStage(s, t, stageOut(t, short));
  narrowStage(s, t, stageIn(t, short) * stageOut(t, rerun));
  ladderStage(s, t, stageIn(t, rerun) * stageOut(t, page));
  pagesStage(s, t, stageIn(t, page) * stageOut(t, grants));
  grantsStage(s, t, stageIn(t, grants));
};
