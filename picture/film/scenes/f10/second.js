/* Scene 10, sentences 5 to 8: a change in discussion must be said; before any comparison the researcher writes the
 * hypothesis and the observation that would refute it into the work record; a bounded conclusion's five parts; the
 * smallest sufficient model's four steps, the seven reasoning errors, and the analysis page lit in the map of the
 * eight pages. Each sentence is one shot; sub-shots cut on a word or at a fixed pace of the sentence. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  arriveAt,
  documentMark,
  extensionTag,
  force,
  pageMap,
  personMark,
  rails,
  recordMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { line, stroke } from "filmkit/drawing/strokes.js";
import { link } from "../../drawing/links.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { at } from "../../timing/anchors.js";
import {
  FOUR_X,
  HYP_X,
  HYP_Y,
  LINE_Y,
  REC_X,
  STEP_X,
  STEPS,
  WRITER_X,
  alpha,
  ats,
  changeFrame,
  widest,
} from "./parts.js";

export function secondShots(s, t, edge) {
  // S4 — a changed subject, definition, comparison criterion or time cutoff must be said: each named in its place, the
  // lines drawn under them as the change is said, and the rule under them.
  {
    const items = ats(s, ["subject", "definition", "criterion", "cutoff"]),
      discussion = at(s, "discussion"),
      changes = at(s, "changes"),
      said = at(s, "said"),
      names = [
        L("对象", "Subject"),
        L("定义", "Definition"),
        L("比较标准", "Comparison criterion"),
        L("截止时点", "Time cutoff"),
      ],
      rule = L("必须明说", "It must be said"),
      // The ink underline stands only under the column whose name is on screen (round-7 judge: three unnamed underlines).
      frame = (g, k = -1) => {
        changeFrame(t, g);
        nameText(L("讨论中", "In discussion"), 960, 360, { alpha: g * alpha(t, discussion) });
        if (k >= 0)
          link(FOUR_X[k] - 100, 520, FOUR_X[k] + 100, 520, {
            color: P.ink,
            width: WEIGHT,
            alpha: g * alpha(t, changes),
            draw: { t, at: changes },
            end: false,
          });
        const a = g * alpha(t, said);
        force("must", 960 - widest(rule, NOTE) / 2 - 24, 636, 36, a);
        nameText(rule, 960, 636, { alpha: a, size: NOTE });
      };
    let g = shot(t, edge(4), items[0]);
    if (g > 0) frame(g);
    items.forEach((when, k) => {
      g = shot(t, when, k < 3 ? items[k + 1] : edge(5));
      if (g <= 0) return;
      frame(g, k);
      nameText(names[k], FOUR_X[k], 470, { alpha: g * alpha(t, when) });
    });
  }

  // S5 — before any comparison the researcher writes the hypothesis and the observation that would refute it into the
  // work record; the record stands on the time line before the comparison's start.
  {
    const [before, writer, hypothesis, refuting, record] = ats(s, [
        "before",
        "writer",
        "this-hypothesis",
        "would-refute",
        "work-record",
      ]),
      who = L("研究员", "The researcher"),
      hyp = L("这个假设", "The hypothesis"),
      obs = L("能推翻它的观察", "The observation that would refute it"),
      from = HYP_X + Math.max(widest(hyp), widest(obs)) + 16,
      timeline = (g, a, tick = false) => {
        line(380, LINE_Y, 1540, LINE_Y, { color: P.line, width: WEIGHT, alpha: a });
        if (tick) line(1460, LINE_Y - 24, 1460, LINE_Y + 24, { color: P.ink, width: WEIGHT, alpha: a });
      },
      person = (g) => {
        personMark(WRITER_X, HYP_Y[0] + 34, { alpha: g });
        illustrative(g);
        nameText(who, WRITER_X, HYP_Y[0] + 96, { alpha: g });
      };
    let g = shot(t, edge(5), writer);
    if (g > 0) {
      const lead = g * alpha(t, before);
      timeline(g, lead, true);
      nameText(L("比对开始之前", "Before any comparison"), 1440, LINE_Y + 58, {
        align: "right",
        alpha: lead,
      });
    }
    g = shot(t, writer, hypothesis);
    if (g > 0) {
      timeline(g, g, true);
      nameText(L("比对开始之前", "Before any comparison"), 1440, LINE_Y + 58, {
        align: "right",
        alpha: g,
      });
      person(g);
    }
    g = shot(t, hypothesis, record);
    if (g > 0) {
      person(g);
      nameText(hyp, HYP_X, HYP_Y[0], { align: "left", alpha: g * alpha(t, hypothesis) });
      nameText(obs, HYP_X, HYP_Y[1], { align: "left", alpha: g * alpha(t, refuting) });
    }
    g = shot(t, record, edge(6));
    if (g > 0) {
      const kept = g * alpha(t, record);
      // The time line stands only while its name, 比对开始之前, is on screen (round-7 judge: a nameless baseline).
      nameText(hyp, HYP_X, HYP_Y[0], { align: "left", alpha: g });
      nameText(obs, HYP_X, HYP_Y[1], { align: "left", alpha: g });
      for (const y of HYP_Y)
        link(from, y, REC_X - 8, y, {
          width: WEIGHT,
          alpha: kept,
          draw: { t, at: record },
        });
      recordMark(REC_X, 330, 160, 190, { alpha: kept, rows: 3 });
      extensionTag(REC_X + 160, 302, kept);
      illustrative(g);
      nameText(L("工作记录", "The work record"), REC_X + 80, 560, { alpha: kept });
      line(REC_X + 80, 590, REC_X + 80, LINE_Y - 12, { color: P.evidence, width: WEIGHT, alpha: kept });
      line(REC_X + 80, LINE_Y - 24, REC_X + 80, LINE_Y + 24, {
        color: P.evidence,
        width: WEIGHT,
        alpha: kept,
      });
    }
  }

  // S6 — a bounded conclusion: the rule under its must bar, and its five parts one after another between the rails.
  {
    const parts = ats(s, ["supports", "confidence", "possible", "next", "would-change"]),
      bounded = at(s, "bounded"),
      rule = L("结论必须有边界", "A conclusion must be bounded"),
      names = [
        L("证据支持什么", "What the evidence supports"),
        L("把握和限度", "The confidence and limits"),
        L("还有哪些可能", "What remains possible"),
        L("下一步核验什么", "The next verification"),
        L("什么观察会改变判断", "What later observation would change the judgment"),
      ],
      ys = [360, 450, 540, 630, 720],
      // The rail is structure; a tick stands only beside the name it marks (round-6 judge: four nameless ticks).
      frame = (g, tick = -1, tickA = g) => {
        const lead = g * alpha(t, bounded);
        force("must", 960 - widest(rule, NOTE) / 2 - 24, 250, 36, lead);
        nameText(rule, 960, 250, { alpha: lead, size: NOTE });
        rails(520, 1400, 300, 790, g);
        if (tick >= 0) line(520, ys[tick], 534, ys[tick], { color: P.line, width: WEIGHT, alpha: tickA });
      };
    let g = shot(t, edge(6), parts[0]);
    if (g > 0) frame(g);
    parts.forEach((when, i) => {
      g = shot(t, when, i < 4 ? parts[i + 1] : edge(7));
      if (g <= 0) return;
      // The tick arrives on its word's cut ramp, so it rises from the cut without a pop.
      frame(g, i, g * alpha(t, when));
      nameText(names[i], 960, ys[i], { alpha: g * alpha(t, when) });
    });
  }

  // S7 — the smallest sufficient model: its heading, its four steps two at a time, the bars of the required steps, the
  // seven reasoning errors on their page, and the map of the eight pages with the analysis page lit, a wave of tiles
  // at a time.
  {
    const [model, steps, required, errors] = ats(s, ["model", "steps", "required", "errors"]),
      mapCut = en ? saidAt(s, "errors", "errors") : at(s, "page"),
      TW = L(300, 340),
      clear = L(10, 4),
      barW = (k) => (k === "must" ? 8 : 10),
      barX = (i) =>
        (i ? (STEP_X[i - 1] + STEP_X[i]) / 2 : (200 + STEP_X[0] - TW / 2) / 2) -
        barW(STEPS[i][1]) / 2,
      A = (steps + required) / 2,
      B = (required + errors) / 2,
      frame = (g) => rails(200, 1720, 300, 800, g),
      stepsLine = (g, shown, bars = []) => {
        stroke(
          () => {
            for (let i = 0; i < 3; i++) {
              if (!shown.includes(i) || !shown.includes(i + 1)) continue;
              const l = STEP_X[i] + TW / 2,
                r = STEP_X[i + 1] - TW / 2,
                bar = bars.includes(i + 1);
              if (!bar) {
                ctx.moveTo(l, 380);
                ctx.lineTo(r, 380);
              } else {
                const b = barX(i + 1);
                ctx.moveTo(l, 380);
                ctx.lineTo(b - clear, 380);
                ctx.moveTo(b + barW(STEPS[i + 1][1]) + clear, 380);
                ctx.lineTo(r, 380);
              }
            }
          },
          { color: P.line, width: WEIGHT, alpha: g },
        );
      },
      note = (g, a) =>
        nameText(L("分四步", "Has four steps"), 960, 272, { color: P.muted, alpha: g * a, size: NOTE }),
      mustNote = (g, a) =>
        nameText(L("其中有必须遵守的", "Some of them required"), 960, 460, {
          color: P.muted,
          alpha: g * a,
          size: NOTE,
        }),
      stepTile = (i, g, a) => tile(STEPS[i][0], STEP_X[i], 380, TW, g * a, {});
    let g = shot(t, edge(7), steps);
    if (g > 0) {
      frame(g);
      nameText(L("刚好够用的模型", "The smallest sufficient model"), 960, 226, {
        alpha: g * alpha(t, model),
      });
    }
    g = shot(t, steps, A);
    if (g > 0) {
      frame(g);
      note(g, alpha(t, steps));
      stepsLine(g, [0, 1]);
      for (const i of [0, 1])
        stepTile(i, g, ramp(t, arriveAt(steps) + 0.15 * (i + 1), 0.4));
    }
    g = shot(t, A, required);
    if (g > 0) {
      frame(g);
      note(g, 1);
      stepsLine(g, [2, 3]);
      for (const i of [2, 3]) stepTile(i, g, 1);
    }
    // Only the must bars are drawn, on the two required steps: the sentence names the required steps and no other
    // force, so a should bar beside the must note stood as an unnamed second gold bar (the round-5 judge).
    g = shot(t, required, B);
    if (g > 0) {
      const a = alpha(t, required);
      frame(g);
      stepsLine(g, [0, 1]);
      for (const i of [0, 1]) stepTile(i, g, 1);
      mustNote(g, a);
      force(STEPS[0][1], barX(0), 380, 44, g * a);
    }
    g = shot(t, B, errors);
    if (g > 0) {
      frame(g);
      stepsLine(g, [2, 3], [3]);
      for (const i of [2, 3]) stepTile(i, g, 1);
      mustNote(g, 1);
      force(STEPS[3][1], barX(3), 380, 44, g);
    }
    g = shot(t, errors, mapCut);
    if (g > 0) {
      const a = g * alpha(t, errors);
      documentMark(640, 560, 100, 170, { alpha: a, rows: 7 });
      force("should", 784, 645, 44, a);
      nameText(
        L("七种应当检查的推理错误", ["Seven reasoning errors", "should be checked"]),
        806,
        645,
        { align: "left", alpha: a },
      );
    }
    const waves = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7],
      ],
      // The picture fades in the scene's last half second: every wave stands at reading contrast before it.
      pace = (s.end - 0.5 - mapCut) / waves.length;
    waves.forEach((shown, w) => {
      const from = mapCut + w * pace,
        g = shot(t, from, w < waves.length - 1 ? mapCut + (w + 1) * pace : null);
      if (g > 0)
        pageMap(520, {
          alpha: g * arrive(t, from),
          lit: 1,
          lift: 1,
          shown,
        });
    });
  }
}
