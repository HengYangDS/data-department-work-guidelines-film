/* Scene 13, sentences 1 to 3: the eight conditions before data enters a lasting work system, shown in waves of three
 * beside the must bar; the label an unmet condition requires, its four words joining on their own; permission for the
 * intended use before it begins, and adoption as observed use. Each sentence is one shot; sub-shots cut on a word of
 * the sentence, and names stay in a window of three with one role colour. */

import { WEIGHT, force, gearMark, later, sealMark, tableMark, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure, text } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, inkFact, inkRecord, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 — the data and the lasting work system; the eight conditions arrive in pairs under their heading and all stay
  // to the sentence's cut, the must bar over them.
  {
    const CONDITIONS = wordLines("scenes.f13.first.01"),
      COND_X = [435, 785, 1135, 1485],
      COND_HEAD_Y = 252,
      COND_Y = [308, 386],
      COND_H = 52,
      DATA = { left: L(520, 580), top: 428, w: 116, h: 218 },
      WAY_Y = 537,
      SYSTEM_X = 1260,
      [data, system, eight, hold] = ats(s, ["data", "system", "eight", "hold"]),
      end = edge(1),
      heading = word("scenes.f13.first.02"),
      draw = (g, keys) => {
        const l = g * alpha(t, data);
        if (keys.includes("data") || keys.includes("system")) {
          tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: l });
          nameText(word("scenes.f11.first.02"), DATA.left + DATA.w / 2, DATA.top + DATA.h + 28, { alpha: l });
        }
        if (keys.includes("system")) {
          const a = g * alpha(t, system);
          link(DATA.left + DATA.w + 8, WAY_Y, SYSTEM_X - 198, WAY_Y, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: system },
          });
          tile(word("scenes.f13.first.03"), SYSTEM_X, WAY_Y, 380, a, {
            edge: P.ink,
          });
        }
      };
    [
      [null, system, ["data"]],
      [system, eight, ["data", "system"]],
    ].forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
    // The pairs arrive on a pace that completes with the sentence's words, and all eight stay to the list's cut.
    const g = shot(t, eight, en ? end : at(s, "labelled"));
    if (g > 0) {
      const step = Math.min(0.5, (end - eight) / 4);
      nameText(heading, 960, COND_HEAD_Y, { alpha: g * alpha(t, eight) });
      force("must", 960 - widest(heading) / 2 - 24, COND_HEAD_Y, 32, g * alpha(t, hold));
      CONDITIONS.forEach((v, k) =>
        tile(
          v,
          COND_X[k % 4],
          COND_Y[Math.floor(k / 4)],
          330,
          g * alpha(t, eight + step * Math.floor(k / 2)),
          { size: NOTE, h: COND_H, set: "conditions" },
        ),
      );
    }
  }

  // S1 — an unmet condition labels the data: exploratory, temporary, limited-use or awaiting verification, and a
  // limited use needs its own evidence and permission. The four labels join in one card and all stay to the cut.
  {
    const LABELS = wordLines("scenes.f13.first.04"),
      DATA = { left: L(520, 580), top: 428, w: 116, h: 218 },
      gap = 38,
      tagTop = DATA.top + DATA.h + 68,
      [any, labelled, exploratory, temporary, limited, awaiting] = ats(s, [
        "any",
        "labelled",
        "exploratory",
        "temporary",
        "limited",
        "awaiting",
      ]),
      own = cue(s, "自己的证据", "its own evidence"),
      pos = [],
      words = [exploratory, temporary, limited, awaiting],
      // The labels card is centred on the frame, so the stage's mass stays on the content centre beside the data mark.
      cardX =
        960 - (LABELS.reduce((w, v) => w + measure(v, NOTE), 0) + gap * (LABELS.length - 1) + 40) / 2;
    {
      let acc = cardX + 20;
      LABELS.forEach((v) => {
        pos.push(acc);
        acc += measure(v, NOTE) + gap;
      });
    }
    const g = shot(t, en ? edge(1) : labelled, edge(2));
    if (g > 0) {
      const l = g * alpha(t, any);
      tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: l });
      nameText(word("scenes.f11.first.02"), DATA.left + DATA.w / 2, DATA.top + DATA.h + 28, { alpha: l });
      const shown = words.filter((w) => t >= w - 0.15).length;
      if (shown > 0) {
        const bx = pos[0] - 20,
          bw = pos[shown - 1] + measure(LABELS[shown - 1], NOTE) + 20 - bx;
        box(bx, tagTop, bw, 52, {
          fill: P.row,
          stroke: P.line,
          width: WEIGHT,
          alpha: g * alpha(t, exploratory),
          radius: 6,
        });
      }
      LABELS.forEach((v, i) =>
        text(v, pos[i], tagTop + 26, NOTE, {
          align: "left",
          alpha: g * alpha(t, words[i]),
          set: "labels",
          whole: v,
        }),
      );
      nameText(word("scenes.f13.first.05"), cardX + 24, tagTop + 92, {
        align: "left",
        alpha: g * alpha(t, own),
        size: NOTE,
        color: P.muted,
      });
    }
  }

  // S2 — permission for the intended use before the use begins, and what deployment and feedback do not authorize;
  // adoption as observed use, not inferred from deployment. The seal, the must bar and the owner's way are the
  // authority; the checks and refusals of the first part are ink, and the refusal of the inference is the rust cross.
  {
    const BEGINS_X = 1000,
      Lx = { left: 360, right: 1480, y: 620 },
      [begins, evidence, ready, obtain, deployment, other, adoption, observed, inferred] = ats(s, [
        "begins",
        "production-evidence",
        "ready",
        "obtain",
        "deployment",
        "other-use",
        "adoption",
        "observed",
        "inferred",
      ]),
      ADOPT = { x: L(940, 952), y: 400, w: 280 },
      LOWER = 640,
      OBSERVED_X = L(1140, 1152),
      DEPLOY_X = L(740, 752),
      gx = 1240,
      gy = 360,
      lineKeys = ["B", "PE", "P", "DF", "OU"],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (keys.some((k) => lineKeys.includes(k))) {
          line(Lx.left, Lx.y, Lx.right, Lx.y, {
            color: P.line,
            width: WEIGHT,
            alpha: g * alpha(t, Math.min(begins, obtain)),
          });
        }
        if (has("B")) {
          const a = g * alpha(t, begins);
          line(BEGINS_X, Lx.y - 20, BEGINS_X, Lx.y + 20, { color: P.ink, width: WEIGHT, alpha: a });
          nameText(word("scenes.f13.first.06"), BEGINS_X, Lx.y + 52, { alpha: a });
        }
        if (has("PE")) {
          const a = g * alpha(t, evidence);
          inkRecord(832, 270, 96, 120, { alpha: a });
          nameText(word("scenes.f13.first.07"), 880, 430, { alpha: a });
          check(968, 316, 30, {
            color: P.ink,
            alpha: g * alpha(t, ready),
            draw: { t, at: ready },
            width: WEIGHT,
          });
        }
        if (has("P")) {
          const a = g * alpha(t, obtain),
            permit = word("scenes.f11.first.16");
          sealMark(680, 500, 32, { alpha: a });
          link(680, 534, 680, Lx.y - 8, {
            color: P.authority,
            width: WEIGHT,
            alpha: a,
            draw: { t, at: obtain },
          });
          force("must", 730, 500, 36, a);
          nameText(permit, 754, 500, { align: "left", alpha: a });
        }
        if (has("DF")) {
          const a = g * alpha(t, deployment);
          gearMark(gx, gy, 26, { alpha: a });
          nameText(word("scenes.f13.first.08"), gx, 430, { alpha: a });
        }
        if (has("OU")) {
          const a = g * alpha(t, other);
          link(gx + 40, gy, gx + 146, gy, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: other },
          });
          cross(gx + 93, gy, 26, {
            color: P.ink,
            alpha: g * later(t, other, 0.4),
            width: WEIGHT,
          });
          tile(word("scenes.f13.first.09"), gx + 230, gy, 160, a, { edge: P.line });
        }
        if (has("Ad")) {
          const a = g * alpha(t, adoption);
          tile(word("scenes.f13.first.10"), ADOPT.x, ADOPT.y, ADOPT.w, a, { edge: P.ink });
        }
        if (has("Ob")) {
          const a = g * alpha(t, observed);
          link(ADOPT.x + ADOPT.w / 2 + 6, ADOPT.y, OBSERVED_X, LOWER - 34, {
            route: "hv",
            width: WEIGHT,
            alpha: a,
            draw: { t, at: observed },
          });
          inkFact(OBSERVED_X, LOWER, { alpha: a });
          nameText(word("scenes.f13.first.11"), OBSERVED_X, LOWER + 64, { alpha: a });
        }
        if (has("Inf")) {
          const a = g * alpha(t, inferred);
          gearMark(DEPLOY_X, LOWER, 22, { alpha: a });
          link(DEPLOY_X, LOWER - 32, ADOPT.x - ADOPT.w / 2 - 8, ADOPT.y, {
            route: "vh",
            width: WEIGHT,
            alpha: a,
            draw: { t, at: inferred },
          });
          cross(DEPLOY_X, (LOWER - 32 + ADOPT.y) / 2 + 10, 26, {
            alpha: g * later(t, inferred, 0.4),
            width: WEIGHT,
          });
          nameText(word("scenes.f13.first.12"), DEPLOY_X, LOWER + 64, { alpha: a });
        }
      },
      shots = en
        ? [
            [edge(2), begins, ["P"]],
            [begins, evidence, ["P", "B"]],
            [evidence, deployment, ["P", "B", "PE"]],
            [deployment, other, ["B", "PE", "DF"]],
            [other, adoption, ["PE", "DF", "OU"]],
            [adoption, observed, ["Ad"]],
            [observed, inferred, ["Ad", "Ob"]],
            [inferred, edge(3), ["Ad", "Ob", "Inf"]],
          ]
        : [
            [edge(2), evidence, ["B"]],
            [evidence, obtain, ["B", "PE"]],
            [obtain, deployment, ["B", "PE", "P"]],
            [deployment, other, ["PE", "P", "DF"]],
            [other, adoption, ["P", "DF", "OU"]],
            [adoption, observed, ["Ad"]],
            [observed, inferred, ["Ad", "Ob"]],
            [inferred, edge(3), ["Ad", "Ob", "Inf"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
