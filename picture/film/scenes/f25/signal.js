/* 25 signals, emergencies and management (evolve.md:55-64, 97-126, 163-169, 200-229, 231-257). The practice page lists
 * four conditions that require prevention before a failure, three periodic reviews and eight hard risks; high-risk
 * signals are escalated when observed; for a data error, production failure or breach, responsibility falls in two
 * steps: containment by whoever finds it, then the response and follow-through by the person responsible for the
 * affected work, who preserves inputs and versions and escalates when more permission is needed; urgency makes no
 * uncertain result reliable and grants no authority; containment comes before the record when recording first would
 * delay it; the correction is then verified, and repeated exceptions are a mechanism problem; managers protect those who
 * expose problems and may not penalize honest uncertainty, make one person's rescue the norm, or use the guidelines for
 * fault-finding, ceremony or micromanagement; the management system is repaired before a member's capability is blamed.
 * Every change stands on an anchor of the script. This is the skeleton: ten stages and their cuts, drawn in as each
 * stage is written. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  builtLabel,
  builtNote,
  documentMark,
  force,
  later,
  personMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke, text } from "../../drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { building } from "../../naming/lists.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { ramp } from "../../timing/easing.js";

/* Second pass (brief, 26 November 00:25): an entrance moved to an earlier word of its own thought: the first word of
 * segment s that starts at most `lead` s (1.3 unless given) before `own`, the entrance's own words, and never before
 * `floor`, a word of the same thought. The sync audit's limit is 1.5 s. */
const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};

const ids = (s, names) => names.map((v) => at(s, v));

/* A step of a two-step duty: a ring holding one point or two, the mark its name 第一步 / 第二步 stands beside. */
export function stepMark(x, y, n, alpha) {
  box(x - 22, y - 22, 44, 44, { stroke: P.ink, width: WEIGHT, alpha, radius: 22 });
  for (let k = 0; k < n; k++)
    box(x - 5 + (n === 2 ? (k ? 8 : -8) : 0), y - 5, 10, 10, { fill: P.ink, alpha, radius: 5 });
}

/* 25.1: the practice page as the map draws it, gold, and under it three list pages with as many rows as the narration
 * counts (four conditions, three reviews, eight hard risks), each named with the narration's own words; a must bar
 * stands before the first two, as the narration says they must be left and kept. The lists themselves are not named.
 * Under the third, what the narration says cannot offset its risks, refused. */
/* D-69, second pass and build-up pass: in both editions the tile stands over the middle, on one bar that reaches both
 * sides. The bar and its stem are the page's way to its lists: in Chinese they enter on 「还列出」, the words that say
 * the page lists them, so the tile does not stand alone for the two and a half seconds before the first list's words;
 * the tile stands high, the bar 220 px under it and as wide as the lists' row, so the opening covers a tenth of the band
 * (the Chinese reading of the 0.35.0 preview, finding 4; in English, finding 6: a pitch of 260 px, so "Three periodic
 * reviews" stands clear of its neighbours' names and bars).
 * The three lists stand left to right in the order said, four, three, eight, and the row builds as a spoken list does
 * (`building`): each list at its place in the row, the row standing half a pitch right for each list still to come and
 * closing that half pitch as a glide on the next list's words, so the first list enters under the stem and the row is
 * centred under the page as it grows. They stood centre, left, right, and read 三、四、八 at rest, against the spoken
 * 四、三、八 (round 1 of the December edition's review, N10). The page and the row stand on x 960 in both editions: the
 * Chinese stood 30 px right while the second list's two-line name stood at the left, and in this order that shift held
 * the finished stage 65 px right for 2.9 s while the offsets were said (off_centre_held, the stretch's audit of
 * 9 December).
 * The first list's page
 * enters on 「必须留下」, the start of its own words' predicate (0.9 s before 「四种情形」), its rows and name on their
 * own words. In English the bar and
 * the first list enter on its words, which follow the page's within a second and a half. */
const GROUP_X = 960,
  LIST_X = L([640, 960, 1280], [700, 960, 1220]),
  LIST_Y = L(660, 530),
  LIST_ROWS = [4, 3, 8],
  PAGE_Y = L(340, 350),
  BAR_Y = L(560, 430);

export function pointerStage(s, t, q) {
  if (q <= 0) return;
  const [page, four, leave, three, keep, eight] = ids(s, [
      "page",
      "four",
      "leave",
      "three",
      "keep",
      "eight",
    ]),
    heads = [four, three, eight],
    musts = [leave, keep, null],
    // L() reads both editions' values, so the Chinese words are looked up only in Chinese.
    bar = L(true, false) ? saidAt(s, "page", "还列出") : four,
    first = four,
    lead = q * arrive(t, page),
    // The row's offset while lists are still to come: half a pitch for each, closed on each further list's words.
    dx = building(t, heads, (LIST_X[1] - LIST_X[0]) / 2);
  tile(L("实践与演进", "Practice and Evolution"), GROUP_X, PAGE_Y, 384, lead, {
    edge: P.authority,
    h: 96,
    set: "pages",
  });
  const names = L(
    [["四种情形"], ["三类定期复盘，", "各自的目的都必须保留"], ["八种风险"]],
    [["Four conditions"], "Three periodic reviews", ["Eight hard risks"]],
  );
  const stem = q * arrive(t, bar);
  link(GROUP_X, PAGE_Y + 48, GROUP_X, BAR_Y, {
    width: WEIGHT,
    alpha: stem,
    draw: { t, at: bar },
    end: false,
  });
  // The bar stands at the whole row's width under the page; the lists hang from it at their places in the building row.
  line(LIST_X[0], BAR_Y, LIST_X[2], BAR_Y, { color: P.line, width: WEIGHT, alpha: stem });
  LIST_X.forEach((place, i) => {
    const x = place + dx,
      a = q * arrive(t, heads[i]),
      enter = i ? heads[i] : first,
      p = q * arrive(t, enter),
      y = LIST_Y;
    link(x, BAR_Y, x, LIST_Y - 84, { width: WEIGHT, alpha: p, draw: { t, at: enter }, end: false });
    documentMark(x - 45, y - 75, 90, 150, { alpha: p, rows: 0 });
    for (let k = 0; k < LIST_ROWS[i]; k++) {
      const ry = y - 41 + (k * 100) / LIST_ROWS[i];
      line(x - 29, ry, x + (k % 2 ? 9 : 27), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    // Its lines are the shared setter's, in a place 260 px wide in English, short of its neighbours' names (the
    // wrapping rule, 27 November). In Chinese the second list's two lines are two names, each joining on its own clause,
    // 「三类定期复盘，」 on 「三类」 and 「各自的目的都必须保留」 on its words, and the must bar with the second, which says
    // 「必须」: one name broken at its comma kept its first line at 65 % of the second, under the wrapping rule's 80 %, and
    // stood its second line before its clause (the Chinese picture check of 9 December, 1282.83 s); a bar at the second
    // line's edge before it joined waited 1.1 s for a name (the stretch's audit of the same day).
    const nameLines = wrapName(names[i], L(Infinity, 260), NOTE),
      lines = nameLines.length,
      step = labelSize(NOTE) * 1.3,
      apart = L(i === 1, false),
      joins = nameLines.map((v, j) => (apart && j ? saidAt(s, "keep", v) : heads[i])),
      ny = y + 110;
    nameLines.forEach((v, j) =>
      text(v, x, ny + j * step, NOTE, {
        align: "center",
        alpha: q * arrive(t, joins[j]),
        whole: apart ? v : nameLines.join(L("", " ")),
        set: "lists",
      }),
    );
    if (musts[i] !== null) {
      const w = Math.max(...nameLines.map((v) => measure(v, NOTE)));
      // The bars enter over 0.2 s in Chinese: in the role colours at 72% of focus the first bar's 0.4 s entrance on
      // 「必须留下」 peaked at a fade of 359, under the motion audit's quiet line of 400, and the state stood still 4.73 s
      // where it stood 2.67 s in the brighter gold; over 0.2 s it peaks at 704.
      const due = Math.max(musts[i], ...joins);
      force(
        "must",
        x - w / 2 - 24,
        ny + (step * (lines - 1)) / 2,
        labelSize(NOTE) * (1 + 0.3 * (lines - 1)) + 8,
        q * ramp(t, arriveAt(due), L(0.2, 0.4)),
      );
    }
  });
  // What cannot offset the eight risks, since the round-0 sheet said in 25.1: fluency, effort and an Agent's efficiency,
  // muted under the third list's name, each joining on its words, refused by a cross as 「抵消」 / "offset" is said, so the
  // picture answers the clause (it stood still 6.3 s in Chinese and 4.4 s in English, the picture checks of 9 December).
  // Each part, and the cross at the right, moves the stage's box, so no still state of the lower box lasts 2 s.
  const offsets = builtNote(
      t,
      s,
      [
        "eight",
        L(
          ["表述再流畅、", "付出再多、", "智能体的效率再高"],
          ["Fluency, ", "effort ", "or Agent efficiency"],
        ),
      ],
      LIST_X[2] + dx,
      LIST_Y + 110 + labelSize(NOTE) / 2 + 20,
      {
        centred: true,
        wholeLines: false,
        width: L(measure("表述再流畅、付出再多、", NOTE) + 2, Infinity),
        color: P.muted,
        alpha: q,
      },
    ),
    size = Math.min(26, labelSize(NOTE) * 0.9);
  cross(
    LIST_X[2] + dx + offsets.widest / 2 + 16 + size / 2,
    (offsets.top + offsets.bottom) / 2,
    size,
    {
      alpha: q * arrive(t, saidAt(s, "eight", L("抵消", "offset"))),
      width: WEIGHT,
    },
  );
  // The four conditions' own condition, since the round-1 sheet said in 25.1: that any of them creates a material
  // risk. Muted under the first list's name, at the height of the offsets under the third, each line on its words; in
  // English in two lines broken at the phrase, so it keeps clear of the second list's name.
  const condition = at(s, "condition");
  builtLabel(
    t,
    L(["任何一种带来实质风险"], ["Once any creates", "a material risk"]),
    [condition, ...(en ? [saidAt(s, "condition", "a material risk")] : [])],
    LIST_X[0] + dx,
    LIST_Y + 110 + labelSize(NOTE) / 2 + 20,
    { alpha: q, size: NOTE, color: P.muted, valign: "top" },
  );
}

/* 25.2: a high-risk signal must be escalated when observed (evolve.md:168-169): the signal, a small rust mark on a
 * time line, observed (a blue tick), and its gold way up to the decision owner with its must bar; the calendar's date
 * further on, a tick on the same line, which must not delay containment or a decision: the way that would wait for it
 * refused. */
export function signalStage(s, t, q) {
  if (q <= 0) return;
  const [signal, observed, escalated, calendar, delay] = ids(s, [
      "signal",
      "observed",
      "escalated",
      "calendar",
      "delay",
    ]),
    lead = q * arrive(t, signal);
  // D-69: the time line 40 px higher than before, so the opening stands nearer the middle in height.
  line(280, 560, 1640, 560, { color: P.line, width: WEIGHT, alpha: lead });
  // Build-up pass: the signal stands at x 820 on the time line, not 480, so the names under it do not lean the stage left
  // while the time line is its only other mass.
  const SX = 820;
  box(SX - 12, 548, 24, 24, { fill: P.unknown, alpha: lead, radius: 4 });
  nameText(L("高风险的苗头", "High-risk signals"), SX, 610, { alpha: lead });
  const o = q * arrive(t, observed);
  nameText(L("一经发现", "When observed"), SX, 656, { alpha: o, size: NOTE, color: P.evidence });
  const e = q * arrive(t, escalated),
    up = L("必须上报", "Must be escalated");
  link(SX - 8, 546, 900, 340, {
    route: "vh",
    color: P.authority,
    width: WEIGHT,
    alpha: e,
    draw: { t, at: escalated },
  });
  personMark(940, 340, { color: P.authority, alpha: e });
  force("must", 990, 340, 36, e);
  nameText(up, 1014, 340, { align: "left", alpha: e });
  // The calendar does not delay containment or a decision.
  const c = q * arrive(t, calendar),
    d = q * arrive(t, delay);
  line(1360, 540, 1360, 580, { color: P.ink, width: WEIGHT, alpha: c });
  nameText(L("日程", "A calendar"), 1360, 616, { alpha: c });
  // The way that would wait for the calendar, lifted off the time line, its cross on the way itself (reading-ch9.md
  // finding 7b).
  link(SX + 20, 546, 1360, 534, {
    route: "vhv",
    mid: 480,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: delay },
    end: false,
  });
  cross(1140, 480, 26, { alpha: q * later(t, delay, 0.4), width: WEIGHT });
  nameText(L("耽误控制影响或作出决定", "Delay containment or a decision"), 1140, 434, {
    alpha: d,
    size: NOTE,
    color: P.muted,
  });
}

/* 25.3: when a data error, a production failure, or a permission or compliance breach threatens data, production,
 * downstream use or compliance (evolve.md:233-234): the three failures, rust tiles, each on the failures' words; what
 * they threaten, four ink tiles; responsibility in two steps, two numbered places.
 * D-69: the three failures stand as one row, centred, low enough that the row and its line are centred while they
 * stand alone; the four threatened things hang in a row under the line, and the two steps stand on one line under
 * them, the name and its two marks centred together. */
const THREAT = { y: 442, line: 540, under: 600, steps: 672 };

export function threatStage(s, t, q) {
  if (q <= 0) return;
  const [failures, threatens, twoSteps] = ids(s, ["failures", "threatens", "two-steps"]),
    lead = q * arrive(t, failures),
    fails = [
      [L("数据错误", "A data error"), L("数据错误", "a data error")],
      [L("生产故障", "A production failure"), L("生产故障", "a production failure")],
      [
        L("权限、合规上的违规", "A permission or compliance breach"),
        L("权限、合规上的违规", "a permission or compliance breach"),
      ],
    ],
    widths = fails.map(([name]) => Math.max(200, measure(name, NOTE) + 64)),
    gap = 30;
  let x = 960 - (widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1)) / 2;
  // Build-up pass, English: the second and third failure tiles enter on the first word at most 0.5 s and 1.2 s before their
  // own words, so the row is not left of the middle for long; the first keeps its entrance. Since the December edition's
  // narration the third enters with the second, on "a production failure": at 0.6 s the first two held the engine's mass
  // at −113 px for 1.75 s (the English picture check of 9 December, 1232.00 s).
  const centres = fails.map(
    (_, i) => x + widths.slice(0, i).reduce((a, b) => a + b, 0) + i * gap + widths[i] / 2,
  );
  fails.forEach(([name, said], i) => {
    tile(
      name,
      centres[i],
      THREAT.y,
      widths[i],
      q *
        arrive(
          t,
          i
            ? L(
                saidAt(s, "failures", said),
                soon(s, saidAt(s, "failures", said), failures, i === 1 ? 0.5 : 1.2),
              )
            : saidAt(s, "failures", said),
        ),
      { edge: P.unknown, set: "failures", h: 80 },
    );
    x += widths[i] + gap;
  });
  const th = q * arrive(t, threatens);
  line(300, THREAT.line, 1620, THREAT.line, { color: P.line, width: WEIGHT, alpha: lead });
  // The three are joined by one bracket under the row, and the way down leaves from its middle: from the row's centre
  // alone the way left 16 px inside the middle tile's right end, and read as that tile's link (the English reading of
  // the 85ea26e9 preview, finding 5). The tiles differ in width, so the bracket's middle, the midpoint of its two legs, is not x 960: the way leaves from it (item 2, 27 November).
  const BR = THREAT.y + 52,
    bracketMid = (centres[0] + centres[2]) / 2 + (en ? 3 : 0);
  stroke(
    () => {
      ctx.moveTo(centres[0], THREAT.y + 42);
      ctx.lineTo(centres[0], BR);
      ctx.lineTo(centres[2], BR);
      ctx.lineTo(centres[2], THREAT.y + 42);
      ctx.moveTo(bracketMid, BR);
    },
    { color: P.line, width: WEIGHT, alpha: th },
  );
  link(bracketMid, BR, bracketMid, THREAT.line, {
    width: WEIGHT,
    alpha: th,
    draw: { t, at: threatens },
    end: false,
  });
  [
    [L("数据", "Data"), L("数据", "data")],
    [L("生产", "Production"), L("生产", "production")],
    [L("下游使用", "Downstream use"), L("下游使用", "downstream use")],
    [L("合规", "Compliance"), L("合规", "compliance")],
  ].forEach(([name, said], i) =>
    tile(name, 420 + i * 360, THREAT.under, 240, q * arrive(t, saidAt(s, "threatens", said)), {
      edge: P.ink,
      set: "threatened",
    }),
  );
  const two = q * arrive(t, twoSteps),
    twoName = L("责任分两步", "Responsibility falls in two steps"),
    tw = measure(twoName, LABEL),
    left = 960 - (tw + 24 + 48 + 16 + 48) / 2;
  nameText(twoName, left, THREAT.steps, { align: "left", alpha: two });
  [left + tw + 24 + 24, left + tw + 24 + 48 + 16 + 24].forEach((cx, i) => {
    box(cx - 24, THREAT.steps - 24, 48, 48, {
      stroke: P.ink,
      width: WEIGHT,
      alpha: two,
      radius: 24,
    });
    for (let k = 0; k <= i; k++)
      box(cx - 5 + (i ? (k ? 8 : -8) : 0), THREAT.steps - 5, 10, 10, {
        fill: P.ink,
        alpha: two,
        radius: 5,
      });
  });
}
