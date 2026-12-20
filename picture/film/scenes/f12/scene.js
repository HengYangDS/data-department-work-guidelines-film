/* 12 then and in hindsight (data.md:61-78; the smallest test, an extension, applies data.md:144-145). The case's
 * series split at a decision's time into what could be known then and what is seen in hindsight; availability time
 * against a later query; the revisions to check, the four sources of bias by name (picture words, fit §3 B) and the
 * effects to explain; a missing fact apart from an established timing defect; commitments under the evidence and what
 * must be stated with them; the smallest test, the earlier and revised snapshots compared with each value's
 * availability time and the correction history. Every change stands on an anchor of the script. */

import {
  PAGES,
  WEIGHT,
  arrive,
  later,
  backtestCard,
  builtNote,
  chartOf,
  correction,
  documentMark,
  extensionTag,
  factMark,
  force,
  tableMark,
  listArrive,
  neededRing,
  personMark,
  recordMark,
  saidAt,
  tile,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { mix } from "filmkit/timing/easing.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
/* The first word of segment s that starts no more than `lead` seconds before `word` (as in f11): a mark keyed to it
 * enters within the owner's allowance of 1.5 s before its words. */
const within = (s, word, lead = 1.3) =>
  s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;

/* Then and in hindsight (12.1): the case's series twice, at one scale on one time scale;
 * the four kinds of work, two by two, between the two views, each on its words, their names naming both views from the
 * stage's first word. One gold line at a decision's time splits both. Above, what could be known then: the history as
 * published, up to the decision and no further, named over it; the split drawn there as "distinguish" is said. Below,
 * what is seen in hindsight: the whole history as it stands today; as "hindsight" is said the corrected stretch is drawn
 * in rust over the published one, named in rust above its highest point, and the split drawn there too. The corrected
 * values of dates before the decision are hindsight too, so they stand in the lower view only, and nothing rust stands
 * by what was knowable then (reading-ch5.md finding 3). The split keeps 14 px clear of the tiles above it and starts
 * well under the hindsight name (reading-ch5-2.md finding 1); both held by tests/picture/chapter5.test.mjs. */
// The four tiles two by two in the middle, in the order said, so the first, said alone, stands near the centre and the
// opening does not lean for 1.5 s while the row is said (rule 3 as read on 26 November, 15:30; the readings' Chinese
// finding 7 and English finding 1); the view of then 10 px higher to make room, its split still clear of them. The
// first row's names stand within 90 px over the view of hindsight, which stands from the first word, so it is named in
// its column from then (the engine's seat check).
// The rows 78 px apart, so their names stand 48 px and more apart (the engine's detail audit, rail_clear), the second
// row 36 px over the hindsight name.
// The English tiles 350 px wide, so "Cross-source comparison" keeps 10 px from the edge by the estimate of English widths.
const WORK_X = L([785, 1135], [775, 1145]),
  WORK_Y = [460, 538],
  WORK = { w: L(330, 350), h: 52 };
const THEN = chartOf({ x0: 320, x1: 1640, axis: 400, cy: 338, sy: 0.42 });
const LATER = chartOf({ x0: 320, x1: 1640, axis: 784, cy: 700, sy: 0.42 });
function thenStage(s, t, q) {
  if (q <= 0) return;
  const work = ids(s, ["research", "events", "validation", "cross-source"]),
    [distinguish, then, hindsight] = ids(s, ["distinguish", "then", "hindsight"]),
    lead = q * arrive(t, work[0]);
  [
    L("历史研究", "Historical research"),
    L("事件分析", "Event analysis"),
    L("模型验证", "Model validation"),
    L("跨来源比较", "Cross-source comparison"),
  ].forEach((name, i) =>
    tile(name, WORK_X[i % 2], WORK_Y[Math.floor(i / 2)], WORK.w, q * listArrive(t, work, i), {
      set: "work",
      size: NOTE,
      h: WORK.h,
    }),
  );
  illustrative(lead);
  const x = THEN.decisions[1];
  // What could be known then: the history as published up to the decision.
  line(THEN.x0, THEN.axis, THEN.x1, THEN.axis, { color: P.line, width: WEIGHT, alpha: lead });
  line(THEN.x0, THEN.axis, THEN.x0, THEN.axis - 120, { color: P.line, width: WEIGHT, alpha: lead });
  trace(THEN.published(THEN.x0, x), { alpha: lead });
  nameText(L("当时能够知道的", "What could have been known then"), (THEN.x0 + x) / 2, 252, {
    alpha: q * arrive(t, then),
  });
  // What is seen in hindsight: the whole history today, the corrected stretch over it in rust.
  const c = LATER,
    seen = q * arrive(t, hindsight),
    [a, b] = c.window;
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: lead });
  line(c.x0, c.axis, c.x0, c.axis - 224, { color: P.line, width: WEIGHT, alpha: lead });
  trace(c.published(c.x0, a), { alpha: lead });
  trace(c.published(a, b), { alpha: lead * mix(1, 0.62, seen) });
  trace(c.published(b, c.x1), { alpha: lead });
  trace(c.revised(a, b), { color: P.unknown, alpha: seen, draw: { t, at: hindsight } });
  const revised = c.revised(a, b),
    [peakX, peakY] = revised.reduce((m, p) => (p[1] < m[1] ? p : m)),
    nameY = peakY - 36;
  nameText(L("事后才看得到的", "What is seen in hindsight"), peakX, nameY, {
    alpha: seen,
    color: P.unknown,
  });
  // The decision's time splits both views: drawn in the view of then as "distinguish" is said, and in the view of
  // hindsight with its name, starting 36 px under the name's line so the name reads as the stretch's, not the line's.
  const split = q * arrive(t, distinguish);
  link(x, c.axis + 8, x, nameY + 52, {
    color: P.authority,
    width: WEIGHT,
    alpha: seen,
    draw: { t, at: hindsight },
    end: false,
  });
  link(x, THEN.axis + 8, x, THEN.axis - 120, {
    color: P.authority,
    width: WEIGHT,
    alpha: split,
    draw: { t, at: distinguish },
    end: false,
  });
}

/* Availability time (12.2): one value on a time line; the way it became accessible to the relevant user or system,
 * and that time on the line in blue; the later query's time on the same line, refused as the availability time. */
const AXIS_Y = 620;
function availabilityStage(s, t, q) {
  if (q <= 0) return;
  const [time, value, relevant, queried] = ids(s, [
      "availability-time",
      "value",
      "relevant",
      "queried",
    ]),
    lead = q * arrive(t, time);
  line(300, AXIS_Y, 1620, AXIS_Y, { color: P.line, width: WEIGHT, alpha: lead });
  // The time it became accessible: a blue tick, named as the thought opens.
  line(1000, AXIS_Y - 18, 1000, AXIS_Y + 18, { color: P.evidence, width: WEIGHT, alpha: lead });
  nameText(L("可得时间", "Availability time"), 1000, AXIS_Y + 50, {
    alpha: lead,
    color: P.evidence,
  });
  const v = q * arrive(t, value),
    who = q * arrive(t, relevant);
  factMark(560, 420, { alpha: v });
  nameText(L("一个数值", "A value"), 560, 350, { alpha: v });
  link(596, 420, 924, 420, {
    color: P.evidence,
    width: WEIGHT,
    alpha: who,
    draw: { t, at: relevant },
  });
  personMark(974, 430, { alpha: who });
  tableMark(1020, 398, 52, 40, { alpha: who, rows: 2, cols: 2 });
  nameText(L("相关的人或系统", "The relevant user or system"), 1004, 350, { alpha: who });
  link(1000, 470, 1000, AXIS_Y - 22, {
    color: P.evidence,
    width: WEIGHT,
    alpha: who,
    draw: { t, at: relevant + 0.4 },
    end: false,
  });
  // Not the time someone later queried it.
  const asked = q * arrive(t, queried);
  line(1440, AXIS_Y - 18, 1440, AXIS_Y + 18, { color: P.muted, width: WEIGHT, alpha: asked });
  cross(1440, AXIS_Y - 52, 26, { alpha: q * later(t, queried, 0.4), width: WEIGHT });
  nameText(L("后来有人查询它的时间", "When someone later queried it"), 1440, AXIS_Y + 50, {
    alpha: asked,
  });
}

/* What must be checked and explained (12.3), in three rows: in the middle, the revisions, backfills and restatements,
 * a short history with its revised stretch, with the must bar; above, the four sources of bias the page lists, named
 * under their count (picture words, data.md:67-68 at v10.0.3); below, the effects of missingness, delay, conflict and
 * anomalies, with the must bar. The revisions are said first and stand alone, so they stand at the centre, with the
 * biases and the effects over and under them (D-69 rule 3). */
// The chart stands 20 px right of the centre, as the views of then and later do: its axis at the left weighs. Set at
// 640 to 1280 its ink stood 43 px left, and the stage 46 px left by lit pixels while 「修订、回填」 waited for 「和重述」
// (the Chinese reading of 035s; 32 in 035r, the line then set whole); here 29 px (035t).
const CHECK_CHART = chartOf({ x0: 660, x1: 1300, axis: 524, cy: 428, sy: 0.52 });
const BIAS = L(
    ["样本选择", "主体变更", "交易日历", "存续状态"],
    ["Sample selection", "Entity changes", "Trading calendars", "Survival status"],
  ),
  BIAS_X = [555, 825, 1095, 1365],
  // 28 px higher than the second pass set them, so the tiles stand about 36 px over the chart's axis, not 8 (the Chinese
  // reading of the 0.35.0 preview, finding 3).
  BIAS_Y = 272;
function checkStage(s, t, q) {
  if (q <= 0) return;
  const [check, revisions, four, explain] = ids(s, [
      "check",
      "revisions",
      "four-biases",
      "explain",
      "effects",
    ]),
    lead = q * arrive(t, revisions),
    c = CHECK_CHART;
  // A short history with its revised stretch, the thing to check, standing from the stage's first word.
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: lead });
  line(c.x0, c.axis, c.x0, c.axis - 180, { color: P.line, width: WEIGHT, alpha: lead });
  correction(c, lead, { published: 0.62 });
  // Each part in its place on its own words (035s; set whole, 「和重述」 stood 1.0 s before its words). English says the
  // three as one list since the round-1 sheet, "Revisions, backfills, restatements", on one line (439 px): broken after
  // its second comma, it left one of its three words on the last line (the engine's wrapping rule, 9 December).
  const block = builtNote(
    t,
    s,
    ["revisions", L(["修订、回填", "和重述"], ["Revisions, backfills,", " restatements"])],
    960,
    562,
    {
      alpha: q,
      width: L(400, 460),
      size: LABEL,
      centred: true,
      wholeLines: false,
    },
  );
  force(
    "must",
    block.left - 24,
    (block.top + block.bottom) / 2,
    block.bottom - block.top,
    q * arrive(t, check),
  );
  const heading = q * arrive(t, four);
  nameText(L("四种偏差", "Four sources of bias"), 960, BIAS_Y - 60, { alpha: heading });
  // English, since the round-1 sheet, names no page aloud: the data page, as 23.2 and 24.9 point to a page, a small
  // page and its name, in the heading's row after it.
  if (en) {
    const px = 960 + measure("Four sources of bias") / 2 + 40;
    documentMark(px, BIAS_Y - 76, 24, 32, { alpha: heading, rows: 2 });
    nameText(PAGES[2][1], px + 40, BIAS_Y - 60, { align: "left", alpha: heading, size: NOTE });
  }
  BIAS.forEach((name, i) =>
    tile(name, BIAS_X[i], BIAS_Y, 260, q * later(t, four, 0.35 * (i + 1)), {
      set: "bias",
      size: NOTE,
    }),
  );
  // Broken after 「冲突」, so its two lines make an even block (the engine's wrapping rule; the Chinese reading of 26
  // November, finding 9).
  const below = builtNote(
    t,
    s,
    [
      "effects",
      L(
        ["缺失、延迟、冲突", "和异常的影响"],
        ["The effect of missingness,", " delay, conflict and anomalies"],
      ),
    ],
    960,
    690,
    {
      alpha: q,
      width: 400,
      size: LABEL,
      centred: true,
      wholeLines: false,
    },
  );
  force(
    "must",
    below.left - 24,
    (below.top + below.bottom) / 2,
    below.bottom - below.top,
    q * arrive(t, explain),
  );
}

/* A missing fact apart from an established timing defect (12.4), and commitments within the evidence (12.5). Above:
 * two trays, an open place for the missing fact and a value later than its decision for the defect, the rule drawn
 * between them with the must bar. Below: the evidence a blue line, the commitments under it; and what must be stated,
 * with the must bar. The line between the trays enters within 1.5 s of 「必须分开」 ("must be distinguished"), no longer
 * with the missing fact, 2.8 s before its words in Chinese (the reading of 26 November, finding 6); its must bar joins
 * it as the rule is said. The missing fact stands alone at the left 1.2 s in Chinese, under rule 3's 1.5 s. The
 * trays stand larger than chapter 5 first drew them, so the opening covers a tenth of the band (the engine's gates, the
 * second pass); the commitments close under them, so the stage balances as it builds (D-69 rule 3). */
const TRAY = { top: 400, bottom: 564 },
  EVIDENCE_Y = 590,
  // The commitments' tile, the evidence over it and what must be stated at its right. In English the tile is 540 px
  // wide (second pass of 27 November), so "Research and business commitments" stands on one line (488 px; no break of
  // it keeps the wrapping rule), and the evidence and the stated list stand 70 px further out to make room, so the two
  // names stand apart by the engine's estimate too (the derived rest check).
  COMMIT = L(
    { x: 700, w: 370, from: 500, name: 510, bar: 1126, told: 1156 },
    { x: 630, w: 540, from: 430, name: 440, bar: 1196, told: 1226 },
  ),
  TOLD_Y = L([616, 658, 700], [600, 642, 698]);
// English says "must be distinguished" before the defect, so its stage opens on "fact", the missing fact's last word:
// the missing fact stands alone under 1.5 s before the defect's tray, and its name is never late for its words.
export const apartOpen = (s) =>
  L(
    () => at(s, "missing"),
    () => saidAt(s, "missing", "fact"),
  )();
function apartStage(s, t, q) {
  if (q <= 0) return;
  const [defect, apart] = ids(s, ["defect", "apart"]),
    lead = q * arrive(t, apartOpen(s)),
    rule = q * arrive(t, Math.max(apartOpen(s), within(s, apart))),
    h = TRAY.bottom - TRAY.top;
  // Each tray stays under 60,000 px², a card, not a container the frame audit wants filled.
  box(560, TRAY.top, 360, h, { stroke: P.line, width: WEIGHT, alpha: lead, radius: 10 });
  neededRing(740, TRAY.top + 56, { alpha: lead, r: 26 });
  nameText(L("事实缺失", "A missing fact"), 740, TRAY.bottom - 36, { alpha: lead });
  line(960, TRAY.top - 12, 960, TRAY.bottom + 12, { color: P.line, width: WEIGHT, alpha: rule });
  const late = q * arrive(t, defect);
  box(1000, TRAY.top, 360, h, { stroke: P.line, width: WEIGHT, alpha: late, radius: 10 });
  line(1080, TRAY.top + 50, 1280, TRAY.top + 50, { color: P.line, width: WEIGHT, alpha: late });
  line(1130, TRAY.top + 34, 1130, TRAY.top + 66, {
    color: P.authority,
    width: WEIGHT,
    alpha: late,
  });
  line(1230, TRAY.top + 34, 1230, TRAY.top + 66, { color: P.unknown, width: WEIGHT, alpha: late });
  nameText(
    L("已经确立的时间缺陷", ["An established", "timing defect"]),
    1180,
    TRAY.bottom - L(36, 48),
    { alpha: late },
  );
  force("must", 946, TRAY.top - 32, 28, q * arrive(t, apart));
  // Commitments within the evidence.
  const [commitments, evidence, state] = ids(s, ["commitments", "evidence", "state"]),
    told = ids(s, ["confidence", "alternatives", "unsupported"]),
    c = q * arrive(t, commitments),
    e = q * arrive(t, evidence);
  box(COMMIT.x, 608, COMMIT.w, 96, {
    fill: P.row,
    stroke: P.ink,
    width: WEIGHT,
    alpha: c,
    radius: 8,
  });
  nameText(
    L("研究和业务上的承诺", "Research and business commitments"),
    COMMIT.x + COMMIT.w / 2,
    656,
    { alpha: c },
  );
  link(COMMIT.from, EVIDENCE_Y, COMMIT.x + COMMIT.w, EVIDENCE_Y, {
    color: P.evidence,
    width: WEIGHT,
    alpha: e,
    draw: { t, at: evidence },
    end: false,
  });
  nameText(L("证据", "The evidence"), COMMIT.name, EVIDENCE_Y + 36, {
    align: "left",
    alpha: e,
    color: P.evidence,
  });
  force(
    "must",
    COMMIT.bar,
    (TOLD_Y[0] + TOLD_Y[2]) / 2 + L(0, 6),
    L(110, 140),
    q * arrive(t, state),
  );
  [
    L("把握", "Confidence"),
    L("其他解释", "Alternative explanations"),
    L("数据支持不了的结论", ["The conclusions the data", "cannot support"]),
  ].forEach((name, i) =>
    nameText(name, COMMIT.told, TOLD_Y[i], {
      align: "left",
      alpha: q * listArrive(t, told, i),
      size: NOTE,
      set: "stated",
    }),
  );
}

/* The smallest test (12.6, the film's application to the case), in a column: the test's name with its extension tag
 * at the top; under it the strong result, a backtest card named at its left, its curve beating as hindsight is named;
 * under that the earlier and revised snapshots side by side, compared; at the bottom each value's availability time on
 * a line and the correction history, a ruled record, at the line's end. The card enters on the words that name it
 * (「好结果」 / "the strong result"), so it never waits for its name; the Chinese stage is cut there, where those words come
 * first, and the English on "the smallest test", whose name then stands alone at the centre for 1.5 s. The card stands
 * large, its name and it centred as one row, so the stage opens centred and covers a tenth of the band (the second
 * pass). The case carries the chip. The card is 20 px shorter, so the snapshots rise 20 px and the time line, the
 * record and their names stand 8 px lower: 「更正前」 stands 42 px over the ticks and 「更正后」 44 px over 「更正记录」,
 * the names of different marks a full em and more apart (the Chinese reading of 26 November, finding 5). */
const TEST_Y = 290,
  CARD = { top: 330, h: 180, w: L(620, 480) },
  CARD_GAP = 24,
  SNAP_TOP = 540,
  SNAP = [
    chartOf({ x0: 600, x1: 860, axis: 642, cy: 596, sy: 0.24 }),
    chartOf({ x0: 1060, x1: 1320, axis: 642, cy: 596, sy: 0.24 }),
  ],
  TIME = { left: 520, right: 960, y: 760 },
  RECORD_X = 1010;
function testStage(s, t, q) {
  if (q <= 0) return;
  const [smallest, strong, hindsight, compare, earlier, revised, each, history] = ids(s, [
      "smallest",
      "strong",
      "hindsight-values",
      "compare",
      "earlier",
      "revised",
      "each-time",
      "history",
    ]),
    lead = q * arrive(t, Math.min(smallest, strong));
  illustrative(lead);
  // The test, its name and tag centred as one block.
  const test = q * arrive(t, smallest),
    testName = L("最小检验", "The smallest test"),
    tagW = measure(L("延伸", "Extension"), NOTE) + 32,
    block = widest(testName) + 16 + tagW,
    testLeft = 960 - block / 2;
  nameText(testName, testLeft, TEST_Y, { align: "left", alpha: test });
  extensionTag(testLeft + block - tagW, TEST_Y, test, "left");
  // The strong result, on its words, its name and card centred as one row.
  const r = q * arrive(t, strong),
    resultName = L("好结果", "The strong result"),
    row = widest(resultName) + CARD_GAP + CARD.w,
    nameRight = 960 - row / 2 + widest(resultName),
    cardLeft = nameRight + CARD_GAP,
    cy = CARD.top + CARD.h / 2;
  backtestCard(cardLeft, CARD.top, CARD.w, CARD.h, { alpha: r, name: 0, on: 1, rise: CARD.h - 70 });
  nameText(resultName, nameRight, cy, { align: "right", alpha: r });
  beats(t, cardLeft + CARD.w / 2, cy, CARD.h / 2 + 14, [hindsight], { alpha: r });
  // The earlier and revised snapshots, compared.
  [earlier, revised].forEach((when, i) => {
    const c = SNAP[i],
      a = q * arrive(t, when);
    box(c.x0 - 30, SNAP_TOP, 320, 120, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8,
    });
    line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: a });
    if (i === 0) trace(c.published(c.x0, c.x1), { alpha: a });
    else correction(c, a, { published: 0.62 });
    nameText([L("更正前", "Earlier"), L("更正后", "Revised")][i], c.x0 + 130, SNAP_TOP + 148, {
      alpha: a,
    });
  });
  const cmp = q * arrive(t, compare);
  link(SNAP[0].x1 + 36, SNAP_TOP + 70, SNAP[1].x0 - 36, SNAP_TOP + 70, {
    width: WEIGHT,
    alpha: cmp,
    draw: { t, at: compare },
    end: false,
  });
  nameText(L("比对", "Compare"), 960, SNAP_TOP + 40, { alpha: cmp, size: NOTE });
  // Each value's availability time, and the correction history at the line's end.
  const times = q * arrive(t, each);
  line(TIME.left, TIME.y, TIME.right, TIME.y, { color: P.line, width: WEIGHT, alpha: times });
  for (let i = 0; i < 7; i++) {
    const x = TIME.left + 40 + i * 60;
    line(x, TIME.y - 16, x, TIME.y + 16, {
      color: P.evidence,
      width: WEIGHT,
      alpha: q * later(t, each, 0.1 * i),
    });
  }
  nameText(
    L("每个数值的可得时间", "Each value's availability time"),
    (TIME.left + TIME.right) / 2,
    TIME.y + 44,
    { alpha: times },
  );
  const kept = q * arrive(t, history);
  recordMark(RECORD_X, TIME.y - 60, 96, 120, { alpha: kept });
  nameText(L("更正记录", "The correction history"), RECORD_X + 120, TIME.y, {
    align: "left",
    alpha: kept,
  });
}

scenes["12"] = function (s, t) {
  const [time, revisions, smallest, strong] = ids(s, [
      "availability-time",
      "revisions",
      "smallest",
      "strong",
    ]),
    missing = apartOpen(s),
    checked = revisions,
    // The stage is cut on the thought's first named thing: the strong result in Chinese, the test in English.
    tested = Math.min(smallest, strong);
  thenStage(s, t, stageOut(t, time));
  availabilityStage(s, t, stageIn(t, time) * stageOut(t, checked));
  checkStage(s, t, stageIn(t, checked) * stageOut(t, missing));
  apartStage(s, t, stageIn(t, missing) * stageOut(t, tested));
  testStage(s, t, stageIn(t, tested));
};
