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
import { LABEL, P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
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
  BASIS = en ? wordLines("scenes.f18.first.01") : word("scenes.f18.first.01"),
  /* A station on an exchange's order: an ink point on its line. */
  dotStation = (x, y, alpha) => dot(x, y, 11, { color: P.ink, alpha });

export function firstShots(s, t, edge) {
  // S0 — the exchange's order: purpose first with the must bar, the answer to the actual need with the should bar,
  // then the process.
  {
    const [communication, answer, process, purpose] = ats(s, ["communication", "answer", "process", "purpose"]),
      purposeAt = L(cue(s, "这次交流的目的", "purpose"), purpose),
      rows = [
        ["purpose", word("scenes.f18.first.02"), purposeAt, "must", purposeAt],
        ["answer", word("scenes.f18.first.03"), communication, "should", answer],
        ["process", word("scenes.f18.first.04"), process, null, process],
      ],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, communication);
        if (has("head")) nameText(word("scenes.f02.scene.12"), ORDER_LEFT, HEAD_Y, { alpha: lead });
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
      refused = word("scenes.f18.first.05"),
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
          nameText(word("scenes.f18.first.06"), GAP_X, GAP_Y[0] - 56, { alpha: lead });
        }
        if (has("gap")) {
          const g1 = g * arrive(t, gap);
          dotStation(GAP_X, GAP_Y[1], g1);
          force("must", GAP_X + BESIDE, GAP_Y[1], labelSize(LABEL) + 8, g1);
          nameText(word("scenes.f18.first.07"), GAP_X + BESIDE + 24, GAP_Y[1], {
            align: "left",
            alpha: g1,
          });
        }
        if (has("clarify")) {
          const c = g * arrive(t, clarify);
          dotStation(GAP_X, GAP_Y[2], c);
          nameText(word("scenes.f18.first.08"), GAP_X - BESIDE, GAP_Y[2], {
            align: "right",
            alpha: c,
          });
        }
        if (has("ask")) {
          const a = g * arrive(t, ask);
          personMark(GAP_X, GAP_Y[3], { alpha: a });
          nameText(word("scenes.f18.first.09"), GAP_X + BESIDE + 24, GAP_Y[3] - 6, {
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
  // the must bars as "must be given" is said; all four stay to the sentence's cut, the one being spoken in ink and
  // those already named in muted ink.
  {
    const [update, lead_, basis, needed, next, given] = ats(s, [
        "update",
        "lead",
        "basis",
        "decision-needed",
        "next",
        "given",
      ]),
      name = word("scenes.f18.first.10"),
      left = 960 - (widest(name) + 56) / 2,
      h = (UPDATE.bottom - UPDATE.top) / 4,
      edges = [UPDATE.top, UPDATE.top + h, UPDATE.top + 2 * h, UPDATE.top + 3 * h, UPDATE.bottom],
      parts = edges.slice(0, 4).map((y, k) => [y, edges[k + 1]]),
      rows = [
        ["concl", word("scenes.f18.first.11"), lead_, "should"],
        ["basis", BASIS, basis, "must"],
        ["needed", word("scenes.f18.first.12"), needed, "must"],
        [
          "next",
          en ? wordLines("scenes.f18.first.13") : word("scenes.f18.first.13"),
          next,
          "must",
        ],
      ].map(([key, v, word, kind]) => ({ key, lines: Array.isArray(v) ? v : [v], word, kind })),
      rowsLeft = 960 - (24 + Math.max(...rows.map((r) => widest(r.lines)))) / 2,
      g = shot(t, edge(2), edge(3));
    if (g > 0) {
      const lead = g * arrive(t, update),
        mustBars = g * arrive(t, given);
      documentMark(left, 230, 36, 46, { alpha: lead, rows: 2 });
      nameText(name, left + 56, 254, { align: "left", alpha: lead });
      openBoard(UPDATE.left, UPDATE.right, UPDATE.top, UPDATE.bottom, lead, edges.slice(1, 4));
      rows.forEach((row, k) => {
        const a = g * arrive(t, row.word),
          joins = row.key === "next" ? row.lines.map((v, j) => (j ? saidAt(s, "next", v) : row.word)) : [row.word],
          bar = row.kind === "must" ? Math.min(a, mustBars) : a,
          y = (parts[k][0] + parts[k][1]) / 2,
          cur = t >= row.word && (k < rows.length - 1 ? t < rows[k + 1].word : true);
        force(row.kind, rowsLeft, y, rowBar(LABEL, row.lines.length - 1), bar);
        builtLabel(t, row.lines, joins, rowsLeft + 24, y, {
          align: "left",
          color: cur ? P.ink : P.muted,
          alpha: g,
          size: LABEL,
          set: "update",
        });
      });
    }
  }
}
