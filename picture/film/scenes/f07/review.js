/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import { WEIGHT, arrive, balanceMark, builtNote, builtRule, documentMark, force, rails, recordMark, refusedName, saidAt, sealMark } from "../../case/objects.js";
import { box, measure, stroke } from "../../drawing/strokes.js";
import { check } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { ahead } from "../f26/marks.js";

/* No task called low risk to avoid a necessary record; at every level the five must remain clear. The record and
 * the refused call stand in one row at the top; the five, with their must bar, between rails below, the rails
 * standing from the stage's first mark. Fourth pass: the refused tile stands 40 px further left, clear of the right
 * rail, which ran through it (the Chinese reading, finding 3). The rails around the rule of five only were tried and
 * undone: before 「事实、范围……」 / "facts, scope …", 4 s into the stage, the record and the call alone covered 1.7 to
 * 4.2% of the band, under filmkit's thin-run limit of 10%. */
/* Pass r1-11b, Chinese only: the record comes on its own words, 「必要的记录」, and the call at the start of its clause,
 * 「就把任务说成低风险」, so the record does not stand alone at the left for 1.5 s (the engine's mass audit read −163 px
 * for exactly 1.5 s); the stage, its rails with it, cuts in on the first of the two, 0.72 s into the thought. English
 * cuts in on the thought's first words, "No task", with the call, 0.65 s ahead of "called low risk", and the record
 * enters early in its clause (`ahead`), 1.2 s ahead of "a necessary record", so the call does not lean alone at the
 * right for 1.5 s: cut on the call's own words, the review's names held 1.08 s into the thought (round 0 of the
 * December edition, EN-11). Chinese keeps its cut, whose review names hold 0.91 s: cut on 「不能」 with the record, the
 * one name of its first clause, the record leaned alone −358 px for 1.75 s, and with the rails alone the stage stood
 * empty through 0.54 s of speech (the engine's audits on a probe, 9 December). */
const lowCallTimes = (s) =>
  en
    ? [ahead(s, "to-avoid", 0.9), at(s, "no-task")]
    : [saidAt(s, "to-avoid", "必要的记录"), saidAt(s, "low-call", "就") - 0.15];
/* Where the stage cuts in: the first of its two names' times. */
export const lowCallCut = (s) => Math.min(...lowCallTimes(s));

const ids = (s, names) => names.map((v) => at(s, v));

/* Independent review (charter.md:113-118), its rules stated together between two rails that stand from its first
 * word: it reads the actual work, not the author's or the Agent's account; where policy or an authorized decision
 * requires a separate reviewer, the author cannot fill that role; technical checks support review and replace none of
 * judgment, authorization and human acceptance. Each row arrives on its words, the long ones built as they are said.
 * The narration states the rules of independent review in one passage (07.7 to 07.8), so the rails mean that set
 * (D-69, rule 2); each row, its mark with its words, is centred between them, so the set keeps its weight on x 960
 * while it builds (rule 3). */
const RULE_Y = [384, 464, 560, 640, 720, 800];

/* The left edge of a row of parts `widths` set with `gap` between them (one for every join, or one a join in order),
 * centred on x 960. */
const rowLeft = (widths, gap) => {
  const gaps = Array.isArray(gap) ? gap : widths.slice(1).map(() => gap);
  return 960 - [...widths, ...gaps].reduce((a, b) => a + b, 0) / 2;
};

export function reviewStage(s, t, q) {
  if (q <= 0) return;
  const [review, actual, own, policy, separate, authorNot, checks] = ids(s, [
      "review",
      "actual",
      "own-account",
      "policy",
      "separate",
      "author-not",
      "checks",
    ]),
    lead = q * arrive(t, review),
    title = L("独立评审", "Independent review"),
    titleLeft = rowLeft([106, measure(title)], 0);
  balanceMark(titleLeft + 46, 292, { alpha: lead });
  nameText(title, titleLeft + 106, 296, {
    align: "left",
    alpha: lead,
  });
  rails(420, 1500, 340, 836, lead);
  // What it reads: the actual work, built as it is said, with its record mark before it; and the account it does not
  // accept.
  const read = builtNote(
    t,
    s,
    [
      "actual",
      L(
        ["实际的事实、", "推理、", "改动和证据"],
        ["the actual facts, ", "reasoning, ", "changes and evidence"],
      ),
    ],
    990,
    RULE_Y[0],
    { align: "center", valign: "middle", alpha: q },
  );
  documentMark(read.left - 60, RULE_Y[0] - 26, 40, 52, {
    alpha: q * arrive(t, actual),
    rows: 2,
  });
  refusedName(
    L("作者或智能体自己的说法", "The author’s or Agent’s own account"),
    960,
    RULE_Y[1],
    {
      alpha: q * arrive(t, own),
      size: NOTE,
    },
  );
  // Who reviews.
  const required = q * arrive(t, policy),
    policyName = L("政策或经授权的决定", "Policy or an authorized decision"),
    separateName = L("要求另设评审人", "Requires a separate reviewer"),
    widths = [40, measure(policyName, NOTE), measure(separateName, NOTE)],
    // The seal stands 28 px before the policy, and the two names 40 px apart (pass 041a: 28 px, 1.14 em, under the
    // film's floor of 1.5 em between two labels in a row).
    left = rowLeft(widths, [28, 40]);
  sealMark(left + 20, RULE_Y[2], 20, { alpha: required });
  nameText(policyName, left + 68, RULE_Y[2], {
    align: "left",
    color: P.authority,
    alpha: required,
    size: NOTE,
  });
  nameText(separateName, left + 108 + widths[1], RULE_Y[2], {
    align: "left",
    alpha: q * arrive(t, separate),
    size: NOTE,
  });
  const cannot = q * arrive(t, authorNot),
    cannotName = L("作者不能兼任", "The author cannot fill that role"),
    cannotLeft = rowLeft([8, measure(cannotName, NOTE)], 20);
  force("must", cannotLeft, RULE_Y[3], 36, cannot);
  nameText(cannotName, cannotLeft + 28, RULE_Y[3], {
    align: "left",
    alpha: cannot,
    size: NOTE,
  });
  const checked = q * arrive(t, checks),
    checksName = L("技术检查支持评审", "Technical checks support review"),
    checksLeft = rowLeft([30, measure(checksName, NOTE)], 24);
  check(checksLeft + 15, RULE_Y[4], 30, {
    color: P.evidence,
    alpha: checked,
    width: WEIGHT,
  });
  nameText(checksName, checksLeft + 54, RULE_Y[4], {
    align: "left",
    alpha: checked,
    size: NOTE,
  });
  builtNote(
    t,
    s,
    [
      "replace-not",
      L(
        ["不能取代判断、", "授权和人的验收"],
        [
          "replace neither judgment, ",
          "authorization ",
          "nor human acceptance",
        ],
      ),
    ],
    960,
    RULE_Y[5],
    { align: "center", valign: "middle", color: P.muted, alpha: q },
  );
}

export function lowCallStage(s, t, q) {
  if (q <= 0) return;
  const [avoid, call] = lowCallTimes(s),
    lead = q * arrive(t, lowCallCut(s)),
    skipped = q * arrive(t, avoid),
    called = q * arrive(t, call);
  rails(440, 1480, 300, 740, lead);
  // The record the work must keep, whole, named by the phrase's noun (the whole phrase, "to avoid a necessary record",
  // is an English caption cue); the cross stands only on calling the task low risk. A crossed record could read as
  // "no record needed".
  recordMark(560, 330, 90, 110, { alpha: skipped, rows: 3 });
  nameText(L("必要的记录", "A necessary record"), 605, 480, {
    alpha: skipped,
    size: NOTE,
  });
  box(1140, 352, 320, 64, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: called,
    radius: 8,
  });
  refusedName(L("把任务说成低风险", "Called low risk"), 1300, 384, {
    alpha: called,
    size: NOTE,
  });
  builtRule(
    t,
    s,
    [
      [
        "clear",
        L(
          ["事实、", "范围、", "归属、", "证据和验收，"],
          ["facts, ", "scope, ", "ownership, ", "evidence ", "and acceptance "],
        ),
      ],
      ["must-clear", L(["都必须讲清楚"], ["must remain clear"])],
    ],
    972,
    600,
    { align: "center", width: 900, alpha: q },
  );
}
