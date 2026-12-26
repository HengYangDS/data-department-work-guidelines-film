/* Scene 18, sentences 1 to 3: the exchange's order, its purpose first and the answer to the reader's actual need
 * before the process; the gap stated first when decisive facts or authority are missing, then clarified or escalated,
 * before anyone is asked to act, and no request beyond one's own authority; and an important update in four parts.
 * Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three rows with one
 * role colour. */

import {
  WEIGHT,
  arrive,
  builtLabel,
  documentMark,
  force,
  openBoard,
  personMark,
  rowBar,
  saidAt,
} from "../../case/objects.js";
import { cross } from "../../drawing/symbols.js";
import { dot, labelSize, line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { ats, forcedName, ring, widest } from "./parts.js";

const ORDER_Y = 620,
  ORDER_LEFT = L(360, 340),
  ORDER_RIGHT = L(1600, 1680),
  HEAD_Y = 450,
  STATIONS = L([520, 1000, 1480], [560, 1040, 1520]),
  GAP_X = 960,
  GAP_Y = [356, 456, 556, 706],
  BESIDE = 44,
  UPDATE = { left: 480, right: 1440, top: 300, bottom: 780 },
  BASIS = L("依据、影响和当前的风险或阻碍", ["Its basis, impact and current risks or blockers"]),
  /* A station on an exchange's order: an ink point on its line. */
  dotStation = (x, y, alpha) => dot(x, y, 11, { color: P.ink, alpha });

export function firstShots(s, t, edge) {
  // S0 — the exchange's order: purpose first with the must bar, the answer to the actual need with the should bar,
  // then the process.
  {
    const [communication, answer, process, purpose] = ats(s, ["communication", "answer", "process", "purpose"]),
      purposeAt = L(cue(s, "这次交流的目的", "purpose"), purpose),
      rows = [
        ["purpose", L("这次交流的目的", "The exchange’s purpose"), purposeAt, "must", purposeAt],
        ["answer", L("回答对方的实际需要", "Answer the reader’s actual need"), communication, "should", answer],
        ["process", L("再讲过程", "Recounting the process"), process, null, process],
      ],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, communication);
        if (has("head")) nameText(L("沟通", "Communication"), ORDER_LEFT, HEAD_Y, { alpha: lead });
        line(ORDER_LEFT, HEAD_Y + 26, ORDER_LEFT, ORDER_Y + WEIGHT / 2, { color: P.line, width: WEIGHT, alpha: lead });
        line(ORDER_LEFT, ORDER_Y, ORDER_RIGHT, ORDER_Y, { color: P.line, width: WEIGHT, alpha: lead });
        rows.forEach(([key, name, word, kind, bar], i) => {
          if (!has(key)) return;
          const a = g * arrive(t, word),
            x = STATIONS[i];
          dotStation(x, ORDER_Y, a);
          if (kind) forcedName(name, x, ORDER_Y - 56, a, kind, g * arrive(t, bar));
          else nameText(name, x, ORDER_Y - 56, { alpha: a });
        });
      },
      shots = [
        [null, process, ["head", "answer"]],
        [process, purposeAt, ["head", "answer", "process"]],
        [purposeAt, edge(1), ["answer", "process", "purpose"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the gap first: what is missing, the gap stated with the must bar, clarified or escalated, then anyone asked
  // to act; asking for action beyond one's own authority refused in ink.
  {
    const [missing, gap, clarify, ask, beyond] = ats(s, ["missing", "gap", "clarify", "ask", "beyond"]),
      refused = L("要求别人做超出自己权限的事", "Request action beyond their own authority"),
      s26 = Math.min(26, labelSize(LABEL) * 0.9),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, missing),
          stations = [
            has("missing") ? GAP_Y[0] + 30 : null,
            has("gap") ? GAP_Y[1] : null,
            has("clarify") ? GAP_Y[2] : null,
            has("ask") ? GAP_Y[3] - 38 : null,
          ].filter((v) => v !== null);
        if (stations.length > 1)
          line(GAP_X, stations[0], GAP_X, stations[stations.length - 1], {
            color: P.line,
            width: WEIGHT,
            alpha: g * arrive(t, gap),
          });
        if (has("missing")) {
          ring(GAP_X, GAP_Y[0], { alpha: lead, r: 24 });
          nameText(L("决定性的事实或权限", "Decisive facts or authority"), GAP_X, GAP_Y[0] - 56, { alpha: lead });
        }
        if (has("gap")) {
          const g1 = g * arrive(t, gap);
          dotStation(GAP_X, GAP_Y[1], g1);
          force("must", GAP_X + BESIDE, GAP_Y[1], labelSize(LABEL) + 8, g1);
          nameText(L("必须先讲明缺口", "The gap must be stated"), GAP_X + BESIDE + 24, GAP_Y[1], {
            align: "left",
            alpha: g1,
          });
        }
        if (has("clarify")) {
          const c = g * arrive(t, clarify);
          dotStation(GAP_X, GAP_Y[2], c);
          nameText(L("澄清或上报", "Clarified or escalated"), GAP_X - BESIDE, GAP_Y[2], {
            align: "right",
            alpha: c,
          });
        }
        if (has("ask")) {
          const a = g * arrive(t, ask);
          personMark(GAP_X, GAP_Y[3], { alpha: a });
          nameText(L("请别人行动", "Anyone is asked to act"), GAP_X + BESIDE + 24, GAP_Y[3] - 6, {
            align: "left",
            alpha: a,
          });
        }
        if (has("beyond")) {
          const b = g * arrive(t, beyond),
            cx = 960 - (16 + s26) / 2;
          nameText(refused, cx, 790, { alpha: b });
          cross(cx + widest(refused, LABEL) / 2 + 6 + s26 / 2, 790, s26, { color: P.ink, alpha: b, width: WEIGHT });
        }
      },
      shots = [
        [edge(1), gap, ["missing"]],
        [gap, clarify, ["missing", "gap"]],
        [clarify, ask, ["missing", "gap", "clarify"]],
        [ask, beyond, ["gap", "clarify", "ask"]],
        [beyond, edge(2), ["clarify", "ask", "beyond"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — an important update in four parts: the conclusion or present state with the should bar; the other three with
  // the must bars as "must be given" is said.
  {
    const [update, lead_, basis, needed, next, given] = ats(s, [
        "update",
        "lead",
        "basis",
        "decision-needed",
        "next",
        "given",
      ]),
      name = L("重要的更新", "An important update"),
      left = 960 - (widest(name) + 56) / 2,
      h = (UPDATE.bottom - UPDATE.top) / 4,
      edges = [UPDATE.top, UPDATE.top + h, UPDATE.top + 2 * h, UPDATE.top + 3 * h, UPDATE.bottom],
      parts = edges.slice(0, 4).map((y, k) => [y, edges[k + 1]]),
      rows = [
        ["concl", L("结论或现状", "The conclusion or present state"), lead_, "should"],
        ["basis", BASIS, basis, "must"],
        ["needed", L("需要由谁在何时之前作出的决定", "Any decision needed from whom and by when"), needed, "must"],
        [
          "next",
          L(
            "下一步的负责人、期限和完成条件",
            ["The next action’s owner, due time", "and completion condition"],
          ),
          next,
          "must",
        ],
      ].map(([key, v, word, kind]) => ({ key, lines: Array.isArray(v) ? v : [v], word, kind })),
      rowsLeft = 960 - (24 + Math.max(...rows.map((r) => widest(r.lines)))) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, update);
        if (has("head")) {
          documentMark(left, 230, 36, 46, { alpha: lead, rows: 2 });
          nameText(name, left + 56, 254, { align: "left", alpha: lead });
          openBoard(UPDATE.left, UPDATE.right, UPDATE.top, UPDATE.bottom, lead, edges.slice(1, 4));
        }
        const mustBars = g * arrive(t, given);
        rows.forEach((row, k) => {
          if (!has(row.key)) return;
          const a = g * arrive(t, row.word),
            joins = row.key === "next" ? row.lines.map((v, j) => (j ? saidAt(s, "next", v) : row.word)) : [row.word],
            bar = row.kind === "must" ? Math.min(a, mustBars) : a,
            y = (parts[k][0] + parts[k][1]) / 2;
          force(row.kind, rowsLeft, y, rowBar(LABEL, row.lines.length - 1), bar);
          builtLabel(t, row.lines, joins, rowsLeft + 24, y, { align: "left", alpha: g, size: LABEL });
        });
      },
      shots = en
        ? [
            [edge(2), lead_, ["head"]],
            [lead_, basis, ["head", "concl"]],
            [basis, needed, ["head", "concl", "basis"]],
            [needed, next, ["concl", "basis", "needed"]],
            [next, edge(3), ["needed", "next"]],
          ]
        : [
            [edge(2), lead_, ["head"]],
            [lead_, basis, ["head", "concl"]],
            [basis, needed, ["head", "concl", "basis"]],
            [needed, next, ["concl", "basis", "needed"]],
            [next, edge(3), ["basis", "needed", "next"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
