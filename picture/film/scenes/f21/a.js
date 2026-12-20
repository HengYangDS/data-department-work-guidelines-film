/* 21.1 and 21.2, the first finding: for some dates the earlier snapshot shows the corrected values became available only
 * after the simulated decisions (data.md:159-162, an extension that it occurs here), so they cannot stand for what was
 * known then; they are replaced or excluded, the affected results rerun, and only then is use admission requested.
 * The case's chart is shared by the stages of 21 (`C`). Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  chartOf,
  extensionTag,
  force,
  gearMark,
  later,
  neededRing,
  tile,
  trace,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { mix } from "filmkit/timing/easing.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

// From x 665 to 1425: the series stands drawn only up to the stretch in question, so the chart starts right of the
// stage's left edge and its drawn part stands near enough the centre while it is drawn, and the chart's whole extent,
// with the snapshot's name at its left, stands within 50 px (D-69, design.md §14 rule 3, its build-up clause and its
// still states; the engine's gates).
export const C = chartOf({ x0: 665, x1: 1425, axis: 600, cy: 440, sy: 0.75 });
export const [A, B] = C.window;
export const MID = (A + B) / 2;
/* The row of 21.1's two series names: one centre line, so their lines share baselines in either edition. */
const NAME_Y = C.top - 48;

/* 21.1: the earlier snapshot's history drawn on as it is named; the corrected values in rust over the stretch in question
 * (named over their own stretch), the snapshot named over the stretch before them, so each name stands over what it
 * names; the simulated decisions as gold ticks on one bracket under the axis, named at its left; the time the corrected
 * values became available, a blue tick at the republication, after all three decisions as chapter 1 draws it
 * (data.md:139-140; scenes/f01, 重新发布 at the chart's `republished`), its blue way along the axis from the bracket's
 * end, drawn on the later of the two anchors (English says "available" before "decisions"); the stretch of dates a rust
 * band under the axis. */
export function firstStage(s, t, q) {
  if (q <= 0) return;
  const [some, snapshot, corrected, decisions, avail] = ids(s, [
      "some",
      "snapshot",
      "corrected",
      "decisions",
      "later",
    ]),
    lead = q * arrive(t, some),
    sn = q * arrive(t, snapshot),
    cr = q * arrive(t, corrected),
    d = q * arrive(t, decisions),
    av = q * arrive(t, avail),
    joined = Math.max(decisions, avail),
    [d0, d1, d2] = C.decisions,
    rep = C.republished;
  illustrative(lead);
  extensionTag(C.x1, C.top - 52, lead);
  line(C.x0, C.axis, C.x1, C.axis, { color: P.line, width: WEIGHT, alpha: lead });
  trace(C.published(C.x0, A), { alpha: sn, draw: { t, at: snapshot } });
  trace(C.published(A, MID), { alpha: sn * mix(1, 0.62, cr), draw: { t, at: snapshot } });
  // Right-aligned 30 px before its stretch's end, so it stays apart from the corrected values' name on the narrower chart;
  // in Chinese 46 px, so the two names in their row stand 1.5 em and more apart (pass 041e: 30.3 px, 1.04 em, under
  // 0.41.0's row floor).
  nameText(L("更正前的快照", "The earlier snapshot"), A - L(46, 30), NAME_Y, {
    align: "right",
    alpha: sn,
  });
  const rev = C.revised(A, MID);
  trace(rev, { color: P.unknown, alpha: cr, draw: { t, at: corrected } });
  // In English the two names are two-line blocks; the corrected values' starts 30 px into its stretch, so the two stand
  // 60 px apart and do not read across as one line (the English reading of chapters 6 to 11, finding 10).
  nameText(L("更正后的数值", "The corrected values"), L((A + MID) / 2, A + 30), NAME_Y, {
    color: P.unknown,
    alpha: cr,
    align: L("center", "left"),
  });
  // The simulated decisions on one gold bracket under the axis: one mark, named once.
  stroke(
    () => {
      for (const x of [d0, d1, d2]) {
        ctx.moveTo(x, C.axis - 16);
        ctx.lineTo(x, C.axis + 32);
      }
      ctx.moveTo(d0, C.axis + 32);
      ctx.lineTo(d2, C.axis + 32);
    },
    { color: P.authority, width: WEIGHT, alpha: d },
  );
  nameText(L("模拟决策", "Simulated decisions"), d0 - 24, C.axis + 32, {
    align: "right",
    color: P.authority,
    alpha: d,
  });
  link(d2, C.axis, rep, C.axis, {
    color: P.evidence,
    width: WEIGHT,
    alpha: q * arrive(t, joined),
    draw: { t, at: joined },
    end: false,
  });
  line(rep, C.axis - 18, rep, C.axis + 18, { color: P.evidence, width: WEIGHT, alpha: av });
  nameText(L("才可以获得", "Available only after"), rep, C.axis - 54, {
    color: P.evidence,
    alpha: av,
  });
  line(A, C.axis + 72, MID, C.axis + 72, { color: P.unknown, width: WEIGHT, alpha: lead });
  nameText(L("一部分日期", "Some dates"), (A + MID) / 2, C.axis + 112, { alpha: lead });
}

/* 21.2: those values, a small card of the rust corrected stretch; the way from them to the information available then,
 * an open place, crossed; replaced or excluded (a gear, with the must bar), the affected results rerun (the backtest
 * card), and only then use admission, a gold tile at the end of the way. The rerun's English name on one line, so the
 * whole stage stands within 50 px of y 510 when it settles (rule 3). */
const TOP = 82,
  // The upper row (the values' card and the open place) TOP px lower and the lower row (the gear, the rerun, use
  // admission) at LOW, 26 px higher, than they began, so the opening state and the whole stage each stand within
  // 50 px of y 510; in Chinese the values' card 20 px and the gear 60 px right of where they began, so the gear and
  // its must bar, with the card and the open place, do not pull the lit mass more than 90 px left (rule 3 as this
  // release's engine applies it); in English the card 60 px right of where it began (30 px on the whole check of
  // 9 December, 30 more once the names turned muted: builder r2, 2026-12-15), and the gear further still (below).
  LOW = 614,
  CARD_X = L(680, 720),
  M = chartOf({ x0: CARD_X - 170, x1: CARD_X + 330, axis: 455 + TOP, cy: 400 + TOP, sy: 0.3 }),
  // The gear stands under the card's right half, so it and its must bar sit nearer the centre.
  GEAR_X = CARD_X + 40,
  RING_X = 1340,
  RERUN = { x: 910, w: 240 };
export function dutyStage(s, t, q) {
  if (q <= 0) return;
  // The way to the information available then, its open place and its name come with 「不能当作」 / "cannot be used",
  // the words of the refusal, so the values' card does not stand alone 1.5 s at the left; the cross is set as the
  // refused phrase ends, on the information's own words, as before.
  const [values, said, replace, rerun, admission] = ids(s, [
      "values",
      "info",
      "replace",
      "rerun",
      "admission",
    ]),
    info = cue(s, "不能当作", "cannot be used"),
    lead = q * arrive(t, values),
    [wa, wb] = M.window;
  box(CARD_X - 150, 330 + TOP, 300, 150, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: lead,
    radius: 8,
  });
  line(CARD_X - 130, M.axis, CARD_X + 130, M.axis, { color: P.line, width: WEIGHT, alpha: lead });
  trace(M.revised(wa, wb), { color: P.unknown, alpha: lead });
  nameText(L("这些数值", "Those values"), CARD_X, 296 + TOP, { alpha: lead });
  const i = q * arrive(t, info);
  link(CARD_X + 158, 405 + TOP, RING_X - 50, 405 + TOP, {
    width: WEIGHT,
    alpha: i,
    draw: { t, at: info },
  });
  cross((CARD_X + 158 + RING_X - 50) / 2, 405 + TOP, 26, {
    alpha: q * later(t, said, 0.45),
    width: WEIGHT,
  });
  neededRing(RING_X, 405 + TOP, { alpha: i, r: 28 });
  // Named above its open place, 10 px clear of it, so the name keeps clear of use admission's tile and of the rerun's
  // card below, and the stage's box does not reach right of the tile (the English name on two lines).
  nameText(L("当时可以获得的信息", ["Information", "available then"]), RING_X, TOP + L(348, 328), {
    alpha: i,
  });
  // The gear, its bar and its name 60 px further right in English since the whole check of 9 December: they joined the
  // card's left mass while the refused phrase was said, and the mass held 116 px left of x 960 for 1.5 s.
  const gearX = L(GEAR_X, GEAR_X + 60),
    g = q * arrive(t, replace),
    gname = L("替换或剔除", "Replaced or excluded");
  link(gearX, 484 + TOP, gearX, LOW - 36, {
    width: WEIGHT,
    alpha: g,
    draw: { t, at: replace },
    end: false,
  });
  gearMark(gearX, LOW, 28, { alpha: g });
  // The gear's name now ends 40 px left of the gear: moved right, it ran into the way from the rerun card.
  force("must", gearX - 40 - widest(gname) - 24, LOW + 70, 32, g);
  nameText(gname, gearX - 40, LOW + 70, { align: "right", alpha: g });
  const r = q * arrive(t, rerun);
  link(gearX + 38, LOW, RERUN.x - 8, LOW, { width: WEIGHT, alpha: r, draw: { t, at: rerun } });
  backtestCard(RERUN.x, LOW - 85, RERUN.w, 150, { alpha: r, name: 0, rise: 70 });
  nameText(
    L("重新运行受影响的结果", "The affected results rerun"),
    RERUN.x + RERUN.w / 2,
    LOW + 122,
    { alpha: r },
  );
  const a = q * arrive(t, admission);
  link(RERUN.x + RERUN.w + 8, LOW, RING_X - 138, LOW, {
    width: WEIGHT,
    alpha: a,
    draw: { t, at: admission },
  });
  tile(L("用途准入", "Use admission"), RING_X, LOW, 260, a, { edge: P.authority });
}
