/* 09 framing the problem (decide.md:12-60), and the case's decision (an extension, derivation-2026-11-23.md:222). The
 * decision an analysis supports before its depth; the four groups of questions, answered in the existing record, with
 * their items; a target needs its constraints to be a commitment, and collecting information should name the judgment
 * it could change; then the case: the decision this backtest supports and its deadline. Each spoken sentence is its
 * own shot; sub-shots cut on a word or at a fixed pace within the sentence, 0.18 s after the cut, and no frame holds
 * more than three scene names beside the running head and one role colour. */

import { ctx } from "../../canvas.js";
import {
  PAGES,
  WEIGHT,
  arrive,
  backtestCard,
  balanceMark,
  documentMark,
  extensionTag,
  force,
  rails,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { LEADING, nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";
import { ahead } from "../f26/marks.js";
import { thoughtStart } from "../../timing/pauses.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";

const ats = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) =>
  Math.max(...[v].flat().map((x) => measure(x, size)));

/* S1: the four groups of questions, two by two between rails; the items are shown two or three at a time. */
function grid(t, g) {
  rails(240, 1680, 340, 790, g);
  stroke(
    () => {
      ctx.moveTo(960, 340);
      ctx.lineTo(960, 790);
      ctx.moveTo(240, 574);
      ctx.lineTo(1680, 574);
    },
    { color: P.line, width: WEIGHT, alpha: g },
  );
}

/* S3: the case's decision and its deadline. */
const CARD_X = L(585, 553),
  DECISION = { x: L(1185, 1173), y: 397, w: L(400, 440) },
  TIME_Y = 712,
  TIME_X = [640, 1360],
  WINDOW = [1040, 1200];

scenes["09"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);

  // S0 — the decision an analysis supports, before its depth.
  {
    const g = shot(t, null, edge(1));
    if (g > 0) {
      const [first, depth] = ats(s, ["decide-first", "depth"]),
        decisionName = L(
          "分析要支持的决定",
          "The decision an analysis supports",
        ),
        depthName = L("分析的深度", "Its depth"),
        w1 = Math.max(480, widest(decisionName) + 64),
        w2 = widest(depthName) + 64,
        a1 = g * arrive(t, Math.min(first, s.words[0].start)),
        a2 = g * arrive(t, depth);
      force("should", 960 - w1 / 2 - 24, 400, 44, a1);
      tile(decisionName, 960, 400, w1, a1, {
        edge: P.authority,
        size: LABEL,
        h: 100,
      });
      link(1130, 400 + 54, 1130, 650 - 40, {
        width: WEIGHT,
        alpha: a2,
        draw: { t, at: depth },
      });
      tile(depthName, 1130, 650, w2, a2, { size: LABEL });
    }
  }

  // S1 — the four groups of questions in the existing record, each with its items.
  {
    const [record, groups, who, problem, known, ownership] = ats(s, [
      "record",
      "four-groups",
      "who-decides",
      "problem",
      "known",
      "ownership",
    ]);
    const framesAt = Math.min(record, groups);
    let g = shot(t, edge(1), who);
    if (g > 0) {
      const heading = L("四组问题", "Four groups of questions"),
        recordName = L("现有的记录", "The existing record"),
        hw = widest(heading),
        rw = widest(recordName, NOTE),
        row = 24 + hw + 48 + 36 + 14 + rw,
        x0 = 960 - row / 2,
        keptAt = ahead(s, "record", 1.45),
        head = g * arrive(t, L(groups, framesAt)),
        kept = g * arrive(t, keptAt),
        keptName = g * arrive(t, keptAt);
      grid(t, kept);
      force("must", x0, 306, 36, head);
      nameText(heading, x0 + 24, 306, { align: "left", alpha: head });
      if (en)
        tile(PAGES[1][1], 960, 222, 384, head, {
          edge: P.line,
          h: 72,
        });
      const rx0 = x0 + 24 + hw + 48;
      box(rx0, 282, 36, 48, {
        fill: P.row,
        stroke: P.ink,
        width: WEIGHT,
        alpha: kept,
        radius: 6,
      });
      for (let i = 0; i < 2; i++) {
        const ry = 282 + 48 * (0.3 + (i * 0.5) / 2);
        line(rx0 + 36 * 0.18, ry, rx0 + 36 * (i % 2 ? 0.6 : 0.82), ry, {
          color: P.ink,
          width: WEIGHT,
          alpha: kept,
        });
      }
      nameText(recordName, x0 + 24 + hw + 48 + 50, 306, {
        align: "left",
        alpha: keptName,
        size: NOTE,
      });
    }
    g = shot(t, who, problem);
    if (g > 0) {
      grid(t, g);
      nameText(
        L("谁在何时之前决定什么", "Who decides what and by when"),
        600,
        400,
        {
          valign: "top",
          alpha: g * ramp(t, who, 0.35),
        },
      );
    }
    const P0 = problem;
    // Each item of a list is a name of its own, one to a line, so no item is read as a broken phrase.
    const stack = (lines, x, y, o) => {
      const step = labelSize(NOTE) * LEADING;
      lines.forEach((line, k) => nameText(line, x, y + k * step, o));
    };
    const wave = (from, to, lines, x = 600, y = 470) => {
      const gg = shot(t, from, to);
      if (gg <= 0) return;
      grid(t, gg);
      stack(lines, x, y, {
        valign: "top",
        color: P.muted,
        alpha: gg * ramp(t, from, 0.35),
        size: NOTE,
      });
    };
    const items = {
      problem: L(
        [
          "对象",
          "受影响的人",
          "现状",
          "比较基准",
          "目标",
          "成功标准",
          "不做的事",
        ],
        [
          "Subject",
          "Who is affected",
          "Present state",
          "Comparison baseline",
          "Target",
          "Success criteria",
          "Non-goals",
        ],
      ),
      known: L(
        ["哪些事实已知", "哪些未知会影响决定"],
        ["Which facts are known", "Which unknowns matter"],
      ),
      roles: L(
        ["任务负责人", "决策负责人", "验收人"],
        ["Task lead", "Decision owner", "Acceptor"],
      ),
    };
    // The problem itself, its name with the first two items, then the rest two or three at a time.
    g = shot(t, P0, P0 + 0.55);
    if (g > 0) {
      grid(t, g);
      nameText(L("问题本身", "The problem itself"), 600, 400, {
        valign: "top",
        alpha: g * ramp(t, P0, 0.35),
      });
      stack(items.problem.slice(0, 2), 600, 470, {
        valign: "top",
        color: P.muted,
        alpha: g * ramp(t, P0, 0.35),
        size: NOTE,
      });
    }
    wave(P0 + 0.55, P0 + 1.1, items.problem.slice(2, 5));
    wave(P0 + 1.1, P0 + 1.65, items.problem.slice(5, 7));
    // What is known and unknown, then its two items.
    g = shot(t, P0 + 1.65, P0 + 2.2);
    if (g > 0) {
      grid(t, g);
      nameText(L("已知和未知", ["What is known", "and unknown"]), 600, 400, {
        valign: "top",
        alpha: g * ramp(t, P0 + 1.65, 0.35),
      });
    }
    wave(P0 + 2.2, P0 + 2.75, items.known);
    // Ownership, with the three roles named one after another.
    g = shot(t, P0 + 2.75, P0 + 3.3);
    if (g > 0) {
      grid(t, g);
      nameText(L("归属", "Ownership"), 600, 400, {
        valign: "top",
        alpha: g * ramp(t, P0 + 2.75, 0.35),
      });
      stack(items.roles.slice(0, 2), 600, 470, {
        valign: "top",
        color: P.muted,
        alpha: g * ramp(t, P0 + 2.75, 0.35),
        size: NOTE,
      });
    }
    wave(P0 + 3.3, edge(2), items.roles.slice(2));
    void [known, ownership];
  }

  // S2 — constraints must also be named; collecting information is not the goal, and what judgment it could change.
  {
    const [constraints, collecting, notGoal, which] = ats(s, [
      "constraints",
      "collecting",
      "not-goal",
      "which",
    ]);
    let g = shot(t, edge(2), collecting);
    if (g > 0) {
      rails(240, 1720, 270, 820, g);
      box(720, 290, 440, 140, { fill: P.row, alpha: g, radius: 8 });
      box(720, 290, 440, 140, {
        stroke: P.line,
        width: WEIGHT,
        alpha: g,
        radius: 8,
      });
      nameText(L("约束", "Constraints"), 940, 326, {
        alpha: g * arrive(t, constraints),
      });
      nameText(
        L("时间、成本、合规、技术和资源", [
          "Time, cost, compliance,",
          "technical and resource",
        ]),
        940,
        L(380, 386),
        {
          color: P.muted,
          alpha: g * arrive(t, constraints + 0.35),
          size: NOTE,
        },
      );
    }
    g = shot(t, collecting, notGoal);
    if (g > 0) {
      rails(240, 1720, 270, 820, g);
      tableMark(630, 600, 120, 84, { alpha: g * arrive(t, collecting) });
      nameText(L("收集信息", "Collecting information"), 690, 726, {
        alpha: g * arrive(t, collecting),
      });
    }
    g = shot(t, notGoal, which);
    if (g > 0) {
      rails(240, 1720, 270, 820, g);
      tableMark(630, 600, 120, 84, { alpha: g });
      nameText(L("收集信息", "Collecting information"), 690, 726, { alpha: g });
      nameText(L("本身不是目的", "is not the goal"), 690, 768, {
        color: P.muted,
        alpha: g * arrive(t, notGoal),
        size: NOTE,
      });
    }
    g = shot(t, which, edge(3));
    if (g > 0) {
      const j = g * arrive(t, which),
        name = L("能改变哪个判断", "Which judgment it could change"),
        jw = widest(name);
      rails(240, 1720, 270, 820, g);
      tableMark(630, 600, 120, 84, { alpha: g });
      nameText(L("收集信息", "Collecting information"), 690, 726, { alpha: g });
      nameText(L("本身不是目的", "is not the goal"), 690, 768, {
        color: P.muted,
        alpha: g,
        size: NOTE,
      });
      link(758, 642, 1290, 642, {
        width: WEIGHT,
        alpha: j,
        draw: { t, at: which },
      });
      balanceMark(1350, 640, { alpha: j });
      force("should", 1350 - jw / 2 - 24, 726, 36, j);
      nameText(name, 1350, 726, { alpha: j });
    }
  }

  // S3 — the case: in this backtest the decision is whether the result goes into the internal report; the deadline is
  // the report's release window.
  {
    const [backtest, toSupport, goesInto, deadline, window] = ats(s, [
      "this-backtest",
      "to-support",
      "goes-into",
      "deadline",
      "window",
    ]);
    const supportName = L("要支持的决定", "The decision to support"),
      decisionName = L("结果能否写进内部报告", [
        "Whether the result goes",
        "into the internal report",
      ]),
      left = DECISION.x - DECISION.w / 2;
    const card = (g, alpha) =>
      backtestCard(CARD_X, 412, 360, 130, {
        alpha,
        name: 0,
        on: 0,
        dashed: 1,
        rise: 60,
      });
    let g = shot(t, edge(3), toSupport);
    if (g > 0) {
      const lead = g * arrive(t, backtest);
      card(g, lead);
      extensionTag(CARD_X + 360, 384, lead);
      illustrative(lead);
      nameText(L("这项回测", "This backtest"), CARD_X + 180, 602, {
        alpha: lead,
      });
    }
    g = shot(t, toSupport, goesInto);
    if (g > 0) {
      const supports = g * arrive(t, toSupport);
      card(g, g);
      link(CARD_X + 360, 477, left - 8, DECISION.y, {
        route: "hvh",
        mid: (CARD_X + 360 + left) / 2,
        width: WEIGHT,
        alpha: supports,
      });
      nameText(L("这项回测", "This backtest"), CARD_X + 180, 602, { alpha: g });
      if (!en)
        nameText(supportName, DECISION.x, DECISION.y - 76, {
          color: P.muted,
          alpha: supports,
          size: NOTE,
        });
      tile("", DECISION.x, DECISION.y, DECISION.w, supports, {
        h: 96,
        size: LABEL,
        edge: P.authority,
      });
    }
    g = shot(t, goesInto, deadline);
    if (g > 0) {
      const decision = g * arrive(t, goesInto);
      card(g, g);
      nameText(L("这项回测", "This backtest"), CARD_X + 180, 602, { alpha: g });
      tile("", DECISION.x, DECISION.y, DECISION.w, decision, {
        h: 96,
        size: LABEL,
        edge: P.authority,
      });
      if (!en)
        nameText(supportName, DECISION.x, DECISION.y - 76, {
          color: P.muted,
          alpha: g,
          size: NOTE,
        });
      nameText(decisionName, DECISION.x, DECISION.y, {
        alpha: decision,
        size: LABEL,
      });
    }
    g = shot(t, deadline, window);
    if (g > 0) {
      rails(240, 1720, 270, 820, g);
      line(TIME_X[0], TIME_Y, TIME_X[1], TIME_Y, {
        color: P.line,
        width: WEIGHT,
        alpha: g * arrive(t, deadline),
      });
      nameText(L("期限", "Its deadline"), TIME_X[0] - 20, TIME_Y, {
        align: "right",
        alpha: g * arrive(t, deadline),
      });
      tile("", DECISION.x, DECISION.y, DECISION.w, g, {
        h: 96,
        size: LABEL,
        edge: P.authority,
      });
      nameText(decisionName, DECISION.x, DECISION.y, {
        alpha: g,
        size: LABEL,
      });
    }
    g = shot(t, window, null);
    if (g > 0) {
      const due = g,
        open = g * arrive(t, window),
        mid = (WINDOW[0] + WINDOW[1]) / 2;
      rails(240, 1720, 270, 820, g);
      if (!en) {
        tile("", DECISION.x, DECISION.y, DECISION.w, g, {
          h: 96,
          size: LABEL,
          edge: P.authority,
        });
        nameText(decisionName, DECISION.x, DECISION.y, {
          alpha: g,
          size: LABEL,
        });
      }
      line(TIME_X[0], TIME_Y, TIME_X[1], TIME_Y, {
        color: P.line,
        width: WEIGHT,
        alpha: due,
      });
      nameText(L("期限", "Its deadline"), TIME_X[0] - 20, TIME_Y, {
        align: "right",
        alpha: due,
      });
      line(WINDOW[0], TIME_Y, WINDOW[1], TIME_Y, {
        color: P.authority,
        width: WEIGHT * 2,
        alpha: open,
      });
      for (const x of WINDOW)
        line(x, TIME_Y - 18, x, TIME_Y + 18, {
          color: P.authority,
          width: WEIGHT,
          alpha: open,
        });
      link(mid, DECISION.y + 56, mid, TIME_Y - 28, {
        color: P.authority,
        width: WEIGHT,
        alpha: open,
        draw: { t, at: window },
      });
      nameText(
        L("报告的发布窗口", "The report’s release window"),
        mid,
        TIME_Y + 54,
        { alpha: open },
      );
    }
  }
};
