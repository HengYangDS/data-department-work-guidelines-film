/* 18 answer first (communicate.md:9-56, 195-210; decide.md:172-186). Communication answers the reader's actual need
 * before the process, and states the exchange's purpose first; a missing decisive fact or authority is named, then
 * clarified or escalated, before anyone is asked to act, and no one asks for action beyond their own authority; an
 * important update's four parts, the first should and the others must; "I don't know" said, and a position overturned
 * by new evidence revised at once; then the pointer: vague assurances and checkable statements, six pairs on the
 * communication page; meetings, decision documents, the three states of decision readiness (named, the fit's detail
 * left to the picture, fit-2026-11-23.md:107) and review before sending, on the communication and analysis pages,
 * some of it required. Every change stands on an anchor of the script, or on a cue of its own thought where the
 * stage would otherwise stand thin or still (18.1's purpose in Chinese, 18.2's cut). */

import {
  PLACE,
  WEIGHT,
  arrive,
  balanceMark,
  builtLabel,
  documentMark,
  factMark,
  force,
  later,
  neededRing,
  openBoard,
  personMark,
  refusedName,
  rowBar,
  ruleRow,
  saidAt,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { ctx } from "../../canvas.js";
import { dot, labelSize, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { listLevel } from "../../naming/lists.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { mix } from "filmkit/timing/easing.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { ahead } from "../f26/marks.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
/* A station on an exchange's order: an ink point on its line. */
const dotStation = (x, y, alpha) => dot(x, y, 11, { color: P.ink, alpha });
/* A rule's name centred on x with its force bar before it, the bar on its own ink (it may arrive on later words). */
function forcedName(name, x, y, alpha, kind, bar = alpha) {
  force(kind, x - widest(name) / 2 - 24, y, rowBar(LABEL, [name].flat().length - 1), bar);
  nameText(name, x, y, { alpha });
}
/* A rule of a set whose names share one left edge: its force bar at `left`, its name from left + 24, so the set's
 * bars stand on one line (the English reading of chapters 6 to 11, finding 9). Its lines join at `joins`, one a line
 * (`builtLabel`), and its bar is the list's (`rowBar`; pass 041e). */
/* The rows' names are set by the shared setter in this width. */
const ROW_W = L(Infinity, 600);
function leftForced(t, name, left, y, q, joins, kind, bar = q * arrive(t, joins[0])) {
  const lines = wrapName(name, ROW_W);
  force(kind, left, y, rowBar(LABEL, lines.length - 1), bar);
  builtLabel(t, lines, joins, left + 24, y, { align: "left", alpha: q, size: LABEL });
}

/* Answer first (18.1): the exchange's order on one line, left to right: its purpose first, with the must bar; the
 * answer to the reader's actual need next, with the should bar; the process after. The answer's station arrives with
 * the heading, in the clause that names it, so the stage opens with more than its heading and line (the engine's
 * thin-speech gate), its should bar on its words; the process on its words; the purpose last, in its first place, in
 * Chinese on 「这次交流的目的」,
 * so the stage changes within 3.5 s of its cut on 18.2's words (the engine's still gate). The heading stands over the
 * line's left end and a stem joins it to the line, so the heading reads as the line's name, not a word apart (the 035h
 * reader, 28 November: 「沟通」 stood alone 230 px above the line, linked to nothing); standing high, it keeps the stage's
 * box tall and centred while the purpose is still to come (D-69, design.md §14 rule 3). The stem stands left of the
 * first place's must bar, in English 36 px from it (at 16 px the two read as parallel strokes, the 035j reader); the
 * places stand 20 px (Chinese) and 60 px (English) right of where they stood before the stem and the line runs on past
 * the last place, so the heading and stem at the left keep the mass within 90 px of the middle (with the places where
 * they were, the English opening's mass read -118 px). */
const ORDER_Y = 620,
  ORDER_LEFT = L(360, 340),
  ORDER_RIGHT = L(1600, 1680),
  HEAD_Y = 450,
  STATIONS = L([520, 1000, 1480], [560, 1040, 1520]);
function answerStage(s, t, q) {
  if (q <= 0) return;
  const [communication, answer, process, purpose] = ids(s, [
      "communication",
      "answer",
      "process",
      "purpose",
    ]),
    lead = q * arrive(t, communication);
  nameText(L("沟通", "Communication"), ORDER_LEFT, HEAD_Y, { alpha: lead });
  // The stem and the line as two strokes meeting at the corner: as one routed way their box's centre stood 54 px from
  // 18.2's first stroke (the motion audit's jump).
  line(ORDER_LEFT, HEAD_Y + 26, ORDER_LEFT, ORDER_Y + WEIGHT / 2, {
    color: P.line,
    width: WEIGHT,
    alpha: lead,
  });
  line(ORDER_LEFT, ORDER_Y, ORDER_RIGHT, ORDER_Y, { color: P.line, width: WEIGHT, alpha: lead });
  const rows = [
    [
      L("这次交流的目的", "The exchange’s purpose"),
      L(cue(s, "这次交流的目的", "purpose"), purpose),
      "must",
    ],
    [L("回答对方的实际需要", "Answer the reader’s actual need"), communication, "should", answer],
    [L("再讲过程", "Recounting the process"), process, null],
  ];
  rows.forEach(([name, word, kind, bar = word], i) => {
    const a = q * arrive(t, word),
      x = STATIONS[i];
    dotStation(x, ORDER_Y, a);
    if (kind) forcedName(name, x, ORDER_Y - 56, a, kind, q * arrive(t, bar));
    else nameText(name, x, ORDER_Y - 56, { alpha: a });
  });
}
/* The gap first (18.2): what is missing, decisive facts or authority, an open place; the gap stated (must); clarified
 * or escalated; only then is anyone asked to act. Under them, asking for action beyond one's own authority, refused.
 * The order runs down one line through the centre, top to bottom, its names beside its stations, so the open place
 * stands centred through the seconds before the rest is said (D-69, design.md §14 rule 3). The stage cuts in on
 * 「事实或权限」 ("decisive facts or authority"), the open place's own words, so it stands alone under 2 s before the
 * gap is stated (the engine's thin-runs gate); in English on their first word, so the stage still stands as long as
 * its words need to be read. */
const GAP_X = 960,
  GAP_Y = [356, 456, 556, 706],
  BESIDE = 44;
function gapStage(s, t, q) {
  if (q <= 0) return;
  const [missing, gap, clarify, ask, beyond] = ids(s, [
      "missing",
      "gap",
      "clarify",
      "ask",
      "beyond",
    ]),
    lead = q * arrive(t, missing);
  line(GAP_X, GAP_Y[0] + 30, GAP_X, GAP_Y[3] - 38, { color: P.line, width: WEIGHT, alpha: lead });
  neededRing(GAP_X, GAP_Y[0], { alpha: lead, r: 24 });
  nameText(L("决定性的事实或权限", "Decisive facts or authority"), GAP_X, GAP_Y[0] - 56, {
    alpha: lead,
  });
  const g = q * arrive(t, gap);
  dotStation(GAP_X, GAP_Y[1], g);
  force("must", GAP_X + BESIDE, GAP_Y[1], labelSize(LABEL) + 8, g);
  nameText(L("必须先讲明缺口", "The gap must be stated"), GAP_X + BESIDE + 24, GAP_Y[1], {
    align: "left",
    alpha: g,
  });
  const c = q * arrive(t, clarify);
  dotStation(GAP_X, GAP_Y[2], c);
  nameText(L("澄清或上报", "Clarified or escalated"), GAP_X - BESIDE, GAP_Y[2], {
    align: "right",
    alpha: c,
  });
  const a = q * arrive(t, ask);
  personMark(GAP_X, GAP_Y[3], { alpha: a });
  // Not 「再请别人行动」, a whole caption cue.
  nameText(L("请别人行动", "Anyone is asked to act"), GAP_X + BESIDE + 24, GAP_Y[3] - 6, {
    align: "left",
    alpha: a,
  });
  refusedName(
    L("要求别人做超出自己权限的事", "Request action beyond their own authority"),
    960,
    790,
    {
      alpha: q * arrive(t, beyond),
    },
  );
}

/* An important update in four parts (18.3): one open board under its heading; the first part, the conclusion or
 * present state, with the should bar on its words; the other three named on theirs, their must bars as "must be given"
 * is said. */
const UPDATE = { left: 480, right: 1440, top: 300, bottom: 780 },
  // Since the round-1 sheet the second part names the current risks or blockers too. In English its one line (743 px)
  // stands on the board, which is 960 px wide: wrapped at ROW_W it took three lines, as no two-line break keeps the
  // wrapping rule, in a row 120 px tall. The rows share its left edge, so the block moves 100 px or so left as before
  // it stood centred on its widest line.
  BASIS = L("依据、影响和当前的风险或阻碍", ["Its basis, impact and current risks or blockers"]);
function updateStage(s, t, q) {
  if (q <= 0) return;
  const [update, lead_, basis, needed, next, given] = ids(s, [
      "update",
      "lead",
      "basis",
      "decision-needed",
      "next",
      "given",
    ]),
    lead = q * arrive(t, update);
  // The update: a page, and its name.
  const name = L("重要的更新", "An important update"),
    left = 960 - (widest(name) + 56) / 2;
  documentMark(left, 230, 36, 46, { alpha: lead, rows: 2 });
  nameText(name, left + 56, 254, { align: "left", alpha: lead });
  const h = (UPDATE.bottom - UPDATE.top) / 4,
    parts = openBoard(
      UPDATE.left,
      UPDATE.right,
      UPDATE.top,
      UPDATE.bottom,
      lead,
      [1, 2, 3].map((k) => UPDATE.top + k * h),
    );
  const mustBars = q * arrive(t, given),
    // The four names share one left edge, and so their bars one line, the block centred on the board.
    rowsLeft =
      960 -
      (24 +
        Math.max(
          ...[
            L("结论或现状", "The conclusion or present state"),
            BASIS,
            L("需要由谁在何时之前作出的决定", "Any decision needed from whom and by when"),
            L(
              "下一步的负责人、期限和完成条件",
              "The next action’s owner, due time and completion condition",
            ),
          ].map((v) => widest(wrapName(v, ROW_W))),
        )) /
        2,
    rows = [
      [L("结论或现状", "The conclusion or present state"), lead_, "should"],
      [BASIS, basis, "must"],
      [
        L("需要由谁在何时之前作出的决定", "Any decision needed from whom and by when"),
        needed,
        "must",
      ],
      [
        L(
          "下一步的负责人、期限和完成条件",
          "The next action’s owner, due time and completion condition",
        ),
        next,
        "must",
      ],
    ];
  rows.forEach(([name, word, kind], k) => {
    const a = q * arrive(t, word),
      // The last row's later lines join on their own words (pass 041e: in English "and completion condition", whole on
      // "the next action", stood 1.6 s before them, over the film's lead of 1.5 s within a clause).
      joins =
        word === next
          ? wrapName(name, ROW_W).map((v, j) => (j ? saidAt(s, "next", v) : word))
          : [word];
    leftForced(
      t,
      name,
      rowsLeft,
      (parts[k][0] + parts[k][1]) / 2,
      q,
      joins,
      kind,
      kind === "must" ? Math.min(a, mustBars) : a,
    );
  });
}

/* "I don't know" (18.4): something not known, an open place, and "must be said plainly" with the must bar; new
 * evidence, an observed fact, its way to a position, a balance that turns as the position is overturned, and "must be
 * revised at once" with the must bar. The stage cuts in on 「必须说不知道」, so the first rule stands whole from its first
 * frame; in English, whose stage needs longer to read, on "not known", the first rule's must bar arriving with the open
 * place and its name on "that must be said plainly", under the seat limit; the two rules are two rows, what happens at
 * the left and the rule at the right, so the first row alone covers a twentieth of the picture and both stand centred
 * (D-69, design.md §14 rule 3; the engine's balance and cover gates). English says the position first and the evidence
 * last ("a position overturned by new evidence"), so there the position arrives on its words and turns on
 * "overturned", and the evidence and its way arrive on "new evidence": the row's left half does not stand against the
 * first rule alone for the 1.8 s before "must be revised" (the engine's mass audit, 0.35.0, -98 px for 1.75 s). In
 * Chinese, 「新证据推翻了立场」, all on the evidence's words, as before. */
const WHAT_X = L(760, 780),
  RULE_X = L(1190, 1225),
  // The two rows 60 px further apart since the English audit of 9 December: the thought's picture stood 802 by 341 px,
  // under the engine's 864 × 388.8 fill, on a stage whose marks reach 738 px wide; 430 and 700 put its centre within
  // the limit and give the box its height.
  ROW_Y = [430, 700];
const unknownCut = (s) => L(at(s, "said"), cue(s, "不知道", "not known"));
/* The two rules' names share one left edge, so their bars stand on one line, the wider name centred on RULE_X. */
const RULES = [
    L("必须说不知道", "Must be said plainly"),
    L("必须立即修正", "Must be revised at once"),
  ],
  rulesLeft = () => RULE_X - Math.max(...RULES.map((v) => widest(v))) / 2 - 24;
function unknownStage(s, t, q) {
  if (q <= 0) return;
  const [unknown, said, overturned, revised] = ids(s, ["unknown", "said", "overturned", "revised"]),
    lead = q * arrive(t, unknown);
  neededRing(WHAT_X, ROW_Y[0], { alpha: lead, r: 50 });
  nameText(L("不知道", "Something is not known"), WHAT_X, ROW_Y[0] - 84, { alpha: lead });
  leftForced(t, RULES[0], rulesLeft(), ROW_Y[0], q, [said], "must", q * arrive(t, unknownCut(s)));
  const evidence = L(overturned, cue(s, "新证据", "new evidence")),
    o = q * arrive(t, overturned),
    e = q * arrive(t, evidence),
    turned = later(t, overturned, 0.4, 1.2),
    [fx, bx] = [WHAT_X - 110, WHAT_X + 110];
  factMark(fx, ROW_Y[1], { alpha: e });
  nameText(L("新证据", "New evidence"), fx, ROW_Y[1] - 62, { alpha: e });
  link(fx + 36, ROW_Y[1], bx - 50, ROW_Y[1], {
    width: WEIGHT,
    alpha: e,
    draw: { t, at: evidence },
  });
  balanceMark(bx, ROW_Y[1] + 6, { alpha: o, tilt: mix(0, 0.38, turned) });
  nameText(L("立场", "A position"), bx, ROW_Y[1] - 62, { alpha: o });
  leftForced(t, RULES[1], rulesLeft(), ROW_Y[1], q, [revised], "must");
}

/* The pointer (18.5): the communication page and the analysis page, their tiles gold as the map lights a page. At the
 * centre, under the first, vague assurances against statements another person can check, the should bar on the
 * second, six pairs as the page lists them; at the left, meetings, decision documents and review before sending, a page
 * each. At the right, under the second, the three states of decision readiness, a page of three rows, each named. Under
 * all, some of it required, with the must bar. The pairs stand at the centre because they are said first, alone for
 * some seconds (D-69, design.md §14 rule 3). */
const PAIRS = { mid: 960, top: 350, bottom: 720, head: 410, rows: L(470, 490), pitch: 40 },
  VAGUE_X = L(862, 800),
  CHECK_X = L(1110, 1150),
  PRACTICE = { x: 580, y: [370, 510, 650] },
  READY = { x: 1320, y: 400, w: 80, h: 144 },
  ANALYSIS_X = 1360;
function pointerStage(s, t, q) {
  if (q <= 0) return;
  const [vague, checkable, page, readiness, pages, required] = ids(s, [
      "vague",
      "checkable",
      "page",
      "readiness",
      "pages",
      "required",
    ]),
    practice = ids(s, ["meetings", "documents", "sending"]),
    lead = q * arrive(t, vague);
  // Vague assurances should give way to statements another person can check: the two columns of the page's pairs, a
  // divider between them.
  line(PAIRS.mid, PAIRS.top, PAIRS.mid, PAIRS.bottom, {
    color: P.line,
    width: WEIGHT,
    alpha: lead,
  });
  nameText(L("含糊的保证", "Vague assurances"), VAGUE_X, PAIRS.head, {
    alpha: lead,
    color: P.muted,
  });
  const c = q * arrive(t, checkable),
    checkName = L("别人能核对的说法", ["Statements another", "person can check"]);
  forcedName(checkName, CHECK_X, PAIRS.head + L(0, 16), c, "should");
  // The communication page pairs six of them: the page's tile above the columns.
  const p = q * arrive(t, page);
  tile(L("沟通", "Communication"), PAIRS.mid, 300, 300, p, {
    edge: P.authority,
    h: 72,
    set: "pages",
  });
  // Each column's six rows are one stroke, so a column is one mark named by its head, not six waiting for names; each
  // column arrives with its head, so the stage opens with more than a divider and a name (the engine's thin-speech
  // gate).
  const rowsOf = (a, b) => () => {
    for (let k = 0; k < 6; k++) {
      const y = PAIRS.rows + k * PAIRS.pitch;
      ctx.moveTo(a, y);
      ctx.lineTo(b, y);
    }
  };
  stroke(rowsOf(L(800, 740), PAIRS.mid - 30), { color: P.muted, width: WEIGHT, alpha: lead });
  stroke(rowsOf(PAIRS.mid + 30, 1200), { color: P.evidence, width: WEIGHT, alpha: c });
  // The communication page's practices, a page each, down the left. In English the pages' places stand at PLACE from
  // the second sentence's first words ("There are also practices for meetings" since the round-1 sheet; until then "The
  // communication and analysis pages"), meetings and review before sending come to full ink up to 1.3 s and 0.8 s ahead
  // of their words, within their sentence (`ahead`), and the analysis page's tile enters with the readiness it holds
  // (below): with the tile on the sentence's first word and each practice on its own words, the right-hand pages held
  // the engine's mass 116 px and 124 px right for 2.75 s and 1.5 s (the English picture check of 9 December, 894.00 s
  // and 898.50 s).
  const placed = L(0, q * PLACE * arrive(t, pages)),
    enter = L(practice, [ahead(s, "meetings", 1.3), practice[1], ahead(s, "sending", 0.8)]);
  [
    L("会议", "Meetings"),
    L("决定文件", "Decision documents"),
    L("发出之前的做法", "Review before sending"),
  ].forEach((name, i) => {
    const a = q * arrive(t, enter[i]);
    documentMark(PRACTICE.x - 28, PRACTICE.y[i], 56, 72, { alpha: Math.max(placed, a), rows: 0 });
    nameText(name, PRACTICE.x, PRACTICE.y[i] + 98, {
      alpha: a * listLevel(t, practice, i),
      size: NOTE,
      set: "practices",
    });
  });
  // The analysis page: the three states of decision readiness, a page of three rows, each named.
  const r = q * arrive(t, readiness);
  documentMark(READY.x, READY.y, READY.w, READY.h, { alpha: r, rows: 0 });
  [L("就绪", "Ready"), L("受阻", "Blocked"), L("暂缓", "Deferred")].forEach((name, k) => {
    const a = q * later(t, readiness, 0.35 * (k + 1)),
      y = READY.y + 34 + k * 40;
    line(READY.x + 16, y, READY.x + 56, y, { color: P.ink, width: WEIGHT, alpha: a });
    nameText(name, READY.x + READY.w + 24, y, {
      align: "left",
      alpha: a,
      size: NOTE,
      set: "states",
    });
  });
  // In English three lines (the owner's labels sheet, row 3), the first where the first of the two stood, so the block
  // keeps its gap under the page and grows down.
  nameText(
    L("决定的三种就绪状态", ["Three states", "of readiness", "for a decision"]),
    READY.x + READY.w / 2,
    L(582, 608),
    { alpha: r, size: NOTE },
  );
  // The analysis page's tile as high as the communication page's, its English name on one line. English, since the
  // round-1 sheet, names no page in 18.5: the tile comes with the page's own content, the three states of readiness.
  tile(
    L("分析与决定", "Analysis and Decisions"),
    ANALYSIS_X,
    300,
    L(200, 340),
    q * arrive(t, en ? readiness : pages),
    { edge: P.authority, h: 72, set: "pages" },
  );
  ruleRow(
    L("其中有必须遵守的", "Parts of each required"),
    PAIRS.mid,
    750,
    q * arrive(t, required),
    { kind: "must", size: LABEL },
  );
}

scenes["18"] = function (s, t) {
  const [update, vague] = ids(s, ["update", "vague"]),
    gap = cue(s, "事实或权限", "decisive facts or authority"),
    unknown = unknownCut(s);
  answerStage(s, t, stageOut(t, gap));
  gapStage(s, t, stageIn(t, gap) * stageOut(t, update));
  updateStage(s, t, stageIn(t, update) * stageOut(t, unknown));
  unknownStage(s, t, stageIn(t, unknown) * stageOut(t, vague));
  pointerStage(s, t, stageIn(t, vague));
};
