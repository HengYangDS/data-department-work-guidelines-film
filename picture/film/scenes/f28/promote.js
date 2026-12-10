/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  gearMark,
  saidAt,
} from "../../case/objects.js";
import { builtLabel } from "../../case/text.js";
import { link } from "../../drawing/links.js";
import {
  box,
  line,
  text,
} from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import {
  L,
  en,
} from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { turning } from "../f26/marks.js";
import { ids } from "./stage.js";

export function promoteStage(s, t, q) {
  if (q <= 0) return;
  // The stage 30 px higher since the English audit of 9 December: its thought's picture stood 81 px below y 500 (the
  // engine's 77.76 px limit) and its finished state 71 px below y 510 for 3 s (the reviewers' 50 px). The marks keep
  // their places among themselves; the whole stage is composed 30 px up in English and 46 in Chinese, whose own
  // finished state stood 65 px low in the whole check of 9 December.
  ctx.save();
  ctx.translate(0, L(-14, -30));
  const [consecutive, sOrA, actual, carrying, promoted] = ids(s, [
    "consecutive",
    "s-or-a",
    "actual",
    "carrying",
    "promoted",
  ]);
  const lineAt = consecutive,
    c0 = q * arrive(t, lineAt),
    c = q * arrive(t, consecutive),
    mid = (PERIODS[1] + PERIODS[3]) / 2;
  line(PERIODS[0] - 20, 500, 1310, 500, { color: P.line, width: WEIGHT, alpha: c0 });
  for (const x of PERIODS) line(x, 484, x, 516, { color: P.ink, width: WEIGHT, alpha: c0 });
  line(PERIODS[1] + 10, 540, PERIODS[3] - 10, 540, { color: P.ink, width: WEIGHT, alpha: c });
  nameText(L("连续至少两个时期", "In at least two consecutive periods"), mid, 574, {
    alpha: c,
    size: NOTE,
  });
  // The two periods' tiers join on 「S 或 A」 / "S or A", their own words; the clause's name stands from its first words
  // (035t: on those, the tiers stood at half ink 0.97 s, in English 0.35 s, before their words). In English the boxes
  // enter with the clause, on "reaching", 0.4 s before their letters: entered with the letters, they left the promotion
  // step alone at the right, +150 px (cells) for 1.5 s, which rule 3 refuses (823.25-824.75 s). In Chinese the letters
  // come 1.0 s after the clause's first words, and the boxes enter with them.
  const sa = q * arrive(t, sOrA),
    tier = q * arrive(t, saidAt(s, "s-or-a", L("S 或 A", "S or A")));
  for (const x of [(PERIODS[1] + PERIODS[2]) / 2, (PERIODS[2] + PERIODS[3]) / 2]) {
    box(x - 70, 412, 140, 62, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: L(tier, sa),
      radius: 8,
    });
    nameText(L("S 或 A", "S or A"), x, 443, { alpha: tier, set: "periods" });
  }
  nameText(L("在本职级评定为 S 或 A", "Reaching S or A at their grade"), mid, 376, {
    alpha: sa,
    size: NOTE,
  });
  // Below, the member's step with the next grade's responsibility carried in actual work (a turning gear); the next
  // grade's step over it, up and to the right, and the gold way up as the promotion is said.
  const r = q * arrive(t, carrying),
    a = q * arrive(t, actual),
    pr = q * arrive(t, promoted),
    // In Chinese the steps stand 40 px further right (second pass of 27 November), so 「承担上一职级的一项责任」 stands on
    // one line (270 px; no break of it keeps the wrapping rule) and the stage within 50 px of x 960.
    dx = L(40, 0);
  line(800 + dx, 742, 1000 + dx, 742, { color: P.ink, width: WEIGHT, alpha: r });
  gearMark(900 + dx, 702, 22, { alpha: r, turn: turning(t, carrying) });
  // Its two lines join on their own words since the English audit of 9 December: set whole on `carrying`, "of the next
  // grade" stood legible 2.0 s before "of" (the sync audit's lead is 1.5 s). The second line joins on the first "of"
  // after `carrying`, which begins it.
  const ofAt = en
    ? (s.words.find((w) => w.text === "of" && w.start >= carrying)?.start ?? carrying + 1.5)
    : carrying;
  builtLabel(
    t,
    L("承担上一职级的一项责任", ["Carrying a responsibility", "of the next grade"]),
    en ? [carrying, ofAt] : [carrying],
    776 + dx,
    702,
    { align: "right", alpha: q, size: NOTE },
  );
  nameText(L("在实际工作中", "In actual work"), 776 + dx, L(652, 636), {
    align: "right",
    alpha: a,
    size: NOTE,
    color: P.muted,
  });
  // The exception, since the round-1 sheet said in 28.7: leading a team below senior does not count. Muted, on its
  // words. In Chinese, one line of fourteen characters, it stands on the gear's row at the right of the gold way, across
  // the turning gear from the responsibility it limits: under that name it held the finished stage 68.5 px left and
  // 54 px low for 3.7 s (the Chinese stretch's audit on the new narration, 9 December). In English, in two lines broken
  // at the phrase, under the responsibility carried.
  nameText(
    L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]),
    L(1035, 776) + dx,
    L(702, 770),
    {
      align: L("left", "right"),
      alpha: q * arrive(t, at(s, "except")),
      size: NOTE,
      color: P.muted,
    },
  );
  line(1020 + dx, 652, 1220 + dx, 652, { color: P.ink, width: WEIGHT, alpha: pr });
  nameText(L("晋升", "May be promoted"), 1120 + dx, 624, { alpha: pr });
  link(1010 + dx, 742, 1010 + dx, 652, {
    color: P.authority,
    width: WEIGHT,
    alpha: pr,
    draw: { t, at: promoted },
  });
  ctx.restore();
}

/* 28.7: entering senior or expert needs further evidence: the eight steps of 26.9, two of them, senior and expert, named
 * and lit, each with a blue record beside it. The steps give way at 「交给别人」 to 28.8's two states. */
// The steps span the safe width (470 to 1450), so 28.7's picture fills half of it and its records stand at its ends.

const PERIODS = [630, 810, 990, 1170];
