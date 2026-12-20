/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Every change stands on an anchor of the script. */

import { WEIGHT, arrive, documentMark, listArrive, pips } from "../../case/objects.js";
import { box, labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { blockHeight, growName, growTexts } from "../../naming/parts.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The contract and its four failures. The count stands with its heading; each failure names the failing thing on its
 * words and what goes wrong under it on its own words, as charter.md:24-29 states it, and stays until the stage leaves. */
// The lower two cards stand 6 px higher than first composed, so the taller cards (CARD_H) keep the stage's box within
// 50 px of y 510 with a margin.
/* Fourth pass: the four cards two by two under the contract, close about x 960, and the failures' rule under them
 * with the count and its pips standing on it at its middle, so the opening (the contract, then its count on the rule)
 * stands centred from its first words and the first card, alone for about 3 s while its failure is said, leans the
 * stage little. The cards first stood at the four corners round the contract, and the first leaned the stage 150 to
 * 185 px left for 3.3 s. The count names the rule where it stands (filmkit's seat check: a mark stands no longer than
 * 0.6 s of speech before a name is legible within reach of it). */
// English (pass r1-11b): the cards 368 px wide, as the third pass set them, so their names and notes keep 10 px from
// the edges by the headless width estimate; the block's centre stands 48 px right of x 960, so the first card alone does not
// hold the engine's mass 90 px left (it read −91.6 for 2.25 s). Second pass of 27 November: in English the contract,
// its count and the failures' rule stand on the cards' axis, x 990, and the cards with them, so the block is centred
// under its heading (the English reading of the 0.35.0 preview, finding 4: the cards stood 48 px right of it); centred
// on x 960, the first card alone held the engine's mass at −101.6 px for 2.25 s. In Chinese the axis stands at x 972:
// once the contract's name and the cards' names took the annotation tone (Decision 8), the first card alone at the
// left held the mass at −91.9 px from 62.50 s; 12 px right, −87.4 (builder r2, 2026-12-15).
const AXIS = L(972, 990),
  // The cards two by two about the axis, their centres this far either side of it.
  HALF_PITCH = L(182, 198),
  FAILURE_PLACES = [530, 700].flatMap((y) => [
    [AXIS - HALF_PITCH, y],
    [AXIS + HALF_PITCH, y],
  ]),
  // The failures' rule, symmetric about the axis, reaches past the cards on both sides.
  RULE_ENDS = [AXIS - L(400, 455), AXIS + L(400, 455)],
  // 92 px or more under the bottom cards' last lines, so no card's words come within reach of the rule's two halves or
  // the pips (filmkit's seat check would read them as members waiting for those names), as the base kept them apart.
  FAILURE_RULE_Y = 870;

/* The first and the third failure's notes join part by part on their own words (`partTimes`), so neither card stands
 * alone on its side with its whole note for 1.5 s or more before the next failure arrives (D-70, rule 3); every other
 * part joins on its anchor's first word, as all did first. */
const BUILT = new Set(["reasoning-q", "no-one"]);

export function noteTimes(s, notes) {
  const times = [];
  for (let k = 0; k < notes.length;) {
    const id = notes[k][1],
      group = [];
    while (k < notes.length && notes[k][1] === id) group.push(notes[k++][0]);
    times.push(...(BUILT.has(id) ? partTimes(s, id, group) : group.map(() => at(s, id))));
  }
  return times;
}

/* Each card stays under the 60,000 px² at which the frame audit judges a frame as a container to be filled. */
// 8 px taller than first composed, the names and notes where they stood, so each keeps 10 px from the card's edges.
const CARD_W = L(340, 368),
  CARD_H = 156;

export function contractStage(s, t, q) {
  if (q <= 0) return;
  const lead = q * arrive(t, at(s, "contract"));
  // The page, 110 by 140, a document named by the name under it (from 120 px wide filmkit's seat check reads a page
  // as a frame waiting for content), and its beat ring, whose radius clears the page's corners; the name keeps 10 px
  // under the ring at its widest swell (3.5 px).
  documentMark(AXIS - 55, 199, 110, 140, { alpha: lead, rows: 5 });
  nameText(L("工作质量契约", "Work-quality contract"), AXIS, 396, {
    alpha: lead,
  });
  // The count, its pips and the failures' rule come together with the count's clause: in Chinese, 「针对四种失败」
  // after the comma, from 0.25 s before 「针对」; in English, "a work-quality contract against four failures" is one
  // clause, and they come 1.3 s before "four failures", or with the contract. The count and its pips stand on the
  // rule at its middle, the rule broken either side of them, as 02.1's heading stands on its crossbar.
  const names = ids(s, ["reasoning", "patch", "communication", "ai"]),
    four = at(s, "four-failures"),
    countAt = en
      ? Math.max(at(s, "contract"), four - 1.3)
      : partTimes(s, "four-failures", ["针对"])[0] - 0.25,
    head = q * arrive(t, countAt),
    count = L("四种失败", "Four failures"),
    PIPS = { pitch: 34, n: 4 },
    group = measure(count) + 24 + (PIPS.n - 1) * PIPS.pitch + 18,
    from = AXIS - group / 2;
  nameText(count, from, FAILURE_RULE_Y, {
    align: "left",
    color: P.unknown,
    alpha: head,
  });
  pips(
    AXIS + group / 2 - 9 - ((PIPS.n - 1) * PIPS.pitch) / 2,
    FAILURE_RULE_Y,
    PIPS.n,
    names.map((w) => ramp(t, w - 0.1, 0.35)),
    { alpha: head, color: P.unknown },
  );
  // The rule comes 0.4 s before its count, so the thought's two-second instant already has the stage's width (filmkit's
  // thin_lit and off_centre gates, on the derived Chinese timing), and the count names it within 0.6 s.
  const rule = {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(at(s, "contract"), countAt - 0.4)),
  };
  line(RULE_ENDS[0], FAILURE_RULE_Y, from - 24, FAILURE_RULE_Y, rule);
  line(AXIS + group / 2 + 24, FAILURE_RULE_Y, RULE_ENDS[1], FAILURE_RULE_Y, rule);
  // Each note is authored in parts that wrap to even lines inside the card; a part arrives on its own words.
  const failures = [
    [
      L("推理混乱", "Disordered reasoning"),
      L(
        [
          ["把事实", "reasoning-q"],
          ["和选择", "reasoning-q"],
          ["混为一谈", "reasoning-q"],
        ],
        [
          ["confuses facts ", "reasoning-q"],
          ["with ", "reasoning-q"],
          ["choices", "reasoning-q"],
        ],
      ),
    ],
    [
      L("临时修补", "A quick fix"),
      L(
        [["背后的机制原封不动", "patch-q"]],
        [
          ["leaves the underlying ", "patch-q"],
          ["mechanism untouched", "patch-q"],
        ],
      ),
    ],
    [
      L("沟通", "Communication"),
      L(
        [
          ["没有人", "no-one"],
          ["能够决定", "no-one"],
          ["或行动", "no-one"],
        ],
        [
          ["leaves no one able ", "no-one"],
          ["to decide ", "no-one"],
          ["or act", "no-one"],
        ],
      ),
    ],
    [
      L("人工智能", "AI"),
      L(
        [
          ["只增加材料，", "material"],
          ["判断和结果", "material-q"],
          ["并没有因此更可靠", "material-q"],
        ],
        [
          ["produces more material ", "material"],
          ["without making judgment ", "material-q"],
          ["or outcomes more reliable", "material-q"],
        ],
      ),
    ],
  ];
  // Each card's name and note stand centred in its height, by the note of most lines in its row, so the two cards of a
  // row keep their names on one baseline (second pass of 27 November; the Chinese reading of the 0.35.0 preview, item
  // 7: the words filled each card's top half and left the lower half empty). 9 px between the name and its note.
  const noteLines = failures.map(
      ([, notes]) =>
        growTexts(
          notes.map(([v]) => v),
          CARD_W - 36,
          NOTE,
        ).length,
    ),
    pad = (i) =>
      (CARD_H -
        labelSize(LABEL) -
        9 -
        blockHeight(Math.max(noteLines[i & 2], noteLines[i | 1]), NOTE)) /
      2;
  failures.forEach(([name, notes], i) => {
    const a = q * listArrive(t, names, i),
      [x, y] = FAILURE_PLACES[i],
      top = y - CARD_H / 2,
      nameY = top + pad(i) + labelSize(LABEL) / 2;
    box(x - CARD_W / 2, top, CARD_W, CARD_H, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
    });
    nameText(name, x, nameY, { alpha: a, set: "failures" });
    growName(
      t,
      notes.map(([v]) => v),
      noteTimes(s, notes),
      x,
      nameY + labelSize(LABEL) / 2 + 9,
      {
        align: "center",
        valign: "top",
        width: CARD_W - 36,
        size: NOTE,
        color: P.muted,
        alpha: q,
        build: true,
      },
    );
  });
}
