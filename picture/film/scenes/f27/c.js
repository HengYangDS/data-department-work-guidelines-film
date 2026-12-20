/* 27.9 to 27.12 (grow.md:84-106, 183-195, 204-206 at DDWG v10.0.3): A and S look toward the next grade, each needing B;
 * what each rests on; the same grade and evidence give the same tier, and no quota or forced distribution. Every change
 * stands on an anchor of the script; no stage has a frame (D-69). */

import {
  WEIGHT,
  arrive,
  arriveAt,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  recordMark,
  refusedName,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, dashed, line, measure } from "filmkit/drawing/strokes.js";
import { path } from "../../drawing/strokes.js";
import { check } from "../../drawing/symbols.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { growName } from "../../naming/parts.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { ramp } from "filmkit/timing/easing.js";
import { flowDot, loopPhase } from "../../drawing/flows.js";
import { cycleRing, flowingSince, scaleMark, turning } from "../f26/marks.js";

/* Each member's time: the start of its words. */
const ids = (s, names) => names.map((v) => at(s, v));
/* A tier's letter in its tile. */
function letterTile(v, x, y, alpha, { edge = P.line } = {}) {
  if (alpha <= 0) return;
  box(x - 32, y - 30, 64, 60, { fill: P.row, stroke: edge, width: WEIGHT, alpha, radius: 8 });
  nameText(v, x, y, { alpha });
}

/* 27.9 and 27.10: the member's grade and the next grade, two steps; A and S look toward the next (their letters over
 * it), and each needs B (B on the member's step, ticked). A: the same item of capability the next grade adds (an open
 * square on its step) shows in two different pieces of work (two pages, the square in each). S: a responsibility the
 * next grade adds (a gear on its step), delegated to the member (a gold way down) and carried for a full cycle (a ring
 * round the member's gear). */
const NEXT = { y: 380, from: 480, to: 1440 },
  OWN_Y = 690,
  A_X = L(730, 760),
  S_X = L(1250, 1220);
export function nextStage(s, t, q) {
  if (q <= 0) return;
  const [
      aAndS,
      nextGrade,
      requiresB,
      forA,
      sameItem,
      twoPieces,
      forS,
      responsibility,
      delegated,
      fullCycle,
    ] = ids(s, [
      "a-and-s",
      "next-grade",
      "requires-b",
      "for-a",
      "same-item",
      "two-pieces",
      "for-s",
      "responsibility",
      "delegated",
      "full-cycle",
    ]),
    lead = q * arrive(t, aAndS);
  // The two steps stand from the stage's first word; the next grade is named on its words.
  line(NEXT.from, OWN_Y, NEXT.to, OWN_Y, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("本职级", "The member’s grade"), 960, OWN_Y + 52, { alpha: lead, size: NOTE });
  const n = q * arrive(t, nextGrade);
  line(NEXT.from, NEXT.y, NEXT.to, NEXT.y, {
    color: P.ink,
    width: WEIGHT,
    alpha: Math.max(n, lead * 0.62),
  });
  nameText(L("上一职级", "The next grade"), 960, NEXT.y - 40, { alpha: n, size: NOTE });
  letterTile("A", A_X, 270, lead);
  letterTile("S", S_X, 270, lead);
  beats(t, A_X, 270, 46, [forA], { alpha: lead });
  beats(t, S_X, 270, 46, [forS], { alpha: lead });
  // The chief grade and what the decision owner states, said after the next grade is named (the English audit of
  // 9 December: the stage held still 4.3 s while they were said): two muted names, each on its words.
  nameText(L("首席看决策负责人写明的标准", "The chief grade"), 960, NEXT.y - 84, {
    alpha: q * arrive(t, cue(s, "首席", "the chief grade")),
    size: NOTE,
    color: P.muted,
  });
  const b = q * arrive(t, requiresB);
  letterTile("B", 980, OWN_Y - 44, b);
  check(1030, OWN_Y - 70, 26, { alpha: b, draw: { t, at: requiresB }, width: WEIGHT });
  // A: the same item of capability, in two different pieces of work.
  // What the next grade adds, on its step: an item of capability (an open square) and a responsibility (a gear).
  const item = q * arrive(t, sameItem);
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
  const two = q * arrive(t, twoPieces);
  // Two pieces of work side by side, touching, one mark named once; the item shows in each.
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
  // S: a responsibility of the next grade, delegated and carried for a full cycle.
  const r = q * arrive(t, responsibility),
    d = q * arrive(t, delegated),
    c = q * arrive(t, fullCycle);
  gearMark(S_X, NEXT.y, 18, { alpha: r });
  nameText(L("一项责任", "A responsibility"), S_X, NEXT.y + 48, { alpha: r, size: NOTE });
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
  cycleRing(S_X, 548, 40, { alpha: c });
  nameText(L("一个完整周期", "Carried it for a full cycle"), S_X, 604, {
    alpha: c,
    size: NOTE,
    valign: "top",
  });
  // The exception, since the round-1 sheet said in 27.10: leading a team below senior does not count. Muted, on its
  // words. In Chinese, one line of fourteen characters, it stands under the full cycle's name, a line below it, as the
  // exception to what was carried: at the cycle's right it held the finished stage 111.5 px right for 3.4 s (the
  // Chinese stretch's audit on the new narration, 9 December). In English, in two lines broken at the phrase, at the
  // right of the carried responsibility.
  nameText(
    L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]),
    L(S_X, S_X + 70),
    L(636, 548),
    {
      align: L("center", "left"),
      valign: L("top", "middle"),
      alpha: q * arrive(t, at(s, "except")),
      size: NOTE,
      color: P.muted,
    },
  );
}

/* 27.11: what each rests on: A (must) on at least three independent pieces of evidence (three records, touching, one
 * mark) from at least two different pieces of work (two pages, touching), its words beside them; S (must) on the
 * delegation record and the record of the responsibility's full cycle (a ring round it); and both on the value the
 * result's users recorded (a user and a record, joined to both). Every mark arrives with its name. A's side is drawn
 * as a column at the middle left, joined to A by a way, rather than under A at the left edge as the first pass drew
 * it, so the states built while A's half alone is said lean less. */
// A's tile at the left and S's at the right, one row; A's evidence and its pieces of work in a column under the middle left (ga), each with its words under it, S's
// two records under S, their names under them, the users' record at the bottom between the two, and the member's grade,
// the step 27.10 drew, as a wide centred base under all of it (the fourth pass: A's half is said alone for 4.7 s
// (Chinese), 4.2 s (English); the base keeps the box centred while it stands alone, and S's tile no longer stands from
// the stage's first word but enters 0.3 s before its clause).
// In Chinese A, its evidence and S's records 30 px further left (second pass of 27 November), as the circled record
// stands 60 px further right: at their places the finished stage held the engine's mass 103 px right for 6 s.
const TH = {
  a: L(565, 590),
  s: L(1290, 1280),
  top: L(307, 305),
  tile: L(293, 291),
  ga: L(860, 855),
  gs: L(1165, 1185),
};
export function thresholdStage(s, t, q) {
  if (q <= 0) return;
  const [aMust, three, twoWorks, sMust, delegationRecord, cycleRecord, value] = ids(s, [
      "a-must",
      "three-evidence",
      "two-works",
      "s-must",
      "delegation-record",
      "cycle-record",
      "value",
    ]),
    lead = q * arrive(t, aMust);
  letterTile("A", TH.a, TH.tile, lead);
  force("must", TH.a - 48, TH.tile, 44, lead);
  // The member's grade, the step 27.10 drew, as the base of both columns, wide and centred.
  line(440, 835, 1480, 835, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("本职级", "The member’s grade"), 1480, 810, {
    align: "right",
    alpha: lead,
    size: NOTE,
  });
  letterTile("S", TH.s, TH.tile, q * arrive(t, sMust - 0.15));
  // S's tile and its must bar enter 0.3 s before S's clause (arrive() leads its time by 0.15 s), within the sync rules'
  // limit for a name, so the rule S asserts is not on screen before it is said (the Chinese reader of the 0.34.0
  // preview, finding 3: they stood 4.7 s ahead).
  force("must", TH.s - 48, TH.tile, 44, q * arrive(t, sMust - 0.15));
  beats(t, TH.a, TH.tile, 46, [aMust], { alpha: lead });
  beats(t, TH.s, TH.tile, 46, [sMust], { alpha: q * arrive(t, sMust - 0.15) });
  // A's evidence: a way from A to three records under the middle left, its words under them. In Chinese the way and the
  // records arrive with 「独立的证据」, the evidence they are, after 「至少三件」 (below).
  const evidence = en ? three : saidAt(s, "three-evidence", "独立的证据"),
    e = q * arrive(t, evidence);
  link(TH.a + 36, TH.tile, TH.ga, TH.top + 50, {
    width: WEIGHT,
    alpha: e,
    draw: { t, at: evidence },
    route: "hv",
    end: false,
  });
  // Three records overlapping (40 px apart, 48 wide), as the first pass drew them.
  [TH.ga - 40, TH.ga, TH.ga + 40].forEach((x) =>
    recordMark(x - 24, TH.top + 56, 48, 60, { alpha: e, rows: 1 }),
  );
  // In Chinese 「来自至少两件不同的工作」 is a whole caption cue (narrated034), and a name is read with its lines
  // joined: A's evidence and its pieces of work are one name over that cue and its neighbour, each line joining on its
  // own words (`builtNote`), as chapter 9 set such names; English keeps two names.
  if (en)
    nameText(["At least three independent", "pieces of evidence"], TH.ga, TH.top + 134, {
      alpha: e,
      size: NOTE,
      valign: "top",
    });
  else
  // One name of two lines, each part joining on its own words: 「至少三件」 on the clause's first words, 「独立的证据，」
  // with the three records it names and their way (above), the second clause on the second line on its words. Until
  // 035t both halves joined on the clause's first words, so 「独立的证据，」 stood 0.55 s before its words; on its words
  // under records already standing, the third record waited 0.63 s for its name (the engine's seat check, 813.50 s).
  // While 「至少三件」 stands alone the stage leans -20 to -27 px (cells), where the records' arrival read -39 to -57.
  {
    const [first, own, second] = [at(s, "three-evidence"), evidence, at(s, "two-works")].map(
      (v) => arriveAt(v) + 0.15,
    );
    // In a place 280 px wide (second pass of 27 November): the first clause on one line, the setting that keeps the
    // wrapping rule.
    growName(
      t,
      ["至少三件", "独立的证据，", "来自至少两件不同的工作"],
      [first, own, second],
      TH.ga,
      TH.top + 132,
      {
        size: NOTE,
        width: 280,
        build: true,
        align: "center",
      },
    );
  }
  // From at least two different pieces of work: two pages, touching, under it; its words under them.
  const w = q * arrive(t, twoWorks);
  link(TH.ga, TH.top + L(236, 204), TH.ga, TH.top + L(254, 236), {
    width: WEIGHT,
    alpha: w,
    draw: { t, at: twoWorks },
    end: false,
  });
  documentMark(TH.ga - 44, TH.top + L(260, 242), 44, 52, { alpha: w, rows: 2 });
  documentMark(TH.ga, TH.top + L(260, 242), 44, 52, { alpha: w, rows: 2 });
  // In English one line at the pages' left, as a name beside its mark (the 0.35.0 brief, item 23: "From at least / two
  // different / pieces of work" broke "at least two"). No two-line break of it keeps the wrapping rule (0.54 and 0.70
  // of the wider line), and one line under the pages runs into the users' way up to them.
  if (en)
    nameText("From at least two different pieces of work", TH.ga + 44, TH.top + 308, {
      align: "right",
      alpha: w,
      size: NOTE,
      valign: "top",
    });
  // S's two records under S, each named on its words.
  const dr = q * arrive(t, delegationRecord),
    cr = q * arrive(t, cycleRecord);
  // In English the two records stand 17 px further apart each, and each name is centred on its record, so the names
  // keep 46 and 52 px between them on their two rows: "Full-cycle record / of the responsibility" stood 20 px right of
  // its record (the English reading of the 035o preview, finding 3), and centred at the former places its rows stood 26
  // and 32 px from the delegation's, close enough to read across. In Chinese
  // the delegation record stands 20 px left and the circled record 72 px right of the first pass's places, and both
  // names 14 px lower, so the two names, each one line, share one baseline about 65 px apart and the cycle's name
  // stands 20 px under its ring (the Chinese reading of the 0.35.0 preview, finding 3: the cycle's name stood 9 px under
  // the delegation's and over its end; then 33 px from it on one baseline, 3.5 px under the ring).
  const dd = L(-20, -17),
    dc = L(72, 17),
    sy = TH.top + L(210, 206);
  recordMark(TH.gs - 130 + dd, TH.top + 56, 100, 120, { alpha: dr, rows: 3 });
  nameText(L("委托记录", ["Delegation", "record"]), TH.gs - 80 + dd, sy, {
    alpha: dr,
    size: NOTE,
    valign: "top",
  });
  recordMark(TH.gs + 30 + dc, TH.top + 56, 100, 120, { alpha: cr, rows: 3 });
  cycleRing(TH.gs + 80 + dc, TH.top + 116, 74, { alpha: cr });
  nameText(
    L("这项责任一个完整周期的记录", ["Full-cycle record", "of the responsibility"]),
    TH.gs + L(100, 80) + dc,
    sy,
    { alpha: cr, size: NOTE, valign: "top" },
  );
  // Both: the users' record of the value, between the two, joined to both.
  const v = q * arrive(t, value),
    VX = L(1015, 1090),
    VY = TH.top + L(380, 368);
  personMark(VX - 30, VY, { alpha: v });
  recordMark(VX + 6, VY - 34, 52, 66, { alpha: v, rows: 2 });
  // The users' way to A's side ends at the pages' right side (it leaves the user to the left and rises to them).
  // In English the way rises from the figure's head to the pages' right side (the third pass: it ran through the figure,
  // between head and body, and ended on the head; the English reader of the 0.34.0 preview, finding 6).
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
  nameText(
    L("使用者记下的价值", ["The users of the result", "must record its value"]),
    VX,
    VY + 50,
    { alpha: v, size: NOTE, valign: "top" },
  );
}

/* 27.13: every tier points to a next step. A scale of the five tiers stands across the band and is named 「评定等级」 under
 * it on the thought's first word, with the thought's heading over it; both hold the band's middle from the start, so the
 * passage never opens on a title alone. Under them stand two rows, one for each kind of step: the grades it starts from
 * as a tile at the row's left, what the step leads to at its right, and the way between them whose dots run on the
 * voice's clock. The tile is named on its own clause and the outcome on its own, so no mark waits for its name. */
const STEP = {
  head: 306,
  scale: [620, 1300, 700],
  scaleName: 740,
  rows: [420, 560],
  tile: 720,
  w: 200,
  h: 70,
  way: [800, 916],
};

export function stepStage(s, t, q) {
  if (q <= 0) return;
  const [nextStep, fromBas, nextAdds, fromCd, goal] = ids(s, [
    "next-step",
    "from-bas",
    "next-adds",
    "from-cd",
    "goal",
  ]);
  const lead = q * arrive(t, nextStep);
  const [x0, x1, y] = STEP.scale;
  // The scale: its rail across the band, a tick at each of the five tiers, and a dot running along it on the clock.
  line(x0, y, x1, y, { color: P.ink, width: WEIGHT, alpha: lead });
  for (let k = 0; k < 5; k++) {
    const x = x0 + (k * (x1 - x0)) / 4;
    line(x, y - 16, x, y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
  }
  nameText(L("评定等级", "Tiers"), 960, STEP.scaleName, { alpha: lead, size: NOTE });
  nameText(
    L("每个评定等级，也指向下一步", "Each tier also points to a next step"),
    960,
    STEP.head,
    {
      alpha: lead,
      size: NOTE,
      color: P.muted,
    },
  );
  const walking = loopPhase(flowingSince(t, nextStep), x1 - x0);
  if (walking !== null)
    flowDot(x0 + walking * (x1 - x0), y, 6, walking, { color: P.evidence, alpha: lead });
  // Each kind of step: its grades, the way, and what the step leads to, each on the clause that names it.
  [
    {
      at: fromBas,
      to: nextAdds,
      y: STEP.rows[0],
      say: L("B、A 或 S", "B, A or S"),
      note: L("上一职级多出的能力和责任", "What the next grade adds"),
    },
    {
      at: fromCd,
      to: goal,
      y: STEP.rows[1],
      say: L("C 或 D", "C or D"),
      note: L("目标、辅导和改进期", "A goal, coaching, an improvement period"),
    },
  ].forEach((row) => {
    const a = q * arrive(t, row.at),
      b = q * arrive(t, row.to);
    box(STEP.tile - STEP.w / 2, row.y - STEP.h / 2, STEP.w, STEP.h, {
      fill: P.row,
      alpha: a,
      radius: 8,
    });
    box(STEP.tile - STEP.w / 2, row.y - STEP.h / 2, STEP.w, STEP.h, {
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8,
    });
    nameText(row.say, STEP.tile, row.y, { alpha: a });
    // The way is drawn on the words that name where it leads, at full ink with that name: drawn faint with its box, it
    // rested at 1.3:1 for 1.0-1.5 s waiting for the name (round 4 of the December edition's review, EN-26).
    link(STEP.way[0], row.y, STEP.way[1], row.y, {
      width: WEIGHT,
      alpha: b,
      flowing: flowingSince(t, row.to) + 0.4,
      end: false,
    });
    // The Chinese note's right end stands at the scale's right end and a long English note is anchored left at x 940, so
    // neither edition pushes its box past the scale: both keep the picture's centre on the content centre.
    nameText(row.note, en ? 940 : x1, row.y, {
      align: en ? "left" : "right",
      alpha: b,
      size: NOTE,
    });
  });
}

/* 27.14: a responsibility the next grade adds may be given only to a member who has shown both willingness and ability
 * to carry it. The responsibility is a rail across the band, its gear at the middle and its name 「委托」 over the gear.
 * The member it may be given to stands under the gear, joined to the rail by a gold way whose dots run on the voice's
 * clock, its name under it; then, on 「交给无力承担的成员」, that member gives way to one who cannot carry it and the way is
 * drawn dashed, the film's mark for something absent: the responsibility hangs, and those who relied on it have nothing.
 * One column stands on the band's middle in both states, so the picture holds its centre throughout. */
const GIVE = {
  rail: 360,
  name: 288,
  line: [620, 1300],
  way: 470,
  person: 590,
  names: [656, 656],
  incoming: 700,
  reason: [758, 812],
};
export function delegateStage(s, t, q) {
  if (q <= 0) return;
  const [okDelegated, unable, hangs, noReliance] = ids(s, [
    "delegated-ok",
    "unable",
    "hangs",
    "no-reliance",
  ]);
  const r = q * arrive(t, okDelegated);
  // The responsibility: the rail, its gear and its name, on the words that name them.
  line(GIVE.line[0], GIVE.rail, GIVE.line[1], GIVE.rail, {
    color: P.line,
    width: WEIGHT,
    alpha: r,
  });
  gearMark(960, GIVE.rail, 26, { alpha: r, turn: turning(t, okDelegated) });
  nameText(L("委托", "Delegation"), 960, GIVE.name, { alpha: r, size: NOTE });
  // The member who can carry it: a gold way down from the rail, its dots running on the clock, its name under it. It
  // gives way as the next clause names the member who cannot, over 0.35 s from that clause's entrance, eased to its end,
  // and the member who cannot follows it (`later`), so the two names never share a frame and nothing goes out within
  // one. Cut off at 2.6 times the other's entering ink, a running dot of the way at ink 85 went out within a frame (the
  // English picture check of 9 December, 1506.00 s); faded over 0.15 s while the other came, its name went out from ink
  // 77 within a frame and the gold way turned dashed within one (the stretch's audits of the same day).
  const ok = r * (1 - ramp(t, arriveAt(unable), 0.35)),
    bad = q * later(t, unable, 0.35);
  personMark(960, GIVE.person, { alpha: ok, size: 1.05 });
  nameText(L("已经表现出意愿和能力", "Has shown willingness and ability"), 960, GIVE.names[0], {
    alpha: ok,
    size: NOTE,
    valign: "top",
  });
  link(960, GIVE.rail + 8, 960, GIVE.way, {
    color: P.authority,
    width: WEIGHT,
    alpha: ok,
    flowing: flowingSince(t, okDelegated) + 0.4,
    end: false,
  });
  // The member who cannot: in its place, the way drawn dashed; the responsibility hangs, and those who relied on it
  // have nothing.
  personMark(960, GIVE.person, { alpha: bad, size: 1.05 });
  // The member who cannot is named on the row under the one that gives way, so the two names never share a line.
  nameText(L("无力承担的成员", "A member who cannot carry it"), 960, GIVE.incoming, {
    alpha: bad,
    size: NOTE,
    valign: "top",
  });
  dashed(960, GIVE.rail + 8, 960, GIVE.way, { color: P.unknown, width: WEIGHT, alpha: bad });
  nameText(L("这份责任就会悬空", "it hangs in the air"), 960, GIVE.reason[0], {
    alpha: q * arrive(t, hangs),
    size: NOTE,
    color: P.unknown,
  });
  nameText(L("依靠它的人便无所依靠", "those who rely on it have nothing"), 960, GIVE.reason[1], {
    alpha: q * arrive(t, noReliance),
    size: NOTE,
    color: P.unknown,
  });
}

/* 27.12: the same grade and the same evidence, twice (a step and a record on each row, at the centre), must lead to the
 * same tier (both ways end on one scale's one reading, under them, must); a quota (a bar cut in fixed shares, at the
 * left) and a forced distribution (a bell, at the right), close to the rows, are refused, each by its cross. Every mark arrives with its
 * name. */
export function sameStage(s, t, q) {
  if (q <= 0) return;
  const [same, sameTier, quota, forced] = ids(s, ["same", "same-tier", "quota", "forced"]),
    lead = q * arrive(t, same);
  // The heading and the two rows, drawn large (the first marks enlarged, the second pass), from the stage's first
  // words.
  nameText(L("同样的职级和同样的证据", "The same grade and the same evidence"), 960, 320, {
    alpha: lead,
  });
  // The two rows stand apart, 34 px between the records (the third pass: touching, with one way running down through
  // both, they read as one broken mark; the Chinese reader of the 0.34.0 preview, finding 1).
  const ROWS = [410, 534],
    SPINE = 1046;
  for (const y of ROWS) {
    line(840, y + 36, 940, y + 36, { color: P.ink, width: WEIGHT, alpha: lead });
    recordMark(940, y - 44, 72, 90, { alpha: lead, rows: 3 });
  }
  // The same tier's scale and the ways to it arrive on their words; each way leaves its record's right side for a
  // spine at the right, which turns in to the scale's one reading, clear of both records.
  const tierAt = sameTier,
    sc = q * arrive(t, tierAt),
    st = q * arrive(t, sameTier),
    reading = 636 + 2 * ((726 - 636) / 4);
  link(1020, ROWS[0], SPINE, ROWS[1], {
    width: WEIGHT,
    alpha: sc,
    draw: { t, at: tierAt },
    route: "hv",
    end: false,
  });
  link(1020, ROWS[1], SPINE, ROWS[1], {
    width: WEIGHT,
    alpha: sc,
    draw: { t, at: tierAt },
    end: false,
  });
  link(SPINE, ROWS[1], 986, reading, {
    width: WEIGHT,
    alpha: sc,
    draw: { t, at: tierAt + 0.2 },
    route: "vh",
  });
  scaleMark(960, 636, 726, 5, { alpha: sc, lit: 2 });
  const must = L("必须得出同样的评定等级", "Must lead to the same tier");
  force("must", 960 - measure(must, NOTE) / 2 - 24, 766, 30, st);
  nameText(must, 960, 766, { alpha: st, size: NOTE });
  const qa = q * arrive(t, quota),
    fd = q * arrive(t, forced);
  box(560, 500, 240, 36, { stroke: P.ink, width: WEIGHT, alpha: qa, radius: 2 });
  for (const x of [584, 632, 728, 776])
    line(x, 500, x, 536, { color: P.ink, width: WEIGHT, alpha: qa });
  refusedName(L("设比例", "Quota"), 680, 582, { alpha: qa, size: NOTE });
  const bell = [];
  for (let k = 0; k <= 40; k++) {
    const u = k / 40;
    bell.push([1120 + 240 * u, 540 - 70 * Math.exp(-(((u - 0.5) / 0.17) ** 2) / 2)]);
  }
  path(bell, { color: P.ink, alpha: fd, width: WEIGHT });
  line(1120, 540, 1360, 540, { color: P.line, width: WEIGHT, alpha: fd });
  refusedName(L("强制分布", "Forced distribution"), 1240, 582, { alpha: fd, size: NOTE });
}
