/* 09 framing the problem (decide.md:12-60), and the case's decision (an extension, derivation-2026-11-23.md:222). The
 * decision an analysis supports before its depth; the four groups of questions, answered in the existing record, with
 * their items (picture words, fit §3 B); a target needs its constraints to be a commitment, and collecting information
 * should name the judgment it could change; then the case: the decision this backtest supports and its deadline, the
 * report's release window. Every change stands on an anchor of the script. */

import {
  PAGES,
  WEIGHT,
  arrive,
  backtestCard,
  balanceMark,
  builtLabel,
  documentMark,
  extensionTag,
  force,
  listArrive,
  rails,
  recordMark,
  saidAt,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke, text } from "filmkit/drawing/strokes.js";
import { ctx } from "../../canvas.js";
import { illustrative } from "../../framing/chapters.js";
import { LEADING, nameText, wholeOf } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { clauseStart } from "../../timing/cues.js";
import { thoughtStart } from "../../timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

/* Decision first, then depth (09.1), as its own stage. Second pass (D-69, D-70): the narration names the analysis and
 * the decision it supports, then the analysis's depth, so the stage shows that mechanism: the decision, a wide gold
 * tile with its should bar, and under it the analysis, a page, with its way up into the decision, from the thought's
 * first word; the analysis's depth beside the page on its own words, its way down from the decision as the old row's
 * way ran from the decision to the depth (decision first, then depth). The page and the wide tile give
 * the thought its extent from its first word (the engine's cover gates), centred; the decision and the depth first
 * stood in one row over the four groups' columns, which stood from the first word as a frame. */
const FIRST = { decisionY: 400, decisionW: 480, pageX: 920, pageY: 650, depthX: 1130 };
function firstStage(s, t, q) {
  if (q <= 0) return;
  const [first, depth] = ids(s, ["decide-first", "depth"]);
  const decisionName = L("分析要支持的决定", "The decision an analysis supports"),
    depthName = L("分析的深度", "Its depth"),
    w1 = Math.max(FIRST.decisionW, widest(decisionName) + 64),
    w2 = widest(depthName) + 64,
    left = 960 - w1 / 2,
    // The decision, its should bar and the analysis join on the thought's first word: the Chinese says 「应当」 first,
    // under a second before the decision's own words.
    a1 = q * arrive(t, Math.min(first, s.words[0].start)),
    a2 = q * arrive(t, depth);
  force("should", left - 24, FIRST.decisionY, 44, a1);
  tile(decisionName, 960, FIRST.decisionY, w1, a1, {
    edge: P.authority,
    size: LABEL,
    h: 100,
  });
  // The analysis the decision is to support: a page under it, its way up into the decision.
  documentMark(FIRST.pageX - 45, FIRST.pageY - 56, 90, 112, { alpha: a1, rows: 3 });
  link(FIRST.pageX, FIRST.pageY - 60, FIRST.pageX, FIRST.decisionY + 58, {
    width: WEIGHT,
    alpha: a1,
  });
  // The analysis's depth, beside the page, on its words: the way from the decision down to it, decision first.
  link(FIRST.depthX, FIRST.decisionY + 54, FIRST.depthX, FIRST.pageY - 40, {
    width: WEIGHT,
    alpha: a2,
    draw: { t, at: depth },
  });
  tile(depthName, FIRST.depthX, FIRST.pageY, w2, a2, { size: LABEL });
}

/* The four groups of questions (09.2), from the words that point to them: the heading with its must bar and the
 * existing record the answers go into; the four groups as columns between rails, the set the narration states with its
 * count, each named on its words with its items under it, centred in its place. The four stand two by two in reading
 * order (first four columns), so the first group, which stands alone for about 2 s, and the whole keep the stage's
 * weight within 90 px of the centre (D-70, rule 3); the stage stands 50 px higher than under the decision row. */
const EDGES = [240, 960, 1680],
  // The four groups two by two, in reading order: who decides and the problem itself above, what is known and
  // unknown and ownership below; the problem's eight items in two columns of four.
  PLACES = [
    [630, 0],
    [1300, 0],
    [630, 224],
    [1300, 224],
  ],
  BOARD_TOP = 340,
  BOARD_BOTTOM = 790,
  ROW_RULE = 574;
const B_DY = -54,
  GROUP_TOP = 366,
  // The space between the English roles on their row: 40 px, over the 1.5 em the film keeps between two names on a row.
  ROLE_GAP = 40;
/* When the four groups' stage opens: on the first of the words that point to them, and in English on the first word of
 * the thought, "Framing", the clause that names them (scenes["09"]). */
const framesAt = (s) => {
  const pointer = Math.min(...ids(s, ["record", "four-groups"]));
  return en ? thoughtStart(pointer) : pointer;
};
function frameStage(s, t, q) {
  if (q <= 0) return;
  const [record, groups] = ids(s, ["record", "four-groups"]);
  // The heading, its must bar, and the existing record the answers are written in. In English the heading and its bar
  // come with the stage on "Framing", 0.9 s ahead of "four groups of questions", within their clause.
  const heading = L("四组问题", "Four groups of questions"),
    recordName = L("现有的记录", "The existing record"),
    hw = widest(heading),
    rw = widest(recordName, NOTE),
    row = 24 + hw + 48 + 36 + 14 + rw,
    x0 = 960 - row / 2,
    head = q * arrive(t, L(groups, framesAt(s))),
    // In English the record's mark comes with the heading, so three firm marks stand from the cut (filmkit's
    // thin-during-speech gate), and its name 1.4 s before "the existing record", inside its clause (with the mark, on
    // "Framing", it stood 1.7 s ahead: the sync audit's ahead-in-clause, 9 December).
    kept = q * arrive(t, L(record, framesAt(s))),
    keptName = q * arrive(t, L(record, Math.max(framesAt(s), record - 1.4)));
  force("must", x0, 360 + B_DY, 36, head);
  nameText(heading, x0 + 24, 360 + B_DY, { align: "left", alpha: head });
  // English, since the round-1 sheet, names no page aloud in the chapter: the analysis page's tile, as the map draws
  // it, gold, stands over the heading with it (13.8's form: the page over its lists).
  if (en) tile(PAGES[1][1], 960, 222, 384, head, { edge: P.authority, h: 72, set: "pages" });
  recordMark(x0 + 24 + hw + 48, 336 + B_DY, 36, 48, { alpha: kept, rows: 2 });
  nameText(recordName, x0 + 24 + hw + 48 + 50, 360 + B_DY, {
    align: "left",
    alpha: keptName,
    size: NOTE,
  });
  // The columns stand with the stage, from the first of the words that point to the four groups. Fourth pass: in
  // English they come before the first group is said, inside the sentence that names the four groups and goes on to say
  // each (the English grid stood empty 2.3 s on the 0.34.0 timing): 1.5 s before it since the cut moved to "Framing",
  // so the heading's row does not stand alone 1.5 s (sparse_runs 427.57-429.13 at 1.4 s, the stretch's audit of
  // 9 December). The Chinese thought opens with
  // 「界定问题，」 before the record, so its columns stay with 「现有的记录」, 1.1 s before 「四组问题」: 1.4 s before
  // its first group, the thought's two-second instant would hold only the record, 0.6% of the band and 19% high
  // (filmkit's thin_lit and off_centre gates).
  const said = ids(s, ["who-decides", "problem", "known", "ownership"]),
    pointer = Math.min(record, groups);
  const columns = q * arrive(t, L(pointer, Math.max(pointer, said[0] - 1.5)));
  rails(EDGES[0], EDGES[2], BOARD_TOP, BOARD_BOTTOM, columns);
  stroke(
    () => {
      ctx.moveTo(EDGES[1], BOARD_TOP);
      ctx.lineTo(EDGES[1], BOARD_BOTTOM);
      ctx.moveTo(EDGES[0], ROW_RULE);
      ctx.lineTo(EDGES[2], ROW_RULE);
    },
    { color: P.line, width: WEIGHT, alpha: columns },
  );
  const names = [
    L("谁在何时之前决定什么", "Who decides what and by when"),
    L("问题本身", "The problem itself"),
    L("已知和未知", ["What is known", "and unknown"]),
    L("归属", "Ownership"),
  ];
  // The items of each group (decide.md:31-37), shown and not said (fit §3 B); the first group's question is its item.
  const items = [
    null,
    L(
      ["对象", "受影响的人", "现状", "比较基准", "目标", "成功标准", "不做的事", "约束"],
      [
        "Subject",
        "Who is affected",
        "Present state",
        "Comparison baseline",
        "Target",
        "Success criteria",
        "Non-goals",
        "Constraints",
      ],
    ),
    L(["哪些事实已知", "哪些未知会影响决定"], ["Which facts are known", "Which unknowns matter"]),
    // Who owns the work, who has authority to decide, who accepts it (decide.md:36-37): the film's three role names,
    // said in 08.4, as the film's concepts name them (content/concepts.toml:46).
    L(["任务负责人", "决策负责人", "验收人"], ["Task lead", "Decision owner", "Acceptor"]),
  ];
  names.forEach((name, i) => {
    const [x, dy] = PLACES[i];
    // Each group's items start 18 px under its name, whose lines differ by edition.
    const named = nameText(name, x, GROUP_TOP + dy, {
      valign: "top",
      alpha: q * listArrive(t, said, i),
      set: "groups",
    });
    // The problem's eight items stand in two columns of four, in their order, so its column stays near x 960.
    const blocks =
      items[i] && items[i].length > 4 ? [items[i].slice(0, 4), items[i].slice(4)] : [items[i]];
    // A list stands as its items, each its own name, where the stage keeps to the twelve names a frame may hold (the
    // wrapping rule, 27 November): the two questions of what is known in Chinese. The problem's eight items stay two
    // blocks: as items they would bring the stage to nineteen names. The English roles stood as three names until the
    // analysis page's tile joined the stage (the round-1 sheet), which brought it to thirteen (the engine's name load,
    // 9 December): they stand on one row, one name of three parts, as 13.2's tag of four labels, since a block of their
    // three lines would leave one of its five words on the last (the wrapping rule).
    const asItems = !en && i === 2,
      asRow = en && i === 3;
    blocks.forEach((block, k) => {
      if (!block) return;
      const bx = blocks.length > 1 ? x + (k ? 140 : -140) : x,
        by = named.bottom + 18,
        o = { valign: "top", color: P.muted, alpha: q * arrive(t, said[i]), size: NOTE };
      if (asItems) block.forEach((v, r) => nameText(v, bx, by + r * labelSize(NOTE) * LEADING, o));
      else if (asRow) {
        const widths = block.map((v) => measure(v, NOTE)),
          whole = wholeOf(block);
        let left = bx - (widths.reduce((sum, w) => sum + w, 0) + ROLE_GAP * (block.length - 1)) / 2;
        block.forEach((v, r) => {
          text(v, left, by + labelSize(NOTE) / 2, NOTE, {
            align: "left",
            color: P.muted,
            alpha: o.alpha,
            whole,
          });
          left += widths[r] + ROLE_GAP;
        });
      } else if (i === 1 && k === 1) {
        // The problem's last item, the constraints, is said in the next thought (09.3): it joins its block on the
        // first word of its clause, 「还必须写明约束」 / "Constraints must also be named", and stands until the
        // constraints' stage cuts in (pass 041a: with its block, it stood 5.3 s and 5.6 s before that clause).
        const em = labelSize(NOTE),
          ats = block.map((_, r) =>
            r < block.length - 1 ? said[i] : clauseStart(at(s, "constraints")),
          );
        builtLabel(t, block, ats, bx, by + em / 2 + (em * LEADING * (block.length - 1)) / 2, {
          alpha: q,
          size: NOTE,
          color: P.muted,
        });
      } else nameText(block, bx, by, o);
    });
  });
}

/* Constraints must also be named (09.3, decide.md:41-46, v10.1.3): the constraints' box with their five kinds (picture
 * words); below, collecting information joined to the judgment it could change, with the should bar, and the note that
 * collecting is not the goal. The target and the executable commitment it joined went with their words (v10.1.3, the
 * owner's D-74). */
const ROW_DX = L(20, 0);
function constraintsStage(s, t, q) {
  if (q <= 0) return;
  const [constraints, collecting, notGoal, which] = ids(s, [
    "constraints",
    "collecting",
    "not-goal",
    "which",
  ]);
  const c = q * arrive(t, constraints);
  // The two rules stated together, between two rails that stand from the stage's first mark.
  rails(240, 1720, 270, 820, c);
  // Fourth pass: the target stands 160 px further right (its way to the constraints shorter), and collecting
  // information 160 px further right, so each, alone for about 1 s, leans the stage less.
  // Pass r1-11b: in Chinese the whole row 20 px further right (ROW_DX), so the target alone, and the target with the
  // constraints arriving, do not hold the engine's mass 90 px left (it read −136 to −93 px for 1.5 s on the derived
  // Chinese timing). English keeps its places: moved, its commitment tile tipped the stage 116 px right for 1.5 s.
  const dx = ROW_DX;
  // 12 px taller than first composed, so the English note's second line keeps 10 px from the box's edge.
  box(720 + dx, 290, 440, 140, { fill: P.row, alpha: c, radius: 8 });
  box(720 + dx, 290, 440, 140, {
    stroke: P.line,
    width: WEIGHT,
    alpha: c,
    radius: 8,
  });
  nameText(L("约束", "Constraints"), 940 + dx, 326, { alpha: c });
  nameText(
    L("时间、成本、合规、技术和资源", ["Time, cost, compliance,", "technical and resource"]),
    940 + dx,
    L(380, 386),
    { color: P.muted, alpha: q * arrive(t, constraints + 0.35), size: NOTE },
  );
  // Collecting information, and the judgment it could change.
  const g = q * arrive(t, collecting),
    j = q * arrive(t, which);
  tableMark(630, 600, 120, 84, { alpha: g });
  nameText(L("收集信息", "Collecting information"), 690, 726, { alpha: g });
  nameText(L("本身不是目的", "is not the goal"), 690, 768, {
    color: P.muted,
    alpha: q * arrive(t, notGoal),
    size: NOTE,
  });
  link(758, 642, 1290, 642, { width: WEIGHT, alpha: j, draw: { t, at: which } });
  balanceMark(1350, 640, { alpha: j });
  const jw = widest(L("能改变哪个判断", "Which judgment it could change"));
  force("should", 1350 - jw / 2 - 24, 726, 36, j);
  nameText(L("能改变哪个判断", "Which judgment it could change"), 1350, 726, {
    alpha: j,
  });
}

/* The case (an extension, derivation-2026-11-23.md:222): the decision this backtest supports, whether the result goes
 * into the internal report, in gold; its deadline, the report's release window on a time line. No frame (D-69, rule
 * 2: the case's decision and deadline are not a set of ranks or rules): the card and the decision stand either side of
 * x 960 and the time line under them, so each state from the decision's first words keeps its weight near the centre
 * (rule 3). */
// Fourth pass (rule 3 judged over the whole build-up): the card and the decision stand 195 to 230 px either side of
// x 960, 40 px apart, and the time line with its deadline 140 px further left, its window 100 px further left; the
// Chinese decision is 40 px narrower. Each state then keeps its weight within 90 px: the card with the way to the
// decision, before the decision is named (it leaned 140 to 255 px left for 1.9 to 2.4 s), the gold decision once it
// stands, and the finished state (it stood 91 to 110 px right). The card stands alone at the left for under 1.5 s.
const CARD_X = L(585, 553),
  DECISION = { x: L(1185, 1173), y: 397, w: L(400, 440) },
  TIME_Y = 712,
  TIME_X = [640, 1360],
  WINDOW = [1040, 1200];
function caseStage(s, t, q) {
  if (q <= 0) return;
  const [backtest, toSupport, goesInto, deadline, window] = ids(s, [
      "this-backtest",
      "to-support",
      "goes-into",
      "deadline",
      "window",
    ]),
    lead = q * arrive(t, backtest);
  backtestCard(CARD_X, 412, 360, 130, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 60,
  });
  extensionTag(CARD_X + 360, 384, lead);
  illustrative(lead);
  // Its name 46 px under the card and 96 px over the deadline's line, not 72 and 69, so it belongs to the card (the
  // Chinese reading of the 0.35.0 preview, finding 6); 14 px under it, the case stood 63 px high for 3 s before the
  // line came (the engine's vertical gate, 50 px).
  nameText(L("这项回测", "This backtest"), CARD_X + 180, 602, { alpha: lead });
  // The decision it supports.
  const supports = q * arrive(t, toSupport),
    decision = q * arrive(t, goesInto),
    left = DECISION.x - DECISION.w / 2;
  link(CARD_X + 360, 477, left - 8, DECISION.y, {
    route: "hvh",
    mid: (CARD_X + 360 + left) / 2,
    width: WEIGHT,
    alpha: supports,
    draw: { t, at: toSupport },
  });
  nameText(L("要支持的决定", "The decision to support"), DECISION.x, DECISION.y - 76, {
    color: P.muted,
    alpha: supports,
    size: NOTE,
  });
  // Pass r1-11b: the decision's tile, its gold edge, comes with its own words, 「要支持的决定」 / "the decision to
  // support", named by them over it; which decision it is, 「结果能否写进内部报告」 / "Whether the result goes into the
  // internal report", comes on its words, as before. The muted name alone lights no cell of the engine's mass, so the
  // card stood with nothing weighing on the right (the mass read −97 to −131 px for 1.75 to 2.25 s).
  tile("", DECISION.x, DECISION.y, DECISION.w, supports, { h: 96, size: LABEL, edge: P.authority });
  nameText(
    L("结果能否写进内部报告", ["Whether the result goes", "into the internal report"]),
    DECISION.x,
    DECISION.y,
    {
      alpha: decision,
      size: LABEL,
    },
  );
  // Its deadline: the report's release window on a time line under the decision.
  const due = q * arrive(t, deadline),
    open = q * arrive(t, window),
    mid = (WINDOW[0] + WINDOW[1]) / 2;
  line(TIME_X[0], TIME_Y, TIME_X[1], TIME_Y, { color: P.line, width: WEIGHT, alpha: due });
  nameText(L("期限", "Its deadline"), TIME_X[0] - 20, TIME_Y, { align: "right", alpha: due });
  line(WINDOW[0], TIME_Y, WINDOW[1], TIME_Y, {
    color: P.authority,
    width: WEIGHT * 2,
    alpha: open,
  });
  for (const x of WINDOW)
    line(x, TIME_Y - 18, x, TIME_Y + 18, { color: P.authority, width: WEIGHT, alpha: open });
  link(mid, DECISION.y + 56, mid, TIME_Y - 28, {
    color: P.authority,
    width: WEIGHT,
    alpha: open,
    draw: { t, at: window },
  });
  nameText(L("报告的发布窗口", "The report’s release window"), mid, TIME_Y + 54, {
    alpha: open,
  });
}

scenes["09"] = function (s, t) {
  const [constraints, backtest] = ids(s, ["constraints", "this-backtest"]);
  // The four groups' stage cuts in on the first of the words that point to them, 「现有的记录」 / "four groups of
  // questions"; in English on the thought's first word, "Framing", whose clause names the four groups 0.9 s later
  // (round 1 of the December edition's review, EN-11: on "four" the decision and its depth held over "Framing must
  // answer" for 1.1 s with no name of it), and the heading comes with the cut (frameStage).
  const pointer = framesAt(s);
  // The constraints' stage cuts in on their word. The English clause opens on it, so there the cut waits for
  // "also", the latest word whose cut keeps the box's name within 0.5 s of the word's end, and the problem's last item,
  // which joins on its clause's first word (frameStage), stands whole before it (pass 041b: on "must" it stood 0.35 s).
  // In Chinese a cut on 「束」 would hold 09.3 over 1.07 s before its first new name.
  const boxed = en ? saidAt(s, "constraints", "also") : constraints;
  firstStage(s, t, stageOut(t, pointer));
  frameStage(s, t, stageIn(t, pointer) * stageOut(t, boxed));
  constraintsStage(s, t, stageIn(t, boxed) * stageOut(t, backtest));
  caseStage(s, t, stageIn(t, backtest));
};
