/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  documentMark,
  personMark,
  recordMark,
  refusedName,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box } from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import {
  L,
  en,
} from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import {
  glide,
  glideTime,
} from "../../timing/pace.js";
import { ids } from "./stage.js";

export function judgeStage(s, t, q) {
  if (q <= 0) return;
  const [separately, original, summaries, reconcile, average, half] = ids(s, [
      "separately",
      "original",
      "summaries",
      "reconcile",
      "average",
      "half",
    ]),
    lead = q * arrive(t, separately);
  // In writing: in Chinese on 书面评定 within its anchor, in English on "in writing", which follows "separately" (035t:
  // on "separately" it stood at half ink 0.75 s before its words).
  const writing = en ? saidAt(s, "separately", "in writing") : saidAt(s, "original", "书面评定"),
    wr = q * arrive(t, writing),
    // In English the two assessors and their name stand RISE px lower until the pages come on "in writing", and glide
    // up to their place as they do, half the glide before the pages begin and half as they come, so the opening does
    // not stand high over an empty lower half and the assessors clear the pages' place before the pages show (pass
    // 041f: in their place they stood alone 1.0 s, the box 184 px over the middle, the English reading of 041e, finding
    // 3; with the glide ending as the pages began, they stood high 0.5 s more).
    rise = en ? RISE * (1 - glide(t, arriveAt(writing) - glideTime(RISE) / 2, RISE)) : 0;
  for (const x of ASSESS_X) {
    personMark(x, 360 + rise, { alpha: lead });
    nameText(L("两人各自", "Each judges separately"), x, 300 + rise, { alpha: lead, size: NOTE });
    nameText(L("书面评定", "In writing"), x, 574, { alpha: wr, size: NOTE });
    documentMark(x - 36, 450, 72, 96, { alpha: wr, rows: 3 });
  }
  const o = q * arrive(t, original);
  recordMark(910, 430, 100, 130, { alpha: o, rows: 4 });
  nameText(L("原始记录", "The original records"), 960, 628, { alpha: o, size: NOTE });
  link(902, 496, ASSESS_X[0] + 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
  link(1018, 496, ASSESS_X[1] - 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
  refusedName(L("摘要", "Summaries"), 960, 360, { alpha: q * arrive(t, summaries), size: NOTE });
  const r = q * arrive(t, reconcile);
  link(ASSESS_X[0], 628, ASSESS_X[1], 628, {
    width: WEIGHT,
    alpha: r,
    draw: { t, at: reconcile },
    route: "vhv",
    mid: 670,
    end: false,
  });
  nameText(L("按证据协调", "Reconcile on evidence"), 960, 706, { alpha: r, size: NOTE });
  refusedName(L("取平均", "Average"), 620, 770, { alpha: q * arrive(t, average), size: NOTE });
  refusedName(L("介于两个评定等级之间的结果", "Half tiers"), 1260, 770, {
    alpha: q * arrive(t, half),
    size: NOTE,
  });
}

/* 28.4: the tier (a scale with its reading) seen by three only: the member, the assessors and the decision owner, a
 * way from each; cited with its period, scope and record (must), three tags beside it; never published with a name,
 * placed in a file an Agent reads, or computed automatically, each refused. */

const ASSESS_X = [620, 1300];
const RISE = 120;
