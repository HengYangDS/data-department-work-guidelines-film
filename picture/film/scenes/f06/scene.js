/* 06 the stop rule (charter.md:15-19), and the case's stop. Four things that must be clear stand between two rails,
 * each named on its words; "unclear" turns them to open places; who must stop, and the two ways out. Then the case: the
 * researcher holds the result back from the internal report and asks the head of research (an extension). Then only
 * the affected step stops. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  documentMark,
  extensionTag,
  agentMark,
  gearMark,
  listArrive,
  neededRing,
  personMark,
  rails,
  stopMark,
  opens,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The four things that must be clear, the set the narration states together, two by two between two rails in its
 * order, a divider and a rule between them; on "unclear" each gains an open place, a value needed and not held.
 * Members and their Agents, the stop, and the two ways out: ask an authorized person to decide, or escalate. The
 * rails hold the four things only (D-69, rule 2: they mean that set and no longer frame the whole stage); they stand
 * from the scene's first word, so the set has its extent before its members arrive, and the first two members stand
 * either side of x 960, so the set keeps its weight on the centre while it builds (rule 3). */
// Fourth pass: the four things' board, the row of who stops and the two ways out stand 40, 32 and 32 px lower than in
// the third pass, so the opening (the board alone, for 4 to 6 s while the four things are said) sits 66 px high, not
// 106, and 「只要有一项不清楚」 / "Unclear" keeps 10 px from the row under it.
// Pass r1-11b: 20 px lower again (60), so the board alone, still for 4 to 4.6 s, stands within 50 px of y 510 by the
// engine's box (it read −66).
const BOARD_DY = 60;
const FOUR_AT = [
  [740, 318 + BOARD_DY],
  [1180, 318 + BOARD_DY],
  [740, 432 + BOARD_DY],
  [1180, 432 + BOARD_DY],
];
const LOW = 118;
function ruleStage(s, t, q) {
  if (q <= 0) return;
  const things = ids(s, ["target", "owner-q", "critical", "consequences"]),
    [unclear, members, stop, ask, escalate] = ids(s, [
      "unclear",
      "members",
      "stop",
      "ask",
      "escalate",
    ]),
    // The set's rails stand on the scene's first word, which is its first thing's.
    lead = q * Math.max(opens(t, s), arrive(t, things[0])),
    open = q * arrive(t, unclear);
  rails(520, 1400, 290 + BOARD_DY, 518 + BOARD_DY, lead, [960]);
  // The rule between the two rows, its own stroke touching the rails and the divider: one mark with them.
  stroke(
    () => {
      ctx.moveTo(520, 404 + BOARD_DY);
      ctx.lineTo(1400, 404 + BOARD_DY);
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  [
    L("对象或目标", "The subject or target"),
    // One line in English too: its cell is 440 px wide, so the name no longer breaks.
    L("权限或决策负责人", "The authority or decision owner"),
    L("关键事实", "The critical facts"),
    L("后果", "The consequences"),
  ].forEach((name, i) => {
    const a = q * listArrive(t, things, i),
      [x, y] = FOUR_AT[i];
    nameText(name, x, y, { alpha: a, size: NOTE, set: "four" });
    neededRing(x, y + 50, { alpha: Math.min(a, open) });
  });
  nameText(L("只要有一项不清楚", "Unclear"), 960, 552 + BOARD_DY, {
    color: P.evidence,
    alpha: open,
    size: NOTE,
  });
  // Who must stop: members and their Agents, and the stop on the affected action, one row at the centre.
  // The row's two halves are set by edition, so the English name of the members keeps 10 px from the stop sign.
  const who = q * arrive(t, members),
    halted = q * arrive(t, stop),
    // The English members 40 px further left (pass r1-11b), clear of "Unclear" over them now the board is lower. The
    // Chinese members 20 px further left and the stop 20 px further right, so 「只要有一项不清楚」 between them over the row
    // keeps about 30 px from each, not 6 to 10 (the Chinese reading of the 0.35.0 preview, item 7).
    [px, sx] = L([540, 1115], [440, 1100]);
  personMark(px, 520 + LOW, { alpha: who });
  agentMark(px + 76, 524 + LOW, { alpha: who });
  nameText(L("成员和智能体", "Members and their Agents"), px + 120, 524 + LOW, {
    align: "left",
    alpha: who,
  });
  stopMark(sx, 524 + LOW, 26, { alpha: halted });
  nameText(L("停下受影响的行动", "Stop the affected action"), sx + 44, 524 + LOW, {
    align: "left",
    alpha: halted,
  });
  // Two ways out of the stop, either one: to an authorized person who decides, or up.
  const asked = q * arrive(t, ask),
    up = q * arrive(t, escalate),
    // Fourth pass: each way out ends level with its name, the person's name beside the person, so the stage's foot is
    // 90 px higher than first composed and the whole stands within 50 px of y 510 once both ways stand.
    outY = 620 + LOW;
  link(sx, 556 + LOW, 720, outY - 36, {
    route: "vhv",
    width: WEIGHT,
    alpha: asked,
    draw: { t, at: ask },
  });
  personMark(720, outY, { color: P.authority, alpha: asked });
  nameText(L("请有权的人决定", "Ask an authorized person to decide"), 760, outY, {
    align: "left",
    alpha: asked,
    size: NOTE,
  });
  link(sx, 556 + LOW, sx + 220, outY - 30, {
    route: "vhv",
    width: WEIGHT,
    alpha: up,
    draw: { t, at: escalate },
  });
  // The fork's two outcomes in one size (the English reading of the 0.35.0 preview, finding 7).
  nameText(L("上报", "Escalate"), sx + 220, outY, { alpha: up, size: NOTE });
}

/* The case (an extension, derivation-2026-11-23.md:222): the researcher cannot say who decides whether the result may be
 * used, holds it back from the department's internal research report, and asks the head of research. Laid out on the
 * centre line: the question at the top between the researcher and the head of research, the result at the centre, the
 * report under it with the way to it refused, so the stage stays balanced as it builds in either language's order. */
function caseStage(s, t, q) {
  if (q <= 0) return;
  const [result, decides, researcher, held, report, head] = ids(s, [
      "result",
      "cannot-say",
      "researcher",
      "held",
      "report",
      "head",
    ]),
    // The result stands from the stage's first words: named by its own words in Chinese, which say it first, and in
    // English, which says the researcher first, at most 1.4 s before its own words (fourth pass: on the 0.34.0
    // timelines English says "the result" 2.0 s after "The researcher", and the card stood 2.0 s early).
    lead = q * arrive(t, Math.max(L(result, researcher), result - 1.4)),
    // The English stage stands 28 px further left than first composed, its names being longer on the right, so its
    // box keeps within 50 px of x 960 (D-70).
    dx = L(0, -28);
  // Under 60,000 px², so the card is not read as a form to fill.
  backtestCard(760 + dx, 444, 440, 136, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 60,
  });
  extensionTag(1200 + dx, 416, lead);
  illustrative(lead);
  // Named beside the card on the side that balances the stage in each language's order of words.
  nameText(L("这项结果", "The result"), L(740, 1220) + dx, 512, {
    align: L("right", "left"),
    alpha: q * arrive(t, result),
  });
  // The question between the researcher and the head of research: who decides, a value not held.
  const who = q * arrive(t, researcher),
    asked = q * arrive(t, decides),
    asks = q * arrive(t, head);
  // The top row spreads to the width of each language's names. Fourth pass: the English researcher stands 28 px
  // further right, so the researcher with the card does not hold the box over 90 px left for 1.5 s (1.8 s on the
  // 0.34.0 timing, once the card came within 1.4 s of "the result").
  const [left, middle, right] = L([760, 980, 1200], [700, 942, 1222]);
  personMark(left, 282, { alpha: who });
  nameText(L("研究员", "The researcher"), left, 342, { alpha: who });
  link(left + 40, 282, right - 40, 282, {
    width: WEIGHT,
    alpha: asks,
    draw: { t, at: head },
  });
  neededRing(middle, 282, { alpha: asked });
  nameText(L("由谁决定", "Who decides"), middle, 328, {
    color: P.evidence,
    alpha: asked,
    size: NOTE,
  });
  personMark(right, 282, { color: P.authority, alpha: asks });
  nameText(L("研究负责人", "The head of research"), right, 342, {
    alpha: asks,
  });
  // The way from the result down to the report, stopped for now: held back. The stop sign (an action stopped, as in
  // 06.1), not a cross: the researcher pauses the step until the head of research decides, and refuses nothing; the
  // words beside a cross may hold no negation, and 「暂不把它写进」 holds one.
  const back = q * arrive(t, held),
    named = q * arrive(t, report);
  link(980 + dx, 596, 980 + dx, 694, {
    width: WEIGHT,
    alpha: back,
    draw: { t, at: held },
  });
  stopMark(980 + dx, 645, 18, { alpha: back });
  nameText(L("暂不把它写进", "Held back"), 1010 + dx, 645, {
    align: "left",
    color: P.muted,
    alpha: back,
    size: NOTE,
  });
  documentMark(930 + dx, 702, 100, 124, { alpha: named, rows: 4 });
  nameText(L("部门内部的研究报告", "Internal research report"), 1050 + dx, 764, {
    align: "left",
    alpha: named,
  });
}

/* Only the affected step stops: the stopped step at the left with its stop sign and its name under it, set apart by a
 * gap in the line; the other authorized work, four steps that do not depend on it, named above them with 「可以继续」 /
 * "May continue", turning on. Nothing that continues stands with the stopped step (the preview, 24 November: 「可以继续」
 * under the stopped gear read as "the affected step may continue"). */
/* The stopped step and its stretch stand 80 px further right than first composed, so the stage's weight stays within
 * 90 px of x 960 before the other work is named (D-70). */
const STEP_X = [520, 760, 1000, 1240, 1480];
function onlyStage(s, t, q) {
  if (q <= 0) return;
  const [affected, others, carry] = ids(s, ["affected", "others", "continue"]),
    lead = q * arrive(t, affected),
    named = q * arrive(t, others),
    going = q * arrive(t, carry);
  // One stroke: the stopped step's stretch, a gap, then the stretch of the work that goes on.
  stroke(
    () => {
      ctx.moveTo(400, 520);
      ctx.lineTo(600, 520);
      ctx.moveTo(680, 520);
      ctx.lineTo(1600, 520);
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  // The stopped step, dimmed, with the stop sign touching it; the other four as one mark that turns on the voice clock
  // once 「可以继续」 / "may continue" is said, so they rest in the quiet after the thought.
  gearMark(STEP_X[0], 520, 30, { alpha: lead * 0.62 });
  stopMark(STEP_X[0], 466, 22, { alpha: lead });
  gearMark(0, 520, 30, {
    alpha: lead,
    xs: STEP_X.slice(1),
    turn: clamp((voiceTime(t) - voiceTime(carry)) / 2.5) * (Math.PI / 4),
  });
  nameText(L("受影响的这一步", "The affected step"), STEP_X[0], 594, {
    alpha: lead,
  });
  nameText(L("经过授权的其他工作", "Other authorized work"), 1120, 404, {
    alpha: named,
  });
  nameText(L("可以继续", "May continue"), 1120, 446, {
    color: P.muted,
    alpha: going,
    size: NOTE,
  });
}

scenes["06"] = function (s, t) {
  const [result, affected] = ids(s, ["result", "affected"]),
    caseAt = L(result, at(s, "researcher"));
  ruleStage(s, t, stageOut(t, caseAt));
  caseStage(s, t, stageIn(t, caseAt) * stageOut(t, affected));
  onlyStage(s, t, stageIn(t, affected));
};
