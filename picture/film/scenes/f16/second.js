/* Scene 16, sentences 4 and 5: the collaboration page, its lists named beside their pages; and the five kinds of
 * situation in which an Agent must stop the affected action and escalate. Each sentence is one shot; sub-shots cut on
 * a word of the sentence, and names stay in a window of three rows with one role colour. */

import { WEIGHT, arrive, builtLabel, documentMark, saidAt, stopMark, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { ahead } from "../f26/marks.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { ats, widest } from "./parts.js";

const SPINE_X = L(960, 970),
  PAGE_W = 90,
  PAGE_H = 124,
  PAGE_GAP = 24,
  ROW_TOP = [400, 560],
  SPINE = { top: 400, bottom: 684 },
  PAGE_NAMES = L(
    [
      ["五种角色各自", "能做和保留的事"],
      ["智能体动手前", "必须确认的事项"],
      ["什么条件下才可以", "并行使用多个智能体"],
      ["五类情况"],
    ],
    [
      ["What each of five roles may do and retain"],
      ["What an Agent must confirm before it acts"],
      ["Conditions without which several", "Agents must not work in parallel"],
      ["Five kinds", "of situation"],
    ],
  ),
  TITLE = L("人与人工智能的协作", "Human–AI Collaboration"),
  RULE = L("必须停下受影响的行动并上报", "Must stop the affected action and escalate"),
  TREES = [[5, 0], [5, "confirm"], [0, null], [5, null]];

export function secondShots(s, t, edge) {
  const [page, stopEscalate] = ats(s, ["page", "stop-escalate"]),
    [confirm, roles, parallel, fiveKinds] = ats(s, ["confirm", "roles", "parallel", "five-kinds"]),
    open = en ? page : saidAt(s, "roles", "保留"),
    first = L(open, roles),
    lists = [first, first, parallel, fiveKinds],
    named = [first, L(open, ahead(s, "confirm", 1.2)), parallel, fiveKinds],
    spineAt = en ? open : roles;

  const pagePart = (g, i, a) => {
    const right = i % 2 === 1,
      x = right ? SPINE_X + PAGE_GAP : SPINE_X - PAGE_GAP - PAGE_W,
      y = ROW_TOP[Math.floor(i / 2)],
      cy = y + PAGE_H / 2,
      rows = TREES[i][0],
      own = TREES[i][1];
    line(right ? SPINE_X : SPINE_X - PAGE_GAP, cy, right ? SPINE_X + PAGE_GAP : SPINE_X, cy, {
      color: P.line,
      width: WEIGHT,
      alpha: a,
    });
    documentMark(x, y, PAGE_W, PAGE_H, { alpha: a, rows: 0 });
    for (let k = 0; k < rows; k++) {
      const ry = y + 34 + (k * 80) / rows;
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    const lines = Array.isArray(PAGE_NAMES[i]) ? PAGE_NAMES[i] : [PAGE_NAMES[i]];
    return { right, x, cy, lines, own };
  };
  const drawLabel = (g, i, p) => {
    const lines = p.lines,
      ats2 = lines.map((v, k) => (p.own && k ? saidAt(s, p.own, v) : en ? named[i] : lists[i]));
    builtLabel(t, lines, ats2, p.right ? p.x + PAGE_W + 20 : p.x - 20, p.cy, {
      align: p.right ? "left" : "right",
      alpha: g,
      size: NOTE,
      set: "lists",
    });
  };
  const spine = (g) => line(SPINE_X, SPINE.top, SPINE_X, SPINE.bottom, { color: P.line, width: WEIGHT, alpha: g * arrive(t, spineAt) });

  // S3 — the collaboration page and its first three lists, each page beside its name.
  {
    const draw = (g, keys) => {
      const has = (k) => keys.includes(k);
      spine(g);
      if (has("title")) {
        const p = g * arrive(t, page);
        tile(TITLE, SPINE_X, 328, 384, p, { edge: P.authority, h: 96, set: "pages" });
        link(SPINE_X, 376, SPINE_X, SPINE.top, { width: WEIGHT, alpha: p, draw: { t, at: page }, end: false });
      }
      [0, 1, 2].forEach((i) => {
        if (!has("P" + i)) return;
        const a = g * arrive(t, lists[i]),
          p = pagePart(g, i, a);
        drawLabel(g, i, p);
      });
    };
    const shots = en
      ? [
          [edge(3), roles, ["title"]],
          [roles, named[1], ["title", "P0"]],
          [named[1], parallel, ["title", "P0", "P1"]],
          [parallel, edge(4), ["title", "P2"]],
        ]
      : [
          [edge(3), open, []],
          [open, confirm, ["P0"]],
          [confirm, parallel, ["P1"]],
          [parallel, page, ["P2"]],
          [page, edge(4), ["title", "P2"]],
        ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — the fifth list, five kinds of situation, and the rule: stop the affected action and escalate.
  {
    const draw = (g, keys) => {
      const has = (k) => keys.includes(k);
      line(SPINE_X, SPINE.top, SPINE_X, SPINE.bottom, { color: P.line, width: WEIGHT, alpha: g });
      if (has("title")) {
        const p = g * arrive(t, page);
        tile(TITLE, SPINE_X, 328, 384, p, { edge: P.authority, h: 96, set: "pages" });
        link(SPINE_X, 376, SPINE_X, SPINE.top, { width: WEIGHT, alpha: p, draw: { t, at: page }, end: false });
      }
      if (has("P3")) {
        const a = g * arrive(t, fiveKinds),
          p = pagePart(g, 3, a);
        drawLabel(g, 3, p);
      }
      if (has("rule")) {
        const halt = g * arrive(t, stopEscalate),
          w = widest(RULE),
          left = 960 - (w + 100) / 2;
        stopMark(left + 24, 742, 24, { alpha: halt });
        nameText(RULE, left + 96, 742, { align: "left", alpha: halt });
      }
    };
    const shots = [
      [edge(4), stopEscalate, ["title", "P3"]],
      [stopEscalate, null, ["P3", "rule"]],
    ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
