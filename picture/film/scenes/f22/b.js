/* 22.3 (deliver.md:95-113): the rerun's result stands on the state ladder, the nine states of a deliverable on one rail, at awaiting verification (the extension tag: that the rerun is awaiting verification here is the case's own beat, derivation-2026-11-23.md:238); verification does not imply publication, nor publication use (the way between those states, refused, twice). The four states the narration says arrive on their words, the five it does not say one every 0.3 s of voice time after the thought's first words. Every change stands on an anchor of the script. Since the round-1 sheet the thought names the state alone, so the refused "almost done" and its way are gone with their words. */

import { WEIGHT, arrive, backtestCard, extensionTag, later } from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { dot, line, stroke } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";

const ids = (s, names) => names.map((v) => at(s, v));
// The card 90 px left of where it began, so the ladder's last state and its refused ways at the right do not pull the
// lit mass more than 90 px right (rule 3 as this release's engine applies it): the refused "almost done" at its left
// had held them 50 px nearer, and without it the finished stage leaned 99.1 px right for 1.5 s (the Chinese stretch's
// audit on the new narration, 9 December). Its name 12 px higher, so the extension tag at the card's upper right
// stands 10 px or more clear of it (tools/tagclear.mjs).
const RAIL_Y = 610,
  // English card 40 px further left since the audit of 9 December, its finished ladder leaning right; in Chinese 30 px
  // further left since the names turned muted, which took the left states' weight and leaned the finished ladder
  // 90.1 px right for six samples (the engine's 90).
  CARD_X = L(820, 770),
  // The card 40 px lower since the English audit of 9 December: with the rail it stood 68 px above the content centre
  // while the states to come were still unnamed (the reviewers' 50 px).
  CARD_Y = L(380, 420),
  // The five states the narration does not name fill the ladder across the thought, not in a row at its start (English
  // audit of 9 December: at 0.3 s steps the four at the left stood alone against the card and the lit mass held 141 px
  // left of x 960 for 3.75 s; the finished ladder leans 94 px right, so the last one, Blocked, joins after "use" is
  // said and the lean never lasts the mass gate's 1.5 s). By `unsaid` index: states 0, 1, 2, 3, 6.
  UNSAID_AT = [4.3, 5.0, 5.7, 8.3, 6.4],
  // In English the nine states stand 202 px apart about x 960 (second pass of 27 November), so "Awaiting verification"
  // stands on one line (224 px; no two-line break of it keeps the wrapping rule) 1.75 em and more from its neighbours
  // in the row, and apart from them by the engine's estimate too (the derived rest check); the outer states stay
  // inside the safe area (204 px put "Unframed" at x 89).
  // The Chinese states 164 px apart about x 960, so 「已发布」 and 「已生效或在使用」 stand 1.5 em and more apart (pass
  // 041e: 160 px apart they stood 36.8 px, 1.49 em, under 0.41.0's row floor).
  // The English row 190 px apart since the English audit of 9 December (was 202): the four states the narration names
  // are all right of the middle and the finished ladder's mass stood 107 px right of it (the engine's 90); 190 keeps
  // 「Unframed」 and 「Effective or in use」 inside the safe area.
  X = (i) => 960 + (i - 4) * L(164, 196);
const STATES = L(
  [
    ["未界定"],
    ["已计划"],
    ["执行中"],
    ["受阻"],
    ["等待核验"],
    ["已核验"],
    ["已验收"],
    ["已发布"],
    ["已生效或在使用"],
  ],
  [
    ["Unframed"],
    ["Planned"],
    ["Executing"],
    ["Blocked"],
    ["Awaiting verification"],
    ["Verified"],
    ["Accepted"],
    ["Published"],
    ["Effective", "or in use"],
  ],
);
const ring = (x, alpha) =>
  stroke(() => ctx.ellipse(x, RAIL_Y, 14, 14, 0, 0, Math.PI * 2), {
    color: P.ink,
    width: WEIGHT,
    alpha,
  });
export function ladderStage(s, t, q) {
  if (q <= 0) return;
  const [rerun, awaiting, verified, published, used] = ids(s, [
      "rerun",
      "awaiting",
      "verified",
      "published",
      "used",
    ]),
    said = { 4: awaiting, 5: verified, 7: published, 8: used },
    unsaid = [0, 1, 2, 3, 6],
    lead = q * arrive(t, rerun);
  illustrative(lead);
  line(X(0) - 40, RAIL_Y, X(8) + 40, RAIL_Y, { color: P.line, width: WEIGHT, alpha: lead });
  STATES.forEach((name, i) => {
    const a =
      q *
      (i in said
        ? arrive(t, said[i])
        : later(t, rerun, L(0.3 * (unsaid.indexOf(i) + 1), UNSAID_AT[unsaid.indexOf(i)])));
    ring(X(i), a);
    nameText(name, X(i), RAIL_Y + 36, { alpha: a, size: NOTE, set: "states", valign: "top" });
  });
  // The rerun's result, on its words, standing at awaiting verification.
  const m = q * arrive(t, rerun),
    tied = q * arrive(t, awaiting);
  backtestCard(CARD_X, CARD_Y, 240, 130, { alpha: m, name: 0, rise: 60 });
  extensionTag(CARD_X + 240, CARD_Y - 24, m);
  nameText(L("重新运行的结果", "The rerun’s result"), CARD_X + 120, CARD_Y - 92, { alpha: m });
  dot(X(4), RAIL_Y, 6, { color: P.ink, alpha: tied });
  link(CARD_X + 40, CARD_Y + 134, X(4), RAIL_Y - 18, {
    route: "vhv",
    width: WEIGHT,
    alpha: tied,
    draw: { t, at: awaiting },
  });
  // Verification does not imply publication, nor publication use: the way between those states, refused. The first
  // cross stands between columns 5 and 6, not over the Accepted ring of column 6 (reading-ch8.md finding 6).
  link(X(5), RAIL_Y - 18, X(7) - 18, RAIL_Y - 18, {
    route: "vhv",
    mid: RAIL_Y - 70,
    width: WEIGHT,
    alpha: q * arrive(t, published),
    draw: { t, at: published },
  });
  cross((X(5) + X(6)) / 2, RAIL_Y - 70, 26, {
    alpha: q * later(t, published, 0.45),
    width: WEIGHT,
  });
  link(X(7) + 18, RAIL_Y - 18, X(8), RAIL_Y - 18, {
    route: "vhv",
    mid: RAIL_Y - 46,
    width: WEIGHT,
    alpha: q * arrive(t, used),
    draw: { t, at: used },
  });
  cross((X(7) + 18 + X(8)) / 2, RAIL_Y - 46, 26, { alpha: q * later(t, used, 0.1), width: WEIGHT });
}
