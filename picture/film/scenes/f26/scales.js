/* Scene stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  WEIGHT,
  arrive,
  balanceMark,
  documentMark,
  personMark,
} from "../../case/objects.js";
import {
  line,
  measure,
} from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { growName } from "../../naming/parts.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import {
  L,
  en,
} from "../../timeline.js";
import {
  at,
  partTimes,
} from "../../timing/anchors.js";
import {
  ahead,
  early,
  periodTicks,
  scaleMark,
} from "./marks.js";
import { ids } from "./stage.js";

export function scalesStage(s, t, q) {
  if (q <= 0) return;
  const [
      department,
      piece,
      memberPeriod,
      apart,
      standard,
      score,
      risk,
      tier,
      ownGrade,
      periodWork,
      grade,
      carry,
    ] = ids(s, [
      "department",
      "piece",
      "member-period",
      "apart",
      "standard",
      "score",
      "risk",
      "tier",
      "own-grade",
      "period-work",
      "grade",
      "carry",
    ]),
    lead = q * arrive(t, department);
  // The department's balance stands over the divider, which hangs from its foot from the department's words (the
  // second pass: the stage's mechanism, one judgment parted in two, stands from its first words); 「分开评判」 /
  // "Separately" is written beside it on its own words.
  balanceMark(COL.divider, L(300, 274), { alpha: lead });
  nameText(L("部门", "The department"), COL.divider, L(244, 218), { alpha: lead, size: NOTE });
  line(COL.divider, L(324, 298), COL.divider, 830, { color: P.line, width: WEIGHT, alpha: lead });
  const ap = q * arrive(t, apart);
  nameText(L("分开评判", "Separately"), COL.divider + 16, 420, {
    align: "left",
    alpha: ap,
    size: NOTE,
    color: P.muted,
  });
  // The heads: one piece of work; a member and the period.
  const pc = q * arrive(t, piece);
  documentMark(COL.work - 28, 454, 56, 70, { alpha: pc, rows: 3 });
  nameText(L("一件工作", "One piece of work"), COL.work, 556, { alpha: pc });
  // English says the member's side in the same clause as the piece of work: it enters 0.4 s ahead of its words (above);
  // Chinese says it in a clause of its own, 0.6 s ahead of its words.
  const memberAt = L(ahead(s, "member-period", 0.6), ahead(s, "member-period", 0.4)),
    mp = q * arrive(t, memberAt);
  personMark(COL.member, 470, { alpha: mp });
  // In English the period spans the member's two scales (990 to 1386), as their bar under it does, so the box stands
  // within 50 px of x 960 from the member's entrance while "over a period" waits for its words (-42 px; at 300 px wide
  // the box read -62 px for 3.0 s, the frame audit's off_centre_held).
  const span = L(150, 198);
  line(COL.member - span, 516, COL.member + span, 516, { color: P.line, width: WEIGHT, alpha: mp });
  periodTicks(COL.member - span, COL.member + span, 514, { alpha: mp, h: 10 });
  // In English the name stands in two parts, each at its mark: "A member's competence and performance" centred under
  // the person, with it, and "over a period" beside the period's right end, joining on its own words (the third pass:
  // with the whole name in early, the picture held still through 3.9 s of speech, over the still scan's 3.5 s). As one
  // line built in two parts (no break of it keeps the wrapping rule inside no phrase, the fourth pass), the first part
  // stood alone 75 px left of the person for 2.5 s (the English reading of the 035n preview, finding 2).
  if (en) {
    nameText("A member’s competence and performance", COL.member, 568, { alpha: mp, size: NOTE });
    nameText("over a period", COL.member + span + 16, 516, {
      align: "left",
      alpha: q * arrive(t, overAPeriod(s)),
      size: NOTE,
    });
  } else
    nameText(["一位成员一段时期的", "专业能力和工作表现"], COL.member, 568, {
      alpha: mp,
      size: NOTE,
    });
  // Each by its own standard: a stem under each head, the right one branching to its two scales.
  const own = q * arrive(t, standard);
  line(COL.work, 590, COL.work, 620, { color: P.line, width: WEIGHT, alpha: own });
  line(COL.member, 616, COL.member, 624, { color: P.line, width: WEIGHT, alpha: own });
  line(COL.tier, 624, COL.grade, 624, { color: P.line, width: WEIGHT, alpha: own });
  // The scales, each with its name and what it judges.
  const sc = q * arrive(t, score);
  scaleMark(COL.work, RULER.top + 50, RULER.bottom + 30, 5, { alpha: sc });
  nameText(L("工作评分", "A work score"), COL.work, 756, { alpha: sc });
  if (en) {
    const lines = ["One piece of work’s", "delivery risk"];
    growName(t, lines, [risk, partTimes(s, "risk", lines)[1]], COL.work, 782, {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "center",
      build: true,
      width: Math.max(...lines.map((v) => measure(v, NOTE))) + 2,
    });
  } else
    nameText("一件工作的交付风险", COL.work, 782, {
      alpha: q * arrive(t, risk),
      size: NOTE,
      valign: "top",
    });
  const tr = q * arrive(t, tier);
  scaleMark(COL.tier, RULER.top + 50, RULER.bottom + 30, 5, { alpha: tr });
  nameText(L("评定等级", "A tier"), COL.tier, 756, { alpha: tr });
  nameText(L("一个时期的工作", "One period’s work"), COL.tier, 794, {
    alpha: q * arrive(t, periodWork),
    size: NOTE,
  });
  nameText(L("按成员本人的职级", "At the member’s own grade"), COL.tier, 814, {
    alpha: q * arrive(t, ownGrade),
    size: NOTE,
    color: P.muted,
    valign: "top",
  });
  const gr = q * arrive(t, grade);
  scaleMark(COL.grade, RULER.top + 50, RULER.bottom + 30, 8, { alpha: gr });
  nameText(L("职级", "A grade"), COL.grade, 756, { alpha: gr });
  nameText(
    L(
      ["已经证明能够", "可靠承担的责任"],
      "The responsibility the member has shown they can reliably carry",
    ),
    COL.grade,
    782,
    { alpha: q * arrive(t, carry), size: NOTE, valign: "top", width: L(Infinity, 380) },
  );
}

/* 26.5: all three rest only on the work the member did: the three scales, gathered by one way down to the member's
 * work, a pile of pages. The stage names only what they rest on (the owner, 25 and 26 November: say what a thing rests
 * on, not what it excludes), so no trait is drawn. The pile and its name stand with the stage, from the thought's first
 * words, inside its one clause and 0.6 s (zh) and 1.1 s (en) ahead of 「成员做过的工作」 / "work the member did" (the
 * sync audit allows 1.5 s), so the scales' stage brings a name of its own as it cuts in; the ways down still draw on
 * those words. With the pile on its words, the three scales' names, the previous stage's own, held 1.39 s into the
 * English thought (round 0 of the December edition, EN-11). */

const COL = {
    work: L(560, 565),
    divider: L(840, 777),
    member: L(1260, 1188),
    tier: L(1120, 990),
    grade: L(1400, 1386),
  },
  RULER = { top: 590, bottom: 690 };
const overAPeriod = (s) =>
  partTimes(s, "member-period", ["A member’s competence and performance", "over a period"])[1];
