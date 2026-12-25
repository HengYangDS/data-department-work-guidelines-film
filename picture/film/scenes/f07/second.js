/* Scene 07, sentences 6 to 10: independent review and who may fill it, no task called low risk to avoid a record,
 * the case set at standard risk and kept from high risk, and the six boundaries with the four checkpoints. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  arriveAt,
  balanceMark,
  documentMark,
  force,
  recordMark,
  refusedName,
  sealMark,
  saidAt,
} from "../../case/objects.js";
import { box, measure, stroke } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { link } from "../../drawing/links.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { ahead } from "../f26/marks.js";
import {
  CASE_W,
  CASE_X,
  HIGH,
  NOT_HIGH,
  POINT_X,
  STD,
  TIER,
  WAY_MID,
  alpha,
  ats,
  caseCard,
  railPoints,
  sixGrid,
  tierTile,
} from "./parts.js";

export function secondShots(s, t, edge) {
  // S6 — independent review reads the actual work, not the author's own account.
  {
    const [review, actual, own] = ats(s, ["review", "actual", "own-account"]);
    let g = shot(t, edge(6), own);
    if (g > 0) {
      const lead = g * alpha(t, review),
        title = L("独立评审", "Independent review");
      balanceMark(820, 330, { alpha: lead });
      nameText(title, 880, 334, { align: "left", alpha: lead });
      documentMark(620, 474, 40, 52, { alpha: g * alpha(t, actual), rows: 2 });
      nameText(
        L(
          "实际的事实、推理、改动和证据",
          "the actual facts, reasoning, changes and evidence",
        ),
        690,
        500,
        {
          align: "left",
          width: 640,
          alpha: g * alpha(t, actual),
          size: NOTE,
        },
      );
    }
    g = shot(t, own, edge(7));
    if (g > 0)
      refusedName(
        L("作者或智能体自己的说法", "The author’s or Agent’s own account"),
        960,
        520,
        {
          alpha: g * alpha(t, own),
          size: NOTE,
        },
      );
  }

  // S7 — who may review; technical checks support review and replace none of judgment, authorization or acceptance.
  {
    const [policy, separate, authorNot, checks, replaceNot] = ats(s, [
      "policy",
      "separate",
      "author-not",
      "checks",
      "replace-not",
    ]);
    let g = shot(t, edge(7), authorNot);
    if (g > 0) {
      const required = g * alpha(t, policy),
        policyName = L(
          "政策或经授权的决定",
          "Policy or an authorized decision",
        ),
        separateName = L("要求另设评审人", "Requires a separate reviewer"),
        widths = [measure(policyName, NOTE), measure(separateName, NOTE)],
        left = 960 - (40 + 28 + widths[0] + 40 + widths[1]) / 2;
      sealMark(left + 16, 500, 20, { alpha: required });
      nameText(policyName, left + 56, 500, {
        align: "left",
        color: P.authority,
        alpha: required,
        size: NOTE,
      });
      nameText(separateName, left + 56 + widths[0] + 40, 500, {
        align: "left",
        alpha: g * alpha(t, separate),
        size: NOTE,
      });
    }
    g = shot(t, authorNot, checks);
    if (g > 0) {
      const a = g * alpha(t, authorNot),
        name = L("作者不能兼任", "The author cannot fill that role"),
        w = measure(name, NOTE);
      force("must", 960 - w / 2 - 30, 500, 36, a);
      nameText(name, 960, 500, { alpha: a, size: NOTE });
    }
    g = shot(t, checks, edge(8));
    if (g > 0) {
      const a = g * alpha(t, checks),
        name = L("技术检查支持评审", "Technical checks support review"),
        w = measure(name, NOTE);
      check(960 - w / 2 - 16, 470, 30, {
        color: P.evidence,
        alpha: a,
        width: WEIGHT,
      });
      nameText(name, 960 - w / 2 + 24, 470, {
        align: "left",
        alpha: a,
        size: NOTE,
      });
      nameText(
        L(
          "不能取代判断、授权和人的验收",
          "replace neither judgment, authorization nor human acceptance",
        ),
        960,
        560,
        {
          color: P.muted,
          size: NOTE,
          alpha: g * alpha(t, replaceNot),
        },
      );
    }
  }

  // S8 — no task called low risk to avoid a necessary record; the five must remain clear at every level.
  {
    const [, lowCall, toAvoid, clear] = ats(s, [
        "low-call",
        "low-call",
        "to-avoid",
        "clear",
      ]),
      noTask = en ? at(s, "no-task") : lowCall;
    // Chinese says the record first; English says the call first, and names the record early in its clause.
    const record = (g, when, floor = 0) => {
      const skipped = g * Math.max(alpha(t, when), floor);
      recordMark(760, 330, 90, 110, { alpha: skipped, rows: 3 });
      nameText(L("必要的记录", "A necessary record"), 805, 480, {
        alpha: skipped,
        size: NOTE,
      });
    };
    const call = (g, when) => {
      const a = g * alpha(t, when);
      box(760, 352, 320, 64, {
        fill: P.row,
        stroke: P.line,
        width: WEIGHT,
        alpha: a,
        radius: 8,
      });
      refusedName(L("把任务说成低风险", "Called low risk"), 920, 384, {
        alpha: a,
        size: NOTE,
      });
    };
    if (en) {
      const recordAt = ahead(s, "to-avoid", 0.9);
      let g = shot(t, edge(8), recordAt);
      if (g > 0) call(g, noTask);
      g = shot(t, recordAt, clear);
      if (g > 0) record(g, recordAt);
    } else {
      let g = shot(t, edge(8), lowCall);
      if (g > 0) record(g, toAvoid, alpha(t, edge(8)));
      g = shot(t, lowCall, clear);
      if (g > 0) call(g, lowCall);
    }
    const g = shot(t, clear, edge(9));
    if (g > 0) {
      const lines = L(
          ["事实、范围、归属、证据", "和验收，都必须讲清楚"],
          [
            "facts, scope, ownership, evidence",
            "and acceptance must remain clear",
          ],
        ),
        a = partTimes(s, "clear", lines).map((v) => g * arrive(t, v)),
        w = measure(lines[0], NOTE);
      force("must", 960 - w / 2 - 24, 520, 84, a[0]);
      nameText(lines, 960, 520, { alpha: a, size: NOTE });
    }
  }

  // S9 — the case set at standard risk and kept from high risk.
  {
    const [task, crosses, uncertainty, standard, only, funds, none] = ats(s, [
      "this-task",
      "crosses",
      "uncertainty",
      "is-standard",
      "report-only",
      "no-funds",
      "none-other",
    ]);
    let g = shot(t, edge(9), standard);
    if (g > 0) {
      caseCard(t, g);
      nameText(L("这项任务", "This task"), CASE_X + CASE_W / 2, 614, {
        alpha: g * alpha(t, task),
      });
      nameText(L("跨了角色", "Crosses roles"), STD.x, 404, {
        size: NOTE,
        alpha: g * alpha(t, crosses),
      });
      nameText(
        L("有实质的不确定", "Carries material uncertainty"),
        STD.x,
        442,
        { size: NOTE, alpha: g * alpha(t, uncertainty) },
      );
    }
    g = shot(t, standard, none);
    if (g > 0) {
      caseCard(t, g);
      nameText(L("这项任务", "This task"), CASE_X + CASE_W / 2, 614, {
        alpha: g * alpha(t, task),
      });
      tierTile(
        L("标准档", "Standard"),
        STD,
        g * alpha(t, standard),
        ramp(t, arriveAt(standard) + 0.3, 0.4),
        0,
      );
      link(CASE_X + CASE_W + 20, 470, STD.x - TIER.w / 2 - 12, STD.y, {
        route: "hvh",
        mid: WAY_MID,
        width: WEIGHT,
        alpha: g * alpha(t, standard),
      });
      nameText(
        L(
          "只决定一份内部报告的内容",
          "Decides only what an internal report contains",
        ),
        STD.x,
        500,
        {
          size: NOTE,
          alpha: g * alpha(t, only),
        },
      );
      nameText(L("不动用资金", "Moves no funds"), STD.x, 538, {
        size: NOTE,
        alpha: g * alpha(t, funds),
      });
    }
    g = shot(t, none, edge(10));
    if (g > 0) {
      const highAt = saidAt(s, "none-other", L("高风险档", "high risk")),
        a = g * alpha(t, highAt);
      caseCard(t, g);
      nameText(L("这项任务", "This task"), CASE_X + CASE_W / 2, 614, {
        alpha: g * alpha(t, task),
      });
      tierTile(L("高风险档", "High risk"), HIGH, a, 0, 1);
      link(CASE_X + CASE_W + 20, 500, HIGH.x - TIER.w / 2 - 12, HIGH.y, {
        route: "hvh",
        mid: WAY_MID,
        width: WEIGHT,
        alpha: a,
      });
      cross(
        L(WAY_MID, (WAY_MID + HIGH.x - TIER.w / 2 - 12) / 2),
        L(HIGH.y - 32, HIGH.y),
        24,
        {
          alpha: a,
          width: WEIGHT,
        },
      );
      nameText(
        L(
          "不触及高风险档列出的其他情形",
          "Touches none of the other situations listed for high risk",
        ),
        NOT_HIGH.x,
        600,
        {
          width: L(Infinity, 520),
          align: NOT_HIGH.align,
          color: P.muted,
          size: NOTE,
          alpha: g * arrive(t, none),
        },
      );
    }
  }

  // S10 — six boundaries and four checkpoints.
  {
    const [six, align, recheck, verifyEnd, handoff] = ats(s, [
      "six",
      "align",
      "recheck",
      "verify-end",
      "handoff",
    ]);
    const B = L(397.3, 378.2),
      l1l2 = saidAt(s, "l1l2", L("标准档", "standard")),
      l1l2High = saidAt(s, "l1l2", L("高风险档", "high risk"));
    let g = shot(t, edge(10), six);
    if (g > 0) {
      for (const [name, atWord] of [
        [L("标准档", "Standard"), l1l2],
        [L("高风险档", "High risk"), l1l2High],
      ])
        tierTile(
          name,
          name === "Standard" || name === "标准档" ? STD : HIGH,
          g * alpha(t, atWord),
          0,
          1,
        );
    }
    g = shot(t, six, B);
    if (g > 0) {
      const head = g * alpha(t, six);
      force("should", L(860, 830), 330, 40, head);
      nameText(L("六条边界", "Six boundaries"), L(890, 860), 330, {
        align: "left",
        alpha: head,
      });
    }
    g = shot(t, B, align);
    if (g > 0) sixGrid(t, g, { 1: B, 2: B, 3: B });
    {
      const gg = shot(t, align, recheck);
      if (gg > 0) {
        sixGrid(t, gg, { 0: align });
        railPoints(t, gg * alpha(t, align), 1);
        nameText(
          L(
            ["在开始时对齐", "对象和成功条件"],
            ["align its subject", "and success condition at the start"],
          ),
          POINT_X[0],
          660,
          {
            alpha: gg * alpha(t, align),
            size: NOTE,
            valign: "top",
          },
        );
      }
    }
    {
      const gg = shot(t, recheck, verifyEnd);
      if (gg > 0) {
        railPoints(t, gg * alpha(t, recheck), 2);
        nameText(
          L(
            ["在重大决定或风险变化时", "重新核对事实、方案和权限"],
            [
              "recheck facts, options and authority",
              "at material decisions or changed risk",
            ],
          ),
          POINT_X[1],
          660,
          {
            alpha: gg * alpha(t, recheck),
            size: NOTE,
            color: P.muted,
            valign: "top",
          },
        );
      }
    }
    {
      const gg = shot(t, verifyEnd, handoff);
      if (gg > 0) {
        sixGrid(t, gg, { 4: verifyEnd, 5: verifyEnd });
        railPoints(t, gg * alpha(t, verifyEnd), 3);
        nameText(L("结束时核验", "verify at the end"), POINT_X[2], 660, {
          alpha: gg * alpha(t, verifyEnd),
          size: NOTE,
          color: P.muted,
          valign: "top",
        });
      }
    }
    {
      const gg = shot(t, handoff, null);
      if (gg > 0) {
        railPoints(t, gg * alpha(t, handoff), 4);
        nameText(
          L("中断时留下交接", ["leave a handoff", "when interrupted"]),
          POINT_X[3],
          660,
          {
            alpha: gg * alpha(t, handoff),
            size: NOTE,
            color: P.muted,
            valign: "top",
          },
        );
      }
    }
  }
}
