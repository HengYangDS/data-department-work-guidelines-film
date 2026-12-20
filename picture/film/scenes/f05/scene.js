/* 05 the four boundaries (charter.md:80-92). The four as one set between two rails, each a row named on its words with
 * what it forbids built beside it as it is said, and what is welcome within them under the four; then the two cases,
 * a boundary about to be crossed and a breach, each a small closed frame with its point and what must happen. The
 * design's fixed frame (§3) is drawn as the rails: a closed frame that size is read as a form to fill. Every change
 * stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  boundaryFrame,
  builtNote,
  builtRule,
  listArrive,
  opens,
  personMark,
  rails,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { dot, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { flowingSince } from "../f26/marks.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The four boundaries as one set between two rails that stand on the chapter's first word with its count: each
 * boundary a row, its name on its words and what it forbids beside it, built in parts as it is said; under them,
 * still between the rails, what is welcome within them. The design's fixed frame (§3) is drawn as the rails: a closed
 * frame this size reads as a form to fill while its rows arrive. */
const ROWS = [340, 450, 560, 670],
  // The pair who rely on one another stands in the clear band under the fourth row's note, so its name keeps 7 px of
  // ink clear of that note in English, where the fourth row's label runs widest.
  RELY_Y = 872;
// Fourth pass: each boundary's name ends 40 px before its note (right-aligned on NAME_X), so a row's name and the
// first words of its note stand together near the centre while the note builds; the names first started at x 400 and the
// first row leaned the stage about 110 px left for over 2 s. The English notes' first words are longer: their rows stand
// 40 px further right.
const NAME_X = L(700, 740),
  RULE_X = L(740, 780),
  // The rails 60 px further out in English (second pass of 27 November), so "Do not claim false completion" stands on
  // one line (384 px; no two-line break of it keeps the wrapping rule) 44 px clear of the rail's tick.
  RAILS = L([360, 1560], [300, 1620]);
function boundariesStage(s, t, q) {
  if (q <= 0) return;
  const named = ids(s, ["first", "second", "third", "fourth"]),
    lead = q * opens(t, s);
  // The chapter's first words, 「有四条底线，不能越过」 / "Four boundaries are non-negotiable", as its heading.
  nameText(L("四条底线", "Four boundaries"), 960, 222, { alpha: lead });
  nameText(L("不能越过", "Non-negotiable"), 960, 266, {
    color: P.muted,
    alpha: q * arrive(t, saidAt(s, "four", L("不能越过", "non-negotiable"))),
    size: NOTE,
  });
  rails(RAILS[0], RAILS[1], 296, 820, lead);
  // The count on the set: a short tick on the left rail at each row's place, part of the rails' mark.
  for (const y of ROWS)
    line(RAILS[0], y, RAILS[0] + 12, y, { color: P.line, width: WEIGHT, alpha: lead });
  const notes = [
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
      [
        [
          "second-q",
          [
            "不越过对象、",
            "时间、",
            "专业能力、",
            "权限、",
            "数据、",
            "安全、",
            "合规和行动的限度",
          ],
        ],
      ],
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
            // 「不能说结果已经完成、」 in two parts, so the note breaks after 「不能说」 (035i): the two lines 394 and 468 px
            // (0.84), and the clause 「结果已经完成、正确、可用」 stays whole on the second; the break after 「不能说结果」
            // (0.95) parted 「结果」 from its predicate, and the whole part could break only after the first clause (0.57).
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
  [
    L("说真话", "Tell the truth"),
    L("守边界", "Stay in bounds"),
    L("点明负责人", "Name the owner"),
    L("不虚报完成", "Do not claim false completion"),
  ].forEach((name, i) => {
    const level = listArrive(t, named, i) / Math.max(arrive(t, named[i]), 1e-6);
    nameText(name, NAME_X, ROWS[i], {
      align: "right",
      alpha: q * arrive(t, named[i]) * level,
      set: "boundaries",
    });
    builtNote(t, s, notes[i], RULE_X, ROWS[i], {
      valign: "middle",
      width: 780,
      color: P.muted,
      alpha: q * level,
    });
  });
  // The conditions under which colleagues can rely on one another: two colleagues joined, standing together over the
  // middle, their names beside them and their way's dots running on the voice's clock, so the interval between
  // 「不能越过」 and the first boundary is never still and the picture keeps its weight near x 960.
  const relyOn = at(s, "rely-on"),
    c = q * arrive(t, relyOn);
  personMark(860, RELY_Y, { alpha: c, size: 0.8 });
  personMark(1060, RELY_Y, { alpha: c, size: 0.8 });
  link(884, RELY_Y, 1036, RELY_Y, {
    width: WEIGHT,
    alpha: c,
    flowing: flowingSince(t, relyOn) + 0.4,
    end: false,
  });
  nameText(L("同事", "Colleagues"), 812, RELY_Y, {
    align: "right",
    alpha: c,
    size: NOTE,
    color: P.muted,
  });
  nameText(L("同事", "Colleagues"), 1108, RELY_Y, {
    align: "left",
    alpha: c,
    size: NOTE,
    color: P.muted,
  });
  // Within these boundaries, the welcome, under the four and between the same rails.
  builtNote(
    t,
    s,
    [
      "within",
      L(
        ["欢迎自主、", "探索和创造"],
        ["autonomy, ", "exploration ", "and creative work ", "are welcome"],
      ),
    ],
    960,
    768,
    { align: "center", valign: "middle", size: 26, alpha: q },
  );
}

/* When a boundary would be crossed, and after a breach: two rules stated together between two rails, standing from
 * the first; each row a small frame with its point (on the edge, ink; past it, rust) and the case's name, and under
 * the name what must happen, built on its words with its must bar. Each rule is centred on x 960 and its case stands
 * on the rule's left edge, so each state of the build keeps its weight near the centre (D-69, rule 3); the rule starts
 * 42 px under the frame, so it does not name the frame, which stays an illustration as before. */
function caseRow(t, s, y, { at: when, name, color, past, rule, alpha }) {
  // Fourth pass: the case (its frame, its point and its name) is centred on x 960 as one group, and its rule under it
  // is set centred line by line, each line joining whole on its first words; the case first stood on the rule's left
  // edge and the English rule built from the left, and the stage leaned about 110 px left for 4 s. Since 035s each part
  // joins in its place on its own words: whole lines stood up to 1.5 s before their later parts were said.
  const a = alpha * arrive(t, when),
    w = measure(name, LABEL),
    x = 960 - (124 + w) / 2 + 40;
  boundaryFrame(x - 40, y - 30, x + 40, y + 30, { alpha: a });
  dot(past ? x + 58 : x + 40, y, 9, { color, alpha: a });
  nameText(name, x + 84, y, { align: "left", color, alpha: a, set: "cases" });
  builtRule(t, s, rule, 960, y + 72, {
    align: "center",
    centred: true,
    wholeLines: false,
    width: 640,
    alpha,
  });
}
function crossingStage(s, t, q) {
  if (q <= 0) return;
  const [crossing, breached] = ids(s, ["crossing", "breached"]);
  rails(420, 1500, 340, 700, q * arrive(t, crossing));
  caseRow(t, s, 380, {
    at: crossing,
    name: L("将要越过底线", "A boundary would be crossed"),
    color: P.ink,
    past: false,
    rule: [
      "stop-escalate",
      L(["停下、", "讲明并上报"], ["stop, ", "make it visible ", "and escalate"]),
    ],
    alpha: q,
  });
  caseRow(t, s, 556, {
    at: breached,
    name: L("已经越过", "After a breach"),
    color: P.unknown,
    past: true,
    rule: [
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
    alpha: q,
  });
}

scenes["05"] = function (s, t) {
  const crossing = at(s, "crossing");
  boundariesStage(s, t, stageOut(t, crossing));
  crossingStage(s, t, stageIn(t, crossing));
};
