/* Scene 19, sentences 1 to 3: the head of research, decision owner of the report's content, decides the release goes
 * ahead without this result; options include the status quo, the authorized person decides and no analysis stands in
 * for authorization; and the decision record's fields with the first action. Each sentence is one shot; sub-shots cut
 * on a word of the sentence, and names stay in a window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  documentMark,
  extensionTag,
  force,
  later,
  personMark,
  rails,
  saidAt,
  sealMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { CARD, PAGE_X, releaseLine, releaseMark } from "../f17/case.js";
import { ats, inkRecord, widest } from "./parts.js";

const HEAD_X = 900,
  HEAD_Y = L(380, 360),
  FIELDS = {
    left: L(650, 560),
    mid: L(990, 1000),
    right: L(1330, 1440),
    top: 380,
    bottom: 760,
    inset: 30,
  },
  FIELD_Y = [420, 488, 556, 624, 692];

export function firstShots(s, t, edge) {
  // S0 — the choice: the head of research, gold, decision owner of the report's content; the release turns gold under
  // its link and goes ahead without the result, which stands apart.
  {
    const [head, owner, decides] = ats(s, ["head", "content-owner", "decides"]),
      resultAt = saidAt(s, "decides", L("这项结果", "this result")),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, head);
        illustrative(lead);
        releaseLine(lead);
        if (has("head")) {
          const a = g * arrive(t, head);
          personMark(HEAD_X, HEAD_Y, { alpha: a, color: P.authority });
          nameText(L("研究负责人", "The head of research"), HEAD_X, HEAD_Y + 66, { alpha: a });
        }
        if (has("owner"))
          nameText(
            L("报告内容的决策负责人", "The decision owner of the report’s content"),
            HEAD_X - L(0, 130),
            HEAD_Y + L(102, 116),
            { alpha: g * arrive(t, owner), size: NOTE, color: P.muted },
          );
        if (has("release")) {
          const d = g * arrive(t, decides);
          releaseMark(d, P.authority);
          link(HEAD_X + 40, HEAD_Y - 8, PAGE_X, 462, {
            route: "hv",
            color: P.authority,
            width: WEIGHT,
            alpha: d,
            draw: { t, at: decides },
          });
          extensionTag(PAGE_X + 50, 452, d, "left");
          nameText(L("这次发布不含这项结果", "The release goes ahead without this result"), PAGE_X, 652, {
            alpha: d,
          });
        }
        if (has("result")) {
          const r = g * arrive(t, resultAt);
          backtestCard(CARD.x, CARD.y, CARD.w, CARD.h, { alpha: r, name: 0, on: 0, rise: 44 });
          nameText(L("这项结果", "This result"), CARD.x + CARD.w / 2, CARD.y + CARD.h + 36, { alpha: r });
        }
      },
      shots = en
        ? [
            [edge(0), owner, ["head"]],
            [owner, decides, ["head", "owner"]],
            [decides, resultAt, ["head", "owner", "release"]],
            [resultAt, edge(1), ["release", "result"]],
          ]
        : [
            [edge(0), owner, ["head"]],
            [owner, decides, ["head", "owner"]],
            [decides, resultAt, ["head", "owner", "release"]],
            [resultAt, edge(1), ["release", "result"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the options: a page of three rows with the status quo on the should bar; the authorized person, gold, and the
  // seal of authorization; a long analysis, its way to the seal refused in ink.
  {
    const [options, statusQuo, authorized, analysis, standIn] = ats(s, [
        "options",
        "status-quo",
        "authorized",
        "analysis",
        "stand-in",
      ]),
      O = { x: 875, y: 360 },
      WHO_X = 740,
      WAY_Y = 690,
      LONG = { x: 1260, y: 580 },
      crossX = (LONG.x - 4 + WHO_X + 36) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          quo = has("quo") ? g * arrive(t, statusQuo) : 0;
        if (has("options")) {
          const lead = g * arrive(t, options);
          documentMark(O.x, O.y, 150, 190, { alpha: lead, rows: 0 });
          nameText(L("方案", "Options"), O.x + 75, O.y - 40, { alpha: lead });
          [0, 1, 2].forEach((k) =>
            line(O.x + 26, O.y + 56 + k * 46, O.x + 120, O.y + 56 + k * 46, {
              color: P.ink,
              width: WEIGHT,
              alpha: k ? lead : Math.max(lead * 0.62, quo),
            }),
          );
        }
        if (has("quo")) {
          force("should", O.x + 190, O.y + 56, 30, quo);
          nameText(L("维持现状", "The status quo"), O.x + 214, O.y + 56, { align: "left", alpha: quo });
        }
        if (has("who")) {
          const who = g * arrive(t, authorized);
          personMark(WHO_X, 560, { alpha: who, color: P.authority });
          nameText(L("由经授权的人决定", "Authorized person decides"), WHO_X, 626, { alpha: who });
          sealMark(WHO_X, WAY_Y, 28, { alpha: who });
        }
        if (has("long")) {
          const long = g * arrive(t, analysis);
          documentMark(LONG.x, LONG.y, 90, 160, { alpha: long, rows: 6 });
          nameText(L("再长的分析", "A long analysis"), LONG.x + 45, LONG.y + 198, { alpha: long });
        }
        if (has("stand")) {
          const refuse = g * arrive(t, standIn);
          link(LONG.x - 4, WAY_Y, WHO_X + 36, WAY_Y, {
            width: WEIGHT,
            alpha: refuse,
            draw: { t, at: standIn },
          });
          cross(crossX, WAY_Y, 26, { alpha: g * later(t, standIn, 0.4), width: WEIGHT, color: P.ink });
          nameText(L("代替授权", "Stand in for authorization"), crossX, WAY_Y + 44, {
            alpha: refuse,
            size: NOTE,
          });
        }
      },
      shots = [
        [edge(1), statusQuo, ["options"]],
        [statusQuo, authorized, ["options", "quo"]],
        [authorized, analysis, ["options", "quo", "who"]],
        [analysis, standIn, ["quo", "who", "long"]],
        [standIn, edge(2), ["who", "long", "stand"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — the decision record: the existing work record's ruled page with the must bar; its fields on two columns, each
  // on its words, the left the decision and the right the first action.
  {
    const [made, record, what, who, date, why, revisit, firstAction, actionOwner, done] = ats(s, [
        "made",
        "record",
        "what",
        "who",
        "date",
        "why",
        "revisit",
        "first-action",
        "action-owner",
        "done",
      ]),
      head = L("必须在现有的工作记录里写明", "The existing work record must state"),
      left = 960 - (widest(head) + 104) / 2,
      decided = [
        ["what", L("决定了什么", "What was decided"), what],
        ["who", L("由谁", "By whom"), who],
        ["date", L("在哪一天", "On what date"), date],
        ["why", L("为什么", "Why"), why],
        ["revisit", L("重新审视的条件", "Its revisit trigger"), revisit],
      ],
      action = [
        ["first-action", L("第一项行动", "The first action"), firstAction],
        ["action-owner", L("它的负责人", "Its owner"), actionOwner],
        ["done", L("完成条件", "Its completion condition"), done],
      ],
      field = (name, x, y, alpha) => {
        line(x, y, x + 24, y, { color: P.ink, width: WEIGHT, alpha });
        nameText(name, x + 44, y, { align: "left", alpha });
      },
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, made);
        if (has("head")) {
          rails(FIELDS.left, FIELDS.right, FIELDS.top, FIELDS.bottom, lead);
          line(FIELDS.mid, FIELDS.top, FIELDS.mid, FIELDS.bottom, {
            color: P.line,
            width: WEIGHT,
            alpha: lead,
          });
        }
        if (has("made"))
          nameText(L("决定作出后", "Once a choice is made"), 960, 252, {
            alpha: lead,
            size: NOTE,
            color: P.muted,
          });
        if (has("head")) {
          const r = g * arrive(t, record);
          inkRecord(left, 270, 56, 72, { alpha: r, rows: 3 });
          force("must", left + 80, 306, 34, r);
          nameText(head, left + 104, 306, { align: "left", alpha: r });
        }
        decided.forEach(([key, name, word], i) => {
          if (has(key)) field(name, FIELDS.left + FIELDS.inset, FIELD_Y[i], g * arrive(t, word));
        });
        action.forEach(([key, name, word], i) => {
          if (has(key)) field(name, FIELDS.mid + FIELDS.inset, FIELD_Y[i], g * arrive(t, word));
        });
      },
      shots = [
        [edge(2), record, ["made"]],
        [record, what, ["made", "head"]],
        [what, who, ["made", "head", "what"]],
        [who, date, ["head", "what", "who"]],
        [date, why, ["what", "who", "date"]],
        [why, revisit, ["who", "date", "why"]],
        [revisit, firstAction, ["date", "why", "revisit"]],
        [firstAction, actionOwner, ["why", "revisit", "first-action"]],
        [actionOwner, done, ["revisit", "first-action", "action-owner"]],
        [done, edge(3), ["first-action", "action-owner", "done"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
