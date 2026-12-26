/* Scene 27, sentences 5 to 8: a tier is read at the member's own grade; any of three conditions makes the tier D; above
 * D each tier answers one yes-or-no question; within the member's grade, C and B ask about requirements' accepted and
 * used results. Each sentence is one shot; sub-shots cut on a word of the sentence, and names hold to three rows beside
 * the running head. */

import {
  WEIGHT,
  arrive,
  later,
  personMark,
  pileMark,
  refusedName,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { path } from "../../drawing/strokes.js";
import { ctx } from "../../canvas.js";
import { box, dot, labelSize, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { LEADING, nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { periodTicks, questionBox } from "../f26/marks.js";
import { ats } from "./parts.js";

const OWN = { left: 530, right: 710, rows: [360, 430, 500, 570, 640], step: 700 },
  OTHER = { left: 1310, right: 1490, rows: [280, 350, 420, 490, 560], step: 620 },
  KIND = { left: L(741, 700), right: L(921, 880), rows: [330, 400, 470, 540, 610], step: 650 },
  COND_X = L([1008, 628, 1388], [1003, 486, 1518]),
  D_TILE = { x: COND_X[0], y: 690 },
  SLOT_X = L([800, 966, 1132, 1298], [775, 965, 1155, 1345]),
  ROW = { c: L(484, 474), b: L(672, 634) },
  ASK_X = L(640, 570),
  LETTERS = ["S", "A", "B", "C", "D"];

function rails(set, alpha) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of [set.left, set.right]) {
        ctx.moveTo(x, set.rows[0] - 35);
        ctx.lineTo(x, set.step);
      }
      ctx.moveTo(set.left - 20, set.step);
      ctx.lineTo(set.right + 20, set.step);
    },
    { color: P.line, width: WEIGHT, alpha },
  );
}
function letter(set, i, alpha, setKey) {
  if (alpha <= 0) return;
  nameText(LETTERS[i], (set.left + set.right) / 2, set.rows[i], { alpha });
}

export function secondShots(s, t, edge) {
  // S4 — the tier is read at the member's own grade; B, C and D; tiers at different grades are not compared.
  {
    const [readAt, b, c, d, different, compared] = ats(s, [
        "read-at",
        "b",
        "c",
        "d",
        "different",
        "compared",
      ]),
      passY = (OWN.rows[3] + OWN.rows[4]) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, readAt);
        rails(OWN, lead);
        LETTERS.forEach((_, i) => has("l" + i) && letter(OWN, i, lead, "tiers"));
        if (has("other")) rails(OTHER, g * arrive(t, different));
        if (has("grade"))
          nameText(L("成员本人的职级", "The member’s own grade"), (OWN.left + OWN.right) / 2, 742, {
            alpha: g * arrive(t, readAt, 0.25),
            size: NOTE,
          });
        if (has("perf"))
          nameText(
            L("本职级预期的表现", ["The performance", "the grade expects"]),
            OWN.right + 34,
            OWN.rows[2],
            { align: "left", alpha: g * arrive(t, b), size: NOTE },
          );
        if (has("pass")) {
          const p = g * arrive(t, c);
          line(OWN.left - 16, passY, OWN.right + 16, passY, { color: P.ink, width: WEIGHT, alpha: p });
          nameText(L("及格线", "The passing line"), OWN.right + 34, passY - 14, {
            align: "left",
            alpha: p,
            size: NOTE,
          });
        }
        if (has("below"))
          nameText(L("低于及格线", "Falls below it"), OWN.right + 34, OWN.rows[4] + 10, {
            align: "left",
            alpha: g * arrive(t, d),
            size: NOTE,
            color: P.unknown,
          });
        if (has("diff"))
          nameText(L("不同职级的评定等级", "Tiers at different grades"), (OTHER.left + OTHER.right) / 2, 662, {
            alpha: g * arrive(t, different),
            size: NOTE,
          });
        if (has("compared")) {
          const k = g * arrive(t, compared),
            from = OWN.right + 34 + measure(L("本职级预期的表现", "the grade expects"), NOTE) + 14;
          link(from, OWN.rows[2], OTHER.left - 14, OTHER.rows[2], {
            width: WEIGHT,
            alpha: k,
            draw: { t, at: compared },
            route: "hvh",
            mid: 1160,
          });
          refusedName(L("相比较", "Compared"), 1186, 460, {
            align: "left",
            alpha: g * arrive(t, compared),
            size: NOTE,
          });
        }
      },
      shots = en
        ? [
            [edge(4), b, ["grade", "l0", "l1"]],
            [b, c, ["l2", "perf"]],
            [c, d, ["l0", "l3", "pass"]],
            [d, different, ["l1", "l4", "below"]],
            [different, compared, ["other", "diff", "l0"]],
            [compared, edge(5), ["other", "diff", "compared"]],
          ]
        : [
            [edge(4), b, ["grade", "l0", "l1"]],
            [b, c, ["l1", "l2", "perf"]],
            [c, d, ["l0", "l3", "pass"]],
            [d, different, ["l1", "l4", "below"]],
            [different, compared, ["other", "diff", "l0"]],
            [compared, edge(5), ["other", "diff", "compared"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S5 — the tier is D when any of three conditions holds, whatever the other records show.
  {
    const [any, whatever, isD, requirement, improvement, unmet, crossed] = ats(s, [
        "any",
        "whatever",
        "is-d",
        "requirement",
        "improvement",
        "unmet",
        "crossed",
      ]),
      start = edge(5),
      colY = 384,
      cond = [
        [
          L(
            ["任务涉及的本职级要求至少有一项", "没有被验收并使用的结果"],
            ["A requirement the period’s assignments touched", "has no result that was accepted and used"],
          ),
          requirement,
        ],
        [
          L(
            ["约定的改进期结束时", "仍有它列明的要求未达到"],
            ["An agreed improvement period ended", "with a requirement it named still not met"],
          ),
          improvement,
        ],
        [
          L(["两次或更多次", "越过同一条底线"], ["Crossed the same non-negotiable", "boundary twice or more"]),
          crossed,
        ],
      ],
      secondAt = [
        saidAt(s, "requirement", en ? "has no result that was accepted and used" : "没有被验收并使用的结果"),
        saidAt(s, "improvement", en ? "with a requirement it named still not met" : "仍有它列明的要求未达到"),
        saidAt(s, "crossed", en ? "boundary twice or more" : "越过同一条底线"),
      ],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          c1 = g * arrive(t, requirement),
          c2 = g * arrive(t, improvement),
          c3 = g * arrive(t, crossed),
          w = g * arrive(t, any);
        if (has("period")) {
          const p = g * arrive(t, start);
          line(420, 400, 1500, 400, { color: P.line, width: WEIGHT, alpha: p });
          periodTicks(760, 1160, 400, { alpha: p });
          nameText(L("被评定的时期", "The period"), 960, 450, { alpha: p });
        }
        if (has("c1"))
          stroke(() => ctx.arc(COND_X[0], 330, 20, 0, Math.PI * 2), {
            color: P.ink,
            width: WEIGHT,
            alpha: c1,
          });
        if (has("c2")) {
          path(
            [
              [COND_X[1] - 34, 316],
              [COND_X[1] - 34, 344],
              [COND_X[1] - 34, 330],
              [COND_X[1] + 34, 330],
              [COND_X[1] + 34, 316],
              [COND_X[1] + 34, 344],
            ],
            { color: P.ink, width: WEIGHT, alpha: c2 },
          );
          dot(COND_X[1] + 34, 300, 8, { color: P.unknown, alpha: g * arrive(t, unmet) });
        }
        if (has("c3")) {
          line(COND_X[2], 296, COND_X[2], 364, { color: P.ink, width: WEIGHT, alpha: c3 });
          line(COND_X[2] - 22, 318, COND_X[2] + 22, 318, { color: P.unknown, width: WEIGHT, alpha: c3 });
          line(COND_X[2] - 22, 342, COND_X[2] + 22, 342, {
            color: P.unknown,
            width: WEIGHT,
            alpha: g * (en ? arrive(t, saidAt(s, "crossed", "twice")) : later(t, crossed, 0.3)),
          });
        }
        cond.forEach(([lines, when], i) => {
          if (!has("c" + (i + 1))) return;
          const a = g * arrive(t, when);
          line(COND_X[i], L(516, 520), COND_X[i], 600, { color: P.ink, width: WEIGHT, alpha: Math.min(a, w) });
          nameText(lines, COND_X[i], colY, {
            alpha: [a, g * arrive(t, secondAt[i])],
            size: NOTE,
            valign: "top",
          });
        });
        if (has("c1") || has("c2") || has("c3") || has("D")) {
          line(Math.min(...COND_X), 600, Math.max(...COND_X), 600, { color: P.line, width: WEIGHT, alpha: w });
          link(D_TILE.x, 600, D_TILE.x, D_TILE.y - 42, {
            width: WEIGHT,
            alpha: w,
            draw: { t, at: any },
            end: false,
          });
        }
        if (has("any")) {
          if (en)
            nameText("Any of three conditions holds", D_TILE.x, D_TILE.y + 52, {
              alpha: w,
              size: NOTE,
              valign: "top",
            });
          else nameText("任一情形成立", D_TILE.x - 60, 626, { align: "right", alpha: w, size: NOTE });
        }
        if (has("whatever")) {
          const o = g * arrive(t, whatever);
          pileMark(D_TILE.x + L(10, 70), 228, 48, 36, 3, { alpha: o, color: P.ink });
          nameText(L("其他记录", "The other records"), D_TILE.x + L(-6, 54), 240, {
            align: "right",
            alpha: o,
            size: NOTE,
            color: P.muted,
          });
        }
        if (has("D")) {
          const dd = g * arrive(t, isD);
          box(D_TILE.x - 50, D_TILE.y - 38, 100, 76, {
            fill: P.row,
            stroke: P.unknown,
            width: WEIGHT,
            alpha: dd,
            radius: 8,
          });
          nameText("D", D_TILE.x, D_TILE.y, { alpha: dd });
        }
      },
      shots = en
        ? [
            [edge(5), isD, ["whatever"]],
            [isD, requirement, ["D", "any", "whatever"]],
            [requirement, improvement, ["c1", "D"]],
            [improvement, crossed, ["c2", "D"]],
            [crossed, edge(6), ["c3", "D"]],
          ]
        : [
            [edge(5), any, ["period"]],
            [any, requirement, ["any", "whatever", "D"]],
            [requirement, improvement, ["c1", "D"]],
            [improvement, crossed, ["c2", "D"]],
            [crossed, edge(6), ["c3", "D"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S6 — adjacent tiers differ in kind, not in amount; above D each tier answers one yes-or-no question.
  {
    const [adjacent, kind, amount, aboveD, question] = ats(s, [
        "adjacent",
        "kind",
        "amount",
        "above-d",
        "question",
      ]),
      bx = KIND.right + 42,
      edgeX = bx + 74,
      mid = (KIND.rows[1] + KIND.rows[2]) / 2,
      em = labelSize(NOTE),
      step = em * LEADING,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, adjacent),
          above = g * arrive(t, aboveD),
          qs = g * arrive(t, question);
        rails(KIND, lead);
        LETTERS.forEach((_, i) => has("l" + i) && letter(KIND, i, lead, "tiers"));
        if (has("adjacent"))
          nameText(L("相邻的评定等级之间", "Adjacent tiers"), (KIND.left + KIND.right) / 2, 702, {
            alpha: g * arrive(t, adjacent, 0.25),
            size: NOTE,
          });
        if (has("kindName"))
          nameText(L("区别在性质", "Differ in kind"), L(edgeX, 1180), 330, {
            align: L("left", "center"),
            alpha: g * arrive(t, kind),
          });
        if (has("amount"))
          refusedName(L("数量", "Amount"), L(edgeX, 1180), L(630, 590), {
            align: L("left", "center"),
            alpha: g * arrive(t, amount),
            size: NOTE,
          });
        if (has("q")) {
          stroke(
            () => {
              for (const y of KIND.rows.slice(0, 4)) ctx.roundRect(bx - 13, y - 13, 26, 26, 2);
            },
            { color: P.ink, width: WEIGHT, alpha: g * arrive(t, question) },
          );
          line(bx + 48, KIND.rows[0] - 20, bx + 48, KIND.rows[3] + 20, { color: P.ink, width: WEIGHT, alpha: above });
          line(bx + 34, KIND.rows[0] - 20, bx + 48, KIND.rows[0] - 20, { color: P.ink, width: WEIGHT, alpha: above });
          line(bx + 34, KIND.rows[3] + 20, bx + 48, KIND.rows[3] + 20, { color: P.ink, width: WEIGHT, alpha: above });
          if (en) {
            nameText("Above D", bx + 74, KIND.rows[3], { align: "left", alpha: above, size: NOTE, color: P.muted });
            nameText(["Each tier answers one", "yes-or-no question"], bx + 74, mid, {
              align: "left",
              alpha: [qs, g * arrive(t, saidAt(s, "question", "yes-or-no question"))],
              size: NOTE,
            });
          } else {
            nameText("D 之上，每个评定等级", edgeX, mid - step, { align: "left", alpha: above, size: NOTE });
            nameText(["对应一个问题，", "答案只有是或否"], edgeX, mid - em / 2, {
              align: "left",
              alpha: [qs, g * arrive(t, saidAt(s, "question", "答案只有是或否"))],
              size: NOTE,
              valign: "top",
            });
          }
        }
        if (has("above") && !has("q") && en)
          nameText("Above D", bx + 74, KIND.rows[3], { align: "left", alpha: above, size: NOTE, color: P.muted });
        if (has("above") && !has("q") && !en)
          nameText("D 之上，每个评定等级", edgeX, mid - step, { align: "left", alpha: above, size: NOTE });
      },
      shots = en
        ? [
            [edge(6), kind, ["l0", "l1", "adjacent"]],
            [kind, amount, ["l2", "l3", "kindName"]],
            [amount, aboveD, ["kindName", "amount"]],
            [aboveD, question, ["above", "l4"]],
            [question, edge(7), ["above", "q"]],
          ]
        : [
            [edge(6), kind, ["l0", "l1", "adjacent"]],
            [kind, amount, ["l2", "l3", "kindName"]],
            [amount, aboveD, ["kindName", "amount"]],
            [aboveD, question, ["above", "l4"]],
            [question, edge(7), ["q"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S7 — within the member's grade: C for accepted and used results; B for the key judgment being the member's own.
  {
    const [within, forC, everyReq, forB, eachReq, ownJudgment] = ats(s, [
        "within",
        "for-c",
        "every-req",
        "for-b",
        "each-req",
        "own-judgment",
      ]),
      cName = L(
        ["每项要求是否都有", "被验收并使用的结果"],
        ["Every requirement has a result", "that was accepted and used"],
      ),
      draw = (g, keys, from) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, from === forB && keys.includes("head") ? forB : within),
          c = g * arrive(t, forC),
          b = g * arrive(t, forB);
        if (has("head")) {
          nameText(L("在本职级之内", "Within the member’s grade"), 1060, ROW.c - L(104, 95), { alpha: lead });
          line(860, ROW.c - L(74, 49), 1260, ROW.c - L(74, 49), { color: P.ink, width: WEIGHT, alpha: lead });
        }
        // A row's boxes stand only while its question is named: the C row leaves with the C letter and its name.
        const er = (has("C") || has("cname")) && g * arrive(t, everyReq),
          eq = (has("B") || has("own")) && g * arrive(t, eachReq);
        for (const [y, a] of [
          [ROW.c, er],
          [ROW.b, eq],
        ]) {
          if (a <= 0) continue;
          stroke(
            () => {
              for (const x of SLOT_X) ctx.roundRect(x - 26, y - 26, 52, 52, 4);
            },
            { color: P.ink, width: WEIGHT, alpha: a },
          );
        }
        for (const [y, a] of [
          [ROW.c, er],
          [ROW.b, eq],
        ]) {
          if (a <= 0) continue;
          stroke(
            () => {
              for (const x of SLOT_X) {
                ctx.moveTo(x - 15, y + 2);
                ctx.lineTo(x - 3.6, y + 2 + 11.4);
                ctx.lineTo(x + 16.5, y + 2 - 12.6);
              }
            },
            { color: P.evidence, width: WEIGHT, alpha: a },
          );
        }
        if (eq > 0)
          SLOT_X.forEach((x, i) =>
            personMark(x + 62, ROW.b - 6, { alpha: g * later(t, ownJudgment, 0.15 * i), size: 0.55 }),
          );
        if (has("C")) nameText("C", ASK_X, ROW.c, { alpha: c });
        if (has("B")) nameText("B", ASK_X, ROW.b, { alpha: b });
        if (has("C") && has("B") && c >= 1 && b >= 1)
          stroke(
            () => {
              ctx.roundRect(ASK_X + 39, ROW.c - 13, 26, 26, 2);
              ctx.roundRect(ASK_X + 39, ROW.b - 13, 26, 26, 2);
            },
            { color: P.ink, width: WEIGHT, alpha: 1 },
          );
        else {
          if (has("C")) questionBox(ASK_X + 52, ROW.c, { alpha: c });
          if (has("B")) questionBox(ASK_X + 52, ROW.b, { alpha: b });
        }
        if (has("cname"))
          nameText(cName, 1060, ROW.c + 58, {
            alpha: [er, g * arrive(t, saidAt(s, "every-req", en ? "that was accepted and used" : "被验收并使用的结果"))],
            size: NOTE,
            valign: "top",
            align: "center",
          });
        if (has("own"))
          nameText(
            L("关键判断出自本人", ["The key judgment", "is the member’s own"]),
            L(704, SLOT_X[0] - 116),
            ROW.b + L(46, 60),
            { align: "right", alpha: g * arrive(t, ownJudgment), size: NOTE, valign: "top" },
          );
      },
      shots = [
        [edge(7), forC, ["head"]],
        [forC, everyReq, ["head", "C"]],
        [everyReq, forB, ["C", "cname"]],
        [forB, eachReq, ["head", "B", "C"]],
        [eachReq, ownJudgment, ["B", "C"]],
        [ownJudgment, edge(8), ["B", "own"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys, from);
    });
  }
}
