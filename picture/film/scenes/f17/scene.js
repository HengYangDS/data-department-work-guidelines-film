/* 17 the escalation (communicate.md:171-193; "while the comparison runs" an extension, derivation-2026-11-23.md:231).
 * While the comparison runs, the report's release window nears; the researcher writes the escalation the guidelines
 * illustrate: do not admit the revised history for the simulation yet, since when the corrected values became knowable
 * is unverified; the result could depend on information unavailable then; the file kept exploratory; the
 * recommendation; the two options, the release going ahead or this result rescheduled; who must choose, and by when,
 * while evidence gathering goes on and the use stays pending. Then the same board under the guidelines' four parts of
 * an escalation, each named with its force. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  backtestCard,
  builtLabel,
  builtNote,
  chartOf,
  documentMark,
  extensionTag,
  force,
  gearMark,
  later,
  neededRing,
  opens,
  openBoard,
  personMark,
  saidAt,
  stopMark,
  trace,
} from "../../case/objects.js";
import { cross } from "../../drawing/symbols.js";
import { link } from "../../drawing/links.js";
import { labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { clauseStart } from "../../timing/cues.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";
import { CARD, LINE_Y, PAGE_X, releaseLine, releaseMark, resultCard, windowMark } from "./case.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
/* A gear that runs while the voice speaks, from the words that start it. */
const running = (t, from) => (voiceTime(t) - voiceTime(arriveAt(from))) * 0.8;

/* While the comparison runs, the release window nears (17.1, an extension): a time line; the comparison, the Agent and
 * its turning gear over the line at now, tagged; the report's release window, a gold stretch further on; the time
 * left between them drawn as "is near" is said. The stage stands whole from the chapter's first word. Now stands just
 * left of the centre, so the Agent, its gear and its name, which stand 1.5 s before the window is named, do not pull
 * the mass more than 90 px left while they wait (rule 3's build-up clause, filmkit's REVIEWED_BUILD); the window
 * stands 20 px further right, so the two names under the line stay apart at the tests' wider default widths. */
const NOW_X = 795,
  AGENT_X = NOW_X - 90,
  WINDOW = [1140, 1360];
function nearStage(s, t, q) {
  if (q <= 0) return;
  const [comparison, window, near] = ids(s, ["comparison", "window", "near"]),
    lead = q * Math.max(opens(t, s), arrive(t, comparison));
  illustrative(lead);
  releaseLine(lead);
  agentMark(AGENT_X, 480, { alpha: lead });
  gearMark(NOW_X, 480, 24, { alpha: lead, turn: running(t, comparison) });
  link(NOW_X, 506, NOW_X, LINE_Y - 18, { width: WEIGHT, alpha: lead, end: false });
  line(NOW_X, LINE_Y - 16, NOW_X, LINE_Y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
  extensionTag(NOW_X + 90, 420, lead);
  nameText(L("比对还在进行", "Comparison is still running"), NOW_X, 652, {
    alpha: q * arrive(t, comparison),
  });
  const w = q * arrive(t, window);
  windowMark(WINDOW, w);
  nameText(L("报告的发布窗口", "The report’s release window"), (WINDOW[0] + WINDOW[1]) / 2, 652, {
    alpha: w,
  });
  const n = q * arrive(t, near);
  link(NOW_X + 8, LINE_Y, WINDOW[0] - 8, LINE_Y, {
    color: P.ink,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: near },
    end: false,
  });
  nameText(L("已经临近", "Near"), (NOW_X + WINDOW[0]) / 2, 562, {
    alpha: n,
    size: NOTE,
    color: P.muted,
  });
}

/* The escalation as the researcher writes it (17.2 to 17.4): one open board of four parts, each written in as it is
 * said. Risk: do not admit the revised history for this simulation yet, a stop sign on it; the vendor changed earlier
 * values, the corrected stretch in rust on a small series; when they became knowable, a value needed and not held, and
 * unverified, in rust. Impact: the result, whose curve turns rust as "could depend on information unavailable" is said.
 * Containment: the file, kept exploratory. Decision: the recommendation, and what the researcher obtains and rechecks
 * meanwhile, a gear. The parts are named in 17.7. */
const BOARD = { left: 360, right: 1560, top: 256, bottom: 800, cuts: [448, 548, 630] },
  MARK_X = 520,
  TEXT_X = 606;
// The small series at the first part's right end, its name over it on two lines in a smaller size, so the name stands
// apart from the request's line that ends left of it and does not read as that line going on (reading-preview-034-
// ch6-11-zh.md, finding 8).
const SERIES = chartOf({ x0: 1250, x1: 1530, axis: 432, cy: 374, sy: 0.36 });
function writeStage(s, t, q) {
  if (q <= 0) return;
  const [
      writes,
      ,
      vendor,
      knowable,
      unverified,
      todayFile,
      depend,
      exploratory,
      recommend,
      obtain,
      recheck,
    ] = ids(s, [
      "writes",
      "not-yet",
      "vendor",
      "knowable",
      "unverified",
      "today-file",
      "depend",
      "exploratory",
      "recommend",
      "obtain",
      "recheck",
    ]),
    lead = q * arrive(t, writes);
  illustrative(lead);
  // The researcher writes: the board's heading, a person and the words.
  const who = L("研究员写道", "The researcher writes"),
    left = 960 - (52 + widest(who)) / 2;
  personMark(left + 16, 220, { alpha: lead, size: 0.75 });
  nameText(who, left + 52, 212, { align: "left", alpha: lead });
  const parts = openBoard(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, BOARD.cuts);
  // Risk: the request, built as it is said, its stop sign on "do not admit".
  const request = L(
      ["这次历史模拟，", "暂不要准入", "修订后的价格历史"],
      ["Do not admit ", "the revised price history ", "for this historical simulation yet"],
    ),
    halt = partTimes(s, "not-yet", request)[L(1, 0)];
  stopMark(MARK_X, 290, 16, { alpha: q * arrive(t, halt) });
  builtNote(t, s, ["not-yet", request], TEXT_X, 276, { size: LABEL, width: 620, alpha: q });
  // The vendor changed earlier values: the published series, its corrected stretch drawn on in rust.
  const v = q * arrive(t, vendor),
    [a, b] = SERIES.window;
  line(SERIES.x0, SERIES.axis, SERIES.x1, SERIES.axis, { color: P.line, width: WEIGHT, alpha: v });
  trace(SERIES.published(SERIES.x0, a), { alpha: v });
  trace(SERIES.published(a, b), { alpha: v * mix(1, 0.62, later(t, vendor, 0.3)) });
  trace(SERIES.published(b, SERIES.x1), { alpha: v });
  trace(SERIES.revised(a, b), { color: P.unknown, alpha: v, draw: { t, at: vendor + 0.3 } });
  nameText(
    L(["供应商改动了", "以前的数值"], ["The vendor changed", "earlier values"]),
    (SERIES.x0 + SERIES.x1) / 2,
    278,
    {
      alpha: v,
      size: NOTE,
    },
  );
  // When they became knowable: a value needed and not held; unverified, in rust.
  const k = q * arrive(t, knowable),
    knowName = L("从何时起能够知道", "When they became knowable");
  neededRing(MARK_X, 396, { alpha: k, r: 16 });
  nameText(knowName, TEXT_X, 396, { align: "left", alpha: k, size: NOTE });
  // 40 px after it, 1.5 em and more (pass 041e: 28 px, 1.14 em, stood under 0.41.0's row floor).
  nameText(L("还没有核实", "Has not been verified"), TEXT_X + widest(knowName, NOTE) + 40, 396, {
    align: "left",
    alpha: q * arrive(t, unverified),
    size: NOTE,
    color: P.unknown,
  });
  // Impact: the result, whose curve turns rust while "could depend on information unavailable" is said.
  const mid = (i) => (parts[i][0] + parts[i][1]) / 2,
    r = q * arrive(t, todayFile),
    dependEnd = at(s, "depend", { end: true });
  backtestCard(MARK_X - 56, mid(1) - 36, 112, 72, {
    alpha: r,
    name: 0,
    on: ramp(t, depend, Math.max(0.4, dependEnd - depend)),
    rise: 28,
  });
  // A beat on the result as "information unavailable" is said; in English the name's second line joins on the same
  // words (pass 041e: whole on "could", it stood 1.7 s before them, over the film's lead of 1.5 s within a clause).
  const unavailable = saidAt(
    s,
    "depend",
    L("还没有的信息", "unavailable at the simulated decision"),
  );
  beats(t, MARK_X, mid(1), 70, [unavailable], { alpha: r });
  builtLabel(
    t,
    L(
      ["结果可能依赖模拟决策时还没有的信息"],
      ["Could make the result depend on information", "unavailable at the simulated decision"],
    ),
    [depend, unavailable],
    TEXT_X,
    mid(1),
    { align: "left", alpha: q, size: LABEL },
  );
  // Containment: the file, kept exploratory. The Chinese name is the narration's own 「仍标为探索性的」 (round 1 of the
  // December edition's review, F1: the name had rendered the English word for word, not the voice's words).
  const e = q * arrive(t, exploratory);
  documentMark(MARK_X - 24, mid(2) - 31, 48, 62, { alpha: e, rows: 2 });
  nameText(L("仍标为探索性的", "Kept exploratory"), TEXT_X, mid(2), { align: "left", alpha: e });
  // Decision: the recommendation, and what is obtained and rechecked meanwhile, an action.
  // Not the whole clause 「建议这次发布不含这项历史结果」, a whole Chinese caption cue: two texts side by side on the one
  // anchor, which read as one sentence, character for character. The English is one text and equals no cue. In
  // Chinese the row enters on 「建议」, the first word of its clause (the engine's clauseStart), so it stands at rest as
  // its caption yields to it: on the anchor's 「这次」 it was still fading in while 「建议」 was said (the 035j reader,
  // 149.0-149.43 s).
  const advise = q * arrive(t, L(clauseStart(recommend), recommend));
  let adviseX = TEXT_X;
  for (const piece of L(
    ["建议这次发布", "不含这项历史结果"],
    ["Leave this historical result out of the planned release"],
  )) {
    nameText(piece, adviseX, 668, { align: "left", alpha: advise });
    adviseX += measure(piece, LABEL);
  }
  const o = q * arrive(t, obtain);
  gearMark(MARK_X, 744, 18, {
    alpha: o,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(obtain))) / 3) * (Math.PI / 2),
  });
  nameText(
    L("取得更正前的快照和更正记录", "The earlier snapshot and correction history"),
    TEXT_X,
    724,
    { align: "left", alpha: o, size: NOTE },
  );
  nameText(L("重新核对可得时间", "Availability rechecked"), TEXT_X, 764, {
    align: "left",
    alpha: q * arrive(t, recheck),
    size: NOTE,
  });
}

/* The two options (17.5): the release proceeds, a report on the time line; hindsight, the result's rust curve, its way
 * into the release as point-in-time evidence refused; or this result rescheduled, its way past the release to a later
 * point, the delay drawn on the line and the new deadline a tick. */
const LATER_X = 1420;
function optionsStage(s, t, q) {
  if (q <= 0) return;
  const [proceeds, hindsight, reschedule, delays, deadline] = ids(s, [
      "proceeds",
      "hindsight",
      "reschedule",
      "delays",
      "deadline",
    ]),
    lead = q * arrive(t, proceeds);
  illustrative(lead);
  releaseLine(lead);
  releaseMark(lead);
  nameText(L("发布照常进行", "The release proceeds"), PAGE_X, 438, { alpha: lead });
  // Hindsight, not presented as point-in-time evidence: the result's rust curve, its way into the release refused.
  const h = q * arrive(t, hindsight),
    asEvidence = saidAt(s, "hindsight", L("当成当时的证据", "as point-in-time evidence"));
  resultCard(h);
  nameText(L("事后的信息", "Hindsight"), CARD.x + CARD.w / 2, CARD.y - 30, {
    alpha: h,
    color: P.unknown,
  });
  const refused = q * arrive(t, asEvidence),
    crossX = (CARD.x + 140 + PAGE_X - 44) / 2;
  link(CARD.x + 140, CARD.y + CARD.h + 4, PAGE_X - 44, 515, {
    route: "vh",
    width: WEIGHT,
    alpha: refused,
    draw: { t, at: asEvidence },
  });
  cross(crossX, 515, 26, { alpha: q * later(t, asEvidence, 0.4), width: WEIGHT });
  nameText(L("当成当时的证据", "As point-in-time evidence"), crossX, 558, {
    alpha: refused,
    size: NOTE,
  });
  // Or this result rescheduled: its way past the release to a later point.
  const r = q * arrive(t, reschedule);
  link(CARD.x + CARD.w, CARD.y + 20, LATER_X, LINE_Y - 12, {
    route: "hv",
    width: WEIGHT,
    alpha: r,
    draw: { t, at: reschedule },
  });
  nameText(
    L("这项结果改期发布", "Reschedule this result"),
    (CARD.x + CARD.w + LATER_X) / 2,
    CARD.y - 14,
    { alpha: r },
  );
  const d = q * arrive(t, delays);
  link(PAGE_X + 8, LINE_Y, LATER_X - 8, LINE_Y, {
    color: P.ink,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: delays },
    end: false,
  });
  line(LATER_X, LINE_Y - 18, LATER_X, LINE_Y + 18, {
    color: P.ink,
    width: WEIGHT,
    alpha: q * arrive(t, deadline),
  });
  // Not "Which delays it and requires a new deadline", a whole English caption cue.
  builtNote(
    t,
    s,
    [
      ["delays", [L("代价是推迟，", "Delays it ")]],
      ["deadline", [L("并要重新定期限", "and requires a new deadline")]],
    ],
    (PAGE_X + LATER_X) / 2,
    632,
    { size: LABEL, align: "center", alpha: q },
  );
}

/* Who chooses, and by when (17.6): the decision owner for this use, gold, above; the gold way down to the time line
 * before the release window, as "must choose before the release window" is said; the Agent's gear still turning on the
 * line, the evidence gathering within the existing delegation; the case's result, its use pending. */
const OWNER_X = 960,
  WINDOW_2 = [1020, 1240],
  // The Agent's gear stands 120 px nearer the centre than it began, so the Agent, the gear and their name, which stand
  // with the owner's way for about 2.8 s before the result comes at the right, do not pull the lit mass more than 90 px
  // left (rule 3 as this release's engine applies it, its mass audit). Pass 035q: 40 px nearer still, as the name now
  // holds its subject; at 560 the English, on two lines, held the mass 94 px left for the 2.9 s before the result
  // comes, and the Chinese 80 px left for 5 s. Pass 035r: its name now stands in the size of the window's name beside
  // it, so the two read as two names of one rank (the Chinese reading of 035q, finding 3), and the gear 90 px nearer
  // again: at 600 the larger name held the mass 85 px left in Chinese and 100 px in English until the result comes.
  // Pass 035s, English: 30 px further left, and the window's name 20 px right of the stem (below), so the gear's first
  // line and the window's name, one size on one baseline, stand 129 px apart, not 78, with the stem's tick between
  // them: at 78 a careful viewer might run "continues" into "Must" (the English reading of 035r, finding 2). The
  // parting is shared between the two so each phase moves no more than 5 px: the mass before the gear +71 (+66),
  // with it -57 (-52), at rest +35 (+39). The gear alone at 640 held -68 with it; the window's name alone at the
  // window's start, +81 before it.
  GEAR_X = L(690, 660);
function chooseStage(s, t, q) {
  if (q <= 0) return;
  const [owner, choose, continues, pending] = ids(s, ["owner", "choose", "continues", "pending"]),
    lead = q * arrive(t, owner);
  illustrative(lead);
  releaseLine(lead);
  personMark(OWNER_X, 330, { alpha: lead, color: P.authority });
  nameText(L("这项用途的决策负责人", "The decision owner for this use"), OWNER_X, 394, {
    alpha: lead,
  });
  const c = q * arrive(t, choose);
  link(OWNER_X, 432, OWNER_X, LINE_Y - 20, {
    color: P.authority,
    width: WEIGHT,
    alpha: c,
    draw: { t, at: choose },
    end: false,
  });
  line(OWNER_X, LINE_Y - 16, OWNER_X, LINE_Y + 16, { color: P.authority, width: WEIGHT, alpha: c });
  windowMark(WINDOW_2, c, { ends: false });
  // Under the stem and the window both, so the window has its name: it starts at the stem and runs over the window, so
  // the gear's name keeps clear of it in both editions (centred under the two, the English would cross it). In English
  // it starts 20 px right of the stem (pass 035s, above).
  nameText(
    L("要在发布窗口之前选择", "Must choose before the release window"),
    L(OWNER_X - 4, OWNER_X + 16),
    648,
    { align: "left", alpha: c },
  );
  // Evidence gathering continues within the existing delegation: the Agent's gear, turning on the voice's clock.
  const g = q * arrive(t, continues);
  agentMark(GEAR_X - 80, 520, { alpha: g });
  gearMark(GEAR_X, 520, 22, { alpha: g, turn: running(t, continues) });
  link(GEAR_X, 544, GEAR_X, LINE_Y - 4, { width: WEIGHT, alpha: g, end: false });
  // The whole clause, its subject with it (the echo-cuts sheet, row 13, approved 29 November, D-90), in the window's
  // name's size; in English on its two approved lines, "Evidence gathering continues / within the existing
  // delegation". Its first line stands on the window's name's row in both editions (the English reading of the 0.35.0
  // preview, item 10), the second under it.
  nameText(
    L("证据收集在现有委托内继续", [
      "Evidence gathering continues",
      "within the existing delegation",
    ]),
    GEAR_X,
    648 - labelSize(LABEL) / 2,
    {
      alpha: g,
      valign: "top",
    },
  );
  // The use stays pending: the case's result, held.
  const p = q * arrive(t, pending);
  backtestCard(1360, 420, 160, 90, { alpha: p, name: 0, on: 1, rise: 36 });
  nameText(L("保持待定", "The use stays pending"), 1440, 546, { alpha: p });
}

/* The guidelines' four parts of an escalation (17.7): the same board under its heading, each part named at its left on
 * its words with its force (must: the risk, and who decides by when; should: the impact, the containment attempted, the
 * options and the recommendation); the case's escalation now faint rows of its parts. */
const ROWS = [2, 1, 1, 3];
function partsStage(s, t, q) {
  if (q <= 0) return;
  const [fourParts, risk, impact, containment, options, should, decides] = ids(s, [
      "four-parts",
      "risk",
      "impact",
      "containment",
      "options",
      "should",
      "decides",
    ]),
    lead = q * arrive(t, fourParts);
  nameText(
    L("指南给上报定的四个部分", "The four parts the guidelines set for an escalation"),
    960,
    212,
    { alpha: lead },
  );
  // The two one-row parts, the impact and the containment, stand at one height here (91 px each): the case's own cuts,
  // which fit what the researcher wrote in them, left them at 100 and 82 px under two identical rows (round 4 of the
  // December edition's review, N23). The board opens anew on this stage (17.5 and 17.6 show none), so the line between
  // them standing 9 px higher than in 17.2-17.4 is seen as no move.
  const [first, , last] = BOARD.cuts,
    cuts = [first, (first + last) / 2, last];
  const parts = openBoard(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, cuts);
  parts.forEach(([y0, y1], k) => {
    const n = ROWS[k];
    for (let r = 0; r < n; r++) {
      const ry = (y0 + y1) / 2 + (r - (n - 1) / 2) * 40;
      // Faint (under the 0.35 of a firm mark): they recall the case's words and wait for no name.
      line(1040, ry, r % 2 ? 1320 : 1460, ry, { color: P.ink, width: WEIGHT, alpha: lead * 0.3 });
    }
  });
  const mid = (i) => (parts[i][0] + parts[i][1]) / 2,
    shouldBar = q * arrive(t, should),
    rows = [
      [L("风险", "The risk"), mid(0), risk, "must"],
      [L("影响", "The impact"), mid(1), impact, "should"],
      [L("已做的控制", "The containment attempted"), mid(2), containment, "should"],
      [L("方案和建议", "The options and the recommendation"), mid(3) - 26, options, "should"],
      [L("由谁在何时之前决定", "Who must decide, by when"), mid(3) + 26, decides, "must"],
    ];
  for (const [name, y, word, kind] of rows) {
    const a = q * arrive(t, word);
    force(kind, BOARD.left + 96, y, 30, kind === "must" ? a : Math.min(a, shouldBar));
    nameText(name, BOARD.left + 120, y, { align: "left", alpha: a, set: "parts" });
  }
}

scenes["17"] = function (s, t) {
  const [writes, proceeds, owner, fourParts] = ids(s, [
    "writes",
    "proceeds",
    "owner",
    "four-parts",
  ]);
  nearStage(s, t, stageOut(t, writes));
  writeStage(s, t, stageIn(t, writes) * stageOut(t, proceeds));
  optionsStage(s, t, stageIn(t, proceeds) * stageOut(t, owner));
  chooseStage(s, t, stageIn(t, owner) * stageOut(t, fourParts));
  partsStage(s, t, stageIn(t, fourParts));
};
