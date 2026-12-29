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
import { en, L, word, wordLines } from "../../wording.js";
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
        [word("scenes.f28.second.01"), at2("told", word("scenes.f28.second.02")), "rec"],
        [word("scenes.f28.second.03"), at2("confirms", word("scenes.f28.second.04")), "tier"],
        [word("scenes.f28.second.05"), at2("together", word("scenes.f28.second.06")), "next"],
      ],
      widths = cards.map(([name]) => measure(name, NOTE) + 2 * ROW.pad),
      total = widths.reduce((a, b) => a + b, 0) + ROW.gap * (cards.length - 1),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          o = g * arrive(t, confirms),
          m = g * arrive(t, at2("told", word("scenes.f28.second.07")));
        if (has("owner") && has("member"))
          link(TELL.owner, TELL.way, TELL.member, TELL.way, {
            color: P.authority,
            width: WEIGHT,
            alpha: g,
            end: false,
          });
        if (has("owner")) {
          personMark(TELL.owner, TELL.row, { color: P.authority, alpha: o });
          nameText(word("scenes.f25.second.11"), TELL.owner, TELL.names, { alpha: o });
        }
        if (has("member")) {
          personMark(TELL.member, TELL.row, { alpha: m });
          nameText(word("scenes.f28.second.08"), TELL.member, TELL.names, { alpha: m });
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

  // S4 — the tier is seen by three only, cited with its period, scope and record, and three uses are refused. Every
  // name stands from its word to the sentence's cut, the one being spoken in ink and the rest in muted ink.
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
        word("scenes.f28.second.08"),
        word("scenes.f28.second.09"),
        word("scenes.f25.second.11"),
      ],
      tagNames = [word("scenes.f28.second.10"), word("scenes.f04.scene.05"), word("scenes.f28.second.11")],
      leftRefusal = 700,
      middleRefusal = L(960, 1015),
      rightRefusal = L(1250, 1300),
      g = shot(t, edge(4), edge(5));
    if (g > 0) {
      const n = g * arrive(t, withName),
        f = g * arrive(t, agentFile),
        g2 = g * arrive(t, auto),
        c = g * arrive(t, cite),
        readers = who.map((_, i) => (i || en ? later(t, onlySee, 0.25 * i) : arrive(t, onlySee))),
        curRef1 = t >= withName && t < agentFile,
        curRef2 = t >= agentFile && t < auto,
        curRef3 = t >= auto && t < cite;
      who.forEach((v, i) => {
        const ra = readers[i],
          a = g * ra,
          x = SEE_X[i],
          cur = ra > 0 && (i === 2 || readers[i + 1] <= 0) && t < withName;
        personMark(x, 377, { alpha: a, color: i === 2 ? P.authority : P.ink });
        nameText(v, x, 431, { alpha: a, color: cur ? P.ink : P.muted, size: NOTE, set: "seers" });
        link(x, 459, 960, 493, {
          width: WEIGHT,
          alpha: a,
          draw: { t, at: i || en ? onlySee + 0.25 * i : onlySee },
          route: "vhv",
          mid: 476,
          end: false,
        });
      });
      box(leftRefusal - 55, 655, 110, 60, { stroke: P.ink, width: WEIGHT, alpha: n, radius: 4 });
      line(leftRefusal - 37, 675, leftRefusal + 37, 675, { color: P.ink, width: WEIGHT, alpha: n });
      line(leftRefusal - 37, 695, leftRefusal + 11, 695, { color: P.ink, width: WEIGHT, alpha: n });
      refusedInk(word("scenes.f28.second.12"), leftRefusal, 755, {
        alpha: n,
        size: NOTE,
        color: curRef1 ? P.ink : P.muted,
        set: "refusals",
      });
      inkRecord(L(1220, 1270), L(636, 614), 52, 64, { alpha: f, rows: 2 });
      {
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
      }
      refusedInk(
        en ? wordLines("scenes.f28.second.13") : word("scenes.f28.second.13"),
        rightRefusal,
        L(755, 739),
        { alpha: f, size: NOTE, color: curRef2 ? P.ink : P.muted, set: "refusals" },
      );
      gearMark(middleRefusal, 685, 24, { alpha: g2, turn: turning(t, auto) });
      refusedInk(word("scenes.f28.second.14"), middleRefusal, 755, {
        alpha: g2,
        size: NOTE,
        color: curRef3 ? P.ink : P.muted,
        set: "refusals",
      });
      force("must", 1016, 515, 26, c);
      nameText(word("scenes.f28.second.15"), 1036, 515, {
        align: "left",
        alpha: c,
        size: NOTE,
      });
      tagNames.forEach((v, i) => {
        const a = g * arrive(t, tags[i]),
          cur = t >= tags[i] && (i < 2 ? t < tags[i + 1] : true);
        line(990, 553 + i * 30, 1022, 553 + i * 30, { color: P.line, width: WEIGHT, alpha: a });
        nameText(v, 1036, 553 + i * 30, {
          align: "left",
          alpha: a,
          color: cur ? P.ink : P.muted,
          size: NOTE,
          set: "tags",
        });
      });
    }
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
      must = word("scenes.f28.second.16"),
      mAt = saidAt(s, "anomaly", word("scenes.f28.second.17")),
      cAt = saidAt(s, "anomaly", word("scenes.f28.second.18")),
      gAt = saidAt(s, "anomaly", word("scenes.f28.second.19")),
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
          nameText(word("scenes.f28.second.20"), 1410, Y + 36, { align: "right", alpha: a, size: NOTE });
        }
        if (has("anomaly")) {
          line(AX, Y - 4, AX, Y - 106, { color: P.unknown, width: WEIGHT, alpha: a });
          dot(AX, Y - 120, 14, { color: P.unknown, alpha: a });
          nameText(word("scenes.f28.second.21"), AX, Y - 180, { alpha: a, size: NOTE });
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
          nameText(word("scenes.f28.second.22"), page, iy + 60, { alpha: c, size: NOTE });
        }
        if (has("mechs")) {
          gearMark(gear, iy, 26, {
            alpha: gg,
            turn: turning(t, gAt, { from: Math.PI / 8, by: Math.PI / 4 }),
          });
          link(page + 30, iy, gear - 41, iy, { width: WEIGHT, alpha: gg, draw: { t, at: gAt } });
          nameText(word("scenes.f28.second.23"), gear, iy + 60, { alpha: gg, size: NOTE });
        }
        if (has("refused")) {
          link(AX, Y + 8, AX, Y + 100, { width: WEIGHT, alpha: e, draw: { t, at: equated } });
          refusedInk(word("scenes.f28.second.24"), AX, Y + 130, {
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
