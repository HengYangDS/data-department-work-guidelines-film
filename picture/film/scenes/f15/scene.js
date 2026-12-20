/* 15 the boundary given to the Agent (human-agent.md:14-19, 27-52; the archive, an extension, derivation-2026-11-23.md:230).
 * An Agent extends people's investigation, reasoning and action within a delegated boundary, and people keep direction,
 * authorization, decisions and responsibility for consequences; the earlier snapshots are the vendor's past deliveries
 * as the research team archived them; the researcher's delegation, written into the delegation card's parts, its stop
 * conditions behind the rust strip and approval for use refused; the card's four parts named; when the Agent continues
 * on stated assumptions and when it must stop and ask; "finish this for me" is no authorization boundary. Every change
 * stands on an anchor of the script. */

import {
  WEIGHT,
  agentMark,
  archiveMark,
  arrive,
  arriveAt,
  boundaryFrame,
  builtLabel,
  chartOf,
  delegationCard,
  extensionTag,
  force,
  gearMark,
  neededRing,
  personMark,
  pileMark,
  refusedName,
  rowBar,
  saidAt,
  stopMark,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
/* The first word of segment s that starts no more than `lead` seconds before `word` (as in f11): a mark keyed to it
 * enters within the owner's allowance of 1.5 s before its words, its entrance ramping from 0.15 s before. */
const within = (s, word, lead = 1.3) =>
  s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;

/* An Agent within a delegated boundary extends people's capacity (15.1), in a column: the Agent inside its boundary, a
 * small frame at the top; under it the rail of the person's capacity, three ways up from it into the boundary, each
 * drawn and named on its words (investigate, reason, act); the person under the rail, joined to it as people are named;
 * under the person, what people retain in one row, each on its words, gathered to the person by a gold way. The
 * boundary's frame and the rail each enter within 1.5 s before their own words (「委托的边界」 / "a delegated boundary";
 * 「人的……能力」 / "people's capacity"), with the Agent where those words come soon after it (the frame in Chinese, the
 * rail in English), the rail named by the Agent's name within a column's reach (the films session, 26 November 18:15:
 * the second pass had the frame 3.1 s early in English and the rail 2.2 s early in Chinese). */
const BOUND = { left: 810, right: 1110, top: 330, bottom: 520 },
  RAIL = { left: 640, right: 1280, y: 586 },
  PERSON_Y = 664,
  KEEP_Y = 772,
  // The four 44 px apart in English, not 30 (the English reading of chapters 6 to 11, finding 10), and 47 px in Chinese,
  // not 40, where they stood 1.37 em apart, under 0.41.0's row floor of 1.5 em (pass 041e).
  KEEP_GAP = L(47, 44);
function extendStage(s, t, q) {
  if (q <= 0) return;
  const [agent, boundary, extend, people, retain] = ids(s, [
      "agent",
      "boundary",
      "extends",
      "people",
      "retain",
    ]),
    capacities = ids(s, ["investigate", "reason", "act"]),
    kept = ids(s, ["direction", "authorization", "decisions", "consequences"]),
    lead = q * arrive(t, agent);
  const framed = q * arrive(t, Math.max(agent, within(s, boundary)));
  boundaryFrame(BOUND.left, BOUND.top, BOUND.right, BOUND.bottom, { alpha: framed });
  agentMark(960, 410, { alpha: lead, size: 1.2 });
  nameText(L("智能体", "Agents"), 960, 486, { alpha: lead });
  nameText(L("委托的边界", "A delegated boundary"), 960, BOUND.top - 38, {
    alpha: q * arrive(t, boundary),
  });
  line(RAIL.left, RAIL.y, RAIL.right, RAIL.y, {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(agent, within(s, people))),
  });
  // The three ways up into the boundary: from the rail's ends into its sides, and from its middle into its foot.
  const ways = [
    [RAIL.left, BOUND.left - 6, 425, "vh"],
    [960, 960, BOUND.bottom + 6, null],
    [RAIL.right, BOUND.right + 6, 425, "vh"],
  ];
  [L("调查", "Investigate"), L("推理", "Reason"), L("行动能力", "Act")].forEach((name, i) => {
    const a = q * arrive(t, capacities[i]),
      [x0, x1, y1, route] = ways[i],
      level = a * listLevel(t, capacities, i);
    link(x0, RAIL.y, x1, y1, { route, width: WEIGHT, alpha: a, draw: { t, at: capacities[i] } });
    if (i === 1)
      nameText(name, 974, (RAIL.y + BOUND.bottom) / 2, {
        align: "left",
        alpha: level,
        size: NOTE,
        set: "capacity",
      });
    else
      nameText(name, i ? RAIL.right + 14 : RAIL.left - 14, 505, {
        align: i ? "left" : "right",
        alpha: level,
        size: NOTE,
        set: "capacity",
      });
  });
  // The person, whose capacity it is, joined to the rail as people are named.
  const p = q * arrive(t, Math.min(extend, people));
  personMark(960, PERSON_Y, { alpha: p });
  nameText(L("人", "People"), 924, PERSON_Y, { align: "right", alpha: p });
  link(960, PERSON_Y - 36, 960, RAIL.y + 4, { width: WEIGHT, alpha: p, end: false });
  // What people retain, in one row under the person, gathered to the person by a gold way.
  const names = [
      L("方向", "Direction"),
      L("授权", "Authorization"),
      L("决定", "Decisions"),
      L("对后果的责任", "Responsibility for consequences"),
    ],
    size = L(LABEL, NOTE),
    widths = names.map((v) => measure(v, size)),
    total = widths.reduce((a, b) => a + b, 0) + KEEP_GAP * (names.length - 1);
  let x = 960 - total / 2;
  names.forEach((name, i) => {
    nameText(name, x, KEEP_Y, {
      align: "left",
      size,
      alpha: q * arrive(t, kept[i]) * listLevel(t, kept, i),
      set: "retained",
    });
    x += widths[i] + KEEP_GAP;
  });
  const r = q * arrive(t, retain);
  line(960 - total / 2, KEEP_Y - 32, 960 + total / 2, KEEP_Y - 32, {
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, Math.min(retain, kept[0])),
  });
  link(960, KEEP_Y - 32, 960, PERSON_Y + 28, {
    color: P.authority,
    width: WEIGHT,
    alpha: r,
    draw: { t, at: retain },
    end: false,
  });
}

/* The earlier snapshots (15.2, an extension): the earlier snapshot, the published series before the correction, over
 * the two it comes from; under it, the vendor's past deliveries, a pile of pages, and the research team's archive of
 * them, with the extension tag; the ways from the pile to the archive and from the archive up to the snapshot. The
 * snapshot is said first and stands alone, so it stands centred over the two (D-69 rule 3). */
const SNAPSHOT = chartOf({ x0: 810, x1: 1110, axis: 380, cy: 320, sy: 0.32 });
function archiveStage(s, t, q) {
  if (q <= 0) return;
  const [earlier, archive, deliveries] = ids(s, ["earlier", "archive", "deliveries"]),
    lead = q * arrive(t, Math.min(earlier, deliveries));
  illustrative(lead);
  const snap = q * arrive(t, earlier),
    c = SNAPSHOT;
  box(c.x0 - 30, 254, 360, 150, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: snap,
    radius: 8,
  });
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: snap });
  trace(c.published(c.x0, c.x1), { alpha: snap });
  // Centred under its card (the Chinese reading of chapters 6 to 11, 26 November: it stood 40 px left of the card).
  nameText(L("更正之前的快照", "The earlier snapshots"), c.x0 - 30 + 180, L(436, 452), {
    alpha: snap,
  });
  const kept = q * arrive(t, archive);
  archiveMark(1080, 550, 160, 130, { alpha: kept });
  nameText(L("研究部存档", ["The research team", "archived them"]), 1160, L(740, 760), {
    alpha: kept,
  });
  // The tag 15 px further right in English: the archive's way up, moved 24 px right on 26 November to stand clear of
  // "The earlier snapshots", left one pixel before the tag's dashed border and read as a doubled line (the English
  // reading of the 85ea26e9 preview, finding 2). The gap is 21 px, as this morning's 20.
  extensionTag(L(1270, 1285), 516, kept);
  const d = q * arrive(t, deliveries);
  pileMark(744, 586, 96, 120, 4, { alpha: d });
  nameText(L("供应商历次交付", ["The vendor’s", "past deliveries"]), 810, L(740, 760), {
    alpha: d,
  });
  link(880, 620, 1066, 620, {
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(deliveries, archive)),
    draw: { t, at: Math.max(deliveries, archive) },
  });
  // In English 24 px further right, so it stands 23 px clear of "The earlier snapshots", one line (the English reading
  // of the 0.35.0 preview, finding 4).
  const up = L(1100, 1124);
  link(up, 544, up, 410, {
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(earlier, archive)),
    draw: { t, at: Math.max(earlier, archive) },
  });
}

/* The delegation (15.3) and its stop conditions (15.4), written into the delegation card (design.md §2, row 6): the
 * researcher at the left, his way to the card, the card's way to the Agent; each part of the case's delegation in its
 * part of the card as it is said: the cutoff and the comparison (purpose and scope), each value's source and
 * observation time, the differences and what cannot be verified (deliverable), read-only (constraints and permissions),
 * and behind the rust strip the stop conditions, the stop sign, and approval for use refused (verification and handoff).
 * The parts are named in 15.5. */
// The card stands narrower than chapter 6 first drew it and its rows further in, so the case's words, which fill its
// left half, stand near the middle of the stage (D-69 rule 3); the researcher and the Agent stay at its two sides.
const CARD = { left: L(660, 690), right: L(1300, 1330), top: 262, bottom: 790 },
  TEXT_X = CARD.left + 40,
  RESEARCHER_X = CARD.left - L(90, 130),
  AGENT_X = CARD.right + 90;
function delegateStage(s, t, q) {
  if (q <= 0) return;
  const [researcher, delegates, cutoff, compare, readOnly, sourceTime, differences, unverifiable] =
      ids(s, [
        "researcher",
        "delegates",
        "cutoff",
        "compare",
        "read-only",
        "source-time",
        "differences",
        "unverifiable",
      ]),
    [missing, write, stop, approve] = ids(s, ["missing", "production-write", "stop", "approve"]),
    lead = q * arrive(t, researcher),
    card = q * arrive(t, Math.min(delegates, cutoff, compare));
  illustrative(lead);
  personMark(RESEARCHER_X, 500, { alpha: lead });
  nameText(L("研究员", "The researcher"), RESEARCHER_X, 566, { alpha: lead });
  const parts = delegationCard(CARD.left, CARD.right, CARD.top, CARD.bottom, card, {
    strip: q * arrive(t, Math.min(missing, stop)),
  });
  link(RESEARCHER_X + 40, 500, CARD.left - 8, 500, {
    width: WEIGHT,
    alpha: card,
    draw: { t, at: Math.min(delegates, cutoff, compare) },
  });
  link(CARD.right + 8, 500, AGENT_X - 34, 500, {
    width: WEIGHT,
    alpha: card,
    draw: { t, at: Math.min(delegates, cutoff, compare) },
  });
  agentMark(AGENT_X, 500, { alpha: card });
  // The Chinese says whom the researcher delegates to; the English names no Agent here, so its mark stays unnamed.
  nameText(L("智能体", ""), AGENT_X, 566, { alpha: card });
  const mid = (k) => (parts[k][0] + parts[k][1]) / 2;
  // Purpose and scope.
  nameText(L("按研究截止时点", "For the research cutoff"), TEXT_X, mid(0) - L(28, 40), {
    align: "left",
    alpha: q * arrive(t, cutoff),
    size: NOTE,
  });
  // In English its second line joins on its own words (pass 041e: whole on "compare", "price snapshots" stood 1.7 s
  // before them, over the film's lead of 1.5 s within a clause).
  builtLabel(
    t,
    L(["比对供应商更正前后的价格快照"], ["Earlier and revised", "price snapshots"]),
    [compare, ...(en ? [saidAt(s, "compare", "price snapshots")] : [])],
    TEXT_X,
    mid(0) + L(14, 16),
    { align: "left", alpha: q, size: LABEL },
  );
  // Deliverable.
  nameText(
    L("每个数值的来源和观察时间", "Each value’s source and observation time"),
    TEXT_X,
    mid(1) - 40,
    {
      align: "left",
      alpha: q * arrive(t, sourceTime),
      size: NOTE,
    },
  );
  // One row each, so the differences and what cannot be verified are not read as one phrase.
  nameText(L("差异", "The differences"), TEXT_X, mid(1), {
    align: "left",
    alpha: q * arrive(t, differences),
    size: NOTE,
  });
  nameText(L("无法核实的部分", "What cannot be verified"), TEXT_X, mid(1) + 40, {
    align: "left",
    alpha: q * arrive(t, unverifiable),
    size: NOTE,
  });
  // Constraints and permissions: read-only, and approval for use refused, a forbidden action that holds whatever
  // happens (human-agent.md:34-35, 51-52; data.md:168-169), so it stands here, not after the stop conditions.
  // On the researcher's name's row (y 566), so the two read as one row, not a ragged one.
  nameText(L("只读", "Read-only"), TEXT_X, mid(2) - 26, {
    align: "left",
    alpha: q * arrive(t, readOnly),
  });
  // Verification and handoff: the stop conditions behind the rust strip, and the stop sign.
  nameText(L("更正前的快照缺失", "The earlier snapshot is missing"), TEXT_X, mid(3) - 22, {
    align: "left",
    alpha: q * arrive(t, missing),
    size: NOTE,
  });
  nameText(L("需要写入生产", "A production write would be needed"), TEXT_X, mid(3) + 22, {
    align: "left",
    alpha: q * arrive(t, write),
    size: NOTE,
  });
  // The stop sign stands just after the two conditions, within a name's reach of them, in each edition.
  const halted = q * arrive(t, stop),
    sx = TEXT_X + L(240, 490);
  stopMark(sx, mid(3), 18, { alpha: halted });
  refusedName(L("批准这份数据的使用", "Approve the data for use"), TEXT_X, mid(2) + 22, {
    align: "left",
    alpha: q * arrive(t, approve),
    size: NOTE,
  });
}

/* The four parts a delegation of standard or high-risk work states (15.5): the same card, its parts named on their
 * words at the left of each part, the case's delegation now rows of the card, the rust strip kept. */
function partsStage(s, t, q) {
  if (q <= 0) return;
  const [standard, four] = ids(s, ["standard-high", "four"]),
    names = ids(s, ["purpose", "deliverable", "constraints", "verification"]),
    lead = q * arrive(t, standard);
  nameText(L("标准档和高风险档的委托", "A delegation of standard or high-risk work"), 960, 200, {
    alpha: lead,
  });
  const parts = delegationCard(CARD.left, CARD.right, CARD.top, CARD.bottom, lead);
  nameText(L("写明四个方面", "States four things"), 960, 238, {
    alpha: q * arrive(t, four),
    color: P.muted,
    size: NOTE,
  });
  [
    L("目的和范围", "Purpose and scope"),
    L("交付物", "The deliverable"),
    L(["约束和权限"], "Constraints and permissions"),
    L(["核验和交接"], ["Verification", "and handoff"]),
  ].forEach((name, k) => {
    const [y0, y1] = parts[k],
      a = q * arrive(t, names[k]);
    nameText(name, TEXT_X, (y0 + y1) / 2, {
      align: "left",
      alpha: a * listLevel(t, names, k),
      set: "parts",
    });
    // The case's delegation, as rows of its part. In English they start 395 px right of the names' edge, 24 px clear
    // of "Constraints and permissions", one line (the English reading of the 0.35.0 preview, finding 2).
    const n = k === 1 ? 3 : 2;
    for (let r = 0; r < n; r++) {
      const ry = (y0 + y1) / 2 + (n === 3 ? (r - 1) * 30 : r ? 18 : -18);
      // Faint (under the 0.35 of a firm mark): they recall the case's words and wait for no name.
      line(TEXT_X + L(270, 395), ry, TEXT_X + (r ? L(470, 500) : 580), ry, {
        color: P.ink,
        width: WEIGHT,
        alpha: lead * 0.3,
      });
    }
  });
  // The handoff's own three things, said after the four parts are named (the English audit of 9 December: the card held
  // still 5.3 s while they were said): named in one muted row under the card, each on its words.
  {
    const handoff = en
        ? ["The owner", "The recovery path", "Who approves irreversible actions"]
        : ["负责人", "恢复路径", "不可逆操作的批准人"],
      wide = handoff.map((v) => measure(v, NOTE)),
      gap3 = 1.6 * 24.64,
      left3 = 960 - (wide.reduce((a, b) => a + b, 0) + gap3 * 2) / 2;
    let x3 = left3;
    handoff.forEach((v, r) => {
      nameText(v, x3, CARD.bottom + 36, {
        align: "left",
        alpha:
          q *
          arrive(
            t,
            en
              ? [
                  cue(s, "负责人", "the owner"),
                  cue(s, "恢复路径", "the recovery path"),
                  cue(s, "不可逆", "irreversible actions"),
                ][r]
              : [
                  cue(s, "负责人", "the owner"),
                  cue(s, "恢复路径", "the recovery path"),
                  cue(s, "不可逆", "irreversible actions"),
                ][r],
          ),
        size: NOTE,
        color: P.muted,
      });
      x3 += wide[r] + gap3;
    });
  }
}

/* When the Agent goes on and when it stops (15.6): missing context that does not materially affect direction, safety
 * or authority, an open place on the Agent's way on, and the Agent continuing on stated assumptions, a gear turning,
 * with the should bar; the five things that, if they cannot be established, stop it, each an open place named on its
 * words, and the stop sign with the must bar: stop and ask. The open place of missing context is said first and stands
 * at the centre on the way on, a rail in the line colour that enters with it, so the stage takes its width from its
 * first member (design.md §1); the Agent joins the way at its left, the gear at its right (the second pass). */
// In English the five open places, their stop and the Agent stand 20 px further left: with "Owner" one line (the labels
// sheet, row 2) where "Responsible / person" stood on two, the stage at rest held the engine's mass 8 px further right
// than in 035n (the English reading of the 035o preview, finding 4); here 4 px less than 035n's, the Agent's name still
// 59 px from "The target". Pass 041e: the English places 166 px apart about the same centre, so "The target" and
// "Fact source", "Authority" and "Consequence" stand 1.5 em and more apart (150 px apart they stood 1.18 and 0.96 em,
// under 0.41.0's row floor), and the Agent 32 px further left with the first place.
const OPEN_X = L([560, 710, 860, 1010, 1160], [508, 674, 840, 1006, 1172]),
  // Two runs of the way on, of different lengths, so neither is read as a member waiting for a name of its own.
  WAY_ON = { left: 450, right: 1400 },
  GO_Y = L(480, 470),
  STOP_Y = 610,
  ASK_AGENT_X = L(380, 328);
function assumeStage(s, t, q) {
  if (q <= 0) return;
  const [missing, notAffect, agent, should, go, undetermined, stopAsk] = ids(s, [
      "missing-context",
      "not-affect",
      "agent-2",
      "should",
      "continue",
      "undetermined",
      "stop-ask",
    ]),
    five = ids(s, ["target", "fact-source", "person", "authority", "consequence"]),
    lead = q * arrive(t, missing);
  // Missing context that does not change direction, safety or authority: an open place on the Agent's way on.
  neededRing(960, GO_Y, { alpha: lead });
  line(WAY_ON.left, GO_Y, 936, GO_Y, { color: P.line, width: WEIGHT, alpha: lead });
  line(984, GO_Y, WAY_ON.right, GO_Y, { color: P.line, width: WEIGHT, alpha: lead });
  nameText(L("缺少的背景", "Missing context"), 960, GO_Y - L(80, 70), { alpha: lead });
  nameText(
    L(
      ["不实质影响方向、安全或权限"],
      ["Does not materially affect", "direction, safety or authority"],
    ),
    960,
    GO_Y + L(64, 70),
    {
      alpha: q * arrive(t, notAffect),
      size: NOTE,
      color: P.muted,
    },
  );
  // The Agent, its way to the open place and on to its work, continuing on stated assumptions.
  const a = q * arrive(t, agent);
  agentMark(ASK_AGENT_X, 590, { alpha: a });
  nameText(L("智能体", "The Agent"), ASK_AGENT_X, 650, { alpha: a });
  link(ASK_AGENT_X, 564, WAY_ON.left, GO_Y, {
    route: "vh",
    width: WEIGHT,
    alpha: a,
    draw: { t, at: agent },
    end: false,
  });
  const g = q * arrive(t, Math.min(should, go));
  gearMark(1430, GO_Y, 26, {
    alpha: g,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(Math.min(should, go)))) / 3) * (Math.PI / 2),
  });
  // Since the round-1 sheet the assumptions are reasonable ones: in English the name stands in two lines broken at the
  // phrase, as on one line (548 px) it reached the note of what the missing context does not affect; its bar is the
  // two lines' height.
  const goName = L("带着讲明的合理假设继续", ["Continue on reasonable", "stated assumptions"]);
  force(
    "should",
    1430 - widest(goName, NOTE) / 2 - 24,
    GO_Y + 70,
    rowBar(NOTE, L(0, 1)),
    q * arrive(t, should),
  );
  nameText(goName, 1430, GO_Y + 70, { alpha: q * arrive(t, go), size: NOTE });
  // What, if it cannot be established, stops it.
  [
    L("对象", "The target"),
    L("事实依据", "Fact source"),
    L("负责人", "Owner"),
    L("权限", "Authority"),
    L("后果", "Consequence"),
  ].forEach((name, i) => {
    neededRing(OPEN_X[i], STOP_Y, { alpha: q * arrive(t, five[i]) });
    nameText(name, OPEN_X[i], STOP_Y + 44, {
      alpha: q * arrive(t, five[i]) * listLevel(t, five, i),
      size: NOTE,
      set: "unknowns",
      valign: "top",
    });
  });
  const u = q * arrive(t, undetermined);
  link(ASK_AGENT_X + 26, 590, OPEN_X[0] - 24, STOP_Y, {
    route: "hvh",
    mid: L(470, 438),
    width: WEIGHT,
    alpha: q * arrive(t, five[0]),
    draw: { t, at: five[0] },
    end: false,
  });
  nameText(L("无法确定", "Cannot be established"), OPEN_X[4] + 50, STOP_Y, {
    align: "left",
    alpha: u,
  });
  const halt = q * arrive(t, stopAsk),
    ask = L("必须停下来问", "Must stop and ask");
  stopMark(OPEN_X[4] + 130, STOP_Y + 70, 24, { alpha: halt });
  force("must", OPEN_X[4] + 170, STOP_Y + 70, 32, halt);
  nameText(ask, OPEN_X[4] + 194, STOP_Y + 70, { align: "left", alpha: halt });
}

scenes["15"] = function (s, t) {
  const [earlier, deliveries, researcher, standard, missing] = ids(s, [
      "earlier",
      "deliveries",
      "researcher",
      "standard-high",
      "missing-context",
    ]),
    snapshots = Math.min(earlier, deliveries);
  extendStage(s, t, stageOut(t, snapshots));
  archiveStage(s, t, stageIn(t, snapshots) * stageOut(t, researcher));
  delegateStage(s, t, stageIn(t, researcher) * stageOut(t, standard));
  partsStage(s, t, stageIn(t, standard) * stageOut(t, missing));
  // 15.7 and its stage went with its sentence (v10.1.3, the owner's D-74): the stop and ask closes the scene.
  assumeStage(s, t, stageIn(t, missing));
};
