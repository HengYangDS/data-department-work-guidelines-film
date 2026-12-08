/* 04 authority: what can establish a fact. The facts' column lit, the primary record with its four tags and the
 * analysis traced back to it, the five leads, the two kinds of authority that cannot stand in for each other, the
 * conflict reported, and what the strong result cannot establish. Every change stands on an anchor of the script. */

import {
  chartOf,
  WEIGHT,
  arrive,
  factMark,
  personMark,
  authorityColumns,
  backtestCard,
  builtRule,
  documentMark,
  extensionTag,
  force,
  listArrive,
  miniSeries,
  neededRing,
  rails,
  recordMark,
  ruleRow,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke } from "../../drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { ctx } from "../../canvas.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { LEADING, nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import { CHART_Q, Q } from "../f03/scene.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The two columns again, the facts' column lit as authority about facts is named. */
/* The two questions as chapter 2 opened on them, under the strong result, on the same places as 03 (Q); the facts'
 * column lit. */
function columnsStage(s, t, q) {
  if (q <= 0) return;
  miniSeries(CHART_Q, q);
  backtestCard(Q.cardX, 350 + Q.dy, 260, 170, { alpha: q, name: 0, on: 1, dashed: 1 });
  extensionTag(Q.cardX + 260, 322 + Q.dy, q);
  link(CHART_Q.x1 + 8, 435 + Q.dy, Q.cardX, 435 + Q.dy, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q,
  });
  nameText(L("看上去很好的结果", "The strong result"), Q.cardX + 130, 548 + Q.dy, { alpha: q });
  nameText(L("两个问题", "Two questions"), 960, Q.two, { alpha: q });
  illustrative(q);
  stroke(
    () => {
      ctx.moveTo(960, 530 + Q.dy);
      ctx.lineTo(960, Q.rail);
      ctx.moveTo(Q.xs[0], Q.rail);
      ctx.lineTo(Q.xs[1], Q.rail);
    },
    { color: P.line, width: WEIGHT, alpha: q },
  );
  authorityColumns(Q.cy, {
    dividerTop: Q.dividerTop,
    xs: Q.xs,
    divider: q * arrive(t, at(s, "what-again")),
    who: q,
    act: q,
    // The right column's question is named again as its words are said again.
    what: q * arrive(t, at(s, "what-again")),
    facts: q * arrive(t, at(s, "facts")),
  });
}

/* What should establish a fact: the primary record with its four tags; analysis and formal records traced back. */
/* The stage stands 29 px lower, and the analysis 10 px closer under the tags, than first composed, so the record with
 * its tags' rail alone and the whole keep their boxes within 50 px of y 510 (D-70). */
const P_DY = 29;
function primaryStage(s, t, q) {
  if (q <= 0) return;
  const [primary, analysis, trace] = ids(s, ["primary", "analysis", "trace"]),
    lead = q * arrive(t, primary);
  recordMark(915, 345 + P_DY, 90, 110, { alpha: lead, rows: 3 });
  ruleRow(
    L(
      "原始记录和可以重复的观察",
      "Primary records and repeatable observations",
    ),
    960,
    490 + P_DY,
    lead,
    {
      kind: "should",
      size: 26,
    },
  );
  const tags = ids(s, ["source", "time", "subject", "scope"]),
    bracket = lead;
  // The tags' rail stands with the record, so the stage has its width from its first word.
  line(520, 526 + P_DY, 1400, 526 + P_DY, { color: P.line, width: WEIGHT, alpha: bracket });
  [
    L("来源", "Source"),
    L("时间", "Time"),
    L("对象", "Subject"),
    L("范围", "Scope"),
  ].forEach((name, i) => {
    const a = q * listArrive(t, tags, i),
      x = 560 + i * 267;
    // Each tag's stem is 2 px shorter and its name 2 px lower than first composed (its 10 px clearance).
    link(x, 526 + P_DY, x, 538 + P_DY, { color: P.line, width: WEIGHT, alpha: a });
    nameText(name, x, 566 + P_DY, { alpha: a, size: NOTE, set: "tags" });
  });
  const traced = q * arrive(t, analysis);
  documentMark(730, 590 + P_DY, 60, 76, { alpha: traced, rows: 2 });
  nameText(L("分析和正式记录", "Analysis and formal records"), 760, 694 + P_DY, {
    alpha: traced,
  });
  const back = q * arrive(t, trace);
  link(760, 586 + P_DY, 760, 526 + P_DY, {
    color: P.line,
    width: WEIGHT,
    alpha: back,
    draw: { t, at: trace },
  });
  force("must", 822, 628 + P_DY, 32, back);
  nameText(
    L("追溯到原始依据", "Trace back to their original basis"),
    842,
    628 + P_DY,
    {
      align: "left",
      alpha: back,
      size: NOTE,
    },
  );
}

/* Leads, not verified facts: five sources on one rail, gathered as leads, and refused as facts. Fourth pass (rule 3
 * judged over the whole build-up): the five stand in one column on x 960, the rail beside them on their right from the
 * first, so each arrives centred; first set in a row from the left on a rail under them, the first two leaned the
 * stage 250 to 320 px left for 2.7 to 3.5 s. */
// The boxes are 360 px wide and the rail stands 22 px off them, so the column covers 10% of the band from its first
// box (filmkit's thin-run limit, rules/balance.mjs RUN_COVER; 300 px wide, it covered 9%).
const LEAD = { x: 960, w: 360, h: 56, top: 300, pitch: 66, rail: 1162 };
function leadsStage(s, t, q) {
  if (q <= 0) return;
  const items = ids(s, ["account", "cache", "views", "agent-output", "memory"]),
    [lead, notVerified] = ids(s, ["lead", "not-verified"]),
    rail = q * arrive(t, items[0]),
    y = (i) => LEAD.top + i * LEAD.pitch;
  line(LEAD.rail, y(0) - LEAD.h / 2, LEAD.rail, 692, { color: P.line, width: WEIGHT, alpha: rail });
  [
    L("转述", "Secondhand accounts"),
    L("缓存", "Caches"),
    L("派生视图", "Generated views"),
    L("智能体的输出", "Agent output"),
    L("记忆", "Memory"),
  ].forEach((name, i) => {
    const a = q * listArrive(t, items, i);
    box(LEAD.x - LEAD.w / 2, y(i) - LEAD.h / 2, LEAD.w, LEAD.h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
    });
    // Each box touches the rail by a short tick, one mark with it.
    line(LEAD.x + LEAD.w / 2, y(i), LEAD.rail, y(i), { color: P.line, width: WEIGHT, alpha: a });
    nameText(name, LEAD.x, y(i), { alpha: a, size: NOTE, set: "leads" });
  });
  nameText(L("线索", "Leads"), 960, 686, { alpha: q * arrive(t, lead) });
  ruleRow(
    L("核实过的事实", "Verified facts"),
    960,
    756,
    q * arrive(t, notVerified),
    {
      kind: "refused",
      size: 26,
    },
  );
}

/* Neither authority stands in for the other: two refused ways between the columns, each named by the act refused, a
 * phrase of 04.5 without its negation (the cross carries the refusal; design.md, after §12). */
function neitherStage(s, t, q) {
  if (q <= 0) return;
  const [falseTrue, noPermission] = ids(s, ["false-true", "no-permission"]);
  authorityColumns(420, { divider: q, who: q, act: q, what: q, facts: q });
  const one = q * arrive(t, falseTrue),
    two = q * arrive(t, noPermission);
  link(700, 570, 1220, 570, {
    color: P.line,
    width: WEIGHT,
    alpha: one,
    draw: { t, at: falseTrue },
  });
  cross(960, 570, 26, { alpha: one, width: WEIGHT });
  nameText(
    L("让错误的事实变成真的", "Make a false fact true"),
    960,
    610,
    {
      alpha: one,
      size: NOTE,
    },
  );
  link(1220, 670, 700, 670, {
    color: P.line,
    width: WEIGHT,
    alpha: two,
    draw: { t, at: noPermission },
  });
  cross(960, 670, 26, { alpha: two, width: WEIGHT });
  nameText(
    L("授予行动的权限", "Grant permission to act"),
    960,
    710,
    {
      alpha: two,
      size: NOTE,
    },
  );
}

/* When an authorized request conflicts with verified facts: three rules between two rails, the set the narration
 * states together in one sentence (D-69, rule 2: the rails mean that set). The set stands on the frame's centre line,
 * its rails from y 330 to 690 (rule 3: its box within 50 px of y 510 from its first state). */
/* When the conflict itself is said: the last word of the Chinese clause, the fifth of the English one. */
/* Third pass: in Chinese the stage cuts in on 「核实过的事实」, the verified facts the fact mark stands for, about 1 s
 * before 「冲突」 (its name then leads its word by about that much, within the sync audit's 1.5 s), instead of on 「冲突」
 * at the clause's end; the neither stage no longer holds still for 3.97 s on the derived timing (the motion audit's
 * limit is 3.5 s). English names the conflict first and keeps its cut on the clause's first word. */
const conflictWord = (s) => (en ? at(s, "conflicts") : saidAt(s, "conflicts", "核实过的事实"));
function conflictStage(s, t, q) {
  if (q <= 0) return;
  const [report, noAlter, noSilent] = ids(s, [
      "report",
      "no-alter",
      "no-silent",
    ]),
    lead = q * arrive(t, conflictWord(s)),
    rows = [report, noAlter, noSilent];
  const reportName = L("报告冲突和它的影响", "The conflict and its impact must be reported"),
    alterName = L("改动记录", "The record must not be altered"),
    silent = L("默默地当作一方压过了另一方", ["No one may silently act as if either", "authority had overridden the other"]),
    // English: the three must rows start on one guide, the block centred on x 960, so their bars share one x; each row
    // centred on its own, the bars stood at about 650, 738 and 714 px (round 0 of the December edition, EN-16,
    // 8 December). Chinese has one bar: its other two rules are refusals, each row centred.
    guide = en ? 960 - Math.max(...[reportName, alterName, ...silent].map((v) => measure(v, 26))) / 2 : 960,
    row = { size: 26, align: L("center", "left") };
  rails(480, 1440, 330, 690, lead);
  personMark(780, 382, { color: P.authority, alpha: lead, size: 0.9 });
  factMark(1140, 386, { alpha: lead });
  nameText(L("冲突", "Conflicts"), 960, 386, { color: P.unknown, alpha: lead });
  // With its article, as the two rules under it are whole sentences (the echo-cuts sheet, row 3, D-90); its must bar
  // stands 24 px before it.
  ruleRow(reportName, guide, 470, q * listArrive(t, rows, 0), row);
  ruleRow(alterName, guide, 550, q * listArrive(t, rows, 1), { ...row, kind: L("refused", "must") });
  // At the label size as the two rules above it (fourth pass: the English reading saw one set in two sizes). The
  // English rule is built by the shared builtRule, each authored line centred on x 960 and joining on its words, its
  // bar growing as the second joins (pass 041a: whole from "No one", its second line stood 1.65 s before its words;
  // pass 041c: the scene's own copy of the growing bar gave way to the shared one) and ending in the rows' bar form,
  // as the two rules above it (pass 041d).
  if (en)
    builtRule(t, s, ["no-silent", silent], guide, 636, {
      align: "left",
      valign: "middle",
      // As wide as its wider line, so each authored line stands on its own.
      width: Math.max(...silent.map((v) => measure(v, 26))),
      size: 26,
      bar: "row",
      alpha: q * listLevel(t, rows, 2),
    });
  else ruleRow(silent, 960, 636, q * listArrive(t, rows, 2), { kind: "refused", size: 26 });
}

/* What the strong result cannot establish, and the three things that would: open places, needed and not held. */
const NEED_X = [620, 960, 1300],
  KNOW_DY = 12,
  KNOW_CHART = chartOf({ x0: 560, x1: 1060, axis: 500 + KNOW_DY, cy: 430 + KNOW_DY, sy: 0.4 });
function knowableStage(s, t, q) {
  if (q <= 0) return;
  const [however, cannot] = ids(s, ["however", "cannot-establish"]),
    lead = q * arrive(t, however);
  // The case as chapter 2 opened on it: the series and the strong result, 12 px lower (pass r1-11b), so the lifted
  // Extension tag, its topmost mark, leaves the still box within 50 px of y 510 (it read −52.4).
  miniSeries(KNOW_CHART, lead);
  backtestCard(1100, 350 + KNOW_DY, 260, 170, { alpha: lead, name: 0, on: 1, dashed: 1 });
  extensionTag(1360, 322 + KNOW_DY, lead);
  link(KNOW_CHART.x1 + 8, 435 + KNOW_DY, 1100, 435 + KNOW_DY, {
    color: P.unknown,
    width: WEIGHT,
    alpha: lead,
  });
  illustrative(lead);
  nameText(L("结果", "The result"), 1230, 552 + KNOW_DY, { alpha: lead });
  ruleRow(
    // The cross refuses what the result would establish, so the words carry no negation of their own.
    L("确立当时能够知道什么", "Establish what was knowable then"),
    960,
    // 12 px lower with the case (pass r1-11b), so the series stays more than 90 px over it, an illustration no name names
    // (filmkit's seat check would read the series as waiting for this name).
    614 + KNOW_DY,
    q * arrive(t, cannot),
    { kind: "refused", size: 26 },
  );
  const needs = ids(s, ["snapshot", "avail-time", "history"]),
    rail = q * arrive(t, at(s, "needs"));
  // What it needs: one rail as "needs" is said, an open place on it for each thing as it is named.
  line(NEED_X[0], 728, NEED_X[2], 728, {
    color: P.line,
    width: WEIGHT,
    alpha: rail,
  });
  [
    L("更正之前的快照", "The earlier snapshot"),
    L("它的可得时间", "Its availability time"),
    L("更正记录", "The correction history"),
  ].forEach((name, i) => {
    const a = q * listArrive(t, needs, i),
      x = NEED_X[i];
    neededRing(x, 690, { alpha: a });
    nameText(name, x, 766, {
      color: P.evidence,
      alpha: a,
      size: NOTE,
      set: "needs",
    });
    // 「可得时间」 is defined only at 12.2, six and a half minutes on: here a light line says what it means, in the
    // definition's own words (round 0 of the December edition, F4; the owner's sheet of 9 December, section 4).
    if (i === 1)
      nameText(L("从何时起可以获得", "when it became accessible"), x, 766 + labelSize(NOTE) * LEADING, {
        color: P.muted,
        alpha: a,
        size: NOTE,
      });
  });
}

scenes["04"] = function (s, t) {
  // The two kinds of authority cut in on 04.5's first words, 「行动依据」 / "Authority to act", the name of the left
  // column they open with, so the leads do not hold over the thought: cut on "cannot make a false fact true" they held
  // 1.15 s into it in English (round 0 of the December edition, EN-11).
  const [primary, account, toAct, however] = ids(s, [
      "primary",
      "account",
      "authority-to-act",
      "however",
    ]),
    conflicts = conflictWord(s);
  columnsStage(s, t, stageOut(t, primary));
  primaryStage(s, t, stageIn(t, primary) * stageOut(t, account));
  leadsStage(s, t, stageIn(t, account) * stageOut(t, toAct));
  neitherStage(s, t, stageIn(t, toAct) * stageOut(t, conflicts));
  conflictStage(s, t, stageIn(t, conflicts) * stageOut(t, however));
  knowableStage(s, t, stageIn(t, however));
};
