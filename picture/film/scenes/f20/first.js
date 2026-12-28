/* Scene 20, sentences 1 and 2: the comparison returns, the researcher reads the actual work rather than the Agent's
 * summary alone, against the three groups of required checks; then the groups' three named checks and the rest in the
 * guidelines. Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three
 * rows with one role colour. */

import {
  PAGES,
  WEIGHT,
  arrive,
  chartOf,
  completes,
  correction,
  documentMark,
  extensionTag,
  force,
  opens,
  personMark,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { check } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { box, line, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { ats, inkAgent, widest } from "./parts.js";

const CARD = chartOf({ x0: 750, x1: 1170, axis: 570, cy: 500, sy: 0.32 }),
  CHECK_SIZE = L(LABEL, NOTE),
  ROW_Y = L([610, 655, 700, 745], [650, 695, 740, 785]),
  BEND_Y = 572,
  SPINE_X = L(650, 640),
  PAGE = { w: 128, h: 160, step: 16 },
  FRONT = [L(1066, 1060), L(368, 408)],
  NAME_GAP = L(60, 20),
  PILE_Y = (FRONT[1] - 2 * PAGE.step + FRONT[1] + PAGE.h) / 2,
  NAME_RIGHT = FRONT[0] - 2 * PAGE.step - NAME_GAP,
  THREE_NAME = L("三组必查事项", "Three groups of required checks");

/* The three groups, three pages as one stroke: the two behind step up and left and stay closed, the front one open
 * with its rows. */
function groupsMark(alpha) {
  const { w, h, step } = PAGE,
    [fx, fy] = FRONT,
    behind = [2, 1].map((k) => [fx - k * step, fy - k * step]);
  for (const [x, y] of [...behind, FRONT]) box(x, y, w, h, { fill: P.row, alpha, radius: 0 });
  stroke(
    () => {
      for (const [x, y] of behind) {
        ctx.moveTo(x + step, y + h);
        ctx.lineTo(x, y + h);
        ctx.lineTo(x, y);
        ctx.lineTo(x + w, y);
        ctx.lineTo(x + w, y + step);
      }
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + w, fy);
      ctx.lineTo(fx + w, fy + h);
      ctx.lineTo(fx, fy + h);
      ctx.closePath();
      for (let i = 0; i < 3; i++) {
        const ry = fy + h * (0.32 + (i * 0.5) / 3);
        ctx.moveTo(fx + w * 0.18, ry);
        ctx.lineTo(fx + w * (i % 2 ? 0.6 : 0.8), ry);
      }
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
}

export function firstShots(s, t, edge) {
  // S0 — the comparison returns; the researcher with his way to the actual work; the Agent's summary alone apart; the
  // three groups of required checks with the must bar, and in English the collaboration page's tile over the pile.
  {
    const [returns, researcher, actual, summary, three] = ats(s, [
        "returns",
        "researcher",
        "actual",
        "summary",
        "three",
      ]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * Math.max(opens(t, s), arrive(t, returns));
        if (has("card")) {
          illustrative(lead);
          box(720, 430, 480, 170, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: lead, radius: 8 });
          line(CARD.x0, CARD.axis, CARD.x1, CARD.axis, { color: P.line, width: WEIGHT, alpha: lead });
          correction(CARD, lead, { published: 0.62 });
          extensionTag(1200, 406, lead);
          nameText(L("比对结果", "The comparison"), 960, 632, { alpha: g * arrive(t, returns) });
        }
        if (has("researcher")) {
          const r = g * arrive(t, researcher);
          personMark(960, 330, { alpha: r });
          nameText(L("研究员", "The researcher"), 920, 330, { align: "right", alpha: r });
          link(960, 362, 960, 422, {
            width: WEIGHT,
            alpha: g * arrive(t, actual),
            draw: { t, at: actual },
          });
        }
        if (has("summary")) {
          const m = g * arrive(t, summary);
          documentMark(880, 670, 70, 88, { alpha: m, rows: 3 });
          inkAgent(1050, 714, { alpha: m });
          link(1028, 714, 958, 714, { width: WEIGHT, alpha: m, end: false });
          nameText(L("智能体的摘要", "The Agent's summary"), 965, 790, { alpha: m });
        }
        if (has("three")) {
          groupsMark(lead);
          force("must", NAME_RIGHT - widest(THREE_NAME) - 24, PILE_Y, 32, lead);
          nameText(THREE_NAME, NAME_RIGHT, PILE_Y, { align: "right", alpha: lead });
          if (en) {
            const pileX = FRONT[0] - 2 * PAGE.step + (PAGE.w + 2 * PAGE.step) / 2;
            tile(PAGES[5][1], pileX, L(256, 296), 384, lead, { edge: P.authority, h: 72 });
            link(pileX, L(294, 334), pileX, FRONT[1] - 2 * PAGE.step - 2, {
              width: WEIGHT,
              alpha: lead,
              end: false,
            });
          }
        }
      },
      shots = [
        [null, researcher, ["card"]],
        [researcher, summary, ["card", "researcher"]],
        [summary, three, ["card", "researcher", "summary"]],
        [three, edge(1), ["three"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the three groups' three checks, each a tick in ink drawn on its own words, and the rest in the guidelines.
  // In English the three stand from their words to the sentence's cut, the one being spoken in ink.
  {
    const [three, said, evidence, approval] = ats(s, ["three", "version", "evidence", "approval"]),
      rest = en ? null : at(s, "rest"),
      restCut = en ? approval + 0.55 : rest,
      among = cue(s, "包括", "Among them"),
      items = [among, evidence, approval],
      names = [
        L("核验在当前版本上运行", "Verification ran on the current version"),
        L("说法是否超出证据", "The claim stays inside its evidence"),
        L("决策负责人的明确批准", "The decision owner's explicit approval"),
      ],
      place = (i) => [SPINE_X, ROW_Y[i]],
      drop = (i, alpha) =>
        line(SPINE_X, ROW_Y[i - 1], SPINE_X, ROW_Y[i], { color: P.line, width: WEIGHT, alpha }),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, three),
          wayA = g * arrive(t, among);
        if (has("pile")) {
          groupsMark(lead);
          force("must", NAME_RIGHT - widest(THREE_NAME) - 24, PILE_Y, 32, lead);
          nameText(THREE_NAME, NAME_RIGHT, PILE_Y, { align: "right", alpha: lead });
          link(FRONT[0] + PAGE.w / 2, FRONT[1] + PAGE.h + 4, SPINE_X, ROW_Y[0], {
            route: "vhv",
            mid: BEND_Y,
            width: WEIGHT,
            alpha: wayA,
            draw: { t, at: among },
            end: false,
          });
        }
        names.forEach((v, i) => {
          if (!has("check" + i)) return;
          const a = g * arrive(t, items[i]),
            [x, y] = place(i);
          if (i && has("check" + (i - 1))) drop(i, Math.min(a, wayA));
          check(x + 56, y, 26, {
            alpha: a,
            draw: { t, at: i ? items[i] : said },
            width: WEIGHT,
            color: P.ink,
          });
          nameText(v, x + 90, y, {
            align: "left",
            alpha: a,
            size: CHECK_SIZE,
            ...(en
              ? {
                  color: t >= items[i] && (i < 2 ? t < items[i + 1] : true) ? P.ink : P.muted,
                  set: "checks",
                }
              : {}),
          });
        });
        if (has("rest")) {
          const r = g * (en ? completes(t, approval, 0.3) : arrive(t, rest)),
            [rx, ry] = place(3);
          if (has("check2")) drop(3, Math.min(r, wayA));
          documentMark(rx + 40, ry - 20, 32, 40, { alpha: r, rows: 2 });
          nameText(L("细目见原文", "In the guidelines"), rx + 90, ry, {
            align: "left",
            alpha: r,
            color: P.muted,
            size: CHECK_SIZE,
          });
        }
      },
      shots = en
        ? [
            [edge(1), evidence, ["pile", "check0"]],
            [evidence, approval, ["pile", "check0", "check1"]],
            [approval, edge(2), ["check0", "check1", "check2", "rest"]],
          ]
        : [
            [edge(1), evidence, ["pile", "check0"]],
            [evidence, approval, ["pile", "check0", "check1"]],
            [approval, restCut, ["check0", "check1", "check2"]],
            [restCut, edge(2), ["check2", "rest"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
