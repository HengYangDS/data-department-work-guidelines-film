/* Scene stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  WEIGHT,
  arrive,
  personMark,
  pileMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import {
  L,
  en,
} from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { flowingSince } from "./marks.js";
import { ids } from "./stage.js";

export function askStage(s, t, q) {
  if (q <= 0) return;
  const [sameQuestion, whoRelies] = ids(s, ["same-question", "who-relies"]),
    lead = q * arrive(t, sameQuestion);
  nameText(L("同一个问题", "One question"), 960, 330, { alpha: lead, size: NOTE, color: P.muted });
  nameText(
    L("现在谁能依靠这位成员做过的事", ["who can now rely on what the member did"]),
    960,
    404,
    {
      alpha: q * arrive(t, whoRelies),
    },
  );
  const m = q * arrive(t, whoRelies);
  personMark(760, 596, { alpha: m });
  nameText(L("这位成员", "This member"), 760, 668, { alpha: m, size: NOTE });
  pileMark(1010, 570, 104, 74, 3, { alpha: m });
  if (!en)
    nameText(L("做过的事", "what they did"), 1062, 668, { alpha: m, size: NOTE, color: P.muted });
  link(796, 560, 1010, 604, { width: WEIGHT, alpha: lead, flowing: flowingSince(t, sameQuestion) });
}

/* 26.2 to 26.4: the department judges (a balance) one piece of work (a page) and a member over a period (a person over
 * a period) apart (a divider between them), each by its own standard (a stem under each); the work score under the
 * piece of work, the tier and the grade under the member's period, each a scale (grow.md:28-32: 1 to 5, five tiers,
 * eight grades, as ticks, unnamed), each arriving with its name and what it judges under it. */
// (English stands the member's side 5 px left and the work 15 px left: its name is one line, 560 px wide.)
// Second pass of 27 November: in English the tier and the grade stand 321 px apart, the member's stem near their middle,
// so the grade's words stand in the setting that keeps the wrapping rule (two lines, 366 px) 1.75 em and more from the
// tier's in their row, and the member's side 10 px further left, so the member's state and the finished stage stand
// within 50 px of x 960 (the grade 6 px further right put the finished stage 51.4 px off).
// In English "At the member’s own grade" stands on one line (304 px; no two-line setting keeps the wrapping rule
// inside no phrase), 60 px from the divider and 63 px from the grade's words in its row (the 035j reader: at 42 and
// 50 px the row read across): the tier 75 px further left (1065 to 990), the divider 63 px (840 to 777), and the member
// 17 px right (1233 to 1250), which keeps the opening's mass at -83 px (at 1233, -94 px). The department's balance and
// its name stand 26 px higher, so the balance is more than 80 px from 26.5's first mark (at 300 it stood 70 px from
// it, the motion audit's jump); with the divider between 819 and 830 its line stood 42 to 44 px from 26.2's strokes.
// In English the member stands over the middle of its scales' bar (1188), so its stem meets the bar's middle (at 1250
// it met it 62 px right, a lopsided T: the 035l brief). Its name stands in two parts, "over a period" joining on its
// own words; the first, "A member’s competence and performance", enters with the member as "separately from a
// member's" is said, whole 0.15 s before "a member's" (it stood whole 1.08 s before them, on "one piece of work": the
// English reading of the 035o preview, finding 1), and the stage cuts in on "judges", so the department and the piece
// of work, standing alone on the left (box -280 to -304 px, mass to -285 px), do so for under rule 3's 1.5 s: with
// the cut on "The department" they stood from 631.0 s, and with the member on "a member's" itself the mass held its
// seventh sample over 90 px (to 633.0 s). The work's risk note joins line by line
// on its words, "delivery risk" on "delivery", so the work's side does not weigh left alone for long (whole on "one",
// -90 px for 1.5 s). The grade and the tier keep their places: the grade's words (366 px, two lines) keep the finished
// stage within 50 px of x 960 (+48 px), and a bar centred on 1250 put it +80 px off.
// The three scales stand in two groups, the work's left of the divider and the member's two right of it, so their
// pitch is uneven (425 and 396 px); at 992 the names' gaps agreed within 4 px (307.7, 309.1), the frame audit's
// uneven_pitch, as if the names had been spaced and not the scales.
