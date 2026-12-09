/* 28 assessing fairly (grow.md:202-266 at DDWG v10.0.3; evolve.md:128-161): the rules are published before the period;
 * the decision owner chooses two assessors who know the work, neither the member; each judges in writing from the
 * original records, and they reconcile on evidence, with no averages or half tiers; a tier is seen by three, never
 * published with a name, read by an Agent or computed, and cited with its period, scope and record; a score expresses
 * delivery risk, and no single metric or anomaly stands for a person; promotion; senior and expert; the growth page's
 * lists, in the guidelines. Every change stands on an anchor of the script; no stage has a frame (D-69). */

import {
  WEIGHT,
  agentMark,
  PLACE,
  arrive,
  arriveAt,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  recordMark,
  refusedName,
  saidAt,
  tile,
} from "../../case/objects.js";
import { builtLabel } from "../../case/text.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, dot, labelSize, line, measure, text } from "../../drawing/strokes.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { glide, glideTime } from "../../timing/pace.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import { gradeSteps, periodTicks, scaleMark, turning } from "../f26/marks.js";
import { clauseStart } from "../../timing/cues.js";

/* Each member's time: the start of its words. */
const ids = (s, names) => names.map((v) => at(s, v));

/* 28.1: before a period starts (its start a tick on a time line, the period after it), what must be published: a page
 * of five rows, each named on its words, with the must bar; the page stands on the time line before the start. */
const PUB = { line: 640, start: 1200, page: 760 };
function publishStage(s, t, q) {
  if (q <= 0) return;
  const [beforePeriod, publish, ...items] = ids(s, ["before-period", "publish", "length", "requirements", "definitions", "evidence-rules", "procedure"]),
    lead = q * arrive(t, beforePeriod);
  line(420, PUB.line, 1500, PUB.line, { color: P.line, width: WEIGHT, alpha: lead });
  periodTicks(PUB.start, 1480, PUB.line, { alpha: lead });
  nameText(L("每个时期开始之前", "Before a period starts"), 900, PUB.line + 46, { alpha: lead, size: NOTE });
  const p = q * arrive(t, publish);
  documentMark(PUB.page - 60, 300, 120, 170, { alpha: p, rows: 5 });
  link(PUB.page, 478, PUB.page, PUB.line - 6, { width: WEIGHT, alpha: p, draw: { t, at: publish }, end: false });
  line(PUB.page, PUB.line - 16, PUB.page, PUB.line + 16, { color: P.ink, width: WEIGHT, alpha: p });
  force("must", PUB.page + 24, 560, 36, p);
  nameText(L("必须先公布", "Must be published"), PUB.page + 44, 560, { align: "left", alpha: p, size: NOTE });
  [
    L("时期的长短", "Its length"),
    L("各职级的要求", "Each grade’s requirements"),
    L("评定等级的定义", "The tier definitions"),
    L("证据规则", "The evidence rules"),
    L("评定程序", "The procedure"),
  ].forEach((v, i) => nameText(v, PUB.page + 100, 310 + i * 40, { align: "left", alpha: q * arrive(t, items[i]), size: NOTE, set: "published" }));
}

/* 28.2: the decision owner (gold) chooses two assessors who know the work (gold ways to them); the member stands
 * between them, and no way of the owner reaches the member. */
const ASSESS_X = [620, 1300];
function chooseStage(s, t, q) {
  if (q <= 0) return;
  const [owner, two, notMember] = ids(s, ["owner", "two-assessors", "not-member"]),
    lead = q * arrive(t, owner);
  personMark(960, 320, { color: P.authority, alpha: lead });
  nameText(L("决策负责人", "The decision owner"), 960, 382, { alpha: lead });
  const a = q * arrive(t, two);
  for (const x of ASSESS_X) {
    link(960, 414, x, 528, { color: P.authority, width: WEIGHT, alpha: a, draw: { t, at: two }, route: "vhv", mid: 446 });
    personMark(x, 590, { alpha: a });
    nameText(L("了解这项工作的评定人", "Assessors who know the work"), x, 668, { alpha: a, size: NOTE });
  }
  const m = q * arrive(t, notMember);
  personMark(960, 600, { alpha: m });
  nameText(L("成员本人", "The member"), 960, 668, { alpha: m, size: NOTE });
}

/* 28.3: each assessor judges separately, in writing (a page each), from the original records (blue, one way to each),
 * not from summaries (refused); they reconcile on evidence (one way between the two pages through the records); an
 * average and a half tier are refused. */
/* How far below their place the English assessors and their name stand until the pages come (`judgeStage`): within
 * 80 px of 28.2's assessors (y 590) they would read as those marks jumping. */
const RISE = 120;
function judgeStage(s, t, q) {
  if (q <= 0) return;
  const [separately, original, summaries, reconcile, average, half] = ids(s, ["separately", "original", "summaries", "reconcile", "average", "half"]),
    lead = q * arrive(t, separately);
  // In writing: in Chinese on 书面评定 within its anchor, in English on "in writing", which follows "separately" (035t:
  // on "separately" it stood at half ink 0.75 s before its words).
  const writing = en ? saidAt(s, "separately", "in writing") : saidAt(s, "original", "书面评定"),
    wr = q * arrive(t, writing),
    // In English the two assessors and their name stand RISE px lower until the pages come on "in writing", and glide
    // up to their place as they do, half the glide before the pages begin and half as they come, so the opening does
    // not stand high over an empty lower half and the assessors clear the pages' place before the pages show (pass
    // 041f: in their place they stood alone 1.0 s, the box 184 px over the middle, the English reading of 041e, finding
    // 3; with the glide ending as the pages began, they stood high 0.5 s more).
    rise = en ? RISE * (1 - glide(t, arriveAt(writing) - glideTime(RISE) / 2, RISE)) : 0;
  for (const x of ASSESS_X) {
    personMark(x, 360 + rise, { alpha: lead });
    nameText(L("两人各自", "Each judges separately"), x, 300 + rise, { alpha: lead, size: NOTE });
    nameText(L("书面评定", "In writing"), x, 574, { alpha: wr, size: NOTE });
    documentMark(x - 36, 450, 72, 96, { alpha: wr, rows: 3 });
  }
  const o = q * arrive(t, original);
  recordMark(910, 430, 100, 130, { alpha: o, rows: 4 });
  nameText(L("原始记录", "The original records"), 960, 628, { alpha: o, size: NOTE });
  link(902, 496, ASSESS_X[0] + 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
  link(1018, 496, ASSESS_X[1] - 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
  refusedName(L("摘要", "Summaries"), 960, 360, { alpha: q * arrive(t, summaries), size: NOTE });
  const r = q * arrive(t, reconcile);
  link(ASSESS_X[0], 628, ASSESS_X[1], 628, { width: WEIGHT, alpha: r, draw: { t, at: reconcile }, route: "vhv", mid: 670, end: false });
  nameText(L("按证据协调", "Reconcile on evidence"), 960, 706, { alpha: r, size: NOTE });
  refusedName(L("取平均", "Average"), 620, 770, { alpha: q * arrive(t, average), size: NOTE });
  refusedName(L("介于两个评定等级之间的结果", "Half tiers"), 1260, 770, { alpha: q * arrive(t, half), size: NOTE });
}

/* 28.4: the tier (a scale with its reading) seen by three only: the member, the assessors and the decision owner, a
 * way from each; cited with its period, scope and record (must), three tags beside it; never published with a name,
 * placed in a file an Agent reads, or computed automatically, each refused. */
const SEE_X = [700, 960, 1220];
/* 28.4a: the decision owner confirms the tier — the owner, the member told in person, the tier with the records it
 * rests on, and the way on to the next step. This state holds the thought's own words 「决策负责人确认评定等级之后，
 * 要当面告诉本人这个评定等级和所依据的记录，并与本人一起梳理下一步」, which stood over an empty stage before: the cut
 * fell on 「决策」 8.5 s ahead of 28.4's anchor and drew nothing until 「只有本人」 (make-the-december-picture-whole,
 * design decision 3). */
// The state takes the band's middle as a row of marks on two levels: the owner at the left and the member at the right
// of the upper level, the way that tells the member running between them under their names; the tier at the centre of
// the lower level with the records it rests on beside it at its left and the way on to the next step at its right. The
// tier's outline and the way that tells the member stand from the cut, as the structures the thought names, so the
// opening frame carries a lit box across the band (make-the-december-picture-whole, design decision 4): drawn on the
// words alone, the state opened on the owner at x 660 with 4 % of the band lit and its box 300 px left of the middle
// for 2.8 s (thin_runs 1.1 % at 1607.90-1612.23 s, off_centre_mass -304.6 px). The records and the next step arrive on
// their own words, each named as it arrives, so no mark waits for a name.
// The lower level is one row of three cards, the records, the tier and the next step, each of one height with its name
// inside, at one padding and one gap, the row's middle under the middle of the two people: the records stood as a page
// named under it beside two cards of two heights named inside them, at gaps of 71 and 32 px (round-0 review of the
// December edition, F6, 8 December).
const ROW = { y: 604, h: 96, pad: 48, gap: 48, mid: L(982, 990) };
const TELL = {
  // English names both people wider, so the owner stands 78 px further right and the member 62 px further left there: the
  // opening state's lit weight then keeps its centre within the gate's 12 % while the tier is still to come
  // (mass off_centre_mass 1518.75-1521.00 -232.6 px, 2 px past the limit).
  owner: L(502, 580),
  member: L(1462, 1400),
  row: 444,
  names: 372,
  way: 486,
};
function confirmStage(s, t, q) {
  if (q <= 0) return;
  const [confirms, told, together] = ids(s, ["confirms", "told", "together"]),
    at2 = (id, word) => saidAt(s, id, word);
  // The way the owner tells the member stands from the cut, between the two under their names.
  link(TELL.owner, TELL.way, TELL.member, TELL.way, {
    color: P.authority,
    width: WEIGHT,
    alpha: q,
    end: false,
  });
  // The owner and the member, each named on its own words above its mark.
  const o = q * arrive(t, confirms),
    m = q * arrive(t, at2("told", L("本人", "member")));
  personMark(TELL.owner, TELL.row, { color: P.authority, alpha: o });
  nameText(L("决策负责人", "The decision owner"), TELL.owner, TELL.names, { alpha: o });
  // The member's place stands at PLACE from the cut in both editions — under the engine's floor for a firm mark, so it
  // waits for no name, and lit, so the standing way below the names points at a mark at both ends while the member's
  // name waits for its words. In English it also carries the opening's weight to the right of the band (mass
  // off_centre_mass -195.4 px at 1518.75-1520.25 s).
  const place = q * PLACE;
  personMark(TELL.member, TELL.row, { alpha: Math.max(m, place) });
  nameText(L("本人", "The member"), TELL.member, TELL.names, { alpha: m });
  // The tier, the records it rests on and the next step, each card with its name on the words that say it: a frame
  // that stood from the cut waited 0.87 s for its name (the sync audit's seat), so each whole card arrives with its word.
  const cards = [
      [L("所依据的记录", "The records it rests on"), at2("told", L("记录", "records"))],
      [L("评定等级", "The tier"), at2("confirms", L("评定等级", "the tier"))],
      [L("下一步", "The next step"), at2("together", L("下一步", "next step"))],
    ],
    widths = cards.map(([name]) => measure(name, NOTE) + 2 * ROW.pad),
    total = widths.reduce((sum, w) => sum + w, 0) + ROW.gap * (cards.length - 1);
  cards.reduce((x, [name, when], i) => {
    tile(name, x + widths[i] / 2, ROW.y, widths[i], q * arrive(t, when), { edge: P.line, h: ROW.h, set: "confirm" });
    return x + widths[i] + ROW.gap;
  }, ROW.mid - total / 2);
}
function privateStage(s, t, q) {
  if (q <= 0) return;
  const [onlySee, withName, agentFile, auto, cite, ...tags] = ids(s, ["only-see", "with-name", "agent-file", "auto", "cite", "period", "scope", "record"]),
    // The scale and the first who sees it, 本人, enter with the cut on 「只有本人」, the words that name them; the other
    // two keep their words. The cut stood on 「评定等级」 before, 8.5 s ahead of this anchor, and the thought between
    // them stood empty: `confirmStage` now holds those words.
    opening = onlySee,
    lead = q * arrive(t, opening);
  scaleMark(960, 501, 601, 5, { alpha: lead, lit: 2 });
  [
    [L("本人", "The member"), P.ink],
    [L("评定人", "The assessors"), P.ink],
    [L("决策负责人", "The decision owner"), P.authority],
  ].forEach(([v, color], i) => {
    const a = q * (i || en ? later(t, onlySee, 0.25 * i) : arrive(t, opening)),
      x = SEE_X[i];
    personMark(x, 377, { alpha: a, color });
    nameText(v, x, 431, { alpha: a, size: NOTE });
    link(x, 459, 960, 493, { width: WEIGHT, alpha: a, draw: { t, at: i || en ? onlySee + 0.25 * i : opening }, route: "vhv", mid: 476, end: false });
  });
  const c = q * arrive(t, cite);
  force("must", 1016, 515, 26, c);
  nameText(L("引用时，必须连同", "Must be cited with"), 1036, 515, { align: "left", alpha: c, size: NOTE });
  [L("时期", "Its period"), L("范围", "Scope"), L("记录", "Record")].forEach((v, i) => {
    const a = q * arrive(t, tags[i]);
    line(990, 553 + i * 30, 1022, 553 + i * 30, { color: P.line, width: WEIGHT, alpha: a });
    nameText(v, 1036, 553 + i * 30, { align: "left", alpha: a, size: NOTE, set: "tags" });
  });
  // Never published with a name, placed in a file an Agent reads, or computed automatically.
  const n = q * arrive(t, withName),
    f = q * arrive(t, agentFile),
    g = q * arrive(t, auto);
  // The three refusals stand in the order said — left, right, then the centre — each on its own words, 1.4 s apart,
  // so for the first half of 28.4 one refusal stands alone. At 555 and 1365 the left one alone put the stage's mass
  // 107.6 px left of the centre for 1.5 s (mass off_centre_mass 1619.50-1621.00, 8 December: the run is 1.5 s at a
  // 0.25 s step, so it was kept). Chinese sets the row at 700, 960 and 1250; English at 700, 1015 and 1300, because
  // its longer names would meet: at 960 "Published with a name" reaches x 806 with its cross at 844, inside
  // "Computed automatically"'s box on the row's baseline (the frame audit read that collision at 1532.1 s on
  // 8 December), and at 1000 that name's ink still stood 1.1 px inside the cross (touching_marks, 15:03). A name of
  // NOTE size is 272 px wide and stands at x minus 21, so at 1015 its ink starts at 858, 14 px clear of the cross, and
  // the right name at 1220, 37 px clear of the centre one's. The left refusal stays at 700 in both, so the run
  // measured above does not move.
  const leftRefusal = 700,
    middleRefusal = L(960, 1015),
    rightRefusal = L(1250, 1300);
  box(leftRefusal - 55, 655, 110, 60, { stroke: P.ink, width: WEIGHT, alpha: n, radius: 4 });
  line(leftRefusal - 37, 675, leftRefusal + 37, 675, { color: P.ink, width: WEIGHT, alpha: n });
  line(leftRefusal - 37, 695, leftRefusal + 11, 695, { color: P.ink, width: WEIGHT, alpha: n });
  refusedName(L("连同姓名公布", "Published with a name"), leftRefusal, 755, { alpha: n, size: NOTE });
  documentMark(L(1220, 1270), L(636, 614), 52, 64, { alpha: f, rows: 2 });
  agentMark(L(1290, 1340), L(676, 654), { alpha: f, size: 0.55 });
  refusedName(L("放进智能体读取的文件", ["Placed in a file", "an Agent reads"]), rightRefusal, L(755, 739), { alpha: f, size: NOTE });
  gearMark(middleRefusal, 685, 24, { alpha: g, turn: turning(t, auto) });
  // The gear's name stays on the row's baseline: a row lower in English moved the stage's lit box 27.5 px down, and
  // the vertical gate read 73.9 px off y 510 for 4.7 s (off_balance and off_centre_vertical on 28.5-28.6,
  // 8 December), where the box stood 46.5 px off before.
  refusedName(L("自动计算", "Computed automatically"), middleRefusal, 755, { alpha: g, size: NOTE });
}

/* 28.5: an anomaly in a metric (a rust point standing off its line, the line named) must be investigated through cases
 * and mechanisms (a way from the anomaly to a page and a gear, under a must bar), and its way down to being equated
 * directly with individual performance is refused. The stage draws the anomaly and its investigation (v10.1.3, the
 * owner's D-74, 「画面要跟着改的」 row 8: 「这一幕只画指标的异常和它的调查」; the score's ruler and the two rows over it went
 * with their words). Every mark arrives with its words. */
function scoreStage(s, t, q) {
  if (q <= 0) return;
  const [anomaly, equated] = ids(s, ["anomaly", "equated"]);
  // The metric's line 900 px wide across the middle, named at its right end under it; the anomaly a rust point standing
  // off it on a rust stem, named above it, as the full film draws an anomaly (p28/score.js), 200 px left of the middle,
  // so that its investigation stands at its right and its refused way under it: the readers of the 85ea26e9 previews
  // (27 November) found the investigation, the thought's main clause, undrawn and the stage still for 3.3 s while it
  // was said. The investigation as 24.8 draws "must be checked": a must bar and its words over a row of marks, a page
  // for the cases and a gear for the mechanisms, each on its word; in Chinese the must words hold both, so the marks
  // are not named again; in English each is named under it.
  const Y = 560,
    AX = 760,
    a = q * arrive(t, anomaly),
    e = q * arrive(t, equated),
    // The line's name enters on its own words: in English at "metric", in Chinese at the start of the clause 「异常」
    // is said in, whose first word is 「指标」 (the engine's clauseStart). At the anchor it stood 0.01 s past the sync
    // rule's 0.5 s (the sync audit's finding of 27 November, 「指标」 legible at 867.43 s over words ending 866.92 s).
    mt = q * arrive(t, en ? saidAt(s, "anomaly", "metric") : clauseStart(anomaly)),
    m = q * arrive(t, saidAt(s, "anomaly", L("必须", "must"))),
    c = q * arrive(t, saidAt(s, "anomaly", L("案例", "cases"))),
    gAt = saidAt(s, "anomaly", L("机制", "mechanisms")),
    g = q * arrive(t, gAt);
  // The line enters with its name, so the stage opens lit on the cut (in English, which cuts in on "An anomaly", with the
  // anomaly).
  line(510, Y, 1410, Y, { color: P.line, width: WEIGHT, alpha: en ? a : mt });
  // Ticked at both ends, as a scale's are: with the line and its name the opening holds four firm marks (the frame audit counts paints above 25%; two read thin at 867.10-867.23 s while the anomaly arrives).
  for (const x of [510, 1410]) line(x, Y - 10, x, Y + 10, { color: P.line, width: WEIGHT, alpha: en ? a : mt });
  nameText(L("指标", "A metric"), 1410, Y + 36, { align: "right", alpha: mt, size: NOTE });
  line(AX, Y - 4, AX, Y - 106, { color: P.unknown, width: WEIGHT, alpha: a });
  dot(AX, Y - 120, 14, { color: P.unknown, alpha: a });
  // On the must words' row (380), 8 px higher than before, so the two names share one baseline.
  nameText(L("异常", "An anomaly"), AX, Y - 180, { alpha: a, size: NOTE });
  const iy = Y - 120,
    page = 1000,
    gear = 1150,
    mid = (page - 22 + gear + 26) / 2,
    must = L("必须借助案例和机制调查", "Must be investigated");
  link(AX + 18, iy, page - 30, iy, { width: WEIGHT, alpha: m, draw: { t, at: saidAt(s, "anomaly", L("必须", "must")) } });
  force("must", mid - measure(must, NOTE) / 2 - 24, iy - 60, 30, m);
  nameText(must, mid, iy - 60, { alpha: m, size: NOTE });
  documentMark(page - 22, iy - 28, 44, 56, { alpha: c, rows: 3 });
  // The gear turns an eighth of a turn at the film's gear pace, from a tooth on the way's line to the next tooth on it, so
  // it rests with a tooth pointing along the way and the way's dot meeting its tip square, as the first way's dot meets
  // the page; no other tooth passes the line while the dot stands (the 035h readers, 28 November: at rest a tip lay on
  // the dot's upper right in Chinese and the dot sat in a notch in English, and teeth slid by it while it turned).
  gearMark(gear, iy, 26, { alpha: g, turn: turning(t, gAt, { from: Math.PI / 8, by: Math.PI / 4 }) });
  // The gear stood apart from the page, though the sheet draws a page and a gear from the anomaly: a short way joins them
  // on the word that names the gear (item 3, 27 November). Its dot (6.5 px) ends 41 px from the gear's centre: every
  // tooth lies within 34.38 px of it (tip 26 x 1.32, half the 4 px stroke beside it), so no tooth enters the dot at any
  // angle and a tooth on the line meets it within 0.2 px.
  link(page + 30, iy, gear - 41, iy, { width: WEIGHT, alpha: g, draw: { t, at: gAt } });
  if (en)
    [["Cases", page, c], ["Mechanisms", gear, g]].forEach(([v, x, w]) => nameText(v, x, iy + 60, { alpha: w, size: NOTE, set: "investigation" }));
  link(AX, Y + 8, AX, Y + 100, { width: WEIGHT, alpha: e, draw: { t, at: equated } });
  refusedName(L("直接等同于个人表现", "Equated directly with individual performance"), AX, Y + 130, { alpha: e, size: NOTE });
}

/* 28.6: promotion: periods on a time line, the last two consecutive at S or A (one bracket over both); the member
 * already carrying one of the next grade's responsibilities in actual work (a turning gear, the next grade's gold
 * edge); then the step up from the member's grade to the next, a gold way (the promotion is a decision). */
// The periods 60 px left of the first pass's and the time line running on past the last (time goes on), so the line
// is centred and the two S-or-A periods stand near the middle; the steps under them, the member's at the left of the
// middle, the next grade's up and to the right; each name set narrow enough that every state stands within rule 3.
const PERIODS = [630, 810, 990, 1170];
function promoteStage(s, t, q) {
  if (q <= 0) return;
  // The stage 30 px higher since the English audit of 9 December: its thought's picture stood 81 px below y 500 (the
  // engine's 77.76 px limit) and its finished state 71 px below y 510 for 3 s (the reviewers' 50 px). The marks keep
  // their places among themselves; the whole stage is composed 30 px up in English and 46 in Chinese, whose own
  // finished state stood 65 px low in the whole check of 9 December.
  ctx.save();
  ctx.translate(0, L(-14, -30));
  const [consecutive, sOrA, actual, carrying, promoted] = ids(s, ["consecutive", "s-or-a", "actual", "carrying", "promoted"]);
  const lineAt = consecutive,
    c0 = q * arrive(t, lineAt),
    c = q * arrive(t, consecutive),
    mid = (PERIODS[1] + PERIODS[3]) / 2;
  line(PERIODS[0] - 20, 500, 1310, 500, { color: P.line, width: WEIGHT, alpha: c0 });
  for (const x of PERIODS) line(x, 484, x, 516, { color: P.ink, width: WEIGHT, alpha: c0 });
  line(PERIODS[1] + 10, 540, PERIODS[3] - 10, 540, { color: P.ink, width: WEIGHT, alpha: c });
  nameText(L("连续至少两个时期", "In at least two consecutive periods"), mid, 574, { alpha: c, size: NOTE });
  // The two periods' tiers join on 「S 或 A」 / "S or A", their own words; the clause's name stands from its first words
  // (035t: on those, the tiers stood at half ink 0.97 s, in English 0.35 s, before their words). In English the boxes
  // enter with the clause, on "reaching", 0.4 s before their letters: entered with the letters, they left the promotion
  // step alone at the right, +150 px (cells) for 1.5 s, which rule 3 refuses (823.25-824.75 s). In Chinese the letters
  // come 1.0 s after the clause's first words, and the boxes enter with them.
  const sa = q * arrive(t, sOrA),
    tier = q * arrive(t, saidAt(s, "s-or-a", L("S 或 A", "S or A")));
  for (const x of [(PERIODS[1] + PERIODS[2]) / 2, (PERIODS[2] + PERIODS[3]) / 2]) {
    box(x - 70, 412, 140, 62, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: L(tier, sa), radius: 8 });
    nameText(L("S 或 A", "S or A"), x, 443, { alpha: tier, set: "periods" });
  }
  nameText(L("在本职级评定为 S 或 A", "Reaching S or A at their grade"), mid, 376, { alpha: sa, size: NOTE });
  // Below, the member's step with the next grade's responsibility carried in actual work (a turning gear); the next
  // grade's step over it, up and to the right, and the gold way up as the promotion is said.
  const r = q * arrive(t, carrying),
    a = q * arrive(t, actual),
    pr = q * arrive(t, promoted),
    // In Chinese the steps stand 40 px further right (second pass of 27 November), so 「承担上一职级的一项责任」 stands on
    // one line (270 px; no break of it keeps the wrapping rule) and the stage within 50 px of x 960.
    dx = L(40, 0);
  line(800 + dx, 742, 1000 + dx, 742, { color: P.ink, width: WEIGHT, alpha: r });
  gearMark(900 + dx, 702, 22, { alpha: r, turn: turning(t, carrying) });
  // Its two lines join on their own words since the English audit of 9 December: set whole on `carrying`, "of the next
  // grade" stood legible 2.0 s before "of" (the sync audit's lead is 1.5 s). The second line joins on the first "of"
  // after `carrying`, which begins it.
  const ofAt = en ? (s.words.find((w) => w.text === "of" && w.start >= carrying)?.start ?? carrying + 1.5) : carrying;
  builtLabel(
    t,
    L("承担上一职级的一项责任", ["Carrying a responsibility", "of the next grade"]),
    en ? [carrying, ofAt] : [carrying],
    776 + dx,
    702,
    { align: "right", alpha: q, size: NOTE },
  );
  nameText(L("在实际工作中", "In actual work"), 776 + dx, L(652, 636), { align: "right", alpha: a, size: NOTE, color: P.muted });
  // The exception, since the round-1 sheet said in 28.7: leading a team below senior does not count. Muted, on its
  // words. In Chinese, one line of fourteen characters, it stands on the gear's row at the right of the gold way, across
  // the turning gear from the responsibility it limits: under that name it held the finished stage 68.5 px left and
  // 54 px low for 3.7 s (the Chinese stretch's audit on the new narration, 9 December). In English, in two lines broken
  // at the phrase, under the responsibility carried.
  nameText(L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]), L(1035, 776) + dx, L(702, 770), {
    align: L("left", "right"),
    alpha: q * arrive(t, at(s, "except")),
    size: NOTE,
    color: P.muted,
  });
  line(1020 + dx, 652, 1220 + dx, 652, { color: P.ink, width: WEIGHT, alpha: pr });
  nameText(L("晋升", "May be promoted"), 1120 + dx, 624, { alpha: pr });
  link(1010 + dx, 742, 1010 + dx, 652, { color: P.authority, width: WEIGHT, alpha: pr, draw: { t, at: promoted } });
  ctx.restore();
}

/* 28.7: entering senior or expert needs further evidence: the eight steps of 26.9, two of them, senior and expert, named
 * and lit, each with a blue record beside it. The steps give way at 「交给别人」 to 28.8's two states. */
// The steps span the safe width (470 to 1450), so 28.7's picture fills half of it and its records stand at its ends.
const STEP_X = [...Array(8)].map((_, k) => 470 + k * 140);
function seniorStage(s, t, q) {
  if (q <= 0) return;
  const [senior, expert, further] = ids(s, ["senior", "expert", "further"]),
    lead = q * arrive(t, Math.min(senior, expert));
  const lit = [4, 6],
    named = [q * arrive(t, senior), q * arrive(t, expert)];
  gradeSteps(STEP_X, 640, 30, 80, { shown: STEP_X.map(() => lead), colors: STEP_X.map(() => P.ink) });
  lit.forEach((k, i) => {
    nameText(L(["高级", "专家"][i], ["Senior", "Expert"][i]), STEP_X[k], 680, { alpha: named[i], set: "steps" });
    // Both records are named by the picture's own words 「另有证据要求」 / "Requires further evidence", not by the
    // narration's, and both arrive on 28.8's 「还要有…工作」; they arrive together, as a stagger of 0.2 s left the
    // second under a third of its ink when 28.8's cut took the stage off (review finding 12).
    recordMark(STEP_X[k] - 24, 640 - k * 30 - 160, 48, 60, { alpha: q * arrive(t, further), rows: 2 });
  });
  nameText(L("另有证据要求", "Requires further evidence"), 960, 276, { alpha: q * arrive(t, further), color: P.evidence });
}

/* 28.8 is two states, each on the clause that names it.
 * 1. 「交给别人后依然可用的工作」 and its two examples, one list under the group's name, as the narration sets them side by
 *    side: the work, two pages under the name, its trunk down to a bar that reaches both examples; on 「别人已经采用的
 *    方法」 another person with the method they took up, at the left; on 「本人不在时仍然有效的标准」 the standard as a
 *    record beside a dashed frame where the member would stand (the film's mark for something absent), at the right.
 *    Each example comes with its words and both stand whole to the cut, a list declared as such. The examples stood as
 *    two stages, the second cut in on 「本人不在时」 and standing alone, so the group and the first example never stood
 *    with the second (round 1 of the December edition's review, F2).
 * 2. 「不与人分享所知的人」：the member with the record they keep, and beside them a dashed frame for the evidence they
 *    cannot show; it cuts in on its own clause, so the list leaves whole. */
const HELD = {
  name: 296,
  pages: [888, 336, 72, 112],
  bar: 500,
  // In English the bar starts 40 px further right, so the first example's wide name does not hold the box 94 px left
  // for 1.7 s before the second comes (off_centre_builds, the stretch's audit of 9 December).
  cols: L([680, 1240], [720, 1240]),
  hang: 536,
  names: 652,
};
function heldStage(s, t, q) {
  if (q <= 0) return;
  const [further, adopted, holds] = ids(s, ["further", "adopted", "holds"]),
    a = q * arrive(t, further);
  // The group: its name over the work, two pages touching, and the work's trunk down to the bar both examples hang from.
  nameText(L("交给别人后依然可用的工作", "Work that holds in others' hands"), 960, HELD.name, { alpha: a });
  const [px, py, pw, ph] = HELD.pages;
  [px, px + pw].forEach((x) => documentMark(x, py, pw, ph, { alpha: a, rows: 3 }));
  link(960, py + ph + 4, 960, HELD.bar, { width: WEIGHT, alpha: a, draw: { t, at: further }, end: false });
  line(HELD.cols[0], HELD.bar, HELD.cols[1], HELD.bar, { color: P.line, width: WEIGHT, alpha: a });
  // The two examples, each hung from the bar on its own words.
  const [left, right] = HELD.cols,
    m = q * arrive(t, adopted),
    h = q * arrive(t, holds);
  link(left, HELD.bar, left, HELD.hang, { width: WEIGHT, alpha: m, draw: { t, at: adopted }, end: false });
  documentMark(left - 66, 556, 48, 64, { alpha: m, rows: 2 });
  personMark(left + 30, 594, { alpha: m });
  link(right, HELD.bar, right, HELD.hang, { width: WEIGHT, alpha: h, draw: { t, at: holds }, end: false });
  recordMark(right - 62, 548, 52, 80, { alpha: h, rows: 3 });
  box(right + 10, 548, 52, 80, { stroke: P.unknown, width: WEIGHT, alpha: h, radius: 6, dash: [10, 8] });
  [
    [L("别人已经采用的方法", "A method another person adopted"), left, m],
    [L("本人不在时仍然有效的标准", ["A standard that holds", "without the member there"]), right, h],
  ].forEach(([v, x, alpha]) => nameText(v, x, HELD.names, { alpha, size: NOTE, valign: "top", set: "held" }));
}

// In Chinese the evidence's name is shorter than its English counterpart, so once the dashed frame arrives the state's lit
// centre falls right of the band's middle there; the frame and its name stand 100 px further left in Chinese, while the
// member and the record they keep hold the places that keep the earlier state centred.
const KEEP = { person: [812, 620], record: [962, 520, 116, 150], none: [1202, 300, 116, 220], name: 702, absent: 596 };
const KEEP_DX = en ? 0 : -100;
function keepStage(s, t, q) {
  if (q <= 0) return;
  const [keeps, noProof] = ids(s, ["keeps", "no-proof"]),
    a = q * arrive(t, keeps);
  personMark(KEEP.person[0], KEEP.person[1], { alpha: a });
  const [rx, ry, rw, rh] = KEEP.record;
  recordMark(rx, ry, rw, rh, { alpha: a, rows: 2 });
  nameText(L("不与人分享所知的人", "A member who keeps what they know"), KEEP.person[0], KEEP.name, {
    alpha: a,
    size: NOTE,
    valign: "top",
  });
  const b = q * arrive(t, noProof),
    [nx, ny, nw, nh] = KEEP.none;
  // The evidence they cannot show: a dashed frame where it would stand.
  box(nx + KEEP_DX, ny, nw, nh, { stroke: P.unknown, width: WEIGHT, alpha: b, radius: 6, dash: [10, 8] });
  // The name is the narration's own 「无法提供这样的证据」, laid in two lines in Chinese so that it clears the record
  // the member keeps; wholeOf joins them back to the same characters in the same order.
  const absent = en ? "Cannot show this evidence" : ["无法提供", "这样的证据"];
  nameText(absent, nx + nw / 2 + KEEP_DX, KEEP.absent, {
    alpha: b,
    size: NOTE,
    valign: "top",
  });
}
/* The four lists in two rows of two, in the order said, on one trunk from the page's tile, as chapter 8 sets its
 * delivery page's lists (f22/c.js): each row stands centred as it is said (the third pass: in one row from the left,
 * the first two pages leaned left for over two seconds). */
const COL_X = [770, 1150],
  ROW_TOP = [392, 628],
  PAGE = { w: 90, h: 128 },
  TRUNK = { x: 960, bar: 368, low: ROW_TOP[1] + PAGE.h / 2 },
  at4 = (i) => [COL_X[i % 2], ROW_TOP[Math.floor(i / 2)]],
  ROWS = [5, 8, 5, 0];
function pagesStage(s, t, q) {
  if (q <= 0) return;
  const [steps, ...lists] = ids(s, ["steps", "grade-reqs", "five-tiers", "hiring"]),
    [guidelines] = ids(s, ["in-guidelines"]),
    // The page, its trunk and its bar come with the stage, on the first of the words that point to the pages: in
    // Chinese the first list's, 「评定的步骤」, and in English "The grades page", the page itself, which opens the
    // thought (round 1 of the December edition's review, EN-11: the cut on "steps" held 28.8's names over those words
    // for 1.3 s).
    open = Math.min(steps, guidelines),
    p = q * arrive(t, open);
  tile(L("职级、评定等级与成长", "Grades, Tiers, and Growth"), 960, 300, 384, p, { edge: P.authority, h: 72, set: "pages" });
  link(TRUNK.x, 338, TRUNK.x, TRUNK.bar, { width: WEIGHT, alpha: p, draw: { t, at: open }, end: false });
  line(COL_X[0], TRUNK.bar, COL_X[1], TRUNK.bar, { color: P.line, width: WEIGHT, alpha: p });
  line(TRUNK.x, TRUNK.bar, TRUNK.x, TRUNK.low, { color: P.line, width: WEIGHT, alpha: p });
  const names = L(
    [["评定的步骤"], ["各职级的要求"], ["五个评定等级的定义"], ["招聘的标准"]],
    [["The steps of assessment"], ["Each grade’s requirements"], ["The five tiers"], ["The hiring bar"]],
  );
  [steps, ...lists].forEach((when, i) => {
    const a = q * arrive(t, when),
      [cx, y] = at4(i),
      x = cx - PAGE.w / 2;
    // The first row hangs from the bar, the second branches from the trunk to each page's inner side.
    if (i < 2) line(cx, TRUNK.bar, cx, y - 4, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
    else line(TRUNK.x, TRUNK.low, i % 2 ? x - 4 : x + PAGE.w + 4, TRUNK.low, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
    documentMark(x, y, PAGE.w, PAGE.h, { alpha: a, rows: ROWS[i] ? 0 : 3 });
    for (let k = 0; k < ROWS[i]; k++) {
      const ry = y + 26 + (k * 82) / ROWS[i];
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    const whole = names[i].join(L("", " ")),
      step = labelSize(NOTE) * 1.3;
    names[i].forEach((v, k) => text(v, cx, y + PAGE.h + 36 + k * step, NOTE, { align: "center", alpha: a, whole, set: "lists" }));
    // A beat on each page, on the words that say it is in the guidelines, or, where those words come first, as in
    // English since the round-0 sheet, once the page has arrived (reader 3 of that sheet, n10).
    beats(t, cx, y + PAGE.h / 2, 70, [Math.max(guidelines, arriveAt(when) + 0.4)], { alpha: a });
  });
}

scenes["28"] = function (s, t) {
  const cut = (...v) => Math.min(...v.map((id) => at(s, id)));
  // 28.4 is two states, each cut on the words that name its first mark: the confirmation on 「要当面告诉本人」 and
  // who sees the tier on 「只有本人」 (design decision 3). The second pass keeps its own cut, so the first state's
  // words get a picture instead of standing still into it.
  const confirmCut = cut("confirms"),
    seeCut = cut("only-see");
  // In Chinese the score stage cuts in on the clause 「指标出现异常」 whose first word 「指标」 names its first mark, the
  // metric's line: cut in on the anomaly's anchor, which follows that word, the name stood 0.75 s after its words (the
  // sync audit of 27 November, 867.43 s over words ending 866.92 s). The cut stands 0.4 s after that word, when the line
  // and its name are nearly whole; at 0.18 s they were still faint and the frame read thin during speech
  // (866.87-867.23 s). English opens on "An anomaly", its own first mark.
  const anomalyCut = en ? cut("anomaly") : Math.min(cut("anomaly"), clauseStart(at(s, "anomaly")) + 0.22);
  const cuts = [
    cut("owner"),
    cut("separately"),
    confirmCut,
    seeCut,
    anomalyCut,
    cut("consecutive", "promoted", "s-or-a"),
    cut("senior"),
    // 28.8 is two states, each cut on the clause that names its first mark: the group with its two examples, and the
    // member who keeps what they know.
    cut("further"),
    cut("keeps"),
    // The pages' stage cuts in on the first words that point to them (pagesStage): in English "The grades page".
    cut("steps", "in-guidelines"),
  ];
  const stages = [
    publishStage,
    chooseStage,
    judgeStage,
    confirmStage,
    privateStage,
    scoreStage,
    promoteStage,
    seniorStage,
    heldStage,
    keepStage,
    pagesStage,
  ];
  stages.forEach((stage, i) => stage(s, t, (i ? stageIn(t, cuts[i - 1]) : 1) * (i < cuts.length ? stageOut(t, cuts[i]) : 1)));
};
