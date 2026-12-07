/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive, builtNote, builtRule, rails } from "../../case/objects.js";
import { stroke } from "../../drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The three levels: three rows between rails, low risk at the top, each named on its words at the row's left, what it
 * covers in the middle and what it must have at the right, built in parts as they are said, the must bar before each
 * requirement. The narration states the three together ("risk has three levels"), so the rails mean that set (D-69,
 * rule 2). Rows, not columns (D-70, rule 3): each level is said for some seconds before the next, and a column filled
 * alone at the left leaned 200 px and more; a row spans the set's width from its first words. */
// The high level's row is 20 px taller than the others (its English coverage runs to seven lines), so every note keeps
// 10 px from the row rules.
const LEVEL_TOP = [290, 476, 662],
  LEVEL_H = 176,
  LAST_H = 196,
  // In English (second pass of 27 November) the rails stand 20 px further out, the names 40 px inside the left one,
  // the coverage column 115 px further left and the requirements 20 px further right, so the low level's "local,
  // reversible work without an external commitment" stands on one line (602 px; no break of it keeps the wrapping
  // rule) and the high level's requirements keep the 490 px their setting needs.
  // 035i: in English the rails 10 px further out again and the two columns 20 px further left, so the high level's
  // requirement, the table's widest line (487 px), ends 43 px inside the right rail, as the names stand 40 px inside
  // the left one (it stood 13 px from the rail, the rows above it about 90 px). No setting of it that keeps the
  // wrapping rule is narrower: one clause to a line leaves its second line at 0.69 of the first.
  LEVEL_RAILS = L([300, 1620], [270, 1650]),
  NAME_X = LEVEL_RAILS[0] + 40,
  WHAT_X = L(600, 465),
  MUST_X = L(1120, 1120),
  NOTE_W = 440;

/* The width each note is set in: 440 px in Chinese; in English every note takes the room its column has, to the must
 * bar 24 px before MUST_X with 26 px to spare, and 10 px inside the right rail, where the shared setter keeps the
 * wrapping rule (27 November). */
const noteW = (i, kind) => (en ? { what: MUST_X - 50 - WHAT_X, must: LEVEL_RAILS[1] - 10 - MUST_X }[kind] : NOTE_W);

export function levelsStage(s, t, q) {
  if (q <= 0) return;
  const [levels, low, standard, high] = ids(s, [
      "levels",
      "low",
      "standard",
      "high",
    ]),
    lead = q * arrive(t, levels),
    named = [low, standard, high];
  // 「风险分三档」 / "Risk has three levels": the heading keeps the count; each level is named on its words.
  nameText(L("三档", "Three levels"), 960, 230, { alpha: lead });
  rails(LEVEL_RAILS[0], LEVEL_RAILS[1], 270, 860, lead);
  // The rules between the rows, their own stroke touching the rails: one mark with them. No head rule (035i): with one
  // over the first row and none under the last, the table read as cut off at its foot; open at both ends it stands as
  // the chapter's weights (07.1) and 10.1's statements stand, rails and the rules between rows, and a rule at the foot
  // would close the rails into a frame, which reads as a form to fill.
  stroke(
    () => {
      for (const y of [LEVEL_TOP[1] - 10, LEVEL_TOP[2] - 10]) {
        ctx.moveTo(LEVEL_RAILS[0], y);
        ctx.lineTo(LEVEL_RAILS[1], y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead },
  );
  const mid = (i) => LEVEL_TOP[i] + (i === 2 ? LAST_H : LEVEL_H) / 2;
  [
    L("低风险档", "Low risk"),
    L("标准档", "Standard"),
    L("高风险档", "High risk"),
  ].forEach((name, i) =>
    nameText(name, NAME_X, mid(i), {
      align: "left",
      alpha: q * arrive(t, named[i]),
      set: "levels",
    }),
  );
  const what = [
    [
      "low-what",
      L(
        ["局部、", "可逆、", "没有对外承诺的工作"],
        ["local, ", "reversible work ", "without an ", "external commitment"],
      ),
    ],
    [
      "std-what",
      L(
        [
          "跨角色或持续较久的工作、",
          "有相互竞争的方案，",
          "或者有实质的不确定",
        ],
        [
          "cross-role or ",
          "extended work, ",
          "competing options ",
          "or material uncertainty",
        ],
      ),
    ],
    [
      "high-what",
      L(
        [
          "生产、",
          "资金、",
          "敏感数据、",
          "安全或合规、",
          "删除或覆盖、",
          "不可逆的操作，",
          "或者对外承诺",
        ],
        [
          "production, ",
          "funds, ",
          "sensitive data, ",
          "security or compliance, ",
          "deletion or overwrite, ",
          "irreversibility, ",
          "or an external commitment",
        ],
      ),
    ],
  ];
  const must = [
    [
      "low-must",
      L(
        ["在一次清楚的交流里", "讲明结论、", "依据和行动"],
        [
          "its conclusion, ",
          "basis and action ",
          "must be stated ",
          "in one clear exchange",
        ],
      ),
    ],
    [
      "std-must",
      L(
        ["在现有的工作记录里", "写下问题、", "方案、", "执行路径和验收"],
        [
          "the problem, ",
          "options, ",
          "execution path ",
          "and acceptance ",
          "must be recorded ",
          "in the existing ",
          "work record",
        ],
      ),
    ],
    [
      "high-must",
      L(
        [
          "书面决定和明确授权、",
          "回滚或降级的办法、",
          "独立评审，",
          "以及人的验收",
        ],
        [
          "a written decision ",
          "and explicit ",
          "authorization, ",
          "a rollback or ",
          "degradation path, ",
          "independent review, ",
          "and human acceptance",
        ],
      ),
    ],
  ];
  for (let i = 0; i < 3; i++) {
    builtNote(t, s, what[i], WHAT_X, mid(i), {
      valign: "middle",
      width: noteW(i, "what"),
      color: P.muted,
      alpha: q,
    });
    builtRule(t, s, must[i], MUST_X, mid(i), {
      align: "left",
      valign: "middle",
      width: noteW(i, "must"),
      alpha: q,
    });
  }
}
