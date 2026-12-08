/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Every change stands on an anchor of the script. */

import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import { valueStage } from "./values.js";
import { contractStage } from "./contract.js";
import { nineStage } from "./nine.js";
import { loopStage } from "./loop.js";
import { mapStage } from "./map.js";

const ids = (s, names) => names.map((v) => at(s, v));



scenes["02"] = function (s, t) {
  const [contract, nine, work, map] = ids(s, [
    "contract",
    "this-contract",
    "work",
    "use",
  ]);
  valueStage(s, t, stageOut(t, contract));
  contractStage(s, t, stageIn(t, contract) * stageOut(t, nine));
  nineStage(s, t, stageIn(t, nine) * stageOut(t, work));
  loopStage(s, t, stageIn(t, work) * stageOut(t, map));
  mapStage(s, t, stageIn(t, map));
};
