/* Scene 27, sentences 9 to 11: A and S look toward the next grade, and each requires B; for A the same item of
 * capability in two pieces of work; for S a responsibility delegated and carried for a full cycle; what A and S rest
 * on, and the value the result's users recorded. Each sentence is one shot; sub-shots cut on a word of the sentence,
 * and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  documentMark,
  force,
  gearMark,
  personMark,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check } from "../../drawing/symbols.js";
import { box, labelSize, line } from "filmkit/drawing/strokes.js";
import { beats } from "../../naming/lists.js";
import { LEADING, nameText, wholeOf } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { ramp } from "filmkit/timing/easing.js";
import { cycleRing, turning } from "../f26/marks.js";
import { ats, inkRecord } from "./parts.js";

const NEXT = { y: 380, from: 480, to: 1440 },
  OWN_Y = 690,
  A_X = L(730, 760),
  S_X = L(1250, 1220),
  TH = {
    a: L(565, 590),
    s: L(1290, 1280),
    top: L(307, 305),
    tile: L(293, 291),
    ga: L(860, 855),
    gs: L(1165, 1185),
  };

function letterTile(v, x, y, alpha, { edge = P.line } = {}) {
  if (alpha <= 0) return;
  box(x - 32, y - 30, 64, 60, { fill: P.row, stroke: edge, width: WEIGHT, alpha, radius: 8 });
  nameText(v, x, y, { alpha });
}

export function thirdShots(s, t, edge) {
  // S8 — A and S look toward the next grade, or the chief grade; each requires B; for A, the same item in two pieces.
  {
    const [aAndS, nextGrade, requiresB, forA, sameItem, twoPieces] = ats(s, [
        "a-and-s",
        "next-grade",
        "requires-b",
        "for-a",
        "same-item",
        "two-pieces",
      ]),
      chiefAt = cue(s, "首席", "the chief grade"),
      forS = at(s, "for-s"),
      draw = (g, keys, from) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, aAndS),
          n = g * arrive(t, nextGrade),
          b = g * arrive(t, requiresB),
          item = g * arrive(t, sameItem),
          two = g * arrive(t, twoPieces);
        line(NEXT.from, OWN_Y, NEXT.to, OWN_Y, { color: P.ink, width: WEIGHT, alpha: lead });
        line(NEXT.from, NEXT.y, NEXT.to, NEXT.y, { color: P.ink, width: WEIGHT, alpha: n });
        if (has("own"))
          nameText(L("本职级", "The member’s grade"), 960, OWN_Y + 52, { alpha: lead, size: NOTE });
        if (has("next"))
          nameText(L("上一职级", "The next grade"), 960, NEXT.y - 40, {
            alpha: !en && from === forA ? g * ramp(t, sameItem - 0.15, 0.4) : n,
            size: NOTE,
          });
        if (has("A")) {
          const aLead = from === twoPieces ? g * arrive(t, twoPieces) : lead;
          letterTile("A", A_X, 270, aLead);
          beats(t, A_X, 270, 46, [forA], { alpha: aLead });
        }
        if (has("S")) {
          letterTile("S", S_X, 270, lead);
          beats(t, S_X, 270, 46, [forS], { alpha: lead });
        }
        if (has("chief"))
          nameText(L("首席看决策负责人写明的标准", "The chief grade"), 960, NEXT.y - 84, {
            alpha: g * arrive(t, chiefAt),
            size: NOTE,
            color: P.muted,
          });
        if (has("B")) {
          letterTile("B", 980, OWN_Y - 44, b);
          check(1030, OWN_Y - 70, 26, { alpha: b, draw: { t, at: requiresB }, width: WEIGHT });
        }
        if (has("same")) {
          box(A_X - 13, NEXT.y - 13, 26, 26, {
            fill: P.ground,
            stroke: P.ink,
            width: WEIGHT,
            alpha: item,
            radius: 2,
          });
          nameText(L("同一项能力", "The same item of capability"), A_X, NEXT.y + 48, {
            alpha: item,
            size: NOTE,
          });
        }
        if (has("two")) {
          link(A_X, NEXT.y + 76, A_X, 500, {
            width: WEIGHT,
            alpha: Math.min(two, item),
            draw: { t, at: Math.max(twoPieces, sameItem) },
            end: false,
          });
          [A_X - 26, A_X + 26].forEach((x) => documentMark(x - 26, 504, 52, 64, { alpha: two, rows: 2 }));
          nameText(L("至少两件不同的工作", ["At least two different", "pieces of work"]), A_X, 604, {
            alpha: two,
            size: NOTE,
            valign: "top",
          });
        }
      },
      shots = en
        ? [
            [edge(8), nextGrade, ["A", "S"]],
            [nextGrade, requiresB, ["own", "next", "chief"]],
            [requiresB, forA, ["A", "S", "B"]],
            [forA, twoPieces, ["chief", "next"]],
            [twoPieces, sameItem, ["two", "next"]],
            [sameItem, edge(9), ["same", "next"]],
          ]
        : [
            [edge(8), nextGrade, ["A", "S"]],
            [nextGrade, requiresB, ["own", "next"]],
            [requiresB, forA, ["A", "S", "B"]],
            [forA, sameItem, ["chief", "next"]],
            [sameItem, twoPieces, ["same", "next"]],
            [twoPieces, edge(9), ["two", "same", "A"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys, from);
    });
  }

  // S9 — for S: a responsibility delegated to the member and carried for a full cycle; leading below senior does not count.
  {
    const [forS, responsibility, delegated, fullCycle, except] = ats(s, [
        "for-s",
        "responsibility",
        "delegated",
        "full-cycle",
        "except",
      ]),
      draw = (g, keys, from) => {
        const has = (k) => keys.includes(k),
          r = g * arrive(t, responsibility),
          d = g * arrive(t, delegated),
          c = g * arrive(t, fullCycle);
        line(NEXT.from, OWN_Y, NEXT.to, OWN_Y, { color: P.ink, width: WEIGHT, alpha: g });
        line(NEXT.from, NEXT.y, NEXT.to, NEXT.y, { color: P.ink, width: WEIGHT, alpha: g });
        if (has("S")) {
          letterTile("S", S_X, 270, g);
          beats(t, S_X, 270, 46, [forS], { alpha: g });
        }
        if (has("next"))
          nameText(L("上一职级", "The next grade"), 960, NEXT.y - 40, {
            alpha: en ? g : g * arrive(t, responsibility),
            size: NOTE,
          });
        if (has("resp")) {
          gearMark(S_X, NEXT.y, 18, { alpha: r });
          nameText(L("一项责任", "A responsibility"), S_X, NEXT.y + 48, {
            alpha: from === fullCycle ? g * arrive(t, fullCycle) : r,
            size: NOTE,
          });
        }
        if (has("deleg")) {
          link(S_X, NEXT.y + 76, S_X, 512, {
            color: P.authority,
            width: WEIGHT,
            alpha: Math.min(d, r),
            draw: { t, at: Math.max(delegated, responsibility) },
          });
          nameText(L("委托给本人", "Delegated"), S_X + 26, 470, {
            align: "left",
            alpha: d,
            size: NOTE,
            color: P.authority,
          });
          gearMark(S_X, 548, 20, { alpha: d, turn: turning(t, delegated) });
        }
        if (has("cycle")) {
          cycleRing(S_X, 548, 40, { alpha: c });
          nameText(L("一个完整周期", "Carried it for a full cycle"), S_X, 604, {
            alpha: c,
            size: NOTE,
            valign: "top",
          });
        }
        if (has("except"))
          nameText(
            L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]),
            L(S_X, S_X + 70),
            L(636, 548),
            {
              align: L("center", "left"),
              valign: L("top", "middle"),
              alpha: g * arrive(t, except),
              size: NOTE,
              color: P.muted,
            },
          );
      },
      shots = en
        ? [
            [edge(9), delegated, ["S", "next"]],
            [delegated, responsibility, ["S", "deleg", "resp"]],
            [responsibility, except, ["S", "deleg", "resp"]],
            [except, fullCycle, ["S", "except"]],
            [fullCycle, edge(10), ["cycle", "except"]],
          ]
        : [
            [edge(9), responsibility, ["S", "next"]],
            [responsibility, delegated, ["S", "resp"]],
            [delegated, fullCycle, ["S", "resp", "deleg"]],
            [fullCycle, except, ["S", "cycle", "resp"]],
            [except, edge(10), ["except", "cycle"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys, from);
    });
  }

  // S10 — what A and S rest on: for A three independent pieces of evidence from two pieces of work; for S the delegation
  // record and the full-cycle record; both on the value the users recorded. The five stand from their words to the
  // sentence's cut, the one being spoken in ink and the rest in muted ink.
  {
    const [aMust, three, twoWorks, sMust, delegationRecord, cycleRecord, value] = ats(s, [
        "a-must",
        "three-evidence",
        "two-works",
        "s-must",
        "delegation-record",
        "cycle-record",
        "value",
      ]),
      start = edge(10),
      evidence = en ? three : saidAt(s, "three-evidence", "独立的证据"),
      // The first requirement is one line in Chinese (the two authored lines set as one) and two lines in English.
      aFirst = L(["至少三件独立的证据，"], ["At least three independent", "pieces of evidence"]),
      aSecond = L("来自至少两件不同的工作", "From at least two different pieces of work"),
      aWhole = wholeOf(aFirst),
      step = labelSize(NOTE) * LEADING,
      dd = L(1, -17),
      dc = L(72, 17),
      sy = TH.top + L(210, 206),
      VX = L(1015, 1090),
      VY = TH.top + L(380, 368),
      g = shot(t, edge(10), edge(11));
    if (g > 0) {
      const lead = g * arrive(t, start),
        s = g * arrive(t, sMust - 0.15),
        e = g * arrive(t, evidence),
        w = g * arrive(t, twoWorks),
        dr = g * arrive(t, delegationRecord),
        cr = g * arrive(t, cycleRecord),
        v = g * arrive(t, value),
        cur1 = t >= evidence && t < twoWorks,
        cur2 = t >= twoWorks && t < delegationRecord,
        cur3 = t >= delegationRecord && t < cycleRecord,
        cur4 = t >= cycleRecord && t < value,
        cur5 = t >= value;
      line(440, 835, 1480, 835, { color: P.ink, width: WEIGHT, alpha: lead });
      nameText(L("本职级", "The member’s grade"), 1480, 810, { align: "right", alpha: lead, size: NOTE });
      letterTile("A", TH.a, TH.tile, lead);
      force("must", TH.a - 48, TH.tile, 44, lead);
      beats(t, TH.a, TH.tile, 46, [aMust], { alpha: lead });
      letterTile("S", TH.s, TH.tile, s);
      force("must", TH.s - 48, TH.tile, 44, s);
      beats(t, TH.s, TH.tile, 46, [sMust], { alpha: s });
      link(TH.a + 36, TH.tile, TH.ga, TH.top + 50, {
        width: WEIGHT,
        alpha: e,
        draw: { t, at: evidence },
        route: "hv",
        end: false,
      });
      [TH.ga - 40, TH.ga, TH.ga + 40].forEach((x) =>
        inkRecord(x - 24, TH.top + 56, 48, 60, { alpha: e, rows: 1 }),
      );
      aFirst.forEach((lineText, k) =>
        nameText(lineText, TH.ga, (en ? TH.top + 134 : sy - step) + k * step, {
          alpha: e,
          color: cur1 ? P.ink : P.muted,
          size: NOTE,
          valign: "top",
          whole: aWhole,
          set: "asreqs",
        }),
      );
      link(TH.ga, TH.top + L(244, 204), TH.ga, TH.top + L(262, 236), {
        width: WEIGHT,
        alpha: w,
        draw: { t, at: twoWorks },
        end: false,
      });
      documentMark(TH.ga - 44, TH.top + L(268, 242), 44, 52, { alpha: w, rows: 2 });
      documentMark(TH.ga, TH.top + L(268, 242), 44, 52, { alpha: w, rows: 2 });
      if (en)
        nameText(aSecond, TH.ga + 44, TH.top + 308, {
          align: "right",
          alpha: w,
          color: cur2 ? P.ink : P.muted,
          size: NOTE,
          valign: "top",
          set: "asreqs",
        });
      else
        // On the baseline of the two records' names, so the two requirements read as one row.
        nameText(aSecond, TH.ga, sy, {
          alpha: w,
          color: cur2 ? P.ink : P.muted,
          size: NOTE,
          valign: "top",
          set: "asreqs",
        });
      inkRecord(TH.gs - 130 + dd, TH.top + 56, 100, 120, { alpha: dr, rows: 3 });
      nameText(L("委托记录", ["Delegation", "record"]), TH.gs - 80 + dd, sy, {
        alpha: dr,
        color: cur3 ? P.ink : P.muted,
        size: NOTE,
        valign: "top",
        set: "asreqs",
      });
      inkRecord(TH.gs + 30 + dc, TH.top + 56, 100, 120, { alpha: cr, rows: 3 });
      cycleRing(TH.gs + 80 + dc, TH.top + 116, 74, { alpha: cr });
      nameText(
        L("这项责任一个完整周期的记录", ["Full-cycle record", "of the responsibility"]),
        TH.gs + L(100, 80) + dc,
        sy,
        { alpha: cr, color: cur4 ? P.ink : P.muted, size: NOTE, valign: "top", set: "asreqs" },
      );
      personMark(VX - 30, VY, { alpha: v });
      inkRecord(VX + 6, VY - 34, 52, 66, { alpha: v, rows: 2 });
      if (en)
        link(VX - 30, VY - 38, TH.ga + 56, TH.top + 280, {
          width: WEIGHT,
          alpha: v,
          draw: { t, at: value },
          route: "vh",
        });
      else
        link(VX - 60, VY, TH.ga + 56, TH.top + 282, {
          width: WEIGHT,
          alpha: v,
          draw: { t, at: value },
          route: "hv",
        });
      link(VX + 68, VY, TH.gs + 80 + dc, TH.top + L(300, 330), {
        width: WEIGHT,
        alpha: v,
        draw: { t, at: value },
        route: "hv",
      });
      nameText(L("使用者记下的价值", ["The users of the result", "must record its value"]), VX, VY + 50, {
        alpha: v,
        color: cur5 ? P.ink : P.muted,
        size: NOTE,
        valign: "top",
        set: "asreqs",
      });
    }
  }
}
