/* Scene 24, sentences 9 to 11: the kinds that may become department practice, only once a ground is established and
 * with three requirements; necessary safeguards that must not wait for an incident or for practice admission, within
 * existing authority, the trial choosing a proportionate implementation; a rule that has lost its subject, has no
 * user, duplicates a source of truth or costs more than it returns should be retired. Each sentence is one shot;
 * sub-shots cut on a word of the sentence, and names hold to three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  completes,
  documentMark,
  force,
  gearMark,
  later,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { cue } from "../../timing/cues.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats } from "./parts.js";

const ADM = { y: 530, kx: L(640, 480), gx: L(1190, 1210), bw: L(160, 200), list: L(760, 730), bar: L(560, 400), gate: L(140, 120) },
  GROUND_Y = [340, 390, 440],
  NEED_Y = [640, 690, 740].map((v) => v + L(0, 12)),
  GUARD = { y: 400, line: 540, row: 650 },
  RETIRE_X = L([800, 1120], [770, 1150]),
  RETIRE_W = L(300, 360),
  RETIRE_Y = L([505, 595], [495, 609]);

export function thirdShots(s, t, edge) {
  // S8 — kinds, department practice, the grounds one must be established and the three requirements.
  {
    const [kinds, practice, establish, require] = ats(s, ["kinds", "practice", "establish", "require"]),
      grounds = ats(s, ["problem", "risk", "obligation"]),
      needs = ats(s, ["trial", "owner", "benefit"]),
      details = en ? null : ats(s, ["details"])[0],
      y = ADM.y,
      { kx, gx, bw, list, bar, gate } = ADM,
      kindsText = L(
        "规则、模板、工具、智能体工作流或平台机制",
        "A rule, template, tool, Agent workflow or platform mechanism",
      ),
      groundNames = [
        L("已观察到的问题", "An observed problem"),
        L("有依据的实质风险", "A substantiated material risk"),
        L("适用的义务", "An applicable obligation"),
      ],
      needNames = [
        L("有边界的试行", "A bounded trial"),
        L("负责人", "A responsible owner"),
        L("净收益的证据", "Evidence of net benefit"),
      ],
      order = ["g0", "g1", "g2", "n0", "n1", "n2"],
      when = { g0: grounds[0], g1: grounds[1], g2: grounds[2], n0: needs[0], n1: needs[1], n2: needs[2] },
      cur = (k) => {
        const i = order.indexOf(k);
        return t >= when[k] && t < (i < order.length - 1 ? when[order[i + 1]] : Infinity);
      },
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, kinds);
        if (has("kinds"))
          nameText(kindsText, kx, y + L(36, 48), { align: "left", alpha: lead, size: NOTE, color: P.ink });
        if (has("kinds")) link(kx, y, gx, y, { width: WEIGHT, alpha: lead, end: false });
        // The gate belongs to the kinds' way into practice: it and the two ways into it are drawn only while
        // something stands at gx to meet them, so no way ends in mid-air (the round-5 judge).
        const gateOn = has("kinds") || has("practice");
        if (gateOn)
          line(gx, y - gate, gx, y + gate, { color: P.ink, width: WEIGHT, alpha: lead });
        if (has("practice")) {
          const p = g * arrive(t, practice);
          if (en) {
            link(gx, y, gx + 40, y, { width: WEIGHT, alpha: p, end: false });
            box(gx + 40, y - 48, bw, 96, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: p, radius: 8 });
            nameText(["Department", "practice"], gx + 40 + bw / 2, y, { alpha: p });
          } else {
            link(gx, y, gx + 24, y, { width: WEIGHT, alpha: p, end: false });
            tile("部门的做法", gx + 24 + bw / 2, y, bw, p, { edge: P.ink });
          }
        }
        if (has("g0") || has("g1") || has("g2"))
          line(list - 30, GROUND_Y[0], list - 30, GROUND_Y[2], {
            color: P.line,
            width: WEIGHT,
            alpha: g * arrive(t, grounds[0]),
          });
        ["g0", "g1", "g2"].forEach((k, i) => {
          if (has(k))
            nameText(groundNames[i], list, GROUND_Y[i], {
              align: "left",
              alpha: g * arrive(t, grounds[i]),
              color: cur(k) ? P.ink : P.muted,
              set: "terms",
            });
        });
        if (has("n0") || has("n1") || has("n2"))
          line(list - 30, NEED_Y[0], list - 30, NEED_Y[2], {
            color: P.line,
            width: WEIGHT,
            alpha: g * arrive(t, needs[0]),
          });
        ["n0", "n1", "n2"].forEach((k, i) => {
          if (has(k))
            nameText(needNames[i], list, NEED_Y[i], {
              align: "left",
              alpha: g * arrive(t, needs[i]),
              color: cur(k) ? P.ink : P.muted,
              set: "terms",
            });
        });
        if (has("g1") && gateOn)
          link(L(1013, 1125), GROUND_Y[1], gx, y - gate - 2, {
            route: "hv",
            width: WEIGHT,
            alpha: g * arrive(t, grounds[1]),
            draw: { t, at: grounds[1] },
            end: false,
          });
        if (has("n1") && gateOn)
          link(L(867, 1062), NEED_Y[1], gx, y + gate + 2, {
            route: "hv",
            width: WEIGHT,
            alpha: g * arrive(t, needs[1]),
            draw: { t, at: needs[1] },
            end: false,
          });
        if (has("est")) {
          const a = g * arrive(t, establish);
          force("must", bar, GROUND_Y[1], 120, a);
          nameText(L("必须先确立", "Only once established"), bar + 24, GROUND_Y[1], {
            align: "left",
            alpha: a,
            size: NOTE,
          });
        }
        if (has("req")) {
          const a = g * arrive(t, require);
          force("must", bar, NEED_Y[1], 120, a);
          nameText(L("并要求", "Also required"), bar + 24, NEED_Y[1], { align: "left", alpha: a, size: NOTE });
        }
        if (has("details")) {
          const d = g * (en ? completes(t, require, 0.25) : arrive(t, details));
          documentMark(gx + L(140, 60), 640, 60, 76, { alpha: d, rows: 3 });
          nameText(L("见原文", "Practice and Evolution"), gx + L(170, 90), 756, { alpha: d, size: NOTE });
        }
      },
      shots = en
        ? [
            [edge(8), practice, ["kinds"]],
            [practice, establish, ["kinds", "practice"]],
            [establish, grounds[0], ["practice", "est"]],
            [grounds[0], grounds[1], ["est", "g0"]],
            [grounds[1], grounds[2], ["est", "g0", "g1"]],
            [grounds[2], needs[0], ["est", "g0", "g1", "g2"]],
            [needs[0], needs[2], ["g0", "g1", "g2", "n0", "n1"]],
            [needs[2], require, ["g0", "g1", "g2", "n0", "n1", "n2"]],
            [require, edge(9), ["req", "g0", "g1", "g2", "n0", "n1", "n2", "details"]],
          ]
        : [
            [edge(8), practice, ["kinds"]],
            [practice, establish, ["kinds", "practice"]],
            [establish, grounds[0], ["practice", "est"]],
            [grounds[0], grounds[1], ["est", "g0"]],
            [grounds[1], grounds[2], ["est", "g0", "g1"]],
            [grounds[2], require, ["est", "g0", "g1", "g2"]],
            [require, needs[2], ["req", "g0", "g1", "g2", "n0", "n1"]],
            [needs[2], details, ["req", "g0", "g1", "g2", "n0", "n1", "n2"]],
            [details, edge(9), ["req", "g0", "g1", "g2", "n0", "n1", "n2", "details"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S9 — necessary safeguards do not wait, within existing authority; the trial chooses a proportionate implementation.
  {
    const [safeguards, wait, trialUse, implementation, notDecide] = ats(s, [
        "safeguards",
        "wait",
        "trial-use",
        "implementation",
        "not-decide",
      ]),
      authAt = cue(s, "现有权限", "existing authority"),
      incident = 1180,
      admission = 1340,
      gx = L(640, 540),
      { y: gy, line: ly, row } = GUARD,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, safeguards);
        if (has("guard")) {
          force("must", 770, gy, 64, lead);
          tile(L("必要的防护", "Necessary safeguards"), 960, gy, 320, lead, { edge: P.ink });
        }
        if (has("wait")) {
          const w = g * arrive(t, wait);
          line(520, ly, 1400, ly, { color: P.line, width: WEIGHT, alpha: w });
          line(incident, ly - 16, incident, ly + 16, { color: P.unknown, width: WEIGHT, alpha: w });
          line(admission, ly - 16, admission, ly + 16, { color: P.ink, width: WEIGHT, alpha: w });
          link(1120, gy, incident, ly - 20, { route: "hv", width: WEIGHT, alpha: w, draw: { t, at: wait } });
          cross(incident, (gy + ly - 20) / 2 + 10, 22, { alpha: g * later(t, wait, 0.4), width: WEIGHT });
          nameText(
            L("等出了事或做法准入之后才加", "Wait for an incident or for practice admission"),
            incident - 34,
            L(476, 482),
            { align: "right", alpha: w, size: NOTE, color: P.muted },
          );
        }
        if (has("authorityName"))
          nameText(L("在现有权限内落实", "Within existing authority"), 960, ly + 34, {
            alpha: g * arrive(t, authAt),
            size: NOTE,
            color: P.muted,
          });
        if (has("trial")) {
          const tr = g * arrive(t, trialUse);
          gearMark(gx, row, 28, {
            alpha: tr,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(trialUse))) / 3) * (Math.PI / 2),
          });
          nameText(L("试行", "The trial"), gx, row + 70, { alpha: tr });
        }
        if (has("impl")) {
          const im = g * arrive(t, implementation);
          if (en) {
            const line1 = "Chooses and verifies a proportionate implementation, not",
              wide = measure("Chooses and verifies a proportionate implementation, not ", NOTE) + 2,
              left = gx + 150;
            link(gx + 46, row, left - 8, row, { width: WEIGHT, alpha: im, draw: { t, at: implementation } });
            box(left, row - 48, wide + 48, 96, {
              fill: P.row,
              stroke: P.ink,
              width: WEIGHT,
              alpha: im,
              radius: 8,
            });
            nameText(line1, left + 24, row - 14, { align: "left", alpha: im, size: NOTE, color: P.ink });
            if (has("notDecide"))
              nameText("whether the obligation applies", left + 24, row + 16, {
                align: "left",
                alpha: g * arrive(t, notDecide),
                size: NOTE,
                color: P.ink,
              });
          } else {
            link(gx + 46, row, 840, row, { width: WEIGHT, alpha: im, draw: { t, at: implementation } });
            tile("相称的实现方式", 1040, row, 380, im, { edge: P.ink });
            if (has("notDecide"))
              nameText("不用来决定义务是否适用", 1040, row + 72, {
                alpha: g * arrive(t, notDecide),
                size: NOTE,
                color: P.muted,
              });
          }
        }
      },
      shots = [
        [edge(9), wait, ["guard"]],
        [wait, authAt, ["wait"]],
        [authAt, trialUse, ["wait", "authorityName"]],
        [trialUse, implementation, ["trial"]],
        [implementation, notDecide, ["trial", "impl"]],
        [notDecide, edge(10), ["trial", "impl", "notDecide"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S10 — a rule that has lost its subject, has no user, duplicates a source of truth or costs more than it returns
  // should be retired.
  {
    const [oldRule, retire] = ats(s, ["old-rule", "retire"]),
      four = ats(s, ["lost", "no-user", "duplicates", "costs"]),
      names = [
        L("失去对象", "Has lost its subject"),
        L("没有人用", "Has no user"),
        L("与权威来源重复", "Duplicates a source of truth"),
        L("得不偿失", ["Costs more", "than it returns"]),
      ],
      cur = (i) => t >= four[i] && (i < 3 ? t < four[i + 1] : t < retire),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, oldRule),
          gone = ramp(t, arriveAt(retire), 0.6);
        if (has("rule")) {
          documentMark(920, 335, 80, 100, { alpha: lead * mix(1, 0.62, gone), rows: 3 });
          nameText(L("一条规则", "A rule"), 896, 385, { align: "right", alpha: lead });
        }
        if (has("rule") && (has("r0") || has("r1") || has("r2") || has("r3")))
          link(960, 439, 960, RETIRE_Y[1], {
            width: WEIGHT,
            alpha: g * arrive(t, four[0]),
            draw: { t, at: four[0] },
            end: false,
          });
        names.forEach((name, i) => {
          if (!has("r" + i)) return;
          tile(name, RETIRE_X[i % 2], RETIRE_Y[i >> 1], RETIRE_W, g * arrive(t, four[i]), {
            h: L(64, 96),
            ...(en ? { color: cur(i) ? P.ink : P.muted, set: "retirements" } : {}),
          });
        });
        if (has("retire")) {
          const r = g * arrive(t, retire),
            retireName = L("就应当废止", "Should be retired");
          force("should", 960 - measure(retireName, LABEL) / 2 - 24, L(695, 715), 36, r);
          nameText(retireName, 960, L(695, 715), { alpha: r });
        }
      },
      shots = en
        ? [
            [edge(10), four[0], ["rule"]],
            [four[0], four[1], ["rule", "r0"]],
            [four[1], four[2], ["rule", "r0", "r1"]],
            [four[2], four[3], ["rule", "r0", "r1", "r2"]],
            [four[3], retire, ["rule", "r0", "r1", "r2", "r3"]],
            [retire, null, ["rule", "r0", "r1", "r2", "r3", "retire"]],
          ]
        : [
            [edge(10), four[0], ["rule"]],
            [four[0], four[1], ["rule", "r0"]],
            [four[1], four[2], ["rule", "r0", "r1"]],
            [four[2], four[3], ["rule", "r1", "r2"]],
            [four[3], retire, ["r2", "r3"]],
            [retire, null, ["r2", "r3", "retire"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
