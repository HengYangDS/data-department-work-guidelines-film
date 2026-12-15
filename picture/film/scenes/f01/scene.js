/* 01 purpose: a backtest that looks strong. Who ran it on what, the correction the vendor made, what the backtest needed
 * and what today's series cannot show; then the department's work and the four things the guidelines keep apart. Every
 * change stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import {
  PLACE,
  WEIGHT,
  arrive,
  axes,
  backtestCard,
  chartOf,
  correction,
  documentBox,
  documentMark,
  extensionTag,
  factBox,
  factMark,
  listArrive,
  personBox,
  personMark,
  placeFor,
  recordBox,
  recordMark,
  republication,
  TICK,
  saidAt,
  trace,
} from "../../case/objects.js";
import { toneShare } from "../../drawing/colour.js";
import { link } from "../../drawing/links.js";
import { line, path, stroke } from "../../drawing/strokes.js";
import { SCREEN, STAGE_MIDDLE, attach, box, boxAt, column, place, row } from "../../layout.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { titleSignature } from "../../framing/titles.js";
import { beats } from "../../naming/lists.js";
import { NAME_GAP, nameBox, nameIn } from "../../naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at, ats } from "../../timing/anchors.js";
import { ramp } from "../../timing/easing.js";
import { STAGE_CUT, stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";
import { WORK_TRACE_W, workCut, workStage } from "./work.js";

/* The case stage's numbers are its frame and its marks' own sizes (layout-sheet.md): the body band's edges, the
 * backtest card's size, the header's top, the chart's band and the gaps the sheet declares. The chart and the card are
 * one row, the card's foot on the chart's axis; the chart's width, the card's place, the header columns and every
 * label's place are derived from them. */
const CASE_LEFT = 300,
  CASE_RIGHT = 1600,
  CASE_PERSON = 1.15, // the researcher's mark, at this share of its drawing
  CASE_DOC = box(58, 74), // the vendor's document: its page
  CASE_CARD_W = 360,
  CASE_CARD_H = 290,
  CASE_CARD_GAP = 160,
  CASE_HEADER_TOP = 199,
  CASE_BODY_TOP = 430,
  CASE_BAND_H = 300, // the chart's band: its axis under the band's top
  CASE_SERIES_CY = 170, // the series' middle in its band
  CASE_VENDOR_GAP = 42,
  CASE_TAG_GAP = 40, // the extension tag over the card's top-right corner
  CASE_ROW = place(
    row(
      [
        box(CASE_RIGHT - CASE_LEFT - CASE_CARD_W - CASE_CARD_GAP, CASE_BAND_H),
        box(CASE_CARD_W, CASE_CARD_H),
      ],
      { gap: CASE_CARD_GAP, align: "bottom" },
    ),
    { x: CASE_LEFT, y: CASE_BODY_TOP },
  ),
  [CASE_BAND, CASE_CARD] = CASE_ROW.cells,
  CHART = chartOf({
    x0: CASE_BAND.x,
    x1: CASE_BAND.x + CASE_BAND.w,
    axis: CASE_BAND.y + CASE_BAND.h,
    cy: CASE_BAND.y + CASE_SERIES_CY,
  });
/* A way's ends stand this far clear of the marks and names it joins: the frame audit reads a stroke within 3 px of a
 * name as touching it (geometry, 2026-12-14: the researcher's way began on its name's last line). */
const WAY_PAD = 12;
/* The opening: the case cuts in, and the signature (drawn outside the scene) leaves, as the voice begins, so no word
 * is spoken over the signature alone and the two never stand together; the researcher, the case's first mark, stands
 * from that cut (the films session's decision, 26 November 21:26). The cut is declared as the stage cuts are, a word's
 * time plus STAGE_CUT, so it falls on the voice's start. */
const voiceCut = (s) => s.voice_start - STAGE_CUT;

/* The case: researcher, series, backtest, the vendor's correction and the series the backtest ran on. */
function caseStage(s, t, q) {
  if (q <= 0) return;
  const c = CHART,
    [who, prices, run, strong] = ats(s, ["researcher", "prices", "backtest", "strong"]),
    [vendor, corrected, republished, used] = ats(s, ["vendor", "corrected", "republished", "used"]),
    [shown, where, extended] = ats(s, ["illustrative", "where", "extended"]);
  // The researcher stands at the top centre, so the stage opens balanced; the data and the result hang below.
  // The researcher comes with the voice, about 0.1 s before the first word of its clause and 0.2 to 0.4 s before
  // 「研究员」 / "researcher" (it came on that word); at the cut it stands at 0.6 of its ink and is whole 0.15 s later.
  const whoIn = q * arrive(t, Math.min(who, s.voice_start - 0.1)),
    vendorIn = q * arrive(t, vendor),
    personName = L("研究员", "Researcher"),
    person = place(
      column([personBox(CASE_PERSON), nameBox(personName)], { gap: NAME_GAP, align: "center" }),
      { centerX: SCREEN.w / 2, y: CASE_HEADER_TOP },
    ),
    [personCell, personNameCell] = person.cells,
    personX = personCell.x + personCell.ax,
    personY = personCell.y + personCell.ay;
  personMark(personX, personY, { alpha: whoIn, size: CASE_PERSON });
  nameIn(personName, personNameCell, { alpha: whoIn });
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
  line(c.x1, c.axis, CASE_CARD.x + CASE_CARD.w, c.axis, {
    color: P.line,
    width: WEIGHT,
    alpha: chartIn,
  });
  correction(c, chartIn * fixed, { published: 0.62 });
  trace(c.published(), { alpha: chartIn * (1 - fixed) });
  const pricesName = L("历史价格", "Historical prices");
  nameIn(
    pricesName,
    attach(CASE_BAND, nameBox(pricesName), { side: "above", gap: NAME_GAP, align: "start" }),
    { align: "left", alpha: chartIn },
  );
  // The vendor and its correction: the published stretch steps back and the corrected one stands in rust over it,
  // named above its own highest point. The vendor stands at the frame's left edge on the header's top line, its name
  // one gap from its document.
  const vendorName = L("数据供应商", "Data vendor"),
    vendorGroup = place(
      row([documentBox(CASE_DOC.w, CASE_DOC.h), nameBox(vendorName)], {
        gap: CASE_VENDOR_GAP,
        align: "middle",
      }),
      { x: c.x0, y: CASE_HEADER_TOP },
    ),
    [docCell, vendorNameCell] = vendorGroup.cells;
  documentMark(docCell.x + docCell.ax, docCell.y + docCell.ay, CASE_DOC.w, CASE_DOC.h, {
    alpha: vendorIn,
    rows: 2,
  });
  nameIn(vendorName, vendorNameCell, { align: "left", alpha: vendorIn });
  // The backtest's result arrives on its own words, at its place beside the series; in Chinese 0.6 s before them, as the
  // chart does, inside the same clause, so the chart does not hold the weight at the left alone for 1.5 s.
  const card = CASE_CARD,
    cardAt = en ? run : run - 0.6,
    cardIn = q * arrive(t, cardAt),
    left = card.x;
  // The film's own beats (the strong result, the series it ran on) are drawn dashed as the narration says the film
  // extends the case, and the tag names them: two beats in either edition's order of words.
  const [first, second] = [Math.min(where, extended), Math.max(where, extended)];
  backtestCard(left, card.y, card.w, card.h, {
    alpha: cardIn,
    draw: { t, at: cardAt + 0.1 },
    on: ramp(t, used, at(s, "used", { end: true }) - used),
    dashed: ramp(t, first, 0.45),
  });
  // "The guidelines' illustration": its own figures, the researcher and then the vendor, beat as it is said.
  beats(t, personX, personY, 50, [shown], { alpha: whoIn });
  beats(t, docCell.x + docCell.w / 2, docCell.y + docCell.h / 2, 58, [at(s, "illustrative", { end: true })], {
    alpha: vendorIn,
  });
  link(personX, person.y + person.h + WAY_PAD, left + card.w / 2, card.y, {
    route: "vhv",
    mid: (person.y + person.h + WAY_PAD + card.y) / 2,
    color: P.line,
    width: WEIGHT,
    alpha: cardIn,
    draw: { t, at: cardAt },
  });
  const strongName = L("看上去很好", "Looks strong");
  nameIn(strongName, attach(card, nameBox(strongName), { side: "below", gap: NAME_GAP }), {
    alpha: q * arrive(t, strong),
  });
  extensionTag(card.x + card.w, card.y - CASE_TAG_GAP, q * ramp(t, second, 0.4));
  const [a, b] = c.window,
    stretchTop = Math.min(
      ...c.revised(a, b).map(([, y]) => y),
      ...c.published(a, b).map(([, y]) => y),
    );
  const correctedName = L("更正", "Corrected");
  nameIn(
    correctedName,
    attach(boxAt(a, stretchTop, b - a, 0), nameBox(correctedName), { side: "above", gap: NAME_GAP }),
    { color: P.unknown, alpha: q * arrive(t, corrected) },
  );
  // The republication stands on the time axis, after the stretch it changed.
  const againIn = q * arrive(t, republished);
  republication(c, againIn);
  const republishedName = L("重新发布", "Republished");
  nameIn(
    republishedName,
    attach(boxAt(c.republished, c.axis - TICK, 0, 2 * TICK), nameBox(republishedName), {
      side: "below",
      gap: NAME_GAP,
    }),
    { color: P.unknown, alpha: againIn },
  );
  // The series the backtest ran on: a rust way from the corrected series to the card, which turns the card's curve
  // to rust as its words end.
  link(c.x1 + WAY_PAD, card.y + card.h / 2, left, card.y + card.h / 2, {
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
/* The stage's frame and its declared gaps (layout-sheet.md): the chart fills the frame; every other mark stands on a
 * point of the chart, through the layout's `attach`, at the film's name gap or a gap declared here. */
const THEN_LEFT = 365,
  THEN_RIGHT = 1605,
  THEN_AXIS = 665,
  THEN_CY = 505,
  THEN_RING = 36, // an open place's diameter
  THEN_RING_GAP = 48, // the open places' bottoms above both curves
  THEN_BRACKET_GAP = 26, // the decisions' bracket under the time axis
  THEN_BRACKET_LEG = 14,
  THEN_TODAY_GAP = 132, // today's series name right of the last open place
  WIDE = chartOf({
    x0: THEN_LEFT,
    x1: THEN_RIGHT,
    axis: THEN_AXIS,
    cy: THEN_CY,
    sy: 1.2,
  });
function thenStage(s, t, q) {
  if (q <= 0) return;
  const c = WIDE,
    [each, available, today, then] = ats(s, [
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
  republication(c, q);
  const republishedName = L("重新发布", "Republished");
  nameIn(
    republishedName,
    attach(boxAt(c.republished, c.axis - TICK, 0, 2 * TICK), nameBox(republishedName), {
      side: "below",
      gap: NAME_GAP,
    }),
    { color: P.unknown, alpha: q },
  );
  illustrative(q);
  // The decisions made before the correction, on one gold bracket under the axis, all before the republication. The
  // bracket and its name come together on 「决策」 / "decisions": with the stage, at the thought's first words, the
  // name stood more than the film's 1.5 s lead ahead of its word in Chinese, whose clause ends on it (check-picture:zh,
  // 2026-12-14). The case still gives way as the thought begins, since the stage cuts there (EN-11).
  const decIn = q * arrive(t, saidAt(s, "decisions", L("决策", "decisions"))),
    [d0, d1, d2] = c.decisions,
    bracket = attach(boxAt(d0, c.axis, d2 - d0, 0), box(d2 - d0, THEN_BRACKET_LEG), {
      side: "below",
      gap: THEN_BRACKET_GAP,
    }),
    under = bracket.y + bracket.h;
  stroke(
    () => {
      for (const x of c.decisions) {
        ctx.moveTo(x, bracket.y);
        ctx.lineTo(x, under);
      }
      ctx.moveTo(d0, under);
      ctx.lineTo(d2, under);
    },
    { color: P.authority, width: WEIGHT, alpha: decIn },
  );
  // The name is the bracket's own, not the clause it is spoken under (Decision 3): a string that repeats a spoken
  // clause is a second copy of the narration, not a name. It hangs from the bracket's middle leg. 「决策时刻」 was
  // spoken only in the next clause's 「每个决策时刻」, so the bracket's name stood 6 s before its words (check-picture:zh,
  // 2026-12-14: before-clause at 22.77 s); the bracket holds the decisions, and its clause says 「决策」.
  const decisionName = L("决策", "Decisions");
  nameIn(decisionName, attach(boxAt(d1, under), nameBox(decisionName), { side: "below", gap: NAME_GAP }), {
    color: P.authority,
    alpha: decIn,
  });
  // What each decision needed: a dashed stem from its time to an open place one gap above both curves, drawn as one
  // mark; the open places' name stands one name gap above the middle one.
  const rings = c.decisions.map((x) =>
    attach(boxAt(x, c.top), box(THEN_RING, THEN_RING), { side: "above", gap: THEN_RING_GAP }),
  );
  // The open places stand on the first of their own words, 「每个决策时刻」 / "each decision time", or on the name's,
  // whichever comes first: drawn as one mark, the set is named by the name standing over it, and drawn apart each
  // place waited for a name that only the set's own name gives it (the frame judge, 2026-12-14: a seat of 3.5 s).
  const ringIn = q * arrive(t, Math.min(each, available));
  if (ringIn > 0)
    stroke(
      () => {
        for (const r of rings) {
          const x = r.x + r.w / 2;
          ctx.moveTo(x, c.axis);
          ctx.lineTo(x, r.y + r.h);
          ctx.moveTo(r.x + r.w, r.y + r.h / 2);
          ctx.ellipse(x, r.y + r.h / 2, r.w / 2, r.h / 2, 0, 0, Math.PI * 2);
        }
      },
      { color: P.evidence, width: WEIGHT, alpha: ringIn, dash: [8, 7] },
    );
  const availableName = L("当时可得", "Available then");
  // The name arrives with the ring it stands over, whichever of the two words comes first, so neither stands alone.
  nameIn(availableName, attach(rings[1], nameBox(availableName), { side: "above", gap: NAME_GAP }), {
    color: P.evidence,
    alpha: ringIn,
  });
  // Today's corrected series, the whole series as it stands (ink, with its corrected stretch in rust), is named in ink
  // at the end of the row of open places and joined down to it from the name's middle; the way from it to the open
  // places is refused, the cross carrying the refusal on a solid way. Decision 3 (design-scene-01-on-its-own-marks):
  // the name is the drawn series' own, 「更正后的序列」, not the spoken clause 「今天这份更正后的序列」: a name that
  // repeats the narration's clause is a second copy of it, and the spoken 今天 belongs to the caption.
  const todayIn = q * arrive(t, today),
    thenIn = q * arrive(t, then),
    todayName = L("更正后的序列", "The corrected series"),
    last = rings[rings.length - 1],
    todayCell = attach(last, nameBox(todayName), { side: "right", gap: THEN_TODAY_GAP }),
    // The stem lands on the corrected series after its rust stretch, at least 40 px left of the republication tick: at
    // the name's centre it fell 6 px above the tick, and the name read as labelling the republication rather than the
    // series (round-3 m1).
    hang = Math.max(
      last.x + last.w + WAY_PAD,
      Math.min(todayCell.x + todayCell.w / 2, c.republished - 40),
    ),
    foot = c.revised(hang, hang)[0][1],
    from = last.x + last.w + WAY_PAD,
    to = todayCell.x - WAY_PAD;
  nameIn(todayName, todayCell, { align: "left", alpha: todayIn });
  // The stem ends on the series itself: its quiet point is the assertion that this name is this series.
  link(hang, todayCell.y + todayCell.h + WAY_PAD, hang, foot, {
    color: P.line,
    width: WEIGHT,
    alpha: todayIn,
    draw: { t, at: today },
  });
  const middle = last.y + last.h / 2;
  line(from, middle, to, middle, { color: P.line, width: WEIGHT, alpha: thenIn });
  cross((from + to) / 2, middle, 26, { alpha: thenIn, width: WEIGHT });
}

/* The four things the guidelines keep apart: four columns that never merge, the dividers drawn as "tell apart" is
 * said. Facts and evidence share the blue of what is observed or recorded and are told apart by their marks: an
 * observed point, and a record that holds such points. The stage is composed from its marks' boxes and their relations
 * (layout-sheet.md); only its declared sizes and gaps are numbers here. Decision 6: the guidelines' document is the
 * stage's one focus (its box over 1.5% of the frame), the columns' marks under it at a smaller size, on one pitch that
 * reaches the frame's outer quarters, and the whole stage centred on the stage middle. */
const FOUR_DOC = box(180, 225), // the guidelines' document, the stage's focus (2.0% of the frame): its page
  FOUR_SIZE = 1.5, // the columns' marks at this share of their own drawing
  FOUR_PERSON = 1.25 * FOUR_SIZE, // the responsible person, a quarter larger than the other marks' share
  // The beat that marks "tell apart" rings this far outside the document's corners, and its centreline stays this far
  // above the document's name, so at the beat's widest (3.5 px) its outer stroke clears the name by about 11 px
  // (geometry-check:zh, 2026-12-14: at the columns' name gap the ring crossed the name).
  FOUR_RING_PAD = 15,
  FOUR_RING_CLEAR = 13,
  FOUR_LINE_GAP = 26, // the document's name to the rule under it
  FOUR_ROW_GAP = 31, // the rule to the tallest of the columns' marks
  FOUR_PITCH = 360, // between the columns' centres; the rule spans the four columns' slots
  FOUR_RECORD = box(68 * FOUR_SIZE, 88 * FOUR_SIZE), // the evidence's record: its page
  FOUR_ACT = 131, // the act's line: its length
  FOUR_ACT_TONE = toneShare(P.muted), // the act's line: ink at its name's tone
  // Each column's mark by its own box: what its drawing covers, stroke included. The act's line is a stroke of the
  // work stage's trace weight with round ends, so its box reaches half that weight past each end and to either side.
  FOUR_MARKS = [
    factBox(FOUR_SIZE),
    personBox(FOUR_PERSON),
    { ...box(FOUR_ACT + WORK_TRACE_W, WORK_TRACE_W), ax: WORK_TRACE_W / 2, ay: WORK_TRACE_W / 2 },
    recordBox(FOUR_RECORD.w, FOUR_RECORD.h),
  ],
  FOUR_NAMES = [
    [L("事实", "Facts"), P.evidence],
    [L("责任", "Responsibility"), P.authority],
    // 行动's name carries the annotation tone, never the focus's ink: at ink it outshone the document and with the
    // record's ink outline put three elements at the frame's brightest (the round-5 judge's B1: 44.3% of the frame's
    // ≥ 197 pixels inside the focus box where §4 asks 97%). Its line is drawn apart (FOUR_ACT_TONE above).
    [L("行动", "Action"), P.muted],
    [L("证据", "Evidence"), P.evidence],
  ];
function fourStage(s, t, q) {
  if (q <= 0) return;
  const head = q * arrive(t, at(s, "guidelines")),
    apart = at(s, "apart"),
    ring = Math.hypot(FOUR_DOC.w, FOUR_DOC.h) / 2 + FOUR_RING_PAD,
    guideName = L("数据部门工作指南", "Data Department Work Guidelines"),
    guideDoc = documentBox(FOUR_DOC.w, FOUR_DOC.h),
    guideGroup = column([guideDoc, nameBox(guideName)], {
      gap: ring - guideDoc.h / 2 + FOUR_RING_CLEAR,
      align: "center",
    }),
    // Each mark one name gap over its own name, and the four names on one line: the columns stand on their feet.
    cells = FOUR_NAMES.map(([name], i) =>
      column([FOUR_MARKS[i], nameBox(name)], { gap: NAME_GAP, align: "center" }),
    ),
    colGroup = row(cells, { pitch: FOUR_PITCH, align: "bottom" }),
    height = guideGroup.h + FOUR_LINE_GAP + FOUR_ROW_GAP + colGroup.h,
    guide = place(guideGroup, { centerX: SCREEN.w / 2, y: STAGE_MIDDLE - height / 2 }),
    [docCell, guideNameCell] = guide.cells;
  documentMark(docCell.x + docCell.ax, docCell.y + docCell.ay, FOUR_DOC.w, FOUR_DOC.h, {
    alpha: head,
    rows: 3,
  });
  nameIn(guideName, guideNameCell, { alpha: head });
  const ruleY = guide.y + guide.h + FOUR_LINE_GAP;
  // "Tell apart": the guidelines' document beats, and the columns follow, each divider with its column's name.
  beats(t, docCell.x + docCell.w / 2, docCell.y + docCell.h / 2, ring, [apart], { alpha: head });
  const things = ats(s, ["facts", "responsibility", "action", "evidence"]),
    cols = place(colGroup, { centerX: SCREEN.w / 2, y: ruleY + FOUR_ROW_GAP }),
    centres = cols.cells.map((c) => c.x + c.w / 2);
  line(centres[0] - FOUR_PITCH / 2, ruleY, centres[centres.length - 1] + FOUR_PITCH / 2, ruleY, {
    color: P.line,
    width: WEIGHT,
    alpha: head,
  });
  // Each column's mark stands at its place from the cut, lit and under the firm floor (`placeFor`), so the stage's box
  // holds its whole height while the document is named (the document alone stood about 95 px over the stage middle for
  // 2 to 3 s); each comes to full ink with its divider and name on its word. The act's line, 2.5 px, is lit only above
  // the floor, so it waits at PLACE, faint, and the other three hold the row.
  cols.cells.forEach((cell, i) => {
    const [name, color] = FOUR_NAMES[i],
      a = q * listArrive(t, things, i),
      ink = Math.max(q * (i === 2 ? PLACE : placeFor(color)), a),
      [markCell, nameCell] = cell.cells,
      x = markCell.x + markCell.ax,
      y = markCell.y + markCell.ay;
    if (i) {
      const divider = centres[i] - FOUR_PITCH / 2;
      line(divider, ruleY, divider, nameCell.y + nameCell.h, { color: P.line, width: WEIGHT, alpha: a });
    }
    if (i === 0) factMark(x, y, { alpha: ink, size: FOUR_SIZE });
    if (i === 1) personMark(x, y, { color, alpha: ink, size: FOUR_PERSON });
    // 「行动」 is a line leaving (design-language §六). The gear the case world draws for an action is the generic icon
    // the design language refuses (rule 8), so the column draws the act itself, at the work stage's trace weight.
    // Its line is ink drawn at its name's tone, not the muted colour itself: a structure colour's alpha is raised by
    // `stroke()` (1 - (1 - a)^2), so at PLACE the muted line drew at 0.51, over the seat check's floor, and stood 2.90 s
    // as a firm mark waiting for its name (zh audit, 2026-12-15).
    if (i === 2)
      line(x, y, x + FOUR_ACT, y, { color: P.ink, width: WORK_TRACE_W, alpha: ink * FOUR_ACT_TONE });
    // The record's outline is the evidence blue, not the focus's ink: 证据 is what is observed and recorded, and it
    // shares the fact ring's blue (this stage's own rule), one tier under the document (§4; round-5 B1).
    if (i === 3) recordMark(x, y, FOUR_RECORD.w, FOUR_RECORD.h, { alpha: ink, color: P.evidence });
    nameIn(name, nameCell, { color, alpha: a, set: "four" });
  });
}

scenes["01"] = function (s, t) {
  const first = voiceCut(s);
  // What the backtest needed cuts in on its thought's first words, 「回测模拟」 / "The backtest simulates" (EN-11).
  const needs = at(s, "simulates"),
    // The department's work cuts in on its signals (Decision 6).
    work = workCut(s),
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
