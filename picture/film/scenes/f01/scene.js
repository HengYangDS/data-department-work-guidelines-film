/* 01 purpose: a backtest that looks strong. Who ran it on what, the correction the vendor made, what the backtest needed
 * and what today's series cannot show; then the department's work and the four things the guidelines keep apart. Every
 * change stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  axes,
  backtestCard,
  balanceMark,
  chartOf,
  correction,
  documentMark,
  extensionTag,
  factMark,
  gearMark,
  listArrive,
  personMark,
  recordMark,
  republication,
  tableMark,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line, measure, path, stroke, text } from "../../drawing/strokes.js";
import { SECOND } from "../../drawing/levels.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { titleSignature } from "../../framing/titles.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { mix, ramp } from "../../timing/easing.js";
import { STAGE_CUT, stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";

/* The case stands 10 px lower than first composed (D-70): without the card's glide its first still state (researcher,
 * card and series, before "looks strong" is said) stands long enough to be judged, and 10 px lower it keeps within
 * 50 px of y 510. */
const CASE_DY = 10;
const CHART = chartOf({ axis: 720 + CASE_DY, cy: 590 + CASE_DY });
const CARD = { x: 1240, y: 430 + CASE_DY, w: 360, h: 290 };
const ids = (s, names) => names.map((v) => at(s, v));
/* The opening: the case cuts in, and the signature (drawn outside the scene) leaves, as the voice begins, so no word
 * is spoken over the signature alone and the two never stand together; the researcher, the case's first mark, stands
 * from that cut (the films session's decision, 26 November 21:26). The cut is declared as the stage cuts are, a word's
 * time plus STAGE_CUT, so it falls on the voice's start. */
const voiceCut = (s) => s.voice_start - STAGE_CUT;

/* The case: researcher, series, backtest, the vendor's correction and the series the backtest ran on. */
function caseStage(s, t, q) {
  if (q <= 0) return;
  const c = CHART,
    [who, prices, run, strong] = ids(s, ["researcher", "prices", "backtest", "strong"]),
    [vendor, corrected, republished, used] = ids(s, ["vendor", "corrected", "republished", "used"]),
    [shown, where, extended] = ids(s, ["illustrative", "where", "extended"]);
  // The researcher stands at the top centre, so the stage opens balanced; the data and the result hang below.
  // The researcher comes with the voice, about 0.1 s before the first word of its clause and 0.2 to 0.4 s before
  // 「研究员」 / "researcher" (it came on that word); at the cut it stands at 0.6 of its ink and is whole 0.15 s later.
  const whoIn = q * arrive(t, Math.min(who, s.voice_start - 0.1)),
    vendorIn = q * arrive(t, vendor);
  personMark(960, 226 + CASE_DY, { alpha: whoIn, size: 1.15 });
  nameText(L("研究员", "Researcher"), 960, 304 + CASE_DY, { alpha: whoIn });
  // The series as published, on its axes, named as the chart's title. Where the backtest is said first (English), the
  // series comes in on "strategy", within its clause and under a second before "historical prices", so the card can
  // stand at its own place from its words and no stage glides (D-69, rule 2); otherwise on its own words.
  const strategy = s.words.find((w) => w.text.replace(/\W/g, "") === "strategy"),
    // In Chinese it comes 0.4 s before 「历史价格」, inside the clause the voice opens with, so the researcher, who now
    // comes with the voice, does not stand alone over the 1.5 s the sparse-run gate allows (1.6 s on the derived timing),
    // and the chart does not stand without the card for 1.5 s (the engine's mass audit).
    chartAt = run < prices && strategy ? strategy.start : prices - 0.4,
    chartIn = q * arrive(t, chartAt),
    fixed = arrive(t, corrected);
  axes(c, chartIn);
  // The axis runs on as one ground under the card, so the stage has its full width from the moment the chart arrives.
  line(c.x1, c.axis, CARD.x + CARD.w, c.axis, { color: P.line, width: WEIGHT, alpha: chartIn });
  correction(c, chartIn * fixed, { published: 0.62 });
  trace(c.published(), { alpha: chartIn * (1 - fixed) });
  nameText(L("历史价格", "Historical prices"), c.x0 + 14, c.axis - 322, {
    align: "left",
    alpha: chartIn,
  });
  // The backtest's result arrives on its own words, at its place beside the series; in Chinese 0.6 s before them, as the
  // chart does, inside the same clause, so the chart does not hold the weight at the left alone for 1.5 s.
  const cardAt = en ? run : run - 0.6,
    cardIn = q * arrive(t, cardAt),
    left = CARD.x;
  // The film's own beats (the strong result, the series it ran on) are drawn dashed as the narration says the film
  // extends the case, and the tag names them: two beats in either edition's order of words.
  const [first, second] = [Math.min(where, extended), Math.max(where, extended)];
  backtestCard(left, CARD.y, CARD.w, CARD.h, {
    alpha: cardIn,
    draw: { t, at: cardAt + 0.1 },
    on: ramp(t, used, at(s, "used", { end: true }) - used),
    dashed: ramp(t, first, 0.45),
  });
  // "The guidelines' illustration": its own figures, the researcher and then the vendor, beat as it is said.
  beats(t, 960, 226 + CASE_DY, 50, [shown], { alpha: whoIn });
  beats(t, c.x0 + 29, 237 + CASE_DY, 58, [at(s, "illustrative", { end: true })], {
    alpha: vendorIn,
  });
  link(960, 340 + CASE_DY, left + 90, CARD.y, {
    route: "vhv",
    mid: 382 + CASE_DY,
    color: P.line,
    width: WEIGHT,
    alpha: cardIn,
    draw: { t, at: cardAt },
  });
  nameText(L("看上去很好", "Looks strong"), left + CARD.w / 2, CARD.y + CARD.h + 40, {
    alpha: q * arrive(t, strong),
  });
  extensionTag(CARD.x + CARD.w, CARD.y - 40, q * ramp(t, second, 0.4));
  // The vendor and its correction: the published stretch steps back and the corrected one stands in rust over it,
  // named above its own highest point.
  documentMark(c.x0, 200 + CASE_DY, 58, 74, { alpha: vendorIn, rows: 2 });
  nameText(L("数据供应商", "Data vendor"), c.x0 + 100, 237 + CASE_DY, {
    align: "left",
    alpha: vendorIn,
  });
  const [a, b] = c.window,
    stretchTop = Math.min(
      ...c.revised(a, b).map(([, y]) => y),
      ...c.published(a, b).map(([, y]) => y),
    );
  nameText(L("更正", "Corrected"), (a + b) / 2, stretchTop - 30, {
    color: P.unknown,
    alpha: q * arrive(t, corrected),
  });
  // The republication stands on the time axis, after the stretch it changed.
  const againIn = q * arrive(t, republished);
  republication(c, againIn);
  nameText(L("重新发布", "Republished"), c.republished, c.axis + 44, {
    color: P.unknown,
    alpha: againIn,
  });
  // The series the backtest ran on: a rust way from the corrected series to the card, which turns the card's curve
  // to rust as its words end.
  link(c.x1 + 8, CARD.y + CARD.h / 2, left, CARD.y + CARD.h / 2, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * arrive(t, used),
    draw: { t, at: used },
  });
  // The case is the guidelines' illustration.
  illustrative(q * arrive(t, shown));
}

/* What the backtest needed and what today's series cannot show. The chart takes the whole stage: the series as first
 * published, the corrected stretch over it in rust and the republication after the decisions. The value each decision
 * needed is an open place above its time, on neither curve: neither the corrected series nor a value the department
 * has not shown it held can stand for it (data.md:72-74, 155-157). */
// 25 px right of centre (pass r1-11b): the series' lit weight lies left of its middle, and the engine's mass audit read
// the stage 101 to 106 px left for 3.3 to 3.8 s before the open places came.
const WIDE = chartOf({ x0: 365, x1: 1605, axis: 665, cy: 505, sy: 1.2 });
const RING_Y = WIDE.top - 66;
function thenStage(s, t, q) {
  if (q <= 0) return;
  const c = WIDE,
    [simulates, each, available, today, then] = ids(s, [
      "simulates",
      "each-time",
      "available",
      "today",
      "then",
    ]);
  axes(c, q);
  correction(c, q, { published: 0.62 });
  // "The Data Department's work": the published history, one signal from the world, lights in blue as the next stage's
  // subject is named; the corrected stretch is never lit, since blue is what is observed or recorded. The stage cuts
  // to the signals on their own words.
  const lit = at(s, "department"),
    pulse = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - lit) / 1.2))),
    [wa, wb] = c.window;
  for (const part of [c.published(c.x0, wa), c.published(wb, c.x1)])
    path(part, { color: P.evidence, alpha: q * pulse, width: WEIGHT + 4 * pulse });
  // "Signals from the world": the published history is named one, on its words, so the chart stays whole and balanced
  // until the department's work cuts in on its first output or quality.
  const signalX = 1450,
    signalY = c.published(signalX, signalX)[0][1];
  nameText(L("信号", "Signals"), signalX, signalY - 44, {
    color: P.evidence,
    alpha: q * arrive(t, at(s, "signals")),
  });
  republication(c, q);
  nameText(L("重新发布", "Republished"), c.republished, c.axis + 44, {
    color: P.unknown,
    alpha: q,
  });
  illustrative(q);
  // The decisions made before the correction, on one gold bracket under the axis, all before the republication. They
  // arrive with the stage, on the thought's first words, inside the clause that names them and 0.7 to 0.8 s ahead of
  // 「更正之前作出的决策」 / "decisions made before the correction" (the sync audit allows 1.5 s), so the case gives way
  // to a new name as the thought begins: on their own words the case's names held 1.16 s (zh) and 1.23 s (en) into
  // it (round 0 of the December edition, EN-11).
  const decIn = q * arrive(t, simulates),
    [d0, d1, d2] = c.decisions,
    under = c.axis + 40;
  stroke(
    () => {
      ctx.moveTo(d0, under - 14);
      ctx.lineTo(d0, under);
      ctx.lineTo(d2, under);
      ctx.lineTo(d2, under - 14);
      ctx.moveTo(d1, under - 14);
      ctx.lineTo(d1, under);
    },
    { color: P.authority, width: WEIGHT, alpha: decIn },
  );
  nameText(L("更正之前作出的决策", "Decisions made before the correction"), d1, under + 40, {
    color: P.authority,
    alpha: decIn,
  });
  // What each decision needed: a dashed stem from its time to an open place above both curves, drawn as one mark.
  const need = q * arrive(t, each);
  stroke(
    () => {
      for (const x of c.decisions) {
        ctx.moveTo(x, c.axis);
        ctx.lineTo(x, RING_Y + 18);
        ctx.moveTo(x + 18, RING_Y);
        ctx.ellipse(x, RING_Y, 18, 18, 0, 0, Math.PI * 2);
      }
    },
    { color: P.evidence, width: WEIGHT, alpha: need, dash: [8, 7] },
  );
  nameText(L("可以获得的数值", "Values available"), d1, RING_Y - 46, {
    color: P.evidence,
    alpha: q * arrive(t, available),
  });
  // Today's corrected series, the whole series as it stands (ink, with its corrected stretch in rust), is named in ink
  // at the end of the row of open places and joined down to it; the way from it to the open places is refused, the
  // cross carrying the refusal on a solid way.
  const todayIn = q * arrive(t, today),
    thenIn = q * arrive(t, then),
    name = L("今天这份更正后的序列", "Today’s corrected series"),
    nameLeft = d2 + 150,
    foot = c.revised(nameLeft + 60, nameLeft + 60)[0][1];
  nameText(name, nameLeft, RING_Y, { align: "left", alpha: todayIn });
  link(nameLeft + 60, RING_Y + 34, nameLeft + 60, foot - 12, {
    color: P.line,
    width: WEIGHT,
    alpha: todayIn,
    draw: { t, at: today },
  });
  line(d2 + 30, RING_Y, nameLeft - 18, RING_Y, { color: P.line, width: WEIGHT, alpha: thenIn });
  cross((d2 + 30 + nameLeft - 18) / 2, RING_Y, 26, { alpha: thenIn, width: WEIGHT });
}

/* The department's work: signals become judgments, data assets and actions that can be explained, checked and relied
 * on within clear limits. The qualities stand as one line under one bracket over all three outputs, each part on its
 * words: neither the narration nor charter.md:33-34 pairs a quality with one output. */
const OUTPUT_X = [620, 960, 1300],
  // The stage stands 55 px lower than first composed, so its opening (the signal over the first output, or over the
  // line of qualities in Chinese) and its whole keep their boxes within 50 px of y 510 (fourth pass, rule 3 judged
  // over the whole build-up).
  WORK_DY = 55;
function workStage(s, t, q) {
  if (q <= 0) return;
  // The signal, named in the chart before the cut, stands whole from it.
  const signal = q;
  const wave = [];
  for (let i = 0; i <= 48; i++)
    wave.push([
      900 + i * 2.5,
      286 + WORK_DY + 26 * Math.sin(i * 0.5) * Math.sin((i / 48) * Math.PI),
    ]);
  stroke(() => wave.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), {
    color: P.evidence,
    width: WEIGHT,
    alpha: signal,
  });
  nameText(L("信号", "Signals"), 960, 350 + WORK_DY, { alpha: signal });
  link(960, 380 + WORK_DY, 960, 408 + WORK_DY, { color: P.line, width: WEIGHT, alpha: signal });
  const outs = ids(s, ["judgments", "assets", "actions"]),
    firstOut = Math.min(...outs);
  const rail = q * arrive(t, firstOut);
  line(OUTPUT_X[0], 408 + WORK_DY, OUTPUT_X[2], 408 + WORK_DY, {
    color: P.line,
    width: WEIGHT,
    alpha: rail,
  });
  [L("判断", "Judgments"), L("数据资产", "Data assets"), L("行动", "Actions")].forEach(
    (name, i) => {
      const a = q * listArrive(t, outs, i),
        x = OUTPUT_X[i];
      link(x, 408 + WORK_DY, x, 432 + WORK_DY, {
        color: P.line,
        width: WEIGHT,
        alpha: a,
        draw: { t, at: outs[i] },
      });
      if (i === 0) balanceMark(x, 476 + WORK_DY, { alpha: a });
      if (i === 1) tableMark(x - 40, 448 + WORK_DY, 80, 56, { alpha: a });
      if (i === 2) gearMark(x, 476 + WORK_DY, 22, { alpha: a });
      nameText(name, x, 546 + WORK_DY, { alpha: a, set: "outputs" });
    },
  );
  const quality = ids(
      s,
      en
        ? ["explained", "checked", "relied", "limits"]
        : ["explained", "checked", "limits", "relied"],
    ),
    bracket = q * arrive(t, Math.max(firstOut, Math.min(...quality)));
  stroke(
    () => {
      ctx.moveTo(470, 588 + WORK_DY);
      ctx.lineTo(470, 606 + WORK_DY);
      ctx.lineTo(1450, 606 + WORK_DY);
      ctx.lineTo(1450, 588 + WORK_DY);
    },
    { color: P.line, width: WEIGHT, alpha: bracket },
  );
  // The line builds one part ahead of the voice, in either edition's order: each part stands at the second level from
  // the words of the part before it (the first from its own) and steps to full ink on its own words. Pass 041a: whole
  // at the second level from its first words, the line showed 「在明确的限度内」 and 「可以依靠」 1.74 s and 2.86 s before
  // their words, and "within clear limits" 1.55 s, over the film's lead of 1.5 s within a clause.
  const parts = en
      ? ["Explained, ", "checked ", "and relied on ", "within clear limits"]
      : ["能够解释、", "经得起核查、", "在明确的限度内", "可以依靠"],
    whole = parts.join("").trim();
  let left = 960 - measure(whole) / 2;
  parts.forEach((part, k) => {
    text(part, left, 650 + WORK_DY, LABEL, {
      alpha:
        q *
        arrive(t, quality[Math.max(0, k - 1)]) *
        mix(SECOND, 1, ramp(t, quality[k] - 0.1, 0.35)),
      whole,
      set: "qualities",
    });
    left += measure(part);
  });
}

/* The four things the guidelines keep apart: four columns that never merge, the dividers drawn as "tell apart" is
 * said. Facts and evidence share the blue of what is observed or recorded and are told apart by their marks: an
 * observed point, and a record that holds such points. */
const FOUR_X = [510, 810, 1110, 1410],
  // The group stands 15 px lower than first composed, so its opening state, the guidelines and their rule alone, keeps
  // its box within 50 px of y 510 (D-70); its dividers end 10 px higher, so 02's opening thought, which this stage
  // holds into, keeps its whole within the frame audit's 78 px of y 500.
  FOUR_DY = 15;
function fourStage(s, t, q) {
  if (q <= 0) return;
  const head = q * arrive(t, at(s, "guidelines")),
    apart = at(s, "apart");
  documentMark(960 - 34, 360 + FOUR_DY, 68, 86, { alpha: head, rows: 3 });
  // The name stands 12 px under the beat ring that swells round the document (its 10 px clearance).
  nameText(L("数据部门工作指南", "Data Department Work Guidelines"), 960, 500 + FOUR_DY, {
    alpha: head,
  });
  line(FOUR_X[0] - 150, 540 + FOUR_DY, FOUR_X[3] + 150, 540 + FOUR_DY, {
    color: P.line,
    width: WEIGHT,
    alpha: head,
  });
  // "Tell apart": the guidelines' document beats, and the columns follow, each divider with its column's name.
  beats(t, 960, 403 + FOUR_DY, 70, [apart], { alpha: head });
  const things = ids(s, ["facts", "responsibility", "action", "evidence"]);
  [
    [L("事实", "Facts"), P.evidence],
    [L("责任", "Responsibility"), P.authority],
    [L("行动", "Action"), P.ink],
    [L("证据", "Evidence"), P.ink],
  ].forEach(([name, color], i) => {
    const a = q * listArrive(t, things, i),
      x = FOUR_X[i];
    if (i)
      line(x - 150, 540 + FOUR_DY, x - 150, 710 + FOUR_DY, {
        color: P.line,
        width: WEIGHT,
        alpha: a,
      });
    // The marks stand 25 px and the names 50 px higher than first composed, the dividers 50 px shorter, so the whole
    // set's box keeps within 50 px of y 510 once all four stand (fourth pass).
    if (i === 0) factMark(x, 615 + FOUR_DY, { alpha: a });
    if (i === 1) personMark(x, 610 + FOUR_DY, { color, alpha: a, size: 1.25 });
    if (i === 2) gearMark(x, 615 + FOUR_DY, 28, { alpha: a });
    if (i === 3) recordMark(x - 34, 571 + FOUR_DY, 68, 88, { alpha: a });
    nameText(name, x, 690 + FOUR_DY, { color, alpha: a, set: "four" });
  });
}

scenes["01"] = function (s, t) {
  const first = voiceCut(s);
  // What the backtest needed cuts in on its thought's first words, 「回测模拟」 / "The backtest simulates" (EN-11).
  const needs = at(s, "simulates"),
    work = Math.min(
      ...ids(s, ["judgments", "assets", "actions", "explained", "checked", "relied", "limits"]),
    ),
    four = at(s, "guidelines");
  caseStage(s, t, stageIn(t, first) * stageOut(t, needs));
  thenStage(s, t, stageIn(t, needs) * stageOut(t, work));
  workStage(s, t, stageIn(t, work) * stageOut(t, four));
  fourStage(s, t, stageIn(t, four));
};
/* The opening's signature, drawn outside every scene as the cover's and the credits' are (playback.js), at the time,
 * place and opacity the scene gives it, so a check that weighs a scene's marks does not weigh it (the films session,
 * 26 November 20:55). It stands at the title card's place (`TITLE_DY`), which the cover shares. */
scenes["01"].outside = function (s, t) {
  // It leaves as the voice begins (it left 0.18 s after 「研究员」 / "researcher", 0.4 to 0.6 s later).
  const title = stageOut(t, voiceCut(s));
  if (title > 0) titleSignature(title, title);
};
