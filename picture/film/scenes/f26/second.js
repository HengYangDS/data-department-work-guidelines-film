/* Scene 26, sentences 6 to 9: the department judges one piece of work separately from a member over a period, each by
 * its own standard; a work score judges one piece of work's delivery risk and a tier one period's work at the member's
 * own grade; a grade states the responsibility the member has shown they can reliably carry; all three rest only on
 * the work the member did. Each sentence is one shot; sub-shots cut on a word of the sentence, and names hold to three
 * rows beside the running head. */

import {
  WEIGHT,
  arrive,
  balanceMark,
  builtLabel,
  documentMark,
  personMark,
  pileMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { partTimes } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { periodTicks, scaleMark } from "./marks.js";
import { ats } from "./parts.js";

const COL = {
    work: L(560, 565),
    divider: L(840, 777),
    member: L(1260, 1188),
    tier: L(1120, 990),
    grade: L(1400, 1386),
  },
  RULER = { top: 590, bottom: 690 },
  REST_X = [760, 960, 1160],
  overAPeriod = (s) =>
    partTimes(s, "member-period", ["A member’s competence and performance", "over a period"])[1];

export function secondShots(s, t, edge) {
  // S5 — the department judges one piece of work apart from a member's period, each by its own standard.
  {
    const [department, piece, memberPeriod, apart, standard] = ats(s, [
        "department",
        "piece",
        "member-period",
        "apart",
        "standard",
      ]),
      span = L(150, 198),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, department);
        if (has("dept")) {
          nameText(L("部门", "The department"), COL.divider, L(244, 218), { alpha: lead, size: NOTE });
          balanceMark(COL.divider, L(300, 274), { alpha: lead });
          line(COL.divider, L(324, 298), COL.divider, 830, { color: P.line, width: WEIGHT, alpha: lead });
        }
        if (has("apart"))
          nameText(L("分开评判", "Separately"), COL.divider + 16, 420, {
            align: "left",
            alpha: g * arrive(t, apart),
            size: NOTE,
            color: P.muted,
          });
        if (has("piece")) {
          const pc = g * arrive(t, piece);
          documentMark(COL.work - 28, 454, 56, 70, { alpha: pc, rows: 3 });
          nameText(L("一件工作", "One piece of work"), COL.work, 556, { alpha: pc });
        }
        if (has("member")) {
          const mp = g * arrive(t, memberPeriod);
          personMark(COL.member, 470, { alpha: mp });
          line(COL.member - span, 516, COL.member + span, 516, { color: P.line, width: WEIGHT, alpha: mp });
          periodTicks(COL.member - span, COL.member + span, 514, { alpha: mp, h: 10 });
          if (en) {
            nameText("A member’s competence and performance", COL.member, 568, { alpha: mp, size: NOTE });
            if (has("period"))
              nameText("over a period", COL.member + span + 16, 516, {
                align: "left",
                alpha: g * arrive(t, overAPeriod(s)),
                size: NOTE,
              });
          } else
            nameText("一位成员一段时期的专业能力和工作表现", COL.member, 568, {
              alpha: mp,
              size: NOTE,
            });
        }
        if (has("standard")) {
          const own = g * arrive(t, standard);
          line(COL.work, 590, COL.work, 620, { color: P.line, width: WEIGHT, alpha: own });
          line(COL.member, 616, COL.member, 624, { color: P.line, width: WEIGHT, alpha: own });
          line(COL.tier, 624, COL.grade, 624, { color: P.line, width: WEIGHT, alpha: own });
          nameText(L("各有各的标准", "Each by its own standard"), 960, 648, { alpha: own });
        }
      },
      shots = en
        ? [
            [edge(5), piece, ["dept"]],
            [piece, apart, ["dept", "piece"]],
            [apart, memberPeriod, ["dept", "apart", "piece"]],
            [memberPeriod, overAPeriod(s), ["piece", "apart", "member"]],
            [overAPeriod(s), standard, ["piece", "member", "period"]],
            [standard, edge(6), ["piece", "member", "standard"]],
          ]
        : [
            [edge(5), piece, ["dept"]],
            [piece, memberPeriod, ["dept", "piece"]],
            [memberPeriod, apart, ["piece", "member"]],
            [apart, standard, ["piece", "apart", "member"]],
            [standard, edge(6), ["piece", "member", "standard"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S6 — a work score judges one piece of work's delivery risk; a tier judges one period's work at the member's own grade.
  {
    const [score, risk, tier, ownGrade, periodWork] = ats(s, [
        "score",
        "risk",
        "tier",
        "own-grade",
        "period-work",
      ]),
      riskLines = ["One piece of work’s", "delivery risk"],
      riskAt = en ? partTimes(s, "risk", riskLines)[1] : risk,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("score") || has("risk")) {
          const sc = g * Math.max(arrive(t, score), arrive(t, edge(6)));
          scaleMark(COL.work, RULER.top + 50, RULER.bottom + 30, 5, { alpha: sc });
          if (has("score")) nameText(L("工作评分", "A work score"), COL.work, 756, { alpha: sc });
        }
        if (has("risk")) {
          if (en)
            builtLabel(t, riskLines, [risk, riskAt], COL.work, 782, {
              alpha: g,
              size: NOTE,
              valign: "top",
            });
          else
            nameText("一件工作的交付风险", COL.work, 782, {
              alpha: g * arrive(t, risk),
              size: NOTE,
              valign: "top",
            });
        }
        if (has("tier")) {
          const tr = g * arrive(t, tier);
          scaleMark(COL.tier, RULER.top + 50, RULER.bottom + 30, 5, { alpha: tr });
          nameText(L("评定等级", "A tier"), COL.tier, 756, { alpha: tr });
        }
        if (has("work"))
          nameText(L("一个时期的工作", "One period’s work"), COL.tier, 794, {
            alpha: g * arrive(t, periodWork),
            size: NOTE,
          });
        if (has("own"))
          nameText(L("按成员本人的职级", "At the member’s own grade"), COL.tier, 814, {
            alpha: g * arrive(t, ownGrade),
            size: NOTE,
            color: P.muted,
            valign: "top",
          });
      },
      shots = en
        ? [
            [edge(6), risk, ["score"]],
            [risk, tier, ["score", "risk"]],
            [tier, periodWork, ["risk", "tier"]],
            [periodWork, ownGrade, ["tier", "work"]],
            [ownGrade, edge(7), ["tier", "work", "own"]],
          ]
        : [
            [edge(6), risk, ["score"]],
            [risk, tier, ["score", "risk"]],
            [tier, ownGrade, ["risk", "tier"]],
            [ownGrade, periodWork, ["tier", "risk", "own"]],
            [periodWork, edge(7), ["tier", "own", "work"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S7 — a grade states the responsibility the member has shown they can reliably carry.
  {
    const [grade, carry] = ats(s, ["grade", "carry"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          gr = g * arrive(t, grade);
        if (has("grade")) {
          scaleMark(COL.grade, RULER.top + 50, RULER.bottom + 30, 8, { alpha: gr });
          nameText(L("职级", "A grade"), COL.grade, 756, { alpha: gr });
        }
        if (has("carry"))
          nameText(
            L(["已经证明能够", "可靠承担的责任"], ["The responsibility the member", "has shown they can reliably carry"]),
            COL.grade,
            782,
            { alpha: g * arrive(t, carry), size: NOTE, valign: "top" },
          );
      },
      shots = [
        [edge(7), carry, ["grade"]],
        [carry, edge(8), ["grade", "carry"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S8 — all three rest only on the work the member did.
  {
    const [allThree, did] = ats(s, ["all-three", "did"]),
      levels = [5, 5, 8],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, allThree);
        if (has("all")) {
          REST_X.forEach((x, i) => scaleMark(x, 320, 382, levels[i], { alpha: lead }));
          line(REST_X[0], 382, REST_X[2], 382, { color: P.ink, width: WEIGHT, alpha: lead });
          nameText(L("三者", "All three"), 960, 456, { alpha: lead, size: NOTE });
        }
        if (has("did")) {
          const d = g * arrive(t, did);
          for (const x of REST_X)
            link(x, 486, x, 516, { width: WEIGHT, alpha: d, draw: { t, at: did }, end: false });
          line(REST_X[0], 516, REST_X[2], 516, { color: P.line, width: WEIGHT, alpha: d });
          link(960, 516, 960, 550, { width: WEIGHT, alpha: d, draw: { t, at: did }, end: false });
          pileMark(912, 570, 84, 62, 3, { alpha: lead });
        }
        if (has("work"))
          nameText(L("成员做过的工作", "Work the member did"), 960, 670, { alpha: lead });
      },
      shots = [
        [edge(8), did, ["all"]],
        [did, edge(9), ["all", "did", "work"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
