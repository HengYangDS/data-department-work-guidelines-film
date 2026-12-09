/* 24 when work may be called complete (deliver.md:52-74; evolve.md:14-76). Before standard, high-risk or repeated work is
 * called complete, the test, monitor, rule or recovery path stays in the existing system of responsibility; the rerun
 * passes its agreed checks, recorded with subject, version, environment and covered dates (an extension); complete may
 * be said only when every condition holds, which the model review lead checks before accepting the narrowed backtest
 * (an extension); a nearby state or a planned check does not count; learning aims at finding the next failure earlier;
 * the proposed rule is no trend yet, and practice admission needs a bounded trial, an owner and evidence of net benefit
 * (the proposal an extension); necessary safeguards do not wait for it; a rule is retired when it has lost its subject,
 * its user or its worth. Every change stands on an anchor of the script. This is the skeleton: nine stages and their
 * cuts, drawn in as each stage is written. */

import {
  PLACE,
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  builtNote,
  chartOf,
  completes,
  documentMark,
  extensionTag,
  force,
  gearMark,
  later,
  listArrive,
  neededRing,
  personMark,
  recordMark,
  refusedName,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "../../drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { builtLabel } from "../../case/text.js";
import { at } from "../../timing/anchors.js";
import { clauseStart, cue } from "../../timing/cues.js";
import { clamp, mix, ramp } from "../../timing/easing.js";
import { voiceTime } from "../../timing/pauses.js";
import { glide } from "../../timing/pace.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { ahead } from "../f26/marks.js";
import { scenes } from "../registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
/* Second pass (brief, 26 November 00:25): an entrance moved to an earlier word of its own thought: the first word of
 * segment s that starts at least 1.3 s before `own`, the entrance's own words, and never before `floor`, a word of the
 * same thought. */
const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};

/* 24.1: before complete is said, standard work, high-risk work and repeated work leave a test, a monitor, a rule and a
 * recovery path in the existing system of responsibility. The three kinds of work are a list on their words, gathered
 * by one line into the must bar and the four things (a check, a gear, a folded page, a way); under the four, one line
 * is the existing system; a time line carries the tick where complete is said, the system's way down to it. */
/* D-69, second pass: the three kinds stand as a triangle over the middle, the two tiers side by side and repeated work
 * under them, the tiers entering together on the first word and repeated work on the second, so the opening fills
 * its share of the band at once; the lines that gather them meet one bar, which leads down to the four things in a row,
 * the existing system's line and name under those, and the time line along the foot, complete at its right. */
const KIND = { x: [700, 1220, 960], y: [320, 320, 430], w: 300, h: 80 },
  ITEM_X = [690, 870, 1050, 1230],
  ITEM_Y = 560;
function leftStage(s, t, q) {
  if (q <= 0) return;
  const [standard, high, repeated, beforeComplete, mustLeave, home] = ids(s, [
      "standard",
      "high",
      "repeated",
      "before-complete",
      "must-leave",
      "system",
    ]),
    // Moved: 高风险档 / "high-risk" enters with 标准档 / "standard"; repeated work 1.3 s before its words, not before
    // high-risk's.
    kinds = [standard, soon(s, high, standard), soon(s, repeated, high)],
    items = ids(s, ["test", "monitor", "rule-asset", "recovery"]);
  [L("标准档", "Standard"), L("高风险档", "High-risk"), L("反复出现的工作", "Repeated work")].forEach((name, i) =>
    tile(name, KIND.x[i], KIND.y[i], KIND.w, q * listArrive(t, kinds, i), { set: "kinds", h: KIND.h }),
  );
  const g = q * arrive(t, repeated),
    m = q * arrive(t, mustLeave),
    gy = KIND.y[2] + KIND.h / 2 + 24;
  // The gathering: each kind's line down to one bar.
  line(KIND.x[0], KIND.y[0] + KIND.h / 2, KIND.x[0], gy, { color: P.line, width: WEIGHT, alpha: g });
  line(KIND.x[1], KIND.y[1] + KIND.h / 2, KIND.x[1], gy, { color: P.line, width: WEIGHT, alpha: g });
  line(KIND.x[2], KIND.y[2] + KIND.h / 2, KIND.x[2], gy, { color: P.line, width: WEIGHT, alpha: g });
  line(KIND.x[0], gy, KIND.x[1], gy, { color: P.line, width: WEIGHT, alpha: g });
  link(960, gy, 960, ITEM_Y - 24, { width: WEIGHT, alpha: m, draw: { t, at: mustLeave }, end: false });
  const marks = items.map((when) => q * arrive(t, when));
  check(ITEM_X[0], ITEM_Y, 30, { alpha: marks[0], draw: { t, at: items[0] }, width: WEIGHT });
  gearMark(ITEM_X[1], ITEM_Y, 20, { alpha: marks[1], turn: clamp((voiceTime(t) - voiceTime(arriveAt(items[1]))) / 3) * (Math.PI / 2) });
  documentMark(ITEM_X[2] - 22, ITEM_Y - 28, 44, 56, { alpha: marks[2], rows: 2 });
  link(ITEM_X[3] - 36, ITEM_Y - 16, ITEM_X[3] + 36, ITEM_Y + 20, { route: "hv", width: WEIGHT, alpha: marks[3], draw: { t, at: items[3] } });
  [L("测试", "Test"), L("监控", "Monitor"), L("规则", "Rule"), L("恢复路径", "Recovery path")].forEach((name, i) =>
    nameText(name, ITEM_X[i], ITEM_Y + 60, { alpha: q * listArrive(t, items, i), size: NOTE, set: "left" }),
  );
  const sys = q * arrive(t, home),
    homeName = L("现有的责任体系", ["The existing system", "of responsibility"]),
    hy = ITEM_Y + L(136, 150),
    sw = Math.max(...[homeName].flat().map((v) => measure(v, LABEL)));
  line(ITEM_X[0] - 40, ITEM_Y + 102, ITEM_X[3] + 40, ITEM_Y + 102, { color: P.line, width: WEIGHT, alpha: sys });
  // Centred on the axis, though the other two-line must labels stand flush left with their bars (the English reading of
  // the 85ea26e9 preview, minor list): flush left, its two lines ran unevenly to the axis and the frame audit refused
  // them (ragged_columns, ch6-11 en 446.87-449.37 s, offsets 0 and -25.1).
  force("must", 960 - sw / 2 - 24, hy, L(36, 64), sys);
  nameText(homeName, 960, hy, { alpha: sys });
  const done = q * arrive(t, beforeComplete),
    ty = 770;
  line(300, ty, 1620, ty, { color: P.line, width: WEIGHT, alpha: done });
  line(1480, ty - 16, 1480, ty + 16, { color: P.ink, width: WEIGHT, alpha: done });
  nameText(L("完成", "Complete"), 1480, ty + 46, { alpha: done });
  // The system's way runs from its line's right end along and down to the time line, before complete.
  link(ITEM_X[3] + 40, ITEM_Y + 102, 1360, ty - 8, { route: "hv", width: WEIGHT, alpha: sys, draw: { t, at: home } });
}

/* 24.2: the rerun passes the agreed checks (an extension, derivation-2026-11-23.md:240): the rerun's card, three ticks
 * drawn as "passes the agreed checks" is said, and its record, a ruled page whose four rows are named on their words
 * (subject, version, environment, covered dates), the extension tag on the record. */
/* D-69, second pass: the rerun's card, enlarged, stands left of the middle; the three checks and their name stand at
 * its right from the card's own words (moved: the checks enter with the card, never more than 1.4 s ahead of
 * 「通过了约定的检查」), so the opening fills its share of the band; the record hangs under the checks, its four rows
 * named at its left, and 「都有记录」 under it. */
const FIELD_Y = [620, 660, 700, 740];
function passesStage(s, t, q) {
  if (q <= 0) return;
  const [rerun, passes, recorded] = ids(s, ["rerun", "passes", "record"]),
    fields = ids(s, ["subject", "version", "environment", "dates"]),
    lead = q * arrive(t, rerun),
    cx = 560;
  illustrative(lead);
  backtestCard(cx, 340, 520, 240, { alpha: lead, name: 0, rise: 150 });
  nameText(L("重新运行的回测", "The rerun"), cx + 260, FIELD_Y[0], { alpha: lead });
  // The checks and their name enter with the card, on its words, unless those come more than 1.4 s before their
  // own (the film's lead of 1.5 s, with the margin `early` keeps); then 1.4 s before them (pass 041f: on the first word
  // 1.3 s before their own words, they came 0.2 s after the card in Chinese and the stage leaned left of its rest for
  // half a second, the Chinese reading of 041e, finding 1; here the card's words come 1.6 s before theirs, and both
  // begin in the same frame, as the pause holds the card's to just after the thought's first word).
  const pAt = Math.max(rerun, passes - 1.4),
    ok = q * arrive(t, pAt);
  [1130, 1180, 1230].forEach((x, i) => check(x, 410, 30, { alpha: ok, draw: { t, at: pAt + 0.15 * i }, width: WEIGHT }));
  nameText(L("通过了约定的检查", "Passes the agreed checks"), 1110, 470, { align: "left", alpha: ok, size: NOTE });
  link(1140, 500, 1140, 552, { width: WEIGHT, alpha: ok, draw: { t, at: pAt } });
  const r = q * arrive(t, fields[0]);
  recordMark(1110, 560, 120, 210, { alpha: r, rows: 0 });
  // In English the tag stands 12 px further right, 10 px clear of the checks' way's end dot.
  extensionTag(L(1310, 1322), 532, r);
  [L("对象", "Subject"), L("版本", "Version"), L("环境", "Environment"), L("覆盖的日期", "Covered dates")].forEach((name, i) => {
    const a = q * arrive(t, fields[i]);
    line(1130, FIELD_Y[i], 1210, FIELD_Y[i], { color: P.evidence, width: WEIGHT, alpha: a });
    nameText(name, 1086, FIELD_Y[i], { align: "right", alpha: q * listArrive(t, fields, i), set: "fields" });
  });
  nameText(L("都有记录", "Recorded"), 1170, 802, { alpha: q * arrive(t, recorded), color: P.evidence });
}

/* 24.3 to 24.5: complete may be said only when every condition holds (deliver.md:54-64): the heading with its must bar;
 * the six conditions in the guidelines' order, one row each, ticked as each is said, a list on its words; the
 * condition for the last, "where human acceptance is required", muted before it. Each condition is the whole sentence
 * the narration says (the echo-cuts sheet, row 18, approved 29 November, D-90). A nearby state and a planned check,
 * each refused by its cross, at the right, as 24.5 says they satisfy none of it. */
/* D-69: the list stands in the middle under its heading, its frame (a left line and a top rule) as wide as its
 * widest row in each edition (the English fourth row on two lines); the nearby state and the planned check stand in
 * one row under the list, each refused by its cross, as 24.5 says them after the list. */
// The 035i pass (28 November): every condition on one line in both editions, at one pitch of 66 px, and the muted
// qualifier of the last 66 px under the fifth and 40 px over its own row (the 035h readers: the Chinese fifth stood
// 14 px further down than the rest; the English gaps ran 37, 38, 26, 27 and 23 px and its three-line fourth condition
// split "uncovered cases"). The English fourth condition has no setting in two or three lines that keeps the wrapping
// rule and divides no phrase ("Risks, limits, uncovered cases" / "and follow-up ownership are recorded": 0.77 of the
// wider line; with "are recorded" alone on a third line, 0.43), so it stands on one line (752 px), the English list
// 70 px further left, its frame's top rule as wide as that line and its heading centred over the frame (below), so its
// box stands within 50 px of x 960 (+42 px) and its mass within 90 px (-75 px at most; with the list at 550 and the
// heading at the names' edge, the box read +14 px but the mass -132 px).
// Pass 035q: the Chinese conditions as whole sentences, the widest now the fourth (542 px, 444 before); the frame's top
// rule is as wide as that line, as in English, the list 30 px further left and the heading centred over the frame, as
// in English, so the box stands where it stood against x 960 and the short rows' mass is answered while the list builds
// (with the heading at the frame's left and the list 48 px further left, the mass stood 99 to 105 px left for 5 s).
const COND_Y = [338, 404, 470, 536, 602, 708],
  COND = { x0: L(690, 590), w: L(612, 824), refused: 810 };
// The rule beside the heading: its words RULE_GAP right of 完成 / "Complete", its must bar BAR before them.
const RULE_GAP = 64,
  BAR = 24;
function conditionsStage(s, t, q) {
  if (q <= 0) return;
  const [complete, allHold, near, planned] = ids(s, ["complete", "all-hold", "near", "planned"]),
    conds = ids(s, ["deliverable", "criteria", "verified", "recorded", "lifecycle", "human-accepted"]),
    lead = q * arrive(t, complete),
    x0 = COND.x0;
  // The heading stands centred over the frame (English since the 035i pass, Chinese since 035q), so the mass of the
  // list's left-hand column is answered (at the names' edge, x0 + 70, it read -89 px as the English fourth line joined).
  // Pass 035r: it grows from that centre. 完成 / "Complete" enters with the frame on its words, centred where the whole
  // heading will stand; on the rule's words it glides to its place (the shared structural glide) and the must bar and
  // the rule join at its right as it clears them. At its place it stood 0.6 s at the frame's left with the stage 97 px
  // left (the Chinese reading of 035q, finding 1); without the frame, the word alone was gated empty and thin (fewer
  // than three firm marks). The English rule, which entered on "only", 0.4 s before its words, so the frame would not
  // lean, now enters on its own.
  // Pass 035t: the rule and its bar join on their own words at their places beside the word, and the three glide to
  // their place together, so the word never glides alone and no part ever stands nearer it than at rest. In 035r and
  // 035s the word glided alone and the rule joined as it cleared the word's way, and the stage leaned with the word:
  // to 88 px left in Chinese and 100 px in English by lit pixels, 47 and 51 px by the engine's cells (the readings of
  // 035s: 86 and past 40 px). With the frame's left line on the rule's words instead, the frame held two firm marks
  // through the word's 0.6 to 1.0 s alone (the engine's thin speech) and, in Chinese, still leaned 88 px.
  const head = L("完成", "Complete"),
    holds = L("条件必须全部成立", "Every condition holds"),
    headW = measure(head, LABEL),
    hx = x0 + (COND.w - headW - RULE_GAP - measure(holds, LABEL)) / 2,
    holdX = hx + headW + RULE_GAP,
    // 完成 / "Complete" enters centred over the frame where the whole row fits beside it from the glide's start
    // (English); where it does not (Chinese, since 035q's whole sentences), it enters as near the centre as lets the
    // rule's end stand inside the frame's top rule as it fades in on its words (pass 041f: centred, the faint rule's
    // last character stood up to 15 px past the line for 0.13 s, the Chinese reading of 041e, finding 2; fading in
    // only once inside, it was legible 0.2 s after 条, as late as 035s's item 1 found it).
    away = Math.min(x0 + (COND.w - headW) / 2 - hx, x0 + COND.w - holdX - measure(holds, LABEL)),
    shift = away * (1 - glide(t, arriveAt(allHold), away)),
    joins = q * arrive(t, allHold);
  line(x0, 304, x0, 740, { color: P.line, width: WEIGHT, alpha: lead });
  line(x0, 304, x0 + COND.w, 304, { color: P.line, width: WEIGHT, alpha: lead });
  nameText(head, hx + shift, 272, { align: "left", alpha: lead });
  force("must", holdX - BAR + shift, 272, 36, joins);
  nameText(holds, holdX + shift, 272, { align: "left", alpha: joins });
  [
    L("交付物在约定的位置", "The deliverable is at the agreed location"),
    L("每项完成标准都满足", "Every completion criterion is met"),
    L("与说法相符的当前核验已经运行并通过", "Current verification matching the claim has run and passed"),
    null,
    L("达到了约定的生命周期状态", "The agreed lifecycle state is reached"),
    L("经授权的人已经验收", "An authorized person has accepted the result"),
  ].forEach((name, i) => {
    const a = q * arrive(t, conds[i]);
    check(x0 + 30, COND_Y[i], 26, { alpha: a, draw: { t, at: conds[i] }, width: WEIGHT });
    if (name) nameText(name, x0 + 70, COND_Y[i], { align: "left", alpha: q * listArrive(t, conds, i), set: "conditions", size: NOTE });
    // The fourth, said over about four seconds, joins in its parts as they are said.
    else
      builtNote(
        t,
        s,
        ["recorded", L(["风险、", "限度、", "未覆盖的情况", "和后续负责人", "都已记录"], ["Risks, ", "limits, ", "uncovered cases ", "and follow-up ownership ", "are recorded"])],
        x0 + 70,
        COND_Y[i],
        { valign: "middle", width: Infinity, alpha: q * listLevel(t, conds, i) },
      );
  });
  // The qualifier enters on its own words, which are said before the row's (the English reading of the 035h preview,
  // finding 1: on the row's anchor it came 1.6 s after "where", after a still of 3.3 s).
  nameText(L("需要人验收时", "Where human acceptance is required"), x0 + 70, COND_Y[5] - 40, {
    align: "left",
    alpha: q * arrive(t, cue(s, "需要人验收时", "where human acceptance is required")),
    color: P.muted,
    size: NOTE,
  });
  // A nearby state or a planned check satisfies none of it: each refused, in one row centred under the list (the 035j
  // reader: centred on the frame it stood 43 px left of the list's centre in English, 30 px in Chinese).
  const refused = [L("接近的状态", "A nearby state"), L("计划中的检查", "A planned check")],
    widths = refused.map((v) => measure(v, NOTE) + 40),
    gap = 80;
  let rx = COND.x0 + COND.w / 2 - (widths[0] + gap + widths[1]) / 2;
  [near, planned].forEach((when, i) => {
    refusedName(refused[i], rx, COND.refused, { align: "left", alpha: q * arrive(t, when), size: NOTE });
    rx += widths[i] + gap;
  });
}

/* 24.6: the acceptor checks the narrowed backtest against the conditions and accepts it (an extension,
 * derivation-2026-11-23.md:241): the model review lead in gold outline (design.md §2, row 3), the card dashed with its
 * tag, its dates under it as a band, covered in blue and unproved in rust, each named on its words; acceptance a gold
 * tick on the card; under it, the researcher's way to the vendor for the missing snapshots, an open place. */
/* D-69: the acceptor stands at the middle from the first word, the narrowed card over it, its gold way up to the card,
 * and the dates over the card, so each arrival stands centred; the researcher's way to the vendor runs under all. */
const DATES = chartOf({ x0: 740, x1: 1180, axis: 300, cy: 300, sy: 0.3 }),
  GAP = [(DATES.window[0] + DATES.window[1]) / 2, DATES.window[1]],
  ACC = { band: 290, card: 330, cardH: 150, person: L(640, 600), way: L(770, 730), cardX: L(760, 790) };
function acceptStage(s, t, q) {
  if (q <= 0) return;
  const [acceptor, compares, accepted, narrowed, covers, unproved, researcher, vendor, missing] = ids(s, [
      "acceptor",
      "compares",
      "accepted",
      "narrowed",
      "covers",
      "unproved",
      "researcher",
      "vendor",
      "missing",
    ]),
    lead = q * arrive(t, acceptor);
  illustrative(lead);
  personMark(960, ACC.person, { color: P.authority, alpha: lead, outline: true });
  // Build-up pass, Chinese: 「对照这些条件」 stands over the acceptor at the left of the gold way and 「验收了」 at its right,
  // so the two read as the narration says them, and the acceptor's first names span the stage's opening.
  nameText(L("模型复核负责人", "The model review lead"), 1000, ACC.person - L(0, 14), { align: "left", alpha: lead });
  nameText(L("对照这些条件", "Against them"), L(936, 920), L(ACC.card + ACC.cardH + 44, ACC.person - 14), { align: "right", alpha: q * arrive(t, compares), size: NOTE, color: P.muted });
  // Second pass, Chinese: the card and its tag enter on 「对照这些条件」, the comparison the card is the object of, about
  // 1.7 s before its own words; 「对照这些条件」 stands within reach of the card (90 px under it), so the card is named
  // from its first frame. The card's name keeps its own words. In English the card's words come 1.3 s after the
  // acceptor's, and it keeps its entrance.
  const cAt = L(soon(s, narrowed, compares, 1.35), narrowed),
    c = q * arrive(t, cAt);
  // In Chinese the card and its tag stand 30 px further left, so the card's first state, with the acceptor alone under
  // it, stays within 90 px of the middle.
  backtestCard(ACC.cardX, ACC.card, 340, ACC.cardH, { alpha: c, name: 0, dashed: 1, rise: 80 });
  extensionTag(ACC.cardX + 460, ACC.card + 30, c, "left");
  nameText(L("收窄后的回测", "The narrowed backtest"), ACC.cardX - 20, ACC.card + ACC.cardH / 2, { align: "right", alpha: q * arrive(t, narrowed) });
  // Acceptance, a gold tick on the card, from the acceptor up to it.
  const ok = q * arrive(t, accepted);
  link(960, ACC.person - 52, 960, ACC.card + ACC.cardH + 8, { color: P.authority, width: WEIGHT, alpha: ok, draw: { t, at: accepted } });
  check(1080, ACC.card + 40, 36, { color: P.authority, alpha: ok, draw: { t, at: accepted }, width: WEIGHT });
  nameText(L("验收了", "Accepts it"), L(984, 940), L(ACC.card + ACC.cardH + 44, (ACC.person - 52 + ACC.card + ACC.cardH + 8) / 2), { align: L("left", "right"), alpha: ok, size: NOTE, color: P.authority });
  // Its dates: covered in blue, unproved in rust. The unproved ones are the dates with no delivery kept, placed by
  // chapter 8's rule (proto-ch8 f21/c.js, f22/a.js): the second half of the corrected window on the same time scale.
  const cov = q * arrive(t, covers),
    un = q * arrive(t, unproved);
  line(DATES.x0, ACC.band, GAP[0] - 10, ACC.band, { color: P.evidence, width: WEIGHT * 2, alpha: cov });
  line(GAP[0], ACC.band, GAP[1], ACC.band, { color: P.unknown, width: WEIGHT * 2, alpha: un });
  line(GAP[1] + 10, ACC.band, DATES.x1, ACC.band, { color: P.evidence, width: WEIGHT * 2, alpha: cov });
  // Reading of 26 November (finding 6): each name in its part's colour, blue for the covered dates and rust for the
  // unproved, as the sheet says.
  nameText(L("覆盖哪些日期", "Which dates it covers"), DATES.x0 - 20, ACC.band, { align: "right", alpha: cov, size: NOTE, color: P.evidence });
  nameText(L("哪些仍未证明", "Which remain unproved"), DATES.x1 + 20, ACC.band, { align: "left", alpha: un, size: NOTE, color: P.unknown });
  // The missing snapshots, which the researcher obtains from the vendor.
  const r = q * arrive(t, researcher),
    v = q * arrive(t, vendor),
    m = q * arrive(t, missing);
  personMark(700, ACC.way, { alpha: r });
  nameText(L("研究员", "The researcher"), 666, ACC.way + 4, { align: "right", alpha: r });
  link(740, ACC.way, 1150, ACC.way, { width: WEIGHT, alpha: v, draw: { t, at: vendor } });
  documentMark(1160, ACC.way - 36, 58, 74, { alpha: v, rows: 2 });
  nameText(L("供应商", "The vendor"), 1236, ACC.way + 4, { align: "left", alpha: v });
  neededRing(950, ACC.way - 42, { alpha: m });
  nameText(L("缺失的快照", "The missing snapshots"), 950, ACC.way + 38, { alpha: m, size: NOTE });
}

/* 24.7: the aim of learning (evolve.md:14-15): the next failure, a rust ring, and the three aims, each on its words;
 * the file count's growth, a pile of pages, refused by its cross. */
/* D-69: the stage stands 90 px lower than before, so its content is centred in height while the three aims stand
 * alone, and the aims and the way they meet stand 30 px further left (20 px in English), so the row is centred with
 * the next failure; that way hangs from the title's rule. */
const AIM_X = L([800, 1120, 1440], [762, 1117, 1472]),
  AIM_W = L(300, 340),
  SPINE = L(620, 580),
  LY = 90;
function learnStage(s, t, q) {
  if (q <= 0) return;
  const [purpose, next] = ids(s, ["purpose", "next"]),
    aims = ids(s, ["earlier", "easier", "less-rescue"]),
    // Build-up pass, Chinese: the second aim enters on the first word at most 0.9 s before its own words, in the same
    // clause, so the stage does not lean left on the next failure and the first aim for two seconds. Each aim keeps its
    // list level on its own words: the first steps back only when the second's words are said.
    enter = [aims[0], L(soon(s, aims[1], aims[0], 0.9), aims[1]), aims[2]],
    lead = q * arrive(t, purpose),
    // The title heads the whole row, the next failure and its three aims, and its rule spans that row, from the next
    // failure's ring to the last aim, the title centred on it (second pass of 27 November; the readings of the 0.35.0
    // preview: centred at x 990 over a rule from the way the aims meet, it stood over 110 px left of its rule). A rule
    // over the aims alone, the title on it, leaned the opening's mass right (balance-builds: 2.1 s).
    nx = 470,
    rule = [nx - 30, AIM_X[2] + AIM_W / 2];
  nameText(L("学习的目的", "The aim of learning"), (rule[0] + rule[1]) / 2, LY + 290, { alpha: lead });
  // The way the aims meet hangs from the title's rule.
  line(SPINE, LY + 330, SPINE, LY + 510, { color: P.line, width: WEIGHT, alpha: lead });
  // The title's rule spans the aims' row, so the stage holds one extent while the aims arrive.
  line(rule[0], LY + 330, rule[1], LY + 330, { color: P.line, width: WEIGHT, alpha: lead });
  const n = q * arrive(t, next);
  box(nx - 30, LY + 440, 60, 60, { stroke: P.unknown, width: WEIGHT, alpha: n, radius: 30 });
  nameText(L("下一次失败", "The next failure"), nx, LY + 540, { alpha: n });
  link(nx + 34, LY + 470, SPINE, LY + 470, { width: WEIGHT, alpha: q * arrive(t, aims[0]), draw: { t, at: aims[0] }, end: false });
  // In Chinese the third aim in two texts side by side, as 17's advice stands: since the v10.1.3 retake 「更少依赖人工补救。」
  // is a whole caption cue, which one label may not repeat whole (the engine's sync audit).
  [L(["更早被发现"], ["Earlier"]), L(["更容易判断"], ["Judge it more easily"]), L(["更少依赖", "人工补救"], ["Need less manual rescue"])].forEach((pieces, i) => {
    const a = q * arrive(t, enter[i]) * listLevel(t, aims, i);
    tile([], AIM_X[i], LY + 470, AIM_W, a, { edge: P.ink });
    pieces.reduce((x, piece) => {
      nameText(piece, x, LY + 470, { align: "left", alpha: a, size: NOTE, set: "aims" });
      return x + measure(piece, NOTE);
    }, AIM_X[i] - measure(pieces.join(""), NOTE) / 2);
  });
  // The stack of files 「让文件变多」 / "Increase the file count" and its cross went with their words (v10.1.3, the
  // owner's D-74).
}

/* 24.8: someone proposes making the archiving of every delivery a department rule (an extension,
 * derivation-2026-11-23.md:242): a person, the archiving, and the proposed rule, a dashed tile with its tag; one anomaly,
 * a single rust point on a time line, refused as a trend; its pattern, impact and direction must be checked first, three
 * open places on their words, before the remedy, a gear. */
/* D-69: the person who proposes stands over the middle from the first word, the archiving under its left and the
 * proposed rule beside it at the right, both entering on the archiving's words, so the opening stands centred; the anomaly and its refused trend stand at the lower
 * left, and what must be checked first, with the remedy, at the lower right. */
function proposalStage(s, t, q) {
  if (q <= 0) return;
  const [someone, every, rule, anomaly, trend, mustCheck, remedy] = ids(s, [
      "someone",
      "archive-every",
      "dept-rule",
      "anomaly",
      "trend",
      "must-check",
      "remedy",
    ]),
    looks = ids(s, ["pattern", "impact", "direction"]),
    lead = q * arrive(t, someone),
    tw = L(380, 460),
    ty = 530;
  illustrative(lead);
  personMark(960, 390, { alpha: lead });
  // In English the name stands over the person, centred, so the person and the name stand on the middle before the archiving.
  nameText(L("有人提议", "Someone proposes"), L(1000, 960), L(386, 330), { align: L("left", "center"), alpha: lead });
  const e = q * arrive(t, every),
    ax = L(770, 730),
    rx = 1190;
  link(960, 436, ax, ty - 40, { route: "vh", width: WEIGHT, alpha: e, draw: { t, at: every } });
  tile(L("每次交付都存档", "The archiving of every delivery"), ax, ty, tw, e, { edge: P.ink });
  // Moved: the department rule enters up to 1.3 s ahead of 「部门的规则」 / "a department rule", never before the archiving,
  // nor before its own clause opens (`ahead`): since the round-0 sheet 「并定为部门的规则」 is a clause of its own, and on the
  // archiving's words the rule stood before it (the Chinese picture check of 9 December, 1233.90 s). In Chinese its
  // tile stands at PLACE from the archiving's words, so the stage's box holds its extent while the name waits for its
  // clause: with the tile on its clause alone the stage stood thin 2.1 s (the stretch's audit of the same day).
  const rAt = Math.max(soon(s, rule, every), ahead(s, "dept-rule", 1.3)),
    r = q * arrive(t, rAt),
    placed = L(Math.max(e * PLACE, r), r);
  link(ax + tw / 2, ty, rx - 178, ty, { width: WEIGHT, alpha: r, draw: { t, at: rAt } });
  // The tile's own marks (forms.js `tile`, dashed), its ground and edge at the tile's place and its name on its words.
  box(rx - 170, ty - 32, 340, 64, { fill: P.row, alpha: placed, radius: 8 });
  box(rx - 170, ty - 32, 340, 64, { stroke: P.authority, width: WEIGHT, alpha: placed, radius: 8, dash: [10, 8] });
  nameText(L("部门的规则", "A department rule"), rx, ty, { alpha: r, size: NOTE });
  extensionTag(rx + 170, ty - 66, r);
  // One anomaly is not yet a trend, at the lower left.
  // The anomaly's time line runs across the stage, so the stage keeps its extent while the rest arrives.
  // The time line and the dot lead their name by 0.45 s, inside the seat check's 0.6 s: on the retaken English timing
  // (27 November, 11:10) the proposal stood alone over the middle for 2.3 s, its box 70.6 px high.
  const a = q * arrive(t, anomaly),
    am = q * arrive(t, anomaly - 0.45),
    ay = 720;
  line(300, ay, 1620, ay, { color: P.line, width: WEIGHT, alpha: am });
  box(418, ay - 12, 24, 24, { fill: P.unknown, alpha: am, radius: 12 });
  // The anomaly's name over its dot, not under the line, and the refused trend 44 px further right: the stage's last state
  // stood at box y +60.4 px for the engine, its lowest mark this name (pass on proto-r1-11b).
  nameText(L("一次异常", "One anomaly"), 430, ay - 40, { alpha: a });
  refusedName(L("当作趋势", "A trend"), 560, ay - 64, { align: "left", alpha: q * arrive(t, trend), size: NOTE });
  // Checked first: its pattern, impact and direction; then the remedy, at the lower right.
  const m = q * arrive(t, mustCheck),
    checkName = L("必须先看清", "Must be checked");
  // The rings' row 74 px over the time line, so their names keep 10 px from it.
  const ry = ay - 74;
  force("must", 1020 - measure(checkName, NOTE) / 2 - 24, ry - 48, 30, m);
  nameText(checkName, 1020, ry - 48, { alpha: m, size: NOTE });
  // The three about the must line's centre, x 1020; in English 132 px apart, not 120, so "Impact" and "Direction"
  // stand 1.5 em and more apart (pass 041e: 29.9 px, 1.22 em, under 0.41.0's row floor).
  const pitch = L(120, 132);
  [L("规律", "Pattern"), L("影响", "Impact"), L("走向", "Direction")].forEach((name, i) => {
    const x = 1020 + (i - 1) * pitch,
      w = q * arrive(t, looks[i]);
    neededRing(x, ry, { alpha: w });
    nameText(name, x, ry + 48, { alpha: q * listArrive(t, looks, i), size: NOTE, set: "looks" });
  });
  const g = q * arrive(t, remedy);
  link(1060 + pitch, ry, 1360, ry, { width: WEIGHT, alpha: g, draw: { t, at: remedy } });
  gearMark(1400, ry, 26, { alpha: g });
  nameText(L("补救的办法", "A remedy"), 1460, ry, { align: "left", alpha: g });
}

/* 24.9: before a rule, template, tool, Agent workflow or platform mechanism becomes department practice (evolve.md:15-19,
 * 28-38): the kinds, one name; the way to department practice through a gate; at the gate, with its must bar, one of
 * three grounds must be established (an observed problem, a substantiated material risk, an applicable obligation, each
 * on its words), and, with its must bar, all three requirements (a bounded trial, a responsible owner, evidence of net
 * benefit), each on its words; the details in the guidelines, a page. */
/* D-69: the kinds, the way through the gate and department practice stand as one row across the middle, so the stage
 * is balanced while the kinds are said; the three grounds stand over the row and the three requirements under it, each
 * set with its must bar at the left and its way to the gate, one from above and one from below. */
// Second pass of 27 November: the Chinese kinds take 500 px, so 「规则、模板、工具、智能体工作流或平台机制」 stands on one
// line (491 px; no break at its marks keeps the wrapping rule); in English the must bars stand further left, so the
// first must line ("Must be established" until the round-1 sheet, now "Only once established" on one line, 244 px)
// ends 32 px clear of the grounds' line, as the grounds stand 30 px right of it (the bars stood at 420 until 9 December,
// which left it 12 px).
// In Chinese the tile enters with its name, at the opening of its own clause (「要成为部门的做法之前」), so it never stands
// empty (it stood empty 3.8 s: the 035k reader), and the way ends at the gate until then, its last 24 px to the tile
// drawn with the tile (it ran 32 px past the gate into nothing: the 035l reader). The tile is a note-size tile 160 px
// wide, as the film's other tiles, 24 px past the gate; the kinds stand 40 px from the gate. So the stage without the
// tile stands within 50 px of x 960 (box -44 px) and leans less when the tile lands: at the 035l places, with a
// label-size name in a 200 px tile 40 px past the gate, the mass read -69 to -84 px for 2.5 s, then +92 px for 1.25 s
// (the kinds 40 px further right: -2 to +50, then +131). The two must bars stand left of the kinds (560), so the
// finished stage stands within 50 px too. In English the requirements stand 12 px lower, so the kinds' second line,
// under the way, stands 33 px clear of "A bounded trial", not 21 px (035t, item 7).
// In English no tile and no last part of the way stand before "department practice": the tile stood from the stage's
// first words, empty, then at PLACE, 3.1 s before its name (round 1 of the December edition's review, EN-10). While it
// is to come, the kinds, the way and the gate stand `away` px further right, so the row is centred without the tile (its
// box stood 80 px left), and they glide to their places as the tile comes with its name; the English gate stands 24 px
// taller either way, so the row alone covers a tenth of the band (it read 8.5 %, the thin-runs gate).
const ADM = { y: 530, kx: L(640, 550), kw: L(500, 330), gx: L(1190, 1210), bw: L(160, 200), list: L(760, 730), bar: L(560, 400), gate: L(140, 120), away: L(0, 80) },
  GROUND_Y = [340, 390, 440],
  NEED_Y = [640, 690, 740].map((y) => y + L(0, 12));
function admissionStage(s, t, q) {
  if (q <= 0) return;
  const [kinds, practice, establish, require] = ids(s, ["kinds", "practice", "establish", "require"]),
    grounds = ids(s, ["problem", "risk", "obligation"]),
    needs = ids(s, ["trial", "owner", "benefit"]),
    lead = q * arrive(t, kinds),
    dx = ADM.away * (1 - glide(t, arriveAt(practice), ADM.away)),
    gx = ADM.gx + dx;
  const block = builtNote(
    t,
    s,
    ["kinds", L(["规则、", "模板、", "工具、", "智能体工作流", "或平台机制"], ["A rule, ", "template, ", "tool, ", "Agent workflow ", "or platform mechanism"])],
    ADM.kx + dx,
    // The kinds stand under the way, which starts at their left edge (below).
    ADM.y + L(36, 48),
    // In English the kinds take 430 px, where the shared setter keeps the wrapping rule with its break before "or",
    // not inside "Agent workflow" (27 November; the English reading of the 0.35.0 preview, item 5).
    // In both editions the five items join one by one on their own words, as the narration lists them. They stand under
    // the way, which starts at their left edge, so the way and the gate are named by the first item from the stage's
    // first words (the engine's seat check, 0.6 s). Joined whole on 「规则」, the Chinese stage stood still for 3.9 s while
    // they were said (the engine's motion audit, 536.20-540.10 s; the retaken timeline of 27 November). Until 035t
    // (item 7) the English lines joined whole on "A rule" and "or", so "tool," and "Agent workflow" stood 0.66 s and
    // 1.14 s before their words; built item by item at that place, left of the way, the way stood 0.7 s unnamed (the
    // seat check) and the stage leaned up to +205 px (cells), then +101 to +104 for 0.5 s. Under the way, the
    // English stage opens on the way, the gate, the tile and "A rule," and leans +100 px (cells) for 0.2 s until
    // "template," joins (504.15-504.30 s), where the whole first line leaned +40 px (cells) and +99 px (lit pixels) for
    // 1.8 s (504.15-505.95 s).
    { valign: "middle", width: L(ADM.kw, 430), alpha: q, wholeLines: false },
  );
  // The way to department practice and its gate stand with the stage, so it opens whole; the practice's name joins on
  // its words, with its tile (below).
  const p = q * arrive(t, practice);
  link(ADM.kx + dx, ADM.y, gx, ADM.y, { width: WEIGHT, alpha: lead, end: false });
  // The gate stands tall, from the grounds' row to the requirements', so the opening row fills its share of the band.
  line(gx, ADM.y - ADM.gate, gx, ADM.y + ADM.gate, { color: P.ink, width: WEIGHT, alpha: lead });
  // In Chinese the tile and its name enter together at the opening of their clause (above, ADM): entered so at the
  // earlier places, the opening's box ran from the kinds to the gate alone and read −130 px for the 4.3 s the name
  // waits (the engine's off_centre_builds, ch6-11 zh 535.93-540.23 s), and with the kinds and the gate 110 px right and
  // the gate 192 px tall it covered 7.4 % of the band (thin_runs). In English the tile, its last 40 px of way and its
  // name come together on "department practice", as the row glides to its place (above, ADM).
  if (en) {
    link(gx, ADM.y, gx + 40, ADM.y, { width: WEIGHT, alpha: p, end: false });
    box(gx + 40, ADM.y - 48, ADM.bw, 96, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: p, radius: 8 });
    nameText(["Department", "practice"], gx + 40 + ADM.bw / 2, ADM.y, { alpha: p });
  } else {
    const tileIn = q * arrive(t, clauseStart(practice));
    link(gx, ADM.y, gx + 24, ADM.y, { width: WEIGHT, alpha: tileIn, end: false });
    tile("部门的做法", gx + 24 + ADM.bw / 2, ADM.y, ADM.bw, tileIn, { edge: P.ink });
  }
  const est = q * arrive(t, establish);
  force("must", ADM.bar, GROUND_Y[1], 120, est);
  // Both must lines in ink, as every must line of the film stands (second pass of 27 November). English since the
  // round-1 sheet: "Only once established", one line of two parts, each on its own words, as the sentence says "only
  // once" before the grounds and "is established" after them. Broken after "Only once" it left one of its three words
  // on the last line (the engine's wrapping rule, 9 December); on one line it ends 32 px clear of the grounds' line.
  if (en)
    builtNote(t, s, ["establish", ["Only once ", "established"]], ADM.bar + 24, GROUND_Y[1], {
      valign: "middle",
      alpha: q,
      wholeLines: false,
    });
  else nameText("必须先确立", ADM.bar + 24, GROUND_Y[1], { align: "left", alpha: est, size: NOTE });
  [L("已观察到的问题", "An observed problem"), L("有依据的实质风险", "A substantiated material risk"), L("适用的义务", "An applicable obligation")].forEach(
    (name, i) => nameText(name, ADM.list, GROUND_Y[i], { align: "left", alpha: q * listArrive(t, grounds, i), set: "grounds" }),
  );
  line(ADM.list - 30, GROUND_Y[0], ADM.list - 30, GROUND_Y[2], { color: P.line, width: WEIGHT, alpha: q * arrive(t, grounds[0]) });
  const req = q * arrive(t, require),
    reqName = L("并要求", "Also required");
  force("must", ADM.bar, NEED_Y[1], 120, req);
  nameText(reqName, ADM.bar + 24, NEED_Y[1], { align: "left", alpha: req, size: NOTE });
  [L("有边界的试行", "A bounded trial"), L("负责人", "A responsible owner"), L("净收益的证据", "Evidence of net benefit")].forEach((name, i) =>
    nameText(name, ADM.list, NEED_Y[i], { align: "left", alpha: q * listArrive(t, needs, i), set: "needs" }),
  );
  line(ADM.list - 30, NEED_Y[0], ADM.list - 30, NEED_Y[2], { color: P.line, width: WEIGHT, alpha: q * arrive(t, needs[0]) });
  // Both sets lead to the gate before department practice: the grounds from above, the requirements from below. Each
  // way leaves its middle item and is drawn with it, so it never leads out of empty space (it stood 2.5 s from x 1013,
  // 306 px from its heading, before 「有依据的实质风险」 entered: the Chinese reading of the 035n preview, finding 4).
  const upper = q * arrive(t, grounds[1]),
    lower = q * arrive(t, needs[1]),
    // In English the grounds' way leaves 20 px right of their widest name and runs right to the gate, not from right of
    // the gate (the English reading of the 0.35.0 preview, item 9). In Chinese each way leaves 20 px right of the item it
    // joins: the lower one started under the upper, 166 px right of 「负责人」, and read as the set's way rather than the
    // owner's (the Chinese reading of the 035o preview, finding 4).
    wx = L(1013, 1125);
  link(wx, GROUND_Y[1], gx, ADM.y - ADM.gate - 2, { route: "hv", width: WEIGHT, alpha: upper, draw: { t, at: grounds[1] }, end: false });
  link(L(867, 1062), NEED_Y[1], gx, ADM.y + ADM.gate + 2, { route: "hv", width: WEIGHT, alpha: lower, draw: { t, at: needs[1] }, end: false });
  // The details' page. Chinese still says where they are (「细目见原文」); English, since the round-1 sheet, does not, so
  // its page takes 24.9's own last words, "are also required", and follows them within the thought.
  const d = q * (en ? completes(t, require, 0.25) : arrive(t, at(s, "details")));
  documentMark(gx + L(140, 60), 640, 60, 76, { alpha: d, rows: 3 });
  nameText(L("见原文", "Practice and Evolution"), gx + L(170, 90), 756, { alpha: d, size: NOTE });
}

/* 24.10: necessary safeguards do not wait for an incident or for practice admission (evolve.md:39-42): the safeguard
 * with its must bar, a time line with the incident (rust) and the admission (gold) later on it, the way to them refused;
 * the trial, a gear, chooses and verifies a proportionate implementation, and the narration's own negation set muted
 * under it, with no cross near it.
 * D-69: the safeguard stands over the middle from its first word; the time line runs under it, and the refused way drops
 * from the safeguard to the incident's tick, its cross on the way and the words at its left; the trial and its
 * implementation stand as one row under all. */
const GUARD = { y: 400, line: 540, row: 650 };
function safeguardStage(s, t, q) {
  if (q <= 0) return;
  const [safeguards, wait, trial, implementation, notDecide] = ids(s, [
      "safeguards",
      "wait",
      "trial-use",
      "implementation",
      "not-decide",
    ]),
    lead = q * arrive(t, safeguards);
  const name = L("必要的防护", "Necessary safeguards");
  force("must", 770, GUARD.y, 64, lead);
  tile(name, 960, GUARD.y, 320, lead, { edge: P.ink });
  const w = q * arrive(t, wait),
    incident = 1180,
    admission = 1340;
  line(520, GUARD.line, 1400, GUARD.line, { color: P.line, width: WEIGHT, alpha: w });
  line(incident, GUARD.line - 16, incident, GUARD.line + 16, { color: P.unknown, width: WEIGHT, alpha: w });
  line(admission, GUARD.line - 16, admission, GUARD.line + 16, { color: P.authority, width: WEIGHT, alpha: w });
  // From the safeguard's right end across and down to the incident's tick, the cross on the way down.
  link(1120, GUARD.y, incident, GUARD.line - 20, { route: "hv", width: WEIGHT, alpha: w, draw: { t, at: wait } });
  cross(incident, (GUARD.y + GUARD.line - 20) / 2 + 10, 22, { alpha: q * later(t, wait, 0.4), width: WEIGHT });
  // What the cross refuses, beside it: the words name the waiting and hold no negation.
  nameText(L("等出了事或做法准入之后才加", "Wait for an incident or for practice admission"), incident - 34, L(476, 482), {
    align: "right",
    alpha: w,
    size: NOTE,
    color: P.muted,
  });
  // Within existing authority, said after the refusal (the whole check of 9 December: the stage held still 3.7 s in
  // English and 3.8 s in Chinese while it was said): one muted name under the line, on its words.
  nameText(L("在现有权限内落实", "Within existing authority"), 960, GUARD.line + 34, {
    alpha: q * arrive(t, cue(s, "现有权限", "existing authority")),
    size: NOTE,
    color: P.muted,
  });
  // The trial: it chooses and verifies the implementation, not whether the obligation applies.
  const tr = q * arrive(t, trial),
    im = q * arrive(t, implementation),
    gx = L(640, 540);
  gearMark(gx, GUARD.row, 28, { alpha: tr, turn: clamp((voiceTime(t) - voiceTime(arriveAt(trial))) / 3) * (Math.PI / 2) });
  nameText(L("试行", "The trial"), gx, GUARD.row + 70, { alpha: tr });
  const nd = q * arrive(t, notDecide);
  if (L(true, false)) {
    link(gx + 46, GUARD.row, 840, GUARD.row, { width: WEIGHT, alpha: im, draw: { t, at: implementation } });
    tile("相称的实现方式", 1040, GUARD.row, 380, im, { edge: P.ink });
    nameText("不用来决定义务是否适用", 1040, GUARD.row + 72, { alpha: nd, size: NOTE, color: P.muted });
  } else {
    // "not whether the obligation applies." is a whole English caption cue, so the English is one name over it and the
    // cue before, broken so that no line is a cue: "Chooses and verifies a proportionate implementation, not / whether
    // the obligation applies", each part joining on its own words, so the noun phrase stays whole on line 1 (the English
    // reading of 26 November, finding 7; reading-ch9.md finding 8). No cross is within reach.
    const parts = ["Chooses and verifies a proportionate implementation, ", "not ", "whether the obligation applies"],
      wide = measure(parts[0] + parts[1], NOTE) + 2,
      left = gx + 150;
    link(gx + 46, GUARD.row, left - 8, GUARD.row, { width: WEIGHT, alpha: im, draw: { t, at: implementation } });
    box(left, GUARD.row - 48, wide + 48, 96, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: tr, radius: 8 });
    builtNote(
      t,
      s,
      [
        ["trial-use", parts.slice(0, 1)],
        ["not-decide", parts.slice(1)],
      ],
      left + 24,
      GUARD.row,
      { valign: "middle", width: wide, alpha: q },
    );
  }
}

/* 24.11: a rule that has lost its subject, has no user, duplicates a source of truth or costs more than it returns
 * should be retired (evolve.md:44-45): the rule, a page; the four, each on its words, one row; on "should be retired"
 * the page steps back to the line colour, with the should bar. No cross: one of the four holds a negation. */
/* D-69: the rule stands over the middle and the four reasons under it as two rows of two, in the order said, either
 * side of one spine down from the rule, so the stage is balanced while they arrive; 「就应当废止」 under them. */
// In English the tiles are 360 px wide and their columns 380 px apart (second pass of 27 November), so "Duplicates a
// source of truth" stands on one line (304 px; no two-line break of it keeps the wrapping rule).
const RETIRE_X = L([800, 1120], [770, 1150]),
  RETIRE_W = L(300, 360),
  // The stage 25 px lower than before, as the engine refused its state of four reasons at box y −54 px.
  RETIRE_Y = L([505, 595], [495, 609]);
function retireStage(s, t, q) {
  if (q <= 0) return;
  const [oldRule, retire] = ids(s, ["old-rule", "retire"]),
    four = ids(s, ["lost", "no-user", "duplicates", "costs"]),
    lead = q * arrive(t, oldRule),
    gone = ramp(t, arriveAt(retire), 0.6);
  // Reading of 26 November (finding 13): the rule's page 40 px lower, so the opening sits less high.
  documentMark(920, 335, 80, 100, { alpha: lead * mix(1, 0.62, gone), rows: 3 });
  nameText(L("一条规则", "A rule"), 896, 385, { align: "right", alpha: lead });
  link(960, 439, 960, RETIRE_Y[1], { width: WEIGHT, alpha: q * arrive(t, four[0]), draw: { t, at: four[0] }, end: false });
  [L("失去对象", "Has lost its subject"), L("没有人用", "Has no user"), L("与权威来源重复", "Duplicates a source of truth"), L("得不偿失", ["Costs more", "than it returns"])].forEach(
    (name, i) => {
      const col = i % 2,
        y = RETIRE_Y[i >> 1],
        x = RETIRE_X[col];
      tile(name, x, y, RETIRE_W, q * listArrive(t, four, i), { set: "retire", h: L(64, 96) });
    },
  );
  const r = q * arrive(t, retire),
    retireName = L("就应当废止", "Should be retired");
  force("should", 960 - measure(retireName, LABEL) / 2 - 24, L(695, 715), 36, r);
  nameText(retireName, 960, L(695, 715), { alpha: r });
}

scenes["24"] = function (s, t) {
  const [rerun, complete, acceptor, purpose, someone, kinds, safeguards, oldRule] = ids(s, [
    "rerun",
    "complete",
    "acceptor",
    "purpose",
    "someone",
    "kinds",
    "safeguards",
    "old-rule",
  ]);
  leftStage(s, t, stageOut(t, rerun));
  passesStage(s, t, stageIn(t, rerun) * stageOut(t, complete));
  conditionsStage(s, t, stageIn(t, complete) * stageOut(t, acceptor));
  acceptStage(s, t, stageIn(t, acceptor) * stageOut(t, purpose));
  learnStage(s, t, stageIn(t, purpose) * stageOut(t, someone));
  proposalStage(s, t, stageIn(t, someone) * stageOut(t, kinds));
  admissionStage(s, t, stageIn(t, kinds) * stageOut(t, safeguards));
  safeguardStage(s, t, stageIn(t, safeguards) * stageOut(t, oldRule));
  retireStage(s, t, stageIn(t, oldRule));
};
