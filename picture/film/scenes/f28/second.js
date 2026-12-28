/* Scene 28, sentences 4 to 6: the decision owner confirms the tier and tells the member in person, with the records it
 * rests on and the next step; a tier is seen by three only, never published with a name, placed in an Agent's file or
 * computed, and cited with period, scope and record; an anomaly in a metric is investigated through cases and
 * mechanisms, not equated with individual performance. Each sentence is one shot; sub-shots cut on a word of the
 * sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { path } from "../../drawing/strokes.js";
import { box, dot, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { turning } from "../f26/marks.js";
import { ats, inkRecord, refusedInk } from "./parts.js";

const ROW = { y: 604, h: 96, pad: 48, gap: 48, mid: L(982, 990) },
  TELL = {
    owner: L(502, 580),
    member: L(1462, 1400),
    row: 444,
    names: 372,
    way: 486,
  },
  SEE_X = [700, 960, 1220];

export function secondShots(s, t, edge) {
  const onlySeeCut = ats(s, ["only-see"])[0];
  // S3 — the decision owner confirms the tier, tells the member in person, with the records it rests on and the next step.
  {
    const [confirms, told, together] = ats(s, ["confirms", "told", "together"]),
      at2 = (id, word) => saidAt(s, id, word),
      cards = [
        [L("所依据的记录", "The records it rests on"), at2("told", L("记录", "records")), "rec"],
        [L("评定等级", "The tier"), at2("confirms", L("评定等级", "the tier")), "tier"],
        [L("下一步", "The next step"), at2("together", L("下一步", "next step")), "next"],
      ],
      widths = cards.map(([name]) => measure(name, NOTE) + 2 * ROW.pad),
      total = widths.reduce((a, b) => a + b, 0) + ROW.gap * (cards.length - 1),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          o = g * arrive(t, confirms),
          m = g * arrive(t, at2("told", L("本人", "member")));
        if (has("owner") && has("member"))
          link(TELL.owner, TELL.way, TELL.member, TELL.way, {
            color: P.authority,
            width: WEIGHT,
            alpha: g,
            end: false,
          });
        if (has("owner")) {
          personMark(TELL.owner, TELL.row, { color: P.authority, alpha: o });
          nameText(L("决策负责人", "The decision owner"), TELL.owner, TELL.names, { alpha: o });
        }
        if (has("member")) {
          personMark(TELL.member, TELL.row, { alpha: m });
          nameText(L("本人", "The member"), TELL.member, TELL.names, { alpha: m });
        }
        cards.reduce((x, [name, when, key], i) => {
          if (has(key))
            tile(name, x + widths[i] / 2, ROW.y, widths[i], g * arrive(t, when), {
              edge: P.line,
              h: ROW.h,
            });
          return x + widths[i] + ROW.gap;
        }, ROW.mid - total / 2);
      },
      shots = [
        [edge(3), told, ["owner", "tier"]],
        [told, together, ["member", "tier", "rec"]],
        [together, onlySeeCut, ["member", "tier", "next"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — the tier is seen by three only, cited with its period, scope and record, and three uses are refused.
  {
    const [onlySee, withName, agentFile, auto, cite, ...tags] = ats(s, [
        "only-see",
        "with-name",
        "agent-file",
        "auto",
        "cite",
        "period",
        "scope",
        "record",
      ]),
      who = [
        L("本人", "The member"),
        L("评定人", "The assessors"),
        L("决策负责人", "The decision owner"),
      ],
      tagNames = [L("时期", "Its period"), L("范围", "Scope"), L("记录", "Record")],
      leftRefusal = 700,
      middleRefusal = L(960, 1015),
      rightRefusal = L(1250, 1300),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          n = g * arrive(t, withName),
          f = g * arrive(t, agentFile),
          g2 = g * arrive(t, auto),
          c = g * arrive(t, cite);
        if (keys.some((k) => k.startsWith("p")))
          who.forEach((v, i) => {
            const a = g * (i || en ? later(t, onlySee, 0.25 * i) : arrive(t, onlySee)),
              x = SEE_X[i];
            personMark(x, 377, { alpha: a, color: i === 2 ? P.authority : P.ink });
            nameText(v, x, 431, { alpha: a, size: NOTE });
            link(x, 459, 960, 493, {
              width: WEIGHT,
              alpha: a,
              draw: { t, at: i || en ? onlySee + 0.25 * i : onlySee },
              route: "vhv",
              mid: 476,
              end: false,
            });
          });
        if (has("ref1")) {
          box(leftRefusal - 55, 655, 110, 60, { stroke: P.ink, width: WEIGHT, alpha: n, radius: 4 });
          line(leftRefusal - 37, 675, leftRefusal + 37, 675, { color: P.ink, width: WEIGHT, alpha: n });
          line(leftRefusal - 37, 695, leftRefusal + 11, 695, { color: P.ink, width: WEIGHT, alpha: n });
          refusedInk(L("连同姓名公布", "Published with a name"), leftRefusal, 755, { alpha: n, size: NOTE });
        }
        if (has("ref2")) {
          inkRecord(L(1220, 1270), L(636, 614), 52, 64, { alpha: f, rows: 2 });
          const ax = L(1290, 1340), ay = L(676, 654), ar = 12;
          path(
            [
              [ax, ay - ar],
              [ax + ar, ay],
              [ax, ay + ar],
              [ax - ar, ay],
              [ax, ay - ar],
            ],
            { color: P.ink, width: WEIGHT, alpha: f },
          );
          dot(ax, ay, 4, { color: P.ink, alpha: f });
          refusedInk(
            L("放进智能体读取的文件", ["Placed in a file", "an Agent reads"]),
            rightRefusal,
            L(755, 739),
            { alpha: f, size: NOTE },
          );
        }
        if (has("ref3")) {
          gearMark(middleRefusal, 685, 24, { alpha: g2, turn: turning(t, auto) });
          refusedInk(L("自动计算", "Computed automatically"), middleRefusal, 755, { alpha: g2, size: NOTE });
        }
        if (has("cite")) {
          force("must", 1016, 515, 26, c);
          nameText(L("引用时，必须连同", "Must be cited with"), 1036, 515, {
            align: "left",
            alpha: c,
            size: NOTE,
          });
        }
        tagNames.forEach((v, i) => {
          if (!has("t" + i)) return;
          const a = g * arrive(t, tags[i]);
          line(990, 553 + i * 30, 1022, 553 + i * 30, { color: P.line, width: WEIGHT, alpha: a });
          nameText(v, 1036, 553 + i * 30, { align: "left", alpha: a, size: NOTE });
        });
      },
      shots = [
        [onlySee, withName, ["p0", "p1", "p2"]],
        [withName, agentFile, ["ref1"]],
        [agentFile, auto, ["ref2"]],
        [auto, cite, ["ref3"]],
        [cite, tags[0], ["cite"]],
        [tags[0], tags[1], ["cite", "t0"]],
        [tags[1], tags[2], ["cite", "t1"]],
        [tags[2], edge(5), ["cite", "t2"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S5 — an anomaly in a metric must be investigated through cases and mechanisms, not equated directly with individual performance.
  {
    const [anomaly, equated] = ats(s, ["anomaly", "equated"]),
      Y = 560,
      AX = 760,
      page = 1000,
      gear = 1150,
      iy = Y - 120,
      mid = (page - 22 + gear + 26) / 2,
      must = L("必须借助案例和机制调查", "Must be investigated"),
      mAt = saidAt(s, "anomaly", L("必须", "must")),
      cAt = saidAt(s, "anomaly", L("案例", "cases")),
      gAt = saidAt(s, "anomaly", L("机制", "mechanisms")),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          a = g * Math.max(arrive(t, anomaly), arrive(t, edge(5))),
          e = g * arrive(t, equated),
          m = g * arrive(t, mAt),
          c = g * arrive(t, cAt),
          gg = g * arrive(t, gAt);
        if (has("metric")) {
          line(510, Y, 1410, Y, { color: P.line, width: WEIGHT, alpha: a });
          for (const x of [510, 1410]) line(x, Y - 10, x, Y + 10, { color: P.line, width: WEIGHT, alpha: a });
          nameText(L("指标", "A metric"), 1410, Y + 36, { align: "right", alpha: a, size: NOTE });
        }
        if (has("anomaly")) {
          line(AX, Y - 4, AX, Y - 106, { color: P.unknown, width: WEIGHT, alpha: a });
          dot(AX, Y - 120, 14, { color: P.unknown, alpha: a });
          nameText(L("异常", "An anomaly"), AX, Y - 180, { alpha: a, size: NOTE });
        }
        if (has("must")) {
          link(AX + 18, iy, page - 30, iy, {
            width: WEIGHT,
            alpha: m,
            draw: { t, at: mAt },
          });
          box(mid - measure(must, NOTE) / 2 - 32, iy - 60 - 15, 8, 30, { fill: P.ink, alpha: m, radius: 2 });
          nameText(must, mid, iy - 60, { alpha: m, size: NOTE });
        }
        if (has("cases")) {
          documentMark(page - 22, iy - 28, 44, 56, { alpha: c, rows: 3 });
          nameText(L("案例", "Cases"), page, iy + 60, { alpha: c, size: NOTE });
        }
        if (has("mechs")) {
          gearMark(gear, iy, 26, {
            alpha: gg,
            turn: turning(t, gAt, { from: Math.PI / 8, by: Math.PI / 4 }),
          });
          link(page + 30, iy, gear - 41, iy, { width: WEIGHT, alpha: gg, draw: { t, at: gAt } });
          nameText(L("机制", "Mechanisms"), gear, iy + 60, { alpha: gg, size: NOTE });
        }
        if (has("refused")) {
          link(AX, Y + 8, AX, Y + 100, { width: WEIGHT, alpha: e, draw: { t, at: equated } });
          refusedInk(L("直接等同于个人表现", "Equated directly with individual performance"), AX, Y + 130, {
            alpha: e,
            size: NOTE,
          });
        }
      },
      shots = [
        [edge(5), mAt, ["metric", "anomaly"]],
        [mAt, cAt, ["metric", "anomaly", "must"]],
        [cAt, gAt, ["metric", "anomaly", "cases"]],
        [gAt, equated, ["anomaly", "cases", "mechs"]],
        [equated, edge(6), ["cases", "mechs", "refused"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
