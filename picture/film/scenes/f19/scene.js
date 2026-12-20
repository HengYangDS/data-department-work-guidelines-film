/* 19 the decision, and fidelity, clarity, elegance (decide.md:147-186; communicate.md:83-112; the head of research's
 * choice an extension, derivation-2026-11-23.md:232). The head of research, decision owner of the report's content,
 * decides that the release goes ahead without this result, where the options stood in 17; options include the status
 * quo, the authorized person decides and no analysis stands in for authorization; the existing work record's fields;
 * two phrases that are not decisions; and the owner's definition of 信、达、雅 (agentic-workstation-notes
 * rules/AGENTS.md, its first section), set as the narration says it, character for character: its one line, its three
 * items, and the order of precedence when they conflict, each on its words. Every change stands on an anchor of the
 * script; the definition's first sentence stands alone, low, until 「以信为根」 (the anchor `root`), then glides to the
 * definition's top. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  builtNote,
  documentMark,
  extensionTag,
  force,
  personMark,
  later,
  rails,
  recordMark,
  saidAt,
  sealMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { dot, line, measure, text } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { clamp, ramp } from "filmkit/timing/easing.js";
import { glide } from "../../timing/pace.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { CARD, PAGE_X, releaseLine, releaseMark, resultCard } from "../f17/case.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

/* The choice (19.1, an extension): the release and the result where 17.5 drew them, the release as 17.5 left it;
 * the head of research, gold, decision owner of the report's content; his gold way down onto the release, which turns
 * gold, decided: it goes ahead without this result, tagged; the result stays apart. */
const HEAD_X = 900,
  HEAD_Y = L(380, 360);
function choiceStage(s, t, q) {
  if (q <= 0) return;
  const [head, owner, decides] = ids(s, ["head", "content-owner", "decides"]),
    lead = q * arrive(t, head);
  illustrative(lead);
  releaseLine(lead);
  personMark(HEAD_X, HEAD_Y, { alpha: lead, color: P.authority });
  nameText(L("研究负责人", "The head of research"), HEAD_X, HEAD_Y + 66, { alpha: lead });
  nameText(
    L("报告内容的决策负责人", ["The decision owner", "of the report's content"]),
    HEAD_X,
    HEAD_Y + L(102, 116),
    {
      alpha: q * arrive(t, owner),
      size: NOTE,
      color: P.muted,
    },
  );
  // Decided: the release page turns gold under his way, and goes ahead; the result, named as it is said, apart.
  const d = q * arrive(t, decides);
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
  const r = q * arrive(t, saidAt(s, "decides", L("这项结果", "this result")));
  resultCard(r);
  nameText(L("这项结果", "This result"), CARD.x + CARD.w / 2, CARD.y + CARD.h + 36, { alpha: r });
}

/* Options and authorization (19.2): the options, a page of three rows, the status quo among them with the should bar;
 * the authorized person, gold, and the seal of authorization; a long analysis, its way to the seal refused. */
function optionsStage(s, t, q) {
  if (q <= 0) return;
  const [options, statusQuo, authorized, analysis, standIn] = ids(s, [
      "options",
      "status-quo",
      "authorized",
      "analysis",
      "stand-in",
    ]),
    lead = q * arrive(t, options);
  // The options above at the centre, said first and alone; the authorized person and the seal below at the left; the
  // long analysis below at the right, its way to the seal refused (D-69, design.md §14 rule 3; the engine's gates).
  // The options page stands low enough that, alone for about 1.7 s before the rest arrives, it stands within 90 px of
  // y 510 (rule 3 sets no y limit on a build-up; the films session asked for such stages to be lowered where cheap).
  const O = { x: 875, y: 360 },
    WHO_X = 740,
    WAY_Y = 690,
    LONG = { x: 1260, y: 580 };
  documentMark(O.x, O.y, 150, 190, { alpha: lead, rows: 0 });
  nameText(L("方案", "Options"), O.x + 75, O.y - 40, { alpha: lead });
  const quo = q * arrive(t, statusQuo);
  [0, 1, 2].forEach((k) =>
    line(O.x + 26, O.y + 56 + k * 46, O.x + 120, O.y + 56 + k * 46, {
      color: P.ink,
      width: WEIGHT,
      alpha: k ? lead : Math.max(lead * 0.62, quo),
    }),
  );
  force("should", O.x + 190, O.y + 56, 30, quo);
  nameText(L("维持现状", "The status quo"), O.x + 214, O.y + 56, { align: "left", alpha: quo });
  const who = q * arrive(t, authorized);
  personMark(WHO_X, 560, { alpha: who, color: P.authority });
  nameText(L("由经授权的人决定", "Authorized person decides"), WHO_X, 626, { alpha: who });
  sealMark(WHO_X, WAY_Y, 28, { alpha: who });
  const long = q * arrive(t, analysis);
  documentMark(LONG.x, LONG.y, 90, 160, { alpha: long, rows: 6 });
  nameText(L("再长的分析", "A long analysis"), LONG.x + 45, LONG.y + 198, { alpha: long });
  const refuse = q * arrive(t, standIn),
    crossX = (LONG.x - 4 + WHO_X + 36) / 2;
  link(LONG.x - 4, WAY_Y, WHO_X + 36, WAY_Y, {
    width: WEIGHT,
    alpha: refuse,
    draw: { t, at: standIn },
  });
  cross(crossX, WAY_Y, 26, { alpha: q * later(t, standIn, 0.4), width: WEIGHT });
  nameText(L("代替授权", "Stand in for authorization"), crossX, WAY_Y + 44, {
    alpha: refuse,
    size: NOTE,
  });
}

/* The decision record (19.3): once a choice is made, the existing work record, a ruled page, with the must bar; its
 * fields between two rails, each on its words: what was decided, by whom, on what date, why, its revisit trigger; and
 * the first action, its owner and its completion condition. */
// Two columns of one width, the divider midway between the rails, which stand where they did (the English reading of
// chapters 6 to 11, finding 9); in English the right column's longest name on two lines, so it fits its column.
const FIELDS = {
    left: L(650, 560),
    mid: L(990, 1000),
    right: L(1330, 1440),
    top: 380,
    bottom: 760,
    inset: 30,
  },
  FIELD_Y = [420, 488, 556, 624, 692];
function recordStage(s, t, q) {
  if (q <= 0) return;
  const [made, record] = ids(s, ["made", "record"]),
    decided = ids(s, ["what", "who", "date", "why", "revisit"]),
    action = ids(s, ["first-action", "action-owner", "done"]),
    lead = q * arrive(t, made);
  // The fields' rails, and the divider between the decision's fields and the first action's, a mark of its own.
  rails(FIELDS.left, FIELDS.right, FIELDS.top, FIELDS.bottom, lead);
  line(FIELDS.mid, FIELDS.top, FIELDS.mid, FIELDS.bottom, {
    color: P.line,
    width: WEIGHT,
    alpha: lead,
  });
  nameText(L("决定作出后", "Once a choice is made"), 960, 252, {
    alpha: lead,
    size: NOTE,
    color: P.muted,
  });
  const r = q * arrive(t, record),
    head = L("必须在现有的工作记录里写明", "The existing work record must state"),
    w = widest(head),
    left = 960 - (w + 104) / 2;
  recordMark(left, 270, 56, 72, { alpha: r, rows: 3 });
  force("must", left + 80, 306, 34, r);
  nameText(head, left + 104, 306, { align: "left", alpha: r });
  [
    L("决定了什么", "What was decided"),
    L("由谁", "By whom"),
    L("在哪一天", "On what date"),
    L("为什么", "Why"),
    L("重新审视的条件", "Its revisit trigger"),
  ].forEach((name, i) =>
    field(
      name,
      FIELDS.left + FIELDS.inset,
      FIELD_Y[i],
      q * arrive(t, decided[i]) * listLevel(t, decided, i),
    ),
  );
  [
    L("第一项行动", "The first action"),
    L("它的负责人", "Its owner"),
    L("完成条件", "Its completion condition"),
  ].forEach((name, i) =>
    field(
      name,
      FIELDS.mid + FIELDS.inset,
      FIELD_Y[i],
      q * arrive(t, action[i]) * listLevel(t, action, i),
    ),
  );
}
/* A field of a record: its blue row and its name. */
function field(name, x, y, alpha) {
  line(x, y, x + 24, y, { color: P.evidence, width: WEIGHT, alpha });
  nameText(name, x + 44, y, { align: "left", alpha, set: "fields" });
}

/* Not decisions (19.4): two phrases, each a note, their ways to a decision refused. */
function notDecisionsStage(s, t, q) {
  if (q <= 0) return;
  const [inPrinciple, progressing, notDecisions] = ids(s, [
      "in-principle",
      "progressing",
      "not-decisions",
    ]),
    lead = q * arrive(t, inPrinciple);
  // The two notes side by side above, the decisions' tile below at the centre, so the notes stand centred while the
  // tile is still to come (D-69, design.md §14 rule 3; the engine's gates).
  const NOTE_X = [660, 1260],
    NOTE_Y = 400,
    TILE_Y = 700,
    BEND = 610;
  [
    [L("“原则上同意”", "‘Agreed in principle’"), NOTE_X[0], lead],
    [L("“继续推进”", "‘Continue progressing’"), NOTE_X[1], q * arrive(t, progressing)],
  ].forEach(([name, x, a]) => {
    documentMark(x - 55, NOTE_Y - 70, 110, 140, { alpha: a, rows: 1 });
    nameText(name, x, NOTE_Y + 110, { alpha: a });
  });
  const n = q * arrive(t, notDecisions);
  tile(L("决定", "Decisions"), 960, TILE_Y, 260, n, { edge: P.authority, size: LABEL });
  link(NOTE_X[0], NOTE_Y + 146, 900, TILE_Y - 36, {
    route: "vhv",
    mid: BEND,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: notDecisions },
  });
  link(NOTE_X[1], NOTE_Y + 146, 1020, TILE_Y - 36, {
    route: "vhv",
    mid: BEND,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: notDecisions },
  });
  cross((NOTE_X[0] + 900) / 2, BEND, 26, { alpha: q * later(t, notDecisions, 0.4), width: WEIGHT });
  cross((NOTE_X[1] + 1020) / 2, BEND, 26, {
    alpha: q * later(t, notDecisions, 0.4),
    width: WEIGHT,
  });
}

/* 信、达、雅 (19.5), the owner's definition as the narration says it, character for character: the rule with its must
 * bar; the one line; the three items, each its term and what it is, on its words; and the order when they conflict, a
 * precedence drawn as a rank down the three terms while it is said. A sentence that is one caption cue stands in two
 * texts, where the narration pauses within it, so no label is a whole cue (the engine's sync audit).
 *
 * The rule is said alone for some seconds, then the definition is built down from it. The rule therefore stands first
 * centred, under the page of writing it governs drawn large; on 「以信为根」 it glides up to the definition's top as one
 * structural glide, the large page giving way in 0.1 s as the glide starts, before the rule reaches it (over 0.4 s a
 * fade is too gentle for the packaged film's still scan, as 10's step back records), and its small page coming in
 * beside the rule as it rises; the one line joins under the rule once the rule has passed its row, and
 * the rest is built down under it, the one line set low enough that the opening states cover a tenth of the picture
 * (D-69, design.md §14 rule 3; the engine's cover gates). Until round 1 of the December edition's review the rule stood
 * as a stage of its own and a cut on 「以信为根」 repainted it 283 px higher, which read as a leap (N11). */
const RULE_PAGE = { x: 870, y: 340, w: 180, h: 240 },
  RULE_ALONE_Y = 650;
const ruleHead = () => [
  L("写给人读的文字，", "Writing for a person "),
  L("必须做到信、达、雅。", "must have fidelity, clarity and elegance."),
];
// The rank line has three dots that descend, 信 then 达 then 雅: one constant, so the precedence is in the marks.
const RANK_R = [11, 8, 5];
// The items' block is centred on the stage, its terms' column and its sentences together; the Chinese sentences wrap at
// BODY_W, so the first item stands on two lines and its term does not stand far left alone (D-69, design.md §14 rule 3).
const BODY_IDS = ["xin-body", "da-body", "ya-body"],
  TERM_X = L(785, 590),
  BODY_X = TERM_X + 60,
  BODY_W = L(500, 1080),
  // Placed for rule 3 as this release's engine applies it (a still box within 50 px of y 510 for 2 s or more): the
  // opening (the rule, the one line and the first term) stands low enough, the whole definition high enough, and the
  // opening covers a tenth of the band within 2 s (the engine's thin-runs gate). In English the one line stands on two
  // rows, so the rule and the one line do not stand still for 2 s high on the screen while it is said.
  RULE_Y = 367,
  ONE_Y = L(470, [470, 504]),
  ITEM_Y = L([570, 642, 696], [570, 638, 694]),
  PREC_Y = 748,
  // The share of the rule's rise after which its ink has cleared the one line's row (y 470, the rule's centre above
  // y 437): the one line comes to full ink over the rest of the rise, so the rule never passes through it.
  ONE_CLEAR = 0.75;
function definitionStage(s, t, q) {
  if (q <= 0) return;
  const [writing, mustHave, root, before, order, prevails] = ids(s, [
      "writing",
      "must-have",
      "root",
      "before",
      "order",
      "prevails",
    ]),
    terms = ids(s, ["xin", "da", "ya"]),
    lead = q * arrive(t, writing);
  // The rule: writing for a person, a page, must have the three, with the must bar; centred low under its large page
  // while it is said alone, and from 「以信为根」 / "Fidelity is the root" gliding up to the definition's top.
  const head = ruleHead(),
    start = 960 - widthOf(head) / 2 + 40,
    rise = RULE_ALONE_Y - RULE_Y,
    riseAt = arriveAt(root),
    risen = glide(t, riseAt, rise),
    ruleY = RULE_ALONE_Y - rise * risen;
  documentMark(RULE_PAGE.x, RULE_PAGE.y, RULE_PAGE.w, RULE_PAGE.h, {
    alpha: lead * (1 - ramp(t, riseAt, 0.1)),
    rows: 5,
  });
  documentMark(start - 92, RULE_Y - 24, 36, 48, { alpha: lead * risen, rows: 2 });
  sentence(head, [writing, mustHave], 960, ruleY, q, t, 80);
  force("must", start - 24, ruleY, 34, q * arrive(t, mustHave));
  // The one line, once the rule has passed its row.
  const one = q * clamp((risen - ONE_CLEAR) / (1 - ONE_CLEAR));
  if (L(true, false)) sentence(["以信为根，", "达而后雅。"], [root, before], 960, ONE_Y, one, t);
  else {
    sentence(["Fidelity is the root; "], [root], 960, ONE_Y[0], one, t);
    sentence(["clarity comes before elegance."], [before], 960, ONE_Y[1], one, t);
  }
  // The three items.
  const items = [
    [
      L("信，是忠实：", "Fidelity:"),
      L(
        ["意思、", "事实、", "限定条件、", "由谁做、", "由谁负责、", "不确定之处，", "都不走样。"],
        [
          "meaning, ",
          "facts, ",
          "conditions and limits, ",
          "who does the work ",
          "and who is responsible, ",
          "and what is uncertain ",
          "all stay intact.",
        ],
      ),
    ],
    [
      L("达，是通达：", "Clarity:"),
      L(
        ["读者读得懂，", "也能据此判断和行动。"],
        ["the reader understands the text ", "and can judge and act on it."],
      ),
    ],
    [
      L("雅，是有文采：", "Elegance:"),
      L(
        ["在信和达之上，", "让文字得体而有美感。"],
        ["on top of fidelity and clarity, ", "the writing is fitting and beautiful."],
      ),
    ],
  ];
  items.forEach(([term, body], i) => {
    nameText(term, TERM_X, ITEM_Y[i], {
      align: "right",
      alpha: q * arrive(t, terms[i]),
      set: "terms",
    });
    // Each item's words join as they are said, so the long thought keeps moving.
    builtNote(t, s, [BODY_IDS[i], body], BODY_X, ITEM_Y[i], {
      size: L(LABEL, NOTE),
      width: BODY_W,
      valign: "middle",
      alpha: q,
    });
  });
  // The order when they conflict: a rank down the three terms, drawn while the precedence is said, and its words.
  const [first, second] = partTimes(
      s,
      "prevails",
      L(
        ["信优先于达，", "达优先于雅"],
        ["fidelity prevails over clarity ", "and clarity over elegance"],
      ),
    ),
    rank = (k) => q * arrive(t, k ? second : first);
  dot(TERM_X + 30, ITEM_Y[0], RANK_R[0], { color: P.ink, alpha: rank(0) });
  link(TERM_X + 30, ITEM_Y[0] + RANK_R[0] + 5, TERM_X + 30, ITEM_Y[1] - RANK_R[1] - 5, {
    width: WEIGHT,
    alpha: rank(0),
    draw: { t, at: first },
    end: false,
  });
  dot(TERM_X + 30, ITEM_Y[1], RANK_R[1], { color: P.ink, alpha: rank(0) });
  link(TERM_X + 30, ITEM_Y[1] + RANK_R[1] + 5, TERM_X + 30, ITEM_Y[2] - RANK_R[2] - 5, {
    width: WEIGHT,
    alpha: rank(1),
    draw: { t, at: second },
    end: false,
  });
  dot(TERM_X + 30, ITEM_Y[2], RANK_R[2], { color: P.ink, alpha: rank(1) });
  sentence(
    L(
      ["取舍：三者冲突时，", "信优先于达，达优先于雅。"],
      ["When they conflict, fidelity prevails over clarity and clarity over elegance."],
    ),
    L([order, prevails], [order]),
    960,
    PREC_Y,
    q,
    t,
  );
}
/* The width of a sentence set in texts side by side. */
const widthOf = (texts, size = LABEL) => texts.reduce((w, v) => w + measure(v, size), 0);
/* A sentence of the narration set in texts side by side on one baseline, centred on x as a whole (or from `shift` px
 * right of centre, to leave room for a bar before it), each text joining on its own words. */
function sentence(texts, words, x, y, q, t, shift = 0) {
  let left = x - widthOf(texts) / 2 + shift / 2;
  texts.forEach((v, k) => {
    text(v, left, y, LABEL, { align: "left", alpha: q * arrive(t, words[k]), whole: v.trim() });
    left += measure(v, LABEL);
  });
}

scenes["19"] = function (s, t) {
  const [options, made, inPrinciple, writing] = ids(s, [
    "options",
    "made",
    "in-principle",
    "writing",
  ]);
  choiceStage(s, t, stageOut(t, options));
  optionsStage(s, t, stageIn(t, options) * stageOut(t, made));
  recordStage(s, t, stageIn(t, made) * stageOut(t, inPrinciple));
  notDecisionsStage(s, t, stageIn(t, inPrinciple) * stageOut(t, writing));
  definitionStage(s, t, stageIn(t, writing));
};
