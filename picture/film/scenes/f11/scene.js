/* 11 shown fit for a specific use (data.md:14-59). Data is trusted only once shown fit for a use, and its appearance
 * establishes none of what fitness needs; the use stays exploration within its authorized scope until evidence
 * supports it; before a result is relied on, three things are rechecked, and the controlled use stops and is escalated
 * when meaning, quality or permission fails; exploration needs permission too, with the Agent inside its delegated
 * scope (picture words, fit §3 B), and never makes a durable trusted asset; exploratory code and temporary data enter
 * no shared, production or decision path before they are shown fit; projections become the source of truth only by an
 * explicit, authorized designation, and their history is kept. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  later,
  builtNote,
  documentMark,
  force,
  gearMark,
  listArrive,
  neededRing,
  opens,
  personMark,
  recordMark,
  saidAt,
  sealMark,
  stopMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, line, measure, stroke } from "../../drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { beats } from "../../naming/lists.js";
import { hangOf, nameText } from "../../naming/names.js";
import { growTexts } from "../../naming/parts.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { clamp, ramp } from "../../timing/easing.js";
import { voiceTime } from "../../timing/pauses.js";
import { stageIn, stageOut } from "../../timing/stages.js";
import { scenes } from "../registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
/* The first word of segment s that starts no more than `lead` seconds before `word`: where a mark may enter ahead of
 * the words that name it and stay within the owner's allowance of 1.5 s (its entrance ramps from 0.15 s before the
 * word it is keyed to). The reading of 26 November, finding 6. */
const within = (s, word, lead = 1.3) => s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

/* Shown fit for a specific use (11.1), and what appearance does not establish (11.2). Above: the data, its way to the
 * use, shown fit (the must bar on the way), the specific use and under it the trust it then earns. Below: the three
 * appearances, each on its words, and the four things fitness needs as open places (a value needed and not held,
 * design.md §1); the way from the appearances to them drawn and refused as "does not by itself establish" is said.
 * The specific use enters with the data, said in the same clause (「数据必须针对具体用途…」 / "Data must be shown fit for
 * a specific use"), and the data's way to it, in the line colour, with them, so the chapter opens centred and wide
 * (the engine's gates, the second pass); "shown fit" and its must bar join the way on their words; the trust it then
 * earns stands over the use. */
// The three appearances 84 px apart, each icon 64 px tall, so no two icons touch (the reading of 26 November, finding
// 2); the claim row and the two columns set 40 px right of where the second pass left them, so the lit picture, which
// the table weighs down at the left, leans less than 90 px (the readers' measure) and the engine's box of the whole
// stage stays within 50 px of the centre.
const SHOW_Y = [600, 684, 768],
  NEED_Y = [596, 652, 708, 764],
  CLAIM_Y = 450;
const DATA_X = 560,
  USE_X = 1300,
  SHOW_X = 780,
  GATHER = 890,
  NEED_X = L(1170, 1140);
function fitStage(s, t, q) {
  if (q <= 0) return;
  const [data, use, fit, trusted, establish] = ids(s, ["data", "use", "fit", "trusted", "establish"]),
    lead = q * Math.max(opens(t, s), arrive(t, data));
  // The data, its way to the use, the use and the trust it earns.
  // Narrower than a frame (120 by 100), so the table is a mark named under it, not an empty frame.
  tableMark(DATA_X, CLAIM_Y - 62, 116, 124, { alpha: lead });
  nameText(L("数据", "Data"), DATA_X + 58, CLAIM_Y + 94, { alpha: lead });
  const fitIn = q * arrive(t, fit),
    fitName = L("证明适合", "Shown fit"),
    fitX = (DATA_X + 128 + USE_X - 150) / 2,
    used = lead;
  line(DATA_X + 128, CLAIM_Y, USE_X - 152, CLAIM_Y, { color: P.line, width: WEIGHT, alpha: used });
  force("must", fitX - widest(fitName, NOTE) / 2 - 24, CLAIM_Y - 40, 32, fitIn);
  nameText(fitName, fitX, CLAIM_Y - 40, { alpha: fitIn, size: NOTE });
  tile(L("具体用途", "A specific use"), USE_X, CLAIM_Y, 300, used, { edge: P.ink, h: 96 });
  // The use stands from the clause's first word; its own words light it with a beat, the part being said.
  beats(t, USE_X, CLAIM_Y, 172, [use], { alpha: used });
  const trust = q * arrive(t, trusted);
  link(USE_X, CLAIM_Y - 52, USE_X, CLAIM_Y - 84, { width: WEIGHT, alpha: trust, draw: { t, at: trusted } });
  tile(L("可信的", "Trusted"), USE_X, CLAIM_Y - 120, 180, trust, { edge: P.ink });
  // What the appearance shows: a readable file, an attractive chart, a promising model signal.
  const shows = ids(s, ["file", "chart", "signal"]),
    a = shows.map((v) => q * arrive(t, v)),
    x0 = SHOW_X;
  documentMark(x0 + 6, SHOW_Y[0] - 32, 52, 64, { alpha: a[0] });
  const cy = SHOW_Y[1];
  stroke(
    () => {
      ctx.moveTo(x0, cy - 32);
      ctx.lineTo(x0, cy + 32);
      ctx.lineTo(x0 + 66, cy + 32);
      ctx.moveTo(x0 + 10, cy + 20);
      ctx.lineTo(x0 + 28, cy);
      ctx.lineTo(x0 + 42, cy + 8);
      ctx.lineTo(x0 + 62, cy - 24);
    },
    { color: P.ink, width: WEIGHT, alpha: a[1] },
  );
  const wave = [];
  for (let i = 0; i <= 30; i++) wave.push([x0 + i * 2.2, SHOW_Y[2] + 6 - 18 * Math.sin(i * 0.55) * (i / 30)]);
  stroke(() => wave.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), {
    color: P.evidence,
    width: WEIGHT,
    alpha: a[2],
  });
  [L("文件能读", "A readable file"), L("图表好看", "An attractive chart"), L("模型信号有希望", "A promising model signal")].forEach(
    (name, i) =>
      nameText(name, x0 - 24, SHOW_Y[i], { align: "right", alpha: q * listArrive(t, shows, i), size: NOTE, set: "shows" }),
  );
  // What it does not by itself establish: the way to the four open places, refused.
  const est = q * arrive(t, establish);
  line(GATHER, SHOW_Y[0] - 34, GATHER, SHOW_Y[2] + 24, { color: P.line, width: WEIGHT, alpha: est });
  link(GATHER, SHOW_Y[1], NEED_X - 12, SHOW_Y[1], { width: WEIGHT, alpha: est, draw: { t, at: establish } });
  cross((GATHER + NEED_X - 12) / 2, SHOW_Y[1], 26, { alpha: q * later(t, establish, 0.5), width: WEIGHT });
  const needs = ids(s, ["meaning", "quality", "permission", "reproducibility"]);
  line(NEED_X, NEED_Y[0] - 20, NEED_X, NEED_Y[3] + 20, { color: P.line, width: WEIGHT, alpha: q * arrive(t, needs[0]) });
  [L("含义", "Meaning"), L("质量", "Quality"), L("权限", "Permission"), L("可复现性", "Reproducibility")].forEach((name, i) => {
    const n = q * listArrive(t, needs, i);
    neededRing(NEED_X + 64, NEED_Y[i], { alpha: q * arrive(t, needs[i]) });
    nameText(name, NEED_X + 106, NEED_Y[i], { align: "left", alpha: n, set: "needs" });
  });
}

/* Exploration until evidence supports the use (11.3), and the recheck before relying on a result (11.4), in three
 * bands. The top band, one row: a result, the evidence an open place named over it, and the three things rechecked
 * with the must bar, each ticked on its own words (in English, said before "rechecked", on that word). The middle
 * band: the use as exploration inside its authorized scope (a frame under 60,000 px², not a form), the evidence's
 * dashed stem running straight down onto the scope. The bottom band: the two failures said, the controlled use stopped
 * and escalated. The evidence enters with its stem at the stage's cut, three firm marks, and stands near the middle;
 * the scope's frame enters within 1.5 s of its words (on 「这项用途」 in Chinese, on "exploratory" in English), no longer
 * with the evidence (the reading of 26 November, finding 6); in English the use enters on "the proposed use", its name
 * 1.5 s or less before "exploratory". The evidence stands well over the scope, so the two cover a tenth of the band,
 * and the bands are short, so every state stands within 50 px of y 510 (rule 3 as read on 26 November). In English the
 * stage is cut on "supports", the word after "the evidence". */
const RECHECK_Y = [330, 374, 418],
  // The English result 8 px lower, so "The evidence" over it keeps 10 px and more.
  RESULT = L({ x: 720, y: 384, w: 260 }, { x: 670, y: 392, w: 240 }),
  // The English column 20 px further right, so "The evidence" keeps 10 px from the must bar by the engine's
  // estimate of English widths (clear.mjs as the merge runs it, 26 November).
  RECHECK_X = L(1020, 970),
  EVIDENCE = L({ x: 910, y: 380 }, { x: 834, y: 380 }),
  STOP_Y = 712,
  SCOPE_BOX = L({ left: 660, top: 550, w: 600, h: 98 }, { left: 700, top: 550, w: 600, h: 98 });
export const exploreOpen = (s) => L(() => at(s, "evidence"), () => saidAt(s, "evidence", "supports"))();
function exploreStage(s, t, q) {
  if (q <= 0) return;
  const [thisUse, scope, explore] = ids(s, ["this-use", "scope", "explore"]),
    opened = exploreOpen(s),
    lead = q * arrive(t, opened),
    my = SCOPE_BOX.top + SCOPE_BOX.h / 2,
    mx = SCOPE_BOX.left + SCOPE_BOX.w / 2,
    fence = q * arrive(t, Math.max(thisUse, within(s, scope))),
    // In English the use enters on "the proposed use", but no more than 1.4 s before its own word "exploratory": on the
    // anchor alone it became legible 1.53 s ahead, 0.03 s past the sync audit's lead (English audit of 9 December).
    used = q * arrive(t, L(explore, Math.max(thisUse, explore - 1.4)));
  // The evidence, an open place named over it, its stem down onto the scope.
  neededRing(EVIDENCE.x, EVIDENCE.y, { alpha: lead, r: 26 });
  nameText(L("证据", "The evidence"), EVIDENCE.x, EVIDENCE.y - 54, { alpha: lead });
  link(EVIDENCE.x, EVIDENCE.y + 36, EVIDENCE.x, SCOPE_BOX.top - 4, { width: WEIGHT, end: false, color: P.evidence, alpha: lead, draw: { t, at: opened }, dash: [8, 7] });
  box(SCOPE_BOX.left, SCOPE_BOX.top, SCOPE_BOX.w, SCOPE_BOX.h, { stroke: P.line, width: WEIGHT, alpha: fence, radius: 10 });
  nameText(L("授权范围", "Authorized scope"), SCOPE_BOX.left + SCOPE_BOX.w - 24, SCOPE_BOX.top - 28, { align: "right", alpha: q * arrive(t, scope) });
  tile(L("探索", "Exploratory"), mx, my, 240, used, { edge: P.ink });
  // The recheck.
  const [result, recheck, unverified, insufficient, stop, controlled, escalate] = ids(s, [
      "result",
      "recheck",
      "unverified",
      "insufficient",
      "stop",
      "controlled",
      "escalate",
    ]),
    items = ids(s, ["findings", "reproducible", "use-permission"]);
  tile(L("一项结果", "A result"), RESULT.x, RESULT.y, RESULT.w, q * arrive(t, result), { edge: P.ink });
  const re = q * arrive(t, recheck),
    reName = L("重新核对", "Rechecked");
  force("must", RECHECK_X - 30, RECHECK_Y[0] - 40, 28, re);
  nameText(reName, RECHECK_X - 6, RECHECK_Y[0] - 40, { align: "left", alpha: re, size: NOTE, color: P.muted });
  [L("关键发现", "Key findings"), L("可复现性", "Reproducibility"), L("这项用途的权限", "Permission for the intended use")].forEach(
    (name, i) => {
      const y = RECHECK_Y[i],
        // Each tick on its own item's words (or, where the item is said before "rechecked", on "rechecked").
        tick = Math.max(items[i], recheck + 0.12 * i);
      check(RECHECK_X, y, 26, { alpha: q * arrive(t, tick), draw: { t, at: tick }, width: WEIGHT });
      nameText(name, RECHECK_X + 38, y, { align: "left", alpha: q * listArrive(t, items, i), set: "rechecked" });
    },
  );
  // The failures that stop it.
  [
    [unverified, L("含义或质量未经核实", "Meaning or quality is unverified")],
    [insufficient, L("权限不够", "Permission is insufficient")],
  ].forEach(([when, name], i) =>
    nameText(name, L(560, 500), STOP_Y - 21 + i * 42, { align: "left", alpha: q * arrive(t, when), color: P.unknown, size: NOTE }),
  );
  const halted = q * arrive(t, stop),
    named = q * arrive(t, controlled),
    up = q * arrive(t, escalate);
  stopMark(980, STOP_Y, 24, { alpha: halted });
  nameText(L("受控使用", "Controlled use"), 1020, STOP_Y, { align: "left", alpha: named });
  // In Chinese the way starts just after 「受控使用」, which ends at x 1133; it stood 127 px after it, floating between the
  // name and the person (the Chinese reading of the 85ea26e9 preview, finding 6). English keeps 1262 for its longer name.
  link(L(1160, 1262), STOP_Y, 1350, STOP_Y, { color: P.authority, width: WEIGHT, alpha: up, draw: { t, at: escalate } });
  personMark(1390, STOP_Y + 4, { color: P.authority, alpha: up });
  nameText(L("上报", "Escalated"), 1390, STOP_Y + 54, { alpha: up });
}

/* Data of unknown meaning, quality or historical availability (11.5), in two rows and a seal under them. Above: the
 * data, a tall table, and its three open places in one row along its line, the line leaving the table's first row.
 * Below the table: explored inside its authorized scope, the way down from the table onto the exploration, an Agent
 * inside its delegated scope at the scope's left; the way from the scope to a durable trusted asset refused, the asset
 * at the scope's right. Exploration needs permission, a seal under the scope, for acquisition, processing and the
 * intended use (picture words, data.md:45-47). The table stands over the scope, nearer the middle, so the row leans
 * no more than 90 px while it is said, and the rows are short, so the stage stands within 50 px of y 510 while its row
 * is said and once it is complete (rule 3 as read on 26 November). In English the data is said first: the stage is
 * cut on "unknown", the word after "Data", so the table does not stand alone at the left. In Chinese the table and its
 * line enter on the words just before 「数据」, within 1.5 s of it, the open places each on its own words before them. */
// The Chinese stage stands 24 px right of the English, its names being lighter at the right. The table is 210 px tall
// and the row reaches 1360 px or more, so the table and its row cover a tenth of the band when the table enters (the
// engine's thin runs).
const DX = L(24, 0),
  TABLE = { left: 666 + DX, top: 365, w: 96, h: 210 },
  ROW_Y = 365 + 210 / 6,
  UNKNOWN_X = L([930, 1120, 1310], [900, 1080, 1260]),
  ROW_END = L(1390, 1360),
  FENCE = { left: 574 + DX, right: 979 + DX, top: 590, bottom: 666 },
  GEAR_X = TABLE.left + TABLE.w / 2,
  SEAL = { x: 806 + DX, r: 30 },
  // The English tile 52 px wider, so its name keeps 10 px from the edge by the estimate of English widths.
  ASSET_W = L(240, 352);
export const unknownOpen = (s) =>
  L(() => Math.min(at(s, "unknown-data"), at(s, "meaning-2")), () => saidAt(s, "unknown-data", "unknown"))();
function unknownStage(s, t, q) {
  if (q <= 0) return;
  const [unknownData, scope, explore, needs, asset] = ids(s, ["unknown-data", "scope-2", "explore-2", "needs", "asset"]),
    unknowns = ids(s, ["meaning-2", "quality-2", "availability"]),
    lead = q * arrive(t, Math.max(unknownOpen(s), within(s, unknownData)));
  // The data and what is unknown of it.
  tableMark(TABLE.left, TABLE.top, TABLE.w, TABLE.h, { alpha: lead });
  // In Chinese the data's name enters with the table, within the clause that says it and 1.5 s or less before 「数据」.
  nameText(L("数据", "Data"), TABLE.left - 20, ROW_Y, { align: "right", alpha: lead });
  // The row's line, which the open places sit on, enters with the first of them (in English with the table).
  line(TABLE.left + TABLE.w + 8, ROW_Y, ROW_END, ROW_Y, { color: P.line, width: WEIGHT, alpha: q * arrive(t, unknownOpen(s)) });
  [L("含义", "Meaning"), L("质量", "Quality"), L("历史可得性", ["Historical", "availability"])].forEach((name, i) => {
    neededRing(UNKNOWN_X[i], ROW_Y, { alpha: q * arrive(t, unknowns[i]), r: 30 });
    nameText(name, UNKNOWN_X[i], ROW_Y + 46, { alpha: q * listArrive(t, unknowns, i), valign: "top", set: "unknown" });
  });
  // Explored within its authorized scope, its name over the scope right of the table; the Agent within its delegated
  // scope at the scope's left.
  const fence = q * arrive(t, scope),
    inside = q * arrive(t, explore),
    mid = (FENCE.top + FENCE.bottom) / 2;
  link(GEAR_X, TABLE.top + TABLE.h + 4, GEAR_X, FENCE.top + 6, { width: WEIGHT, alpha: inside, draw: { t, at: explore } });
  box(FENCE.left, FENCE.top, FENCE.right - FENCE.left, FENCE.bottom - FENCE.top, { stroke: P.line, width: WEIGHT, alpha: fence, radius: 10 });
  nameText(L("授权范围", "An authorized scope"), TABLE.left + TABLE.w + 30, FENCE.top - 28, { align: "left", alpha: fence });
  gearMark(GEAR_X, mid + 4, 22, { alpha: inside, turn: clamp((voiceTime(t) - voiceTime(arriveAt(explore))) / 3) * (Math.PI / 4) });
  nameText(L("探索", "May be explored"), GEAR_X + 46, mid + 4, { align: "left", alpha: inside, size: NOTE });
  const agentIn = q * later(t, needs, 0.7);
  box(FENCE.left + 10, FENCE.top + 8, 84, FENCE.bottom - FENCE.top - 16, { stroke: P.line, width: WEIGHT, alpha: agentIn, radius: 8 });
  agentMark(FENCE.left + 52, mid, { alpha: agentIn });
  nameText(L("委托范围", "Delegated scope"), FENCE.left + 52, FENCE.bottom + 30, { alpha: agentIn, size: NOTE });
  // Exploration needs permission too: a seal under the scope, its name and what it covers at its right. The seal and its
  // name arrive on the word 「权限」 / "Permission" itself since the whole check of 9 December read the name legible
  // 2.8 s before it in Chinese (the anchor opens with 「要有采集和这项用途的」), and 6 px lower, so the thought's picture
  // clears the engine's 388.8 px fill.
  const sealAt = saidAt(s, "needs", L("权限", "Permission")),
    sealed = q * arrive(t, sealAt),
    sealY = FENCE.bottom + 22 + SEAL.r + 6;
  link(SEAL.x, FENCE.bottom, SEAL.x, sealY - SEAL.r - 4, { color: P.authority, width: WEIGHT, alpha: sealed, draw: { t, at: sealAt }, end: false });
  sealMark(SEAL.x, sealY, SEAL.r, { alpha: sealed });
  nameText(L("权限", "Permission"), SEAL.x + 46, sealY - 16, { align: "left", alpha: sealed });
  nameText(L("采集、处理和这项用途", "Acquisition, processing and the intended use"), SEAL.x + 46, sealY + 20, {
    align: "left",
    alpha: q * later(t, needs, 0.35),
    size: NOTE,
  });
  // Never a durable trusted asset: the way to it refused, the asset at the scope's right.
  // The refused way and its cross on their own words, "but it must not be presented as": the tile still arrives on
  // "a durable trusted asset" (the whole check of 9 December: set on `asset` alone, the stage held still 4.2 s).
  const refuseAt = cue(s, "但不能", "but it must"),
    refused = q * arrive(t, asset),
    barred = q * arrive(t, refuseAt);
  link(FENCE.right + 4, mid, FENCE.right + 64, mid, { width: WEIGHT, alpha: barred, draw: { t, at: refuseAt } });
  cross(FENCE.right + 34, mid, 26, { alpha: q * later(t, refuseAt, 0.4), width: WEIGHT });
  tile(L("长期可信的资产", "A durable trusted asset"), FENCE.right + 72 + ASSET_W / 2, mid, ASSET_W, refused, { edge: P.line });
}

/* Exploratory code and temporary data move quickly (11.6), and none enters a shared, production or decision path
 * before it is shown fit for that use: the two in a row centred on the stage, gathered by a line under them; from the
 * line's middle their way down through a turning gear, their quick movement, to a gate across it with the must bar;
 * the three paths beyond it, below. The stage is cut on 「探索性的代码」 / "Exploratory code", the thought's first words
 * (035i): the code and the line enter on them and the temporary data on its own words about a second later, so the
 * pair stands centred from then on; the gear stands on the way under the line's middle, named at its left as the gate
 * is named at its right. Cut on 「临时数据」 ("temporary") as before, the 11.5 stage stood 1.0-1.2 s into the new
 * words; with the three in one row and the code at its left, a cut on the code had the opening (code, data and line)
 * stand -136 to -147 px for 1.8-2.0 s, until the gear at the row's right end came (rule 3). The way stops 4 px short of
 * the gear's teeth, so no tooth crosses it while the gear turns. */
const INPUT_Y = 410,
  // The room between the code's name and the data's table, as the row first stood in English.
  INPUT_GAP = 94,
  GATHER_Y = 496,
  GEAR_Y = 552,
  GEAR_R = 26,
  GATE_Y = 626,
  PATH_X = [620, 960, 1300],
  PATH_Y = 730;
function pathStage(s, t, q) {
  if (q <= 0) return;
  const [code, temporary, quickly, fit] = ids(s, ["code", "temporary", "quickly", "fit-2"]),
    paths = ids(s, ["shared", "production", "decision-path"]),
    codeName = L("探索性的代码", "Exploratory code"),
    tempName = L("临时数据", "Temporary data"),
    // The pair, the code's page (96 px) and its name 20 px on, the gap, the data's table (80 px) and its name 20 px on,
    // centred on x 960.
    codeW = 116 + measure(codeName, LABEL),
    pairW = codeW + INPUT_GAP + 100 + measure(tempName, LABEL),
    codeX = 960 - pairW / 2,
    tempX = codeX + codeW + INPUT_GAP,
    reach = GEAR_R * 1.32 + 4,
    lead = q * arrive(t, code);
  line(codeX, GATHER_Y, codeX + pairW, GATHER_Y, { color: P.line, width: WEIGHT, alpha: lead });
  documentMark(codeX, INPUT_Y - 76, 96, 152, { alpha: lead });
  nameText(codeName, codeX + 116, INPUT_Y, { align: "left", alpha: lead });
  const temp = q * arrive(t, temporary);
  tableMark(tempX, INPUT_Y - 40, 80, 80, { alpha: temp });
  nameText(tempName, tempX + 100, INPUT_Y, { align: "left", alpha: temp });
  const fast = q * arrive(t, quickly);
  // The way down, to the gate, draws from the stage's own first words since the whole check of 9 December: drawn from
  // 「快速推进」 alone, the opening stood 95 px high and covered 6.5 % of the band for 2.5 s. The gear still turns on its
  // own word, in the gap the two ways leave for it.
  link(960, GATHER_Y, 960, GEAR_Y - reach, { width: WEIGHT, alpha: lead, draw: { t, at: code }, end: false });
  gearMark(960, GEAR_Y, GEAR_R, { alpha: fast, turn: clamp((voiceTime(t) - voiceTime(arriveAt(quickly))) / 2) * Math.PI });
  nameText(L("快速推进", "Move quickly"), 960 - GEAR_R * 1.32 - 16, GEAR_Y, { align: "right", alpha: fast });
  // The way on from the gear, its gate, and the paths beyond.
  const gateIn = q * arrive(t, fit),
    gateName = L("证明适合", ["Shown fit", "for that use"]);
  link(960, GEAR_Y + reach, 960, GATE_Y - 10, { width: WEIGHT, alpha: lead, draw: { t, at: code }, end: false });
  box(886, GATE_Y - 6, 148, 12, { fill: P.ink, alpha: gateIn, radius: 3 });
  force("must", 1066, GATE_Y, L(32, 60), gateIn);
  nameText(gateName, 1090, GATE_Y, { align: "left", alpha: gateIn, size: NOTE });
  [L("共享", "Shared"), L("生产", "Production"), L("决策的链路", "Decision path")].forEach((name, i) => {
    const a = q * arrive(t, paths[i]);
    link(960, GATE_Y + 10, PATH_X[i], PATH_Y - 36, { route: "vhv", mid: GATE_Y + 48, width: WEIGHT, alpha: a, draw: { t, at: paths[i] }, end: false });
    tile(name, PATH_X[i], PATH_Y, 260, a, { set: "paths" });
  });
}

/* Projections and the source of truth (11.7): the four projections in two rows of two, gathered by a line over them,
 * each on its words; the way up from them through an explicit, authorized designation (a seal) to the source of truth
 * (a ruled record) beside it; the history of revisions, backfills and derivations on a time line under them, with the
 * should bar. The projections stand in the middle of the stage, two by two, so no one of them stands alone off centre
 * and they stand centred with the seal over them (D-69 rule 3 and the engine's frame audit). */
// The tiles 80 px tall, so the history's ticks stand 14 px clear of the second row (the English reading of 26 November,
// finding 2).
const GRID_X = [800, 1120],
  GRID_Y = [512, 608],
  GRID_GATHER_Y = 460,
  GRID_TILE = { w: 300, h: 80 },
  GRID_LEFT = 560,
  GRID_RIGHT = 1360,
  // The seal and the record 8 px higher, the English should bar under the one-line history note as the Chinese is, so
  // the settled stage stands within 50 px of y 510 (the engine's box y, 26 November).
  GRID_SEAL_Y = 372;
/* The centre of `word` in a note of `parts` centred on x, as builtNote sets it (growName): a mark that enters on a word
 * of the note stands over it. */
function wordCentre(parts, word, x, width, size = NOTE) {
  for (const line of growTexts(parts, width, size)) {
    const pieces = line.map(([, v]) => v),
      text = pieces.join(""),
      k = text.indexOf(word);
    if (k < 0) continue;
    const span = pieces.reduce((w, v) => w + measure(v, size), 0),
      left = x - span / 2 + hangOf(text, "center", size);
    return left + measure(text.slice(0, k), size) + measure(word, size) / 2;
  }
  throw Error(`No ${word} in ${parts.join("")}`);
}
function projectionStage(s, t, q) {
  if (q <= 0) return;
  const kinds = ids(s, ["reports", "catalogs", "caches", "summaries"]),
    [projections, designation, truth, history, preserved] = ids(s, [
      "projections",
      "designation",
      "source-of-truth",
      "history",
      "preserved",
    ]),
    // The English names at the right are longer, so its stage stands a little further left.
    dx = L(0, -40),
    mid = (GRID_X[0] + GRID_X[1]) / 2 + dx;
  // The mark the cut's word names — the first projection, 「报告」 — stands whole from the cut, and the line that
  // gathers the four stands from the same frame, so the stage opens on legible ink instead of growing out of bare ground
  // (design decision 4; the thin runs 581.57-583.57 s, 0.0 %). The other three arrive on their own words, and every card
  // carries its own name as it arrives, so no mark waits for one.
  line(GRID_LEFT + dx, GRID_GATHER_Y, GRID_RIGHT + dx, GRID_GATHER_Y, { color: P.line, width: WEIGHT, alpha: q });
  [L("报告", "Reports"), L("目录", "Catalogs"), L("缓存", "Caches"), L("智能体的摘要", "Agent summaries")].forEach((name, i) =>
    tile(name, GRID_X[i % 2] + dx, GRID_Y[Math.floor(i / 2)], GRID_TILE.w, i ? q * listArrive(t, kinds, i) : q, {
      set: "projections",
      h: GRID_TILE.h,
    }),
  );
  const named = q * arrive(t, projections);
  // The gather line above is the stage's one structure mark and is drawn once, from the cut (design decision 4); a
  // second stroke of the same geometry added nothing, since the stage's weight is 0 or 1.
  nameText(L("投影", "Projections"), GRID_RIGHT + 24 + dx, GRID_GATHER_Y, { align: "left", alpha: named });
  const sealed = q * arrive(t, designation),
    sourced = q * arrive(t, truth);
  // The seal and the record stand as one row centred over the projections, the seal's name at its left and the
  // record's at its right.
  const sx = mid - 120;
  link(sx, GRID_GATHER_Y, sx, GRID_SEAL_Y + 44, { width: WEIGHT, alpha: sealed, draw: { t, at: designation } });
  sealMark(sx, GRID_SEAL_Y, 36, { alpha: sealed });
  nameText(L(["经过授权的", "明确指定"], "An explicit, authorized designation"), sx - 48, GRID_SEAL_Y, { align: "right", alpha: sealed, size: NOTE });
  link(sx + 44, GRID_SEAL_Y, sx + 176, GRID_SEAL_Y, { width: WEIGHT, alpha: sourced, draw: { t, at: truth } });
  recordMark(sx + 182, GRID_SEAL_Y - 60, 96, 120, { alpha: sourced });
  nameText(L("权威来源", "The source of truth"), sx + 298, GRID_SEAL_Y, { align: "left", alpha: sourced });
  // Its history, kept: three ticks, each entering on the kind the narration names and standing over that word of the
  // note under it (035t; 035s set them 150 px apart on the line, so 回填's stood over 和 and 派生's 16 px past 史).
  const kept = q * arrive(t, history),
    kindWords = L(["修订", "回填", "派生"], ["revisions", "backfills", "derivations"]),
    note = L(["修订、", "回填和", "派生的历史"], ["The history of revisions,", " backfills and derivations"]),
    noteWidth = L(620, 720);
  line(GRID_X[0] - 130 + dx, 680, GRID_X[1] + 130 + dx, 680, { color: P.line, width: WEIGHT, alpha: kept });
  kindWords.forEach((word) => {
    const x = wordCentre(note, word, mid, noteWidth);
    line(x, 662, x, 698, { color: P.evidence, width: WEIGHT, alpha: q * arrive(t, saidAt(s, "history", word)) });
  });
  // Each part in its place on its own words (035s; the whole line stood 0.9 s, in Chinese 1.3 s, before its second part);
  // in Chinese each kind its own part, so each tick has a name of its own as it enters (035t: with 「修订、回填和」 one
  // part, which names the tick nearest it, 回填's tick waited 1.8 s for a name, a seat of the engine's sync audit).
  builtNote(t, s, ["history", note], mid, 724, { centred: true, wholeLines: false, width: noteWidth, alpha: q });
  const keep = q * arrive(t, preserved),
    keepName = L("应当保留", "Should be preserved");
  force("should", mid - widest(keepName, NOTE) / 2 - 24, 786, 32, keep);
  nameText(keepName, mid, 786, { alpha: keep, size: NOTE, color: P.muted });
}

scenes["11"] = function (s, t) {
  const [code, reports] = ids(s, ["code", "reports"]),
    evidence = exploreOpen(s),
    unknown = unknownOpen(s);
  fitStage(s, t, stageOut(t, evidence));
  exploreStage(s, t, stageIn(t, evidence) * stageOut(t, unknown));
  unknownStage(s, t, stageIn(t, unknown) * stageOut(t, code));
  pathStage(s, t, stageIn(t, code) * stageOut(t, reports));
  projectionStage(s, t, stageIn(t, reports));
};
