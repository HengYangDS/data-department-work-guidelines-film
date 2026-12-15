/* 27.5 to 27.8 (grow.md:76-110 at DDWG v10.0.3): tiers read at the member's own grade; D's three conditions; adjacent
 * tiers differ in kind, each above D answering one yes-or-no question; C and B within the member's grade. The tiers are
 * a set of ranks stated together, so they stand between two open rails (design.md §1). Every change stands on an anchor
 * of the script; no stage has a frame (D-69). */

import {
  WEIGHT,
  arrive,
  later,
  neededRing,
  personMark,
  pileMark,
  refusedName,
  builtNote,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, dot, labelSize, line, measure, path } from "../../drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { LEADING, nameText } from "../../naming/names.js";
import { growName } from "../../naming/parts.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { ahead, early, questionBox, tierRails } from "../f26/marks.js";

/* Each member's time: the start of its words. */
const ids = (s, names) => names.map((v) => at(s, v));

/* 27.5: the tiers at the member's own grade: the rails and the letters standing on a grade's step; B the performance
 * the grade expects, C the passing line (a line under C across the rails), D below it (rust: below the passing line).
 * Tiers at a different grade stand on a higher step to the right, and the way from the own B to the other B is refused:
 * they are not compared. Both sets stand from the stage's first word, named by their letters. */
const OWN = { left: 530, right: 710, rows: [360, 430, 500, 570, 640], step: 700 },
  OTHER = { left: 1310, right: 1490, rows: [280, 350, 420, 490, 560], step: 620 };
export function tiersStage(s, t, q) {
  if (q <= 0) return;
  const [readAt, b, c, d, different, compared] = ids(s, [
      "read-at",
      "b",
      "c",
      "d",
      "different",
      "compared",
    ]),
    lead = q * arrive(t, readAt);
  // Each set of tiers stands on its grade's step, its rails reaching the step: one mark with the step.
  tierRails(OWN.left, OWN.right, OWN.rows[0] - 35, OWN.step, OWN.rows, { alpha: lead });
  line(OWN.left - 20, OWN.step, OWN.right + 20, OWN.step, {
    color: P.ink,
    width: WEIGHT,
    alpha: lead,
  });
  nameText(L("成员本人的职级", "The member’s own grade"), (OWN.left + OWN.right) / 2, 742, {
    alpha: lead,
    size: NOTE,
  });
  const bb = q * arrive(t, b);
  nameText(
    L("本职级预期的表现", ["The performance", "the grade expects"]),
    OWN.right + 34,
    OWN.rows[2],
    { align: "left", alpha: bb, size: NOTE },
  );
  const pass = q * arrive(t, c),
    passY = (OWN.rows[3] + OWN.rows[4]) / 2;
  line(OWN.left - 16, passY, OWN.right + 16, passY, { color: P.ink, width: WEIGHT, alpha: pass });
  nameText(L("及格线", "The passing line"), OWN.right + 34, passY - 14, {
    align: "left",
    alpha: pass,
    size: NOTE,
  });
  nameText(L("低于及格线", "Falls below it"), OWN.right + 34, OWN.rows[4] + 10, {
    align: "left",
    alpha: q * arrive(t, d),
    size: NOTE,
    color: P.unknown,
  });
  // Tiers at a different grade: the same letters on a higher step, standing from the stage's first word, named by their
  // letters; 「不同职级的评定等级」 joins them on its words.
  const o = q * arrive(t, different);
  tierRails(OTHER.left, OTHER.right, OTHER.rows[0] - 35, OTHER.step, OTHER.rows, { alpha: lead });
  line(OTHER.left - 20, OTHER.step, OTHER.right + 20, OTHER.step, {
    color: P.ink,
    width: WEIGHT,
    alpha: lead,
  });
  nameText(
    L("不同职级的评定等级", "Tiers at different grades"),
    (OTHER.left + OTHER.right) / 2,
    662,
    { alpha: o, size: NOTE },
  );
  // Not compared: the way from the own B's words to the other B, refused.
  const k = q * arrive(t, compared),
    from = OWN.right + 34 + measure(L("本职级预期的表现", "the grade expects"), NOTE) + 14;
  link(from, OWN.rows[2], OTHER.left - 14, OTHER.rows[2], {
    width: WEIGHT,
    alpha: k,
    draw: { t, at: compared },
    route: "hvh",
    mid: 1160,
  });
  cross(1160, 460, 26, { alpha: q * later(t, compared, 0.3), width: WEIGHT });
  // Right of the cross, between the way's two runs: 11 px clear of the cross and 13 px of the other rails.
  nameText(L("相比较", "Compared"), 1186, 460, { align: "left", alpha: k, size: NOTE });
}

/* 27.6: the tier is D when any of three conditions holds, whatever the other records show: three columns, each a
 * condition's mark and its words, written as they are said; each column's own way down to D (a tile with a rust edge),
 * the ways gathered on one line; the other records beside D, with no way to it. A requirement with no accepted and used
 * result (a result needed and not held, §1); an agreed improvement period ended with a named requirement unmet (its
 * end in rust); the same boundary crossed twice (two rust marks over one line). Each mark arrives with its words, at
 * its column's place; the ways and D arrive on theirs. */
// The three columns built from the centre outward in the order the narration says them (as 27.4's shelf): the first
// condition in the middle, over D, the second at the left, the third at the right, so every partial state stands
// balanced (the second pass).
// Second pass of 27 November: in English the first condition's words take 550 px and the third's 380 px, the settings
// that keep the wrapping rule (two lines each), the columns 70 px apart at their widest lines, D and the gathered way
// under the first, at x 990, so the state before the third condition and the finished stage both stand within 50 px of
// x 960. The second condition's words in a place 460 px wide (two lines that keep the wrapping rule), the three
// columns 72 and 70 px apart at their widest lines, as near the 97 px the fourth pass of chapters 10 and 11 set as the
// engine's balance allows (the English reading of the 0.35.0 preview, item 7: 42 px); D 5 px further right and its
// words under it, so neither the state before the third condition nor the finished stage leans past its limit.
// Since the names turned muted, the English first column and D 8 px further right, inside the stage's box: the state
// before the third condition held the engine's mass at −91.6 px for 1.75 s. The second column, the box's left edge,
// stays: 20 px further right it cleared the mass but put the box's held and finished states 52.0 and 59.3 px off.
const COND_X = L([1008, 628, 1388], [1003, 486, 1518]),
  // (English: the three columns stand 70 px apart at their words' widest lines, the fourth pass: they stood 29 px apart,
  // under the row gap of 33 px, and the lines ran across the columns.)
  D_TILE = { x: L(1008, 1003), y: 690 };
export function dStage(s, t, q) {
  if (q <= 0) return;
  const [any, whatever, isD, requirement, , improvement, unmet, crossed] = ids(s, [
    "any",
    "whatever",
    "is-d",
    "requirement",
    "unaccepted",
    "improvement",
    "unmet",
    "crossed",
  ]);
  // The three marks, each with its words.
  const c1 = q * arrive(t, requirement),
    c2 = q * arrive(t, improvement),
    c3 = q * arrive(t, crossed);
  neededRing(COND_X[0], 330, { alpha: c1 });
  // The improvement period: one bracket, its two ends and the span between, one mark.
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
  dot(COND_X[1] + 34, 300, 8, { color: P.unknown, alpha: q * arrive(t, unmet) });
  line(COND_X[2], 296, COND_X[2], 364, { color: P.ink, width: WEIGHT, alpha: c3 });
  line(COND_X[2] - 22, 318, COND_X[2] + 22, 318, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * arrive(t, crossed),
  });
  // The second crossing marks "twice": it joins on that word in English (`saidAt`), 0.3 s after the first in Chinese.
  line(COND_X[2] - 22, 342, COND_X[2] + 22, 342, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * (en ? arrive(t, saidAt(s, "crossed", "twice")) : later(t, crossed, 0.3)),
  });
  // Their words.
  const col = L(330, 360);
  builtNote(
    t,
    s,
    [
      [
        "requirement",
        L(["任务涉及的本职级要求"], ["A requirement ", "the period’s ", "assignments touched"]),
      ],
      [
        "unaccepted",
        L(
          ["至少有一项", "没有被验收并使用的结果"],
          ["has no result ", "that was accepted and used"],
        ),
      ],
    ],
    COND_X[0],
    384,
    // In Chinese 400 px (was 330), where the setter keeps the wrapping rule in two lines, 「任务涉及的本职级要求至少有一项」
    // over 「没有被验收并使用的结果」, without the exception (the labels sheet, row 8; films session, 12:30 on 27 November).
    // Each part joins on its own words, the breaks unchanged: joined whole on the line's first words, 「至少有一项」 stood
    // 1.80 s before its word, before its clause (the Chinese reading of the 85ea26e9 preview, finding 2).
    { centred: true, wholeLines: false, width: L(400, 550), set: "conditions" },
  );
  // In Chinese the second condition's two clauses are one caption cue (narrated034: 「约定的改进期结束时，仍有它列明的
  // 要求未达到；」), so one name holding both would repeat the cue whole: they stand as two names, one a clause, each on
  // its words; English keeps one built note (its cue is longer).
  if (en)
    builtNote(
      t,
      s,
      [
        ["improvement", ["An agreed improvement ", "period ended"]],
        ["unmet", ["with a requirement ", "it named still not met"]],
      ],
      COND_X[1],
      384,
      {
        centred: true,
        wholeLines: false,
        width: col,
        set: "conditions",
      },
    );
  else {
    nameText("约定的改进期结束时", COND_X[1], 384, {
      alpha: q * arrive(t, improvement),
      size: NOTE,
      valign: "top",
      set: "conditions",
    });
    nameText("仍有它列明的要求未达到", COND_X[1], 416, {
      alpha: q * arrive(t, unmet),
      size: NOTE,
      valign: "top",
      set: "conditions",
    });
  }
  // The third condition's words: in English they join part by part on their words (`builtNote`), as the first two
  // do, so the stage keeps changing with the voice through the clause; in Chinese they stand whole on their two lines.
  // Pass 035t: the second and third English conditions without `wholeLines: false` joined whole by lines, so "with a
  // requirement" stood 1.06 s and "non-negotiable" 0.72 s before their words.
  if (en)
    builtNote(
      t,
      s,
      [["crossed", ["Crossed the same ", "non-negotiable ", "boundary twice ", "or more"]]],
      COND_X[2],
      384,
      {
        centred: true,
        wholeLines: false,
        width: 380,
        set: "conditions",
      },
    );
  else
    nameText(["两次或更多次", "越过同一条底线"], COND_X[2], 384, {
      alpha: q * arrive(t, crossed),
      size: NOTE,
      valign: "top",
      set: "conditions",
    });
  // Any one of them: each column's own way down, gathered to D.
  // English says the other records first, in the same clause as D and the three conditions: the gathered way and
  // its words enter with D (`early`, the words leading by at most the sync audit's 1.5 s, from the anchor's end).
  const anyAt = L(any, Math.min(early(s, "any"), ahead(s, "any", 1))),
    w = q * arrive(t, anyAt);
  // Each column's way down stands once its column's words do (their first part), so no way waits for its name.
  // The second column's way waits for its second clause, 「仍有它列明的要求未达到」 / "with a requirement it named still not
  // met", the name within its reach (the engine's seat check on the retaken Chinese timeline: it stood 1.37 s before it;
  // and in English since the December edition's narration, 1.20 s: the English picture check of 9 December, 1432.43 s).
  [requirement, unmet, crossed].forEach((id, i) => {
    const from = Math.max(id, anyAt);
    // The three stems start at one height, under the lowest column's words: the middle column's started 30 px lower
    // and the three read as three different drops (the English reading of the 85ea26e9 preview, minor list).
    link(COND_X[i], L(516, 520), COND_X[i], 600, {
      width: WEIGHT,
      alpha: q * arrive(t, from),
      draw: { t, at: from },
      end: false,
    });
  });
  line(Math.min(...COND_X), 600, Math.max(...COND_X), 600, {
    color: P.line,
    width: WEIGHT,
    alpha: w,
  });
  link(D_TILE.x, 600, D_TILE.x, D_TILE.y - 42, {
    width: WEIGHT,
    alpha: w,
    draw: { t, at: anyAt },
    end: false,
  });
  // In English two lines centred over D, under the gathering line, so the opening it makes with D stands centred.
  // In English centred under D (second pass of 27 November): at D's left it weighed on the side of the first two
  // conditions, and the state that holds them held the engine's mass 113 px left for 1.75 s.
  if (en)
    nameText("Any of three conditions holds", D_TILE.x, D_TILE.y + 52, {
      alpha: w,
      size: NOTE,
      valign: "top",
    });
  else nameText("任一情形成立", D_TILE.x - 60, 626, { align: "right", alpha: w, size: NOTE });
  const dd = q * arrive(t, L(isD, early(s, "is-d", { start: true })));
  box(D_TILE.x - 50, D_TILE.y - 38, 100, 76, {
    fill: P.row,
    stroke: P.unknown,
    width: WEIGHT,
    alpha: dd,
    radius: 8,
  });
  nameText("D", D_TILE.x, D_TILE.y, { alpha: dd });
  const o = q * arrive(t, whatever);
  // The other records, set aside over the conditions, with no way to D.
  // The other records stand at the top right, over the conditions, the gathered words at the left of D's way, so the
  // opening state that holds them both stands balanced.
  // The other records over D's column, their name at the pile's left (in English, which says them first and alone,
  // the pile and its name centred together over D's column).
  pileMark(D_TILE.x + L(10, 70), 228, 48, 36, 3, { alpha: o * 0.62, color: P.evidence });
  nameText(L("其他记录", "The other records"), D_TILE.x + L(-6, 54), 240, {
    align: "right",
    alpha: o,
    size: NOTE,
    color: P.muted,
  });
}

/* 27.7: adjacent tiers differ in kind, not in amount (the amount refused by its cross, at the right); above D, each tier
 * answers one yes-or-no question: an open square on each of S, A, B and C, gathered by one bracket. 「区别」 holds 别 and
 * "yes-or-no" holds "no", which the cross rule reads as negations, so the refused amount stands over 60 px from both;
 * in Chinese it stands lower, at 630, so its cross also stands over 60 px from 「D 之上」. */
// In Chinese everything right of the bracket stands on one left edge, `edge`: 「区别在性质」, the two names of the
// labels sheet's row 9 and 「数量」 (the reading of the 035o preview, finding 1). The boxes stand 25 px from the rail
// and the names 25 px from the bracket, as in 035n; to hold the finished stage, wider by its widest line,
// 「D 之上，每个评定等级」, within 50 px of x 960, the rails stand 44 px further left (16 px until round 1 of the December
// edition, which moved them 28 px more), and 「区别在性质」 enters as early in its clause as the sync audit allows (`early`),
// so the rails stand alone, about 130 px left, for under rule 3's 1.5 s.
const KIND = { left: L(741, 700), right: L(921, 880), rows: [330, 400, 470, 540, 610] };
export function kindStage(s, t, q) {
  if (q <= 0) return;
  const [adjacent, kind, amount, aboveD, question] = ids(s, [
      "adjacent",
      "kind",
      "amount",
      "above-d",
      "question",
    ]),
    lead = q * arrive(t, adjacent),
    bx = KIND.right + 42,
    edge = bx + 74;
  tierRails(KIND.left, KIND.right, KIND.rows[0] - 35, KIND.rows[4] + 35, KIND.rows, {
    alpha: lead,
  });
  nameText(L("相邻的评定等级之间", "Adjacent tiers"), (KIND.left + KIND.right) / 2, 702, {
    alpha: lead,
    size: NOTE,
  });
  nameText(L("区别在性质", "Differ in kind"), L(edge, 1180), 330, {
    align: L("left", "center"),
    alpha: q * arrive(t, L(early(s, "kind"), kind)),
  });
  refusedName(L("数量", "Amount"), L(edge, 1180), L(630, 590), {
    align: L("left", "center"),
    alpha: q * arrive(t, L(amount, ahead(s, "amount", 0.8))),
    size: NOTE,
  });
  const above = q * arrive(t, aboveD),
    qs = q * arrive(t, question),
    rail = bx + L(48, 48);
  KIND.rows
    .slice(0, 4)
    .forEach((y, i) => questionBox(bx, y, { alpha: q * later(t, question, 0.12 * i) }));
  line(rail, KIND.rows[0] - 20, rail, KIND.rows[3] + 20, {
    color: P.ink,
    width: WEIGHT,
    alpha: above,
  });
  line(rail - 14, KIND.rows[0] - 20, rail, KIND.rows[0] - 20, {
    color: P.ink,
    width: WEIGHT,
    alpha: above,
  });
  line(rail - 14, KIND.rows[3] + 20, rail, KIND.rows[3] + 20, {
    color: P.ink,
    width: WEIGHT,
    alpha: above,
  });
  // In Chinese the narration's own clause, 「D 之上，每个评定等级对应一个问题，答案只有是或否」, as two names, each on its words,
  // and no muted 「D 之上」 under the bracket, so it is not written twice (the owner's labels sheet, row 9); English keeps
  // "Above D" under the bracket and its one name.
  if (en) {
    nameText("Above D", bx + 74, KIND.rows[3], {
      align: "left",
      alpha: above,
      size: NOTE,
      color: P.muted,
    });
    nameText(
      "Each tier answers one yes-or-no question",
      bx + 74,
      (KIND.rows[1] + KIND.rows[2]) / 2,
      {
        align: "left",
        width: 260,
        alpha: qs,
        size: NOTE,
      },
    );
  } else {
    // Three lines on one left edge: 「D 之上，每个评定等级」 on its words, then 「对应一个问题，」 over 「答案只有是或否」, one name
    // broken at its comma, each line joining on its own clause. On one line the second name stood the stage 119 px right
    // of x 960 to the cut, and its second clause stood before it opened (round 1 of the December edition, 9 December).
    const mid = (KIND.rows[1] + KIND.rows[2]) / 2,
      em = labelSize(NOTE),
      step = em * LEADING,
      answer = ["对应一个问题，", "答案只有是或否"];
    nameText("D 之上，每个评定等级", edge, mid - step, { align: "left", alpha: above, size: NOTE });
    growName(t, answer, partTimes(s, "question", answer), edge, mid - em / 2, {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "left",
      build: true,
      width: Math.max(...answer.map((v) => measure(v, NOTE))) + 2,
    });
  }
}

/* 27.8: within the member's grade: the grade's requirements the period's assignments touched, four open squares on two
 * rows; C asks whether each has a result that was accepted and used (a blue tick in each), B whether each has such a
 * result in which the key judgment is the member's own (the tick and a small person beside it). */
// In English the requirements 190 px apart and the two questions 70 px further left, so the stage stands wide enough
// (10 % of the band) while C and its first line stand alone, and C's second line joins on its own words: 1.5 s ahead of
// them it read early (the 035j reader, 742.9-744.4 s); on them, at the earlier widths, the stage stood thin 2.6 s (9.0 %).
const SLOT_X = L([800, 966, 1132, 1298], [775, 965, 1155, 1345]),
  ROW = { c: L(484, 474), b: L(672, 634) },
  ASK_X = L(640, 570);
export function withinStage(s, t, q) {
  if (q <= 0) return;
  const [within, forC, everyReq, forB, eachReq, ownJudgment] = ids(s, [
      "within",
      "for-c",
      "every-req",
      "for-b",
      "each-req",
      "own-judgment",
    ]),
    lead = q * arrive(t, within);
  nameText(L("在本职级之内", "Within the member’s grade"), 1060, ROW.c - L(104, 95), {
    alpha: lead,
  });
  const gy = ROW.c - L(74, 49);
  line(860, gy, 1260, gy, { color: P.ink, width: WEIGHT, alpha: lead });
  // In Chinese C's requirements and their words enter early in their clause (`early`), so the stage does not stand long
  // on its heading and C alone. In English they keep their words, as B's do, and the first line of their name enters on
  // "every", its own word: on "for C" that line stood 0.9 s before it (the 035k English reader), and requirements left
  // on "for C" stood 0.93 s unnamed (the 035l sync audit's seat, 741.43 s).
  const cFirst = en ? saidAt(s, "every-req", "every") : early(s, "every-req", { start: true }),
    er = q * arrive(t, en ? everyReq : cFirst),
    eq = q * arrive(t, eachReq);
  // The requirements arrive with the words that name them in each row.
  for (const [y, a] of [
    [ROW.c, er],
    [ROW.b, eq],
  ])
    SLOT_X.forEach((x) =>
      box(x - 26, y - 26, 52, 52, { stroke: P.ink, width: WEIGHT, alpha: a, radius: 4 }),
    );
  // The stage cuts in on C's words (27.8's first mark; the dispatcher), so C and its question stand from the
  // stage's first frame, the heading with them, 0.2 to 0.3 s after its own words; B keeps its words.
  const c = q * arrive(t, forC),
    b = q * arrive(t, forB);
  nameText("C", ASK_X, ROW.c, { alpha: c });
  questionBox(ASK_X + 52, ROW.c, { alpha: c });
  nameText("B", ASK_X, ROW.b, { alpha: b });
  questionBox(ASK_X + 52, ROW.b, { alpha: b });
  SLOT_X.forEach((x, i) => {
    check(x, ROW.c + 2, 30, { alpha: q * later(t, everyReq, 0.2 * i), width: WEIGHT });
    check(x, ROW.b + 2, 30, { alpha: q * later(t, eachReq, 0.2 * i), width: WEIGHT });
    personMark(x + 62, ROW.b - 6, { alpha: q * later(t, ownJudgment, 0.15 * i), size: 0.55 });
  });
  // C's name: its second line joins on its own words (the third pass: the whole name stood from the clause's opening, and
  // the stage then stood still through 3.5 s of speech, over the still scan's limit on the English timing).
  const cName = L(
    ["每项要求是否都有", "被验收并使用的结果"],
    ["Every requirement", "has a result that was accepted and used"],
  );
  // In Chinese its second line stands 1.5 s ahead of its own words (the sync rules' limit), so the lit box does not stay
  // narrow through two seconds of speech (`thin_runs`) and the picture still changes once more before B's clause: 0.4 s
  // ahead (the 0.35.0 brief, item 25) the stage stood thin 2.6 s (zh 784.13-786.73 s at 5.6 % of the band). In English it
  // joins on its words, the stage wide enough without it (above).
  growName(
    t,
    cName,
    [cFirst, Math.max(cFirst, partTimes(s, "every-req", cName)[1] - L(1.5, 0))],
    1060,
    ROW.c + 58,
    {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "center",
      build: true,
      width: Math.max(...cName.map((v) => measure(v, NOTE))) + 2,
    },
  );
  // Under B, what B adds, ending left of the first requirement and over 90 px under the row, so it names none of the
  // requirements (one row of repeated marks, which no name of theirs names, as in the first pass): in English 90 px
  // left of the first, as before the requirements spread (at 45 px it named the first late, the sync audit's seat).
  nameText(
    L("关键判断出自本人", ["The key judgment", "is the member’s own"]),
    L(704, SLOT_X[0] - 116),
    ROW.b + L(46, 60),
    {
      align: "right",
      alpha: q * arrive(t, ownJudgment),
      size: NOTE,
      valign: "top",
    },
  );
}
