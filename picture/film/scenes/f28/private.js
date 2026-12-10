/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  WEIGHT,
  agentMark,
  arrive,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  refusedName,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import {
  box,
  line,
} from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import {
  L,
  en,
} from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import {
  scaleMark,
  turning,
} from "../f26/marks.js";
import { ids } from "./stage.js";

export function privateStage(s, t, q) {
  if (q <= 0) return;
  const [onlySee, withName, agentFile, auto, cite, ...tags] = ids(s, [
      "only-see",
      "with-name",
      "agent-file",
      "auto",
      "cite",
      "period",
      "scope",
      "record",
    ]),
    // The scale and the first who sees it, 本人, enter with the cut on 「只有本人」, the words that name them; the other
    // two keep their words. The cut stood on 「评定等级」 before, 8.5 s ahead of this anchor, and the thought between
    // them stood empty: `confirmStage` now holds those words.
    opening = onlySee,
    lead = q * arrive(t, opening);
  scaleMark(960, 501, 601, 5, { alpha: lead, lit: 2 });
  [
    [L("本人", "The member"), P.ink],
    [L("评定人", "The assessors"), P.ink],
    [L("决策负责人", "The decision owner"), P.authority],
  ].forEach(([v, color], i) => {
    const a = q * (i || en ? later(t, onlySee, 0.25 * i) : arrive(t, opening)),
      x = SEE_X[i];
    personMark(x, 377, { alpha: a, color });
    nameText(v, x, 431, { alpha: a, size: NOTE });
    link(x, 459, 960, 493, {
      width: WEIGHT,
      alpha: a,
      draw: { t, at: i || en ? onlySee + 0.25 * i : opening },
      route: "vhv",
      mid: 476,
      end: false,
    });
  });
  const c = q * arrive(t, cite);
  force("must", 1016, 515, 26, c);
  nameText(L("引用时，必须连同", "Must be cited with"), 1036, 515, {
    align: "left",
    alpha: c,
    size: NOTE,
  });
  [L("时期", "Its period"), L("范围", "Scope"), L("记录", "Record")].forEach((v, i) => {
    const a = q * arrive(t, tags[i]);
    line(990, 553 + i * 30, 1022, 553 + i * 30, { color: P.line, width: WEIGHT, alpha: a });
    nameText(v, 1036, 553 + i * 30, { align: "left", alpha: a, size: NOTE, set: "tags" });
  });
  // Never published with a name, placed in a file an Agent reads, or computed automatically.
  const n = q * arrive(t, withName),
    f = q * arrive(t, agentFile),
    g = q * arrive(t, auto);
  // The three refusals stand in the order said — left, right, then the centre — each on its own words, 1.4 s apart,
  // so for the first half of 28.4 one refusal stands alone. At 555 and 1365 the left one alone put the stage's mass
  // 107.6 px left of the centre for 1.5 s (mass off_centre_mass 1619.50-1621.00, 8 December: the run is 1.5 s at a
  // 0.25 s step, so it was kept). Chinese sets the row at 700, 960 and 1250; English at 700, 1015 and 1300, because
  // its longer names would meet: at 960 "Published with a name" reaches x 806 with its cross at 844, inside
  // "Computed automatically"'s box on the row's baseline (the frame audit read that collision at 1532.1 s on
  // 8 December), and at 1000 that name's ink still stood 1.1 px inside the cross (touching_marks, 15:03). A name of
  // NOTE size is 272 px wide and stands at x minus 21, so at 1015 its ink starts at 858, 14 px clear of the cross, and
  // the right name at 1220, 37 px clear of the centre one's. The left refusal stays at 700 in both, so the run
  // measured above does not move.
  const leftRefusal = 700,
    middleRefusal = L(960, 1015),
    rightRefusal = L(1250, 1300);
  box(leftRefusal - 55, 655, 110, 60, { stroke: P.ink, width: WEIGHT, alpha: n, radius: 4 });
  line(leftRefusal - 37, 675, leftRefusal + 37, 675, { color: P.ink, width: WEIGHT, alpha: n });
  line(leftRefusal - 37, 695, leftRefusal + 11, 695, { color: P.ink, width: WEIGHT, alpha: n });
  refusedName(L("连同姓名公布", "Published with a name"), leftRefusal, 755, {
    alpha: n,
    size: NOTE,
  });
  documentMark(L(1220, 1270), L(636, 614), 52, 64, { alpha: f, rows: 2 });
  agentMark(L(1290, 1340), L(676, 654), { alpha: f, size: 0.55 });
  refusedName(
    L("放进智能体读取的文件", ["Placed in a file", "an Agent reads"]),
    rightRefusal,
    L(755, 739),
    { alpha: f, size: NOTE },
  );
  gearMark(middleRefusal, 685, 24, { alpha: g, turn: turning(t, auto) });
  // The gear's name stays on the row's baseline: a row lower in English moved the stage's lit box 27.5 px down, and
  // the vertical gate read 73.9 px off y 510 for 4.7 s (off_balance and off_centre_vertical on 28.5-28.6,
  // 8 December), where the box stood 46.5 px off before.
  refusedName(L("自动计算", "Computed automatically"), middleRefusal, 755, {
    alpha: g,
    size: NOTE,
  });
}

/* 28.5: an anomaly in a metric (a rust point standing off its line, the line named) must be investigated through cases
 * and mechanisms (a way from the anomaly to a page and a gear, under a must bar), and its way down to being equated
 * directly with individual performance is refused. The stage draws the anomaly and its investigation (v10.1.3, the
 * owner's D-74, 「画面要跟着改的」 row 8: 「这一幕只画指标的异常和它的调查」; the score's ruler and the two rows over it went
 * with their words). Every mark arrives with its words. */

const SEE_X = [700, 960, 1220];
