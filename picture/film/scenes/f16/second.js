/* Scene 16, sentences 4 and 5: the collaboration page, its lists named beside their pages; and the five kinds of
 * situation in which an Agent must stop the affected action and escalate. Each sentence is one shot; sub-shots cut on
 * a word of the sentence, and names stay in a window of three rows with one role colour. */

import { WEIGHT, arrive, builtLabel, documentMark, stopMark, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { ahead } from "../f26/marks.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { ats, inkAgent, widest } from "./parts.js";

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
  ROWS = [5, 5, 0, 5];

export function secondShots(s, t, edge) {
  const [page, stopEscalate] = ats(s, ["page", "stop-escalate"]),
    [confirm, roles, parallel, fiveKinds] = ats(s, ["confirm", "roles", "parallel", "five-kinds"]),
    open = en ? page : roles,
    first = L(open, roles),
    named = [first, L(open, ahead(s, "confirm", 1.2)), parallel, fiveKinds],
    lists = [first, en ? named[1] : confirm, parallel, fiveKinds],
    spineAt = en ? open : roles;

  const pagePart = (g, i, a) => {
    const right = i % 2 === 1,
      x = right ? SPINE_X + PAGE_GAP : SPINE_X - PAGE_GAP - PAGE_W,
      y = ROW_TOP[Math.floor(i / 2)],
      cy = y + PAGE_H / 2;
    line(right ? SPINE_X : SPINE_X - PAGE_GAP, cy, right ? SPINE_X + PAGE_GAP : SPINE_X, cy, {
      color: P.line,
      width: WEIGHT,
      alpha: a,
    });
    documentMark(x, y, PAGE_W, PAGE_H, { alpha: a, rows: ROWS[i] });
    const lines = Array.isArray(PAGE_NAMES[i]) ? PAGE_NAMES[i] : [PAGE_NAMES[i]];
    return { right, x, cy, lines };
  };
  // The en collaboration page's first three lists stand together to the sentence cut, the one being spoken in ink.
  const curList = (i) => t >= named[i] && (i === 2 || t < named[i + 1]);
  const drawLabel = (g, i, p) => {
    const lines = p.lines,
      ats2 = lines.map(() => (en ? named[i] : lists[i]));
    builtLabel(t, lines, ats2, p.right ? p.x + PAGE_W + 20 : p.x - 20, p.cy, {
      align: p.right ? "left" : "right",
      alpha: g,
      size: NOTE,
      ...(en && i < 3
        ? { color: curList(i) ? P.ink : P.muted, set: "lists" }
        : {}),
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
        tile(TITLE, SPINE_X, 328, 384, p, { edge: P.authority, h: 96 });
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
          [parallel, edge(4), ["title", "P0", "P1", "P2"]],
        ]
      : [
          [roles, confirm, ["P0"]],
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
    const agentWord = s.words.find(
        (w) => w.start >= fiveKinds && (en ? w.text === "Agent" : w.text.startsWith("智")),
      ),
      agentAt = agentWord ? agentWord.start : stopEscalate;
    const draw = (g, keys) => {
        const has = (k) => keys.includes(k);
      if (has("title") || has("P3"))
        line(SPINE_X, SPINE.top, SPINE_X, SPINE.bottom, { color: P.line, width: WEIGHT, alpha: g });
      if (has("title")) {
        const p = g * arrive(t, page);
        tile(TITLE, SPINE_X, 328, 384, p, { edge: P.authority, h: 96 });
        link(SPINE_X, 376, SPINE_X, SPINE.top, { width: WEIGHT, alpha: p, draw: { t, at: page }, end: false });
      }
      if (has("P3")) {
        const a = g * arrive(t, fiveKinds),
          p = pagePart(g, 3, a);
        drawLabel(g, 3, p);
      }
      {
        const ag = g * arrive(t, agentAt);
        if (ag > 0 && (en ? has("rule") : true)) {
          inkAgent(420, 742, { alpha: ag });
          nameText(L("智能体", "An Agent"), 420, 686, { alpha: ag });
        }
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
      [stopEscalate, null, en ? ["rule"] : ["P3", "rule"]],
    ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
