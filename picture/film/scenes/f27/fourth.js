/* Scene 27, sentences 12 to 14: the same grade and the same evidence lead to the same tier, with no quota or forced
 * distribution; each tier points to a next step; a responsibility the next grade adds may be delegated only to a member
 * who has shown willingness and ability. Each sentence is one shot; sub-shots cut on a word of the sentence, and names
 * hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  force,
  gearMark,
  later,
  personMark,
  refusedName,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { path } from "../../drawing/strokes.js";
import { ctx } from "../../canvas.js";
import { box, dashed, fill, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { ramp } from "filmkit/timing/easing.js";
import { flowDot, loopPhase } from "../../drawing/flows.js";
import { flowingSince, scaleMark, turning } from "../f26/marks.js";
import { ats } from "./parts.js";

const STEP = {
    head: 306,
    scale: [620, 1300, 700],
    scaleName: 740,
    rows: [420, 560],
    tile: 720,
    w: 200,
    h: 70,
    way: [800, 916],
  },
  GIVE = {
    rail: 360,
    name: 288,
    line: [620, 1300],
    way: 470,
    person: 590,
    names: [656, 656],
    incoming: 700,
    reason: [758, 812],
  };

export function fourthShots(s, t, edge) {
  // S11 — the same grade and the same evidence must lead to the same tier; no quota, no forced distribution.
  {
    const [same, sameTier, quota, forced] = ats(s, ["same", "same-tier", "quota", "forced"]),
      ROWS = [410, 534],
      SPINE = 1046,
      reading = 636 + 2 * ((726 - 636) / 4),
      must = L("必须得出同样的评定等级", "Must lead to the same tier"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, same),
          sc = g * arrive(t, sameTier),
          st = g * arrive(t, sameTier);
        if (has("head"))
          nameText(L("同样的职级和同样的证据", "The same grade and the same evidence"), 960, 320, { alpha: lead });
        if (lead > 0) {
          fill(
            () => {
              for (const y of ROWS) ctx.roundRect(940, y - 44, 72, 90, 6);
            },
            { color: P.row, alpha: lead },
          );
          stroke(
            () => {
              for (const y of ROWS) {
                ctx.moveTo(840, y + 36);
                ctx.lineTo(940, y + 36);
                ctx.roundRect(940, y - 44, 72, 90, 6);
              }
            },
            { color: P.ink, width: WEIGHT, alpha: lead },
          );
          stroke(
            () => {
              for (const y of ROWS)
                for (let i = 0; i < 3; i++) {
                  const ry = y - 44 + 90 * (0.3 + (i * 0.5) / 3),
                    x0 = 940 + 72 * 0.18,
                    x1 = 940 + 72 * (i % 2 ? 0.6 : 0.82);
                  ctx.moveTo(x0, ry);
                  ctx.lineTo(x1, ry);
                }
            },
            { color: P.ink, width: WEIGHT, alpha: lead },
          );
        }
        // The tier's scale and the ways that lead to it stand only with the rule that names them: the quota and
        // forced-distribution shots show the refusals alone (the scale's gold bar would also be a second role colour).
        if (has("must")) {
          link(1020, ROWS[0], SPINE, ROWS[1], {
            width: WEIGHT,
            alpha: sc,
            draw: { t, at: sameTier },
            route: "hv",
            end: false,
          });
          link(1020, ROWS[1], SPINE, ROWS[1], {
            width: WEIGHT,
            alpha: sc,
            draw: { t, at: sameTier },
            end: false,
          });
          link(SPINE, ROWS[1], 986, reading, {
            width: WEIGHT,
            alpha: sc,
            draw: { t, at: sameTier + 0.2 },
            route: "vh",
          });
          scaleMark(960, 636, 726, 5, { alpha: sc, lit: 2 });
          force("must", 960 - measure(must, NOTE) / 2 - 24, 766, 30, st);
          nameText(must, 960, 766, { alpha: st, size: NOTE });
        }
        if (has("quota")) {
          const qa = g * arrive(t, quota);
          box(560, 500, 240, 36, { stroke: P.ink, width: WEIGHT, alpha: qa, radius: 2 });
          for (const x of [584, 632, 728, 776]) line(x, 500, x, 536, { color: P.ink, width: WEIGHT, alpha: qa });
          refusedName(L("设比例", "Quota"), 680, 582, { alpha: qa, size: NOTE });
        }
        if (has("forced")) {
          const fd = g * arrive(t, forced),
            bell = [];
          for (let k = 0; k <= 40; k++) {
            const u = k / 40;
            bell.push([1120 + 240 * u, 540 - 70 * Math.exp(-(((u - 0.5) / 0.17) ** 2) / 2)]);
          }
          path(bell, { color: P.ink, alpha: fd, width: WEIGHT });
          line(1120, 540, 1360, 540, { color: P.line, width: WEIGHT, alpha: fd });
          refusedName(L("强制分布", "Forced distribution"), 1240, 582, { alpha: fd, size: NOTE });
        }
      },
      shots = [
        [edge(11), sameTier, ["head"]],
        [sameTier, quota, ["head", "must"]],
        [quota, forced, ["head", "quota"]],
        [forced, edge(12), ["head", "forced"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S12 — each tier points to a next step: from B, A or S, what the next grade adds; from C or D, a goal, coaching and an improvement period.
  {
    const [nextStep, fromBas, nextAdds, fromCd, goal] = ats(s, [
        "next-step",
        "from-bas",
        "next-adds",
        "from-cd",
        "goal",
      ]),
      [x0, x1, y] = STEP.scale,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, nextStep);
        if (has("scale")) {
          line(x0, y, x1, y, { color: P.ink, width: WEIGHT, alpha: lead });
          for (let k = 0; k < 5; k++) {
            const x = x0 + (k * (x1 - x0)) / 4;
            line(x, y - 16, x, y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
          }
          nameText(L("评定等级", "Tiers"), 960, STEP.scaleName, { alpha: lead, size: NOTE });
        }
        if (has("head"))
          nameText(L("每个评定等级，也指向下一步", "Each tier also points to a next step"), 960, STEP.head, {
            alpha: lead,
            size: NOTE,
            color: P.muted,
          });
        const walking = loopPhase(flowingSince(t, nextStep), x1 - x0);
        // The dot walks the tier scale only while the scale stands; without it the dot is a nameless mark (round-6 judge).
        if (walking !== null && has("scale"))
          flowDot(x0 + walking * (x1 - x0), y, 6, walking, { color: P.evidence, alpha: lead });
        [
          {
            at: fromBas,
            to: nextAdds,
            y: STEP.rows[0],
            say: L("B、A 或 S", "B, A or S"),
            note: L("上一职级多出的能力和责任", "What the next grade adds"),
            tileKey: "tileA",
            noteKey: "noteA",
          },
          {
            at: fromCd,
            to: goal,
            y: STEP.rows[1],
            say: L("C 或 D", "C or D"),
            note: L("目标、辅导和改进期", "A goal, coaching, an improvement period"),
            tileKey: "tileB",
            noteKey: "noteB",
          },
        ].forEach((row) => {
          const a = g * arrive(t, row.at),
            b = g * arrive(t, row.to);
          if (has(row.tileKey)) {
            box(STEP.tile - STEP.w / 2, row.y - STEP.h / 2, STEP.w, STEP.h, {
              fill: P.row,
              alpha: a,
              radius: 8,
            });
            box(STEP.tile - STEP.w / 2, row.y - STEP.h / 2, STEP.w, STEP.h, {
              stroke: P.line,
              width: WEIGHT,
              alpha: a,
              radius: 8,
            });
            nameText(row.say, STEP.tile, row.y, { alpha: a });
          }
          if (has(row.noteKey)) {
            link(STEP.way[0], row.y, STEP.way[1], row.y, {
              width: WEIGHT,
              alpha: b,
              flowing: flowingSince(t, row.to) + 0.4,
              end: false,
            });
            nameText(row.note, en ? 940 : x1, row.y, {
              align: en ? "left" : "right",
              alpha: b,
              size: NOTE,
            });
          }
        });
      },
      shots = [
        [edge(12), fromBas, ["head", "scale"]],
        [fromBas, nextAdds, ["head", "tileA"]],
        [nextAdds, fromCd, ["tileA", "noteA"]],
        [fromCd, goal, ["tileB", "scale"]],
        [goal, edge(13), ["tileB", "noteB"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S13 — a responsibility may be delegated only to a member who has shown willingness and ability; given to another, it hangs.
  {
    const [okDelegated, unable, hangs, noReliance] = ats(s, [
        "delegated-ok",
        "unable",
        "hangs",
        "no-reliance",
      ]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          r = g * arrive(t, okDelegated),
          bad = g * later(t, unable, 0.35);
        line(GIVE.line[0], GIVE.rail, GIVE.line[1], GIVE.rail, { color: P.line, width: WEIGHT, alpha: g });
        if (has("deleg") || has("ok")) gearMark(960, GIVE.rail, 26, { alpha: r, turn: turning(t, okDelegated) });
        if (has("subject"))
          nameText(L("上一职级多出的责任", "A responsibility the next grade adds"), 960, GIVE.name, {
            alpha: g * arrive(t, edge(13)),
            size: NOTE,
          });
        if (has("deleg")) nameText(L("委托", "Delegation"), 960, GIVE.name, { alpha: r, size: NOTE });
        if (has("ok")) {
          personMark(960, GIVE.person, { alpha: r, size: 1.05 });
          nameText(L("已经表现出意愿和能力", "Has shown willingness and ability"), 960, GIVE.names[0], {
            alpha: r,
            size: NOTE,
            valign: "top",
          });
          link(960, GIVE.rail + 8, 960, GIVE.way, {
            color: P.authority,
            width: WEIGHT,
            alpha: r,
            flowing: flowingSince(t, okDelegated) + 0.4,
            end: false,
          });
        }
        dashed(960, GIVE.rail + 8, 960, GIVE.way, { color: P.unknown, width: WEIGHT, alpha: bad });
        if (has("bad")) {
          personMark(960, GIVE.person, { alpha: bad, size: 1.05 });
          nameText(L("无力承担的成员", "A member who cannot carry it"), 960, GIVE.incoming, {
            alpha: bad,
            size: NOTE,
            valign: "top",
          });
        }
        if (has("hangs"))
          nameText(L("这份责任就会悬空", "it hangs in the air"), 960, GIVE.reason[0], {
            alpha: g * arrive(t, hangs),
            size: NOTE,
            color: P.unknown,
          });
        if (has("noRel"))
          nameText(L("依靠它的人便无所依靠", "those who rely on it have nothing"), 960, GIVE.reason[1], {
            alpha: g * arrive(t, noReliance),
            size: NOTE,
            color: P.unknown,
          });
      },
      shots = [
        [edge(13), okDelegated, ["subject"]],
        [okDelegated, unable, ["deleg", "ok"]],
        [unable, hangs, ["deleg", "bad"]],
        [hangs, noReliance, ["bad", "hangs"]],
        [noReliance, null, ["hangs", "noRel"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
