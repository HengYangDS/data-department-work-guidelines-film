/* 06 the stop rule, declared (charter.md:15-19), and the case's stop. Four things that must be clear stand between two
 * rails, each named on its words; "unclear" turns them to open places; who must stop, and the two ways out. Then the
 * case: the researcher holds the result back from the internal report and asks the head of research (an extension).
 * Then only the affected step stops. Every change stands on an anchor of the script. */

import { declareScene } from "filmkit/layout/declared.js";
import { measure } from "filmkit/drawing/strokes.js";
import { NOTE } from "filmkit/naming/names.js";
import { L } from "filmkit/timeline.js";
import { scenes } from "filmkit/scenes/registry.js";
import { LABEL, P } from "../../palette.js";
import { arrive, listArrive, opens } from "../../case/objects.js";
import { at } from "../../timing/anchors.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import "../../declared/kinds.js";
import { placer } from "../../declared/placer.js";

const ids = (s, names) => names.map((v) => at(s, v));
const word = (id, text, o = {}) => ({ id, kind: "words", text, ...o });
const row = (id, row, o = {}) => ({ id, row, ...o });
const column = (id, column, o = {}) => ({ id, column, ...o });
const leaves = (cells) =>
  cells.flatMap((c) => (c.row ? leaves(c.row) : c.column ? leaves(c.column) : [c.id]));

const FOUR = [
  L("对象或目标", "The subject or target"),
  L("权限或决策负责人", "The authority or decision owner"),
  L("关键事实", "The critical facts"),
  L("后果", "The consequences"),
];
const RING_GAP = 50 - 12.32 - 22;

function ruleStage(s, t) {
  const things = ids(s, ["target", "owner-q", "critical", "consequences"]),
    [unclear, members, stop, ask, escalate] = ids(s, ["unclear", "members", "stop", "ask", "escalate"]),
    lead = Math.max(opens(t, s), arrive(t, things[0])),
    open = arrive(t, unclear),
    cellWidth = 440,
    cell = (i) => {
      const a = listArrive(t, things, i);
      return column(
        `r-four-${i}`,
        [
          word(`r-name-${i}`, FOUR[i], { size: NOTE, align: "center", cell: cellWidth, width: cellWidth, set: "four", alpha: a }),
          { id: `r-ring-${i}`, kind: "ring", alpha: Math.min(a, open) },
        ],
        { gap: RING_GAP, align: "center" },
      );
    },
    board = column(
      "r-board",
      [
        row("r-row-1", [cell(0), cell(1)], { gap: 0, align: "center" }),
        { id: "r-divider", kind: "rule", w: 880, thickness: 4, alpha: lead },
        row("r-row-2", [cell(2), cell(3)], { gap: 0, align: "center" }),
      ],
      { gap: 12.8, align: "center" },
    ),
    who = row(
      "r-who",
      [
        row(
          "r-who-left",
          [
            { id: "r-person", kind: "person", alpha: arrive(t, members) },
            row(
              "r-who-agent",
              [
                { id: "r-agent", kind: "agent", alpha: arrive(t, members) },
                word("r-who-name", L("成员和智能体", "Members and their Agents"), {
                  align: "left",
                  alpha: arrive(t, members),
                }),
              ],
              { gap: 20, align: "center" },
            ),
          ],
          { gap: 28, align: "center" },
        ),
        row(
          "r-who-right",
          [
            { id: "r-stop", kind: "stop", r: 26, alpha: arrive(t, stop) },
            word("r-who-stop", L("停下受影响的行动", "Stop the affected action"), {
              align: "left",
              alpha: arrive(t, stop),
            }),
          ],
          { gap: 16, align: "center" },
        ),
      ],
      { gap: L(223, 150), align: "center" },
    ),
    out = row(
      "r-out",
      [
        row(
          "r-out-ask",
          [
            { id: "r-decider", kind: "person", color: P.authority, alpha: arrive(t, ask) },
            word("r-ask", L("请有权的人决定", "Ask an authorized person to decide"), {
              align: "left",
              size: NOTE,
              alpha: arrive(t, ask),
            }),
          ],
          { gap: 16, align: "center" },
        ),
        word("r-escalate", L("上报", "Escalate"), { size: NOTE, alpha: arrive(t, escalate) }),
      ],
      { gap: L(324, 90), align: "center" },
    );
  return {
    root: column(
      "06r",
      [
        { id: "r-lead", kind: "space", h: 84 },
        column(
          "r-framed",
          [
            board,
            {
              id: "r-rails",
              kind: "rails",
              around: leaves([board]),
              w: 880,
              pad: { top: 15, bottom: 16 },
              inner: [960],
              alpha: lead,
            },
          ],
          { align: "center" },
        ),
        word("r-unclear", L("只要有一项不清楚", "Unclear"), {
          color: P.evidence,
          size: NOTE,
          alpha: open,
        }),
        who,
        out,
      ],
      { gap: 22, align: "center", y: "centre" },
    ),
    links: [
      {
        id: "r-to-ask",
        kind: "way",
        from: "r-stop",
        to: "r-decider",
        fromSide: "bottom",
        toSide: "top",
        route: "vhv",
        alpha: arrive(t, ask),
        draw: { t, at: ask },
      },
      {
        id: "r-to-up",
        kind: "way",
        from: "r-stop",
        to: "r-escalate",
        fromSide: "bottom",
        toSide: "top",
        toGap: 14,
        route: "vhv",
        alpha: arrive(t, escalate),
        draw: { t, at: escalate },
      },
    ],
  };
}

const VERTICAL_TOP = 23.5,
  RING_TOP = 328 - 282 - 12.32 - 22;

function caseStage(s, t) {
  const [result, decides, researcher, held, report, head] = ids(s, [
      "result",
      "cannot-say",
      "researcher",
      "held",
      "report",
      "head",
    ]),
    // In English the researcher is said first and the result 1.9 s later; the card stands 0.42 s before "The result",
    // so the stage is not left to the researcher alone (off_centre_builds, sparse_runs) and waits for its name less
    // than the seat limit (the sync audit's seats).
    lead = arrive(t, L(result, result - 0.42)),
    who = arrive(t, researcher),
    asked = arrive(t, decides),
    asks = arrive(t, head),
    back = arrive(t, L(held, held - 0.15)),
    named = arrive(t, report),
    researcherName = L("研究员", "The researcher"),
    headName = L("研究负责人", "The head of research"),
    decideName = L("由谁决定", "Who decides"),
    cellWidth = Math.max(measure(researcherName, LABEL), measure(headName, LABEL), measure(decideName, NOTE)),
    person = (id, color, alpha) => ({ id, kind: "person", color, alpha }),
    top = row(
      "s-top",
      [
        column(
          "s-left",
          [
            person("s-researcher", P.ink, who),
            word("s-researcher-name", researcherName, { align: "center", cell: cellWidth, alpha: who }),
          ],
          { gap: VERTICAL_TOP, align: "center" },
        ),
        column(
          "s-middle",
          [
            { id: "s-ring", kind: "ring", alpha: asked },
            word("s-decide", decideName, {
              color: P.evidence,
              size: NOTE,
              align: "center",
              cell: cellWidth,
              alpha: asked,
            }),
          ],
          { gap: RING_TOP, align: "center" },
        ),
        column(
          "s-right",
          [
            person("s-head", P.authority, asks),
            word("s-head-name", headName, { align: "center", cell: cellWidth, alpha: asks }),
          ],
          { gap: VERTICAL_TOP, align: "center" },
        ),
      ],
      { gap: Math.max(20, L(220, 242) - cellWidth), align: "center" },
    ),
    card = column(
      "s-card-block",
      [
        row("s-tag-row", [{ id: "s-tag", kind: "tag", alpha: lead }], {}),
        row(
          "s-card-row",
          [
            word("s-result-name", L("这项结果", "The result"), {
              align: L("right", "left"),
              alpha: arrive(t, result),
            }),
            {
              id: "s-card",
              kind: "card",
              w: 440,
              h: 136,
              name: 0,
              on: 1,
              dashed: 1,
              rise: 60,
              illustrative: true,
              alpha: lead,
            },
          ],
          { gap: L(20, 48), align: "center" },
        ),
      ],
      { gap: 18, align: "end" },
    ),
    heldRow = row(
      "s-held",
      [
        { id: "s-stop", kind: "stop", r: 18, alpha: back },
        word("s-held-name", L("暂不把它写进", "Held back"), {
          align: "left",
          color: P.muted,
          size: NOTE,
          alpha: back,
        }),
      ],
      { gap: 30, align: "center" },
    ),
    documentRow = row(
      "s-report",
      [
        { id: "s-document", kind: "document", w: 100, h: 124, rows: 4, alpha: named },
        word("s-report-name", L("部门内部的研究报告", "Internal research report"), {
          align: "left",
          alpha: named,
        }),
      ],
      { gap: 18, align: "center" },
    );
  return {
    root: column("06s", [top, card, heldRow, documentRow], { gap: 35, align: "center", y: "centre" }),
    links: [
      {
        id: "s-way",
        kind: "way",
        from: "s-researcher",
        to: "s-head",
        fromSide: "right",
        toSide: "left",
        alpha: asks,
        draw: { t, at: head },
      },
      {
        id: "s-held-way",
        kind: "way",
        from: "s-card",
        to: "s-document",
        fromSide: "bottom",
        toSide: "top",
        route: "hv",
        alpha: back,
        draw: { t, at: held },
      },
    ],
  };
}

const STEP_PITCH = 240,
  GEAR_GAP = 64,
  STOP_TOP = 0,
  NAME_BELOW = 17.8,
  LABELS_ABOVE = 20.1,
  LABEL_GAP = 15.12,
  TRACK_PAD = 80,
  TRACK_BREAK = 38;

function onlyStage(s, t) {
  const [affected, others, carry] = ids(s, ["affected", "others", "continue"]),
    lead = arrive(t, affected),
    named = arrive(t, others),
    going = arrive(t, carry),
    stopped = column(
      "o-stopped",
      [
        column(
          "o-stop-gear",
          [
            { id: "o-stop", kind: "stop", r: 22, alpha: lead },
            { id: "o-gear-0", kind: "gears", r: 30, n: 1, alpha: lead * 0.62 },
          ],
          { gap: STOP_TOP, align: "center" },
        ),
        word("o-affected", L("受影响的这一步", "The affected step"), { alpha: lead }),
      ],
      { gap: NAME_BELOW, align: "center" },
    ),
    othersColumn = column(
      "o-others",
      [
        column(
          "o-labels",
          [
            word("o-others-name", L("经过授权的其他工作", "Other authorized work"), { alpha: named }),
            word("o-continue", L("可以继续", "May continue"), {
              color: P.muted,
              size: NOTE,
              alpha: going,
            }),
          ],
          { gap: LABEL_GAP, align: "center" },
        ),
        {
          id: "o-gear-1",
          kind: "gears",
          r: 30,
          n: 4,
          pitch: STEP_PITCH,
          turn: clamp((voiceTime(t) - voiceTime(carry)) / 2.5) * (Math.PI / 4),
          alpha: lead,
        },
      ],
      { gap: LABELS_ABOVE, align: "center" },
    ),
    root = row("06o", [stopped, othersColumn, { id: "o-track", kind: "track", around: ["o-gear-0", "o-gear-1"], pad: TRACK_PAD, break: { left: "o-gear-0", right: "o-gear-1", gap: TRACK_BREAK }, alpha: lead }], {
      gap: GEAR_GAP,
      align: "center",
      y: "centre",
    });
  return { root };
}

scenes["06"] = declareScene((s, t) => {
  const [result, affected] = ids(s, ["result", "affected"]),
    caseAt = L(result, at(s, "researcher"));
  return {
    placer: placer(),
    stages: [
      { close: caseAt, ...ruleStage(s, t) },
      { open: caseAt, close: affected, ...caseStage(s, t) },
      { open: affected, ...onlyStage(s, t) },
    ],
  };
});
