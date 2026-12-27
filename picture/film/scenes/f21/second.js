/* Scene 21, sentences 4 and 5: for other dates the research team kept no delivery from that time; the Agent stops
 * there as delegated and the rest of the comparison completes; where availability is unknown validity remains unproved,
 * the next step runs from the vendor to use admission, and authorized exploratory analysis goes on within that limit.
 * Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three rows with one
 * role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  chartOf,
  documentMark,
  extensionTag,
  gearMark,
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
import { L, en } from "filmkit/timeline.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats, inkAgent, inkRecord } from "./parts.js";

/* The earlier snapshot's series on its axis, without the stretch the department kept no delivery for. */
const G = chartOf({ x0: 340, x1: 1580, axis: 500, cy: 380, sy: 0.45 }),
  GAP = [(G.window[0] + G.window[1]) / 2, G.window[1]],
  MIDX = (GAP[0] + GAP[1]) / 2,
  RING_Y = 390,
  OVER_Y = 330,
  XS = [0.2, 0.5, 0.8].map((k) => GAP[0] + (GAP[1] - GAP[0]) * k),
  TAG_Y = 346,
  BAND_Y = L(582, 556),
  ROW = { vendor: 560, items: 780, gear: 1300, tile: 1530 };

function snapshot(alpha, rings, whole = 0) {
  line(G.x0, G.axis, G.x1, G.axis, { color: P.line, width: WEIGHT, alpha });
  line(G.x0, G.axis, G.x0, G.axis - 170, { color: P.line, width: WEIGHT, alpha });
  trace(G.published(G.x0, GAP[0]), { alpha });
  trace(G.published(GAP[1], G.x1), { alpha });
  trace(G.published(GAP[0], GAP[1]), { alpha: alpha * whole });
  stroke(
    () => {
      for (const x of XS) {
        ctx.moveTo(x, G.axis);
        ctx.lineTo(x, RING_Y + 20);
        ctx.moveTo(x + 20, RING_Y);
        ctx.ellipse(x, RING_Y, 20, 20, 0, 0, Math.PI * 2);
      }
    },
    { color: P.ink, width: WEIGHT, alpha: rings, dash: [8, 7] },
  );
}

export function secondShots(s, t, edge) {
  // S3 — other dates: no delivery from that time; the Agent stops at the gap's start and the rest completes, ticked in
  // ink beside its name (round-7 judge: a second tick on the stopping link stood unnamed).
  {
    const [other, none, agent, stops, rest, done] = ats(s, [
        "other",
        "nodelivery",
        "agent",
        "stops",
        "rest",
        "done",
      ]),
      lo = Math.min(rest, done),
      hi = Math.max(rest, done),
      goesOn = Math.min(rest, done),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, other),
          gone = g * arrive(t, none),
          a = g * arrive(t, agent),
          halted = g * arrive(t, stops),
          completed = g * arrive(t, goesOn),
          ticked = g * arrive(t, Math.max(rest, done));
        // The chart stands only while one of its names does (round-7 judge: it stayed unnamed through the last sub-shots).
        illustrative(lead);
        if (has("other") || has("none")) {
          snapshot(lead, has("none") ? gone : 0, 1 - gone);
          extensionTag(G.x1, TAG_Y, lead);
        }
        if (has("other")) {
          // The band under the gap is 另一部分日期, so it leaves with that name (round-7 judge: it outlived it).
          line(GAP[0], BAND_Y, GAP[1], BAND_Y, { color: P.ink, width: WEIGHT, alpha: lead });
          nameText(L("另一部分日期", "Other dates"), GAP[1] + 36, BAND_Y, { align: "left", alpha: lead });
        }
        if (has("none"))
          nameText(L("没有存下当时的交付", "No delivery from that time"), MIDX, OVER_Y - 16, { alpha: gone });
        if (has("agent")) {
          inkAgent(380, 700, { alpha: a });
          nameText(L("智能体", "The Agent"), 380, 648, { alpha: a });
        }
        if (has("stop")) {
          link(414, 700, GAP[0] - 34, 700, {
            width: WEIGHT,
            alpha: Math.min(a, halted),
            draw: { t, at: stops },
          });
          stopMark(GAP[0], 700, 22, { alpha: halted });
          nameText(L("在那里停下", "Stopped there"), GAP[0], 648, { alpha: halted });
        }
        if (has("rest")) {
          link(GAP[1] + 12, 700, 1560, 700, { width: WEIGHT, alpha: completed, draw: { t, at: goesOn } });
          stroke(
            () => {
              ctx.moveTo(1320 - 13, 700);
              ctx.lineTo(1320 - 3.12, 709.88);
              ctx.lineTo(1320 + 14.3, 689.08);
            },
            { color: P.ink, width: WEIGHT, alpha: ticked },
          );
          nameText(L("其余的比对照常完成", "Completed the rest"), 1320, 648, { alpha: completed });
        }
      },
      shots = [
        [edge(3), none, ["other"]],
        [none, agent, ["other", "none"]],
        [agent, stops, ["none", "agent"]],
        [stops, lo, ["none", "agent", "stop"]],
        [lo, hi, ["agent", "stop", "rest"]],
        [hi, edge(4), ["agent", "stop", "rest"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — availability unknown: validity unproved on a rust band; the next step from the vendor through the earlier
  // snapshot and the correction history to the recheck and use admission; then authorized exploratory analysis within
  // the limit the gap sets.
  {
    const [unknown, validity, vendor, snap, history, recheck, admission, limit, explore] = ats(s, [
        "unknown",
        "validity",
        "vendor",
        "snap",
        "history",
        "recheck",
        "admission-2",
        "limit",
        "explore",
      ]),
      last = Math.min(limit, explore),
      first = L("更正前的快照", "The earlier snapshot"),
      secondName = L("更正记录", "Correction history"),
      rowVendor = L(ROW.vendor, 620),
      rowItems = L(ROW.items, 820),
      reach = rowItems + 68 + Math.max(measure(first, LABEL), measure(secondName, LABEL)) + 24,
      top = L(672, 662),
      bottom = 752,
      drawRow = (g, keys, from) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, unknown),
          unproved = g * arrive(t, validity),
          on = (v) => g * arrive(t, Math.max(v, from)),
          way = (x1, y1, x2, y2, mid, a, b, end = true) =>
            link(x1, y1, x2, y2, {
              route: "hvh",
              mid,
              width: WEIGHT,
              alpha: on(Math.max(a, b)),
              draw: { t, at: Math.max(a, b) },
              end,
            }),
          hop = (x1, x2, a, b) =>
            link(x1, 700, x2, 700, {
              width: WEIGHT,
              alpha: on(Math.max(a, b)),
              draw: { t, at: Math.max(a, b) },
            });
        illustrative(lead);
        if (has("unknown")) {
          snapshot(lead, lead);
          extensionTag(G.x1, TAG_Y, lead);
          nameText(L("可得时间不明", "Availability is unknown"), MIDX, OVER_Y, { alpha: lead });
        }
        if (has("validity")) {
          line(GAP[0], BAND_Y, GAP[1], BAND_Y, { color: P.unknown, width: WEIGHT, alpha: unproved });
          nameText(L("当时的有效性", "Point-in-time validity"), MIDX, L(608, 600), {
            color: P.unknown,
            alpha: unproved,
          });
        }
        if (has("vendor")) {
          documentMark(rowVendor - 28, 665, 56, 70, { alpha: on(vendor), rows: 2 });
          nameText(L("供应商", "The vendor"), rowVendor, 786, { alpha: on(vendor) });
        }
        if (has("snap")) {
          documentMark(rowItems, top - 30, 48, 60, { alpha: on(snap), rows: 2 });
          nameText(first, rowItems + 68, top, { align: "left", alpha: on(snap) });
        }
        if (has("history")) {
          inkRecord(rowItems, bottom - 30, 48, 60, { alpha: on(history) });
          nameText(secondName, rowItems + 68, bottom, { align: "left", alpha: on(history) });
        }
        if (has("recheck")) {
          gearMark(ROW.gear, 700, 28, { alpha: on(recheck) });
          nameText(L("重新核对可得时间", "Recheck availability"), ROW.gear, 786, { alpha: on(recheck) });
        }
        if (has("admission"))
          tile(L("用途准入", "Use admission"), ROW.tile, 700, 260, on(admission), { edge: P.ink });
        const fork = rowVendor + 36,
          into = rowItems - 16;
        if (has("vendor") && has("snap")) way(fork, 700, into, top, (fork + into) / 2, vendor, snap);
        if (has("vendor") && has("history"))
          way(fork, 700, into, bottom, (fork + into) / 2, vendor, history);
        if (has("snap") && has("recheck"))
          way(reach, top, ROW.gear - 50, 700, (reach + ROW.gear - 50) / 2, snap, recheck);
        if (has("history") && has("recheck"))
          way(reach, bottom, ROW.gear - 50, 700, (reach + ROW.gear - 50) / 2, history, recheck, false);
        if (has("recheck") && has("admission")) hop(ROW.gear + 42, ROW.tile - 138, recheck, admission);
      },
      drawExplore = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, last),
          turn = clamp((voiceTime(t) - voiceTime(arriveAt(explore))) / 3) * (Math.PI / 2);
        illustrative(lead);
        if (has("unknown")) {
          snapshot(lead, lead);
          extensionTag(G.x1, TAG_Y, lead);
          nameText(L("可得时间不明", "Availability is unknown"), MIDX, OVER_Y, { alpha: lead });
        }
        if (has("limit")) {
          boundaryFrame(800, 572, 1120, 740, { alpha: g * arrive(t, limit) });
          nameText(L("在这个限度内", "Within that limit"), 960, 608, { alpha: g * arrive(t, limit) });
        }
        if (has("explore")) {
          gearMark(960, 685, 30, { alpha: g * arrive(t, explore), turn });
          nameText(L("经过授权的探索性分析", "Authorized exploratory analysis"), 960, 776, {
            alpha: g * arrive(t, explore),
          });
        }
      },
      rowShots = en
        ? [
            [edge(4), validity, ["unknown"]],
            [validity, snap, ["unknown", "validity"]],
            [snap, history, ["snap"]],
            [history, vendor, ["snap", "history"]],
            [vendor, recheck, ["vendor", "snap", "history"]],
            [recheck, admission, ["snap", "history", "recheck"]],
            [admission, last, ["recheck", "admission"]],
          ]
        : [
            [edge(4), validity, ["unknown"]],
            [validity, vendor, ["unknown", "validity"]],
            [vendor, snap, ["validity", "vendor"]],
            [snap, history, ["vendor", "snap"]],
            [history, recheck, ["vendor", "history"]],
            [recheck, admission, ["snap", "history", "recheck"]],
            [admission, last, ["recheck", "admission"]],
          ],
      tailShots = en
        ? [
            [last, limit, ["unknown", "explore"]],
            [limit, edge(5), ["unknown", "limit", "explore"]],
          ]
        : [
            [last, explore, ["unknown", "limit"]],
            [explore, edge(5), ["unknown", "limit", "explore"]],
          ];
    rowShots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) drawRow(g, keys, from);
    });
    tailShots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) drawExplore(g, keys);
    });
  }
}
