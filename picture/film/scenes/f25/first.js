/* Scene 25, sentences 1 to 4: the practice page lists four conditions, three periodic reviews and eight hard risks
 * that fluency, effort or efficiency cannot offset; a high-risk signal is escalated when observed and no calendar
 * delays containment or a decision; a data error, production failure or breach threatens data, production, downstream
 * use or compliance, and responsibility falls in two steps; the first step is containment within existing authority
 * and notifying the responsible owner. Each sentence is one shot; sub-shots cut on a word of the sentence, and names
 * hold to three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  builtLabel,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { box, labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats, soon, stepMark } from "./parts.js";

const GROUP_X = 960,
  LIST_X = L([640, 960, 1280], [700, 960, 1220]),
  LIST_Y = L(660, 530),
  LIST_ROWS = [4, 3, 8],
  PAGE_Y = L(340, 350),
  BAR_Y = L(560, 430),
  THREAT = { y: 442, line: 540, under: 600, steps: 672 },
  FIRST = {
    person: L(840, 755),
    step: 700,
    stepY: 360,
    frame: L([960, 1240], [940, 1220]),
    top: 420,
    bottom: 630,
    owner: 720,
  };

export function firstShots(s, t, edge) {
  // S0 — the practice page and its three lists.
  {
    const [page, four, leave, three, keep, eight] = ats(s, ["page", "four", "leave", "three", "keep", "eight"]),
      condition = ats(s, ["condition"])[0],
      bar = en ? four : saidAt(s, "page", "还列出"),
      heads = [four, three, eight],
      musts = [leave, keep, null],
      joins1 = en ? [three] : [keep, saidAt(s, "keep", "各自的目的都必须保留")],
      offs = L(["表述再流畅、付出再多、", "智能体的效率再高"], "Fluency, effort or Agent efficiency"),
      offAt = saidAt(s, "eight", L("表述再流畅、", "Fluency, ")),
      off2At = en ? offAt : saidAt(s, "eight", "智能体的效率再高"),
      crossAt = saidAt(s, "eight", L("抵消", "offset")),
      names = en
        ? [["Four conditions"], ["Three periodic reviews"], ["Eight hard risks"]]
        : [["四种情形"], ["三类定期复盘", "各自的目的都必须保留"], ["八种风险"]],
      step = labelSize(NOTE) * 1.3,
      ny = LIST_Y + 110,
      nyTop = LIST_Y + 110 + labelSize(NOTE) / 2 + 20,
      size = Math.min(26, labelSize(NOTE) * 0.9),
      offW = Math.max(...[offs].flat().map((v) => measure(v, NOTE))),
      cur = (i) => t >= heads[i] && t < (heads[i + 1] ?? Infinity),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, page);
        tile(L("实践与演进", "Practice and Evolution"), GROUP_X, PAGE_Y, 384, lead, {
          edge: P.authority,
          h: 96,
        });
        if (has("bar")) {
          const stem = g * arrive(t, bar);
          link(GROUP_X, PAGE_Y + 48, GROUP_X, BAR_Y, { width: WEIGHT, alpha: stem, draw: { t, at: bar }, end: false });
          line(LIST_X[0], BAR_Y, LIST_X[2], BAR_Y, { color: P.line, width: WEIGHT, alpha: stem });
        }
        LIST_X.forEach((x, i) => {
          if (!has("l" + i)) return;
          const enter = i ? heads[i] : four,
            p = g * arrive(t, enter),
            a = g * arrive(t, heads[i]),
            y = LIST_Y;
          link(x, BAR_Y, x, LIST_Y - 84, { width: WEIGHT, alpha: p, draw: { t, at: enter }, end: false });
          documentMark(x - 45, y - 75, 90, 150, { alpha: p, rows: 0 });
          for (let k = 0; k < LIST_ROWS[i]; k++) {
            const ry = y - 41 + (k * 100) / LIST_ROWS[i];
            line(x - 29, ry, x + (k % 2 ? 9 : 27), ry, { color: P.ink, width: WEIGHT, alpha: a });
          }
          if (has("n" + i)) {
            const lines = names[i],
              join = i === 1 ? joins1 : [heads[i]];
            lines.forEach((v, j) =>
              nameText(v, x, ny + j * step, {
                alpha: g * arrive(t, join[Math.min(j, join.length - 1)]),
                size: NOTE,
                color: cur(i) ? P.ink : P.muted,
                set: "lists",
              }),
            );
            if (musts[i] !== null && has("m" + i)) {
              const w = Math.max(...lines.map((v) => measure(v, NOTE))),
                due = Math.max(musts[i], ...join);
              force("must", x - w / 2 - 24, ny + (step * (lines.length - 1)) / 2, labelSize(NOTE) * (1 + 0.3 * (lines.length - 1)) + 8, g * arrive(t, due));
            }
          }
        });
        if (has("cond")) {
          if (en)
            builtLabel(t, ["Once any creates", "a material risk"], [condition, saidAt(s, "condition", "a material risk")], LIST_X[0], nyTop, {
              alpha: g,
              size: NOTE,
              color: P.muted,
              valign: "top",
            });
          else
            nameText("任何一种带来实质风险", LIST_X[0], nyTop, {
              alpha: g * arrive(t, condition),
              size: NOTE,
              color: P.muted,
              valign: "top",
            });
        }
        if (has("offs")) {
          // Two lines in Chinese, so the three columns' companion clauses stand side by side without touching.
          nameText(offs, LIST_X[2], nyTop, {
            alpha: [g * arrive(t, offAt), g * arrive(t, off2At)],
            size: NOTE,
            color: P.muted,
            valign: "top",
          });
          cross(LIST_X[2] + offW / 2 + 16 + size / 2, nyTop + labelSize(NOTE) * 0.5, size, {
            alpha: g * arrive(t, crossAt),
            width: WEIGHT,
            color: P.ink,
          });
        }
      },
      shots = en
        ? [
            [edge(0), four, ["page"]],
            [four, condition, ["page", "bar", "l0", "n0"]],
            [condition, leave, ["page", "bar", "l0", "n0", "cond"]],
            [leave, three, ["page", "bar", "l0", "n0", "cond", "m0"]],
            [three, keep, ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1"]],
            [keep, eight, ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1"]],
            [eight, offAt, ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1", "l2", "n2"]],
            [offAt, edge(1), ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1", "l2", "n2", "offs"]],
          ]
        : [
            [edge(0), bar, ["page"]],
            [bar, four, ["page", "bar"]],
            [four, condition, ["page", "bar", "l0", "n0"]],
            [condition, leave, ["page", "bar", "l0", "n0", "cond"]],
            [leave, three, ["page", "bar", "l0", "n0", "cond", "m0"]],
            [three, keep, ["page", "bar", "l0", "n0", "cond", "m0", "l1"]],
            [keep, joins1[1], ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1"]],
            [joins1[1], eight, ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1"]],
            [eight, offAt, ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1", "l2", "n2"]],
            [offAt, edge(1), ["page", "bar", "l0", "n0", "cond", "m0", "l1", "n1", "m1", "l2", "n2", "offs"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — a high-risk signal, escalated when observed; a calendar must not delay containment or a decision.
  {
    const [signal, observed, escalated, calendar, delay] = ats(s, [
        "signal",
        "observed",
        "escalated",
        "calendar",
        "delay",
      ]),
      SX = 820,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, signal);
        line(280, 560, 1640, 560, { color: P.line, width: WEIGHT, alpha: lead });
        if (has("sig")) box(SX - 12, 548, 24, 24, { fill: P.unknown, alpha: lead, radius: 4 });
        if (has("sigName")) nameText(L("高风险的苗头", "High-risk signals"), SX, 610, { alpha: lead });
        if (has("obs"))
          nameText(L("一经发现", "When observed"), SX, 656, {
            alpha: g * arrive(t, observed),
            size: NOTE,
            color: P.evidence,
          });
        if (has("esc")) {
          const e = g * arrive(t, escalated),
            up = L("必须上报", "Must be escalated");
          link(SX - 8, 546, 900, 340, { route: "vh", color: P.authority, width: WEIGHT, alpha: e, draw: { t, at: escalated } });
          personMark(940, 340, { color: P.authority, alpha: e });
          force("must", 990, 340, 36, e);
          nameText(up, 1014, 340, { align: "left", alpha: e });
        }
        if (has("cal")) {
          const c = g * arrive(t, calendar);
          line(1360, 540, 1360, 580, { color: P.ink, width: WEIGHT, alpha: c });
          nameText(L("日程", "A calendar"), 1360, 616, { alpha: c });
        }
        if (has("delay")) {
          const d = g * arrive(t, delay);
          link(SX + 20, 546, 1360, 534, { route: "vhv", mid: 480, width: WEIGHT, alpha: d, draw: { t, at: delay }, end: false });
          cross(1140, 480, 26, { alpha: g * later(t, delay, 0.4), width: WEIGHT, color: P.ink });
          nameText(L("耽误控制影响或作出决定", "Delay containment or a decision"), 1140, 434, {
            alpha: d,
            size: NOTE,
            color: P.muted,
          });
        }
      },
      shots = en
        ? [
            [edge(1), escalated, ["sig", "sigName"]],
            [escalated, observed, ["esc", "sigName"]],
            [observed, calendar, ["esc", "sigName", "obs"]],
            [calendar, delay, ["esc", "sigName", "cal"]],
            [delay, edge(2), ["esc", "sigName", "delay"]],
          ]
        : [
            [edge(1), observed, ["sig", "sigName"]],
            [observed, escalated, ["sig", "sigName", "obs"]],
            [escalated, calendar, ["esc", "sigName", "obs"]],
            [calendar, delay, ["esc", "sigName", "cal"]],
            [delay, edge(2), ["esc", "sigName", "delay"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — three failures threaten four things, and responsibility falls in two steps.
  {
    const [failures, threatens, twoSteps] = ats(s, ["failures", "threatens", "two-steps"]),
      fails = en
        ? [
            ["A data error", "a data error", 0],
            ["A production failure", "a production failure", 0],
            ["A permission or compliance breach", "a permission or compliance breach", 0],
          ]
        : [
            ["数据错误", "数据错误", 0],
            ["生产故障", "生产故障", 0],
            ["权限、合规上的违规", "权限、合规上的违规", 0],
          ],
      fAt = en
        ? [saidAt(s, "failures", "a data error"), saidAt(s, "failures", "a production failure"), saidAt(s, "failures", "a permission or compliance breach")]
        : [saidAt(s, "failures", "数据错误"), saidAt(s, "failures", "生产故障"), saidAt(s, "failures", "权限、合规上的违规")],
      widths = fails.map(([name]) => Math.max(200, measure(name, NOTE) + 64)),
      gap = 30,
      centres = [];
    let x = 960 - (widths.reduce((a, b) => a + b, 0) + gap * 2) / 2;
    fails.forEach((_, i) => {
      centres.push(x + widths.slice(0, i).reduce((a, b) => a + b, 0) + i * gap + widths[i] / 2);
    });
    const BR = THREAT.y + 52,
      bracketMid = (centres[0] + centres[2]) / 2 + (en ? 3 : 0),
      threats = en
        ? [
            ["Data", "data"],
            ["Production", "production"],
            ["Downstream use", "downstream use"],
            ["Compliance", "compliance"],
          ]
        : [
            ["数据", "数据"],
            ["生产", "生产"],
            ["下游使用", "下游使用"],
            ["合规", "合规"],
          ],
      tAt = threats.map(([, said]) => saidAt(s, "threatens", said)),
      curF = (i) => t >= fAt[i] && (i < 2 ? t < fAt[i + 1] : t < threatens),
      curT = (i) => t >= tAt[i] && (i < 3 ? t < tAt[i + 1] : t < twoSteps),
      twoName = L("责任分两步", "Responsibility falls in two steps"),
      tw = measure(twoName, LABEL),
      left = 960 - (tw + 24 + 48 + 16 + 48) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          leadA = g * arrive(t, failures);
        line(300, THREAT.line, 1620, THREAT.line, { color: P.line, width: WEIGHT, alpha: leadA });
        [0, 1, 2].forEach((i) => {
          if (!has("f" + i)) return;
          tile(fails[i][0], centres[i], THREAT.y, widths[i], g * arrive(t, fAt[i]), {
            edge: P.unknown,
            h: 80,
            ...(en ? { color: curF(i) ? P.ink : P.muted, set: "events" } : {}),
          });
        });
        if (has("f0") && has("f2")) {
          const th = g * arrive(t, threatens);
          line(centres[0], THREAT.y + 42, centres[0], BR, { color: P.line, width: WEIGHT, alpha: th });
          line(centres[0], BR, centres[2], BR, { color: P.line, width: WEIGHT, alpha: th });
          line(centres[2], BR, centres[2], THREAT.y + 42, { color: P.line, width: WEIGHT, alpha: th });
          link(bracketMid, BR, bracketMid, THREAT.line, { width: WEIGHT, alpha: th, draw: { t, at: threatens }, end: false });
        }
        [0, 1, 2, 3].forEach((i) => {
          if (!has("t" + i)) return;
          tile(threats[i][0], 420 + i * 360, THREAT.under, 240, g * arrive(t, tAt[i]), {
            edge: P.ink,
            ...(en ? { color: curT(i) ? P.ink : P.muted, set: "threats" } : {}),
          });
        });
        if (has("two")) {
          const two = g * arrive(t, twoSteps);
          nameText(twoName, left, THREAT.steps, { align: "left", alpha: two });
          [left + tw + 24 + 24, left + tw + 24 + 48 + 16 + 24].forEach((cx, i) =>
            stepMark(cx, THREAT.steps, i + 1, two),
          );
        }
      };
    const shots = en
      ? [
          [edge(2), fAt[1], ["f0"]],
          [fAt[1], fAt[2], ["f0", "f1"]],
          [fAt[2], twoSteps, ["f0", "f1", "f2", "t0", "t1", "t2", "t3"]],
          [twoSteps, edge(3), ["two", "t0", "t1", "t2", "t3"]],
        ]
      : [
          [edge(2), fAt[1], ["f0"]],
          [fAt[1], fAt[2], ["f0", "f1"]],
          [fAt[2], threatens, ["f0", "f1", "f2"]],
          [threatens, tAt[0], ["f0", "f1", "f2"]],
          [tAt[0], tAt[1], ["f1", "f2", "t0"]],
          [tAt[1], tAt[2], ["f2", "t0", "t1"]],
          [tAt[2], tAt[3], ["t0", "t1", "t2"]],
          [tAt[3], twoSteps, ["t0", "t2", "t3"]],
          [twoSteps, edge(3), ["two", "t0", "t3"]],
        ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S3 — the first step: whoever discovers it contains within existing authority and notifies the responsible owner.
  {
    const [first, discoverer, authority, contain, notify, responsible] = ats(s, [
        "first",
        "discoverer",
        "authority",
        "contain",
        "notify",
        "responsible",
      ]),
      [fl, fr] = FIRST.frame,
      fx = (fl + fr) / 2,
      py = (FIRST.top + FIRST.bottom) / 2,
      aAt = soon(s, authority, discoverer),
      cAt = soon(s, contain, discoverer),
      ownerName = en ? ["The responsible data", "or production owner"] : L("负责的数据或生产负责人", ""),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, first);
        if (has("step")) {
          stepMark(FIRST.step, FIRST.stepY, 1, lead);
          nameText(L("第一步", "First"), FIRST.step + 40, FIRST.stepY, { align: "left", alpha: lead });
        }
        if (has("disc")) {
          const p = g * arrive(t, discoverer);
          personMark(FIRST.person, py, { alpha: p });
          link(FIRST.person + 40, py, fl - 8, py, { width: WEIGHT, alpha: p, draw: { t, at: discoverer }, end: false });
          nameText(L("发现的人", "Whoever discovers it"), FIRST.person, py + 70, { alpha: p });
        }
        if (has("auth")) {
          const a = g * arrive(t, aAt);
          boundaryFrame(fl, FIRST.top, fr, FIRST.bottom, { alpha: a });
          nameText(L("现有权限内", "Within their existing authority"), fx, L(FIRST.top + 26, FIRST.top - 30), {
            alpha: a,
            size: NOTE,
          });
        }
        if (has("gear")) {
          const c = g * arrive(t, contain);
          gearMark(fx, L(py, py - 12), 28, {
            alpha: c,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(cAt))) / 3) * (Math.PI / 2),
          });
          nameText(L("先控制影响", "Containment steps"), fx, py + L(66, 52), { alpha: c, size: NOTE });
        }
        if (has("notify")) {
          const n = g * arrive(t, notify);
          link(fx, FIRST.bottom, fx, FIRST.owner - 40, { color: P.authority, width: WEIGHT, alpha: n, draw: { t, at: notify } });
          nameText(L("通知", "Notifies"), fx + 24, (FIRST.bottom + FIRST.owner - 40) / 2, {
            align: "left",
            alpha: n,
            size: NOTE,
            color: P.authority,
          });
        }
        if (has("resp")) {
          const r = g * arrive(t, responsible);
          personMark(fx, FIRST.owner, { color: P.authority, alpha: r });
          nameText(ownerName, fx - 40, FIRST.owner, { align: "right", alpha: r });
        }
      },
      shots = en
        ? [
            [edge(3), discoverer, ["step", "disc"]],
            [discoverer, contain, ["step", "disc"]],
            [contain, authority, ["step", "disc", "gear"]],
            [authority, notify, ["disc", "auth", "gear"]],
            [notify, responsible, ["auth", "gear", "notify"]],
            [responsible, edge(4), ["notify", "resp"]],
          ]
        : [
            [edge(3), discoverer, ["step", "disc"]],
            [discoverer, authority, ["step", "disc"]],
            [authority, contain, ["step", "disc", "auth"]],
            [contain, notify, ["disc", "auth", "gear"]],
            [notify, responsible, ["auth", "gear", "notify"]],
            [responsible, edge(4), ["auth", "notify", "resp"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}

