/* 21.4 and 21.5, the second finding: for other dates the research team kept no delivery from that time (an extension that it occurs here, derivation-2026-11-23.md:237); the earlier snapshot is the card 15.2 drew, now with the dates it lacks as a gap, so that card is no longer drawn whole; the values needed there stand as dashed blue rings on dashed stems (needed, not held). The Agent stops at the gap as delegated and the rest of the comparison completes (human-agent.md:51, 179-180). Where availability is unknown, validity stays unproved; the next steps run from the vendor to use admission (data.md:74-76, 155-158); authorized exploratory analysis goes on within that limit. The extension tag stays on the card through all three stages. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  boundaryFrame,
  chartOf,
  documentMark,
  extensionTag,
  gearMark,
  recordMark,
  stopMark,
  tile,
  trace,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { line, measure, stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The earlier snapshot's series on its axis, without the stretch the department kept no delivery for. */
const G = chartOf({ x0: 340, x1: 1580, axis: 500, cy: 380, sy: 0.45 });
const GAP = [(G.window[0] + G.window[1]) / 2, G.window[1]];
const MIDX = (GAP[0] + GAP[1]) / 2;
const RING_Y = 390,
  OVER_Y = 330;
const XS = [0.2, 0.5, 0.8].map((k) => GAP[0] + (GAP[1] - GAP[0]) * k);
const TAG_Y = 346;
// The band under the gap: in Chinese 26 px lower, so its name stands 10 px under it and the state of the card, the
// band and the name keeps its box within 50 px of y 510 (-46 px), while the name stands 20 px over the upper item's page
// (the 035k reader: 38 px under the band and 8 px over the page, it read as that row's heading; under the band at 556,
// -58 px for 2.55 s). 21.4's band stands at the same place, so the dates' band does not move from scene to scene.
const BAND_Y = L(582, 556);
/* The next step's row, left to right: the vendor, the two things obtained from it, the recheck, use admission. The
 * vendor and the two things stand near the centre, since in Chinese they are said, and stand, 2 s before the recheck
 * (rule 3's build-up clause, filmkit's REVIEWED_BUILD). */
const ROW = { vendor: 560, items: 780, gear: 1300, tile: 1530 };
function snapshot(alpha, rings, whole = 0) {
  line(G.x0, G.axis, G.x1, G.axis, { color: P.line, width: WEIGHT, alpha });
  line(G.x0, G.axis, G.x0, G.axis - 170, { color: P.line, width: WEIGHT, alpha });
  trace(G.published(G.x0, GAP[0]), { alpha });
  trace(G.published(GAP[1], G.x1), { alpha });
  // The stretch of dates with no delivery: the series 15.2 drew whole, fading out as the gap is named.
  trace(G.published(GAP[0], GAP[1]), { alpha: alpha * whole });
  // The values needed and not held (dashes, design.md section 1): stems and open rings, one mark, named once.
  stroke(
    () => {
      for (const x of XS) {
        ctx.moveTo(x, G.axis);
        ctx.lineTo(x, RING_Y + 20);
        ctx.moveTo(x + 20, RING_Y);
        ctx.ellipse(x, RING_Y, 20, 20, 0, 0, Math.PI * 2);
      }
    },
    { color: P.evidence, width: WEIGHT, alpha: rings, dash: [8, 7] },
  );
}

/* 21.4: the dates with no delivery named on the gap; the Agent's way along the comparison stops at the gap's start and
 * resumes after it, the rest of the comparison ticked on both sides of the gap, one mark named once (human-agent.md:
 * 179-180; reading-ch8.md finding 3). */
export function gapStage(s, t, q) {
  if (q <= 0) return;
  const [other, none, agent, stops, rest, done] = ids(s, [
      "other",
      "nodelivery",
      "agent",
      "stops",
      "rest",
      "done",
    ]),
    lead = q * arrive(t, other),
    gone = q * arrive(t, none),
    a = q * arrive(t, agent),
    halted = q * arrive(t, stops),
    goesOn = Math.min(rest, done),
    completed = q * arrive(t, goesOn),
    ticked = q * arrive(t, Math.max(rest, done));
  illustrative(lead);
  snapshot(lead, gone, 1 - gone);
  extensionTag(G.x1, TAG_Y, lead);
  line(GAP[0], BAND_Y, GAP[1], BAND_Y, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("另一部分日期", "Other dates"), GAP[1] + 36, BAND_Y, { align: "left", alpha: lead });
  nameText(L("没有存下当时的交付", "No delivery from that time"), MIDX, OVER_Y - 16, {
    alpha: gone,
  });
  agentMark(380, 700, { alpha: a });
  nameText(L("智能体", "The Agent"), 380, 648, { alpha: a });
  link(414, 700, GAP[0] - 34, 700, {
    width: WEIGHT,
    alpha: Math.min(a, halted),
    draw: { t, at: stops },
  });
  stopMark(GAP[0], 700, 22, { alpha: halted });
  nameText(L("在那里停下", "Stopped there"), GAP[0], 648, { alpha: halted });
  link(GAP[1] + 12, 700, 1560, 700, { width: WEIGHT, alpha: completed, draw: { t, at: goesOn } });
  // A tick on each side of the gap, as one mark (the shape of drawing/symbols.js check at 26 px), named once under the tick
  // after the gap: centred under the gap it read as naming the dates with no delivery (reading-ch8-2.md finding A).
  stroke(
    () => {
      for (const x of [600, 1320]) {
        ctx.moveTo(x - 13, 700);
        ctx.lineTo(x - 3.12, 709.88);
        ctx.lineTo(x + 14.3, 689.08);
      }
    },
    { color: P.evidence, width: WEIGHT, alpha: ticked },
  );
  // Above its tick, on the row of the Agent's and the stop's names (the English reading of chapters 6 to 11, finding 9).
  nameText(L("其余的比对照常完成", "Completed the rest"), 1320, 648, { alpha: completed });
}

/* 21.5: availability unknown, so validity unproved (a rust band on the gap); the next step as one chain along a row:
 * the vendor, the earlier snapshot, the correction history, the recheck of availability, and use admission, a gold
 * tile, last. */
export function nextStage(s, t, q) {
  if (q <= 0) return;
  const [unknown, validity, vendor, snap, history, recheck, admission] = ids(s, [
      "unknown",
      "validity",
      "vendor",
      "snap",
      "history",
      "recheck",
      "admission-2",
    ]),
    lead = q * arrive(t, unknown),
    unproved = q * arrive(t, validity),
    on = (v) => q * arrive(t, v),
    hop = (x1, x2, a, b) =>
      link(x1, 700, x2, 700, {
        width: WEIGHT,
        alpha: on(Math.max(a, b)),
        draw: { t, at: Math.max(a, b) },
      });
  // The vendor and its two things 60 px right in English since the whole check of 9 December: the mass held 116 px
  // left of x 960 for 1.5 s while "replaced or excluded" was said.
  const rowVendor = L(ROW.vendor, 620),
    rowItems = L(ROW.items, 820);
  illustrative(lead);
  snapshot(lead, lead);
  extensionTag(G.x1, TAG_Y, lead);
  nameText(L("可得时间不明", "Availability is unknown"), MIDX, OVER_Y, { alpha: lead });
  line(GAP[0], BAND_Y, GAP[1], BAND_Y, { color: P.unknown, width: WEIGHT, alpha: unproved });
  // In Chinese under the band (above, BAND_Y), so the state of the card and its name keeps its box within 50 px of y 510
  // (the 0.35.0 brief, item 25: it stood 52 px high).
  nameText(L("当时的有效性", "Point-in-time validity"), MIDX, L(608, 600), {
    color: P.unknown,
    alpha: unproved,
  });
  // The vendor holds both things to obtain, side by side, and the recheck needs both: the earlier snapshot and the correction history are not steps of one another.
  const first = L("更正前的快照", "The earlier snapshot"),
    second = L("更正记录", "Correction history"),
    reach = rowItems + 68 + Math.max(measure(first, LABEL), measure(second, LABEL)) + 24,
    // The upper item's page stands clear of the validity's name above it (20 px in Chinese, 10 px or more in English).
    top = L(672, 662),
    bottom = 752,
    way = (x1, y1, x2, y2, mid, a, b, end = true) =>
      link(x1, y1, x2, y2, {
        route: "hvh",
        mid,
        width: WEIGHT,
        alpha: on(Math.max(a, b)),
        draw: { t, at: Math.max(a, b) },
        end,
      });
  documentMark(rowVendor - 28, 665, 56, 70, { alpha: on(vendor), rows: 2 });
  nameText(L("供应商", "The vendor"), rowVendor, 786, { alpha: on(vendor) });
  documentMark(rowItems, top - 30, 48, 60, { alpha: on(snap), rows: 2 });
  nameText(first, rowItems + 68, top, { align: "left", alpha: on(snap) });
  recordMark(rowItems, bottom - 30, 48, 60, { alpha: on(history) });
  nameText(second, rowItems + 68, bottom, { align: "left", alpha: on(history) });
  gearMark(ROW.gear, 700, 28, { alpha: on(recheck) });
  nameText(L("重新核对可得时间", "Recheck availability"), ROW.gear, 786, { alpha: on(recheck) });
  tile(L("用途准入", "Use admission"), ROW.tile, 700, 260, on(admission), { edge: P.authority });
  const fork = rowVendor + 36,
    into = rowItems - 16;
  way(fork, 700, into, top, (fork + into) / 2, vendor, snap);
  way(fork, 700, into, bottom, (fork + into) / 2, vendor, history);
  way(reach, top, ROW.gear - 50, 700, (reach + ROW.gear - 50) / 2, snap, recheck);
  // The two ways into the recheck share one quiet point, drawn once: two points growing on one place read as a pop.
  way(reach, bottom, ROW.gear - 50, 700, (reach + ROW.gear - 50) / 2, history, recheck, false);
  hop(ROW.gear + 42, ROW.tile - 138, recheck, admission);
}

/* 21.5, the last sentence: within the limit the gap sets, authorized exploratory analysis goes on, a gear turning in a
 * small frame under the card. */
export function exploreStage(s, t, q) {
  if (q <= 0) return;
  const [limit, explore] = ids(s, ["limit", "explore"]),
    lead = q * arrive(t, Math.min(limit, explore)),
    turn = clamp((voiceTime(t) - voiceTime(arriveAt(explore))) / 3) * (Math.PI / 2);
  illustrative(lead);
  snapshot(lead, lead);
  extensionTag(G.x1, TAG_Y, lead);
  nameText(L("可得时间不明", "Availability is unknown"), MIDX, OVER_Y, { alpha: lead });
  // The limit's name inside its frame, so the frame is not an empty place waiting for the gear.
  boundaryFrame(800, 572, 1120, 740, { alpha: q * arrive(t, limit) });
  nameText(L("在这个限度内", "Within that limit"), 960, 608, { alpha: q * arrive(t, limit) });
  gearMark(960, 685, 30, { alpha: q * arrive(t, explore), turn });
  nameText(L("经过授权的探索性分析", "Authorized exploratory analysis"), 960, 776, {
    alpha: q * arrive(t, explore),
  });
}
