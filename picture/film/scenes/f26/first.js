/* Scene 26, sentences 1 to 5: at the period's end the researcher's work is assessed; grades and tiers exist to help
 * each member grow; growth is the widening reach of what others can rely on, through delivery, methods and mechanisms,
 * and developing others; the three add up to one question — who can now rely on what the member did. Each sentence is
 * one shot; sub-shots cut on a word of the sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  balanceMark,
  documentMark,
  extensionTag,
  personMark,
  pileMark,
  saidAt,
} from "../../case/objects.js";
import { opens } from "../../case/arrival.js";
import { link } from "../../drawing/links.js";
import { flowDot, loopPhase } from "../../drawing/flows.js";
import { path } from "../../drawing/strokes.js";
import { along, lengthOf, line } from "filmkit/drawing/strokes.js";
import { ramp } from "filmkit/timing/easing.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
import { illustrative } from "../../framing/chapters.js";
import { shot } from "../../timing/shots.js";
import { flowingSince, periodTicks, scaleMark } from "./marks.js";
import { ats } from "./parts.js";

const PERIOD = { y: 600, from: 660, to: 1180 },
  GROW = { grade: 700, tier: 1220, top: 296, bottom: 708, names: 752 },
  REACH = { x: 960, base: 670, rx: [250, 440, 630], ry: [120, 230, 340], drop: 34, whole: 290 },
  ARC_STEPS = 48,
  reachRun = (i, side) =>
    Array.from({ length: ARC_STEPS + 1 }, (_, k) => {
      const a = Math.PI / 2 + (side * Math.PI * k) / (2 * ARC_STEPS);
      return [REACH.x + REACH.rx[i] * Math.cos(a), REACH.base - REACH.ry[i] * Math.sin(a)];
    }),
  reachWay = (i) => [...reachRun(i, 1).reverse(), ...reachRun(i, -1).slice(1)];

export function firstShots(s, t, edge) {
  // S0 — the period on a time line, the researcher and the work, and at its end the assessment.
  {
    const [period, researcher, assessed] = ats(s, ["period", "researcher", "assessed"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * Math.max(opens(t, s), arrive(t, period));
        illustrative(lead);
        if (has("period")) {
          line(420, PERIOD.y, 1500, PERIOD.y, { color: P.line, width: WEIGHT, alpha: lead });
          periodTicks(PERIOD.from, PERIOD.to, PERIOD.y, { alpha: lead });
          nameText(word("scenes.f26.first.01"), (PERIOD.from + PERIOD.to) / 2, 648, { alpha: lead });
        }
        if (has("work")) {
          const r = g * arrive(t, researcher);
          personMark(560, 430, { alpha: r });
          nameText(word("scenes.f06.scene.01"), 560, 498, { alpha: r });
          [790, 860, 930, 1000].forEach((x) => documentMark(x - 24, 520, 48, 60, { alpha: r, rows: 2 }));
          nameText(word("scenes.f26.first.02"), 895, 482, { alpha: r });
        }
        if (has("assessed")) {
          const a = g * arrive(t, assessed);
          link(PERIOD.to, PERIOD.y - 22, 1290, 450, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: assessed },
            route: "vh",
            end: false,
          });
          balanceMark(1340, 450, { alpha: a });
          nameText(word("scenes.f26.first.03"), 1340, 520, { alpha: a });
          extensionTag(1460, 370, a);
        }
      },
      shots = [
        [null, researcher, ["period"]],
        [researcher, assessed, ["period", "work"]],
        [assessed, edge(1), ["work", "assessed"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — grades (eight levels) and tiers (five) exist to help each member grow.
  {
    const [tierHelp] = ats(s, ["tier-help"]),
      growAt = saidAt(s, "tier-help", word("scenes.f26.first.04")),
      draw = (g) => {
        const lead = g * arrive(t, tierHelp),
          span = GROW.bottom - GROW.top;
        scaleMark(GROW.grade, GROW.top, GROW.bottom, 8, { alpha: lead, tick: 14 });
        scaleMark(GROW.tier, GROW.top, GROW.bottom, 5, { alpha: lead, tick: 18 });
        nameText(word("scenes.f26.first.05"), GROW.grade, GROW.names, { alpha: lead, size: NOTE });
        nameText(word("scenes.f26.first.06"), GROW.tier, GROW.names, { alpha: lead, size: NOTE });
        [GROW.grade, GROW.tier].forEach((x, i) => {
          const qf = loopPhase(flowingSince(t, tierHelp) + i * 0.4, span);
          if (qf !== null)
            flowDot(x, GROW.bottom - qf * span, 6, qf, { color: P.evidence, alpha: lead }, span);
        });
        nameText(word("scenes.f26.first.07"), 960, 244, {
          alpha: g * arrive(t, growAt),
        });
      },
      cut = ats(s, ["reach"])[0] - L(0.65, 0.38),
      g = shot(t, edge(1), cut);
    if (g > 0) draw(g);
  }

  // S2 — growth is the reach of what others can rely on: three arcs widening from one point.
  {
    const [reach] = ats(s, ["reach"]),
      cut = reach - L(0.65, 0.38),
      lead = shot(t, cut, edge(3)),
      shown = lead * ramp(t, reach - L(0.65, 0.38), 0.4);
    if (lead > 0) {
      path([...reachRun(0, 1).reverse(), ...reachRun(0, -1).slice(1)], {
        color: P.ink,
        width: WEIGHT,
        alpha: shown,
        draw: { t, at: reach + 0.3 },
      });
      // The widest arc is keyed on the cut, so it sets off before the shot cuts in and draws at the tip's pace
      // to the end of the thought; keyed later, the cut would squeeze its tip past the pace at which a mark races.
      [1, 2].forEach((i) =>
        path(reachWay(i), {
          color: P.ink,
          width: WEIGHT,
          alpha: shown,
          draw: { t, at: i === 2 ? cut : reach + 0.3 * i },
        }),
      );
      nameText(word("scenes.f26.first.08"), REACH.x, REACH.whole, {
        alpha: shown,
        size: NOTE,
        color: P.muted,
      });
    }
  }

  // S3 — delivery, methods and mechanisms, and developing others: each arc named and run by a dot on the voice.
  {
    const [delivery, methods, growing] = ats(s, ["delivery", "methods", "growing"]),
      names = [
        word("scenes.f26.first.09"),
        word("scenes.f26.first.10"),
        word("scenes.f26.first.11"),
      ],
      g = shot(t, edge(3), edge(4));
    if (g > 0) {
      [delivery, methods, growing].forEach((said, i) => {
        const named = g * arrive(t, said),
          draw = { t, at: said + 0.3 };
        [1, -1].forEach((side) =>
          path(reachRun(i, side), { color: P.ink, width: WEIGHT, alpha: named, draw }),
        );
        const drop = REACH.drop + (i === 1 && !en ? 12 : 0);
        nameText(names[i], REACH.x, REACH.base - REACH.ry[i] + drop, { alpha: named, size: NOTE });
        const way = reachWay(i),
          length = lengthOf(way),
          qf = loopPhase(flowingSince(t, said), length);
        if (qf !== null) {
          const [x, y] = along(way, qf).point;
          flowDot(x, y, 6, qf, { color: P.evidence, alpha: named }, length);
        }
      });
    }
  }

  // S4 — one question ties them together: who can now rely on what the member did.
  {
    const [sameQuestion, whoRelies] = ats(s, ["same-question", "who-relies"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, sameQuestion),
          m = g * arrive(t, whoRelies);
        if (has("q"))
          nameText(word("scenes.f26.first.12"), 960, 330, { alpha: lead, size: NOTE, color: P.muted });
        if (has("relies"))
          nameText(en ? wordLines("scenes.f26.first.13") : word("scenes.f26.first.13"), 960, 404, {
            alpha: m,
          });
        if (has("member")) {
          personMark(760, 596, { alpha: m });
          nameText(word("scenes.f26.first.14"), 760, 668, { alpha: m, size: NOTE });
        }
        if (has("did"))
          nameText(word("scenes.f26.first.15"), 1062, 668, { alpha: m, size: NOTE, color: P.muted });
        if (has("member")) {
          pileMark(1010, 570, 104, 74, 3, { alpha: m });
          link(796, 560, 1010, 604, { width: WEIGHT, alpha: lead });
        }
      },
      shots = en
        ? [
            [edge(4), whoRelies, ["q"]],
            [whoRelies, edge(5), ["relies", "member", "did"]],
          ]
        : [
            [edge(4), whoRelies, ["q"]],
            [whoRelies, edge(5), ["relies", "member", "did"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
