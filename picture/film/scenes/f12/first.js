/* Scene 12, sentences 1 to 3: the four kinds of work, and the case's series split at the decision's time into what
 * could have been known then and what is seen in hindsight; availability time against a later query; the revisions to
 * check, the four sources of bias and the effects to explain. Each sentence is one shot; sub-shots cut on a word of the
 * sentence. */

import {
  PAGES,
  WEIGHT,
  arriveAt,
  chartOf,
  documentMark,
  factMark,
  force,
  later,
  personMark,
  tableMark,
  tile,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 — then and in hindsight: the four kinds of work named in a window of three (English keeps all four to the cut);
  // the case's series in two views, the decision's time splitting both, the corrected stretch drawn in rust in the
  // hindsight view.
  {
    const WORK_X = L([785, 1135], [775, 1145]),
      WORK_Y = [460, 538],
      WORK = { w: L(330, 350), h: 52 },
      THEN = chartOf({ x0: 320, x1: 1640, axis: 400, cy: 338, sy: 0.42 }),
      LATER = chartOf({ x0: 320, x1: 1640, axis: 784, cy: 700, sy: 0.42 }),
      work = ats(s, ["research", "events", "validation", "cross-source"]),
      [distinguish, then, hindsight] = ats(s, ["distinguish", "then", "hindsight"]),
      workNames = [
        L("历史研究", "Historical research"),
        L("事件分析", "Event analysis"),
        L("模型验证", "Model validation"),
        L("跨来源比较", "Cross-source comparison"),
      ],
      x = THEN.decisions[1],
      [a, b] = LATER.window,
      revised = LATER.revised(a, b),
      [peakX, peakY] = revised.reduce((m, p) => (p[1] < m[1] ? p : m)),
      nameY = peakY - 36,
      charts = (g, withThen, withSeen) => {
        const l = g * alpha(t, work[0]),
          c = LATER,
          seen = g * alpha(t, hindsight);
        illustrative(l);
        line(THEN.x0, THEN.axis, THEN.x1, THEN.axis, { color: P.line, width: WEIGHT, alpha: l });
        line(THEN.x0, THEN.axis, THEN.x0, THEN.axis - 120, {
          color: P.line,
          width: WEIGHT,
          alpha: l,
        });
        trace(THEN.published(THEN.x0, x), { alpha: l });
        if (withThen) {
          link(x, THEN.axis + 8, x, THEN.axis - 120, {
            color: P.ink,
            width: WEIGHT,
            alpha: g * alpha(t, distinguish),
            draw: { t, at: distinguish },
            end: false,
          });
          nameText(L("当时能够知道的", "What could have been known then"), (THEN.x0 + x) / 2, 252, {
            alpha: g * alpha(t, then),
          });
        }
        line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: l });
        line(c.x0, c.axis, c.x0, c.axis - 224, { color: P.line, width: WEIGHT, alpha: l });
        trace(c.published(c.x0, a), { alpha: l });
        trace(c.published(a, b), { alpha: l * mix(1, 0.62, ramp(t, arriveAt(hindsight), 0.4)) });
        trace(c.published(b, c.x1), { alpha: l });
        if (withSeen) {
          trace(c.revised(a, b), {
            color: P.unknown,
            alpha: seen,
            draw: { t, at: hindsight },
          });
          link(x, c.axis + 8, x, nameY + 52, {
            color: P.ink,
            width: WEIGHT,
            alpha: seen,
            draw: { t, at: hindsight },
            end: false,
          });
          nameText(L("事后才看得到的", "What is seen in hindsight"), peakX, nameY, {
            alpha: seen,
            color: P.unknown,
          });
        }
      };
    work.forEach((when, i) => {
      const g = shot(t, i === 0 ? null : when, i < 3 ? work[i + 1] : distinguish);
      if (g <= 0) return;
      charts(g, false, false);
      // English: the four kinds of work stand from their words to the sentence's cut, the one spoken in ink.
      const js = en
        ? work.map((_, j) => j).filter((j) => j <= i)
        : work.slice(Math.max(0, i - 2), i + 1).map((_, k) => Math.max(0, i - 2) + k);
      js.forEach((j) => {
        const cur = t >= work[j] && (j < 3 ? t < work[j + 1] : true);
        tile(workNames[j], WORK_X[j % 2], WORK_Y[Math.floor(j / 2)], WORK.w, g * alpha(t, work[j]), {
          size: NOTE,
          h: WORK.h,
          ...(en && { color: cur ? P.ink : P.muted, set: "works" }),
        });
      });
    });
    let g = shot(t, distinguish, hindsight);
    if (g > 0) charts(g, true, false);
    g = shot(t, hindsight, edge(1));
    if (g > 0) charts(g, true, true);
  }

  // S1 — availability time: when the value became accessible to the relevant user or system, not a later query.
  {
    const AXIS_Y = 620,
      [avail, relevant, value, queried] = ats(s, [
        "availability-time",
        "relevant",
        "value",
        "queried",
      ]),
      ev = [
        [avail, "avail"],
        [relevant, "relevant"],
        [value, "value"],
        [queried, "queried"],
      ].sort((p, q) => p[0] - q[0]),
      axis = (g) => line(300, AXIS_Y, 1620, AXIS_Y, { color: P.line, width: WEIGHT, alpha: g * alpha(t, avail) }),
      draw = (g, vis) => {
        const has = (k) => vis.includes(k);
        axis(g);
        if (has("avail")) {
          const a = g * alpha(t, avail);
          line(1000, AXIS_Y - 18, 1000, AXIS_Y + 18, { color: P.evidence, width: WEIGHT, alpha: a });
          nameText(L("可得时间", "Availability time"), 1000, AXIS_Y + 50, { alpha: a, color: P.evidence });
        }
        if (has("value")) {
          const a = g * alpha(t, value);
          factMark(560, 420, { alpha: a });
          nameText(L("一个数值", "A value"), 560, 350, { alpha: a });
        }
        if (has("relevant")) {
          const a = g * alpha(t, relevant);
          link(596, 420, 924, 420, { color: P.evidence, width: WEIGHT, alpha: a, draw: { t, at: relevant } });
          personMark(974, 430, { alpha: a });
          tableMark(1020, 398, 52, 40, { alpha: a, rows: 2, cols: 2 });
          nameText(L("相关的人或系统", "The relevant user or system"), 1004, 350, { alpha: a });
          link(1000, 470, 1000, AXIS_Y - 22, {
            color: P.evidence,
            width: WEIGHT,
            alpha: a,
            draw: { t, at: relevant + 0.4 },
            end: false,
          });
        }
        if (has("queried")) {
          const a = g * alpha(t, queried);
          line(1440, AXIS_Y - 18, 1440, AXIS_Y + 18, { color: P.muted, width: WEIGHT, alpha: a });
          cross(1440, AXIS_Y - 52, 26, { alpha: g * later(t, queried, 0.4), width: WEIGHT });
          nameText(L("后来有人查询它的时间", "When someone later queried it"), 1440, AXIS_Y + 50, {
            alpha: a,
          });
        }
      };
    ev.forEach(([when], i) => {
      const g = shot(t, i === 0 ? edge(1) : when, i < 3 ? ev[i + 1][0] : edge(2));
      if (g <= 0) return;
      const keys = ev.slice(Math.max(0, i - 2), i + 1).map((v) => v[1]);
      // The later query stands alone, its refusal the frame's one role colour.
      draw(g, keys.includes("queried") ? ["queried"] : keys);
    });
  }

  // S2 — the revisions, the four sources of bias and the effects. The four sources of bias arrive one after another
  // and all stay to the sentence's cut; the two must bars are the frame's one role colour.
  {
    const c = chartOf({ x0: 660, x1: 1300, axis: 524, cy: 428, sy: 0.52 }),
      BIAS = [
        L("样本选择", "Sample selection"),
        L("主体变更", "Entity changes"),
        L("交易日历", "Trading calendars"),
        L("存续状态", "Survival status"),
      ],
      BIAS_X = [555, 825, 1095, 1365],
      BIAS_Y = 272,
      [revisions, four, effects, check, explain] = ats(s, [
        "revisions",
        "four-biases",
        "effects",
        "check",
        "explain",
      ]),
      biasAt = BIAS.map((_, k) => four + 0.4 * k),
      revName = L("修订、回填和重述", "Revisions, backfills, restatements"),
      effName = L(
        "缺失、延迟、冲突和异常的影响",
        "The effect of missingness, delay, conflict and anomalies",
      ),
      [a, b] = c.window,
      draw = (g, keys) => {
        if (keys.includes("R")) {
          const l = g * alpha(t, Math.min(edge(2), revisions));
          line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: l });
          line(c.x0, c.axis, c.x0, c.axis - 180, { color: P.line, width: WEIGHT, alpha: l });
          // The revised stretch in ink, so the must bar is the frame's one role colour.
          trace(c.published(c.x0, a), { alpha: l });
          trace(c.published(a, b), { alpha: l * 0.62 });
          trace(c.published(b, c.x1), { alpha: l });
          trace(c.revised(a, b), { color: P.ink, alpha: l });
          const rn = g * alpha(t, revisions),
            bar = g * alpha(t, Math.max(check, revisions));
          nameText(revName, 960, 562, { alpha: rn });
          force("must", 960 - widest(revName) / 2 - 24, 562, 36, bar);
        }
        if (keys.includes("E")) {
          const l = g * alpha(t, effects),
            r = g * alpha(t, Math.max(effects, explain));
          nameText(effName, 960, 690, { alpha: l });
          force("must", 960 - widest(effName) / 2 - 24, 690, 36, r);
        }
      };
    // The four sources of bias: heading, the page note in English, and the four tiles, all to the sentence's cut.
    {
      const g = shot(t, four, edge(3));
      if (g > 0) {
        const h = g * alpha(t, four);
        nameText(L("四种偏差", "Four sources of bias"), 960, BIAS_Y - 60, { alpha: h });
        if (en) {
          const px = 960 + widest(L("四种偏差", "Four sources of bias")) / 2 + 40;
          documentMark(px, BIAS_Y - 76, 24, 32, { alpha: h, rows: 2 });
          nameText(PAGES[2][1], px + 40, BIAS_Y - 60, { align: "left", alpha: h, size: NOTE });
        }
        BIAS.forEach((name, k) =>
          tile(name, BIAS_X[k], BIAS_Y, 260, g * alpha(t, biasAt[k]), { size: NOTE, set: "biases" }),
        );
      }
    }
    (en
      ? [
          [edge(2), four, ["R"]],
          [check, effects, ["R"]],
        ]
      : [[edge(2), biasAt[1], ["R"]]]
    ).forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
    {
      const g = shot(t, effects, edge(3));
      if (g > 0) draw(g, ["E"]);
    }
  }
}
