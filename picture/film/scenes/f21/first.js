/* Scene 21, sentences 1 to 3: for some dates the earlier snapshot shows the corrected values became available only
 * after the simulated decisions, so they cannot stand for information available then; they are replaced or excluded
 * and the affected results rerun before use admission; the rerun changes the scope, the researcher returns to the head
 * of research, reframes the conclusion, and the change and the decision go into the record. Each sentence is one shot;
 * sub-shots cut on a word of the sentence, and names stay in a window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  boundaryFrame,
  chartOf,
  extensionTag,
  force,
  gearMark,
  later,
  personMark,
  tile,
  trace,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { box, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { ats, inkRecord, ring, widest } from "./parts.js";

// The case's chart shared by scene 21: from x 665 to 1425, drawn only up to the stretch in question.
export const C = chartOf({ x0: 665, x1: 1425, axis: 600, cy: 440, sy: 0.75 });
const [A, B] = C.window,
  MID = (A + B) / 2,
  NAME_Y = C.top - 48,
  TOP = 82,
  LOW = 614,
  CARD_X = L(680, 720),
  M = chartOf({ x0: CARD_X - 170, x1: CARD_X + 330, axis: 455 + TOP, cy: 400 + TOP, sy: 0.3 }),
  GEAR_X = CARD_X + 40,
  RING_X = 1340,
  RERUN = { x: 910, w: 240 },
  SCOPE_X = 960,
  RESEARCHER_X = 560,
  HEAD_X = 1360,
  DECISION_Y = 470,
  DROP = 20,
  NAMES_Y = 748 + DROP;

export function firstShots(s, t, edge) {
  // S0 — for some dates: the earlier snapshot's history, the corrected values in rust over the stretch, the simulated
  // decisions on an ink bracket, and the time they became available after them on the axis.
  {
    const [some, snapshot, corrected, decisions, avail] = ats(s, [
        "some",
        "snapshot",
        "corrected",
        "decisions",
        "later",
      ]),
      joined = Math.max(decisions, avail),
      [d0, , d2] = C.decisions,
      rep = C.republished,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, some),
          sn = g * arrive(t, snapshot),
          cr = g * arrive(t, corrected),
          d = g * arrive(t, decisions),
          av = g * arrive(t, avail);
        illustrative(lead);
        extensionTag(C.x1, C.top - 52, lead);
        line(C.x0, C.axis, C.x1, C.axis, { color: P.line, width: WEIGHT, alpha: lead });
        if (has("some")) {
          line(A, C.axis + 72, MID, C.axis + 72, { color: P.unknown, width: WEIGHT, alpha: lead });
          nameText(L("一部分日期", "Some dates"), (A + MID) / 2, C.axis + 112, { alpha: lead });
        }
        if (has("snap")) {
          trace(C.published(C.x0, A), { alpha: sn, draw: { t, at: snapshot } });
          trace(C.published(A, MID), { alpha: sn * mix(1, 0.62, cr), draw: { t, at: snapshot } });
          nameText(L("更正前的快照", "The earlier snapshot"), A - L(46, 30), NAME_Y, {
            align: "right",
            alpha: sn,
          });
        }
        if (has("corr")) {
          trace(C.revised(A, MID), { color: P.unknown, alpha: cr, draw: { t, at: corrected } });
          nameText(L("更正后的数值", "The corrected values"), L((A + MID) / 2, A + 30), NAME_Y, {
            color: P.unknown,
            alpha: cr,
            align: L("center", "left"),
          });
        }
        if (has("dec")) {
          stroke(
            () => {
              for (const x of [d0, C.decisions[1], d2]) {
                ctx.moveTo(x, C.axis - 16);
                ctx.lineTo(x, C.axis + 32);
              }
              ctx.moveTo(d0, C.axis + 32);
              ctx.lineTo(d2, C.axis + 32);
            },
            { color: P.ink, width: WEIGHT, alpha: d },
          );
          nameText(L("模拟决策", "Simulated decisions"), d0 - 24, C.axis + 32, {
            align: "right",
            alpha: d,
          });
        }
        if (has("avail")) {
          link(d2, C.axis, rep, C.axis, {
            color: P.ink,
            width: WEIGHT,
            alpha: g * arrive(t, joined),
            draw: { t, at: joined },
            end: false,
          });
          line(rep, C.axis - 18, rep, C.axis + 18, { color: P.ink, width: WEIGHT, alpha: av });
          nameText(L("才可以获得", "Available only after"), rep, C.axis - 54, { alpha: av });
        }
      },
      shots = en
        ? [
            [edge(0), snapshot, ["some"]],
            [snapshot, corrected, ["some", "snap"]],
            [corrected, avail, ["snap", "corr"]],
            [avail, decisions, ["snap", "corr", "avail"]],
            [decisions, edge(1), ["corr", "dec", "avail"]],
          ]
        : [
            [edge(0), snapshot, ["some"]],
            [snapshot, corrected, ["some", "snap"]],
            [corrected, decisions, ["snap", "corr"]],
            [decisions, avail, ["snap", "corr", "dec"]],
            [avail, edge(1), ["corr", "dec", "avail"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — those values cannot be used as information available then: their card, the open place crossed; replaced or
  // excluded with the must bar, the affected results rerun, and only then use admission.
  {
    const [values, said, replace, rerun, admission] = ats(s, [
        "values",
        "info",
        "replace",
        "rerun",
        "admission",
      ]),
      info = cue(s, "不能当作", "cannot be used"),
      gearX = L(GEAR_X, GEAR_X + 60),
      gname = L("替换或剔除", "Replaced or excluded"),
      [wa, wb] = M.window,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, values),
          i = g * arrive(t, info),
          r = g * arrive(t, rerun);
        if (has("card")) {
          box(CARD_X - 150, 330 + TOP, 300, 150, {
            fill: P.row,
            stroke: P.line,
            width: WEIGHT,
            alpha: lead,
            radius: 8,
          });
          line(CARD_X - 130, M.axis, CARD_X + 130, M.axis, { color: P.line, width: WEIGHT, alpha: lead });
          trace(M.revised(wa, wb), { color: P.unknown, alpha: lead });
          nameText(L("这些数值", "Those values"), CARD_X, 296 + TOP, { alpha: lead });
        }
        if (has("info")) {
          link(CARD_X + 158, 405 + TOP, RING_X - 50, 405 + TOP, {
            width: WEIGHT,
            alpha: i,
            draw: { t, at: info },
          });
          cross((CARD_X + 158 + RING_X - 50) / 2, 405 + TOP, 26, {
            alpha: g * later(t, said, 0.45),
            width: WEIGHT,
            color: P.ink,
          });
          ring(RING_X, 405 + TOP, { alpha: i, r: 28 });
          nameText(L("当时可以获得的信息", ["Information", "available then"]), RING_X, TOP + L(348, 328), {
            alpha: i,
          });
        }
        if (has("replace")) {
          const rp = g * arrive(t, replace);
          link(gearX, 484 + TOP, gearX, LOW - 36, {
            width: WEIGHT,
            alpha: rp,
            draw: { t, at: replace },
            end: false,
          });
          gearMark(gearX, LOW, 28, { alpha: rp });
          force("must", gearX - 40 - widest(gname) - 24, LOW + 70, 32, rp);
          nameText(gname, gearX - 40, LOW + 70, { align: "right", alpha: rp });
        }
        if (has("rerun")) {
          link(gearX + 38, LOW, RERUN.x - 8, LOW, { width: WEIGHT, alpha: r, draw: { t, at: rerun } });
          backtestCard(RERUN.x, LOW - 85, RERUN.w, 150, { alpha: r, name: 0, rise: 70 });
          nameText(L("重新运行受影响的结果", "The affected results rerun"), RERUN.x + RERUN.w / 2, LOW + 122, {
            alpha: r,
          });
        }
        if (has("admission")) {
          const a = g * arrive(t, admission);
          link(RERUN.x + RERUN.w + 8, LOW, RING_X - 138, LOW, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: admission },
          });
          tile(L("用途准入", "Use admission"), RING_X, LOW, 260, a, { edge: P.authority });
        }
      },
      shots = [
        [edge(1), info, ["card"]],
        [info, replace, ["card", "info"]],
        [replace, rerun, ["info", "replace"]],
        [rerun, admission, en ? ["replace", "rerun"] : ["info", "replace", "rerun"]],
        [admission, edge(2), ["replace", "rerun", "admission"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — the rerun changes the scope: a frame round a gear that widens as the scope is said; the researcher goes back
  // to the head of research on a gold way; the conclusion is reframed; the change and the decision go into the record.
  {
    const [scope, researcher, head, reframe, change, recorded] = ats(s, [
        "scope",
        "researcher",
        "head",
        "reframe",
        "change",
        "recorded",
      ]),
      g0 = Math.min(change, recorded),
      h0 = Math.max(change, recorded),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, scope),
          grow = mix(0, 44, ramp(t, arriveAt(scope), 0.8)),
          r = g * arrive(t, researcher),
          h = g * arrive(t, head),
          rec = g * arrive(t, Math.min(change, recorded));
        illustrative(lead);
        if (has("scope")) {
          boundaryFrame(SCOPE_X - 120 - grow, 540 + DROP, SCOPE_X + 120 + grow, 700 + DROP, { alpha: lead });
          gearMark(SCOPE_X, 620 + DROP, 34, { alpha: lead });
          extensionTag(SCOPE_X + 120 + grow, 508 + DROP, lead);
          nameText(L("工作的范围", "The scope"), SCOPE_X, NAMES_Y, { alpha: lead });
        }
        if (has("researcher")) {
          personMark(RESEARCHER_X, 360, { alpha: r });
          nameText(L("研究员", "The researcher"), RESEARCHER_X, 426, { alpha: r });
        }
        if (has("headM")) {
          personMark(HEAD_X, 360, { color: P.authority, alpha: h });
          link(RESEARCHER_X + 44, 360, HEAD_X - 44, 360, {
            color: P.authority,
            width: WEIGHT,
            alpha: h,
            draw: { t, at: head },
          });
        }
        if (has("head"))
          nameText(L("研究负责人", "The head of research"), HEAD_X, 426, { alpha: h });
        if (has("reframe"))
          nameText(
            L("重新界定结论能说什么", "What the conclusion may claim"),
            (RESEARCHER_X + HEAD_X) / 2,
            312,
            { alpha: g * arrive(t, reframe), size: NOTE },
          );
        if (has("rec")) {
          inkRecord(RESEARCHER_X - 55, 560 + DROP, 110, 140, { alpha: rec, rows: 3 });
          nameText(L("改变和决定", "The change and the decision"), RESEARCHER_X, NAMES_Y, { alpha: rec });
        }
        if (has("chg"))
          link(SCOPE_X - 200, 640 + DROP, RESEARCHER_X + 65, 640 + DROP, {
            width: WEIGHT,
            alpha: g * arrive(t, change),
            draw: { t, at: change },
          });
        if (has("rcd"))
          link(HEAD_X, 456, RESEARCHER_X + 40, 552 + DROP, {
            route: "vhv",
            mid: DECISION_Y,
            color: P.authority,
            width: WEIGHT,
            alpha: g * arrive(t, recorded),
            draw: { t, at: recorded },
          });
      },
      tail = ["researcher", "headM", "reframe", "rec", "chg", "rcd"],
      shots = [
        [edge(2), researcher, ["scope"]],
        [researcher, head, ["scope", "researcher"]],
        [head, reframe, ["scope", "researcher", "headM", "head"]],
        [reframe, g0, ["researcher", "headM", "head", "reframe"]],
        [g0, h0, tail],
        [h0, edge(3), tail],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
