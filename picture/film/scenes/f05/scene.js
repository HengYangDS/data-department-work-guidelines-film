/* 05 the four boundaries, declared (charter.md:80-92). The four as one set between two rails, each a row named on its
 * words with what it forbids built beside it as it is said, and what is welcome within them under the four; then the
 * two cases, a boundary about to be crossed and a breach, each a small closed frame with its point and what must
 * happen. The marks, their relations and their anchors are declared here; the library places them and the film's kinds
 * draw them. Every change stands on an anchor of the script. */

import { declareScene } from "filmkit/layout/declared.js";
import { measure } from "filmkit/drawing/strokes.js";
import { NOTE } from "filmkit/naming/names.js";
import { L } from "filmkit/timeline.js";
import { scenes } from "filmkit/scenes/registry.js";
import { LABEL, P } from "../../palette.js";
import { arrive, listArrive, opens, saidAt } from "../../case/objects.js";
import { blockHeight, growTexts } from "../../naming/parts.js";
import { at } from "../../timing/anchors.js";
import { flowingSince } from "../f26/marks.js";
import { partsOf } from "../../declared/kinds.js";
import { placer } from "../../declared/placer.js";

const ids = (s, names) => names.map((v) => at(s, v));
const word = (id, text, o = {}) => ({ id, kind: "words", text, ...o });
const phrase = (id, spans, o = {}) => ({ id, kind: "phrase", spans, ...o });
const row = (id, row, o = {}) => ({ id, row, ...o });
const column = (id, column, o = {}) => ({ id, column, ...o });

/* The four boundaries' notes, built in parts on their words (as the hand-written stage set them). */
const NOTES = [
  L(
    [
      ["first-q", ["不捏造、", "不隐瞒、", "不选择性地呈现事实，"]],
      ["first-q2", ["也不把不确定说成确定"]],
    ],
    [
      ["first-q", ["no fabricating, ", "hiding or ", "selectively presenting facts, "]],
      ["first-q2", ["and no uncertainty ", "dressed as certainty"]],
    ],
  ),
  L(
    [["second-q", ["不越过对象、", "时间、", "专业能力、", "权限、", "数据、", "安全、", "合规和行动的限度"]]],
    [
      [
        "second-q",
        [
          "no crossing the limits of ",
          "subject, ",
          "time, ",
          "professional competence, ",
          "permission, ",
          "data, ",
          "security, ",
          "compliance or action",
        ],
      ],
    ],
  ),
  L(
    [["third-q", ["判断、", "决定、", "改动和验收，", "都必须有负责的人"]]],
    [
      [
        "third-q",
        [
          "judgments, ",
          "decisions, ",
          "changes and acceptances ",
          "must each have an accountable person",
        ],
      ],
    ],
  ),
  L(
    [
      [
        "fourth-q",
        [
          "没有与说法相符的当前证据，",
          "不能说",
          "结果已经完成、",
          "正确、",
          "可用，",
          "或者已被采用",
        ],
      ],
    ],
    [
      [
        "fourth-q",
        [
          "no result may be called complete, ",
          "correct, ",
          "usable or adopted ",
          "without current evidence ",
          "matching that claim",
        ],
      ],
    ],
  ),
];
const NAMES = [
  L("说真话", "Tell the truth"),
  L("守边界", "Stay in bounds"),
  L("点明负责人", "Name the owner"),
  L("不虚报完成", "Do not claim false completion"),
];

function boundaries(s, t) {
  const named = ids(s, ["first", "second", "third", "fourth"]),
    lead = opens(t, s),
    relyOn = at(s, "rely-on"),
    c = arrive(t, relyOn),
    cell = Math.max(...NAMES.map((v) => measure(v, LABEL))),
    rows = NAMES.map((name, i) => {
      const level = listArrive(t, named, i) / Math.max(arrive(t, named[i]), 1e-6);
      return row(
        `b-row-${i}`,
        [
          word(`b-name-${i}`, name, { align: "right", cell, alpha: arrive(t, named[i]) * level, set: "boundaries" }),
          phrase(`b-note-${i}`, NOTES[i], { width: 780, color: P.muted, valign: "middle", alpha: level }),
        ],
        { gap: 40, align: "center" },
      );
    }),
    welcome = phrase(
      "b-welcome",
      ["within", L(["欢迎自主、", "探索和创造"], ["autonomy, ", "exploration ", "and creative work ", "are welcome"])],
      { align: "center", valign: "middle", size: 26 },
    ),
    rails = {
      id: "b-rails",
      kind: "rails",
      around: [...NAMES.map((_, i) => `b-name-${i}`), ...NAMES.map((_, i) => `b-note-${i}`), "b-welcome"],
      w: L(1200, 1320),
      pad: { top: 10, bottom: 37 },
      ticks: NAMES.map((_, i) => `b-name-${i}`),
      alpha: lead,
    },
    rely = row(
      "b-rely",
      [
        word("b-rely-left", L("同事", "Colleagues"), { align: "right", size: NOTE, color: P.muted, alpha: c }),
        row(
          "b-pair",
          [
            { id: "b-p1", kind: "person", size: 0.8, alpha: c },
            { id: "b-p2", kind: "person", size: 0.8, alpha: c },
          ],
          { gap: 161.6, align: "center" },
        ),
        word("b-rely-right", L("同事", "Colleagues"), { align: "left", size: NOTE, color: P.muted, alpha: c }),
      ],
      { gap: 28.8, align: "center" },
    );
  return {
    root: column(
      "05a",
      [
        column(
          "05a-head",
          [
            word("05a-title", L("四条底线", "Four boundaries"), { alpha: lead }),
            word("05a-sub", L("不能越过", "Non-negotiable"), {
              color: P.muted,
              size: NOTE,
              alpha: arrive(t, saidAt(s, "four", L("不能越过", "non-negotiable"))),
            }),
          ],
          { gap: 17.12, align: "center" },
        ),
        column("05a-body", [column("b-table", rows, { gap: 40, align: "start" }), welcome, rails], {
          gap: 50,
          align: "center",
        }),
        rely,
      ],
      { gap: 28, align: "center", y: "centre" },
    ),
    links: [
      {
        id: "b-link",
        kind: "way",
        from: "b-p1",
        to: "b-p2",
        fromSide: "right",
        toSide: "left",
        width: 4,
        alpha: c,
        flowing: flowingSince(t, relyOn) + 0.4,
        end: false,
      },
    ],
  };
}

const RULE_GAP = 42;

function caseRow(i, t, when, { name, color, past, rule }) {
  const a = arrive(t, when);
  return column(
    `c-case-${i}`,
    [
      row(
        `c-head-${i}`,
        [
          { id: `c-point-${i}`, kind: "casePoint", past, alpha: a },
          word(`c-name-${i}`, name, { align: "left", color, alpha: a, set: "cases" }),
        ],
        { gap: 44, align: "center" },
      ),
      phrase(`c-rule-${i}`, rule, {
        rule: "must",
        align: "center",
        centred: true,
        wholeLines: false,
        width: 640,
      }),
    ],
    { gap: RULE_GAP, align: "center" },
  );
}

function crossing(s, t) {
  const crossingAt = at(s, "crossing"),
    breachedAt = at(s, "breached"),
    rule1 = ["stop-escalate", L(["停下、", "讲明并上报"], ["stop, ", "make it visible ", "and escalate"])],
    rule2 = [
      "breach-duties",
      L(
        ["停止受影响的行动、", "如实披露、", "在权限内纠正，", "并按风险上报"],
        [
          "the affected action must stop, ",
          "and the breach must be disclosed, ",
          "corrected within authority ",
          "and escalated according to risk",
        ],
      ),
    ],
    first = caseRow(1, t, crossingAt, {
      name: L("将要越过底线", "A boundary would be crossed"),
      color: P.ink,
      past: false,
      rule: rule1,
    }),
    second = caseRow(2, t, breachedAt, {
      name: L("已经越过", "After a breach"),
      color: P.unknown,
      past: true,
      rule: rule2,
    }),
    h1 = blockHeight(growTexts(partsOf(rule1), 640, NOTE).length, NOTE),
    rails = {
      id: "c-rails",
      kind: "rails",
      around: ["c-point-1", "c-name-1", "c-rule-1", "c-point-2", "c-name-2", "c-rule-2"],
      w: 1080,
      pad: { top: 10, bottom: 15 },
      alpha: arrive(t, crossingAt),
    };
  return {
    root: column("05c", [first, second, rails], { gap: 74 - h1, align: "center", y: "centre" }),
  };
}

scenes["05"] = declareScene((s, t) => {
  const crossingAt = at(s, "crossing");
  return {
    placer: placer(),
    stages: [
      { close: crossingAt, ...boundaries(s, t) },
      { open: crossingAt, ...crossing(s, t) },
    ],
  };
});
