/* Scene 24, sentences 1 to 4: before complete is said, the three kinds of work leave a test, a monitor, a rule and a
 * recovery path in the existing system of responsibility; the rerun passes the agreed checks, recorded with subject,
 * version, environment and covered dates; complete may be said only when every condition holds; the last three
 * conditions, with the qualifier where human acceptance is required; a nearby state or a planned check satisfies
 * none of them. Each sentence is one shot; sub-shots cut on a word of the sentence, and names hold to three rows with
 * one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  documentMark,
  extensionTag,
  force,
  gearMark,
  recordMark,
  refusedName,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check } from "../../drawing/symbols.js";
import { line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { partTimes } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats } from "./parts.js";

const KIND = { x: [700, 1220, 960], y: [320, 320, 430], w: 300, h: 80 },
  ITEM_X = [690, 870, 1050, 1230],
  ITEM_Y = 560,
  FIELD_Y = [620, 660, 700, 740],
  COND_Y = [338, 404, 470, 536, 602, 708],
  COND = { x0: L(690, 590), w: L(612, 824) },
  RULE_GAP = 64,
  OPENING = [
    L("交付物在约定的位置", "The deliverable is at the agreed location"),
    L("每项完成标准都满足", "Every completion criterion is met"),
    L("与说法相符的当前核验已经运行并通过", "Current verification matching the claim has run and passed"),
  ];

export function firstShots(s, t, edge) {
  // S0 — the kinds, 完成 before which the four things stay in the existing system of responsibility.
  {
    const [standard, high, repeated, beforeComplete, mustLeave, system, test, monitor, ruleAsset, recovery] = ats(s, [
        "standard",
        "high",
        "repeated",
        "before-complete",
        "must-leave",
        "system",
        "test",
        "monitor",
        "rule-asset",
        "recovery",
      ]),
      gy = KIND.y[2] + KIND.h / 2 + 24,
      ty = 770,
      kindNames = [L("标准档", "Standard"), L("高风险档", "High-risk"), L("反复出现的工作", "Repeated work")],
      itemNames = [L("测试", "Test"), L("监控", "Monitor"), L("规则", "Rule"), L("恢复路径", "Recovery path")],
      homeName = L("现有的责任体系", ["The existing system", "of responsibility"]),
      sw = Math.max(...[homeName].flat().map((v) => measure(v, LABEL))),
      hy = ITEM_Y + L(136, 150),
      itemTimes = [test, monitor, ruleAsset, recovery],
      cur = (i) => t >= itemTimes[i] && t < (itemTimes[i + 1] ?? Infinity),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        [standard, high, repeated].forEach((when, i) => {
          if (!has("k" + i)) return;
          const a = g * arrive(t, when);
          tile(kindNames[i], KIND.x[i], KIND.y[i], KIND.w, a, { h: KIND.h });
          line(KIND.x[i], KIND.y[i] + KIND.h / 2, KIND.x[i], gy, { color: P.line, width: WEIGHT, alpha: a });
        });
        if (has("flow")) {
          const a = g * arrive(t, repeated),
            m = g * arrive(t, mustLeave);
          line(KIND.x[0], gy, KIND.x[1], gy, { color: P.line, width: WEIGHT, alpha: a });
          link(960, gy, 960, ITEM_Y - 24, { width: WEIGHT, alpha: m, draw: { t, at: mustLeave }, end: false });
        }
        if (has("i0")) {
          const a = g * arrive(t, test);
          check(ITEM_X[0], ITEM_Y, 30, { alpha: a, draw: { t, at: test }, width: WEIGHT });
          nameText(itemNames[0], ITEM_X[0], ITEM_Y + 60, {
            alpha: a,
            size: NOTE,
            color: cur(0) ? P.ink : P.muted,
            set: "items",
          });
        }
        if (has("i1")) {
          const a = g * arrive(t, monitor);
          gearMark(ITEM_X[1], ITEM_Y, 20, {
            alpha: a,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(monitor))) / 3) * (Math.PI / 2),
          });
          nameText(itemNames[1], ITEM_X[1], ITEM_Y + 60, {
            alpha: a,
            size: NOTE,
            color: cur(1) ? P.ink : P.muted,
            set: "items",
          });
        }
        if (has("i2")) {
          const a = g * arrive(t, ruleAsset);
          documentMark(ITEM_X[2] - 22, ITEM_Y - 28, 44, 56, { alpha: a, rows: 2 });
          nameText(itemNames[2], ITEM_X[2], ITEM_Y + 60, {
            alpha: a,
            size: NOTE,
            color: cur(2) ? P.ink : P.muted,
            set: "items",
          });
        }
        if (has("i3")) {
          const a = g * arrive(t, recovery);
          link(ITEM_X[3] - 36, ITEM_Y - 16, ITEM_X[3] + 36, ITEM_Y + 20, {
            route: "hv",
            width: WEIGHT,
            alpha: a,
            draw: { t, at: recovery },
          });
          nameText(itemNames[3], ITEM_X[3], ITEM_Y + 60, {
            alpha: a,
            size: NOTE,
            color: cur(3) ? P.ink : P.muted,
            set: "items",
          });
        }
        if (has("c0")) {
          const a = g * arrive(t, beforeComplete);
          line(300, ty, 1620, ty, { color: P.line, width: WEIGHT, alpha: a });
          line(1480, ty - 16, 1480, ty + 16, { color: P.ink, width: WEIGHT, alpha: a });
          nameText(L("完成", "Complete"), 1480, ty + 46, { alpha: a });
        }
        if (has("sys")) {
          const a = g * arrive(t, system);
          line(ITEM_X[0] - 40, ITEM_Y + 102, ITEM_X[3] + 40, ITEM_Y + 102, {
            color: P.line,
            width: WEIGHT,
            alpha: a,
          });
          force("must", 960 - sw / 2 - 24, hy, L(36, 64), a);
          nameText(homeName, 960, hy, { alpha: a });
          link(ITEM_X[3] + 40, ITEM_Y + 102, 1360, ty - 8, {
            route: "hv",
            width: WEIGHT,
            alpha: a,
            draw: { t, at: system },
          });
        }
      },
      shots = en
        ? [
            [edge(0), high, ["k0"]],
            [high, repeated, ["k0", "k1"]],
            [repeated, beforeComplete, ["k0", "k1", "k2", "flow"]],
            [beforeComplete, test, ["c0"]],
            [test, monitor, ["i0"]],
            [monitor, ruleAsset, ["i0", "i1"]],
            [ruleAsset, recovery, ["i0", "i1", "i2"]],
            [recovery, mustLeave, ["i0", "i1", "i2", "i3"]],
            [mustLeave, system, ["i0", "i1", "i2", "i3"]],
            [system, edge(1), ["i0", "i1", "i2", "i3", "sys"]],
          ]
        : [
            [edge(0), high, ["k0"]],
            [high, repeated, ["k0", "k1"]],
            [repeated, beforeComplete, ["k0", "k1", "k2", "flow"]],
            [beforeComplete, mustLeave, ["c0"]],
            [mustLeave, test, ["k0", "k1", "k2", "flow"]],
            [test, monitor, ["i0"]],
            [monitor, ruleAsset, ["i0", "i1"]],
            [ruleAsset, system, ["i0", "i1", "i2", "i3"]],
            [system, edge(1), ["i0", "i1", "i2", "i3", "sys"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the rerun passes the agreed checks, recorded with subject, version, environment and covered dates.
  {
    const [rerun, passes, recorded] = ats(s, ["rerun", "passes", "record"]),
      fields = ats(s, ["subject", "version", "environment", "dates"]),
      fieldNames = [L("对象", "Subject"), L("版本", "Version"), L("环境", "Environment"), L("覆盖的日期", "Covered dates")],
      cx = 560,
      pAt = Math.max(rerun, passes - 1.4),
      cur = (i) => t >= fields[i] && t < (fields[i + 1] ?? Infinity),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, rerun),
          ok = g * arrive(t, pAt);
        illustrative(lead);
        if (has("card")) {
          backtestCard(cx, 340, 520, 240, { alpha: lead, name: 0, rise: 150 });
          nameText(L("重新运行的回测", "The rerun"), cx + 260, FIELD_Y[0], { alpha: lead });
        }
        if (has("checks")) {
          [1130, 1180, 1230].forEach((x, i) =>
            check(x, 410, 30, { alpha: ok, draw: { t, at: pAt + 0.15 * i }, width: WEIGHT }),
          );
          nameText(L("通过了约定的检查", "Passes the agreed checks"), 1110, 470, {
            align: "left",
            alpha: ok,
            size: NOTE,
          });
          link(1140, 500, 1140, 552, { width: WEIGHT, alpha: ok, draw: { t, at: pAt } });
        }
        if (has("f0") || has("f1") || has("f2") || has("f3") || has("recorded")) {
          const r = g * arrive(t, fields[0]);
          recordMark(1110, 560, 120, 210, { alpha: r, rows: 0 });
          extensionTag(L(1310, 1322), 532, r);
        }
        ["f0", "f1", "f2", "f3"].forEach((k, i) => {
          if (!has(k)) return;
          const a = g * arrive(t, fields[i]);
          line(1130, FIELD_Y[i], 1210, FIELD_Y[i], { color: P.evidence, width: WEIGHT, alpha: a });
          nameText(fieldNames[i], 1086, FIELD_Y[i], {
            align: "right",
            alpha: a,
            color: cur(i) ? P.ink : P.muted,
            set: "fields",
          });
        });
        if (has("recorded"))
          nameText(L("都有记录", "Recorded"), 1170, 802, { alpha: g * arrive(t, recorded), color: P.evidence });
      },
      // The rerun's card and its name stand through the sentence; the checks leave as the record's rows begin.
      shots = [
        [edge(1), passes, ["card"]],
        [passes, fields[0], ["card", "checks"]],
        [fields[0], fields[1], ["card", "f0"]],
        [fields[1], fields[2], ["card", "f0", "f1"]],
        [fields[2], fields[3], ["card", "f0", "f1", "f2"]],
        [fields[3], recorded, ["card", "f0", "f1", "f2", "f3"]],
        [recorded, edge(2), ["card", "f0", "f1", "f2", "f3", "recorded"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — complete may be said only when every condition holds: the heading and its must bar, then the first three
  // conditions.
  {
    const [complete, allHold] = ats(s, ["complete", "all-hold"]),
      conds = ats(s, ["deliverable", "criteria", "verified", "recorded", "lifecycle", "human-accepted"]),
      head = L("完成", "Complete"),
      holds = L("条件必须全部成立", "Every condition holds"),
      headW = measure(head, LABEL),
      x0 = COND.x0,
      w = COND.w,
      hx = x0 + (w - headW - RULE_GAP - measure(holds, LABEL)) / 2,
      holdX = hx + headW + RULE_GAP,
      names = OPENING,
      cur = (i) => t >= conds[i] && t < conds[i + 1],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, complete);
        line(x0, 304, x0, 740, { color: P.line, width: WEIGHT, alpha: lead });
        line(x0, 304, x0 + w, 304, { color: P.line, width: WEIGHT, alpha: lead });
        if (has("head")) nameText(head, hx, 272, { align: "left", alpha: g * arrive(t, complete) });
        if (has("rule")) {
          const j = g * arrive(t, allHold);
          force("must", holdX - 24, 272, 36, j);
          nameText(holds, holdX, 272, { align: "left", alpha: j });
        }
        [0, 1, 2].forEach((i) => {
          if (!has("c" + i)) return;
          check(x0 + 30, COND_Y[i], 26, { alpha: g * arrive(t, conds[i]), draw: { t, at: conds[i] }, width: WEIGHT });
          nameText(names[i], x0 + 70, COND_Y[i], {
            align: "left",
            alpha: g * arrive(t, conds[i]),
            size: NOTE,
            color: cur(i) ? P.ink : P.muted,
            set: "conditions",
          });
        });
      },
      shots = [
        [edge(2), allHold, ["head"]],
        [allHold, conds[0], ["head", "rule"]],
        [conds[0], conds[1], ["head", "c0"]],
        [conds[1], conds[2], ["head", "c0", "c1"]],
        [conds[2], edge(3), ["head", "c0", "c1", "c2"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S3 — the fourth, fifth and sixth conditions, the qualifier where human acceptance is required.
  {
    const [recorded, lifecycle, humanAccepted] = ats(s, ["recorded", "lifecycle", "human-accepted"]),
      conds = ats(s, ["deliverable", "criteria", "verified", "recorded", "lifecycle", "human-accepted"]),
      parts = en
        ? ["Risks, ", "limits, ", "uncovered cases ", "and follow-up ownership ", "are recorded"]
        : ["风险、", "限度、", "未覆盖的情况", "和后续负责人", "都已记录"],
      p = partTimes(s, "recorded", parts),
      c4 = en
        ? "Risks, limits, uncovered cases and follow-up ownership are recorded"
        : "风险、限度、未覆盖的情况和后续负责人都已记录",
      qAt = cue(s, "需要人验收时", "where human acceptance is required"),
      x0 = COND.x0,
      w = COND.w,
      ink = (from, to) => (t >= from && t < to ? P.ink : P.muted),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, recorded);
        line(x0, 304, x0, 740, { color: P.line, width: WEIGHT, alpha: lead });
        line(x0, 304, x0 + w, 304, { color: P.line, width: WEIGHT, alpha: lead });
        // The first three conditions of 24.3.1 stand on through 24.4.1 so the six rows of the bracket fill together.
        if (en)
          [0, 1, 2].forEach((i) => {
            if (!has("c" + i)) return;
            check(x0 + 30, COND_Y[i], 26, {
              alpha: g * arrive(t, conds[i]),
              draw: { t, at: conds[i] },
              width: WEIGHT,
            });
            nameText(OPENING[i], x0 + 70, COND_Y[i], {
              align: "left",
              alpha: g * arrive(t, conds[i]),
              size: NOTE,
              color: i === 2 && t < conds[3] ? P.ink : P.muted,
              set: "conditions",
            });
          });
        if (has("c4"))
          nameText(c4, x0 + 70, COND_Y[3], {
            align: "left",
            alpha: g * arrive(t, p[0]),
            size: NOTE,
            color: ink(p[0], lifecycle),
            set: en ? "conditions" : "closing",
          });
        if (has("c5"))
          nameText(L("达到了约定的生命周期状态", "The agreed lifecycle state is reached"), x0 + 70, COND_Y[4], {
            align: "left",
            alpha: g * arrive(t, lifecycle),
            size: NOTE,
            color: ink(lifecycle, humanAccepted),
            set: en ? "conditions" : "closing",
          });
        if (has("c6q"))
          nameText(L("需要人验收时", "Where human acceptance is required"), x0 + 70, COND_Y[5] - 40, {
            align: "left",
            alpha: g * arrive(t, qAt),
            color: P.muted,
            size: NOTE,
          });
        if (has("c6"))
          nameText(L("经授权的人已经验收", "An authorized person has accepted the result"), x0 + 70, COND_Y[5], {
            align: "left",
            alpha: g * arrive(t, humanAccepted),
            size: NOTE,
            color: ink(humanAccepted, Infinity),
            set: en ? "conditions" : "closing",
          });
        [3, 4, 5].forEach((i) => {
          if (!((i === 3 && has("c4")) || (i === 4 && has("c5")) || (i === 5 && has("c6")))) return;
          check(x0 + 30, COND_Y[i], 26, {
            alpha: g * arrive(t, conds[i]),
            draw: { t, at: conds[i] },
            width: WEIGHT,
          });
        });
      },
      shots = [
        [edge(3), lifecycle, en ? ["c0", "c1", "c2", "c4"] : ["c4"]],
        [lifecycle, qAt, en ? ["c0", "c1", "c2", "c4", "c5"] : ["c4", "c5"]],
        [qAt, humanAccepted, en ? ["c0", "c1", "c2", "c4", "c5", "c6q"] : ["c4", "c5", "c6q"]],
        [
          humanAccepted,
          edge(4),
          en ? ["c0", "c1", "c2", "c4", "c5", "c6q", "c6"] : ["c4", "c5", "c6q", "c6"],
        ],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — a nearby state or a planned check satisfies none of it.
  {
    const [near, planned] = ats(s, ["near", "planned"]),
      refused = [L("接近的状态", "A nearby state"), L("计划中的检查", "A planned check")],
      widths = refused.map((v) => measure(v, NOTE) + 40),
      gap = 80,
      x0 = COND.x0,
      w = COND.w,
      rx = x0 + w / 2 - (widths[0] + gap + widths[1]) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, near);
        line(x0, 304, x0, 740, { color: P.line, width: WEIGHT, alpha: lead });
        line(x0, 304, x0 + w, 304, { color: P.line, width: WEIGHT, alpha: lead });
        if (has("near"))
          refusedName(refused[0], rx, 810, { align: "left", alpha: g * arrive(t, near), size: NOTE });
        if (has("planned"))
          refusedName(refused[1], rx + widths[0] + gap, 810, {
            align: "left",
            alpha: g * arrive(t, planned),
            size: NOTE,
          });
      },
      shots = [
        [edge(4), planned, ["near"]],
        [planned, edge(5), ["near", "planned"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
