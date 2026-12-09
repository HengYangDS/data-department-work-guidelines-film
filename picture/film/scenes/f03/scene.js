/* 03 authority: who may decide what to do. The two questions under the strong result, the order of authority to act
 * as ranks between two rails, and what the order does not grant. Every change stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  authorityColumns,
  backtestCard,
  balanceMark,
  builtLabel,
  chartOf,
  documentMark,
  opens,
  extensionTag,
  force,
  listArrive,
  miniSeries,
  personMark,
  rails,
  refusedName,
  rowBar,
  ruleRow,
  saidAt,
  sealMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke } from "../../drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { beats, listLevel } from "../../naming/lists.js";
import { LEADING, nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at, spanParts } from "../../timing/anchors.js";
import { glide, glideTime } from "../../timing/pace.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The two questions: the strong result, the case's card beside its series, stands over the two columns. The case
 * stands 30 px lower, and the questions closer under it and nearer x 960 (so the facts' column shares the result's
 * centre), than first composed, so the case alone and the case with both columns keep their boxes within 50 px of
 * y 510 (D-70); 「两个问题」 stays more than 90 px under the series, which no name names (an illustration, not a seat).
 * In English the series stands 40 px further left and the card 40 px further right, so the wider column names keep
 * clear of 「Two questions」. 04 opens on the same places. */
// Pass r1-11b: the case 6 px lower (dy 36), so the lifted Extension tag, its topmost mark, leaves the case's still box
// within 50 px of y 510 (it read −53.4); in Chinese 8 px further left, so the case alone does not hold the engine's
// mass 90 px right (+91.0 for 2.25 to 2.75 s).
export const Q = {
  dy: 36,
  seriesX: L(482, 520),
  seriesW: L(540, 500),
  cardX: L(1156, 1140),
  xs: L([790, 1130], [650, 1270]),
  // The rail and everything under it 20 px lower (was 613, 642, 671 and 706): 「看上去很好的结果」 stood 13 px under its
  // card and 14 px over the rail, between the two and belonging to either (the Chinese reading of the 85ea26e9 preview,
  // finding 7; 04 opens on the same places).
  // The rail and the questions 20 px lower, as the Chinese reading of the 85ea26e9 preview asks (finding 7), changes the
  // stage's box and is not made: all four places 20 px lower (633, 662, 691, 726) read 55.6 px below y 510 for 6.9 s
  // (the engine's off_centre_vertical, ch1-5 122.30-129.17 and 176.63-180.80 s); the case 20 px higher to answer it read
  // -69.4 px on the stage's opening (118.87-121.30 s); with the case left as it stood, the rail crossed the columns'
  // names (graphic_collisions at 125.67, 176.63 and 176.77 s).
  // 035i, Chinese: the name stays under its card, and the rail no longer runs under it: the two columns stand 340 px
  // apart (790 and 1130, were 690 and 1230), so the rail ends 40 px left of the name, and 「行动依据」 and 「事实依据」,
  // which stand on 「两个问题」's row in 04, keep 56 px from it; the card 64 px further right (1156) and the series 70 px
  // further left and 40 px wider (482 to 1022), so the case alone holds the engine's mass at +74 px (was +60), under
  // rule 3's 90. The name stays under the card, not inside or over it: it is the case's lowest mark while the case
  // stands alone, and the case's box and the whole stage's both stand within 50 px of y 510 only with it there (inside
  // the card, the case alone's lit box reads -70 px for 2.6 s). English keeps its places: its column names leave no
  // room to bring the columns in (its 04 row would stand 26 px apart).
  rail: 613,
  two: 642,
  dividerTop: 671,
  cy: 706,
};
export const CHART_Q = chartOf({
  x0: Q.seriesX,
  x1: Q.seriesX + Q.seriesW,
  axis: 500 + Q.dy,
  cy: 430 + Q.dy,
  sy: 0.4,
});
function questionsStage(s, t, q) {
  if (q <= 0) return;
  const [result, who, what, act] = ids(s, ["result", "who", "what", "act"]),
    caseIn = q * opens(t, s),
    named = q * arrive(t, result);
  miniSeries(CHART_Q, caseIn);
  backtestCard(Q.cardX, 350 + Q.dy, 260, 170, {
    alpha: caseIn,
    name: 0,
    on: 1,
    dashed: 1,
  });
  extensionTag(Q.cardX + 260, 322 + Q.dy, caseIn);
  link(CHART_Q.x1 + 8, 435 + Q.dy, Q.cardX, 435 + Q.dy, {
    color: P.unknown,
    width: WEIGHT,
    alpha: caseIn,
  });
  // 4 px nearer the card than first set (pass r1-11b), so with the case 6 px lower it keeps 10 px from the rail below.
  nameText(L("看上去很好的结果", "The strong result"), Q.cardX + 130, 548 + Q.dy, {
    alpha: named,
  });
  illustrative(caseIn);
  // The two questions hang from the result: one rail, named as two questions, with its full width before either.
  const asked = q * arrive(t, at(s, "two"));
  nameText(L("两个问题", "Two questions"), 960, Q.two, { alpha: asked });
  // One stroke: down from the result, then across to both questions.
  stroke(
    () => {
      ctx.moveTo(960, 530 + Q.dy);
      ctx.lineTo(960, Q.rail);
      ctx.moveTo(Q.xs[0], Q.rail);
      ctx.lineTo(Q.xs[1], Q.rail);
    },
    { color: P.line, width: WEIGHT, alpha: asked },
  );
  const person = authorityColumns(Q.cy, {
    divider: q * arrive(t, what),
    dividerTop: Q.dividerTop,
    xs: Q.xs,
    who: q * arrive(t, who),
    what: q * arrive(t, what),
    act: q * arrive(t, act),
  });
  // "Who may decide what to do": the question of authority to act beats as it is put.
  beats(t, person.x, person.y, 34, [at(s, "answers")], { alpha: q * arrive(t, who) });
}

/* The order of authority to act: four ranks, highest first, between two rails that stand with the order. */
const RUNG = { w: 640, h: 84, top: 318, pitch: 104 };
const RANK_IDS = ["law", "owner", "contracts", "plans"];
function orderStage(s, t, q) {
  if (q <= 0) return;
  const order = at(s, "order"),
    lead = q * arrive(t, order);
  nameText(L("行动依据", "Authority to act"), 960, 200, {
    color: P.authority,
    alpha: q,
  });
  ruleRow(
    L("必须遵循的次序", "An order that must be applied"),
    960,
    262,
    lead,
    { size: 26 },
  );
  rails(620, 1300, 300, 740, lead);
  const ranks = ids(s, RANK_IDS);
  [
    L(
      ["法律、法规、安全要求", "和公司的强制政策"],
      [
        "Law, regulation, security requirements",
        "and mandatory company policy",
      ],
    ),
    L(
      ["经授权的负责人对", "当前事项的明确决定"],
      [
        "The explicit decision of the authorized",
        "owner for the current matter",
      ],
    ),
    L(
      ["有效的契约、政策、", "规范和决策记录"],
      ["Effective contracts, policies,", "specifications and decision records"],
    ),
    L("工作计划、临时约定和个人偏好", [
      "Work plans, provisional agreements",
      "and personal preferences",
    ]),
  ].forEach((name, i) => {
    const a = q * listArrive(t, ranks, i),
      y = RUNG.top + i * RUNG.pitch;
    box(960 - RUNG.w / 2, y, RUNG.w, RUNG.h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
    });
    // A rank's words are long: its lines join as they are said.
    const lines = Array.isArray(name) ? name : [name];
    builtLabel(
      t,
      lines,
      spanParts(s, RANK_IDS[i], lines.length),
      960,
      y + RUNG.h / 2,
      {
        alpha: a / Math.max(arrive(t, ranks[i]), 1e-6),
        set: "ranks",
      },
    );
  });
}

/* What the order does not grant: five rules between two rails, each on its words. The narration states them in one
 * passage after the order (03.5 to 03.8), so the rails mean that set (D-69, rule 2). Each row sets what it is about
 * at the left of a gutter on x 960, ending at GUTTER[0], and its rule at the right, from GUTTER[1], so each state of
 * the build keeps its weight near the centre (rule 3); first composed, the rows began at the rails' left. */
const ROW_Y = [330, 425, 520, 615, 710],
  // The English rules are longer than what they are about, the Chinese ones about as long: each edition its gutter.
  GUTTER = L([930, 990], [972, 1032]);
/* The left edge of parts of widths `widths` with `gaps` between them, ending at the gutter's left. */
const endingAt = (widths, gaps) =>
  GUTTER[0] - widths.reduce((a, b) => a + b, 0) - gaps.reduce((a, b) => a + b, 0);
/* A rule with its must bar, its bar's left on the gutter's right. */
/* Fourth pass: every text of the right column starts on one edge, TEXT_LEFT, 24 px right of the gutter; a must rule's
 * bar stands in that 24 px, and a rule of two lines is set left on the edge too (the English reading saw four left
 * edges and one centred block). */
const textLeft = () => GUTTER[1] + 24;
/* A must row's rule, member i of the list `rows`: its first line on the row's time and each further line on its own
 * words (`joins`, one a further line), so a rule of two clauses never stands before its second; its bar beside the
 * lines joined, a line taller as each joins (as builtRule's). Since the round-1 sheet both rules of 03.6 hold two
 * clauses: 「…并解决所有冲突」 / "…and any conflict resolved…", and 「讲明冲突和它的影响…」 / "…with its impact…". */
function mustFrom(v, y, t, rows, i, q, joins = []) {
  const lines = Array.isArray(v) ? v : [v],
    level = q * listLevel(t, rows, i),
    joined = joins.reduce((n, when) => n + arrive(t, when), 0),
    step = labelSize(NOTE) * LEADING;
  force("must", GUTTER[1], y - (step * (lines.length - 1 - joined)) / 2, rowBar(NOTE, joined), level * arrive(t, rows[i]));
  builtLabel(t, lines, [rows[i], ...joins], textLeft(), y, { alpha: level, size: NOTE, align: "left" });
}
function limitsStage(s, t, q) {
  if (q <= 0) return;
  const [noWaive, establish, first, selfGrant, expertise, grantsNo, word] = ids(
      s,
      [
        "no-waive",
        "establish",
        "decide-first",
        "self-grant",
        "expertise",
        "grants-no",
        "authority-word",
      ],
    ),
    projects = at(s, "projects"),
    lead = q * arrive(t, projects),
    // Fourth pass: in English the must row comes with "waive", 1.2 s before its own words and inside their clause,
    // "Authority to waive an obligation must be established before acting", so the stage does not stand still from
    // "grants no authority" to "established" (the still scan read 4.06 s of speech over it; "Waive an obligation", in
    // the colour of the unknown, is too faint to register). Chinese opens that row's clause at 「必须」.
    rows = [noWaive, L(establish, Math.max(at(s, "waive"), establish - 1.3)), first, selfGrant, expertise];
  rails(480, 1440, 280, 760, lead);
  // Projects may clarify the order (may: no bar), and clarifying it grants no authority to waive an obligation.
  // It stands centred while it is alone, until the refused name enters, and glides to its place left of the gutter,
  // arriving there as the refused name begins to enter (pass 041b, English: at its place it stood alone 2.8 s, the
  // stage's mass 47 px left of centre; gliding as the refused name entered, it crossed that name's first line. Pass
  // 041e, Chinese, the same form: at its place it stood alone 1.75 s, 49 px left, the reading of 041d, finding 2).
  const clarify = L("细化这个次序", "Clarify this order"),
    clarifyAt = endingAt([40, measure(clarify, NOTE)], [20]),
    refusedAt = en ? saidAt(s, "no-waive", "authority") : noWaive,
    alone = 960 - (60 + measure(clarify, NOTE)) / 2 - clarifyAt,
    clarifyLeft = clarifyAt + alone * (1 - glide(t, arriveAt(refusedAt) - glideTime(alone), alone));
  documentMark(clarifyLeft, ROW_Y[0] - 26, 40, 52, { alpha: lead, rows: 2 });
  nameText(clarify, clarifyLeft + 60, ROW_Y[0], {
    align: "left",
    alpha: lead,
    size: NOTE,
  });
  // The cross refuses the authority itself: 「授予豁免义务的权限」 / "authority to waive an obligation", the words
  // of 「细化不授予豁免义务的权限」 / "clarifying it grants no authority to waive an obligation" without their negation.
  // In English it enters on its own first word, "authority" (pass 041a: on "clarifying", its second line stood 1.85 s
  // before its words, over the film's lead of 1.5 s within a clause).
  refusedName(
    L("授予豁免义务的权限", ["Authority to waive", "an obligation"]),
    textLeft(),
    ROW_Y[0],
    { align: "left", alpha: q * arrive(t, refusedAt), size: NOTE },
  );
  // Waiving an obligation: named as it is said, then what must come first.
  nameText(L("豁免一项义务", "Waive an obligation"), GUTTER[0], ROW_Y[1], {
    align: "right",
    color: P.unknown,
    alpha: q * arrive(t, at(s, "waive")),
    size: NOTE,
  });
  mustFrom(
    L(["在行动之前确立这项权限", "并解决所有冲突"], ["Established, and any conflict", "resolved, before acting"]),
    ROW_Y[1],
    t,
    rows,
    1,
    q,
    [saidAt(s, "establish", L("并解决所有冲突", "resolved"))],
  );
  // A conflict of project rules with the guidelines: the project's rules and the conflict, each named as it is said
  // (Chinese says the rules first and the conflict last, English the reverse), then what must happen to it.
  const when = at(s, "conflict-when"),
    whenEnd = at(s, "conflict-when", { end: true }),
    rulesAt = L(when, when + 0.35 * (whenEnd - when)),
    conflictAt = L(whenEnd - 0.5, when);
  // Each edition sets them in its own order of words.
  const rulesName = L("项目规则", "Project rules"),
    conflictName = L("冲突", "A conflict"),
    rw = measure(rulesName, NOTE),
    cw = measure(conflictName, NOTE),
    // Chinese sets the two names side by side, 40 px apart (pass 041a: 14 px, 0.57 em, under the film's floor of 1.5 em
    // between two labels in a row); English sets the document mark 14 px after the conflict, between the two.
    rowGap = L(40, 14),
    groupLeft = endingAt([36, rw, cw], [16, rowGap]),
    [docX, rulesX, conflictX] = L(
      [groupLeft, groupLeft + 52, groupLeft + 52 + rw + rowGap],
      [groupLeft + cw + rowGap, groupLeft + cw + rowGap + 52, groupLeft],
    );
  documentMark(docX, ROW_Y[2] - 24, 36, 48, {
    alpha: q * arrive(t, rulesAt),
    rows: 2,
  });
  nameText(rulesName, rulesX, ROW_Y[2], {
    align: "left",
    alpha: q * arrive(t, rulesAt),
    size: NOTE,
  });
  nameText(conflictName, conflictX, ROW_Y[2], {
    align: "left",
    color: P.unknown,
    alpha: q * arrive(t, conflictAt),
    size: NOTE,
  });
  mustFrom(
    L(["讲明冲突和它的影响", "交给有权的人决定"], ["Go, with its impact,", "to an authorized decision"]),
    ROW_Y[2],
    t,
    rows,
    2,
    q,
    [saidAt(s, "decide-first", L("交给有权的人决定", "to an authorized decision"))],
  );
  // No Agent, tool or repository file grants itself authority: the Agent and a file, and the refusal.
  const own = q * listArrive(t, rows, 3),
    named = q * arrive(t, at(s, "agents-files")),
    agentName = L("智能体", "Agent"),
    fileName = L("文件", "File"),
    aw = measure(agentName, NOTE),
    agentLeft = endingAt([44, aw, 46, measure(fileName, NOTE)], [14, 24, 14]);
  agentMark(agentLeft + 22, ROW_Y[3], { alpha: named });
  nameText(agentName, agentLeft + 58, ROW_Y[3], {
    align: "left",
    alpha: named,
    size: NOTE,
  });
  // The file is the last word of the phrase in both editions.
  const filed = q * arrive(t, at(s, "agents-files", { end: true }) - 0.4),
    docLeft = agentLeft + 82 + aw;
  documentMark(docLeft, ROW_Y[3] - 30, 46, 60, { alpha: filed, rows: 2 });
  nameText(fileName, docLeft + 60, ROW_Y[3], {
    align: "left",
    alpha: filed,
    size: NOTE,
  });
  refusedName(
    // Two lines in English, so the refusal stays between the rails.
    L("给自己授予组织权限", ["Grant organizational", "authority to itself"]),
    textLeft(),
    ROW_Y[3],
    { align: "left", alpha: own, size: NOTE },
  );
  // Professional judgment belongs to the competent; it grants no authority: a refused way to the seal.
  const judged = q * arrive(t, expertise),
    // The refused way and its cross 1.4 s ahead in Chinese since the whole check of 9 December: the stage held still
    // 3.57 s while "but professional ability itself grants no" was said, the marks all placed by 172.5.
    refused = q * arrive(t, L(Math.max(at(s, "competent"), grantsNo - 1.4), grantsNo)),
    sealed = q * arrive(t, word),
    y = ROW_Y[4],
    judgment = L("专业判断", "Professional judgment"),
    // The name ends on the gutter's left edge: the person and the balance take 154 px before it.
    judgeLeft = endingAt([154, measure(judgment)], [0]);
  personMark(judgeLeft + 20, y + 4, {
    alpha: q * arrive(t, at(s, "competent")),
    size: 0.85,
  });
  balanceMark(judgeLeft + 90, y + 2, { alpha: judged });
  nameText(judgment, judgeLeft + 154, y, {
    align: "left",
    alpha: judged,
  });
  line(textLeft(), y, textLeft() + 120, y, { color: P.line, width: WEIGHT, alpha: refused });
  cross(textLeft() + 60, y, 24, { alpha: refused, width: WEIGHT });
  sealMark(textLeft() + 154, y, 20, { alpha: sealed });
  nameText(L("权限", "Authority"), textLeft() + 190, y, {
    align: "left",
    color: P.authority,
    alpha: sealed,
  });
  void ctx;
}

scenes["03"] = function (s, t) {
  const [order, projects] = ids(s, ["order", "projects"]);
  questionsStage(s, t, stageOut(t, order));
  orderStage(s, t, stageIn(t, order) * stageOut(t, projects));
  limitsStage(s, t, stageIn(t, projects));
};
