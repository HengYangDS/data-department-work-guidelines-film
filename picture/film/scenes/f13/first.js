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
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, inkFact, inkRecord, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 — the data and the lasting work system; the eight conditions named under their heading in three waves of
  // three, the must bar over them.
  {
    const CONDITIONS = L(
        [
          "含义可解释",
          "来源可追溯",
          "时间可识别",
          "过程可复现",
          "质量可核验",
          "运行可观测",
          "负责人明确",
          "用途有边界",
        ],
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
      ),
      COND_X = [435, 785, 1135, 1485],
      COND_HEAD_Y = 252,
      COND_Y = [308, 386],
      COND_H = 52,
      DATA = { left: L(520, 580), top: 428, w: 116, h: 218 },
      WAY_Y = 537,
      SYSTEM_X = 1260,
      [data, system, eight, hold] = ats(s, ["data", "system", "eight", "hold"]),
      end = edge(1),
      span = end - eight,
      heading = L("八项条件", "All eight conditions"),
      draw = (g, keys, from) => {
        const row = g * alpha(t, from),
          l = g * alpha(t, data);
        if (keys.includes("data") || keys.includes("system")) {
          tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: l });
          nameText(L("数据", "Data"), DATA.left + DATA.w / 2, DATA.top + DATA.h + 28, { alpha: l });
        }
        if (keys.includes("system")) {
          const a = g * alpha(t, system);
          link(DATA.left + DATA.w + 8, WAY_Y, SYSTEM_X - 198, WAY_Y, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: system },
          });
          tile(L("长期使用的工作体系", "A lasting work system"), SYSTEM_X, WAY_Y, 380, a, {
            edge: P.ink,
          });
        }
        if (keys.some((k) => typeof k === "number")) {
          const h = g * alpha(t, eight);
          nameText(heading, 960, COND_HEAD_Y, { alpha: h });
          force("must", 960 - widest(heading) / 2 - 24, COND_HEAD_Y, 32, g * alpha(t, hold));
          keys.forEach((k) => {
            if (typeof k !== "number") return;
            tile(CONDITIONS[k], COND_X[k % 4], COND_Y[Math.floor(k / 4)], 330, row, {
              size: NOTE,
              h: COND_H,
            });
          });
        }
      };
    [
      [null, system, ["data"]],
      [system, eight, ["data", "system"]],
      ...[0, 1, 2, 3].map((k) => [
        eight + (span * k) / 4,
        k < 3 ? eight + (span * (k + 1)) / 4 : en ? end : at(s, "labelled"),
        [2 * k, 2 * k + 1],
      ]),
    ].forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys, from ?? eight);
    });
  }

  // S1 — an unmet condition labels the data: exploratory, temporary, limited-use or awaiting verification, and a
  // limited use needs its own evidence and permission. Names stand in a moving window of three.
  {
    const LABELS = L(
        ["探索性的", "临时的", "限定用途的", "有待核验"],
        ["Exploratory", "Temporary", "Limited-use", "Awaiting verification"],
      ),
      DATA = { left: L(520, 580), top: 428, w: 116, h: 218 },
      gap = 38,
      width = LABELS.reduce((w, v) => w + measure(v, NOTE), 0) + gap * (LABELS.length - 1),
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
      tagAt = words[0];
    {
      let acc = DATA.left;
      LABELS.forEach((v, i) => {
        pos.push(acc);
        acc += measure(v, NOTE) + gap;
      });
    }
    const draw = (g, keys, from) => {
        if (keys.includes("data")) {
          const l = g * alpha(t, any);
          tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: l });
          nameText(L("数据", "Data"), DATA.left + DATA.w / 2, DATA.top + DATA.h + 28, { alpha: l });
        }
        const idx = keys.filter((k) => typeof k === "number");
        if (idx.length) {
          const tag = g * alpha(t, Math.max(tagAt, from)),
            bx = pos[idx[0]] - 20,
            bw = pos[idx.at(-1)] + measure(LABELS[idx.at(-1)], NOTE) + 20 - bx;
          box(bx, tagTop, bw, 52, {
            fill: P.row,
            stroke: P.line,
            width: WEIGHT,
            alpha: tag,
            radius: 6,
          });
          LABELS.forEach((v, i) => {
            text(v, pos[i], tagTop + 26, NOTE, {
              align: "left",
              alpha: keys.includes(i) ? g * alpha(t, words[i]) : 0,
              whole: v,
            });
          });
        }
        if (keys.includes("own"))
          nameText(L("自己的证据和权限", "Its own evidence and permission"), DATA.left + 24, tagTop + 92, {
            align: "left",
            alpha: g * alpha(t, own),
            size: NOTE,
            color: P.muted,
          });
      };
    [
      [en ? edge(1) : labelled, tagAt, ["data"]],
      [exploratory, temporary, ["data", 0]],
      [temporary, limited, ["data", 0, 1]],
      [limited, awaiting, [0, 1, 2]],
      [awaiting, own, [1, 2, 3]],
      [own, edge(2), [2, 3, "own"]],
    ].forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys, from);
    });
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
          nameText(L("用途开始", "The use begins"), BEGINS_X, Lx.y + 52, { alpha: a });
        }
        if (has("PE")) {
          const a = g * alpha(t, evidence);
          inkRecord(832, 270, 96, 120, { alpha: a });
          nameText(L("生产证据", "Production evidence"), 880, 430, { alpha: a });
          check(968, 316, 30, {
            color: P.ink,
            alpha: g * alpha(t, ready),
            draw: { t, at: ready },
            width: WEIGHT,
          });
        }
        if (has("P")) {
          const a = g * alpha(t, obtain),
            permit = L("这项用途的权限", "Permission for the intended use");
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
          nameText(L("部署和反馈", "Deployment and feedback"), gx, 430, { alpha: a });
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
          tile(L("别的用途", "Other use"), gx + 230, gy, 160, a, { edge: P.line });
        }
        if (has("Ad")) {
          const a = g * alpha(t, adoption);
          tile(L("采用", "Adoption"), ADOPT.x, ADOPT.y, ADOPT.w, a, { edge: P.ink });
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
          nameText(L("观察到的使用", "Observed use"), OBSERVED_X, LOWER + 64, { alpha: a });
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
          nameText(L("从部署推断", "Inferred from deployment"), DEPLOY_X, LOWER + 64, { alpha: a });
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
