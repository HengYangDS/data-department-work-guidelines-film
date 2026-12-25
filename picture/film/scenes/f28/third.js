/* Scene 28, sentences 7 to 9: a member may be promoted after S or A in at least two consecutive periods while carrying
 * a next-grade responsibility in actual work; entering senior or expert also asks for work that holds in others' hands,
 * and a member who keeps what they know cannot show it; the grades page lists the steps, requirements, five tiers and
 * hiring bar. Each sentence is one shot; sub-shots cut on a word of the sentence, and names hold to three rows beside
 * the running head. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  builtLabel,
  documentMark,
  gearMark,
  personMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { ctx } from "../../canvas.js";
import { box, fill, labelSize, line, stroke, text } from "filmkit/drawing/strokes.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { turning } from "../f26/marks.js";
import { ats, inkRecord } from "./parts.js";

const PERIODS = [630, 810, 990, 1170],
  STEP_X = [...Array(8)].map((_, k) => 470 + k * 140),
  HELD = {
    name: 296,
    pages: [888, 336, 72, 112],
    bar: 500,
    cols: L([680, 1240], [720, 1240]),
    hang: 536,
    names: 652,
  },
  KEEP = {
    person: [812, 620],
    record: [962, 520, 116, 150],
    none: [1202, 300, 116, 220],
    name: 702,
    absent: L(236, 266),
  },
  KEEP_DX = en ? 0 : -100,
  COL_X = [770, 1150],
  ROW_TOP = [392, 628],
  PAGE = { w: 90, h: 128 },
  TRUNK = { x: 960, bar: 368, low: ROW_TOP[1] + PAGE.h / 2 },
  at4 = (i) => [COL_X[i % 2], ROW_TOP[Math.floor(i / 2)]],
  ROWS = [5, 8, 5, 0];

export function thirdShots(s, t, edge) {
  // S6 — promotion after S or A in at least two consecutive periods while carrying a next-grade responsibility.
  {
    const [consecutive, sOrA, actual, carrying, promoted, except] = ats(s, [
        "consecutive",
        "s-or-a",
        "actual",
        "carrying",
        "promoted",
        "except",
      ]),
      mid = (PERIODS[1] + PERIODS[3]) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          c0 = g * arrive(t, consecutive),
          c = g * arrive(t, consecutive),
          sa = g * arrive(t, sOrA),
          tier = g * arrive(t, saidAt(s, "s-or-a", L("S 或 A", "S or A"))),
          r = g * arrive(t, carrying),
          a = g * arrive(t, actual),
          pr = g * arrive(t, promoted),
          dx = L(40, 0);
        ctx.save();
        ctx.translate(0, L(-14, -30));
        if (has("line")) {
          line(PERIODS[0] - 20, 500, 1310, 500, { color: P.line, width: WEIGHT, alpha: c });
          for (const x of PERIODS) line(x, 484, x, 516, { color: P.ink, width: WEIGHT, alpha: c });
          line(PERIODS[1] + 10, 540, PERIODS[3] - 10, 540, { color: P.ink, width: WEIGHT, alpha: c });
          nameText(L("连续至少两个时期", "In at least two consecutive periods"), mid, 574, {
            alpha: c,
            size: NOTE,
          });
        }
        if (has("sa"))
          nameText(L("在本职级评定为 S 或 A", "Reaching S or A at their grade"), mid, 376, {
            alpha: sa,
            size: NOTE,
          });
        if (has("tier"))
          for (const x of [(PERIODS[1] + PERIODS[2]) / 2, (PERIODS[2] + PERIODS[3]) / 2]) {
            box(x - 70, 412, 140, 62, {
              fill: P.row,
              stroke: P.line,
              width: WEIGHT,
              alpha: L(tier, sa),
              radius: 8,
            });
            nameText(L("S 或 A", "S or A"), x, 443, { alpha: tier });
          }
        if (has("reply")) {
          line(800 + dx, 742, 1000 + dx, 742, { color: P.ink, width: WEIGHT, alpha: r });
          gearMark(900 + dx, 702, 22, { alpha: r, turn: turning(t, carrying) });
          const ofAt = en
            ? (s.words.find((w) => w.text === "of" && w.start >= carrying)?.start ?? carrying + 1.5)
            : carrying;
          builtLabel(
            t,
            L("承担上一职级的一项责任", ["Carrying a responsibility", "of the next grade"]),
            en ? [carrying, ofAt] : [carrying],
            776 + dx,
            702,
            { align: "right", alpha: g, size: NOTE },
          );
        }
        if (has("actual"))
          nameText(L("在实际工作中", "In actual work"), 776 + dx, L(652, 636), {
            align: "right",
            alpha: a,
            size: NOTE,
            color: P.muted,
          });
        if (has("except"))
          nameText(
            L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]),
            L(1035, 776) + dx,
            L(702, 770),
            {
              align: L("left", "right"),
              alpha: g * arrive(t, except),
              size: NOTE,
              color: P.muted,
            },
          );
        line(1020 + dx, 652, 1220 + dx, 652, { color: P.ink, width: WEIGHT, alpha: pr * (has("promoted") ? 1 : 0) });
        if (has("promoted")) nameText(L("晋升", "May be promoted"), 1120 + dx, 624, { alpha: pr });
        link(1010 + dx, 742, 1010 + dx, 652, {
          color: P.authority,
          width: WEIGHT,
          alpha: pr * (has("promoted") ? 1 : 0),
          draw: { t, at: promoted },
        });
        ctx.restore();
      },
      shots = en
        ? [
            [edge(6), sOrA, ["promoted"]],
            [sOrA, consecutive, ["sa", "tier"]],
            [consecutive, carrying, ["tier", "line"]],
            [carrying, actual, ["reply"]],
            [actual, except, ["actual", "reply"]],
            [except, edge(7), ["except", "promoted"]],
          ]
        : [
            [edge(6), sOrA, ["line"]],
            [sOrA, actual, ["sa", "tier"]],
            [actual, carrying, ["actual"]],
            [carrying, promoted, ["actual", "reply"]],
            [promoted, except, ["promoted", "reply"]],
            [except, edge(7), ["except"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S7 — entering senior or expert asks for work that holds in others' hands; a member who keeps what they know cannot show it.
  {
    const [senior, expert, further, adopted, holds, keeps, noProof] = ats(s, [
        "senior",
        "expert",
        "further",
        "adopted",
        "holds",
        "keeps",
        "no-proof",
      ]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * Math.max(arrive(t, Math.min(senior, expert)), arrive(t, edge(7))),
          named = [g * arrive(t, senior), g * arrive(t, expert)],
          a = g * arrive(t, further),
          m = g * arrive(t, adopted),
          h = g * arrive(t, holds),
          ka = g * arrive(t, keeps),
          b = g * arrive(t, noProof);
        const namedSteps = [4, 6].filter((_, i) => has("g" + i));
        if (namedSteps.length)
          stroke(
            () => {
              for (const k of namedSteps) {
                ctx.moveTo(STEP_X[k] - 40, 640 - k * 30);
                ctx.lineTo(STEP_X[k] + 40, 640 - k * 30);
              }
            },
            { color: P.ink, width: WEIGHT, alpha: lead },
          );
        const recs = [4, 6].map((k) => [STEP_X[k] - 24, 640 - k * 30 - 136]);
        if (has("need")) {
          fill(
            () => {
              for (const [x, y] of recs) ctx.roundRect(x, y, 48, 60, 6);
            },
            { color: P.row, alpha: named[0] },
          );
          stroke(
            () => {
              for (const [x, y] of recs) {
                ctx.roundRect(x, y, 48, 60, 6);
                for (let i = 0; i < 2; i++) {
                  const ry = y + 60 * (0.3 + (i * 0.5) / 2);
                  ctx.moveTo(x + 48 * 0.18, ry);
                  ctx.lineTo(x + 48 * (i % 2 ? 0.6 : 0.82), ry);
                }
              }
            },
            { color: P.ink, width: WEIGHT, alpha: named[0] },
          );
        }
        [4, 6].forEach((k, i) => {
          if (has("g" + i))
            nameText(L(["高级", "专家"][i], ["Senior", "Expert"][i]), STEP_X[k], 680, {
              alpha: named[i],
            });
        });
        if (has("need"))
          nameText(L("另有证据要求", "Requires further evidence"), 960, 220, { alpha: named[0] });
        if (has("title"))
          nameText(L("交给别人后依然可用的工作", "Work that holds in others’ hands"), 960, HELD.name, {
            alpha: a,
          });
        const [px, py, pw, ph] = HELD.pages;
        if (has("title")) {
          [px, px + pw].forEach((x) => documentMark(x, py, pw, ph, { alpha: a, rows: 3 }));
          link(960, py + ph + 4, 960, HELD.bar, { width: WEIGHT, alpha: a, draw: { t, at: further }, end: false });
          line(HELD.cols[0], HELD.bar, HELD.cols[1], HELD.bar, { color: P.line, width: WEIGHT, alpha: a });
        }
        const [left, right] = HELD.cols;
        if (has("ex1")) {
          link(left, HELD.bar, left, HELD.hang, { width: WEIGHT, alpha: m, draw: { t, at: adopted }, end: false });
          documentMark(left - 66, 556, 48, 64, { alpha: m, rows: 2 });
          personMark(left + 30, 594, { alpha: m });
        }
        if (has("ex2")) {
          link(right, HELD.bar, right, HELD.hang, { width: WEIGHT, alpha: h, draw: { t, at: holds }, end: false });
          inkRecord(right - 62, 548, 52, 80, { alpha: h, rows: 3 });
          box(right + 10, 548, 52, 80, { stroke: P.ink, width: WEIGHT, alpha: h, radius: 6, dash: [10, 8] });
        }
        if (has("ex1"))
          nameText(L("别人已经采用的方法", "A method another person adopted"), left, HELD.names, {
            alpha: m,
            size: NOTE,
            valign: "top",
          });
        if (has("ex2"))
          nameText(
            L("本人不在时仍然有效的标准", ["A standard that holds", "without the member there"]),
            right,
            HELD.names,
            { alpha: h, size: NOTE, valign: "top" },
          );
        if (has("keep")) {
          personMark(KEEP.person[0], KEEP.person[1], { alpha: ka });
          const [rx, ry, rw, rh] = KEEP.record;
          inkRecord(rx, ry, rw, rh, { alpha: ka, rows: 2 });
          nameText(L("不与人分享所知的人", "A member who keeps what they know"), KEEP.person[0], KEEP.name, {
            alpha: ka,
            size: NOTE,
            valign: "top",
          });
        }
        if (has("absent")) {
          const [nx, ny, nw, nh] = KEEP.none;
          box(nx + KEEP_DX, ny, nw, nh, {
            stroke: P.ink,
            width: WEIGHT,
            alpha: b,
            radius: 6,
            dash: [10, 8],
          });
          nameText(en ? "Cannot show this evidence" : ["无法提供", "这样的证据"], nx + nw / 2 + KEEP_DX, KEEP.absent, {
            alpha: b,
            size: NOTE,
            valign: "top",
          });
        }
      },
      shots = [
        [edge(7), further, ["g0", "g1", "need"]],
        [further, adopted, ["need", "title"]],
        [adopted, holds, ["title", "ex1"]],
        [holds, keeps, ["title", "ex2"]],
        [keeps, noProof, ["title", "keep"]],
        [noProof, edge(8), ["title", "keep", "absent"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S8 — the grades page lists the steps of assessment, each grade's requirements, the five tiers and the hiring bar.
  {
    const [steps, ...lists] = ats(s, ["steps", "grade-reqs", "five-tiers", "hiring"]),
      [guidelines] = ats(s, ["in-guidelines"]),
      open = Math.min(steps, guidelines),
      names = L(
        [["评定的步骤"], ["各职级的要求"], ["五个评定等级的定义"], ["招聘的标准"]],
        [["The steps of assessment"], ["Each grade’s requirements"], ["The five tiers"], ["The hiring bar"]],
      ),
      stepSize = labelSize(NOTE) * 1.3,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          p = g * arrive(t, open);
        if (has("tile"))
          tile(L("职级、评定等级与成长", "Grades, Tiers, and Growth"), 960, 300, 384, p, {
            edge: P.authority,
            h: 72,
          });
        link(TRUNK.x, 338, TRUNK.x, TRUNK.bar, { width: WEIGHT, alpha: p, draw: { t, at: open }, end: false });
        line(COL_X[0], TRUNK.bar, COL_X[1], TRUNK.bar, { color: P.line, width: WEIGHT, alpha: p });
        line(TRUNK.x, TRUNK.bar, TRUNK.x, TRUNK.low, { color: P.line, width: WEIGHT, alpha: p });
        [steps, ...lists].forEach((when, i) => {
          if (!has("s" + i)) return;
          const a = g * arrive(t, when),
            [cx, y] = at4(i),
            x = cx - PAGE.w / 2;
          if (i < 2) line(cx, TRUNK.bar, cx, y - 4, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
          else
            line(TRUNK.x, TRUNK.low, i % 2 ? x - 4 : x + PAGE.w + 4, TRUNK.low, {
              color: P.line,
              width: WEIGHT,
              alpha: Math.min(a, p),
            });
          documentMark(x, y, PAGE.w, PAGE.h, { alpha: a, rows: ROWS[i] ? 0 : 3 });
          for (let k = 0; k < ROWS[i]; k++) {
            const ry = y + 26 + (k * 82) / ROWS[i];
            line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
          }
          if (has("s" + i)) {
            const whole = names[i].join(L("", " "));
            names[i].forEach((v, k) =>
              text(v, cx, y + PAGE.h + 36 + k * stepSize, NOTE, {
                align: "center",
                alpha: a,
                whole,
              }),
            );
          }
          beats(t, cx, y + PAGE.h / 2, 70, [Math.max(guidelines, arriveAt(when) + 0.4)], { alpha: a });
        });
      },
      shots = en
        ? [
            [edge(8), steps, ["tile"]],
            [steps, lists[0], ["tile", "s0"]],
            [lists[0], lists[1], ["tile", "s1"]],
            [lists[1], lists[2], ["tile", "s2"]],
            [lists[2], null, ["tile", "s3"]],
          ]
        : [
            [edge(8), lists[0], ["tile", "s0"]],
            [lists[0], lists[1], ["tile", "s1"]],
            [lists[1], lists[2], ["tile", "s2"]],
            [lists[2], null, ["tile", "s3"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
