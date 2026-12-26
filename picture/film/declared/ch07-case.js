/* 07 form follows risk, declared, last three stages: no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every
 * change stands on an anchor of the script. */

import { L, en } from "filmkit/timeline.js";
import { NOTE } from "filmkit/naming/names.js";
import { measure } from "filmkit/drawing/strokes.js";
import { P } from "../palette.js";
import { arrive, arriveAt, listArrive, saidAt } from "../case/objects.js";
import { at } from "../timing/anchors.js";
import { clamp, ramp } from "filmkit/timing/easing.js";
import { ahead } from "../scenes/f26/marks.js";
import { ids, word, phrase, row, column, leaves } from "./build.js";

/* ---- low call ---- */
const lowCallTimes = (s) =>
  en
    ? [ahead(s, "to-avoid", 0.9), at(s, "no-task")]
    : [saidAt(s, "to-avoid", "必要的记录"), saidAt(s, "low-call", "就") - 0.15];
export const lowCallCut = (s) => Math.min(...lowCallTimes(s));

export function lowCallStage(s, t) {
  const [avoid, call] = lowCallTimes(s),
    lead = arrive(t, lowCallCut(s)),
    skipped = arrive(t, avoid),
    called = arrive(t, call),
    recordName = L("必要的记录", "A necessary record"),
    record = column(
      "lc-record",
      [
        { id: "lc-doc", kind: "record", w: 90, h: 110, rows: 3, alpha: skipped },
        word("lc-record-name", recordName, { size: NOTE, align: "center", alpha: skipped }),
      ],
      { gap: 20, align: "center" },
    ),
    top = row(
      "lc-top",
      [
        record,
        {
          id: "lc-plate",
          kind: "refusedPlate",
          w: 320,
          h: 64,
          text: L("把任务说成低风险", "Called low risk"),
          alpha: called,
        },
      ],
      { gap: 1140 - (605 + Math.max(96, measure(recordName, NOTE)) / 2), align: "center" },
    ),
    rule = phrase(
      "lc-rule",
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
      { rule: "must", align: "center", width: 900 },
    ),
    inner = [top, rule];
  return {
    root: column(
      "07lc",
      [
        column(
          "lc-frame",
          [
            ...inner,
            {
              id: "lc-rails",
              kind: "rails",
              around: leaves(inner),
              w: 1040,
              pad: { top: 30, bottom: 30 },
              alpha: lead,
            },
          ],
          {
            gap: 60,
            align: "center",
          },
        ),
      ],
      { align: "center", y: "centre" },
    ),
  };
}

/* ---- the case's level ---- */
const CASE_W = L(300, 200),
  TIER = { w: 320, h: 64 };

export function caseTierStage(s, t) {
  const [task, , uncertainty, standard, only, funds, none] = ids(s, [
      "this-task",
      "crosses",
      "uncertainty",
      "is-standard",
      "report-only",
      "no-funds",
      "none-other",
    ]),
    lead = arrive(t, task),
    set = arrive(t, standard),
    highAt = saidAt(s, "none-other", L("高风险档", "high risk")),
    refused = arrive(t, highAt),
    again = (words) => saidAt(s, "l1l2", words),
    swell = (when) => {
      const p = clamp((t - when - 0.05) / 0.5);
      return p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
    },
    reasons = [task, uncertainty - 0.3],
    notHigh = [only, funds, none],
    cardBlock = column(
      "ct-cardblock",
      [
        { id: "ct-tag", kind: "tag", alpha: lead },
        {
          id: "ct-card",
          kind: "card",
          w: CASE_W,
          h: 140,
          name: 0,
          on: 1,
          dashed: 1,
          rise: 70,
          illustrative: true,
          alpha: lead,
        },
        word("ct-name", L("这项任务", "This task"), { align: "center", cell: CASE_W, alpha: lead }),
      ],
      { gap: 16, align: "end" },
    ),
    stdBlock = column(
      "ct-stdblock",
      [
        {
          id: "ct-std",
          kind: "tile",
          text: L("标准档", "Standard"),
          gold: ramp(t, arriveAt(standard) + 0.3, 0.4),
          beat: swell(again(L("标准档", "standard"))),
          alpha: set,
          // The tile's box stands with its reasons from the stage's opening: the card block at the left of the row
          // holds the frame's weight left until the right-hand column has something lit (the mass audit).
          shell: lead,
        },
        column(
          "ct-reasons",
          [L("跨了角色", "Crosses roles"), L("有实质的不确定", "Carries material uncertainty")].map(
            (name, i) =>
              word(`ct-reason-${i}`, name, {
                size: NOTE,
                set: "reasons",
                alpha: listArrive(t, reasons, i),
              }),
          ),
          { gap: 8, align: "center" },
        ),
      ],
      { gap: 22, align: "center" },
    ),
    highBlock = column(
      "ct-highblock",
      [
        column(
          "ct-nothigh",
          [
            L("只决定一份内部报告的内容", "Decides only what an internal report contains"),
            L("不动用资金", "Moves no funds"),
            L(
              "不触及高风险档列出的其他情形",
              "Touches none of the other situations listed for high risk",
            ),
          ].map((name, i) =>
            word(`ct-not-high-${i}`, name, {
              width: L(Infinity, 520),
              align: "left",
              color: P.muted,
              alpha: listArrive(t, notHigh, i),
              size: NOTE,
              set: "not-high",
            }),
          ),
          { gap: 8, align: "start" },
        ),
        {
          id: "ct-high",
          kind: "tile",
          text: L("高风险档", "High risk"),
          ink: ramp(t, arriveAt(again(L("高风险档", "high risk"))), 0.15),
          alpha: refused,
        },
      ],
      { gap: 60, align: "center" },
    );
  return {
    root: column(
      "07ct",
      [
        { id: "ct-lead", kind: "space", h: 28 },
        row(
          "07ct-row",
          [cardBlock, column("ct-tiers", [stdBlock, highBlock], { gap: 70, align: "center" })],
          {
            gap: L(90, 155),
            align: "center",
          },
        ),
      ],
      { align: "center", y: "centre" },
    ),
    links: [
      {
        id: "ct-to-std",
        kind: "way",
        from: "ct-card",
        fromSide: "right",
        to: "ct-std",
        toSide: "left",
        route: "hvh",
        alpha: set,
        draw: { t, at: standard },
      },
      {
        id: "ct-to-high",
        kind: "way",
        from: "ct-card",
        fromSide: "right",
        to: "ct-high",
        toSide: "left",
        route: "hvh",
        alpha: refused,
        draw: { t, at: highAt },
        cross: { share: 0.85, size: 24 },
      },
    ],
  };
}

/* ---- six boundaries ---- */
const SIX_NAMES = [
    L("对象", "Subject"),
    L("范围", "Scope"),
    L("时间", "Time"),
    L("责任", "Responsibility"),
    L("证据", "Evidence"),
    L("行动", "Action"),
  ],
  FIRST_NOTE = [["align its subject"], ["and success ", "condition ", "at the start"]];

export function sixStage(s, t) {
  const six = at(s, "six"),
    head = arrive(t, six),
    whens = SIX_NAMES.map((_, i) => arriveAt(six) + 0.15 * i),
    points = ids(s, ["align", "recheck", "verify-end", "handoff"]),
    notes = [
      ["align", L(["在开始时对齐", "对象和成功条件"], FIRST_NOTE)],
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
      ["handoff", L(["中断时留下交接"], ["leave a handoff ", "when interrupted"])],
    ];
  whens[0] = saidAt(s, "align", L("对象", "subject"));
  const noteWidth = (i) => L(300, [320, 420, 270, 270][i]);
  /* Each dot arrives with its note's first words, not on the checkpoint's anchor, where the note opens later. */
  const noteStart = (i) => {
    const [id, parts] = notes[i];
    return saidAt(s, id, Array.isArray(parts[0]) ? parts[0][0] : parts[0]);
  };
  const noteOf = ([id, parts], i) =>
    Array.isArray(parts[0])
      ? { id: `sx-note-${id}`, kind: "linedPhrase", id, lines: parts, alpha: 1 }
      : phrase(`sx-note-${id}`, [id, parts], {
          alpha: 1,
          centred: true,
          wholeLines: false,
          width: noteWidth(i),
        });
  return {
    root: column(
      "07sx",
      [
        row(
          "sx-head",
          [
            { id: "sx-should", kind: "force", rule: "should", h: 40, alpha: head },
            word("sx-title", L("六条边界", "Six boundaries"), { align: "left", alpha: head }),
          ],
          { gap: 20, align: "center" },
        ),
        column(
          "sx-grid",
          [
            row(
              "sx-row-0",
              SIX_NAMES.slice(0, 3).map((name, i) => ({
                id: `sx-box-${i}`,
                kind: "boxWord",
                w: 260,
                h: 60,
                text: name,
                size: NOTE,
                set: "six",
                alpha: ramp(t, whens[i] - 0.15, 0.4),
              })),
              { gap: 40, align: "center" },
            ),
            row(
              "sx-row-1",
              SIX_NAMES.slice(3).map((name, j) => ({
                id: `sx-box-${j + 3}`,
                kind: "boxWord",
                w: 260,
                h: 60,
                text: name,
                size: NOTE,
                set: "six",
                alpha: ramp(t, whens[j + 3] - 0.15, 0.4),
              })),
              { gap: 40, align: "center" },
            ),
          ],
          { gap: 16, align: "center" },
        ),
        {
          id: "sx-rail",
          kind: "track",
          around: [0, 1, 2, 3].map((i) => `sx-dot-${i}`),
          pad: 47,
          force: "must",
          forceH: 44,
          alpha: arrive(t, points[0]),
        },
        row(
          "sx-points",
          points.map((when, i) =>
            column(
              `sx-point-${i}`,
              [
                { id: `sx-dot-${i}`, kind: "dot", r: 13, alpha: arrive(t, noteStart(i)) },
                noteOf(notes[i], i),
              ],
              { gap: 12, align: "center" },
            ),
          ),
          { gap: 40, align: "start" },
        ),
      ],
      { gap: 40, align: "center", y: "centre" },
    ),
  };
}
