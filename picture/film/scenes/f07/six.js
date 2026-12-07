/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive, arriveAt, builtNote, force, saidAt } from "../../case/objects.js";
import { box, dot, stroke } from "../../drawing/strokes.js";
import { nameText, wholeOf } from "../../naming/names.js";
import { blockHeight } from "../../naming/parts.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { ramp } from "../../timing/easing.js";
import { glide } from "../../timing/pace.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The six boundaries (decide.md:49-58): a pointed list, its should bar and count on "six boundaries", the six names
 * in the guidelines' order, each with its place, from the count's words (对象 / "Subject" on its own words in the
 * first checkpoint), since the narration names them only by count; then the four checkpoints on one rail, each built
 * on its words, their must bar at the rail's start. */
/* Two rows of three, so the row stays whole on both sides while 对象 / "Subject" waits for its words. The grid stands
 * centred in both editions. In English, whose first two notes are long, it glides SIX_AWAY px right with its heading as
 * the first checkpoint arrives, so the stage does not lean left while the others wait, and back to the centre as the
 * last arrives (035t). In 035s it stood there throughout: 44 px right of the frame's centre at rest, and the stage's
 * weight 77 px right while "Subject" waited (63 in 035r; the English reading of 035s). */
const SIX_AT = [...Array(6)].map((_, i) => [660 + (i % 3) * 300, 410 + Math.floor(i / 3) * 76]),
  SIX_AWAY = L(0, 44);

const SIX_NAMES = [
  L("对象", "Subject"),
  L("范围", "Scope"),
  L("时间", "Time"),
  L("责任", "Responsibility"),
  L("证据", "Evidence"),
  L("行动", "Action"),
];

/* The checkpoints stand 280 px apart from x 580 (fourth pass; 320 apart from x 520 before), so the first two, said
 * over about 6 s while the others wait, keep the stage's weight within 90 px of x 960; each note keeps 30 px or more
 * from its neighbours. */
// In English the second note is set at its phrases in two lines ("recheck facts, options and authority / at material
// decisions or changed risk", the only setting of its words that keeps the wrapping rule and divides no phrase: 396
// and 404 px). No setting of the first note both keeps the rule and divides no phrase; it is set at its phrases
// against the rule's shares, an exception declared in the film's configuration, in the setting whose stage is the most
// balanced (the owner's choice of 1 December 2026): "align its subject / and success condition at the start", 170 and
// 368 px, its first line 0.46 of the second. Each setting at the least pitch that keeps the first two notes 44 px
// apart, its block placed so that the stage's box stands as in 035t (29 px right of x 960 while the first two notes
// wait, 45 at rest), the stage's weight while they wait (373.5 to 379.3 s on the preview's timing), then at rest, stood
// by the engine's cells and the readers' lit pixels: this setting -51 and -62 px, then -6 and -10; three lines, "align
// its subject / and success condition / at the start" (170, 241 and 118 px; 0.71 and 0.49), -53 and -62, then -18
// and -21, its box 16 px lower; "align its subject and success condition / at the start" (419 and 118 px; 0.28) needs
// 455 px, at which the fourth note crosses the safe area's edge (x 1824) unless the block stands at least 16 px
// further left, where it leaned -59 and -69, then -13 and -15 (035t, the first note broken inside "success condition":
// -51 and -61, then -13 and -15). The checkpoints stand 430 px apart from x 408, 2 px right of that place, so that the
// weight while the first two notes wait stands no further left than in 035t (-49 and -61), then -7 and -9, the box 31
// and 47 px right.
const POINT_X = L([580, 860, 1140, 1420], [408, 838, 1268, 1698]);

const FIRST_NOTE = [["align its subject"], ["and success ", "condition ", "at the start"]];

/* A note set in authored lines, each a list of parts: each line built on its words as builtNote builds one, centred
 * on x, one line step under the last, and every line registered with the note's whole text, so that the frame audit
 * reads the lines as one label. */
export function linedNote(t, s, id, lines, x, y, o) {
  const whole = wholeOf(lines.flat()),
    step = blockHeight(2, NOTE) - blockHeight(1, NOTE);
  lines.forEach((parts, r) => builtNote(t, s, [id, parts], x, y + r * step, { ...o, width: Infinity, whole }));
}

export function sixStage(s, t, q) {
  if (q <= 0) return;
  const six = at(s, "six"),
    head = q * arrive(t, six),
    // The five names the narration never says join with the count, one every 0.15 s; 对象 / "Subject" joins on its
    // own words in the first checkpoint, 「对齐对象」 / "align its subject".
    whens = SIX_NAMES.map((_, i) => arriveAt(six) + 0.15 * i),
    points = ids(s, ["align", "recheck", "verify-end", "handoff"]),
    dx = SIX_AWAY * (glide(t, arriveAt(points[0]), SIX_AWAY) - glide(t, arriveAt(points[3]), SIX_AWAY));
  whens[0] = saidAt(s, "align", L("对象", "subject"));
  force("should", L(860, 830) + dx, 330, 40, head);
  nameText(L("六条边界", "Six boundaries"), L(890, 860) + dx, 330, {
    align: "left",
    alpha: head,
  });
  // Each boundary's place and name join together, in the guidelines' order.
  SIX_NAMES.forEach((name, i) => {
    const a = q * ramp(t, whens[i] - 0.15, 0.4);
    const x = SIX_AT[i][0] + dx,
      y = SIX_AT[i][1];
    box(x - 130, y - 30, 260, 60, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8,
    });
    nameText(name, x, y, { alpha: a, size: NOTE, set: "six" });
  });
  stroke(
    () => {
      ctx.moveTo(POINT_X[0] - 60, 620);
      ctx.lineTo(POINT_X[3] + 60, 620);
    },
    { color: P.line, width: WEIGHT, alpha: q * arrive(t, points[0]) },
  );
  force("must", POINT_X[0] - 76, 620, 44, q * arrive(t, points[0]));
  const notes = [
    [
      "align",
      // Fourth pass: broken as 「在开始时对齐 / 对象和成功条件」, so the first line is not under half the second. In
      // English set in its own lines (FIRST_NOTE).
      L(["在开始时对齐", "对象和成功条件"], FIRST_NOTE),
    ],
    // The narration's words whole, 「在」 included as in the first checkpoint (the echo-cuts sheet, row 6, D-90): two
    // lines, the first 92 % of the second.
    [
      "recheck",
      L(
        ["在重大决定或风险变化时", "重新核对事实、方案和权限"],
        [
          "recheck facts, ",
          "options and authority ",
          "at material decisions ",
          "or changed risk",
        ],
      ),
    ],
    ["verify-end", L(["结束时核验"], ["verify at the end"])],
    [
      "handoff",
      L(["中断时留下交接"], ["leave a handoff ", "when interrupted"]),
    ],
  ];
  points.forEach((when, i) => {
    dot(POINT_X[i], 620, 13, { color: P.ink, alpha: q * arrive(t, when) });
    // Each note joins part by part on its words, in its place (035s): set whole by lines, "options and authority" stood
    // 0.9 s before its words, "or changed risk" 0.9 s and "and success" 0.7 s (the English reading of 035r, finding 1).
    // Each Chinese line is one part, so the Chinese is unchanged.
    const [id, parts] = notes[i],
      o = { centred: true, wholeLines: false, width: L(300, [320, 420, 270, 270][i]), alpha: q };
    if (Array.isArray(parts[0])) linedNote(t, s, id, parts, POINT_X[i], 660, o);
    else builtNote(t, s, notes[i], POINT_X[i], 660, o);
  });
}
