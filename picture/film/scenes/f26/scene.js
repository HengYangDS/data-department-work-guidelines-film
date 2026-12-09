/* 26 three judgments (grow.md:15-24, 26-39, 57-71 at DDWG v10.0.3). At the period's end the researcher's work is
 * assessed (an extension, derivation-2026-11-23.md:243). The department judges one piece of work apart from a member's
 * competence and performance over a period, each by its own standard: a work score (one piece of work's delivery
 * risk), a tier (one period's work, at the member's own grade) and a grade (the responsibility the member has shown
 * they can reliably carry), three scales. All three rest only on the work the member did. Evidence runs one way, and
 * two shortcuts are refused. A grade grants no authority. Eight grades in four bands. Work done with Agents counts as
 * the member's on three conditions. Every change stands on an anchor of the script; no stage has a frame (D-69). */

import {
  PLACE,
  WEIGHT,
  agentMark,
  arrive,
  balanceMark,
  boundaryFrame,
  builtLabel,
  documentMark,
  extensionTag,
  gearMark,
  later,
  opens,
  personMark,
  pileMark,
  recordMark,
  saidAt,
  sealMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { flowDot, loopPhase } from "../../drawing/flows.js";
import { ctx } from "../../canvas.js";
import { along, dot, lengthOf, line, measure, path, stroke } from "../../drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { growName } from "../../naming/parts.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import {
  ahead,
  early,
  flowingSince,
  gradeSteps,
  periodTicks,
  scaleMark,
  scalesMark,
  turning,
} from "./marks.js";

/* Each member's time: the start of its words. */
const ids = (s, names) => names.map((v) => at(s, v));
/* In English, when "over a period" is said, inside the member's words. */
const overAPeriod = (s) => partTimes(s, "member-period", ["A member’s competence and performance", "over a period"])[1];

/* 26.1: the period on a time line, the researcher and the work he did in it, and at the period's end the assessment, a
 * balance (a judgment). The assessment of this researcher's period is the film's own (derivation-2026-11-23.md:243):
 * one tag on it. The chapter's first stage stands whole on the chapter's first word; every mark arrives with its name. */
const PERIOD = { y: 600, from: 660, to: 1180 };
function periodStage(s, t, q) {
  if (q <= 0) return;
  const [period, researcher, assessed] = ids(s, ["period", "researcher", "assessed"]),
    lead = q * Math.max(opens(t, s), arrive(t, period));
  illustrative(lead);
  line(420, PERIOD.y, 1500, PERIOD.y, { color: P.line, width: WEIGHT, alpha: lead });
  periodTicks(PERIOD.from, PERIOD.to, PERIOD.y, { alpha: lead });
  nameText(L("这一时期", "The period"), (PERIOD.from + PERIOD.to) / 2, 648, { alpha: lead });
  const r = q * arrive(t, researcher);
  personMark(560, 430, { alpha: r });
  nameText(L("研究员", "The researcher"), 560, 498, { alpha: r });
  [790, 860, 930, 1000].forEach((x) => documentMark(x - 24, 520, 48, 60, { alpha: r, rows: 2 }));
  nameText(L("研究员的工作", "The researcher’s work"), 895, 482, { alpha: r });
  // The assessment at the period's end.
  const a = q * arrive(t, assessed);
  link(PERIOD.to, PERIOD.y - 22, 1290, 450, { width: WEIGHT, alpha: a, draw: { t, at: assessed }, route: "vh", end: false });
  balanceMark(1340, 450, { alpha: a });
  nameText(L("接受评定", "Assessed"), 1340, 520, { alpha: a });
  extensionTag(1460, 370, a);
}

/* 26.2: why the grades and tiers exist. A grade's eight levels and a tier's five stand as two tall scales, each named
 * under it on its own words, the aim 「帮助每位成员成长」 over them on the words that say it, and a dot running up each on
 * the voice's clock so the stage is never still. */
const GROW = { grade: 700, tier: 1220, top: 296, bottom: 708, names: 752 };
function growthStage(s, t, q) {
  if (q <= 0) return;
  const [tierHelp] = ids(s, ["tier-help"]),
    lead = q * arrive(t, tierHelp),
    growAt = saidAt(s, "tier-help", L("成长", "grow"));
  scaleMark(GROW.grade, GROW.top, GROW.bottom, 8, { alpha: lead, tick: 14 });
  scaleMark(GROW.tier, GROW.top, GROW.bottom, 5, { alpha: lead, tick: 18 });
  nameText(L("职级", "A grade"), GROW.grade, GROW.names, { alpha: lead, size: NOTE });
  nameText(L("评定等级", "A tier"), GROW.tier, GROW.names, { alpha: lead, size: NOTE });
  const span = GROW.bottom - GROW.top;
  [GROW.grade, GROW.tier].forEach((x, i) => {
    const qf = loopPhase(flowingSince(t, tierHelp) + i * 0.4, span);
    if (qf !== null) flowDot(x, GROW.bottom - qf * span, 6, qf, { color: P.evidence, alpha: lead }, span);
  });
  nameText(L("帮助每位成员成长", "They help each member grow"), 960, 244, { alpha: q * arrive(t, growAt) });
}

/* 26.3 and 26.4: growth is the reach of what others can rely on, and it widens through three things — a delivered
 * result, methods and mechanisms that hold without the member, and more people. The reach is three arcs that widen
 * from one point, the member's work, the whole named over them on 「能够依靠其工作的范围」. On those words the three
 * arcs draw on from their crowns outwards, the inner first, so the reach widens as the voice says it does: the outer
 * arc, the reach those words name, in full ink under its name, the two inside it at PLACE, under the floor of a firm
 * mark, so neither waits for a name (at PLACE all three left 26.3 empty during its speech; in full ink the inner two
 * waited for theirs). Each inner arc comes to full ink on its own words; each arc is named under its crown on its own
 * words, inner to outer in the voice's order, and from its name a dot runs along it on the voice's
 * clock, so the stage is never still. Each arc draws both ways from its crown, so the stage keeps its weight on x 960
 * as it builds. The round-0 review of the December edition found three identical scales here and nothing widening
 * though the voice says 「扩大……范围」 (F5, 8 December). */
// The whole's name stands over the outer crown and the point under the inner one, so 26.3's firm marks and names, the
// two of them alone, are balanced on the content centre (with the point's name under it, the preview refused 26.3 at
// 17 % of the height off). Each arc's name stands 34 px under its crown, 21 px clear of the stroke and more than 60 px
// over the crown inside it; the inner arc is 250 px wide each way so its name keeps 31 px from it at either side.
const REACH = { x: 960, base: 670, rx: [250, 440, 630], ry: [120, 230, 340], drop: 34, whole: 290 };
const ARC_STEPS = 48;
/* One run of reach i from its crown to its left end (`side` 1) or its right end (`side` −1). */
const reachRun = (i, side) =>
  Array.from({ length: ARC_STEPS + 1 }, (_, k) => {
    const a = Math.PI / 2 + (side * Math.PI * k) / (2 * ARC_STEPS);
    return [REACH.x + REACH.rx[i] * Math.cos(a), REACH.base - REACH.ry[i] * Math.sin(a)];
  });
/* Reach i from its left end over its crown to its right end: the way its dot runs. */
const reachWay = (i) => [...reachRun(i, 1).reverse(), ...reachRun(i, -1).slice(1)];
function reachStage(s, t, q) {
  if (q <= 0) return;
  const [reach] = ids(s, ["reach"]),
    lead = q * arrive(t, reach);
  // The point the reach widens from stands at PLACE: it is named by no words of its own.
  dot(REACH.x, REACH.base, 7, { color: P.ink, alpha: lead * PLACE });
  nameText(L("能够依靠其工作的范围", "The reach of work others can rely on"), REACH.x, REACH.whole, {
    alpha: lead,
    size: NOTE,
    color: P.muted,
  });
  [
    ["delivery", L("交付：可以依靠的结果", "Delivery")],
    ["methods", L("方法和机制：本人不在也能依靠", "Methods")],
    ["growing", L("培养别人：更多可依靠的人", "More people")],
  ].forEach(([id, name], i) => {
    const said = at(s, id),
      named = q * arrive(t, said),
      outer = i === REACH.rx.length - 1,
      draw = { t, at: reach + 0.3 * i };
    [1, -1].forEach((side) =>
      path(reachRun(i, side), { color: P.ink, width: WEIGHT, alpha: Math.max(q * (outer ? 1 : PLACE), named), draw }),
    );
    // The middle arc's name, fourteen characters since the round-1 sheet's label sweep, stands 12 px lower: at the
    // common drop its ends reached the arc's stroke and the dot running on it (the Chinese stretch's audit on the new
    // narration, 9 December). The other two keep the common drop.
    const drop = REACH.drop + (i === 1 && !en ? 12 : 0);
    nameText(name, REACH.x, REACH.base - REACH.ry[i] + drop, { alpha: named, size: NOTE });
    const way = reachWay(i),
      length = lengthOf(way),
      qf = loopPhase(flowingSince(t, said), length);
    if (qf !== null) {
      const [x, y] = along(way, qf).point;
      flowDot(x, y, 6, qf, { color: P.evidence, alpha: named }, length);
    }
  });
}

/* 26.5: the three add up to one question — who can now rely on what this member did. The question stands over the
 * middle on the words that ask it, with the member and the work under it, and a way between them whose dots run on the
 * voice's clock. */
function askStage(s, t, q) {
  if (q <= 0) return;
  const [sameQuestion, whoRelies] = ids(s, ["same-question", "who-relies"]),
    lead = q * arrive(t, sameQuestion);
  nameText(L("同一个问题", "One question"), 960, 330, { alpha: lead, size: NOTE, color: P.muted });
  nameText(L("现在谁能依靠这位成员做过的事", ["who can now rely on what the member did"]), 960, 404, {
    alpha: q * arrive(t, whoRelies),
  });
  const m = q * arrive(t, whoRelies);
  personMark(760, 596, { alpha: m });
  nameText(L("这位成员", "This member"), 760, 668, { alpha: m, size: NOTE });
  pileMark(1010, 570, 104, 74, 3, { alpha: m });
  if (!en) nameText(L("做过的事", "what they did"), 1062, 668, { alpha: m, size: NOTE, color: P.muted });
  link(796, 560, 1010, 604, { width: WEIGHT, alpha: lead, flowing: flowingSince(t, sameQuestion) });
}

/* 26.2 to 26.4: the department judges (a balance) one piece of work (a page) and a member over a period (a person over
 * a period) apart (a divider between them), each by its own standard (a stem under each); the work score under the
 * piece of work, the tier and the grade under the member's period, each a scale (grow.md:28-32: 1 to 5, five tiers,
 * eight grades, as ticks, unnamed), each arriving with its name and what it judges under it. */
// (English stands the member's side 5 px left and the work 15 px left: its name is one line, 560 px wide.)
// Second pass of 27 November: in English the tier and the grade stand 321 px apart, the member's stem near their middle,
// so the grade's words stand in the setting that keeps the wrapping rule (two lines, 366 px) 1.75 em and more from the
// tier's in their row, and the member's side 10 px further left, so the member's state and the finished stage stand
// within 50 px of x 960 (the grade 6 px further right put the finished stage 51.4 px off).
// In English "At the member’s own grade" stands on one line (304 px; no two-line setting keeps the wrapping rule
// inside no phrase), 60 px from the divider and 63 px from the grade's words in its row (the 035j reader: at 42 and
// 50 px the row read across): the tier 75 px further left (1065 to 990), the divider 63 px (840 to 777), and the member
// 17 px right (1233 to 1250), which keeps the opening's mass at -83 px (at 1233, -94 px). The department's balance and
// its name stand 26 px higher, so the balance is more than 80 px from 26.5's first mark (at 300 it stood 70 px from
// it, the motion audit's jump); with the divider between 819 and 830 its line stood 42 to 44 px from 26.2's strokes.
// In English the member stands over the middle of its scales' bar (1188), so its stem meets the bar's middle (at 1250
// it met it 62 px right, a lopsided T: the 035l brief). Its name stands in two parts, "over a period" joining on its
// own words; the first, "A member’s competence and performance", enters with the member as "separately from a
// member's" is said, whole 0.15 s before "a member's" (it stood whole 1.08 s before them, on "one piece of work": the
// English reading of the 035o preview, finding 1), and the stage cuts in on "judges", so the department and the piece
// of work, standing alone on the left (box -280 to -304 px, mass to -285 px), do so for under rule 3's 1.5 s: with
// the cut on "The department" they stood from 631.0 s, and with the member on "a member's" itself the mass held its
// seventh sample over 90 px (to 633.0 s). The work's risk note joins line by line
// on its words, "delivery risk" on "delivery", so the work's side does not weigh left alone for long (whole on "one",
// -90 px for 1.5 s). The grade and the tier keep their places: the grade's words (366 px, two lines) keep the finished
// stage within 50 px of x 960 (+48 px), and a bar centred on 1250 put it +80 px off.
// The three scales stand in two groups, the work's left of the divider and the member's two right of it, so their
// pitch is uneven (425 and 396 px); at 992 the names' gaps agreed within 4 px (307.7, 309.1), the frame audit's
// uneven_pitch, as if the names had been spaced and not the scales.
const COL = { work: L(560, 565), divider: L(840, 777), member: L(1260, 1188), tier: L(1120, 990), grade: L(1400, 1386) },
  RULER = { top: 590, bottom: 690 };
function scalesStage(s, t, q) {
  if (q <= 0) return;
  const [department, piece, memberPeriod, apart, standard, score, risk, tier, ownGrade, periodWork, grade, carry] =
      ids(s, [
        "department",
        "piece",
        "member-period",
        "apart",
        "standard",
        "score",
        "risk",
        "tier",
        "own-grade",
        "period-work",
        "grade",
        "carry",
      ]),
    lead = q * arrive(t, department);
  // The department's balance stands over the divider, which hangs from its foot from the department's words (the
  // second pass: the stage's mechanism, one judgment parted in two, stands from its first words); 「分开评判」 /
  // "Separately" is written beside it on its own words.
  balanceMark(COL.divider, L(300, 274), { alpha: lead });
  nameText(L("部门", "The department"), COL.divider, L(244, 218), { alpha: lead, size: NOTE });
  line(COL.divider, L(324, 298), COL.divider, 830, { color: P.line, width: WEIGHT, alpha: lead });
  const ap = q * arrive(t, apart);
  nameText(L("分开评判", "Separately"), COL.divider + 16, 420, { align: "left", alpha: ap, size: NOTE, color: P.muted });
  // The heads: one piece of work; a member and the period.
  const pc = q * arrive(t, piece);
  documentMark(COL.work - 28, 454, 56, 70, { alpha: pc, rows: 3 });
  nameText(L("一件工作", "One piece of work"), COL.work, 556, { alpha: pc });
  // English says the member's side in the same clause as the piece of work: it enters 0.4 s ahead of its words (above);
  // Chinese says it in a clause of its own, 0.6 s ahead of its words.
  const memberAt = L(ahead(s, "member-period", 0.6), ahead(s, "member-period", 0.4)),
    mp = q * arrive(t, memberAt);
  personMark(COL.member, 470, { alpha: mp });
  // In English the period spans the member's two scales (990 to 1386), as their bar under it does, so the box stands
  // within 50 px of x 960 from the member's entrance while "over a period" waits for its words (-42 px; at 300 px wide
  // the box read -62 px for 3.0 s, the frame audit's off_centre_held).
  const span = L(150, 198);
  line(COL.member - span, 516, COL.member + span, 516, { color: P.line, width: WEIGHT, alpha: mp });
  periodTicks(COL.member - span, COL.member + span, 514, { alpha: mp, h: 10 });
  // In English the name stands in two parts, each at its mark: "A member's competence and performance" centred under
  // the person, with it, and "over a period" beside the period's right end, joining on its own words (the third pass:
  // with the whole name in early, the picture held still through 3.9 s of speech, over the still scan's 3.5 s). As one
  // line built in two parts (no break of it keeps the wrapping rule inside no phrase, the fourth pass), the first part
  // stood alone 75 px left of the person for 2.5 s (the English reading of the 035n preview, finding 2).
  if (en) {
    nameText("A member’s competence and performance", COL.member, 568, { alpha: mp, size: NOTE });
    nameText("over a period", COL.member + span + 16, 516, { align: "left", alpha: q * arrive(t, overAPeriod(s)), size: NOTE });
  } else nameText(["一位成员一段时期的", "专业能力和工作表现"], COL.member, 568, { alpha: mp, size: NOTE });
  // Each by its own standard: a stem under each head, the right one branching to its two scales.
  const own = q * arrive(t, standard);
  line(COL.work, 590, COL.work, 620, { color: P.line, width: WEIGHT, alpha: own });
  line(COL.member, 616, COL.member, 624, { color: P.line, width: WEIGHT, alpha: own });
  line(COL.tier, 624, COL.grade, 624, { color: P.line, width: WEIGHT, alpha: own });
  // The scales, each with its name and what it judges.
  const sc = q * arrive(t, score);
  scaleMark(COL.work, RULER.top + 50, RULER.bottom + 30, 5, { alpha: sc });
  nameText(L("工作评分", "A work score"), COL.work, 756, { alpha: sc });
  if (en) {
    const lines = ["One piece of work’s", "delivery risk"];
    growName(t, lines, [risk, partTimes(s, "risk", lines)[1]], COL.work, 782, {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "center",
      build: true,
      width: Math.max(...lines.map((v) => measure(v, NOTE))) + 2,
    });
  } else nameText("一件工作的交付风险", COL.work, 782, { alpha: q * arrive(t, risk), size: NOTE, valign: "top" });
  const tr = q * arrive(t, tier);
  scaleMark(COL.tier, RULER.top + 50, RULER.bottom + 30, 5, { alpha: tr });
  nameText(L("评定等级", "A tier"), COL.tier, 756, { alpha: tr });
  nameText(L("一个时期的工作", "One period’s work"), COL.tier, 794, { alpha: q * arrive(t, periodWork), size: NOTE });
  nameText(L("按成员本人的职级", "At the member’s own grade"), COL.tier, 814, { alpha: q * arrive(t, ownGrade), size: NOTE, color: P.muted, valign: "top" });
  const gr = q * arrive(t, grade);
  scaleMark(COL.grade, RULER.top + 50, RULER.bottom + 30, 8, { alpha: gr });
  nameText(L("职级", "A grade"), COL.grade, 756, { alpha: gr });
  nameText(
    L(["已经证明能够", "可靠承担的责任"], "The responsibility the member has shown they can reliably carry"),
    COL.grade,
    782,
    { alpha: q * arrive(t, carry), size: NOTE, valign: "top", width: L(Infinity, 380) },
  );
}

/* 26.5: all three rest only on the work the member did: the three scales, gathered by one way down to the member's
 * work, a pile of pages. The stage names only what they rest on (the owner, 25 and 26 November: say what a thing rests
 * on, not what it excludes), so no trait is drawn. The pile and its name stand with the stage, from the thought's first
 * words, inside its one clause and 0.6 s (zh) and 1.1 s (en) ahead of 「成员做过的工作」 / "work the member did" (the
 * sync audit allows 1.5 s), so the scales' stage brings a name of its own as it cuts in; the ways down still draw on
 * those words. With the pile on its words, the three scales' names, the previous stage's own, held 1.39 s into the
 * English thought (round 0 of the December edition, EN-11). */
const REST_X = [760, 960, 1160];
function restStage(s, t, q) {
  if (q <= 0) return;
  const [allThree, did] = ids(s, ["all-three", "did"]),
    lead = q * arrive(t, allThree),
    DY = 30;
  [5, 5, 8].forEach((n, i) => scaleMark(REST_X[i], 290 + DY, 382, n, { alpha: lead }));
  [L("工作评分", "A work score"), L("评定等级", "A tier"), L("职级", "A grade")].forEach((v, i) =>
    nameText(v, REST_X[i], 426 + DY, { alpha: lead, size: NOTE, set: "three" }),
  );
  const d = q * arrive(t, did);
  for (const x of REST_X) link(x, 456 + DY, x, 486 + DY, { width: WEIGHT, alpha: d, draw: { t, at: did }, end: false });
  line(REST_X[0], 486 + DY, REST_X[2], 486 + DY, { color: P.line, width: WEIGHT, alpha: d });
  link(960, 486 + DY, 960, 520 + DY, { width: WEIGHT, alpha: d, draw: { t, at: did }, end: false });
  pileMark(912, 540 + DY, 84, 62, 3, { alpha: lead });
  nameText(L("成员做过的工作", "Work the member did"), 960, 640 + DY, { alpha: lead });
}

/* 26.6 and 26.7: evidence runs one way, left to right, its dots running on the voice's clock, named over it; on it the
 * work records, a tier they support, tiers over several periods, the responsibility actually carried (a gear joining
 * the way) and the change of grade (the grade's reading steps up a tick), each arriving with its name. Below, the two
 * shortcuts refused, each way crossed and named by what it would do: one piece of work in place of the period's
 * records; one period setting a grade.
 * The third pass (rule 3's build-up clause judged whole, brief-builds.md): the records and the tier, said first, stand
 * at the left for about two seconds, so the way is drawn narrower about the centre, the gear stands over the way with
 * its name at its left (over the periods, which are named before it), and the periods, the gear and the change of
 * grade enter early in their clauses (`ahead`, `early`); every build-up stays within 90 px or under 1.5 s. The stage
 * stands 40 px lower, so its settled states keep their box within 50 px of y 510. */
// The heading is the flow's title: centred over the flow, from the records' name to the change of grade's, the gear
// right of its end. Over the right end it read as the title of "A change of grade" (en), over the gear as the gear's
// (zh; the 035j readers, 28 November). Centred, it is no longer the counterweight of the records and the tier, said
// first at the left, so the flow stands narrower and further right: with the records at 540 and the tier at 810 the
// mass stood 125.4 px (zh) and 128.5 px (en) left of x 960 for 2 s; here (zh) 80 px or less. The change of grade
// stands nearer, so the held box stays within 50 px of the middle (at 1390 in English it stood 70 px right for 3.5 s).
// The periods enter 0.2 s ahead of their words, within their clause, so in English the lean while the records and
// the tier stand alone ends within 1.5 s (95 px at its most); 0.4 s ahead they waited 0.77 s for their name (the sync
// audit's seat). In Chinese the heading stands 10 px higher and the flow 4 px lower, so the thought's picture is tall
// enough (the frame audit's off_balance: 811 by 384 px was under 864 by 389) and its held box within 50 px of y 510,
// and the way starts under the records (hidden by them once they stand), so its centre stands within 40 px of 26.5's
// base line and the way does not read as that line jumping (the motion audit: 42 px). Spread to 881 px instead, the
// records stood at 612 and the lean while they and the tier stand alone reached 98 px for 1.5 to 1.75 s.
// The periods' name stands 60 px or more from the tier's and the grade's names in their row (the 035k readers: 24 and
// 25 px in English, read across as one row; 47 and 60 px in Chinese): in English the tier 36 px further left and the
// change of grade 36 px further right, the flow then 18 px further left, so its held box keeps its centre; in Chinese
// the tier 13 px further left.
const FLOW = {
  y: L(524, 520),
  records: L(654, 622),
  tier: L(861, 806),
  periods: L([1020, 1090, 1160], [972, 1042, 1112]),
  carried: L(1224, 1192),
  grade: L(1334, 1359),
  top: L(306, 316),
};
const RECORDS_NAME = L("工作记录", "Work records"),
  GRADE_NAME = L("职级的变化", "A change of grade");
function flowStage(s, t, q) {
  if (q <= 0) return;
  const [oneWay, records, supportsTier, carried, gradeChange, onePiece, inPlace, onePeriod] = ids(s, [
      "one-way",
      "records",
      "supports-tier",
      "carried",
      "grade-change",
      "one-piece",
      "in-place",
      "one-period",
    ]),
    lead = q * arrive(t, oneWay);
  // The dots run from the stage's first frame (the clock 0.4 s ahead), so the way never stands without one.
  link(FLOW.records + L(0, 44), FLOW.y, FLOW.grade - 28, FLOW.y, { width: WEIGHT, alpha: lead, flowing: flowingSince(t, oneWay) + 0.4, end: false });
  const head = (FLOW.records - measure(RECORDS_NAME) / 2 + FLOW.grade + measure(GRADE_NAME) / 2) / 2;
  nameText(L("证据只单向支撑", "Evidence flows one way"), head, FLOW.top, { alpha: lead });
  const r = q * arrive(t, records);
  recordMark(FLOW.records - 32, FLOW.y - 40, 64, 80, { alpha: r, rows: 3 });
  nameText(RECORDS_NAME, FLOW.records, FLOW.y + 96, { alpha: r });
  const st = q * arrive(t, supportsTier);
  scaleMark(FLOW.tier, FLOW.y - 60, FLOW.y + 60, 5, { alpha: st, lit: 2 });
  nameText(L("评定等级", "A tier"), FLOW.tier, FLOW.y + 96, { alpha: st });
  const p = q * arrive(t, ahead(s, "periods", 0.2));
  // Three small scales on one base, touching it: one mark, the periods together, named once by their name (pass 041f:
  // drawn one by one they were three members of a list to the seat check, each waiting for a name of its own, so in
  // English the third had joined on "periods" and the gear's second line 1.3 s before its words).
  scalesMark(FLOW.periods, FLOW.y - 60, FLOW.y - 4, 5, { alpha: p, lit: [2, 1, 1], tick: 10 });
  line(FLOW.periods[0] - 14, FLOW.y - 4, FLOW.periods[2] + 14, FLOW.y - 4, { color: P.ink, width: WEIGHT, alpha: p });
  nameText(L("几个时期的评定等级", "Tiers over several periods"), FLOW.periods[1], L(FLOW.y + 100, FLOW.y + 50), {
    alpha: p,
    size: NOTE,
    valign: L("middle", "top"),
  });
  // The change of grade enters before its own words, within its clause (`early`), and the gear with the periods' words
  // in Chinese; in English the gear enters on its own words, "the responsibility", with its name's first line (pass
  // 041f: with the periods' words, its name stood whole 0.5 s before "the responsibility" and 1.22 s before "actually
  // carried": the English reading of 041e, finding 1).
  const carriedAt = en ? carried : early(s, "carried", { start: true }),
    c = q * arrive(t, carriedAt);
  gearMark(FLOW.carried, FLOW.y - 110, 22, { alpha: c, turn: turning(t, carriedAt) });
  link(FLOW.carried, FLOW.y - 82, FLOW.carried, FLOW.y - 6, { width: WEIGHT, alpha: q * arrive(t, carried), draw: { t, at: carried }, end: false });
  // At the gear's left, 15 px clear of its turning teeth (22 × 1.32 px from its centre, a 2 px stroke; the third pass
  // moved it 6 px off the 9 px of its first form), over the periods, which are named before it.
  // In English each line joins on its own words (pass 041f; 041e had set the second 1.3 s before them).
  builtLabel(
    t,
    L(["实际承担的责任"], ["The responsibility", "actually carried"]),
    [carriedAt, ...(en ? [saidAt(s, "carried", "actually carried")] : [])],
    FLOW.carried - 46,
    FLOW.y - 110,
    { align: "right", alpha: q, size: NOTE },
  );
  const g = q * arrive(t, early(s, "grade-change", { start: true }));
  scaleMark(FLOW.grade, FLOW.y - 60, FLOW.y + 60, 8, { alpha: g });
  dot(FLOW.grade, FLOW.y + 9, 9, { color: P.ink, alpha: g });
  dot(FLOW.grade, FLOW.y - 8, 9, { color: P.ink, alpha: q * later(t, gradeChange, 0.5) });
  nameText(GRADE_NAME, FLOW.grade, FLOW.y + 96, { alpha: g });
  // The two shortcuts, each refused on its way, at y SH: low enough that each cross stands more than 60 px from the
  // labels of the row above it (the crosses test: a cross beside "A tier" would read as refusing the tier).
  const one = q * arrive(t, onePiece),
    ip = q * arrive(t, inPlace),
    SH = FLOW.y + 190;
  documentMark(FLOW.records - 22, SH - 28, 44, 56, { alpha: one, rows: 2 });
  nameText(L("一件工作", "One piece of work"), FLOW.records - 40, SH, { align: "right", alpha: one, size: NOTE });
  link(FLOW.records + 30, SH, FLOW.tier, FLOW.y + 134, { width: WEIGHT, alpha: one, draw: { t, at: onePiece }, route: "hv" });
  const x1 = (FLOW.records + 30 + FLOW.tier) / 2;
  cross(x1, SH, 26, { alpha: q * later(t, inPlace, 0.2), width: WEIGHT });
  nameText(L("代替整个时期的记录", "In place of the period’s records"), x1, SH + 46, { alpha: ip, size: NOTE, valign: "top" });
  const op = q * arrive(t, onePeriod);
  scaleMark(FLOW.periods[1], SH - 28, SH + 28, 5, { alpha: op, lit: 1, tick: 10 });
  link(FLOW.periods[1] + 24, SH, FLOW.grade, FLOW.y + 134, { width: WEIGHT, alpha: op, draw: { t, at: onePeriod }, route: "hv" });
  const x2 = (FLOW.periods[1] + 24 + FLOW.grade) / 2;
  cross(x2, SH, 26, { alpha: q * later(t, onePeriod, 0.4), width: WEIGHT });
  nameText(L("凭一个时期确定职级", "Grade from one period"), x2, SH + 46, { alpha: op, size: NOTE, valign: "top" });
}

/* 26.8: a grade (its scale and reading, at the top centre) shows the responsibility a member can carry (a gear, below
 * at the left) when the authorized owner assigns it (a seal, below at the right, its gold way to the gear); the grade's
 * own way to the seal is refused: it does not itself grant authority. */
const AUTH = { grade: 960, carry: 840, seal: 1080, low: 620 };
function authorityStage(s, t, q) {
  if (q <= 0) return;
  const [gradeShows, authorized, canCarry, grants] = ids(s, ["grade-shows", "authorized", "can-carry", "grants"]),
    lead = q * arrive(t, gradeShows);
  // The grade's scale drawn large, the stage's first mark, so the stage does not open on a thin ruler.
  scaleMark(AUTH.grade, 280, 530, 8, { alpha: lead, lit: 4, tick: 22 });
  nameText(L("职级", "A grade"), AUTH.grade, 242, { alpha: lead });
  // The gear and the seal each enter early in their clause (`early`), so the stage does not stand on its grade alone
  // nor lean on the side said first; each name keeps the sync rules. Since the round-1 sheet Chinese says the seal's
  // clause first (「经授权的负责人指派时，成员能够承担的责任」): the gear stands at PLACE from the seal's words, waiting
  // for no name, and comes to full ink early in its own clause, so the grade and the seal do not lean right while the
  // seal's clause is said (127 px for 2.1 s, the Chinese stretch's audit on the new narration, 9 December).
  const carryAt = early(s, "can-carry", { start: true }),
    sealAt = early(s, "authorized", { start: true }),
    c = q * arrive(t, carryAt),
    gear = en ? c : q * Math.max(PLACE * arrive(t, sealAt), arrive(t, carryAt));
  link(AUTH.grade - 28, 430, AUTH.carry, AUTH.low - 40, { width: WEIGHT, alpha: c, draw: { t, at: carryAt }, route: "hv" });
  gearMark(AUTH.carry, AUTH.low, 28, { alpha: gear, turn: turning(t, carryAt) });
  nameText(L("能够承担的责任", ["The responsibility", "a member can carry"]), AUTH.carry - 40, AUTH.low + 50, { alpha: c, size: NOTE, valign: "top" });
  // The seal enters early in its clause (`early`), so the stage does not lean on the gear while its words wait. In
  // English it stands there at PLACE, waiting for no name, and comes to full ink on "when the authorized", each line of
  // its name on its own words (pass 041f: at full ink early in the clause, "The authorized" stood alone under it 1.4 s
  // before its words, the English reading of 041e, finding 1; on its words alone, the grade and the gear leaned
  // 110 px left for 2.0 s, the frame audit's off_centre_builds; pass 041e had set the second line on its words). The
  // Chinese name, one line of ten characters since the round-1 sheet, stands centred under the seal, so it reaches no
  // further right than it must.
  const a = q * (en ? Math.max(PLACE * arrive(t, sealAt), arrive(t, authorized)) : arrive(t, sealAt)),
    both = Math.max(authorized, canCarry);
  sealMark(AUTH.seal, AUTH.low, 26, { alpha: a });
  builtLabel(
    t,
    L(["经授权的负责人指派时"], ["The authorized", "owner assigns it"]),
    en ? [saidAt(s, "authorized", "the authorized"), saidAt(s, "authorized", "owner assigns it")] : [sealAt],
    L(AUTH.seal, AUTH.seal + 40),
    AUTH.low + 50,
    { alpha: q, size: NOTE, color: P.authority, valign: "top" },
  );
  link(AUTH.seal - 32, AUTH.low, AUTH.carry + 46, AUTH.low, { color: P.authority, width: WEIGHT, alpha: q * arrive(t, both), draw: { t, at: both } });
  // It does not itself grant authority: the grade's own way to the seal, refused.
  const g = q * arrive(t, grants);
  link(AUTH.grade + 28, 430, AUTH.seal + 32, AUTH.low, { width: WEIGHT, alpha: g, draw: { t, at: grants }, route: "hvh", mid: 1200 });
  cross(1110, 430, 26, { alpha: q * later(t, grants, 0.3), width: WEIGHT });
  nameText(L("授予权限", "Grant authority"), 1110, 390, { alpha: g, size: NOTE });
}

/* 26.9: the eight grades in four bands, a set of ranks stated together: two open rails with the bands' dividers, one
 * stroke (design.md §1), each band named on its words; the grades as eight steps rising in the guidelines' order, each
 * named (picture words, grow.md:48-55), the first with the count and then one every 0.22 s of the voice's clock (in
 * English 0.14 s: its longer names at the left kept the rising steps more than 90 px left for 1.5 s, the third pass). */
const BAND = { left: 300, right: 1620, top: 330, bottom: 700 },
  GRADE_X = [...Array(8)].map((_, k) => BAND.left + ((BAND.right - BAND.left) / 8) * (k + 0.5)),
  GRADES = L(
    ["学徒", "专员", "初级", "中级", "高级", "资深", "专家", "首席"],
    ["Apprentice", "Associate", "Junior", "Intermediate", "Senior", "Staff", "Expert", "Chief"],
  ),
  BANDS = L(["器", "术", "法", "道"], ["Tools", "Craft", "Method", "Direction"]);
function bandsStage(s, t, q) {
  if (q <= 0) return;
  const [eight, ...bands] = ids(s, ["eight", "tools", "craft", "method", "direction"]),
    lead = q * arrive(t, eight),
    w = (BAND.right - BAND.left) / 4;
  // The two open rails and the three dividers between the bands, one stroke.
  stroke(
    () => {
      for (let k = 0; k <= 4; k++) {
        ctx.moveTo(BAND.left + k * w, BAND.top);
        ctx.lineTo(BAND.left + k * w, BAND.bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  BANDS.forEach((v, i) => nameText(v, BAND.left + w * (i + 0.5), 384, { alpha: q * arrive(t, bands[i]), set: "bands" }));
  // One every 0.22 s of the voice's clock from the count's words, the first with the rails, so the stage never stands
  // on its rails alone and all eight stand within the thought on the shortest timing.
  const shown = GRADE_X.map((_, k) => q * (k ? later(t, eight, L(0.22, 0.14) * k) : arrive(t, eight)));
  // The steps rise 16 px each, so the highest stands more than 90 px under the bands' names, which do not name it.
  gradeSteps(GRADE_X, 606, 16, 104, { shown });
  // Each name centred under its step; a name wider than its step's half of a band (English "Intermediate", the
  // fourth, next to the divider at x 960) stands 10 px inward, clear of the divider.
  GRADES.forEach((v, k) => nameText(v, GRADE_X[k] + (en && k === 3 ? -12 : 0), 664, { alpha: shown[k], size: NOTE, set: "grades" }));
}

/* 26.10: work done with Agents counts as the member's when the member set its boundary (a frame round the Agent),
 * checked what came back (a tick on its way back) and answers for it (gold under the member). The Agent and its work, a
 * page with a small diamond as chapter 6 draws Agent-assisted work, stand first, drawn large, at the left and the
 * right of the member's place. The member and its name arrive under them early in the clause that names the member's
 * part (in Chinese 「在成员划定了边界」, `early`; in English on "counts as the member's", with the boundary frame); the
 * checked work comes back down to the member's own work, a pile under the work, which arrives as it is counted as the
 * member's. Every name arrives within the sync rules. */
// English stands 56 px left of the Chinese: its one-line "Counts as the member's" is the widest name at the right.
const AG = { agent: L(740, 684), work: L(1140, 1084), member: L(940, 884), y: 435, low: 655 };
function agentsStage(s, t, q) {
  if (q <= 0) return;
  const [withAgents, counts, boundary, checked, answers] = ids(s, ["with-agents", "counts", "boundary", "checked", "answers"]),
    lead = q * arrive(t, withAgents);
  // The Agent and its work drawn large (the first marks enlarged, the second pass), so the stage opens on a firm
  // picture.
  agentMark(AG.agent, AG.y, { alpha: lead, size: 1.6 });
  nameText(L("智能体", "Agents"), AG.agent, AG.y + 64, { alpha: lead, size: NOTE });
  link(AG.agent + 46, AG.y, AG.work - 50, AG.y, { width: WEIGHT, alpha: lead, draw: { t, at: withAgents } });
  documentMark(AG.work - 36, AG.y - 58, 72, 96, { alpha: lead, rows: 3 });
  agentMark(AG.work + 40, AG.y + 30, { alpha: lead, size: 0.6 });
  nameText(L("完成的工作", "Work done with Agents"), AG.work, AG.y - 90, { alpha: lead, size: NOTE });
  // The member, under them, with its name on the words that name the member's part (in Chinese as its clause opens,
  // on 「在成员」, `early`).
  const memberAt = L(early(s, "boundary", { start: true }), counts);
  personMark(AG.member, AG.low, { alpha: q * arrive(t, memberAt) });
  nameText(L("成员", "The member"), AG.member, AG.low + 70, { alpha: q * arrive(t, memberAt) });
  nameText(L("为它负责", "Answers for it"), AG.member, AG.low + 112, { alpha: q * arrive(t, answers), color: P.authority, size: NOTE });
  // The boundary the member set round the Agent.
  const b = q * arrive(t, boundary);
  boundaryFrame(AG.agent - 90, AG.y - 70, AG.agent + 90, AG.y + 102, { alpha: L(b, q * arrive(t, counts)) });
  link(AG.member - 34, AG.low, AG.agent - 100, AG.y + 102, { width: WEIGHT, alpha: Math.min(b, q * arrive(t, memberAt)), draw: { t, at: Math.max(boundary, memberAt) }, route: "hv" });
  // In English the boundary's name stands over its frame, so it is not the upper step of a staircase with "Checked what
  // came back" under it (the English reader of the 0.34.0 preview, finding 10); Chinese keeps it under the frame.
  if (en) nameText("Set its boundary", AG.agent, AG.y - 104, { alpha: b, size: NOTE });
  else nameText("划定了边界", AG.agent + 40, AG.y + 128, { align: "left", alpha: b, size: NOTE });
  // What came back, checked on its way down to the member's own work, the pile under the work.
  const c = q * arrive(t, checked);
  link(AG.work, AG.y + 46, AG.work, AG.low - 34, { width: WEIGHT, alpha: c, draw: { t, at: checked } });
  check(AG.work, AG.y + 160, 30, { alpha: c, draw: { t, at: checked }, width: WEIGHT });
  nameText(L("检查了结果", "Checked what came back"), AG.work - 36, AG.y + 160, { align: "right", alpha: c, size: NOTE });
  // It counts as the member's: the member's own work, beside the member, which it joins.
  const k = q * arrive(t, counts);
  pileMark(AG.work - 34, AG.low - 22, 56, 44, 3, { alpha: k });
  nameText(L("成员的工作", "Counts as the member’s"), AG.work + 62, AG.low, { align: "left", alpha: k, size: NOTE });
  // In English the counting is said first, before the member's part: the boundary's frame stands round the Agent from
  // those words, so the state they open holds its left side too (the second pass: a mark enters with the first
  // member of its clause).
}

scenes["26"] = function (s, t) {
  const [department, allThree, oneWay, gradeShows, eight, withAgents] = [
    "department",
    "all-three",
    "one-way",
    "grade-shows",
    "eight",
    "with-agents",
  ].map((v) => at(s, v));
  // In English 26.2 cuts in on "judges", which its balance shows, after "The department" (legible 0.18 s after those
  // words end, within the sync audit's 0.5 s), so its left side stands alone for under 1.5 s (above, COL).
  const scalesCut = L(department, at(s, "department", { end: true }));
  // 26.2's growth passes cut on 「职级和评定等级」 / "Grades and tiers", the words that name the stage's first mark; the
  // still run 1368.93-1394.53 s (25.6 s, the picture gate) lay from 26.1's last mark to the department's, over speech no
  // anchor opened, so 26.2's three reaches and 26.5's question stand between them, each cut on the words that name it.
  const growthCut = at(s, "tier-help"),
    reachCut = at(s, "reach"),
    askCut = at(s, "same-question");
  periodStage(s, t, stageOut(t, growthCut));
  growthStage(s, t, stageIn(t, growthCut) * stageOut(t, reachCut));
  reachStage(s, t, stageIn(t, reachCut) * stageOut(t, askCut));
  askStage(s, t, stageIn(t, askCut) * stageOut(t, scalesCut));
  scalesStage(s, t, stageIn(t, scalesCut) * stageOut(t, allThree));
  restStage(s, t, stageIn(t, allThree) * stageOut(t, oneWay));
  flowStage(s, t, stageIn(t, oneWay) * stageOut(t, gradeShows));
  authorityStage(s, t, stageIn(t, gradeShows) * stageOut(t, eight));
  bandsStage(s, t, stageIn(t, eight) * stageOut(t, withAgents));
  agentsStage(s, t, stageIn(t, withAgents));
};
