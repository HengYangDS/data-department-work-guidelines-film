/* 20 checking the actual comparison (human-agent.md:97-114; that the comparison returns is the case's own beat, an
 * extension, derivation-2026-11-23.md:234). The researcher reads the actual comparison, not the Agent's summary alone,
 * against the three groups of checks the page lists, the third group's three named as the narration says them; checked
 * output is entered with its source and limits in the authoritative system before it is a team fact. Every change
 * stands on an anchor of the script, or on a cue of its own thought where the stage would otherwise open thin (20.2's
 * cut and first check; in Chinese, 20.3's source and system). */

import {
  PAGES,
  WEIGHT,
  agentMark,
  arrive,
  chartOf,
  completes,
  correction,
  documentMark,
  extensionTag,
  factMark,
  force,
  later,
  neededRing,
  opens,
  personMark,
  recordMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { ctx } from "../../canvas.js";
import { box, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { check } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

/* The comparison returns (20.1): the case's card of the two snapshots' series, with its extension tag and the chip; the
 * researcher's way to it, drawn as "the actual work" is said; the Agent's summary beside it, at the far side, not on the
 * researcher's way. */
const CARD = chartOf({ x0: 750, x1: 1170, axis: 570, cy: 500, sy: 0.32 });
function returnsStage(s, t, q) {
  if (q <= 0) return;
  const [returns, researcher, actual, summary] = ids(s, [
      "returns",
      "researcher",
      "actual",
      "summary",
    ]),
    lead = q * Math.max(opens(t, s), arrive(t, returns));
  illustrative(lead);
  // The card at the centre, the researcher above it with his way down to it, the Agent's summary below it on its own
  // way, so each state stands centred (D-69, design.md §14 rule 3; the engine's gates).
  box(720, 430, 480, 170, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: lead, radius: 8 });
  line(CARD.x0, CARD.axis, CARD.x1, CARD.axis, { color: P.line, width: WEIGHT, alpha: lead });
  correction(CARD, lead, { published: 0.62 });
  extensionTag(1200, 406, lead);
  nameText(L("比对结果", "The comparison"), 960, 632, { alpha: q * arrive(t, returns) });
  const r = q * arrive(t, researcher);
  personMark(960, 330, { alpha: r });
  nameText(L("研究员", "The researcher"), 920, 330, { align: "right", alpha: r });
  link(960, 362, 960, 422, {
    width: WEIGHT,
    alpha: q * arrive(t, actual),
    draw: { t, at: actual },
  });
  const m = q * arrive(t, summary);
  documentMark(880, 670, 70, 88, { alpha: m, rows: 3 });
  agentMark(1050, 714, { alpha: m });
  link(1028, 714, 958, 714, { width: WEIGHT, alpha: m, end: false });
  nameText(L("智能体的摘要", "The Agent's summary"), 965, 790, { alpha: m });
}

/* The three groups of checks (20.1, 20.2): the three pages of the guidelines' list as one mark, named with the must bar
 * ("必查"); the third group opens under it, its three checks each a tick on its words; the rest of the list stays in
 * the guidelines, a page named so. The pile stands at the centre, named beside it; the checks stand below it in one
 * column at the left, its names reaching under the pile, in reading order, so each state stands balanced (D-69,
 * design.md §14 rule 3). The stage cuts in on
 * 「必查事项」 ("required checks") and the first check comes with 「其中包括」 ("Among them"), the start of its
 * own clause, so the pile stands alone under 2 s, drawn large enough to cover a twenty-fifth of the picture (the
 * engine's cover gates). */
const CHECK_SIZE = L(LABEL, NOTE),
  ROW_Y = L([610, 655, 700, 745], [650, 695, 740, 785]),
  BEND_Y = 572,
  SPINE_X = L(650, 640);
/* The three groups, three pages as one stroke: the two behind step up and left and stay closed (only the edges the page
 * in front leaves showing), the front one open with its rows, so its right edge is its own and the way to the third
 * group's checks leaves from it alone (reading-ch8.md finding 2; human-agent.md:106-108 is the third group). */
const PAGE = { w: 128, h: 160, step: 16 },
  // In English the pile stands 45 px left of where it began, and in Chinese its name 40 px further from it, so the pile
  // and its name do not pull the lit mass more than 90 px right while they stand alone (rule 3 as this release's engine
  // applies it); the Chinese pile keeps its place, so the first check's state covers a tenth of the band.
  // 20 px lower since the English audit of 9 December: the thought's picture (the page's tile over the pile, the pile
  // and its name, the first checks) stood 79 px above the content centre at its instants, 1.2 px past the engine's
  // 77.76 px limit; the tile moves with it, 60 px above the pile's top page.
  FRONT = [L(1066, 1060), L(368, 408)],
  NAME_GAP = L(60, 20);
function groupsMark(alpha) {
  const { w, h, step } = PAGE,
    [fx, fy] = FRONT,
    behind = [2, 1].map((k) => [fx - k * step, fy - k * step]);
  for (const [x, y] of [...behind, FRONT]) box(x, y, w, h, { fill: P.row, alpha, radius: 0 });
  stroke(
    () => {
      for (const [x, y] of behind) {
        ctx.moveTo(x + step, y + h);
        ctx.lineTo(x, y + h);
        ctx.lineTo(x, y);
        ctx.lineTo(x + w, y);
        ctx.lineTo(x + w, y + step);
      }
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + w, fy);
      ctx.lineTo(fx + w, fy + h);
      ctx.lineTo(fx, fy + h);
      ctx.closePath();
      for (let i = 0; i < 3; i++) {
        const ry = fy + h * (0.32 + (i * 0.5) / 3);
        ctx.moveTo(fx + w * 0.18, ry);
        ctx.lineTo(fx + w * (i % 2 ? 0.6 : 0.8), ry);
      }
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
}
const PILE_Y = (FRONT[1] - 2 * PAGE.step + FRONT[1] + PAGE.h) / 2,
  NAME_RIGHT = FRONT[0] - 2 * PAGE.step - NAME_GAP;
function threeStage(s, t, q) {
  if (q <= 0) return;
  const [three, said, evidence, approval] = ids(s, ["three", "version", "evidence", "approval"]),
    // Chinese says that the rest is in the guidelines (「其余细目见原文」); English, since the round-1 sheet, does not, so
    // "In the guidelines" follows 20.2's own last check within the thought.
    rest = en ? null : at(s, "rest"),
    version = cue(s, "包括", "Among them"),
    items = [version, evidence, approval],
    lead = q * arrive(t, three),
    name = L("三组必查事项", "Three groups of required checks");
  groupsMark(lead);
  force("must", NAME_RIGHT - widest(name) - 24, PILE_Y, 32, lead);
  nameText(name, NAME_RIGHT, PILE_Y, { align: "right", alpha: lead });
  // English, since the round-1 sheet, names no page aloud in the chapter: the collaboration page's tile, as the map
  // draws it, gold, stands over the pile with the list's own words, its way down to the pile's top page.
  if (en) {
    const pileX = FRONT[0] - 2 * PAGE.step + (PAGE.w + 2 * PAGE.step) / 2;
    tile(PAGES[5][1], pileX, L(256, 296), 384, lead, { edge: P.authority, h: 72, set: "pages" });
    link(pileX, L(294, 334), pileX, FRONT[1] - 2 * PAGE.step - 2, {
      width: WEIGHT,
      alpha: lead,
      end: false,
    });
  }
  // The way leaves the front page alone, down and across to the column's first row; each later row's way down the
  // column is drawn as it is said, so no part of the way waits for a name.
  const g = q * arrive(t, version),
    wayX = FRONT[0] + PAGE.w / 2;
  link(wayX, FRONT[1] + PAGE.h + 4, SPINE_X, ROW_Y[0], {
    route: "vhv",
    mid: BEND_Y,
    width: WEIGHT,
    alpha: g,
    draw: { t, at: version },
    end: false,
  });
  const place = (i) => [SPINE_X, ROW_Y[i]],
    drop = (i, alpha) =>
      i && line(SPINE_X, ROW_Y[i - 1], SPINE_X, ROW_Y[i], { color: P.line, width: WEIGHT, alpha });
  [
    L("核验在当前版本上运行", "Verification ran on the current version"),
    L("说法是否超出证据", "The claim stays inside its evidence"),
    L("决策负责人的明确批准", "The decision owner's explicit approval"),
  ].forEach((v, i) => {
    const a = q * arrive(t, items[i]),
      [x, y] = place(i);
    drop(i, Math.min(a, g));
    link(x, y, x + 30, y, { width: WEIGHT, alpha: a, end: false });
    // Each tick is drawn on its check's own words; the first check's name arrives before them, with its clause.
    check(x + 56, y, 26, { alpha: a, draw: { t, at: i ? items[i] : said }, width: WEIGHT });
    nameText(v, x + 90, y, {
      align: "left",
      alpha: a * listLevel(t, items, i),
      set: "checks",
      size: CHECK_SIZE,
    });
  });
  const r = q * (en ? completes(t, approval, 0.3) : arrive(t, rest)),
    [rx, ry] = place(3);
  drop(3, Math.min(r, g));
  link(rx, ry, rx + 30, ry, { width: WEIGHT, alpha: r, end: false });
  documentMark(rx + 40, ry - 20, 32, 40, { alpha: r, rows: 2 });
  nameText(L("细目见原文", "In the guidelines"), rx + 90, ry, {
    align: "left",
    alpha: r,
    color: P.muted,
    size: CHECK_SIZE,
  });
}

/* Checked output enters the authoritative system with its source and limits before it is a team fact (20.3): the
 * checked output, its source and limits as a record, the authoritative system, and the team's fact, an open ring that
 * stands solid once the source and limits are entered. The editions order the words differently, so each mark arrives
 * on its own words and each way when both its ends are there. */
function enteredStage(s, t, q) {
  if (q <= 0) return;
  const [output, source, entered] = ids(s, ["output", "source", "entered", "fact"]),
    lead = q * arrive(t, output),
    // In Chinese the source and the system come with their clause's first words, 「也要」 and 「来源和限度」, so the
    // checked output does not stand alone for over 1.5 s (the engine's cover gates).
    [srcAt, sysAt] = en
      ? [source, entered]
      : [cue(s, "也要", "its source"), cue(s, "来源和限度", "that work's authoritative system")],
    // The four stand in one column down the centre, top to bottom, each named at its right, so the column stands
    // centred whichever end the edition names first (D-69, design.md §14 rule 3; the engine's gates).
    // The English column 20 px left of where it began: on 9 December its finished state stood 50.7 px right of the
    // centre (the reviewers' 50 px), the English names at its right being the longer, and 30 px left of that its build
    // leaned 93 px left between "its source" and "that work's authoritative system", two names on the left and one on
    // the right, over the engine's 90 px for 1.5 s once the narration of 10 December moved it; at 925 the build leans
    // about 83 px and the finished state stands about 31 px right.
    X = L(930, 925),
    // Names alternate sides down the column: right, left, right, left. The column stands DY lower than it began, so the
    // output and its source do not stand high while the system is still to come.
    DY = 20,
    RIGHT = X + 72,
    LEFT = X - 72,
    way = (y1, y2, a, b) => {
      const w = Math.max(a, b);
      link(X, y1 + DY, X, y2 + DY, { width: WEIGHT, alpha: q * arrive(t, w), draw: { t, at: w } });
    };
  documentMark(X - 35, 305 + DY, 70, 90, { alpha: lead, rows: 3 });
  check(X - 57, 300 + DY, 26, { alpha: lead, draw: { t, at: output }, width: WEIGHT });
  nameText(L("检查过的输出", "Checked output"), RIGHT, 350 + DY, { align: "left", alpha: lead });
  const src = q * arrive(t, srcAt);
  recordMark(X - 40, 430 + DY, 80, 100, { alpha: src, rows: 3 });
  nameText(L("来源和限度", "Its source and limits"), LEFT, 480 + DY, {
    align: "right",
    alpha: src,
  });
  const sys = q * arrive(t, sysAt);
  tableMark(X - 50, 570 + DY, 100, 80, { alpha: sys, rows: 3, cols: 3 });
  nameText(L("这项工作的权威系统", "That work’s authoritative system"), RIGHT, 610 + DY, {
    align: "left",
    alpha: sys,
  });
  // The team's fact on its own words, which in Chinese open with 「长期作为」, before the anchor's 「团队的事实」.
  const factAt = cue(s, "长期作为团队的事实", "a durable team fact"),
    ring = q * arrive(t, factAt),
    solid = later(t, Math.max(source, entered), 0.25);
  neededRing(X, 730 + DY, { alpha: ring * (1 - solid), r: 30 });
  factMark(X, 730 + DY, { alpha: ring * solid });
  nameText(L("长期作为团队的事实", "A durable team fact"), LEFT, 730 + DY, {
    align: "right",
    alpha: ring,
  });
  way(399, 426, output, srcAt);
  way(534, 566, srcAt, sysAt);
  way(654, 696, sysAt, factAt);
}

scenes["20"] = function (s, t) {
  const [output] = ids(s, ["output"]),
    // On the list's own last words: 「必查事项」, "required checks" (until the round-1 sheet "checks the page").
    three = cue(s, "必查事项", "required checks");
  returnsStage(s, t, stageOut(t, three));
  threeStage(s, t, stageIn(t, three) * stageOut(t, output));
  enteredStage(s, t, stageIn(t, output));
};
