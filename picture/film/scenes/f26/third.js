/* Scene 26, sentences 10 and 11: evidence flows one way — work records support a tier, tiers over several periods with
 * the responsibility actually carried support a change of grade; no tier may be set from one piece of work in place of
 * the period's records, and no grade from one period. Each sentence is one shot; sub-shots cut on a word of the
 * sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  builtLabel,
  documentMark,
  gearMark,
  later,
  recordMark,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { dot, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { flowingSince, scaleMark, scalesMark, turning } from "./marks.js";
import { ats } from "./parts.js";

const FLOW = {
    y: L(524, 520),
    records: L(654, 622),
    tier: L(861, 806),
    periods: L([1020, 1090, 1160], [972, 1042, 1112]),
    carried: L(1224, 1192),
    grade: L(1334, 1359),
    top: L(306, 316),
  },
  RECORDS_NAME = L("工作记录", "Work records"),
  GRADE_NAME = L("职级的变化", "A change of grade"),
  SH = FLOW.y + 190;

export function thirdShots(s, t, edge) {
  // S9 — evidence flows one way: records support a tier; tiers over periods with the responsibility carried support a grade.
  {
    const [oneWay, records, supportsTier, periods, carried, gradeChange] = ats(s, [
        "one-way",
        "records",
        "supports-tier",
        "periods",
        "carried",
        "grade-change",
      ]),
      head =
        (FLOW.records - measure(RECORDS_NAME) / 2 + FLOW.grade + measure(GRADE_NAME) / 2) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, oneWay);
        link(FLOW.records + L(0, 44), FLOW.y, FLOW.grade - 28, FLOW.y, {
          width: WEIGHT,
          alpha: lead,
          flowing: flowingSince(t, oneWay) + 0.4,
          end: false,
        });
        if (has("head"))
          nameText(L("证据只单向支撑", "Evidence flows one way"), head, FLOW.top, { alpha: lead });
        if (has("rec")) {
          const r = g * arrive(t, records);
          recordMark(FLOW.records - 32, FLOW.y - 40, 64, 80, { alpha: r, rows: 3 });
          nameText(RECORDS_NAME, FLOW.records, FLOW.y + 96, { alpha: r });
        }
        if (has("tier")) {
          const st = g * arrive(t, supportsTier);
          scaleMark(FLOW.tier, FLOW.y - 60, FLOW.y + 60, 5, { alpha: st, lit: 2 });
          nameText(L("评定等级", "A tier"), FLOW.tier, FLOW.y + 96, { alpha: st });
        }
        if (has("periods")) {
          const p = g * arrive(t, periods);
          scalesMark(FLOW.periods, FLOW.y - 60, FLOW.y - 4, 5, { alpha: p, lit: [2, 1, 1], tick: 10 });
          line(FLOW.periods[0] - 14, FLOW.y - 4, FLOW.periods[2] + 14, FLOW.y - 4, {
            color: P.ink,
            width: WEIGHT,
            alpha: p,
          });
          nameText(L("几个时期的评定等级", "Tiers over several periods"), FLOW.periods[1], L(FLOW.y + 100, FLOW.y + 50), {
            alpha: p,
            size: NOTE,
            valign: L("middle", "top"),
          });
        }
        if (has("carried")) {
          const c = g * arrive(t, carried);
          gearMark(FLOW.carried, FLOW.y - 110, 22, { alpha: c, turn: turning(t, carried) });
          link(FLOW.carried, FLOW.y - 82, FLOW.carried, FLOW.y - 6, {
            width: WEIGHT,
            alpha: c,
            draw: { t, at: carried },
            end: false,
          });
          builtLabel(
            t,
            L(["实际承担的责任"], ["The responsibility", "actually carried"]),
            [carried, ...(en ? [saidAt(s, "carried", "actually carried")] : [])],
            FLOW.carried - 46,
            FLOW.y - 110,
            { align: "right", alpha: g, size: NOTE },
          );
        }
        if (has("grade")) {
          const gr = g * arrive(t, gradeChange);
          scaleMark(FLOW.grade, FLOW.y - 60, FLOW.y + 60, 8, { alpha: gr });
          dot(FLOW.grade, FLOW.y + 9, 9, { color: P.ink, alpha: gr });
          dot(FLOW.grade, FLOW.y - 8, 9, { color: P.ink, alpha: g * later(t, gradeChange, 0.5) });
          nameText(GRADE_NAME, FLOW.grade, FLOW.y + 96, { alpha: gr });
        }
      },
      shots = en
        ? [
            [edge(9), records, ["head"]],
            [records, supportsTier, ["head", "rec"]],
            [supportsTier, periods, ["head", "rec", "tier"]],
            [periods, carried, ["head", "tier", "periods"]],
            [carried, gradeChange, ["periods", "carried"]],
            [gradeChange, edge(10), ["carried", "grade"]],
          ]
        : [
            [edge(9), records, ["head"]],
            [records, supportsTier, ["head", "rec"]],
            [supportsTier, periods, ["head", "rec", "tier"]],
            [periods, carried, ["head", "tier", "periods"]],
            [carried, gradeChange, ["head", "periods", "carried"]],
            [gradeChange, edge(10), ["periods", "carried", "grade"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S10 — two shortcuts refused: one piece of work in place of the period's records; one period setting a grade.
  {
    const [onePiece, inPlace, onePeriod] = ats(s, ["one-piece", "in-place", "one-period"]),
      x1 = (FLOW.records + 30 + FLOW.tier) / 2,
      x2 = (FLOW.periods[1] + 24 + FLOW.grade) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead10 = g * arrive(t, edge(10));
        if (has("tier")) {
          const tr = lead10;
          scaleMark(FLOW.tier, FLOW.y - 60, FLOW.y + 60, 5, { alpha: tr });
          nameText(L("评定等级", "A tier"), FLOW.tier, FLOW.y + 96, { alpha: tr });
        }
        if (has("piece")) {
          const one = g * arrive(t, onePiece);
          documentMark(FLOW.records - 22, SH - 28, 44, 56, { alpha: one, rows: 2 });
          nameText(L("一件工作", "One piece of work"), FLOW.records - 40, SH, {
            align: "right",
            alpha: one,
            size: NOTE,
          });
          link(FLOW.records + 30, SH, FLOW.tier, FLOW.y + 134, {
            width: WEIGHT,
            alpha: one,
            draw: { t, at: onePiece },
            route: "hv",
          });
        }
        if (has("inPlace")) {
          cross(x1, SH, 26, { alpha: g * later(t, inPlace, 0.2), width: WEIGHT });
          nameText(L("代替整个时期的记录", "In place of the period’s records"), x1, SH + 46, {
            alpha: g * arrive(t, inPlace),
            size: NOTE,
            valign: "top",
          });
        }
        if (has("grade")) {
          const gr = g * arrive(t, onePeriod);
          scaleMark(FLOW.grade, FLOW.y - 60, FLOW.y + 60, 8, { alpha: gr });
          nameText(L("职级", "Grade"), FLOW.grade, FLOW.y + 96, { alpha: gr });
        }
        if (has("op")) {
          const op = g * arrive(t, onePeriod);
          scaleMark(FLOW.periods[1], SH - 28, SH + 28, 5, { alpha: op, lit: 1, tick: 10 });
          nameText(L("一个时期", "One period"), FLOW.periods[1], SH - 44, { alpha: op });
          link(FLOW.periods[1] + 24, SH, FLOW.grade, FLOW.y + 134, {
            width: WEIGHT,
            alpha: op,
            draw: { t, at: onePeriod },
            route: "hv",
          });
          cross(x2, SH, 26, { alpha: g * later(t, onePeriod, 0.4), width: WEIGHT });
          nameText(L("凭一个时期确定职级", "Grade from one period"), x2, SH + 46, {
            alpha: op,
            size: NOTE,
            valign: "top",
          });
        }
      },
      shots = [
        [edge(10), onePiece, ["tier"]],
        [onePiece, inPlace, ["tier", "piece"]],
        [inPlace, onePeriod, ["tier", "piece", "inPlace"]],
        [onePeriod, edge(11), ["grade", "op"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
