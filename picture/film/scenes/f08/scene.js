/* 08 the three roles (charter.md:161-166, 123-130; data.md:168-171), on the case (an extension,
 * derivation-2026-11-23.md:225). The head of research names three roles round the result: the decision on the internal
 * report, the acceptance of the backtest and the task's lead; the later investment use as a separate high-risk
 * decision outside the task; the roles may be one person, and no role's authority is read from another's; a
 * cross-domain task names its accountable owner and its interfaces. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  builtRule,
  documentMark,
  extensionTag,
  force,
  gearMark,
  opens,
  personMark,
  rails,
  refusedName,
  saidAt,
  tile,
} from "../../case/objects.js";
import { SECOND } from "../../drawing/levels.js";
import { link } from "../../drawing/links.js";
import { box, dot, line, measure, stroke } from "../../drawing/strokes.js";
import { ctx } from "../../canvas.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { listLevel } from "../../naming/lists.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { mix } from "../../timing/easing.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The three roles round the result: the head of research at the top, his own decision a gate on the way from the
 * result to the internal report; the researcher under the card, the task's lead; the model review lead under the way,
 * accepting the backtest by a way up to it. The acceptor is a person in gold outline, the decision owner in gold, the
 * task lead in ink (design.md §2, row 3). Second pass (D-69, D-70): no rails (the roles are the case's, not ranks or
 * rules); the case, the result's card, its way and the report, comes in with the head of research on the chapter's
 * first words, each named on its own words later, so the opening covers the band and stands centred; the acceptor
 * stands under the way, at the right, so the stage keeps its weight on the centre once all three roles stand. */
const ROLE = {
  head: 960,
  top: 245,
  // In Chinese 90 px right of first set (pass r1-11b), so the card stands under the head of research's name, which
  // names it from its first frame: the lifted tag no longer joins the card, and the card would wait 1.2 s for 「这项结果」
  // (filmkit's seat check, 0.6 s). English names it 0.4 s after it comes, and its wide report name would hold the box
  // 70 px right with the card moved.
  cx: L(560, 470),
  // 23 px lower than first set (pass r1-11b), so the lifted Extension tag at the card's corner keeps 10 px under the
  // head of research's name in English (they overlapped by 9 px).
  cardY: 538,
  wayY: 580,
  rx: 1330,
  // The row of the researcher and the model review lead. 16 px lower than in 035q (035r, the zh 035q reading's
  // finding 1), so the card's gloss stands 14 px under the card and 30 px over the researcher's head: the card's
  // gloss, not his label. His role then ends 76 px over the caption (the film's least is 74 px, at 02.5).
  low: 771,
  reviewer: 1160,
};
function rolesStage(s, t, q) {
  if (q <= 0) return;
  const [head, three, result, goes, own] = ids(s, [
      "head",
      "three",
      "result",
      "goes",
      "own",
    ]),
    [complete, reviewLead, accept, researcher, taskLead] = ids(s, [
      "complete",
      "review-lead",
      "accept",
      "researcher",
      "task-lead",
    ]),
    lead = q * Math.max(opens(t, s), arrive(t, head)),
    { cx, rx, wayY } = ROLE,
    // The card's centre line, which its gloss and the researcher under it share (035q: he stood at x 600, 41 px
    // left of it in English, 130 px in Chinese, and the column did not line up).
    mid = cx + 170,
    // Fourth pass (the readers' finding 6 on the 0.34.0 timelines, where the card stood 1.9 to 2.0 s and the report 3.1
    // s before their words): every mark within 1.4 s of its words. The heading comes with the sentence's first words,
    // about 1 s before 「三个角色」 / "three roles" and inside their clause. The card comes 1.2 s before 「这项结果」 in
    // Chinese, whose sentence runs on from 「研究负责人指明了三个角色：」 to it; in English, whose first sentence ("The
    // head of research names three roles.") has only the head of research and the heading, it comes in the pause
    // before its own sentence, 0.2 s before "Whether": waiting for "Whether", the opening covered under a tenth of the
    // band for 2.1 s on the 0.34.0 timing (filmkit's thin-run gate, 2 s). The way and the report come with the first
    // word of 「这项结果能否写进内部报告」 / "Whether the result goes into the internal report", never more than 1.4 s
    // before 「内部报告」 / "internal report".
    headingAt = Math.max(head, three - 1.4),
    cardAt = L(Math.max(head, result - 1.2), goes - 0.2),
    reportAt = Math.max(L(result, goes), saidAt(s, "goes", L("内部报告", "internal report")) - 1.4),
    card = q * arrive(t, cardAt),
    report = q * arrive(t, reportAt);
  nameText(L("三个角色", "Three roles"), 960, ROLE.top, {
    alpha: q * arrive(t, headingAt),
  });
  // The head of research, who names the roles and owns the decision on the report. Fourth pass: he and his name stand
  // 40 px lower, so the opening, the heading with him alone, covers 4% of the band (filmkit's sparse-run gate) while
  // the English first sentence is said; his decision's line is 40 px shorter.
  personMark(ROLE.head, ROLE.top + 140, { color: P.authority, alpha: lead });
  nameText(L("研究负责人", "The head of research"), ROLE.head, ROLE.top + 202, {
    alpha: lead,
  });
  // The result at the left of the way to the report, with the head of research from the first words; named on its own.
  backtestCard(cx, ROLE.cardY, 340, 130, {
    alpha: card,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 60,
  });
  extensionTag(cx + 340, ROLE.cardY - 28, card);
  illustrative(card);
  nameText(L("这项结果", "The result"), cx, ROLE.cardY - 30, {
    align: "left",
    alpha: q * arrive(t, result),
  });
  // The way to the internal report, with the card; the report named on its own words; on the way, his own decision.
  const decided = q * arrive(t, own);
  link(cx + 340, wayY, rx - 8, wayY, {
    width: WEIGHT,
    alpha: report,
    draw: { t, at: reportAt },
  });
  documentMark(rx, wayY - 63, 100, 124, { alpha: report, rows: 4 });
  // Named with the report, at most 1.4 s before 「内部报告」 / "internal report" and inside their clause, so the report
  // never stands waiting for its name (filmkit's seat check, 0.6 s).
  nameText(L("内部报告", "The internal report"), rx + 50, wayY + 105, {
    alpha: report,
  });
  link(ROLE.head, ROLE.top + 232, ROLE.head, wayY - 23, {
    color: P.authority,
    width: WEIGHT,
    alpha: decided,
    draw: { t, at: own },
  });
  line(ROLE.head, wayY - 23, ROLE.head, wayY + 23, {
    color: P.authority,
    width: WEIGHT,
    alpha: decided,
  });
  nameText(L("本人决定", "Own decision"), ROLE.head + 20, ROLE.top + 272, {
    align: "left",
    alpha: decided,
    size: NOTE,
  });
  // Whether the backtest is complete, under the card; the model review lead accepts it from under the way.
  nameText(
    L("回测能否算作完成", "Whether the backtest is complete"),
    // Centred under the card (035i; it stood 40 px left of the card's centre, the English line starting 56 px left of
    // the card), 14 px under the card's dashed edge in both editions (it stood 10 px, the Chinese 8 px, under the
    // edge; the 0.35.0 readings: Chinese finding 2, English finding 6), and 30 px over the researcher's head (ROLE.low,
    // 035r): the card's gloss, not the researcher's caption.
    mid,
    ROLE.cardY + L(159, 158),
    { alpha: q * arrive(t, complete), size: NOTE },
  );
  const reviewer = q * arrive(t, reviewLead),
    accepted = q * arrive(t, accept),
    px = ROLE.reviewer;
  personMark(px, ROLE.low, { color: P.authority, outline: true, alpha: reviewer });
  nameText(L("模型复核负责人", "Model review lead"), px, ROLE.low + 60, {
    alpha: reviewer,
  });
  // His way rises from his head to the way's level and turns left under it into the card's right edge, clear of the
  // question under the card; 「验收」 / "Accept" stands under that turn.
  link(px, ROLE.low - 44, cx + 348, wayY + 40, {
    route: "vh",
    width: WEIGHT,
    alpha: accepted,
    draw: { t, at: accept },
  });
  nameText(L("验收", "Accept"), (px + cx + 348) / 2, wayY + 70, {
    alpha: accepted,
    size: NOTE,
  });
  // The researcher under the card, the task's lead.
  const led = q * arrive(t, researcher);
  personMark(mid, ROLE.low, { alpha: led });
  nameText(L("研究员", "The researcher"), mid, ROLE.low + 60, { alpha: led });
  nameText(L("任务负责人", "Leads the task"), mid, ROLE.low + 100, {
    color: P.muted,
    alpha: q * arrive(t, taskLead),
    size: NOTE,
  });
}

/* The later investment use (an extension, derivation-2026-11-23.md:225): the result inside this task's small frame, the
 * way from it leaving the frame to a separate use decision, later and high risk because it involves funds. */
function laterStage(s, t, q) {
  if (q <= 0) return;
  const [use, later, funds, high] = ids(s, ["use", "later", "funds", "high"]),
    lead = q * arrive(t, use),
    // In English the use stands on one line (449 px; no break of it keeps the wrapping rule) and the whole stage 90 px
    // left (second pass of 27 November), so the opening, frame and use, and the finished stage, with "Involves funds" at
    // the left, both stand within 50 px of x 960.
    dx = L(0, -90);
  // This task's bounds: a frame under 60,000 px², so it is not read as a form to fill.
  box(760 + dx, 300, 400, 140, {
    stroke: P.line,
    width: WEIGHT,
    alpha: lead,
    radius: 8,
  });
  nameText(L("这项任务", "This task"), 960 + dx, 270, {
    alpha: q * arrive(t, saidAt(s, "outside", L("这项任务", "this task"))),
  });
  backtestCard(800 + dx, 318, 320, 104, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 40,
  });
  illustrative(lead);
  link(960 + dx, 422, 960 + dx, 592, { width: WEIGHT, alpha: lead, draw: { t, at: use } });
  nameText(
    L("把结果用于投资决策", "Using the result for investment decisions"),
    984 + dx,
    // 14 px higher than first set (pass r1-11b), so the second English line keeps 10 px from the lifted tag below.
    492,
    { align: "left", alpha: lead, size: NOTE },
  );
  const separate = q * arrive(t, later);
  tile(
    L("以后另一项用途决定", ["A later, separate", "use decision"]),
    960 + dx,
    660,
    400,
    separate,
    { h: 120, size: LABEL, dashed: 1, edge: P.authority },
  );
  extensionTag(1160 + dx, 572, separate);
  nameText(L("涉及资金", "Involves funds"), 736 + dx, 660, {
    align: "right",
    color: P.muted,
    alpha: q * arrive(t, funds),
    size: NOTE,
  });
  tile(L("高风险档", "High risk"), 960 + dx, 790, 240, q * arrive(t, high), {
    edge: P.ink,
  });
}

/* The roles apart (charter.md:163-166), stated together between two rails: three roles, each a person over its name,
 * which may be one person where policy permits, joined under them to that one person; over the persons, the ways that
 * would read one role's authority from another's, each refused with a cross; the rule with its must bar at the foot. */
const ROLE_X = [560, 960, 1360];
const ROLE_MARK = [
  { color: P.ink },
  { color: P.authority },
  { color: P.authority, outline: true },
];
function inferStage(s, t, q) {
  if (q <= 0) return;
  const roles = ids(s, ["lead", "owner", "acceptor"]),
    [policy, same] = ids(s, ["policy", "same"]),
    lead = q * arrive(t, roles[0]);
  rails(360, 1560, 250, 860, lead);
  [
    [L("任务负责人", "Task lead"), P.ink],
    [L("决策负责人", "Decision owner"), P.authority],
    [L("验收人", "Acceptor"), P.authority],
  ].forEach(([name, edge], i) => {
    // Fourth pass: the three roles enter together within their clause, each at most 1.35 s before its own words and
    // never before the first, so the first, at the left, does not stand alone for 1.5 s and lean the stage (they first
    // entered one by one, and the first two leaned it 115 to 225 px for 1.7 to 2.0 s in Chinese).
    // Each stands at the list's second level until its own words, then comes up on them: the beat stays on each word.
    const enter = i ? Math.max(roles[0], roles[i] - 1.35) : roles[0],
      a = q * arrive(t, enter) * mix(SECOND, 1, arrive(t, roles[i])) * listLevel(t, roles, i);
    tile(name, ROLE_X[i], 450, 300, a, { edge, size: LABEL, set: "roles" });
  });
  // One person where policy permits: a way from each role down to the one person.
  const one = q * arrive(t, same);
  for (const x of ROLE_X)
    link(x, 482, 960, 604, {
      route: "vhv",
      mid: 540,
      width: WEIGHT,
      alpha: one,
      draw: { t, at: same },
    });
  personMark(960, 650, { alpha: one });
  nameText(L("可以是同一个人", "May be the same person"), 960, 712, {
    alpha: one,
  });
  nameText(L("在政策允许时", "Where policy permits"), 960, 754, {
    color: P.muted,
    alpha: q * arrive(t, policy),
    size: NOTE,
  });
  // One role's authority read from another's: two ways over the persons, each refused as the reading is said.
  const read = saidAt(s, "infer", L("推断出", "must not be inferred")),
    refused = q * arrive(t, read);
  for (const [a, b] of [
    [ROLE_X[0], ROLE_X[1]],
    [ROLE_X[2], ROLE_X[1]],
  ]) {
    link(a, 316, b, 316, {
      route: "vhv",
      mid: 286,
      width: WEIGHT,
      alpha: refused,
      draw: { t, at: read },
    });
    cross((a + b) / 2, 286, 24, { alpha: refused, width: WEIGHT });
  }
  // The rule at the stage's foot, clear of the crosses: a cross refuses the words beside it, and these hold 「不能」 /
  // "must not" (design.md, after §12; checked on every frame by `refusals`).
  builtRule(
    t,
    s,
    [
      "infer",
      L(
        ["不能从一个角色", "推断出另一个角色的权限"],
        ["one role’s authority ", "must not be inferred ", "from another"],
      ),
    ],
    972,
    802,
    { align: "center", width: 900, alpha: q },
  );
}

/* Cross-domain work (charter.md:124-130), its rules stated together between two rails: its accountable owner above,
 * with the must bar; the work of two domains as one row of gears, named at its start, the professional interfaces
 * between them with the must bar and what each side needs and what evidence accompanies delivery (picture words, fit
 * §3 B); end-to-end responsibility as one way from the row's start to its end; and its dissolving into everyone,
 * refused. */
function crossStage(s, t, q) {
  if (q <= 0) return;
  const [crossing, accountable, interfaces, ends, dissolve] = ids(s, [
      "cross",
      "accountable",
      "interfaces",
      "end-to-end",
      "dissolve",
    ]),
    lead = q * arrive(t, crossing);
  rails(140, 1780, 230, 850, lead);
  // The two domains' work: one row of gears on one line, broken at the interface, named over its start (fourth pass: the
  // name stood left of the row and leaned the English stage 148 px for 2.2 s). The Chinese name is the narration's
  // whole phrase, as the English is (the echo-cuts sheet, row 7, D-90).
  stroke(
    () => {
      ctx.moveTo(470, 540);
      ctx.lineTo(900, 540);
      ctx.moveTo(1020, 540);
      ctx.lineTo(1450, 540);
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  gearMark(0, 540, 30, { alpha: lead, xs: [580, 760, 1160, 1340] });
  nameText(L("跨领域的任务", "Cross-domain work"), 470, 474, {
    align: "left",
    alpha: lead,
  });
  // The accountable owner of the whole result and the interfaces between the domains, each with the must bar.
  const owner = q * arrive(t, accountable),
    joint = q * arrive(t, interfaces),
    ownerName = L("对整体结果负责的人", "Accountable owner"),
    jointName = L("各方的专业接口", "The professional interfaces");
  personMark(960, 290, { color: P.authority, alpha: owner });
  nameText(ownerName, 960, 352, { alpha: owner });
  force("must", 960 - widest(ownerName) / 2 - 24, 352, 32, owner);
  stroke(
    () => {
      for (const [x, d] of [
        [930, -14],
        [990, 14],
      ]) {
        ctx.moveTo(x + d, 508);
        ctx.lineTo(x, 508);
        ctx.lineTo(x, 572);
        ctx.lineTo(x + d, 572);
      }
    },
    { color: P.ink, width: WEIGHT, alpha: joint },
  );
  // On the row's name's baseline, so the two headings of the band stand level (the Chinese reading of the 0.35.0
  // preview, item 7: 31 px apart in height).
  nameText(jointName, 960, 474, { alpha: joint });
  force("must", 960 - widest(jointName) / 2 - 24, 474, 32, joint);
  // Both lines centred under the brackets, so neither reads as one side's alone.
  nameText(L("各方需要什么", "What each side needs"), 960, 606, {
    color: P.muted,
    alpha: joint,
    size: NOTE,
  });
  nameText(
    L("交付附带哪些证据", "What evidence accompanies delivery"),
    960,
    640,
    { color: P.muted, alpha: joint, size: NOTE },
  );
  // End-to-end responsibility: one way from the row's start to its end.
  const whole = q * arrive(t, ends);
  link(470, 690, 1450, 690, {
    color: P.ink,
    width: WEIGHT,
    alpha: whole,
    draw: { t, at: ends },
  });
  dot(470, 690, 9, { color: P.ink, alpha: whole });
  nameText(L("端到端的责任", "End-to-end responsibility"), 960, 730, {
    alpha: whole,
  });
  refusedName(L("消散成人人有份", "Dissolve into everyone"), 960, 800, {
    alpha: q * arrive(t, dissolve),
    size: NOTE,
  });
}
const widest = (v) => Math.max(...[v].flat().map((x) => measure(x, LABEL)));

scenes["08"] = function (s, t) {
  const [use, lead, crossing] = ids(s, ["use", "lead", "cross"]);
  rolesStage(s, t, stageOut(t, use));
  laterStage(s, t, stageIn(t, use) * stageOut(t, lead));
  inferStage(s, t, stageIn(t, lead) * stageOut(t, crossing));
  crossStage(s, t, stageIn(t, crossing));
};
