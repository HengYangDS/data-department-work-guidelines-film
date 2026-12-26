/* 08 the three roles (charter.md:161-166, 123-130; data.md:168-171), on the case (an extension,
 * derivation-2026-11-23.md:225). The head of research names three roles round the result: the decision on the internal
 * report, the acceptance of the backtest and the task's lead; the later investment use as a separate high-risk
 * decision outside the task; the roles may be one person, and no role's authority is read from another's; a
 * cross-domain task names its accountable owner and its interfaces. Each spoken sentence is its own shot; sub-shots
 * cut on a word of the same sentence, and no frame holds more than three scene names beside the running head and one
 * role colour. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  backtestCard,
  documentMark,
  extensionTag,
  force,
  gearMark,
  personMark,
  rails,
  refusedName,
  saidAt,
  tile,
} from "../../case/objects.js";
import { opens } from "../../case/arrival.js";
import { link } from "../../drawing/links.js";
import { box, dot, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";

const ats = (s, names) => names.map((v) => at(s, v));
const widest = (v) => Math.max(...[v].flat().map((x) => measure(x, LABEL)));

/* The three roles round the result: the head of research at the top, the result's card at the left, the internal
 * report at the right with the head's own decision on the way to it; the researcher and the model review lead below. */
const ROLE = {
  head: 960,
  top: 245,
  cx: L(560, 470),
  cardY: 538,
  wayY: 580,
  rx: 1330,
  low: 771,
  reviewer: 1160,
};

/* The later investment use: the task's frame with the result inside, the way leaving it to the later use decision. */
const USE_DX = L(0, -90);

/* The roles apart: three persons, their ways down to one person, the read authorities refused above them. */
const ROLE_X = [560, 960, 1360];

scenes["08"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null),
    { cx, rx, cardY, wayY, low, reviewer } = ROLE,
    mid = cx + 170;

  // S0 — the head of research names three roles: the result goes into the internal report by the head's own decision.
  {
    const [head, three, result, goes, own] = ats(s, [
        "head",
        "three",
        "result",
        "goes",
        "own",
      ]),
      headingAt = Math.max(head, three - 1.4),
      reportAt = Math.max(
        L(result, goes),
        saidAt(s, "goes", L("内部报告", "internal report")) - 1.4,
      );
    let g = shot(t, null, result);
    if (g > 0) {
      nameText(L("三个角色", "Three roles"), 960, ROLE.top, {
        alpha: g * Math.max(opens(t, s), arrive(t, headingAt)),
      });
      personMark(ROLE.head, ROLE.top + 140, {
        color: P.authority,
        alpha: g * Math.max(opens(t, s), arrive(t, head)),
      });
      nameText(
        L("研究负责人", "The head of research"),
        ROLE.head,
        ROLE.top + 202,
        { alpha: g * arrive(t, head) },
      );
    }
    g = shot(t, result, own);
    if (g > 0) {
      const card = g * arrive(t, result),
        report = g * arrive(t, reportAt);
      backtestCard(cx, cardY, 340, 130, {
        alpha: card,
        name: 0,
        on: 0,
        dashed: 1,
        rise: 60,
      });
      extensionTag(cx + 340, cardY - 28, card);
      nameText(L("这项结果", "The result"), cx, cardY - 30, {
        align: "left",
        alpha: card,
      });
      link(cx + 340, wayY, rx - 8, wayY, { width: WEIGHT, alpha: report });
      documentMark(rx, wayY - 63, 100, 124, { alpha: report, rows: 4 });
      nameText(L("内部报告", "The internal report"), rx + 50, wayY + 105, {
        alpha: report,
      });
    }
    g = shot(t, own, edge(1));
    if (g > 0) {
      const decided = g * arrive(t, own);
      personMark(ROLE.head, ROLE.top + 140, { color: P.authority, alpha: g });
      nameText(
        L("研究负责人", "The head of research"),
        ROLE.head,
        ROLE.top + 202,
        { alpha: g },
      );
      link(cx + 340, wayY, rx - 8, wayY, { width: WEIGHT, alpha: g });
      documentMark(rx, wayY - 63, 100, 124, { alpha: g, rows: 4 });
      nameText(L("内部报告", "The internal report"), rx + 50, wayY + 105, {
        alpha: g,
      });
      link(ROLE.head, ROLE.top + 232, ROLE.head, wayY - 23, {
        color: P.authority,
        width: WEIGHT,
        alpha: decided,
      });
      line(ROLE.head, wayY - 23, ROLE.head, wayY + 23, {
        color: P.authority,
        width: WEIGHT,
        alpha: decided,
      });
      nameText(L("本人决定", "Own decision"), ROLE.head + 20, ROLE.top + 272, {
        align: "left",
        alpha: decided,
        size: NOTE,
      });
    }
  }

  // S1 — whether the backtest is complete: the model review lead accepts it; the researcher leads the task.
  {
    const [complete, reviewLead, accept, researcher, taskLead] = ats(s, [
      "complete",
      "review-lead",
      "accept",
      "researcher",
      "task-lead",
    ]);
    let g = shot(t, edge(1), researcher);
    if (g > 0) {
      backtestCard(cx, cardY, 340, 130, {
        alpha: g,
        name: 0,
        on: 0,
        dashed: 1,
        rise: 60,
      });
      extensionTag(cx + 340, cardY - 28, g);
      nameText(
        L("回测能否算作完成", "Whether the backtest is complete"),
        mid,
        cardY + L(159, 158),
        { alpha: g * arrive(t, complete), size: NOTE },
      );
      const r = g * arrive(t, reviewLead),
        a = g * arrive(t, accept);
      personMark(reviewer, low, {
        color: P.authority,
        outline: true,
        alpha: r,
      });
      nameText(L("模型复核负责人", "Model review lead"), reviewer, low + 60, {
        alpha: r,
      });
      link(reviewer, low - 44, cx + 348, wayY + 40, {
        route: "vh",
        width: WEIGHT,
        alpha: a,
        draw: { t, at: accept },
      });
      nameText(L("验收", "Accept"), (reviewer + cx + 348) / 2, wayY + 70, {
        alpha: a,
        size: NOTE,
      });
    }
    g = shot(t, researcher, edge(2));
    if (g > 0) {
      const led = g * arrive(t, researcher);
      personMark(mid, low, { alpha: led });
      nameText(L("研究员", "The researcher"), mid, low + 60, { alpha: led });
      nameText(L("任务负责人", "Leads the task"), mid, low + 100, {
        color: P.muted,
        alpha: g * arrive(t, taskLead),
        size: NOTE,
      });
    }
  }

  // S2 — using the result for investment decisions is a later, separate use decision, high risk, outside this task.
  {
    const [use, later, funds, high, outside] = ats(s, [
        "use",
        "later",
        "funds",
        "high",
        "outside",
      ]),
      resultAt = saidAt(s, "use", L("结果", "The result"));
    let g = shot(t, edge(2), later);
    if (g > 0) {
      box(760 + USE_DX, 300, 400, 140, {
        stroke: P.line,
        width: WEIGHT,
        alpha: g,
        radius: 8,
      });
      backtestCard(800 + USE_DX, 318, 320, 104, {
        alpha: g,
        name: 0,
        on: 0,
        dashed: 1,
        rise: 40,
      });
      illustrative(g);
      link(960 + USE_DX, 422, 960 + USE_DX, 592, { width: WEIGHT, alpha: g });
      nameText(L("结果", "The result"), 960 + USE_DX, 276, {
        alpha: g * arrive(t, resultAt),
      });
      nameText(
        L("把结果用于投资决策", "Using the result for investment decisions"),
        984 + USE_DX,
        492,
        {
          align: "left",
          alpha: g,
          size: NOTE,
        },
      );
    }
    g = shot(t, later, funds);
    if (g > 0) {
      tile(
        L("以后另一项用途决定", ["A later, separate", "use decision"]),
        960 + USE_DX,
        660,
        400,
        g,
        {
          h: 120,
          size: LABEL,
          dashed: 1,
          edge: P.authority,
        },
      );
      extensionTag(1160 + USE_DX, 572, g);
    }
    g = shot(t, funds, high);
    if (g > 0) {
      tile(
        L("以后另一项用途决定", ["A later, separate", "use decision"]),
        960 + USE_DX,
        660,
        400,
        g,
        {
          h: 120,
          size: LABEL,
          dashed: 1,
          edge: P.authority,
        },
      );
      nameText(L("涉及资金", "Involves funds"), 736 + USE_DX, 660, {
        align: "right",
        color: P.muted,
        alpha: g * arrive(t, funds),
        size: NOTE,
      });
    }
    g = shot(t, high, outside);
    if (g > 0) {
      tile(L("高风险档", "High risk"), 960 + USE_DX, 790, 240, g * arrive(t, high), {
        edge: P.ink,
      });
      nameText(L("涉及资金", "Involves funds"), 820 + USE_DX, 790, {
        align: "right",
        color: P.muted,
        alpha: g * arrive(t, funds),
        size: NOTE,
      });
    }
    g = shot(t, outside, edge(3));
    if (g > 0) {
      const frame = g * arrive(t, outside);
      box(760 + USE_DX, 300, 400, 140, {
        stroke: P.line,
        width: WEIGHT,
        alpha: frame,
        radius: 8,
      });
      backtestCard(800 + USE_DX, 318, 320, 104, {
        alpha: frame,
        name: 0,
        on: 0,
        dashed: 1,
        rise: 40,
      });
      tile(L("高风险档", "High risk"), 960 + USE_DX, 790, 240, g, { edge: P.ink });
      nameText(L("这项任务", "This task"), 960 + USE_DX, 270, { alpha: frame });
      nameText(L("结果", "The result"), 960 + USE_DX, 480, { alpha: frame });
    }
  }

  // S3 — the three roles may be one person where policy permits, but one role's authority cannot be read from another's.
  {
    const [lead, owner, acceptor, policy, same, infer] = ats(s, [
      "lead",
      "owner",
      "acceptor",
      "policy",
      "same",
      "infer",
    ]);
    let g = shot(t, edge(3), policy);
    if (g > 0) {
      rails(360, 1560, 250, 860, g);
      [
        [L("任务负责人", "Task lead"), P.ink, lead],
        [L("决策负责人", "Decision owner"), P.authority, owner],
        [L("验收人", "Acceptor"), P.authority, acceptor],
      ].forEach(([name, colour, when], i) =>
        tile(name, ROLE_X[i], 450, 300, g * arrive(t, when), {
          edge: colour,
          size: LABEL,
        }),
      );
    }
    g = shot(t, policy, infer);
    if (g > 0) {
      const one = g * arrive(t, same);
      rails(360, 1560, 250, 860, g);
      for (const x of ROLE_X)
        link(x, 482, 960, 604, {
          route: "vhv",
          mid: 540,
          width: WEIGHT,
          alpha: one,
        });
      personMark(960, 650, { alpha: one });
      nameText(L("可以是同一个人", "May be the same person"), 960, 712, {
        alpha: one,
      });
      nameText(L("在政策允许时", "Where policy permits"), 960, 754, {
        color: P.muted,
        alpha: g * arrive(t, policy),
        size: NOTE,
      });
    }
    g = shot(t, infer, edge(4));
    if (g > 0) {
      const read = saidAt(s, "infer", L("推断出", "must not be inferred")),
        refused = g * arrive(t, read);
      rails(360, 1560, 250, 860, g);
      for (const x of ROLE_X) dot(x, 430, 12, { color: P.ink, alpha: g });
      for (const [a, b] of [
        [ROLE_X[0], ROLE_X[1]],
        [ROLE_X[2], ROLE_X[1]],
      ]) {
        link(a, 430, b, 430, {
          route: "vhv",
          mid: 386,
          width: WEIGHT,
          alpha: refused,
        });
        cross((a + b) / 2, 386, 24, { alpha: refused, width: WEIGHT });
      }
      nameText(
        L(
          "不能从一个角色推断出另一个角色的权限",
          "one role’s authority must not be inferred from another",
        ),
        960,
        640,
        { alpha: refused, size: NOTE, color: P.muted },
      );
    }
  }

  // S4 — cross-domain work: its accountable owner and professional interfaces; end-to-end responsibility.
  {
    const [crossing, accountable, interfaces, ends, dissolve] = ats(s, [
      "cross",
      "accountable",
      "interfaces",
      "end-to-end",
      "dissolve",
    ]);
    let g = shot(t, edge(4), accountable);
    if (g > 0) {
      rails(140, 1780, 230, 850, g);
      stroke(
        () => {
          ctx.moveTo(470, 540);
          ctx.lineTo(900, 540);
          ctx.moveTo(1020, 540);
          ctx.lineTo(1450, 540);
        },
        { color: P.line, width: WEIGHT, alpha: g },
      );
      gearMark(0, 540, 30, { alpha: g, xs: [580, 760, 1160, 1340] });
      nameText(L("跨领域的任务", "Cross-domain work"), 470, 474, {
        align: "left",
        alpha: g * arrive(t, crossing),
      });
    }
    g = shot(t, accountable, interfaces);
    if (g > 0) {
      const owner = g * arrive(t, accountable),
        ownerName = L("对整体结果负责的人", "Accountable owner");
      rails(140, 1780, 230, 850, g);
      personMark(960, 290, { color: P.authority, alpha: owner });
      nameText(ownerName, 960, 352, { alpha: owner });
      force("must", 960 - widest(ownerName) / 2 - 24, 352, 32, owner);
    }
    g = shot(t, interfaces, ends);
    if (g > 0) {
      const joint = g * arrive(t, interfaces),
        jointName = L("各方的专业接口", "The professional interfaces");
      rails(140, 1780, 230, 850, g);
      stroke(
        () => {
          for (const [x, d] of [
            [930, -14],
            [990, 14],
          ]) {
            ctx.moveTo(x + d, 508);
            ctx.lineTo(x, 508);
            ctx.lineTo(x, 572);
            ctx.lineTo(x + d, 572);
          }
        },
        { color: P.ink, width: WEIGHT, alpha: joint },
      );
      nameText(jointName, 960, 474, { alpha: joint });
      force("must", 960 - widest(jointName) / 2 - 24, 474, 32, joint);
      nameText(L("各方需要什么", "What each side needs"), 960, 606, {
        color: P.muted,
        alpha: joint,
        size: NOTE,
      });
      nameText(
        L("交付附带哪些证据", "What evidence accompanies delivery"),
        960,
        640,
        {
          color: P.muted,
          alpha: joint,
          size: NOTE,
        },
      );
    }
    g = shot(t, ends, dissolve);
    if (g > 0) {
      const whole = g * arrive(t, ends);
      rails(140, 1780, 230, 850, g);
      link(470, 690, 1450, 690, {
        color: P.ink,
        width: WEIGHT,
        alpha: whole,
        draw: { t, at: ends },
      });
      dot(470, 690, 9, { color: P.ink, alpha: whole });
      nameText(L("端到端的责任", "End-to-end responsibility"), 960, 730, {
        alpha: whole,
      });
    }
    g = shot(t, dissolve, null);
    if (g > 0) {
      rails(140, 1780, 230, 850, g);
      refusedName(L("消散成人人有份", "Dissolve into everyone"), 960, 800, {
        alpha: g * arrive(t, dissolve),
        size: NOTE,
      });
    }
  }
};
