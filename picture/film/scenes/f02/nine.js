/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Every change stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import { WEIGHT, agentMark, arrive, arriveAt, personMark, pips } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The nine functions as DDWG 9.3.0 draws them (`data.md:175-194`): six vertical functions side by side along the
 * data value chain, and three horizontal ones as bands across all six, the six named in the table's order and the
 * three below them. The count stands with its pips; the six columns arrive on 六纵 / "six vertical ones", the three
 * bands on 三横 / "three horizontal ones", each set's names one every 0.25 s, since the narration names neither set's
 * members. The bands' outlines rise to ink as "department-wide methods and governance" is said, and the chain's base
 * draws across the six as "trade-offs across the chain" is said. The owner's line under the grid (D-55), what the nine
 * are and are not, stands from the three until the members are named, the contract's reach drawn below it (02.6). */
const SIX = [
  L("信息采集", ["Information", "acquisition"]),
  L("开发生产", ["Development", "and production"]),
  // One line each in English (the wrapping rule, second pass of 27 November): neither name has a two-line break that
  // keeps it, so the English grid's columns are wide enough to hold them (GRID).
  L("分析建模", "Analysis and modeling"),
  L("数据科学", "Data science"),
  L("平台工程", "Platform engineering"),
  L("基础设施", "Infrastructure"),
];

const THREE = [
  L("范式研究", "Paradigm research"),
  L("产品治理", "Product governance"),
  L("运营交付", "Operations and delivery"),
];

// In English the grid spans 120 to 1800 px, its columns 280 px apart, so "Analysis and modeling" (248 px) stands on
// one line 16 px inside its dividers; the Chinese grid keeps 240 to 1680.
const GRID = {
  left: L(240, 120),
  right: L(1680, 1800),
  top: 360,
  names: 414,
  base: 470,
  bandTop: 484,
  band: 50,
  pitch: 60,
  bottom: 650,
};

export function nineStage(s, t, q) {
  if (q <= 0) return;
  const [count, six, three, methods, tradeoffs, binds] = ids(s, [
      "this-contract",
      "six",
      "three",
      "methods",
      "tradeoffs",
      "binds",
    ]),
    head = q * arrive(t, count),
    pitch = (GRID.right - GRID.left) / 6,
    columnAt = (k) => arriveAt(six) + 0.15 + 0.25 * k,
    bandAt = (k) => arriveAt(three) + 0.15 + 0.25 * k;
  // 「全部九类职能」 / "all nine of the department's functions": the heading keeps a phrase of it, wide enough that
  // its pips stand within reach of it. It comes with the stage, on the clause's first words, 「这份契约」 / "The
  // contract", so the stage that cuts in there is named at once (round 0, EN-11).
  nameText(L("全部九类职能", "The department’s functions"), 960, 292, {
    alpha: head,
  });
  pips(
    960,
    334,
    9,
    [
      ...SIX.map((_, k) => ramp(t, columnAt(k) - 0.1, 0.35)),
      ...THREE.map((_, k) => ramp(t, bandAt(k) - 0.1, 0.35)),
    ],
    { alpha: head },
  );
  // The six columns' dividers, one stroke, with the count: the inner ones to the columns' base, the outer two to the
  // grid's bottom, so the stage has its extent before any function is named and the three bands later lie across all
  // six between the outer two.
  stroke(
    () => {
      for (let k = 0; k <= 6; k++) {
        ctx.moveTo(GRID.left + k * pitch, GRID.top);
        ctx.lineTo(GRID.left + k * pitch, k % 6 ? GRID.base - 10 : GRID.bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha: head },
  );
  SIX.forEach((name, k) => {
    nameText(name, GRID.left + (k + 0.5) * pitch, GRID.names, {
      alpha: q * ramp(t, columnAt(k) - 0.15, 0.4),
      size: NOTE,
      set: "six",
    });
  });
  // The chain the six stand along: its base drawn across them on its words.
  link(GRID.left, GRID.base, GRID.right, GRID.base, {
    width: WEIGHT,
    alpha: q * arrive(t, tradeoffs),
    draw: { t, at: tradeoffs },
    end: false,
  });
  // The three bands run across all six, under them, their outlines rising to ink on "department-wide".
  const wide = ramp(t, arriveAt(methods), 0.4);
  THREE.forEach((name, k) => {
    const a = q * ramp(t, bandAt(k) - 0.15, 0.4),
      y = GRID.bandTop + k * GRID.pitch;
    box(GRID.left, y, GRID.right - GRID.left, GRID.band, {
      fill: P.row,
      alpha: a,
      radius: 6,
    });
    for (const [color, share] of [
      [P.line, 1 - wide],
      [P.ink, wide],
    ])
      if (share > 0)
        box(GRID.left, y, GRID.right - GRID.left, GRID.band, {
          stroke: color,
          width: WEIGHT,
          alpha: a * share,
          radius: 6,
        });
    nameText(name, 960, y + GRID.band / 2, {
      alpha: a,
      size: NOTE,
      set: "three",
    });
  });
  // The owner's line (D-55), from the three, under the grid; the contract's reach is drawn below it, and the line
  // yields as the members are named, so the stage keeps to twelve names.
  const reach = q * arrive(t, binds),
    member = q * arrive(t, at(s, "members"));
  nameText(
    L(
      "责任领域，不是下设部门或组织架构图",
      "Areas of responsibility, not departments or an organization chart",
    ),
    960,
    // 7 px lower (035i), halfway between the third band (it stood 12 px under it) and the bracket that joins it on
    // "binds": 19 px from each.
    687,
    {
      color: P.muted,
      alpha: q * arrive(t, three) * (1 - member / Math.max(q, 1e-6)),
      size: NOTE,
    },
  );
  // The contract binds the department's members and the Agents working under their delegation: both hang from a
  // bracket under the whole grid, the contract's reach over all nine functions, not from any one of them.
  const bound = q * arrive(t, at(s, "agents"));
  stroke(
    () => {
      ctx.moveTo(GRID.left, 704);
      ctx.lineTo(GRID.left, 720);
      ctx.lineTo(GRID.right, 720);
      ctx.lineTo(GRID.right, 704);
      ctx.moveTo(760, 720);
      ctx.lineTo(760, 734);
      ctx.moveTo(1160, 720);
      ctx.lineTo(1160, 734);
    },
    { color: P.line, width: WEIGHT, alpha: reach },
  );
  // The heading stands 10 px lower and the members and Agents hang 22 px closer under the bracket than first composed,
  // so the opening state (the grid's extent) and the whole stand within 100 px of each other and both within 50 px of
  // y 510 (D-70).
  link(760, 734, 760, 742, { width: WEIGHT, alpha: member });
  link(1160, 734, 1160, 742, { width: WEIGHT, alpha: bound });
  personMark(760, 772, { alpha: member, size: 1.1 });
  nameText(L("部门成员", "Members"), 760, 826, { alpha: member });
  agentMark(1160, 770, { alpha: bound, size: 1.2 });
  nameText(L("智能体", "Agents"), 1160, 826, { alpha: bound });
}
