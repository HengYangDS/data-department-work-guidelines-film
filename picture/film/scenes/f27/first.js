/* Scene 27, sentences 1 to 4: evidence is a record a second assessor can open; the nine kinds of such record, three
 * named as examples; leads are not evidence; the records this period's work left are of that kind. Each sentence is one
 * shot; sub-shots cut on a word of the sentence, and names hold to three rows beside the running head. */

import {
  PAGES,
  WEIGHT,
  arrive,
  documentMark,
  extensionTag,
  listArrive,
  personMark,
  recordMark,
  refusedName,
  ruleRow,
  tableMark,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, dot, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { NOTE } from "filmkit/naming/names.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { ats } from "./parts.js";

const widest = (vs, size = LABEL) => Math.max(...vs.flat().map((v) => measure(v, size)));

export function firstShots(s, t, edge) {
  // S0 — evidence is a record a second assessor can open.
  {
    const [evidence, record, second] = ats(s, ["evidence", "record", "second"]),
      dx = L(0, -60),
      g = shot(t, edge(0), edge(1));
    if (g > 0) {
      const lead = g * arrive(t, evidence),
        r = g * arrive(t, record),
        a = g * arrive(t, second);
      nameText(L("证据", "Evidence"), 960 + dx, 312, { alpha: lead });
      recordMark(880 + dx, 350, 160, 290, { alpha: lead, rows: 4 });
      nameText(L("能够打开的记录", "A record"), 960 + dx, 684, { alpha: r, size: NOTE });
      personMark(660 + dx, 490, { alpha: a * 0.62 });
      personMark(1260 + dx, 490, { alpha: a });
      nameText(L("第二位评定人", "A second assessor can open"), 1260 + dx, 560, {
        alpha: a,
        size: NOTE,
        valign: "top",
      });
      link(1226 + dx, 476, 1048 + dx, 476, {
        width: WEIGHT,
        alpha: g * arrive(t, Math.max(second, record)),
        draw: { t, at: Math.max(second, record) },
      });
    }
  }

  // S1 — nine kinds of such record, three named: delegation and acceptance records, delivery states, predictions.
  {
    const [nine, delegation, states, predictions] = ats(s, [
        "nine",
        "delegation-records",
        "states",
        "predictions",
      ]),
      start = edge(1),
      page = { x: 790, y: L(290, 330), w: 340, h: 410 },
      rowY = (k) => page.y + 42 + k * 41,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, start),
          d = g * arrive(t, delegation),
          st = g * arrive(t, states),
          pr = g * arrive(t, predictions),
          named = { 0: d, 1: st, 3: pr };
        documentMark(page.x, page.y, page.w, page.h, { alpha: lead, rows: 0 });
        if (has("tile") && en)
          tile(PAGES[7][1], page.x + page.w / 2, page.y - 130, 384, lead, {
            edge: P.authority,
            h: 72,
          });
        for (let k = 0; k < 9; k++)
          line(page.x + 26, rowY(k), page.x + page.w - (k % 2 ? 76 : 50), rowY(k), {
            color: P.ink,
            width: WEIGHT,
            alpha: named[k] ?? lead,
          });
        if (has("page"))
          nameText(L("九类这样的记录", "Nine kinds of such record"), page.x + page.w / 2, page.y + page.h + 40, {
            alpha: lead,
          });
        if (has("d0")) {
          dot(page.x + page.w - 30, rowY(0), 6, { color: P.ink, alpha: d });
          nameText(L("委托和验收记录", "Delegation and acceptance records"), page.x + page.w / 2, page.y - 36, {
            alpha: d,
            size: NOTE,
          });
        }
        if (has("d1")) {
          dot(page.x + page.w - 56, rowY(1), 6, { color: P.ink, alpha: st });
          line(page.x + page.w + 14, rowY(1), page.x + page.w + 50, rowY(1), {
            color: P.line,
            width: WEIGHT,
            alpha: st,
          });
          nameText(L("交付状态", "Delivery states"), page.x + page.w + 64, rowY(1), {
            align: "left",
            alpha: st,
            size: NOTE,
          });
        }
        if (has("d3")) {
          dot(page.x + page.w - 56, rowY(3), 6, { color: P.ink, alpha: pr });
          line(page.x - 14, rowY(3), page.x - 50, rowY(3), { color: P.line, width: WEIGHT, alpha: pr });
          nameText(
            L(["在结果出来之前", "记下的预测"], ["Predictions recorded", "before the result"]),
            page.x - 64,
            rowY(3),
            { align: "right", alpha: pr, size: NOTE },
          );
        }
      },
      shots = en
        ? [
            [edge(1), delegation, ["tile", "page"]],
            [delegation, states, ["tile", "page", "d0"]],
            [states, predictions, ["page", "d1"]],
            [predictions, edge(2), ["page", "d3"]],
          ]
        : [
            [edge(1), delegation, ["page"]],
            [delegation, states, ["page", "d0"]],
            [states, predictions, ["page", "d1"]],
            [predictions, edge(2), ["page", "d3"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — five kinds of lead, gathered to "leads"; evidence is refused.
  {
    const items = ats(s, ["self", "titles", "demos", "tool-lists", "unchecked"]),
      [leads, notEvidence] = ats(s, ["leads", "not-evidence"]),
      tiles = [
        L("自我描述", "Self-description"),
        L("头衔", "Titles"),
        L("演示", "Demonstrations"),
        L("工具清单", "Tool lists"),
        L(
          ["成员没有核实的事实", "或智能体的输出"],
          ["Facts or Agent output", "the member did not check"],
        ),
      ],
      w = Math.max(240, Math.max(...tiles.slice(0, 4).map((v) => widest([v], NOTE))) + 56),
      w5 = widest([tiles[4]], NOTE) + 56,
      h = 92,
      gap = 28,
      rows = [370, 482, 594],
      xs = [960 - (w + gap) / 2, 960 + (w + gap) / 2, 960 - (w + gap) / 2, 960 + (w + gap) / 2, 960],
      ys = [rows[0], rows[0], rows[1], rows[1], rows[2]],
      widths = [w, w, w, w, w5],
      left = 960 - w - gap / 2,
      spine = left - 24,
      end = 686,
      draw = (g, keys, from) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, items[0]);
        line(spine, rows[0] - h / 2, spine, rows[0] + h / 2 + 10, { color: P.line, width: WEIGHT, alpha: lead });
        line(spine, rows[0] + h / 2 + 10, spine, end, { color: P.line, width: WEIGHT, alpha: lead });
        [
          [rows[0], left + 2 * w + gap, lead],
          [rows[1], xs[3], g * arrive(t, items[2] + 0.3)],
          [rows[2], 940, g * arrive(t, items[4] + 0.3)],
        ].forEach(([y, right, a]) =>
          line(spine, y + h / 2 + 10, right, y + h / 2 + 10, { color: P.line, width: WEIGHT, alpha: a }),
        );
        tiles.forEach((v, i) => {
          const a = g * (from === notEvidence && i === 0 ? arrive(t, notEvidence) : listArrive(t, items, i));
          box(xs[i] - widths[i] / 2, ys[i] - h / 2, widths[i], h, {
            fill: P.row,
            stroke: P.line,
            width: WEIGHT,
            alpha: a,
          });
          if (has("q" + i)) nameText(v, xs[i], ys[i], { alpha: a, size: NOTE });
        });
        if (has("leads")) {
          const l = g * arrive(t, leads);
          link(spine, end, L(904, 896), end, { width: WEIGHT, alpha: l, draw: { t, at: leads }, end: false });
          nameText(L("线索", "Leads"), 960, end, { alpha: l });
        }
        if (has("refused"))
          ruleRow(L("证据", "Evidence"), 960, 776, g * arrive(t, notEvidence), { kind: "refused", size: LABEL });
      },
      shots = [
        [edge(2), items[1], ["q0"]],
        [items[1], items[2], ["q0", "q1"]],
        [items[2], items[3], ["q1", "q2"]],
        [items[3], items[4], ["q2", "q3"]],
        [items[4], leads, ["q3", "q4"]],
        [leads, notEvidence, ["leads", "q4"]],
        [notEvidence, edge(3), ["leads", "refused", "q0"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys, from);
    });
  }

  // S3 — the records this period's work left: delegation, decision record, hypothesis, check; records of that kind.
  {
    const [leftBy, delegation, decision, hypothesis, check, such] = ats(s, [
        "left-by",
        "delegation",
        "decision-record",
        "hypothesis",
        "check",
        "such",
      ]),
      SHELF_X = [960, 640, 1280, 960],
      SHELF_Y = [L(290, 270), L(290, 270), L(290, 270), L(540, 584)],
      CARD = { w: 150, h: 140 },
      headY = L(510, 524),
      names = [
        L("委托", "The delegation"),
        L("决定记录", "The decision record"),
        L("事先写下的假设", "Hypothesis written down in advance"),
        L("提示历史数值改动的检查", "The check that flags changes to historical values"),
      ],
      anchors = [delegation, decision, hypothesis, check],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        illustrative(g * arrive(t, Math.min(delegation, leftBy)));
        if (has("head")) {
          const h = g * arrive(t, leftBy);
          nameText(L("研究员这一时期留下的", "All left by this period’s work"), 900, headY, { alpha: h });
          extensionTag(L(1060, 1152), headY, h, "left");
        }
        [0, 1, 2, 3].forEach((i) => {
          if (!has("c" + i)) return;
          const a = g * arrive(t, anchors[i]),
            x = SHELF_X[i] - CARD.w / 2,
            y = SHELF_Y[i],
            ch = CARD.h;
          box(x, y, CARD.w, ch, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: a, radius: 6 });
          if (i === 0) {
            stroke(
              () => {
                for (const k of [1, 2, 3]) {
                  ctx.moveTo(x + 18, y + (ch * k) / 4);
                  ctx.lineTo(x + CARD.w - 18, y + (ch * k) / 4);
                }
              },
              { color: P.line, width: WEIGHT, alpha: a },
            );
            box(x + 22, y + (ch * 3) / 4 + 10, 8, ch / 4 - 20, { fill: P.ink, alpha: a, radius: 2 });
          } else if (i === 1) {
            stroke(
              () => {
                ctx.moveTo(x + 24, y + 34);
                ctx.lineTo(x + CARD.w - 24, y + 34);
                ctx.lineTo(x + CARD.w - 24, y + 50);
                ctx.moveTo(x + 24, y + 34);
                ctx.lineTo(x + 24, y + 50);
                for (const k of [0, 1, 2]) {
                  ctx.moveTo(x + 30, y + 72 + k * 26);
                  ctx.lineTo(x + (k % 2 ? 96 : 120), y + 72 + k * 26);
                }
              },
              { color: P.ink, width: WEIGHT, alpha: a },
            );
          } else if (i === 2) {
            stroke(
              () => {
                for (const k of [0, 1]) {
                  ctx.moveTo(x + 30, y + 40 + k * 30);
                  ctx.lineTo(x + (k % 2 ? 96 : 120), y + 40 + k * 30);
                }
                for (const tx of [x + 52, x + 108]) {
                  ctx.moveTo(tx, y + 102);
                  ctx.lineTo(tx, y + 130);
                }
              },
              { color: P.ink, width: WEIGHT, alpha: a },
            );
            line(x + 22, y + 116, x + CARD.w - 22, y + 116, { color: P.line, width: WEIGHT, alpha: a });
          } else {
            tableMark(x + 22, y + 34, 84, 72, { alpha: a, rows: 2, cols: 2 });
            line(x + 28, y + 70, x + 100, y + 70, { color: P.ink, width: WEIGHT, alpha: a });
            line(x + 124, y + 40, x + 124, y + 100, { color: P.ink, width: WEIGHT, alpha: a });
          }
          nameText(names[i], SHELF_X[i], y + ch + 14, { alpha: a, size: NOTE, valign: "top" });
        });
        if (has("such")) {
          const k = g * arrive(t, such),
            label = L("这样的记录", "Records of that kind"),
            half = measure(label, LABEL) / 2 + 18,
            ly = L(784, 812);
          line(560, ly, 960 - half, ly, { color: P.evidence, width: WEIGHT, alpha: k });
          line(960 + half, ly, 1360, ly, { color: P.evidence, width: WEIGHT, alpha: k });
          nameText(label, 960, ly, { alpha: k, color: P.evidence });
        }
      },
      shots = en
        ? [
            [edge(3), decision, ["c0"]],
            [decision, hypothesis, ["c0", "c1"]],
            [hypothesis, check, ["c1", "c2"]],
            [check, leftBy, ["c2", "c3"]],
            [leftBy, such, ["head", "c0", "c1"]],
            [such, edge(4), ["head", "c3", "such"]],
          ]
        : [
            [edge(3), delegation, ["head"]],
            [delegation, decision, ["head", "c0"]],
            [decision, hypothesis, ["head", "c0", "c1"]],
            [hypothesis, check, ["head", "c1", "c2"]],
            [check, such, ["c1", "c2", "c3"]],
            [such, edge(4), ["head", "c3", "such"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
