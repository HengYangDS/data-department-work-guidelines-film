/* Scene 07, sentences 6 to 10: independent review and who may fill it, no task called low risk to avoid a record,
 * the case set at standard risk and kept from high risk, and the six boundaries with the four checkpoints. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  balanceMark,
  documentMark,
  force,
  recordMark,
  refusedName,
  sealMark,
  saidAt,
} from "../../case/objects.js";
import { box, measure } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { link } from "../../drawing/links.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
import { at, partTimes } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { ahead } from "../f26/marks.js";
import {
  CASE_W,
  CASE_X,
  HIGH,
  NOT_HIGH,
  POINT_X,
  STD,
  TIER,
  WAY_MID,
  alpha,
  ats,
  caseCard,
  railPoints,
  sixGrid,
  tierTile,
} from "./parts.js";

export function secondShots(s, t, edge) {
  // S6 — independent review reads the actual work, not the author's own account.
  {
    const [review, actual, own] = ats(s, ["review", "actual", "own-account"]);
    let g = shot(t, edge(6), own);
    if (g > 0) {
      const lead = g * alpha(t, review),
        title = word("scenes.f07.second.01");
      balanceMark(820, 330, { alpha: lead });
      nameText(title, 880, 334, { align: "left", alpha: lead });
      documentMark(620, 474, 40, 52, { alpha: g * alpha(t, actual), rows: 2 });
      nameText(
        word("scenes.f07.second.02"),
        690,
        500,
        {
          align: "left",
          width: 640,
          alpha: g * alpha(t, actual),
          size: NOTE,
        },
      );
    }
    g = shot(t, own, edge(7));
    if (g > 0)
      refusedName(
        word("scenes.f07.second.03"),
        960,
        520,
        {
          alpha: g * alpha(t, own),
          size: NOTE,
        },
      );
  }

  // S7 — who may review; technical checks support review and replace none of judgment, authorization or acceptance.
  {
    const [policy, separate, authorNot, checks, replaceNot] = ats(s, [
      "policy",
      "separate",
      "author-not",
      "checks",
      "replace-not",
    ]);
    let g = shot(t, edge(7), authorNot);
    if (g > 0) {
      const required = g * alpha(t, policy),
        policyName = word("scenes.f07.second.04"),
        separateName = word("scenes.f07.second.05"),
        widths = [measure(policyName, NOTE), measure(separateName, NOTE)],
        left = 960 - (40 + 28 + widths[0] + 40 + widths[1]) / 2;
      sealMark(left + 16, 500, 20, { alpha: required });
      nameText(policyName, left + 56, 500, {
        align: "left",
        color: P.authority,
        alpha: required,
        size: NOTE,
      });
      nameText(separateName, left + 56 + widths[0] + 40, 500, {
        align: "left",
        alpha: g * alpha(t, separate),
        size: NOTE,
      });
    }
    g = shot(t, authorNot, checks);
    if (g > 0) {
      const a = g * alpha(t, authorNot),
        name = word("scenes.f07.second.06"),
        w = measure(name, NOTE);
      force("must", 960 - w / 2 - 30, 500, 36, a);
      nameText(name, 960, 500, { alpha: a, size: NOTE });
    }
    g = shot(t, checks, edge(8));
    if (g > 0) {
      const a = g * alpha(t, checks),
        name = word("scenes.f07.second.07"),
        w = measure(name, NOTE);
      check(960 - w / 2 - 16, 470, 30, {
        color: P.evidence,
        alpha: a,
        width: WEIGHT,
      });
      nameText(name, 960 - w / 2 + 24, 470, {
        align: "left",
        alpha: a,
        size: NOTE,
      });
      nameText(
        word("scenes.f07.second.08"),
        960,
        560,
        {
          color: P.muted,
          size: NOTE,
          alpha: g * alpha(t, replaceNot),
        },
      );
    }
  }

  // S8 — no task called low risk to avoid a necessary record; the five must remain clear at every level.
  {
    const [, lowCall, toAvoid, clear] = ats(s, [
        "low-call",
        "low-call",
        "to-avoid",
        "clear",
      ]),
      noTask = en ? at(s, "no-task") : lowCall;
    // Chinese says the record first; English says the call first, and names the record early in its clause.
    const record = (g, when, floor = 0) => {
      const skipped = g * Math.max(alpha(t, when), floor);
      recordMark(760, 330, 90, 110, { alpha: skipped, rows: 3 });
      nameText(word("scenes.f07.second.09"), 805, 480, {
        alpha: skipped,
        size: NOTE,
      });
    };
    const call = (g, when) => {
      const a = g * alpha(t, when);
      box(760, 352, 320, 64, {
        fill: P.row,
        stroke: P.line,
        width: WEIGHT,
        alpha: a,
        radius: 8,
      });
      refusedName(word("scenes.f07.second.10"), 920, 384, {
        alpha: a,
        size: NOTE,
      });
    };
    if (en) {
      const recordAt = ahead(s, "to-avoid", 0.9);
      let g = shot(t, edge(8), recordAt);
      if (g > 0) call(g, noTask);
      g = shot(t, recordAt, clear);
      if (g > 0) record(g, recordAt);
    } else {
      let g = shot(t, edge(8), lowCall);
      if (g > 0) record(g, toAvoid, alpha(t, edge(8)));
      g = shot(t, lowCall, clear);
      if (g > 0) call(g, lowCall);
    }
    const g = shot(t, clear, edge(9));
    if (g > 0) {
      const lines = wordLines("scenes.f07.second.11"),
        a = partTimes(s, "clear", lines).map((v) => g * arrive(t, v)),
        w = measure(lines[0], NOTE);
      force("must", 960 - w / 2 - 24, 520, 84, a[0]);
      nameText(lines, 960, 520, { alpha: a, size: NOTE });
    }
  }

  // S9 — the case set at standard risk and kept from high risk.
  {
    const [task, crosses, uncertainty, standard, only, funds, none] = ats(s, [
      "this-task",
      "crosses",
      "uncertainty",
      "is-standard",
      "report-only",
      "no-funds",
      "none-other",
    ]);
    let g = shot(t, edge(9), standard);
    if (g > 0) {
      caseCard(t, g);
      nameText(word("scenes.f07.second.12"), CASE_X + CASE_W / 2, 614, {
        alpha: g * alpha(t, task),
      });
      nameText(word("scenes.f07.second.13"), STD.x, 404, {
        size: NOTE,
        alpha: g * alpha(t, crosses),
      });
      nameText(
        word("scenes.f07.second.14"),
        STD.x,
        442,
        { size: NOTE, alpha: g * alpha(t, uncertainty) },
      );
    }
    g = shot(t, standard, none);
    if (g > 0) {
      tierTile(
        word("scenes.f07.first.17"),
        STD,
        g * alpha(t, standard),
        ramp(t, arriveAt(standard) + 0.3, 0.4),
        0,
      );
      nameText(
        word("scenes.f07.second.15"),
        STD.x,
        500,
        {
          size: NOTE,
          alpha: g * alpha(t, only),
        },
      );
      nameText(word("scenes.f07.second.16"), STD.x, 538, {
        size: NOTE,
        alpha: g * alpha(t, funds),
      });
    }
    const hasTask = !en;
    g = shot(t, none, edge(10));
    if (g > 0) {
      const highAt = saidAt(s, "none-other", word("scenes.f07.second.17")),
        a = g * alpha(t, highAt);
      tierTile(word("scenes.f07.first.18"), HIGH, a, 0, 1);
      if (hasTask) {
        caseCard(t, g);
        nameText(word("scenes.f07.second.12"), CASE_X + CASE_W / 2, 614, {
          alpha: g * alpha(t, task),
        });
        link(CASE_X + CASE_W + 20, 500, HIGH.x - TIER.w / 2 - 12, HIGH.y, {
          route: "hvh",
          mid: WAY_MID,
          width: WEIGHT,
          alpha: a,
        });
        cross(
          L(WAY_MID, (WAY_MID + HIGH.x - TIER.w / 2 - 12) / 2),
          L(HIGH.y - 32, HIGH.y),
          24,
          {
            alpha: a,
            width: WEIGHT,
          },
        );
      }
      nameText(
        word("scenes.f07.second.18"),
        NOT_HIGH.x,
        600,
        {
          width: L(Infinity, 520),
          align: NOT_HIGH.align,
          color: P.muted,
          size: NOTE,
          alpha: g * arrive(t, none),
        },
      );
    }
  }

  // S10 — six boundaries and four checkpoints: each sub-shot keeps its cut, and every name named so far stands in
  // each later sub-shot to the scene's end, the checkpoint being spoken in ink.
  {
    const [six, align, recheck, verifyEnd, handoff] = ats(s, [
      "six",
      "align",
      "recheck",
      "verify-end",
      "handoff",
    ]);
    const B = L(397.3, 378.2),
      l1l2 = saidAt(s, "l1l2", word("scenes.f07.second.19")),
      l1l2High = saidAt(s, "l1l2", word("scenes.f07.second.17")),
      checks = [
        [
          wordLines("scenes.f07.second.20"),
          align,
        ],
        [
          wordLines("scenes.f07.second.21"),
          recheck,
        ],
        [word("scenes.f07.second.22"), verifyEnd],
        [en ? wordLines("scenes.f07.second.23") : word("scenes.f07.second.23"), handoff],
      ],
      // From the first checkpoint on: the six grid, the rail with its point at the checkpoint being spoken, and every
      // checkpoint named so far.
      rail = (gg, upto) => {
        sixGrid(t, gg, {
          0: align,
          1: B,
          2: B,
          3: B,
          4: verifyEnd,
          5: verifyEnd,
        });
        railPoints(t, gg * alpha(t, align), upto + 1, gg * alpha(t, checks[upto][1]));
        for (let i = 0; i <= upto; i++)
          nameText(checks[i][0], POINT_X[i], 660, {
            alpha: gg * alpha(t, checks[i][1]),
            size: NOTE,
            color: i === upto ? P.ink : P.muted,
            valign: "top",
            set: "checks",
          });
      };
    let g = shot(t, edge(10), six);
    if (g > 0) {
      for (const [name, atWord] of [
        [word("scenes.f07.first.17"), l1l2],
        [word("scenes.f07.first.18"), l1l2High],
      ])
        tierTile(
          name,
          name === "Standard" || name === "标准档" ? STD : HIGH,
          g * alpha(t, atWord),
          0,
          1,
        );
    }
    g = shot(t, six, B);
    if (g > 0) {
      const head = g * alpha(t, six);
      force("should", L(860, 830), 330, 40, head);
      nameText(word("scenes.f07.second.24"), L(890, 860), 330, {
        align: "left",
        alpha: head,
      });
    }
    g = shot(t, B, align);
    if (g > 0) sixGrid(t, g, { 1: B, 2: B, 3: B });
    g = shot(t, align, recheck);
    if (g > 0) rail(g, 0);
    g = shot(t, recheck, verifyEnd);
    if (g > 0) rail(g, 1);
    g = shot(t, verifyEnd, handoff);
    if (g > 0) rail(g, 2);
    g = shot(t, handoff, null);
    if (g > 0) rail(g, 3);
  }
}
