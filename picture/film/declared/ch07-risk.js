/* 07 form follows risk, declared, first four stages: the three weights of the guidelines' words with their force
 * bars; risk sets the form, not the duty; the three levels as rows between rails, each built on its words;
 * independent review and who may fill it. Every change stands on an anchor of the script. */

import { L, en } from "filmkit/timeline.js";
import { NOTE } from "filmkit/naming/names.js";
import { measure } from "filmkit/drawing/strokes.js";
import { P } from "../palette.js";
import { arrive, listArrive, opens, saidAt } from "../case/objects.js";
import { at } from "../timing/anchors.js";
import { ids, word, phrase, row, column, leaves } from "./build.js";

const WEIGHT_X = L(650, 530),
  NOTE_X = L(960, 885);

/* The weights table's rules before their row names: faint from the stage's first word, so the opening frame holds its
 * structure (the frame audit's thin_during_speech), and under the engine's floor for a firm mark (0.35 of full ink),
 * so they wait for no name (the sync audit's seats). stroke() raises a structure colour's alpha to 1 - (1 - a)^2, so
 * 0.17 draws at 0.31. The levels table's rules are one stroke touching the rails, one mark with them and the heading. */
const RULE_PLACE = 0.17,
  ruleInk = (row) => Math.max(RULE_PLACE, row);

export function weightsStage(s, t) {
  const [words, weights, ...rest] = ids(s, ["guide-words", "weights", "must", "should", "may"]),
    lead = Math.max(opens(t, s), arrive(t, words)),
    rows = [
      [
        "must",
        L("必须和不得", "Must and must not"),
        [["must-q", L("不容偏离", "Allow no departure")]],
      ],
      [
        "should",
        L("应当和不应当", "Should and should not"),
        [
          ["default", L("默认做法", "Set the default")],
          ["should-q", L("讲明理由可以偏离", "A stated reason allows departure")],
        ],
      ],
      [
        "may",
        L("可以", "May"),
        [["may-q", L("把选择留给负责的人", "Leaves the choice to the responsible person")]],
      ],
    ],
    cells = rows.map(([kind, name, notes], i) => {
      const a = listArrive(t, rest, i);
      return row(
        `w-row-${i}`,
        [
          { id: `w-force-${i}`, kind: "force", rule: kind, h: 44, alpha: a },
          word(`w-name-${i}`, name, {
            align: "left",
            set: "weights",
            alpha: a,
            cell: NOTE_X - WEIGHT_X,
          }),
          column(
            `w-notes-${i}`,
            notes.map(([id, v]) =>
              word(`w-${id}`, v, { align: "left", size: NOTE, alpha: arrive(t, at(s, id)) }),
            ),
            { gap: 8, align: "start" },
          ),
        ],
        { gap: 22, align: "center" },
      );
    }),
    table = column(
      "w-table",
      [
        cells[0],
        { id: "w-rule-0", kind: "divider", w: 1000, alpha: ruleInk(listArrive(t, rest, 1)) },
        cells[1],
        { id: "w-rule-1", kind: "divider", w: 1000, alpha: ruleInk(listArrive(t, rest, 2)) },
        cells[2],
      ],
      { gap: 28, align: "center" },
    );
  return {
    root: column(
      "07w",
      [
        column(
          "w-head",
          [
            word("w-title", L("指南的用语", "The guidelines’ words"), { alpha: arrive(t, words) }),
            word("w-sub", L("三种分量", "Three weights"), {
              size: NOTE,
              alpha: arrive(t, weights),
            }),
          ],
          { gap: 12, align: "center" },
        ),
        column(
          "w-frame",
          [
            table,
            {
              id: "w-rails",
              kind: "rails",
              around: leaves([table]),
              w: 1040,
              pad: { top: 30, bottom: 30 },
              alpha: lead,
            },
          ],
          {
            align: "center",
          },
        ),
      ],
      { gap: 44, align: "center", y: "centre" },
    ),
  };
}

/* ---- form ---- */
export function formStage(s, t) {
  const lead = arrive(t, at(s, "form"));
  return {
    root: column(
      "07f",
      [
        row(
          "f-docs",
          [
            { id: "f-doc-0", kind: "document", w: 64, h: 80, rows: 2, alpha: lead },
            { id: "f-doc-1", kind: "document", w: 84, h: 108, rows: 3, alpha: lead },
            { id: "f-doc-2", kind: "document", w: 104, h: 136, rows: 4, alpha: lead },
          ],
          { gap: 206, align: "end" },
        ),
        word("f-title", L("风险决定的是形式", "Risk determines the form"), { alpha: lead }),
        word("f-not-duty", L("不决定义务是否存在", "not whether the duty exists"), {
          size: NOTE,
          alpha: arrive(
            t,
            saidAt(s, "not-duty", L("不决定义务是否存在", "not whether the duty exists")),
          ),
        }),
      ],
      { gap: 30, align: "center", y: "centre" },
    ),
  };
}

/* ---- levels ---- */
const LEVEL_RAILS = L([300, 1620], [270, 1650]),
  NAME_X = LEVEL_RAILS[0] + 40,
  WHAT_X = L(600, 465),
  MUST_X = L(1120, 1120),
  NOTE_W = 440,
  noteW = (kind) =>
    en ? { what: MUST_X - 50 - WHAT_X, must: LEVEL_RAILS[1] - 10 - MUST_X }[kind] : NOTE_W;

const LEVELS = [
  [
    L("低风险档", "Low risk"),
    L(
      ["局部、", "可逆、", "没有对外承诺的工作"],
      ["local, ", "reversible work ", "without an ", "external commitment"],
    ),
    L(
      ["在一次清楚的交流里", "讲明结论、", "依据和行动"],
      ["its conclusion, ", "basis and action ", "must be stated ", "in one clear exchange"],
    ),
  ],
  [
    L("标准档", "Standard"),
    L(
      ["跨角色或持续较久的工作、", "有相互竞争的方案，", "或者有实质的不确定"],
      ["cross-role or ", "extended work, ", "competing options ", "or material uncertainty"],
    ),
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
    L("高风险档", "High risk"),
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
    L(
      ["书面决定和明确授权、", "回滚或降级的办法、", "独立评审，", "以及人的验收"],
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

export function levelsStage(s, t) {
  const [low, standard, high] = ids(s, ["low", "standard", "high"]),
    named = [low, standard, high],
    lead = arrive(t, at(s, "levels")),
    rows = LEVELS.map(([name, what, must], i) =>
      row(
        `lv-row-${i}`,
        [
          word(`lv-name-${i}`, name, {
            align: "left",
            set: "levels",
            alpha: arrive(t, named[i]),
            cell: WHAT_X - NAME_X,
          }),
          phrase(`lv-what-${i}`, [`${["low", "std", "high"][i]}-what`, what], {
            align: "left",
            valign: "middle",
            width: noteW("what"),
            cell: noteW("what"),
            color: P.muted,
          }),
          phrase(`lv-must-${i}`, [`${["low", "std", "high"][i]}-must`, must], {
            rule: "must",
            align: "left",
            valign: "middle",
            width: noteW("must"),
            cell: noteW("must"),
          }),
        ],
        { gap: MUST_X - (WHAT_X + noteW("what")), align: "center" },
      ),
    ),
    w = LEVEL_RAILS[1] - LEVEL_RAILS[0],
    // The rows' rules are one stroke touching the rails, at full ink from the stage's opening as the hand-written 07.3
    // drew them: one mark with the rails and the heading, and the frame's balanced mass while the first row builds.
    table = column(
      "lv-table",
      [
        rows[0],
        { id: "lv-rule-0", kind: "space", h: 0 },
        rows[1],
        { id: "lv-rule-1", kind: "space", h: 0 },
        rows[2],
      ],
      { gap: 28, align: "center" },
    );
  return {
    root: column(
      "07lv",
      [
        word("lv-head", L("三档", "Three levels"), { alpha: lead }),
        column(
          "lv-frame",
          [
            table,
            {
              id: "lv-rails",
              kind: "rails",
              around: leaves([table]),
              rules: ["lv-rule-0", "lv-rule-1"],
              w,
              pad: { top: 30, bottom: 30 },
              alpha: lead,
            },
          ],
          { align: "center" },
        ),
      ],
      { gap: 40, align: "center", y: "centre" },
    ),
  };
}

/* ---- review ---- */
export function reviewStage(s, t) {
  const [actual, own, policy, separate, authorNot, checks] = ids(s, [
      "actual",
      "own-account",
      "policy",
      "separate",
      "author-not",
      "checks",
    ]),
    lead = arrive(t, at(s, "review")),
    required = arrive(t, policy),
    cannot = arrive(t, authorNot),
    checked = arrive(t, checks),
    title = row(
      "rv-title",
      [
        { id: "rv-balance", kind: "balance", alpha: lead },
        word("rv-title-w", L("独立评审", "Independent review"), { align: "left", alpha: lead }),
      ],
      { gap: 14, align: "center" },
    ),
    who = row(
      "rv-who",
      [
        row(
          "rv-who-a",
          [
            { id: "rv-seal", kind: "seal", r: 20, alpha: required },
            word("rv-policy", L("政策或经授权的决定", "Policy or an authorized decision"), {
              align: "left",
              color: P.authority,
              alpha: required,
              size: NOTE,
            }),
          ],
          { gap: 28, align: "center" },
        ),
        word("rv-separate", L("要求另设评审人", "Requires a separate reviewer"), {
          align: "left",
          alpha: arrive(t, separate),
          size: NOTE,
        }),
      ],
      { gap: 40, align: "center" },
    ),
    set = column(
      "rv-set",
      [
        row(
          "rv-read",
          [
            { id: "rv-doc", kind: "document", w: 40, h: 52, rows: 2, alpha: arrive(t, actual) },
            phrase(
              "rv-actual",
              [
                "actual",
                L(
                  ["实际的事实、", "推理、", "改动和证据"],
                  ["the actual facts, ", "reasoning, ", "changes and evidence"],
                ),
              ],
              { align: "center", valign: "middle" },
            ),
          ],
          { gap: 20, align: "center" },
        ),
        {
          id: "rv-own",
          kind: "refused",
          text: L("作者或智能体自己的说法", "The author’s or Agent’s own account"),
          size: NOTE,
          alpha: arrive(t, own),
        },
        who,
        row(
          "rv-cannot",
          [
            { id: "rv-cannot-bar", kind: "force", rule: "must", h: 36, alpha: cannot },
            word("rv-cannot-w", L("作者不能兼任", "The author cannot fill that role"), {
              align: "left",
              alpha: cannot,
              size: NOTE,
            }),
          ],
          { gap: 20, align: "center" },
        ),
        row(
          "rv-checks",
          [
            { id: "rv-check", kind: "check", s: 30, color: P.evidence, alpha: checked },
            word("rv-checks-w", L("技术检查支持评审", "Technical checks support review"), {
              align: "left",
              alpha: checked,
              size: NOTE,
            }),
          ],
          { gap: 24, align: "center" },
        ),
        phrase(
          "rv-replace",
          [
            "replace-not",
            L(
              ["不能取代判断、", "授权和人的验收"],
              ["replace neither judgment, ", "authorization ", "nor human acceptance"],
            ),
          ],
          { align: "center", valign: "middle", color: P.muted },
        ),
      ],
      { gap: 48, align: "center" },
    );
  return {
    root: column(
      "07rv",
      [
        title,
        column(
          "rv-frame",
          [
            set,
            {
              id: "rv-rails",
              kind: "rails",
              around: leaves([set]),
              w: 1080,
              pad: { top: 30, bottom: 30 },
              alpha: lead,
            },
          ],
          {
            align: "center",
          },
        ),
      ],
      { gap: 36, align: "center", y: "centre" },
    ),
  };
}
