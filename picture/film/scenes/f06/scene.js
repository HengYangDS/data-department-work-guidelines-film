/* 06 the stop rule (charter.md:15-19), and the case's stop. Four things that must be clear, each named on its words;
 * "unclear" turns them to open places; who must stop, and the two ways out. Then the case: the researcher holds the
 * result back from the internal report and asks the head of research (an extension). Then only the affected step
 * stops. Each spoken sentence is its own shot; sub-shots cut on a word of the same sentence, and no frame holds more
 * than three scene names beside the running head and one role colour. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  documentMark,
  extensionTag,
  agentMark,
  gearMark,
  neededRing,
  personMark,
  rails,
  stopMark,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { clamp, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";

const ats = (s, names) => names.map((v) => at(s, v));

/* The four things that must be clear: two by two between two rails, a divider and a rule between them. */
const BOARD_DY = 60;
const FOUR_AT = [
  [740, 318 + BOARD_DY],
  [1180, 318 + BOARD_DY],
  [740, 432 + BOARD_DY],
  [1180, 432 + BOARD_DY],
];
const LOW = 118;
function board(t, alpha, names) {
  rails(520, 1400, 290 + BOARD_DY, 518 + BOARD_DY, alpha, [960]);
  stroke(
    () => {
      ctx.moveTo(520, 404 + BOARD_DY);
      ctx.lineTo(1400, 404 + BOARD_DY);
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  FOUR_AT.forEach(([x, y], i) => {
    if (!names[i]) return;
    nameText(names[i][0], x, y, {
      alpha: names[i][1](),
      size: NOTE,
    });
  });
}

/* The case: the result at the centre, the researcher and the head of research above, the report below. */
const CASE_DX = L(0, -28),
  [CASE_LEFT, CASE_MID, CASE_RIGHT] = L([760, 980, 1200], [700, 942, 1222]);

function caseCard(t, alpha) {
  backtestCard(760 + CASE_DX, 444, 440, 136, {
    alpha,
    name: 0,
    on: 0,
    dashed: 1,
    rise: 60,
  });
  extensionTag(1200 + CASE_DX, 416, alpha);
  illustrative(alpha);
}
function topRow(t, alpha, asked, asks, linkAt) {
  personMark(CASE_LEFT, 282, { alpha });
  nameText(L("研究员", "The researcher"), CASE_LEFT, 342, { alpha });
  if (asks > 0)
    link(CASE_LEFT + 40, 282, CASE_RIGHT - 40, 282, {
      width: WEIGHT,
      alpha: asks,
      draw: { t, at: linkAt },
    });
  neededRing(CASE_MID, 282, { alpha: asked });
  nameText(L("由谁决定", "Who decides"), CASE_MID, 328, {
    color: P.evidence,
    alpha: asked,
    size: NOTE,
  });
  personMark(CASE_RIGHT, 282, { color: P.authority, alpha: asks });
  nameText(L("研究负责人", "The head of research"), CASE_RIGHT, 342, {
    alpha: asks,
  });
}

/* Only the affected step stops: the stopped step at the left, its stop sign touching it, set apart by a gap in the
 * line; the other authorized work, four steps that do not depend on it, turning on as "may continue" is said. */
const STEP_X = [520, 760, 1000, 1240, 1480];

scenes["06"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);

  // S0 — the stop rule: four things that must be clear, who must stop, and the two ways out.
  {
    const [
      target,
      ownerQ,
      critical,
      consequences,
      unclear,
      members,
      stop,
      ask,
      escalate,
    ] = ats(s, [
      "target",
      "owner-q",
      "critical",
      "consequences",
      "unclear",
      "members",
      "stop",
      "ask",
      "escalate",
    ]);
    const labels = [
        L("对象或目标", "The subject or target"),
        L("权限或决策负责人", "The authority or decision owner"),
        L("关键事实", "The critical facts"),
        L("后果", "The consequences"),
      ],
      [px, sx] = L([540, 1115], [440, 1100]),
      outY = 620 + LOW;
    let g = shot(t, null, unclear);
    if (g > 0) {
      const lead =
          g * ramp(t, Math.max(s.voice_start - 0.45, target - 0.15), 0.4),
        first =
          g *
          ramp(t, target - 0.15, 0.4) *
          (1 - ramp(t, consequences - 0.55, 0.35));
      board(t, lead, [
        [labels[0], () => first],
        [labels[1], () => g * ramp(t, ownerQ - 0.15, 0.4)],
        [labels[2], () => g * ramp(t, critical - 0.15, 0.4)],
        [labels[3], () => g * ramp(t, consequences - 0.15, 0.4)],
      ]);
    }
    // Unclear: the open places stand on the board, and the words that name them.
    g = shot(t, unclear, members);
    if (g > 0) {
      const open = g * ramp(t, unclear - 0.15, 0.4);
      board(t, g, [
        [labels[2], () => g],
        [labels[3], () => g],
      ]);
      nameText(L("只要有一项不清楚", "Unclear"), 960, 552 + BOARD_DY, {
        color: P.evidence,
        alpha: open,
        size: NOTE,
      });
      FOUR_AT.forEach(([x, y]) => neededRing(x, y + 50, { alpha: open }));
    }
    // Who must stop: the members and their Agents.
    g = shot(t, members, stop);
    if (g > 0) {
      const who = g * arrive(t, members);
      personMark(px, 520 + LOW, { alpha: who });
      agentMark(px + 76, 524 + LOW, { alpha: who });
      nameText(
        L("成员和智能体", "Members and their Agents"),
        px + 120,
        524 + LOW,
        {
          align: "left",
          alpha: who,
        },
      );
    }
    // The stop on the affected action.
    g = shot(t, stop, ask);
    if (g > 0) {
      const halted = g * arrive(t, stop);
      stopMark(sx, 524 + LOW, 26, { alpha: halted });
      nameText(
        L("停下受影响的行动", "Stop the affected action"),
        sx + 44,
        524 + LOW,
        {
          align: "left",
          alpha: halted,
        },
      );
    }
    // The first way out: ask an authorized person to decide.
    g = shot(t, ask, escalate);
    if (g > 0) {
      const asked = g * arrive(t, ask);
      link(sx, 556 + LOW, 720, outY - 36, {
        route: "vhv",
        width: WEIGHT,
        alpha: asked,
        draw: { t, at: ask },
      });
      personMark(720, outY, { color: P.authority, alpha: asked });
      nameText(
        L("请有权的人决定", "Ask an authorized person to decide"),
        760,
        outY,
        {
          align: "left",
          alpha: asked,
          size: NOTE,
        },
      );
    }
    // The second way out: escalate; the first stands beside it.
    g = shot(t, escalate, edge(1));
    if (g > 0) {
      const up = g * arrive(t, escalate);
      link(sx, 556 + LOW, 720, outY - 36, {
        route: "vhv",
        width: WEIGHT,
        alpha: g,
      });
      personMark(720, outY, { color: P.authority, alpha: g });
      nameText(
        L("请有权的人决定", "Ask an authorized person to decide"),
        760,
        outY,
        {
          align: "left",
          alpha: g,
          size: NOTE,
        },
      );
      link(sx, 556 + LOW, sx + 220, outY - 30, {
        route: "vhv",
        width: WEIGHT,
        alpha: up,
        draw: { t, at: escalate },
      });
      nameText(L("上报", "Escalate"), sx + 220, outY, {
        alpha: up,
        size: NOTE,
      });
    }
  }

  // S1 — the case: the researcher cannot say who decides, holds the result back and asks the head of research.
  {
    const [result, cannotSay, researcher, held, report, head] = ats(s, [
      "result",
      "cannot-say",
      "researcher",
      "held",
      "report",
      "head",
    ]);
    let g = shot(t, edge(1), held);
    if (g > 0) {
      const lead =
        g * ramp(t, Math.max(L(result, researcher), result - 1.4) - 0.15, 0.4);
      caseCard(t, lead);
      nameText(L("这项结果", "The result"), L(740, 1220) + CASE_DX, 512, {
        align: L("right", "left"),
        alpha: g * arrive(t, result),
      });
      topRow(t, g * arrive(t, researcher), g * arrive(t, cannotSay), 0, head);
    }
    g = shot(t, held, head);
    if (g > 0) {
      caseCard(t, g);
      nameText(L("这项结果", "The result"), L(740, 1220) + CASE_DX, 512, {
        align: L("right", "left"),
        alpha: g,
      });
      personMark(CASE_LEFT, 282, { alpha: g });
      nameText(L("研究员", "The researcher"), CASE_LEFT, 342, { alpha: g });
      const back = g * arrive(t, held),
        named = g * arrive(t, report);
      link(980 + CASE_DX, 596, 980 + CASE_DX, 694, {
        width: WEIGHT,
        alpha: back,
        draw: { t, at: held },
      });
      stopMark(980 + CASE_DX, 645, 18, { alpha: back });
      nameText(L("暂不把它写进", "Held back"), 1010 + CASE_DX, 645, {
        align: "left",
        color: P.muted,
        alpha: back,
        size: NOTE,
      });
      documentMark(930 + CASE_DX, 702, 100, 124, { alpha: named, rows: 4 });
      nameText(
        L("部门内部的研究报告", "Internal research report"),
        1050 + CASE_DX,
        764,
        {
          align: "left",
          alpha: named,
        },
      );
    }
    g = shot(t, head, edge(2));
    if (g > 0) {
      topRow(t, g, 0, g * arrive(t, head), head);
    }
  }

  // S2 — only the affected step stops; other authorized work may continue.
  {
    const g = shot(t, edge(2), null);
    if (g > 0) {
      const [affected, others, carry] = ats(s, [
          "affected",
          "others",
          "continue",
        ]),
        lead = g,
        named = g * arrive(t, others),
        going = g * arrive(t, carry);
      stroke(
        () => {
          ctx.moveTo(400, 520);
          ctx.lineTo(600, 520);
          ctx.moveTo(680, 520);
          ctx.lineTo(1600, 520);
        },
        { color: P.line, width: WEIGHT, alpha: lead },
      );
      gearMark(STEP_X[0], 520, 30, { alpha: lead * 0.62 });
      stopMark(STEP_X[0], 466, 22, { alpha: lead });
      gearMark(0, 520, 30, {
        alpha: lead,
        xs: STEP_X.slice(1),
        turn: clamp((voiceTime(t) - voiceTime(carry)) / 2.5) * (Math.PI / 4),
      });
      nameText(L("受影响的这一步", "The affected step"), STEP_X[0], 594, {
        alpha: lead,
      });
      nameText(L("经过授权的其他工作", "Other authorized work"), 1120, 404, {
        alpha: named,
      });
      nameText(L("可以继续", "May continue"), 1120, 446, {
        color: P.muted,
        alpha: going,
        size: NOTE,
      });
    }
  }
};
