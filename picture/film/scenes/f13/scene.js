/* 13 from a signal to controlled use (data.md:80-134, 238-252, 332-348; the feed proposal, an extension, applies
 * data.md:141-142). The eight conditions of a durable asset, named under their count (picture words), and the label an
 * unmet one requires; permission for the use before it begins, and what deployment, feedback and starting to use do
 * not settle; the proposal of the corrected series as an operational feed, a separate decision under production's
 * checks at the high risk level, with feasibility and value assessed apart (picture words, fit §3 B); who approves
 * high-risk acts, the Agent's part refused; meaning conflicts to the domain owners, the technical decision's refusal
 * and the convenient schema's (picture words); and the data page's five more lists, each named with its count under
 * the page itself. Every change stands on an anchor of the script. */

import {
  PAGES,
  PLACE,
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  completes,
  later,
  chartOf,
  correction,
  documentMark,
  extensionTag,
  factMark,
  force,
  gearMark,
  listArrive,
  personMark,
  rails,
  recordMark,
  sealMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { SECOND } from "../../drawing/levels.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke, text } from "../../drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText, wholeOf, wrapName } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { mix, ramp } from "../../timing/easing.js";
import { thoughtEnd } from "../../timing/pauses.js";
import { glide, glideTime } from "../../timing/pace.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

/* The eight conditions (13.1, data.md:82-93), a pointed list: the heading on its words, the must bar as "must hold"
 * is said, the eight in the guidelines' order, one every 0.35 s from the count; under them the data's way into a
 * lasting work system, through them. If any is unmet (13.2) the way steps back and the data takes its label, each of
 * the four words joining on its own. The two rails bracket the eight conditions alone: the narration states them
 * together as one set of rules (「原文列出的八项条件必须全部成立」), the one meaning two rails keep under D-69; they enter
 * with the set's name, 「八项条件」 / "all eight conditions", so they never stand unnamed (the second pass; they entered
 * with the stage before). The data, a tall table, stands from the thought's first word, its way and the lasting work
 * system joining on their own words in the same clause, as before (the second pass made the table taller and set the
 * stage lower, so its opening stands centred and covered, the engine's gates). */
const CONDITIONS = L(
  ["含义可解释", "来源可追溯", "时间可识别", "过程可复现", "质量可核验", "运行可观测", "负责人明确", "用途有边界"],
  [
    "Meaning explainable",
    "Source traceable",
    "Time identifiable",
    "Process reproducible",
    "Quality verifiable",
    "Operation observable",
    "Owner identifiable",
    "Use bounded",
  ],
);
// One vertical budget: the data row alone (the opening) and the conditions over it (before the label) both stand within
// 50 px of y 510 (D-69 rule 3).
// The two rows of conditions stand 78 px apart, so their names keep the 48 px a rail's names keep (the detail audit).
const COND_X = [435, 785, 1135, 1485],
  COND_HEAD_Y = 252,
  COND_Y = [308, 386],
  COND_H = 52,
  RAILS = { top: 278, bottom: 416 },
  // The English data 60 px further right, so the lit picture does not lean left 2 s after the conditions are said (the
  // readers' measure, which decides: the films session, 26 November, 17:50).
  DATA = { left: L(520, 580), top: 428, w: 116, h: 218 },
  WAY_Y = 537,
  SYSTEM_X = 1260;
const LABELS = L(["探索性的", "临时的", "限定用途的", "有待核验"], ["Exploratory", "Temporary", "Limited-use", "Awaiting verification"]);
function conditionsStage(s, t, q) {
  if (q <= 0) return;
  const [data, system, eight, hold, any] = ids(s, ["data", "system", "eight", "hold", "any"]),
    lead = q * arrive(t, data);
  const heading = L("八项条件", "All eight conditions"),
    head = q * arrive(t, eight);
  // The heading and its bar yield as 13.2 begins, with the page mark: the stage turns from "all eight hold" to the label
  // the data carries, and the twelve names 13.2 keeps (the eight tiles, the data, the lasting system, the tag, and its
  // own name on the tail's words) then stand under the engine's twelve without the heading (the geometry check of
  // 9 December read thirteen at 627 s).
  const yieldHead = 1 - ramp(t, arriveAt(any), 0.4);
  rails(240, 1680, RAILS.top, RAILS.bottom, head);
  force("must", 960 - widest(heading) / 2 - 24, COND_HEAD_Y, 32, q * arrive(t, hold) * yieldHead);
  nameText(heading, 960, COND_HEAD_Y, { alpha: head * yieldHead });
  // English, since the round-1 sheet, names no page aloud here: the data page, as 23.2 and 24.9 point to a page, a small
  // page and its name, in the heading's row after it. It points to where 13.1's eight conditions are listed and yields
  // as 13.2 begins, so the stage keeps to twelve names when the data's label joins it (thirteen with the page, the
  // engine's name load, 9 December).
  if (en) {
    const px = 960 + widest(heading) / 2 + 40,
      page = head * (1 - ramp(t, arriveAt(any), 0.4));
    documentMark(px, COND_HEAD_Y - 16, 24, 32, { alpha: page, rows: 2 });
    nameText(PAGES[2][1], px + 40, COND_HEAD_Y, { align: "left", alpha: page, size: NOTE });
  }
  // All eight stand before 「必须全部成立」 / "must hold" ends: they follow the heading at even steps (0.35 s at most),
  // each whole before the voice's clock starts to slow, 0.4 s before the thought's last word ends. At 0.35 s the sixth
  // to eighth waited through the pause into 13.2 in English, and the fifth to eighth in Chinese (the English reading of
  // the 85ea26e9 preview, finding 1). A condition the pause would still hold part-way waits whole through it (`later`).
  const step = Math.min(0.35, (thoughtEnd(eight) - 0.8 - arriveAt(eight)) / CONDITIONS.length);
  CONDITIONS.forEach((name, i) =>
    tile(name, COND_X[i % 4], COND_Y[Math.floor(i / 4)], 330, q * later(t, eight, step * (i + 1), 0.4, { whole: true }), {
      set: "conditions",
      size: NOTE,
      h: COND_H,
    }),
  );
  // The data's way into a lasting work system, through the conditions; it steps back as an unmet one is named.
  const held = mix(1, SECOND, ramp(t, arriveAt(any), 0.4)),
    dx = DATA.left + DATA.w / 2;
  // Narrower than a frame (120 by 100), so the table is a mark named under it, not an empty frame.
  tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: lead });
  nameText(L("数据", "Data"), dx, DATA.top + DATA.h + 28, { alpha: lead });
  link(DATA.left + DATA.w + 8, WAY_Y, SYSTEM_X - 198, WAY_Y, { width: WEIGHT, alpha: q * arrive(t, system) * held, draw: { t, at: system } });
  link(960, RAILS.bottom, 960, WAY_Y - 10, { width: WEIGHT, alpha: head, draw: { t, at: eight }, end: false });
  tile(L("长期使用的工作体系", "A lasting work system"), SYSTEM_X, WAY_Y, 380, q * arrive(t, system) * held, { edge: P.ink, size: LABEL });
  // The label the data then carries: one tag of four words, a label set whole in its parts, each joining as it is
  // said (as `builtLabel` sets a long phrase), with no mark between them.
  const [labelled, ...words] = ids(s, ["labelled", "exploratory", "temporary", "limited", "awaiting"]),
    tag = q * arrive(t, labelled),
    gap = 30,
    whole = wholeOf(LABELS),
    width = LABELS.reduce((w, v) => w + measure(v, NOTE), 0) + gap * (LABELS.length - 1),
    left = DATA.left,
    tagTop = DATA.top + DATA.h + 68;
  link(dx, DATA.top + DATA.h + 56, dx, tagTop - 4, { width: WEIGHT, alpha: tag, draw: { t, at: labelled }, end: false });
  box(left - 20, tagTop, width + 40, 52, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: tag, radius: 6 });
  let x = left;
  LABELS.forEach((v, i) => {
    text(v, x, tagTop + 26, NOTE, { align: "left", alpha: q * arrive(t, words[i]), whole, set: "labels" });
    x += measure(v, NOTE) + gap;
  });
  // A limited use needs its own evidence and permission, said after the tag's four words (the English audit of
  // 9 December: the stage held still 3.9 s): one muted name under the tag, on its words.
  nameText(L("自己的证据和权限", "Its own evidence and permission"), DATA.left + 24, tagTop + 92, {
    align: "left",
    alpha: q * arrive(t, cue(s, "自己的证据", "its own evidence")),
    size: NOTE,
    color: P.muted,
  });
}

/* Permission before the use (13.3, its first sentence): a time line, the use's start a tick; production evidence
 * ready, a ruled record with its check, over the line just before the start; the permission for this use, a seal
 * standing on the line before the start with the must bar; deployment and feedback after the start, and the way from
 * them to another use refused. The record stands near the middle, so the line and the record balance while they
 * stand alone (D-69 rule 3). */
const USE_LINE = { left: 360, right: 1480, y: 620 },
  BEGINS_X = 1000;
function permissionStage(s, t, q) {
  if (q <= 0) return;
  const [begins, evidence, ready, obtain, deployment, other] = ids(s, [
      "begins",
      "production-evidence",
      "ready",
      "obtain",
      "deployment",
      "other-use",
    ]),
    lead = q * arrive(t, Math.min(begins, obtain)),
    y = USE_LINE.y;
  line(USE_LINE.left, y, USE_LINE.right, y, { color: P.line, width: WEIGHT, alpha: lead });
  const start = q * arrive(t, begins);
  line(BEGINS_X, y - 20, BEGINS_X, y + 20, { color: P.ink, width: WEIGHT, alpha: start });
  nameText(L("用途开始", "The use begins"), BEGINS_X, y + 52, { alpha: start });
  const e = q * arrive(t, evidence);
  // The record, its check and its name 30 px higher than the second pass set them, so the record's name and the seal's
  // stand 42 px apart and read as the names of two marks (the readings of 26 November: Chinese finding 5, English
  // finding 2).
  recordMark(832, 270, 96, 120, { alpha: e });
  nameText(L("生产证据", "Production evidence"), 880, 430, { alpha: e });
  check(968, 316, 30, { alpha: q * arrive(t, ready), draw: { t, at: ready }, width: WEIGHT });
  const sealed = q * arrive(t, obtain),
    permit = L("这项用途的权限", "Permission for the intended use");
  sealMark(680, 500, 32, { alpha: sealed });
  link(680, 534, 680, y - 8, { color: P.authority, width: WEIGHT, alpha: sealed, draw: { t, at: obtain } });
  force("must", 730, 500, 36, sealed);
  nameText(permit, 754, 500, { align: "left", alpha: sealed });
  // Deployment and feedback authorize no other use. The three stand 60 px further left than the second pass set them, so
  // the last state of the stage does not lean right into the next stage's opening, which leans left: the films
  // session's measure of 26 November joins the two into one run across the cut. They stand 30 px higher than that
  // pass set them, so the name of deployment and feedback shares the record's name's baseline (y 430) and stands 43 px
  // over the permission's name, not 13 px over its right end (the English reading of the 0.35.0 preview, finding 2).
  const d = q * arrive(t, deployment),
    o = q * arrive(t, other),
    gx = 1240,
    gy = 360;
  gearMark(gx, gy, 26, { alpha: d });
  nameText(L("部署和反馈", "Deployment and feedback"), gx, 430, { alpha: d });
  link(gx + 40, gy, gx + 146, gy, { width: WEIGHT, alpha: o, draw: { t, at: other } });
  cross(gx + 93, gy, 26, { alpha: q * later(t, other, 0.4), width: WEIGHT });
  tile(L("别的用途", "Other use"), gx + 230, gy, 160, o, { edge: P.line });
}

/* Adoption is observed use, not inferred from deployment (13.3, its second sentence): adoption, a tile over the middle;
 * its way down to the observed use, a blue observed point, at the lower right; deployment, a gear at the lower left, and
 * its way up to adoption refused as an inference. The start of use, a turning gear, and the open risk, a rust ring, went
 * with their words (v10.1.3, the owner's D-74); the stage stands as two rows, adoption over its two ways, so it keeps its
 * height and its share of the band (the engine's thin and vertical gates): it was one row at y 700 under them. Its
 * lower names stand at y 704, as low as the row's did, so 13.4's picture, which holds this stage until its first mark,
 * keeps the height it had (the engine's off_balance). */
// Adoption 20 px left of the middle and the two ways 200 px out from it, so the state before deployment is named, the
// tile and its observed use alone, stands within 90 px by the mass on the derived timing, where it holds 1.5 s.
const ADOPT = { x: L(940, 952), y: 400, w: 280 },
  LOWER = 640,
  // The two lower marks 200 px either side of the tile (740 and 1140, was 760 and 1160): the arch was lopsided, the
  // tile 20 px left of their midpoint and the observed use's way 80 px long against the gear's 32 (the Chinese reading
  // of the 85ea26e9 preview, finding 5; the same in English).
  OBSERVED_X = L(1140, 1152),
  DEPLOY_X = L(740, 752);
function adoptionStage(s, t, q) {
  if (q <= 0) return;
  const [adoption, observed, inferred] = ids(s, ["adoption", "observed", "inferred"]);
  const a = q * arrive(t, adoption),
    o = q * arrive(t, observed);
  tile(L("采用", "Adoption"), ADOPT.x, ADOPT.y, ADOPT.w, a, { edge: P.ink });
  link(ADOPT.x + ADOPT.w / 2 + 6, ADOPT.y, OBSERVED_X, LOWER - 34, { route: "hv", width: WEIGHT, alpha: o, draw: { t, at: observed } });
  factMark(OBSERVED_X, LOWER, { alpha: o });
  nameText(L("观察到的使用", "Observed use"), OBSERVED_X, LOWER + 64, { alpha: o });
  // Not inferred from deployment: the way up from the gear to adoption, refused on its vertical run, clear of its end.
  const n = q * arrive(t, inferred);
  gearMark(DEPLOY_X, LOWER, 22, { alpha: n });
  link(DEPLOY_X, LOWER - 32, ADOPT.x - ADOPT.w / 2 - 8, ADOPT.y, { route: "vh", width: WEIGHT, alpha: n, draw: { t, at: inferred } });
  cross(DEPLOY_X, (LOWER - 32 + ADOPT.y) / 2 + 10, 26, { alpha: q * completes(t, inferred, 0.4), width: WEIGHT });
  nameText(L("从部署推断", "Inferred from deployment"), DEPLOY_X, LOWER + 64, { alpha: n });
}

/* The proposal (13.4, an extension) and the separate decision it is (13.5): the corrected series and its way to an
 * operational feed, the feed dashed with its extension tag, and the one who proposes it standing over the feed's right,
 * so the proposal is as wide as a thought's picture should be from its second mark on (the engine's gates, the second
 * pass); the feed becomes a separate decision, gold, under it, the production checks joining from the left, at the high
 * risk level on the right; under the decision, technical feasibility and business value assessed apart, with the should
 * bar (picture words, data.md:130). */
// The Chinese corrected series' card 30 px narrower at its left than the second pass set it, the checks' row where it
// was, so the series and the proposer, which stand together before the feed is named, do not lean left for 1.5 s (the
// readers' measure, on the derived timing), and the settled stage keeps its width and centre.
// The card and its name 20 px higher than the third pass set them, so the name stands about 43 px over 「生产的检查」 /
// "The production checks" under it and the two do not read as one two-line label (the Chinese reading of the 0.35.0
// preview, finding 1); the way to the feed still leaves the card at y 530.
const CARD = { left: L(610, 580), right: 880, top: 450, bottom: 570 };
const FEED_CHART = chartOf({ x0: CARD.left + 25, x1: CARD.right - 25, axis: 535, cy: 490, sy: 0.3 });
// The feed, the decision and the high risk level 20 px further left than the second pass set them, so the settled
// stage, whose series now stands further right, keeps its mass within 90 px.
const FEED_X = 1150,
  FEED_Y = 530,
  DECIDE_Y = 670,
  // 16 px higher than the second pass set it, so its name keeps 10 px and more over the extension tag.
  PERSON = { x: L(1340, 1320), y: 344 },
  CHECK_LEFT = 516;
function proposalStage(s, t, q) {
  if (q <= 0) return;
  const [someone, series, feed, separate, checks, apply, high] = ids(s, [
      "someone",
      "corrected-series",
      "feed",
      "separate",
      "checks",
      "apply",
      "high",
    ]),
    lead = q * arrive(t, someone);
  illustrative(lead);
  personMark(PERSON.x, PERSON.y, { alpha: lead });
  nameText(L("有人提议", "Someone proposes"), PERSON.x, PERSON.y + 58, { alpha: lead, size: L(LABEL, NOTE) });
  const c = FEED_CHART,
    sv = q * arrive(t, series);
  box(CARD.left, CARD.top, CARD.right - CARD.left, CARD.bottom - CARD.top, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: sv, radius: 8 });
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: sv });
  correction(c, sv, { published: 0.62 });
  nameText(L("更正后的序列", "The corrected series"), (CARD.left + CARD.right) / 2, CARD.bottom + 32, { alpha: sv });
  const f = q * arrive(t, feed);
  link(CARD.right + 6, FEED_Y, FEED_X - 144, FEED_Y, { width: WEIGHT, alpha: f, draw: { t, at: feed } });
  tile(L("运行中的数据源", "An operational feed"), FEED_X, FEED_Y, 280, f, { edge: P.ink, dashed: 1, size: NOTE });
  // The tag stands 12 px over the feed's top edge, clear of it (the English reading of 26 November, finding 2).
  extensionTag(FEED_X + 140, FEED_Y - 66, f);
  // A separate decision, under production's checks, at the high risk level.
  const d = q * arrive(t, separate),
    k = q * arrive(t, checks),
    ap = q * arrive(t, apply),
    h = q * arrive(t, high);
  link(FEED_X, FEED_Y + 34, FEED_X, DECIDE_Y - 36, { color: P.authority, width: WEIGHT, alpha: d, draw: { t, at: separate } });
  tile(L("另一项决定", "A separate decision"), FEED_X, DECIDE_Y, 280, d, { edge: P.authority, size: NOTE });
  [CHECK_LEFT, CHECK_LEFT + 40, CHECK_LEFT + 80].forEach((x, i) => check(x, DECIDE_Y, 26, { alpha: k, draw: { t, at: checks + 0.12 * i }, width: WEIGHT }));
  nameText(L("生产的检查", "The production checks"), CHECK_LEFT + 118, DECIDE_Y, { align: "left", alpha: k, size: NOTE });
  link(L(CHECK_LEFT + 270, CHECK_LEFT + 414), DECIDE_Y, FEED_X - 144, DECIDE_Y, { width: WEIGHT, alpha: ap, draw: { t, at: apply } });
  link(FEED_X + 144, DECIDE_Y, FEED_X + 170, DECIDE_Y, { width: WEIGHT, alpha: h, draw: { t, at: high } });
  tile(L("高风险档", "High risk"), FEED_X + 250, DECIDE_Y, 160, h, { edge: P.ink });
  // Feasibility and value, assessed apart.
  const fe = q * later(t, separate, 0.35),
    va = q * later(t, separate, 0.7),
    feasibility = L("技术可行性", "Technical feasibility");
  force("should", FEED_X - 20 - widest(feasibility, NOTE) - 24, 750, 32, fe);
  nameText(feasibility, FEED_X - 20, 750, { align: "right", alpha: fe, size: NOTE });
  line(FEED_X, 726, FEED_X, 774, { color: P.line, width: WEIGHT, alpha: va });
  nameText(L("业务价值", "Business value"), FEED_X + 20, 750, { align: "left", alpha: va, size: NOTE });
}

/* Who approves (13.6, data.md:345-348): the five high-risk acts under their heading in two rows, two and three, each
 * row centred, each act on its words, gathered by a line under them that stands with the heading, and its way down to
 * a seal, the approval, with the must bar under it; the authorized decision owner at the seal's left, its gold way to
 * it; the Agent at its right, which may implement or help verify (its part named at its right), its way to the
 * approval refused. The heading and its
 * first act, said in one phrase (「高风险的用途准入」 / "High-risk use admission"), enter together, with the gathering
 * line across the rows, so the stage opens centred and wide enough (the engine's gates, the second pass). The acts
 * stand in two centred rows, no longer one row filling from the left, so the stage does not lean left for 3.5 to 4.2 s
 * while they are said (the readings of 26 November: Chinese finding 7, English finding 1), and about 60 px lower, the
 * Agent's part named at its right, not under it, so the heading, the acts and their line, which stand still while the
 * acts are said, and the whole stage each stand within 50 px of y 510. The owner stands 50 px further left, so its name stands 50 px clear of the must bar
 * and 「批准」 (the English reading, finding 2). The English heading is "High risk", the tier's name, as the tile of 13.5
 * names the same tier; the adjective before a noun stays hyphenated in the narration and the captions (the English
 * reading, finding 6). */
const ACTS = L(
  ["用途准入", "权限变更", "生产发布", "删除或覆盖", "不可逆的操作"],
  ["Use admission", "Permission changes", "Production releases", "Deletion or overwrite", "Irreversible actions"],
);
// The acts set at the note size, so the two rows' names stand 48 px and more apart (the engine's detail audit,
// rail_clear), the first row's within 90 px over the gathering line, so the line is named by the phrase it enters with
// (the engine's seat check), and the second row's 10 px and more over it (the clearance of a name from a stroke): at
// the label size the three cannot all hold.
const LINE_Y = 558,
  HEAD_Y = LINE_Y - 167,
  ACT_SIZE = NOTE,
  ACT_ROWS = [
    [0, 1],
    [2, 3, 4],
  ],
  ACT_Y = [LINE_Y - 101, LINE_Y - 26],
  ACT_GAP = L(60, 40),
  APPROVE_Y = LINE_Y + 90,
  OWNER_X = 650,
  // The English Agent and its part stand 50 px nearer the seal, so the settled stage stands within 50 px of x 960.
  AGENT_X = L(1240, 1190),
  // The Chinese rows 16 px right of centre, their names being lighter at the right.
  ACT_DX = L(16, 0);
function approvalStage(s, t, q) {
  if (q <= 0) return;
  const [highRisk, approve, owner, agent, implement, notApprove] = ids(s, [
      "high-risk",
      "approve",
      "owner",
      "agent",
      "implement",
      "not-approve",
    ]),
    acts = ids(s, ["admission", "permission-changes", "releases", "delete", "irreversible"]),
    lead = q * arrive(t, highRisk),
    widths = ACTS.map((v) => measure(v, ACT_SIZE)),
    rowWidth = (row) => row.reduce((w, i) => w + widths[i], 0) + ACT_GAP * (row.length - 1),
    total = Math.max(...ACT_ROWS.map(rowWidth));
  nameText(L("高风险", "High risk"), 960, HEAD_Y, { alpha: lead });
  const entered = [highRisk, ...acts.slice(1)];
  ACT_ROWS.forEach((row, r) => {
    let x = 960 + ACT_DX - rowWidth(row) / 2;
    for (const i of row) {
      nameText(ACTS[i], x, ACT_Y[r], { align: "left", alpha: q * listArrive(t, entered, i), set: "acts", size: ACT_SIZE });
      x += widths[i] + ACT_GAP;
    }
  });
  // The line spans 900 px or the widest row, so the opening covers a tenth of the band (the engine's thin runs).
  const span = Math.max(total, 900);
  line(960 - span / 2, LINE_Y, 960 + span / 2, LINE_Y, { color: P.line, width: WEIGHT, alpha: lead });
  const ap = q * arrive(t, approve),
    approval = L("批准", "Approve");
  link(960, LINE_Y, 960, APPROVE_Y - 44, { width: WEIGHT, alpha: ap, draw: { t, at: approve } });
  sealMark(960, APPROVE_Y, 36, { alpha: ap });
  force("must", 960 - widest(approval) / 2 - 24, APPROVE_Y + 68, 32, ap);
  nameText(approval, 960, APPROVE_Y + 68, { alpha: ap });
  const o = q * arrive(t, owner);
  personMark(OWNER_X, APPROVE_Y + 4, { color: P.authority, alpha: o });
  // The owner's, the approval's and the Agent's names on one baseline under the seal, each centred under its mark (the
  // English reading of the 0.35.0 preview, finding 3: they stood on three baselines, each hung under its own mark).
  nameText(L("经授权的决策负责人", "Authorized decision owner"), OWNER_X, APPROVE_Y + 68, { alpha: o });
  link(OWNER_X + 40, APPROVE_Y, 918, APPROVE_Y, { color: P.authority, width: WEIGHT, alpha: o, draw: { t, at: owner } });
  // The Agent implements or helps verify; its way to the approval is refused.
  const a = q * arrive(t, agent),
    help = q * arrive(t, implement),
    no = q * arrive(t, notApprove);
  agentMark(AGENT_X, APPROVE_Y, { alpha: a });
  nameText(L("智能体", "Agent"), AGENT_X, APPROVE_Y + 68, { alpha: a });
  nameText(L("执行或协助核验", "Implement or help verify"), AGENT_X + 50, APPROVE_Y, { align: "left", alpha: help, size: NOTE, color: P.muted });
  link(AGENT_X - 26, APPROVE_Y, 1002, APPROVE_Y, { width: WEIGHT, alpha: no, draw: { t, at: notApprove } });
  cross((AGENT_X - 26 + 1002) / 2, APPROVE_Y, 26, { alpha: q * completes(t, notApprove, 0.45), width: WEIGHT });
}

/* Meaning conflicts and what technical choices cannot settle (13.7, data.md:250-252): two meanings in conflict at the
 * top centre, the must way from them to the authorized domain owners at the right; a convenient schema at the left
 * under them, its way up to the conflict refused (picture words); a technical decision's way to granting business or
 * use permission refused, in a row under them. The conflict stands centred while it stands alone, and the owner and
 * the schema on either side of it (D-69 rule 3 and the engine's gates, the second pass). */
const CX = 960,
  DOC_Y = 290,
  OWNER_AT = { x: 1250, y: 560 },
  SCHEMA_X = 640,
  TECH_Y = 750;
function conflictStage(s, t, q) {
  if (q <= 0) return;
  const [conflict, owner, technical, grant] = ids(s, ["conflict", "domain-owner", "technical", "grant"]),
    lead = q * arrive(t, conflict);
  documentMark(CX - 115, DOC_Y, 70, 90, { alpha: lead });
  documentMark(CX + 45, DOC_Y - 6, 80, 102, { alpha: lead });
  stroke(
    () => {
      ctx.moveTo(CX - 12, DOC_Y + 10);
      ctx.lineTo(CX + 10, DOC_Y + 32);
      ctx.lineTo(CX - 10, DOC_Y + 50);
      ctx.lineTo(CX + 12, DOC_Y + 72);
    },
    { color: P.unknown, width: WEIGHT, alpha: lead },
  );
  nameText(L("含义冲突", "Conflicting meanings"), CX, DOC_Y + 130, { alpha: lead });
  const o = q * arrive(t, owner),
    ownerName = L("经授权的领域负责人", "Authorized domain owners");
  // The way from the conflict to the authorized domain owners stands whole from the cut, as the structure the thought
  // names: it is the ink the opening frame carries (design decision 4), and the two documents alone come to 0.9 % of
  // the band against the gate's 4 %. Its far end takes its mark 1.36 s later, on 「经授权的领域负责人」; marking it from
  // the cut instead measured 152 px off the content centre against the gate's 138 (review finding 8, read on 8 Dec).
  link(CX + 133, DOC_Y + 45, OWNER_AT.x, OWNER_AT.y - 40, { route: "hv", color: P.authority, width: WEIGHT, alpha: q });
  personMark(OWNER_AT.x, OWNER_AT.y, { color: P.authority, alpha: o });
  force("must", OWNER_AT.x - widest(ownerName) / 2 - 24, OWNER_AT.y + 58, 32, o);
  nameText(ownerName, OWNER_AT.x, OWNER_AT.y + 58, { alpha: o });
  // A convenient schema does not resolve it (picture words, data.md:250-251).
  const sch = q * later(t, owner, 0.7);
  tableMark(SCHEMA_X - 55, 522, 110, 76, { alpha: sch });
  nameText(L("图省事的表结构", "A convenient schema"), SCHEMA_X, 634, { alpha: sch });
  // The quiet point grows over the ramp's last 35 %, not its last tenth: at a tenth of this 0.4 s ramp the 13 px point
  // went from nothing to whole within one frame and the motion audit read a pop at 688.87 s (8 December).
  link(SCHEMA_X, 516, CX - 123, DOC_Y + 45, { route: "vh", width: WEIGHT, alpha: sch, upto: later(t, owner, 0.85), land: 0.35 });
  cross(SCHEMA_X, 430, 26, { alpha: q * later(t, owner, 1.2), width: WEIGHT });
  // A technical decision cannot grant business or use permission.
  const tech = q * arrive(t, technical),
    g = q * arrive(t, grant),
    tw = L(260, 320),
    tx = L(820, 760);
  tile(L("技术决定", "Technical decision"), tx, TECH_Y, tw, tech, { edge: P.line, size: LABEL });
  link(tx + tw / 2 + 2, TECH_Y, tx + tw / 2 + 150, TECH_Y, { width: WEIGHT, alpha: g, draw: { t, at: grant } });
  cross(tx + tw / 2 + 76, TECH_Y, 26, { alpha: q * later(t, grant, 0.4), width: WEIGHT });
  nameText(L("授予业务或使用的权限", ["Grant business", "or use permission"]), tx + tw / 2 + 172, TECH_Y, { align: "left", alpha: g });
}

/* The data page's five more lists (13.8): the data page as the map lights it (its approved name, gold); under it the
 * heading with the must bar; five list pages, each with as many rows as its list holds (6, 6, 5, 5, 7) and its name
 * and count under it (picture words for the three the narration does not name, data.md:32-41, 104-128, 202-208,
 * 242-248, 334-343); as "the picture shows each" is said, each page's rows draw on, one page after another. In
 * Chinese the first page is named about 2 s before the last, so the pages stand as close as their names allow and the
 * row a little right of centre: it leans left by half its last step while four stand, right while five do (D-69 rule
 * 3). In English the first page enters on the last word of its name, 0.4 s before the last page enters on its own. */
// The Chinese pages 180 px apart, so the names of neighbouring pages stand 1.5 em and more apart (the Chinese reading
// of 26 November, finding 4), the row 36 px right of centre: its box stands 48 px left while four stand.
// In English each name stands centred under its page and the pages one pitch apart, LIST_PITCH, centred on the
// heading's stem (035o: each name on its page). No setting within the wrapping rule brings the widest name nearer the
// rest ("Six questions / from a signal / to controlled use" 0.79 and 0.76; 035k), and spacing the pages by their names'
// widths, the names 120 px apart, is the engine's gated uneven_pitch ("the trace of spacing by name width": pitch 414
// and 345 px under gaps of 120 px while the three middle pages stand; 035p). The third name stands broken at its phrase,
// "Five kinds / of responsibility", its first line 0.63 of the second against the rule's 0.8, an exception declared in
// the film's configuration (the owner's choice of 1 December 2026): on one line it stood 64 px from the name before it
// and read as one run with it; broken, the names stand 121 to 192 px apart. The fourth name is the labels sheet's
// row 1, three lines (approved 29 November). The Chinese pages keep their 180 px pitch.
const LIST_X = L([636, 816, 996, 1176, 1356], null),
  LIST_PITCH = 355,
  ROWS = [6, 6, 5, 5, 7],
  LIST_Y = 480;
/* How far below its place the stage stands while the count is said (`listsStage`; Chinese since pass 041e, English
 * since 041f). */
const DROP = 100;
/* In English the three middle pages, picture words, come to full ink this long after the count. */
const MIDDLE = 0.35;
const LISTS = L(
  [["先要回答的", "六个问题"], ["从信号到", "受控使用的", "六个问题"], ["五种责任"], ["五项建模和", "生命周期决定"], ["生产变更的", "七项要求"]],
  [
    ["Six questions", "to answer first"],
    "Six questions from a signal to controlled use",
    ["Five kinds", "of responsibility"],
    ["Five decisions", "on modeling", "and lifecycle"],
    ["Seven requirements", "of a production change"],
  ],
);
function listsStage(s, t, q) {
  if (q <= 0) return;
  const [page, five, sixFirst, seven, each] = ids(s, ["page", "five", "six-first", "seven", "each"]),
    lead = q * arrive(t, page),
    // The stage stands DROP px lower until its first pages come, so its mass stays near the middle while the tile, the
    // heading and, in Chinese, the five places stand, and it glides up to its place as they come, leaving under the
    // pages the room their names take. In Chinese, where the count is said over 1.8 s before the first page, the glide
    // ends as that page begins to light, on its words; in English, where the three middle pages come MIDDLE after the
    // count, it begins as they begin to light and carries them up with the stage, so nothing stands high without them
    // (pass 041e, Chinese: in its place it stood 118 px high for 1.5 s while the count was said, the lower half empty,
    // the reading of 041d, finding 1; pass 041f, English, so the editions match: the tile and the heading stood 153 to
    // 190 px high for 0.75 to 1 s, the reading of 041e in chapters 1 to 5, finding 1; with the glide ending as the
    // pages began, the heading still stood 144 to 153 px high for 0.5 s).
    rise = en ? arriveAt(five) + MIDDLE : arriveAt(sixFirst) - glideTime(DROP),
    y0 = LIST_Y + DROP * (1 - glide(t, rise, DROP));
  tile(L("数据质量与采用", "Data Quality and Adoption"), 960, y0 - 160, 384, lead, {
    edge: P.authority,
    h: 96,
    set: "pages",
  });
  // In Chinese the heading joins 1.4 s ahead of its words, at the stage's first word at the latest: on its own words it
  // left the tile's name alone for 1.5 s and the frame covered 0 % of the band (the whole check of 9 December).
  const head = q * arrive(t, en ? five : Math.max(page, five - 1.4)),
    heading = L("五张带有必须条目的清单", "Five more lists with required items");
  link(960, y0 - 112, 960, y0 - 80, { width: WEIGHT, alpha: head, end: false });
  force("must", 960 - widest(heading) / 2 - 24, y0 - 48, 36, head);
  nameText(heading, 960, y0 - 48, { alpha: head });
  // The first and the fifth pages enter on their own words. In English the narration names them as a range, "from the
  // six questions to answer first to the seven requirements…", and the three middle pages, picture words, enter
  // together 0.35 s after the count; the first enters on "first", the last word of its name, so four pages stand 83 to
  // 130 px left for 0.45 s before the fifth enters on "seven" (035o: on "the six", 130 px left for 1.5 s, a rule-3 run;
  // with the fifth, 1.5 s after "six", while "Six questions from a signal" alone stood for the six questions). In
  // Chinese the count is answered by the five pages' places, which stand at PLACE from 「张」; then each page comes
  // to full ink with its name in reading order: the first on its words, the second on 「六个问题」, which its name
  // holds, the third and the fourth 0.35 s apart after it, the fifth on its words (pass 041b: since 041a the third
  // stood alone under the heading for 1.9 s while the count was said, and three pages then came at once; without the
  // places the heading stood alone for 2.2 s, its box 150 px high, which the frame audit refuses).
  const six = en ? 0 : partTimes(s, "six-first", ["六个问题"])[0],
    placed = en ? 0 : q * PLACE * arrive(t, partTimes(s, "five", ["张"])[0]);
  const shown = en ? [partTimes(s, "six-first", ["first"])[0], MIDDLE, MIDDLE, MIDDLE, seven] : [sixFirst, 0, 0.35, 0.7, seven],
    after = en ? [five, five, five, five, five] : [five, six, six, six, five];
  // Each name's lines (the shared setter's, in a place 300 px wide in English: the wrapping rule, 27 November), centred
  // under its page; in English the pages one pitch apart about the heading's stem.
  const named = LISTS.map((name) => wrapName(name, L(Infinity, 300), NOTE)),
    xs = LIST_X ?? LISTS.map((_, i) => 960 + (i - 2) * LIST_PITCH);
  // The rows draw on one page after another as "the picture shows each" is said, and every page's are whole before
  // the thought's last word ends (035i): the step between pages (at most 0.3 s) shrinks to fit. The segment's last word
  // bounds it too, as no later thought does where a film ends on this one (the half film's preview, where the last
  // pages came to full ink 0.13-0.43 s after the voice).
  const last = Math.min(thoughtEnd(each), s.words.at(-1).end),
    rowStep = Math.max(0, Math.min(0.3, (last - 0.4 - arriveAt(each)) / (LISTS.length - 1)));
  LISTS.forEach((name, i) => {
    const a = q * (i === 0 || i === 4 ? arrive(t, shown[i]) : later(t, after[i], shown[i])),
      x = xs[i] - 45,
      y = y0;
    const ink = Math.max(a, placed);
    documentMark(x, y, 90, 124, { alpha: ink, rows: 0 });
    for (let k = 0; k < ROWS[i]; k++) {
      const ry = y + 34 + (k * 80) / ROWS[i];
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, {
        color: P.ink,
        width: WEIGHT,
        alpha: ink * mix(SECOND, 1, completes(t, each, rowStep * i)),
      });
    }
    const lines = named[i],
      whole = lines.join(L("", " ")),
      step = labelSize(NOTE) * 1.3;
    lines.forEach((v, k) => text(v, xs[i], y0 + 180 + k * step, NOTE, { align: "center", alpha: a, whole, set: "lists" }));
  });
}

scenes["13"] = function (s, t) {
  const [begins, obtain, adoption, someone, highRisk, conflict, page] = ids(s, [
      "begins",
      "obtain",
      "adoption",
      "someone",
      "high-risk",
      "conflict",
      "page",
    ]),
    permitted = Math.min(begins, obtain);
  conditionsStage(s, t, stageOut(t, permitted));
  permissionStage(s, t, stageIn(t, permitted) * stageOut(t, adoption));
  adoptionStage(s, t, stageIn(t, adoption) * stageOut(t, someone));
  proposalStage(s, t, stageIn(t, someone) * stageOut(t, highRisk));
  approvalStage(s, t, stageIn(t, highRisk) * stageOut(t, conflict));
  conflictStage(s, t, stageIn(t, conflict) * stageOut(t, page));
  listsStage(s, t, stageIn(t, page));
};
