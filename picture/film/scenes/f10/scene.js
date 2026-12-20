/* 10 the six kinds of statement (decide.md:62-76), the reasoning's model and its limits (decide.md:78-145), on the case
 * (an extension, derivation-2026-11-23.md:226). The six kinds as one board, the fact and the hypothesis filled from the
 * case as they are said; the four others, each with the case's statement and what it is stated with (picture words,
 * fit §3 B); a changed subject, definition, criterion or cutoff said aloud; the hypothesis written into the work record
 * before any comparison; the bounded conclusion's five parts; the smallest sufficient model's four steps and the seven
 * reasoning errors; and the map, the analysis page lit. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  builtNote,
  documentMark,
  extensionTag,
  force,
  listArrive,
  opens,
  pageMap,
  personMark,
  rails,
  recordMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { labelSize, line, measure, stroke, text } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { SECOND, mutedLevel } from "../../drawing/levels.js";
import { blend } from "filmkit/drawing/colour.js";
import { thoughtStart } from "../../timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
const KINDS = [
  L("事实", "Fact"),
  L("假设", "Hypothesis"),
  L("推论", "Inference"),
  L("判断", "Judgment"),
  L("决定", "Decision"),
  L("行动", "Action"),
];

/* The six kinds (10.1 to 10.4), one board of three rows of two between rails, its cells kept apart by rules that stand
 * from the heading, with the rule that writing keeps them apart and its should bar under it. Each kind is named on its
 * words in 10.1. The fact's and the hypothesis's case statements, and what each is stated with, are said and join on
 * their words in 10.2 and 10.3, each a name of its own. The four others' are not said (picture-words-ch4.md, rows 11
 * to 18): each of those cells is one name, its kind with its qualifiers (design.md §1), its parts joined by " · " so
 * the sync audit judges the kind on its words; they join with their kinds in 10.1, so they stand about 25 s before the
 * board leaves (§1 rule 4, reading time): what each is stated with in its muted ink, the statement at the list's second
 * level, legible. The four kinds step back to that level while the fact and the hypothesis are said; as 10.4 names
 * each again, it and its statement return to full ink; and as 「画面上也逐一写出」 / "the picture shows each for the case"
 * is said, the rule between each statement and what it is stated with is drawn on, one cell after another, as the fact's
 * and the hypothesis's were drawn as theirs were said. */
/* Three rows of two (D-70, rule 3): the fact and the hypothesis fill the first row in 10.2 and 10.3, so the four that
 * stand from 10.1 fill the two rows under it, two a row, and the board keeps its weight on x 960 while the first row
 * waits; two rows of three left the first row's left and middle cells empty and leaned 100 px and more to the right.
 * The heading stands 40 px over the board and the rule 33 px under its rails. The board stands 30 px higher and its
 * rows 206 px apart (210 before 035p), so the rule under it stands 89 px over the caption, as the film's other picture
 * text does, where it stood 44 px over it for 22 s (the 035o readings, item 4 of 035p); the English decision's two-line
 * gloss, the board's longest cell, keeps 11 px above the rails' end. */
const CELL_X = [580, 1340],
  ROW_TOP = [200, 406, 612],
  BOARD = { left: 200, right: 1720, top: 200, bottom: 818 },
  NAME_DY = 30,
  BODY_DY = 58,
  STEP = labelSize(NOTE) * 1.3;
const OTHERS = [
  {
    statement: L(
      ["结果可能依赖模拟决策时还没有的信息"],
      ["The result could depend on information", "unavailable at the simulated decision"],
    ),
    withIt: L(["推理和其他解释"], ["Reasoning and alternative explanations"]),
  },
  {
    statement: L(
      ["这项结果当时的有效性仍未证明"],
      ["The result’s point-in-time", "validity remains unproved"],
    ),
    withIt: L(["标准、把握和限度"], ["Criterion, confidence and limits"]),
  },
  {
    statement: L(["这次发布不含这项结果"], ["The release goes ahead", "without this result"]),
    withIt: L(
      ["决策负责人、取舍和重新审视的条件"],
      ["Decision owner, trade-off", "and revisit condition"],
    ),
  },
  {
    // The case's action as 10.6 states it, with its owner, deadline and completion condition.
    statement: L(
      ["研究员在比对开始之前把假设写进工作记录"],
      ["The researcher writes the hypothesis", "into the work record before any comparison"],
    ),
    withIt: L(["负责人、期限和完成条件"], ["Owner, deadline and completion condition"]),
  },
];
function boardStage(s, t, q) {
  if (q <= 0) return;
  const [six, distinct] = ids(s, ["six", "distinct"]),
    kinds = ids(s, ["fact", "hypothesis", "inference", "judgment", "decision", "action"]),
    again = ids(s, ["inference-2", "judgment-2", "decision-2", "action-2"]),
    [isFact, isHypothesis, shows, vendor] = ids(s, [
      "is-fact",
      "is-hypothesis",
      "shows",
      "vendor-date",
    ]),
    lead = q * Math.max(opens(t, s), arrive(t, six));
  // The heading joins on the thought's first word, under 1.5 s before its own (the English says it about 0.9 s in).
  nameText(L("六种说法", "Six kinds of statement"), 960, BOARD.top - 40, {
    alpha: q * arrive(t, s.words[0].start),
  });
  rails(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, [960]);
  stroke(
    () => {
      for (const y of ROW_TOP.slice(1)) {
        ctx.moveTo(BOARD.left, y);
        ctx.lineTo(BOARD.right, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  // Writing for others keeps them apart: the rule under the board, with its should bar.
  const apart = L("应当把它们分开", "Should keep them distinct"),
    kept = q * arrive(t, distinct);
  force("should", 960 - widest(apart, NOTE) / 2 - 24, BOARD.bottom + 33, 32, kept);
  nameText(apart, 960, BOARD.bottom + 33, { color: P.muted, alpha: kept, size: NOTE });
  // The case's statements (an extension) stand from the first of the four others'.
  const cased = q * arrive(t, kinds[2]);
  // 10 px higher than first set (fourth pass), so the tag stands clear of the right rail's top end.
  extensionTag(BOARD.right, BOARD.top - 36, cased);
  illustrative(cased);
  // The fact and the hypothesis: each kind on its words, turning blue as it is called a fact and rust as it is called a
  // hypothesis (observed, and not established; design.md §1, palette); the case's statement built on its words, and
  // what it is stated with.
  const lit = [
    [P.evidence, ramp(t, arriveAt(isFact), 0.4)],
    [P.unknown, ramp(t, arriveAt(isHypothesis), 0.4)],
  ];
  const said = [
    [
      [
        "vendor-date",
        L(
          ["供应商在哪一天重新发布了价格"],
          ["The date on which the vendor ", "republished its prices"],
        ),
      ],
      ["fact-with", L(["来源、对象、时间和范围"], ["Source, subject, time and scope"])],
    ],
    [
      [
        "hindsight",
        L(
          ["好结果来自事后才知道的数值"],
          ["The strong result comes from values ", "known only in hindsight"],
        ),
      ],
      ["refute", L(["什么观察能推翻它"], ["The observation that could refute it"])],
    ],
  ];
  // As 10.4 opens, its thought turning to the four others, the fact's and the hypothesis's case statements and what each
  // is stated with give way to the list's second level, and return to full ink as the picture is said to write each out,
  // so the board leaves whole. In English 10.4 opens on "The analysis page's table lists what to state alongside", 2.6 s
  // before its first kind is named, and the board stood still through it for 4.2 s (the English picture check of
  // 9 December, 471.23 s). The step back takes 0.1 s, as the four others' returns do: over 0.4 s the still scan of the
  // packaged English film read it as no change, 471.00 to 475.40 s with 3.71 s of speech (9 December).
  const level = mix(
    mix(1, SECOND, ramp(t, arriveAt(thoughtStart(again[0])), 0.1)),
    1,
    ramp(t, arriveAt(shows), 0.4),
  );
  said.forEach(([statement, withIt], i) => {
    const x = CELL_X[i],
      top = ROW_TOP[0];
    nameText(KINDS[i], x, top + NAME_DY, {
      color: blend(P.ink, lit[i][0], lit[i][1]),
      alpha: q * listArrive(t, kinds, i),
      set: "kinds",
    });
    // Each part in its place on its own words (035s; the whole line stood 0.7 s before "republished its prices").
    const body = builtNote(t, s, statement, x, top + BODY_DY, {
      centred: true,
      wholeLines: false,
      width: 640,
      alpha: q * level,
    });
    // A short rule between the statement and what it is stated with, drawn on as that is said.
    const rule = body.bottom + STEP * 0.45;
    link(x - 80, rule, x + 80, rule, {
      width: WEIGHT,
      alpha: q * arrive(t, at(s, withIt[0])) * level,
      draw: { t, at: at(s, withIt[0]) },
      end: false,
    });
    builtNote(t, s, withIt, x, body.bottom + STEP * 0.9, {
      centred: true,
      width: 640,
      color: P.muted,
      alpha: q * mutedLevel(level),
    });
  });
  // The four "what to state" lines stand from the words that say the table lists them (「各要带上什么」 / "what to
  // state"), one line after another, so the board answers that sentence as it is said. Until 11 December they stood
  // from the kinds' first naming, and the English board held still through the sentence's first clause: the film's
  // own scan read 472.20-476.60 s with 3.71 s of speech (the step back alone does not survive the delivery's encoding
  // at 480x270 — one of the scan's two phases saw 6 pixels change there).
  const listed = cue(s, "各要带上什么", "what to state");
  // The four others: one name a cell, its lines centred on x, each line with its colour and ink.
  OTHERS.forEach(({ statement, withIt }, k) => {
    const i = k + 2,
      x = CELL_X[i % 2],
      top = ROW_TOP[Math.floor(i / 2)],
      shown = q * arrive(t, kinds[i]),
      whole = [KINDS[i], statement.join(" "), withIt.join(" ")].join(" · "),
      // The kind steps back to the list's second level while the fact and the hypothesis are said, and returns to full
      // ink as 10.4 names it again; the statement stands at that level until it is written out on `{shows}`. Fourth
      // pass: each row returns within 0.1 s on its own word, so the board answers each name (over 0.4 s, the return was
      // too gentle to register, and the still scan read 5.0 to 6.1 s of speech over the board).
      back = ramp(t, arriveAt(again[k]), 0.1),
      named = mix(mix(1, SECOND, ramp(t, arriveAt(vendor), 0.4)), 1, back),
      written = mix(SECOND, 1, back),
      ruled = arriveAt(shows) + 0.35 * k,
      em = labelSize(NOTE),
      draw = (v, y, o) => text(v, x, y, o.size, { align: "center", whole, set: "kinds", ...o });
    draw(KINDS[i], top + NAME_DY, { size: LABEL, alpha: q * listArrive(t, kinds, i) * named });
    // The lines stand where the said cells' notes stand, so the rows keep one baseline.
    let y = top + BODY_DY + em / 2 - STEP;
    statement.forEach((v) => draw(v, (y += STEP), { size: NOTE, alpha: shown * written }));
    // The rule between them is drawn on, one cell after another, as the picture is said to write each out.
    const rule = y + em / 2 + STEP * 0.45;
    link(x - 80, rule, x + 80, rule, {
      width: WEIGHT,
      alpha: shown * ramp(t, ruled, 0.4),
      draw: { t, at: ruled + 0.15 },
      end: false,
    });
    y += em + STEP * 0.9 - STEP;
    withIt.forEach((v) =>
      draw(v, (y += STEP), {
        size: NOTE,
        color: P.muted,
        alpha: shown * arrive(t, listed + 0.3 * k),
      }),
    );
  });
}

/* A change in discussion (10.5): the four things whose change must be said, four places between rails with dividers
 * that stand from the stage's first mark, each named on its words; as "changes" is said, a line under each name draws
 * on, the change; under them the rule with its must bar, and above them the discussion. */
const FOUR_X = [480, 800, 1120, 1440];
function changeStage(s, t, q) {
  if (q <= 0) return;
  const four = ids(s, ["subject", "definition", "criterion", "cutoff"]),
    [discussion, changes, said] = ids(s, ["discussion", "changes", "said"]),
    lead = q * arrive(t, Math.min(discussion, four[0]));
  rails(320, 1600, 410, 700, lead);
  stroke(
    () => {
      for (const x of [640, 960, 1280]) {
        ctx.moveTo(x, 420);
        ctx.lineTo(x, 560);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  nameText(L("讨论中", "In discussion"), 960, 360, {
    alpha: q * arrive(t, discussion),
  });
  const moved = q * arrive(t, changes);
  [
    L("对象", "Subject"),
    L("定义", "Definition"),
    // One line (the films session's decision, 26 November 21:26): with the film's own font on the engine's native canvas
    // it is 273.6 px wide in its 320 px cell, 22.9 and 23.5 px from the dividers; the clearance walk's headless width
    // estimate (−1 px) is wrong for this pair, and its report names the pair with the font's figures.
    L("比较标准", "Comparison criterion"),
    // The narration's own 「截止时点」, as 10.5 and 15.3 say it (round 1 of the December edition's review, F3: the
    // label had given the cutoff a second name). Four characters, as 「比较标准」, in its 320 px cell.
    L("截止时点", "Time cutoff"),
  ].forEach((name, i) => {
    nameText(name, FOUR_X[i], 470, {
      alpha: q * listArrive(t, four, i),
      set: "changed",
    });
    link(FOUR_X[i] - 100, 520, FOUR_X[i] + 100, 520, {
      color: P.ink,
      width: WEIGHT,
      alpha: moved,
      draw: { t, at: changes },
      end: false,
    });
  });
  const rule = L("必须明说", "It must be said"),
    a = q * arrive(t, said);
  force("must", 960 - widest(rule) / 2 - 24, 636, 36, a);
  nameText(rule, 960, 636, { alpha: a });
}

/* The case (an extension, derivation-2026-11-23.md:226): before any comparison, the researcher writes the hypothesis and
 * the observation that would refute it into the work record; the record's time stands before the comparison's start on
 * one time line. */
/* The time line stands 100 px higher, and the researcher and the hypothesis 19 px lower and 60 px further right, than
 * first composed, so the state before the record arrives keeps its box within 50 px of y 510 and its weight within
 * 90 px of x 960 (D-70). */
const LINE_Y = 640,
  WRITER_X = L(520, 480),
  // The English observation is long: its names start 40 px further left and the record stands 60 px further right, so
  // the ways to the record keep 10 px from the names.
  HYP_X = L(660, 620),
  REC_X = L(1180, 1240),
  HYP_Y = [415, 475];
function recordStage(s, t, q) {
  if (q <= 0) return;
  const [before, writer, hypothesis, refuting, record] = ids(s, [
      "before",
      "writer",
      "this-hypothesis",
      "would-refute",
      "work-record",
    ]),
    lead = q * arrive(t, before);
  // The time line, the comparison's start on it, and the time before it.
  line(380, LINE_Y, 1540, LINE_Y, { color: P.line, width: WEIGHT, alpha: lead });
  line(1460, LINE_Y - 24, 1460, LINE_Y + 24, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("比对开始之前", "Before any comparison"), 1440, LINE_Y + 58, {
    align: "right",
    alpha: lead,
  });
  const who = q * arrive(t, writer);
  personMark(WRITER_X, HYP_Y[0] + 34, { alpha: who });
  nameText(L("研究员", "The researcher"), WRITER_X, HYP_Y[0] + 96, { alpha: who });
  const hyp = L("这个假设", "The hypothesis"),
    obs = L("能推翻它的观察", "The observation that would refute it"),
    from = HYP_X + Math.max(widest(hyp), widest(obs)) + 16;
  nameText(hyp, HYP_X, HYP_Y[0], {
    align: "left",
    alpha: q * arrive(t, hypothesis),
  });
  nameText(obs, HYP_X, HYP_Y[1], { align: "left", alpha: q * arrive(t, refuting) });
  // The record they are written into, its time on the line before the comparison's.
  const kept = q * arrive(t, record);
  for (const y of HYP_Y)
    link(from, y, REC_X - 8, y, {
      width: WEIGHT,
      alpha: kept,
      draw: { t, at: record },
    });
  recordMark(REC_X, 330, 160, 190, { alpha: kept, rows: 3 });
  extensionTag(REC_X + 160, 302, kept);
  // The badge joins with the case's first mark, the researcher, as in 10.4, 12.6 and 13.4 (second pass of 27 November;
  // the Chinese reading of the 0.35.0 preview, item 7: it joined 3.5 s later, with the record).
  illustrative(who);
  nameText(L("工作记录", "The work record"), REC_X + 80, 560, { alpha: kept });
  line(REC_X + 80, 590, REC_X + 80, LINE_Y - 12, { color: P.evidence, width: WEIGHT, alpha: kept });
  line(REC_X + 80, LINE_Y - 24, REC_X + 80, LINE_Y + 24, {
    color: P.evidence,
    width: WEIGHT,
    alpha: kept,
  });
}

/* A bounded conclusion (10.7, decide.md:107-111): its five parts between two rails, the conclusion's bounds, each on
 * its words, under the rule with its must bar. The narration states the five together after its rule, so the rails
 * mean that set (D-69, rule 2); each part is centred between them, so the set's weight stands on x 960 (rule 3). */
const PART_Y = [360, 450, 540, 630, 720];
function boundedStage(s, t, q) {
  if (q <= 0) return;
  const parts = ids(s, ["supports", "confidence", "possible", "next", "would-change"]),
    lead = q * arrive(t, at(s, "bounded"));
  // The rule whole in both editions, the English with its article (the echo-cuts sheet, row 8, D-90).
  const rule = L("结论必须有边界", "A conclusion must be bounded");
  force("must", 960 - widest(rule) / 2 - 24, 250, 36, lead);
  nameText(rule, 960, 250, { alpha: lead });
  rails(520, 1400, 300, 790, lead);
  for (const y of PART_Y) line(520, y, 534, y, { color: P.line, width: WEIGHT, alpha: lead });
  [
    L("证据支持什么", "What the evidence supports"),
    L("把握和限度", "The confidence and limits"),
    L("还有哪些可能", "What remains possible"),
    L("下一步核验什么", "The next verification"),
    L("什么观察会改变判断", "What later observation would change the judgment"),
  ].forEach((name, i) =>
    nameText(name, 960, PART_Y[i], {
      alpha: q * listArrive(t, parts, i),
      set: "bounded",
    }),
  );
}

/* The smallest sufficient model (10.8, decide.md:78-111): four steps on one line, named with the count (picture words:
 * the guidelines' step titles), each with its force (must for the first and the fourth, which hold must rules; should
 * for the others) as "some of them required" is said; the seven reasoning errors as one page of seven rows, with its
 * should bar, their names left to the analysis page. */
const STEP_X = [400, 773, 1147, 1520];
const STEPS = [
  [L("理清关系", "Model the relationships"), "must"],
  [L("注明来源", "Bind the observations"), "should"],
  [L("检验假设", "Test the hypotheses"), "should"],
  [L("限定结论", "Bound the conclusion"), "must"],
];
function modelStage(s, t, q) {
  if (q <= 0) return;
  const [model, steps, required, errors] = ids(s, ["model", "steps", "required", "errors"]),
    lead = q * arrive(t, model);
  nameText(L("刚好够用的模型", "The smallest sufficient model"), 960, 226, {
    alpha: lead,
  });
  nameText(L("分四步", "Has four steps"), 960, 272, {
    color: P.muted,
    alpha: q * arrive(t, steps),
    size: NOTE,
  });
  // The model's steps, a set stated together between rails, on one line that runs between them; the steps join with
  // the model's name, one every 0.15 s, since the narration names them only by count. The English tiles are 340 px wide,
  // so the step names keep 10 px from their edges; the Chinese 300. Each step's force bar stands in the middle of the
  // gap before it (the first between the rail and its tile), the line broken round it, so no bar presses on a tile (the
  // Chinese reading of the 0.35.0 preview, finding 4: 4 px from the next tile).
  const TW = L(300, 340),
    // The line stops this far from each bar: in English the gaps are 33 px, so the line keeps short ends there.
    clear = L(10, 4),
    barW = (kind) => (kind === "must" ? 8 : 10),
    barX = (i) =>
      (i ? (STEP_X[i - 1] + STEP_X[i]) / 2 : (200 + STEP_X[0] - TW / 2) / 2) -
      barW(STEPS[i][1]) / 2;
  rails(200, 1720, 300, 800, lead);
  // The line runs whole until the bars arrive and opens each gap with its bar: cut open from the start, it stood as
  // stubs with empty gaps for 1.75 s before any bar (the Chinese reading of the 85ea26e9 preview, finding 2). The whole
  // line fades out as the cut one fades in.
  const forced = q * arrive(t, required);
  // Drawn in the gaps between the tiles, not through them: one run from the first tile to the third's edge crossed the
  // second tile's words, hidden by its fill but read by the engine's frame audit as a collision (the ch1-5 check of 27
  // November, after this pass).
  stroke(
    () => {
      for (let i = 0; i < 3; i++) {
        ctx.moveTo(STEP_X[i] + TW / 2, 380);
        ctx.lineTo(STEP_X[i + 1] - TW / 2, 380);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead * (1 - forced) },
  );
  stroke(
    () => {
      for (let i = 0; i < 3; i++) {
        const x = barX(i + 1);
        ctx.moveTo(STEP_X[i] + TW / 2, 380);
        ctx.lineTo(x - clear, 380);
        ctx.moveTo(x + barW(STEPS[i + 1][1]) + clear, 380);
        ctx.lineTo(STEP_X[i + 1] - TW / 2, 380);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead * forced },
  );
  STEPS.forEach(([name, kind], i) => {
    const a = q * ramp(t, arriveAt(model) + 0.15 * (i + 1), 0.4);
    tile(name, STEP_X[i], 380, TW, a, { set: "steps" });
    force(kind, barX(i), 380, 44, forced);
  });
  nameText(L("其中有必须遵守的", "Some of them required"), 960, 460, {
    color: P.muted,
    alpha: forced,
    size: NOTE,
  });
  const seven = q * arrive(t, errors),
    name = L("七种应当检查的推理错误", ["Seven reasoning errors", "should be checked"]);
  documentMark(640, 560, 100, 170, { alpha: seven, rows: 7 });
  force("should", 784, 645, 44, seven);
  nameText(name, 806, 645, { align: "left", alpha: seven });
}

/* The analysis page (10.8): the map of the eight pages, the analysis page lit in gold. Chinese names the page last
 * (「也列在《分析与决定》一页」) and the map cuts in on it. English, since the round-1 sheet, names no page: the map takes
 * the list's own words and cuts in on their last, "checked", so the seven errors stand named first; the page lights as
 * it comes, so nothing changes after the segment's last word. */
const mapCut = (s) => (en ? saidAt(s, "errors", "checked") : at(s, "page"));
function mapStage(s, t, q) {
  if (q <= 0) return;
  const page = mapCut(s);
  pageMap(520, {
    alpha: q * arrive(t, page),
    lit: 1,
    lift: clamp(ramp(t, arriveAt(page) + L(0.3, 0), 0.4)),
  });
}

scenes["10"] = function (s, t) {
  const [discussion, subject, before, bounded, model] = ids(s, [
      "discussion",
      "subject",
      "before",
      "bounded",
      "model",
    ]),
    page = mapCut(s),
    change = Math.min(discussion, subject);
  boardStage(s, t, stageOut(t, change));
  changeStage(s, t, stageIn(t, change) * stageOut(t, before));
  recordStage(s, t, stageIn(t, before) * stageOut(t, bounded));
  boundedStage(s, t, stageIn(t, bounded) * stageOut(t, model));
  modelStage(s, t, stageIn(t, model) * stageOut(t, page));
  mapStage(s, t, stageIn(t, page));
};
