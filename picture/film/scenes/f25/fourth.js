/* Scene 25, sentence 11: when goals conflict, priorities drift, resources run short, decisions stall or interfaces
 * mislead, the management system should be repaired before a member's capability is blamed (Chinese lists three of
 * the five cases and names the other two by name in the guidelines). One shot with sub-shots on the words; names hold
 * to three rows with one role colour, the should bar alone in authority gold. */

import { PLACE, WEIGHT, arrive, force, later, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { ats } from "./parts.js";

const CASE = L(
    { x: [720, 1200, 960], y: [410, 410, 524], w: 290 },
    { x: [815, 1105, 670, 960, 1250], y: [410, 410, 524, 524, 524], w: 260 },
  ),
  CASE_H = 84,
  REP = { x: 960, repair: 670 },
  WAY_TOP = CASE.y.at(-1) + CASE_H / 2;

export function fourthShots(s, t, edge) {
  const [conflict, short, stall, should, repair, blame] = ats(s, [
      "conflict",
      "short",
      "stall",
      "should",
      "repair",
      "blame",
    ]),
    row = CASE.x.slice(2),
    rowLeft = Math.min(...row) - CASE.w / 2,
    rowRight = Math.max(...row) + CASE.w / 2,
    draw = (g, keys) => {
      const has = (k) => keys.includes(k),
        r = g * arrive(t, repair),
        sh = g * arrive(t, should);
      line(rowLeft, WAY_TOP, rowRight, WAY_TOP, {
        color: P.line,
        width: WEIGHT,
        alpha: g * arrive(t, en ? repair : conflict),
      });
      if (en) {
        const named = [conflict, at(s, "drift"), short, stall, at(s, "mislead")],
          caseNames = [
            "Goals conflict",
            "Priorities drift",
            "Resources run short",
            "Decisions stall",
            "Interfaces mislead",
          ];
        caseNames.forEach((name, i) => {
          const x = CASE.x[i],
            y = CASE.y[i],
            a = g * arrive(t, named[i]),
            cur = t >= named[i] && t < (named[i + 1] ?? Infinity);
          if (has("c" + i)) {
            box(x - CASE.w / 2, y - CASE_H / 2, CASE.w, CASE_H, {
              stroke: P.ink,
              width: WEIGHT,
              alpha: g * PLACE * (1 - a),
              radius: 8,
            });
            tile(name, x, y, CASE.w, a, {
              edge: P.ink,
              h: CASE_H,
              color: cur ? P.ink : P.muted,
              set: "cases",
            });
          } else if (has("ph"))
            box(x - CASE.w / 2, y - CASE_H / 2, CASE.w, CASE_H, {
              stroke: P.ink,
              width: WEIGHT,
              alpha: g * PLACE,
              radius: 8,
            });
        });
      } else {
        const further = at(s, "further"),
          fx = CASE.x[2] + CASE.w / 2 + 25;
        [
          [conflict, "目标冲突"],
          [short, "资源不足"],
          [stall, "决定停滞"],
        ].forEach(([when, name], i) => {
          if (!has("c" + i)) return;
          tile(name, CASE.x[i], CASE.y[i], CASE.w, g * arrive(t, when), {
            edge: P.ink,
            h: CASE_H,
          });
        });
        if (has("furtherH"))
          nameText("其他情形", fx, CASE.y[2] - 30, {
            align: "left",
            alpha: g * arrive(t, further),
            size: NOTE,
          });
        if (has("f0"))
          nameText("优先级反复变动", fx, CASE.y[2] + 12, {
            align: "left",
            alpha: g * later(t, further, 0.15),
            size: NOTE,
            color: P.muted,
          });
        if (has("f1"))
          nameText("接口让人误判", fx, CASE.y[2] + 50, {
            align: "left",
            alpha: g * later(t, further, 0.3),
            size: NOTE,
            color: P.muted,
          });
      }
      if (en && has("ph") && !has("c0"))
        nameText("Five situations", 960, 340, { alpha: g * arrive(t, edge(10)) });
      if (has("should")) {
        const wayAt = L(repair, conflict);
        link(REP.x, WAY_TOP, REP.x, REP.repair - L(40, 56), {
          width: WEIGHT,
          alpha: g * arrive(t, wayAt),
          draw: { t, at: wayAt },
        });
        force("should", en ? enShouldLeft() : REP.x - 130 - 30, REP.repair, 64, sh);
      }
      if (!en && has("blame"))
        tile("归咎于成员的能力", REP.x - 340, REP.repair, 280, g * arrive(t, blame), { });
      if (!en && has("repair")) tile("先修复管理体系", REP.x, REP.repair, 260, r, { edge: P.ink });
      if (en && (has("rule1") || has("rule2") || has("should"))) {
        const line1 = "The management system should be repaired",
          line2 = "before a member’s capability is blamed",
          wide = Math.max(measure(line1, NOTE), measure(line2, NOTE)) + 2,
          left = REP.x - (wide + 48) / 2;
        box(left, REP.repair - 48, wide + 48, 96, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: r, radius: 8 });
        if (has("rule1"))
          nameText(line1, REP.x, REP.repair - 14, { align: "center", alpha: r, size: NOTE, color: P.ink });
        if (has("rule2"))
          nameText(line2, REP.x, REP.repair + 18, {
            align: "center",
            alpha: sh,
            size: NOTE,
            color: P.ink,
          });
      }
    };
  // The English should bar stands 30 px left of the rule box.
  function enShouldLeft() {
    const line1 = "The management system should be repaired",
      line2 = "before a member’s capability is blamed",
      wide = Math.max(measure(line1, NOTE), measure(line2, NOTE)) + 2,
      left = REP.x - (wide + 48) / 2;
    return left - 30;
  }
  const shots = en
    ? [
        [edge(10), repair, ["ph"]],
        [repair, should, ["ph", "rule1", "should"]],
        [should, blame, ["rule1", "rule2", "should"]],
        [blame, conflict, ["rule1", "rule2", "should"]],
        [conflict, at(s, "drift"), ["rule1", "rule2", "c0", "should"]],
        [at(s, "drift"), short, ["rule1", "c0", "c1", "should"]],
        [short, stall, ["c0", "c1", "c2"]],
        [stall, at(s, "mislead"), ["c0", "c1", "c2", "c3"]],
        [at(s, "mislead"), null, ["c0", "c1", "c2", "c3", "c4"]],
      ]
    : [
        [conflict, short, ["c0"]],
        [short, stall, ["c0", "c1"]],
        [stall, blame, ["c0", "c1", "c2"]],
        [blame, should, ["c1", "c2", "blame"]],
        [should, repair, ["c2", "blame", "should", "repair"]],
        [repair, at(s, "further"), ["c2", "blame", "should", "repair"]],
        [at(s, "further"), at(s, "further") + 0.3, ["blame", "should", "repair", "furtherH"]],
        [at(s, "further") + 0.3, null, ["repair", "f0", "f1"]],
      ];
  shots.forEach(([from, to, keys]) => {
    const g = shot(t, from, to);
    if (g > 0) draw(g, keys);
  });
}
