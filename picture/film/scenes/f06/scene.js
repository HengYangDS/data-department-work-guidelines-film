/* 06 the stop rule (charter.md:15-19), and the case's stop. Four things that must be clear, each named on its words;
 * "unclear" turns them to open places; who must stop, and the two ways out. Then the case: the researcher holds the
 * result back from the internal report and asks the head of research (an extension). Then only the affected step
 * stops. Each spoken sentence is its own shot; sub-shots cut on a word of the same sentence, and no frame holds more
 * than three scene names beside the running head and one role colour. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  documentMark,
  extensionTag,
  agentMark,
  gearMark,
  neededRing,
  personMark,
  rails,
  stopMark,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, word } from "../../wording.js";
import { at } from "../../timing/anchors.js";
import { clamp, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";

const ats = (s, names) => names.map((v) => at(s, v));

/* The four things that must be clear: two by two between two rails, a divider and a rule between them. */
const BOARD_DY = 60;
const FOUR_AT = [
  [740, 318 + BOARD_DY],
  [1180, 318 + BOARD_DY],
  [740, 432 + BOARD_DY],
  [1180, 432 + BOARD_DY],
];
const LOW = 118;
function board(t, alpha, names) {
  rails(520, 1400, 290 + BOARD_DY, 518 + BOARD_DY, alpha, [960]);
  stroke(
    () => {
      ctx.moveTo(520, 404 + BOARD_DY);
      ctx.lineTo(1400, 404 + BOARD_DY);
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  FOUR_AT.forEach(([x, y], i) => {
    if (!names[i]) return;
    nameText(names[i][0], x, y, {
      alpha: names[i][1](),
      color: names[i][2] ?? P.muted,
      size: NOTE,
      set: "clear",
    });
  });
}

/* The case: the result at the centre, the researcher and the head of research above, the report below. */
const CASE_DX = L(0, -28),
  [CASE_LEFT, CASE_MID, CASE_RIGHT] = L([760, 980, 1200], [700, 942, 1222]);

function caseCard(t, alpha) {
  backtestCard(760 + CASE_DX, 444, 440, 136, {
    alpha,
    name: 0,
    on: 0,
    dashed: 1,
    rise: 60,
  });
  extensionTag(1200 + CASE_DX, 416, alpha);
  illustrative(alpha);
}
function topRow(t, alpha, asked, asks, linkAt) {
  personMark(CASE_LEFT, 282, { alpha });
  nameText(word("scenes.f06.scene.01"), CASE_LEFT, 342, { alpha });
  if (asks > 0)
    link(CASE_LEFT + 40, 282, CASE_RIGHT - 40, 282, {
      width: WEIGHT,
      alpha: asks,
      draw: { t, at: linkAt },
    });
  neededRing(CASE_MID, 282, { alpha: asked });
  nameText(word("scenes.f06.scene.02"), CASE_MID, 328, {
    color: P.evidence,
    alpha: asked,
    size: NOTE,
  });
  personMark(CASE_RIGHT, 282, { color: P.authority, alpha: asks });
  nameText(word("scenes.f06.scene.03"), CASE_RIGHT, 342, {
    alpha: asks,
  });
}

/* Only the affected step stops: the stopped step at the left, its stop sign touching it, set apart by a gap in the
 * line; the other authorized work, four steps that do not depend on it, turning on as "may continue" is said. */
const STEP_X = [520, 760, 1000, 1240, 1480];

scenes["06"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);

  // S0 — the stop rule: four things that must be clear, who must stop, and the two ways out.
  {
    const [
      target,
      ownerQ,
      critical,
      consequences,
      unclear,
      members,
      stop,
      ask,
      escalate,
    ] = ats(s, [
      "target",
      "owner-q",
      "critical",
      "consequences",
      "unclear",
      "members",
      "stop",
      "ask",
      "escalate",
    ]);
    const labels = [
        word("scenes.f06.scene.04"),
        word("scenes.f06.scene.05"),
        word("scenes.f06.scene.06"),
        word("scenes.f06.scene.07"),
      ],
      [px, sx] = L([540, 1115], [440, 1100]),
      outY = 620 + LOW;
    // The four things stand on the board from their words to the cut at 成员, the one being spoken in ink; then the
    // open places and the words that name them.
    const when = [target, ownerQ, critical, consequences];
    let g = shot(t, null, members);
    if (g > 0) {
      const lead =
          g * ramp(t, Math.max(s.voice_start - 0.45, target - 0.15), 0.4),
        open = g * ramp(t, unclear - 0.15, 0.4),
        cur = when.findLastIndex((w) => t >= w);
      board(
        t,
        lead,
        labels.map((text, i) => [
          text,
          () => g * ramp(t, when[i] - 0.15, 0.4),
          i === cur ? P.ink : P.muted,
        ]),
      );
      nameText(word("scenes.f06.scene.08"), 960, 552 + BOARD_DY, {
        color: P.evidence,
        alpha: open,
        size: NOTE,
      });
      FOUR_AT.slice(0, 2).forEach(([x, y]) => neededRing(x, y + 50, { alpha: open }));
    }
    // Who must stop: the members and their Agents.
    g = shot(t, members, stop);
    if (g > 0) {
      const who = g * arrive(t, members);
      personMark(px, 520 + LOW, { alpha: who });
      agentMark(px + 76, 524 + LOW, { alpha: who });
      nameText(
        word("scenes.f06.scene.09"),
        px + 120,
        524 + LOW,
        {
          align: "left",
          alpha: who,
        },
      );
    }
    // The stop on the affected action.
    g = shot(t, stop, ask);
    if (g > 0) {
      const halted = g * arrive(t, stop);
      stopMark(sx, 524 + LOW, 26, { alpha: halted });
      nameText(
        word("scenes.f06.scene.10"),
        sx + 44,
        524 + LOW,
        {
          align: "left",
          alpha: halted,
        },
      );
    }
    // The first way out: ask an authorized person to decide.
    g = shot(t, ask, escalate);
    if (g > 0) {
      const asked = g * arrive(t, ask);
      link(sx, 556 + LOW, 720, outY - 36, {
        route: "vhv",
        width: WEIGHT,
        alpha: asked,
        draw: { t, at: ask },
      });
      personMark(720, outY, { color: P.authority, alpha: asked });
      nameText(
        word("scenes.f06.scene.11"),
        760,
        outY,
        {
          align: "left",
          alpha: asked,
          size: NOTE,
        },
      );
    }
    // The second way out: escalate; the first stands beside it.
    g = shot(t, escalate, edge(1));
    if (g > 0) {
      const up = g * arrive(t, escalate);
      link(sx, 556 + LOW, 720, outY - 36, {
        route: "vhv",
        width: WEIGHT,
        alpha: g,
      });
      personMark(720, outY, { color: P.authority, alpha: g });
      nameText(
        word("scenes.f06.scene.11"),
        760,
        outY,
        {
          align: "left",
          alpha: g,
          size: NOTE,
        },
      );
      link(sx, 556 + LOW, sx + 220, outY - 30, {
        route: "vhv",
        width: WEIGHT,
        alpha: up,
        draw: { t, at: escalate },
      });
      nameText(word("scenes.f06.scene.12"), sx + 220, outY, {
        alpha: up,
        size: NOTE,
      });
    }
  }

  // S1 — the case: the researcher cannot say who decides, holds the result back and asks the head of research.
  {
    const [result, cannotSay, researcher, held, report, head] = ats(s, [
      "result",
      "cannot-say",
      "researcher",
      "held",
      "report",
      "head",
    ]);
    let g = shot(t, edge(1), held);
    if (g > 0) {
      const lead =
        g * ramp(t, Math.max(L(result, researcher), result - 1.4) - 0.15, 0.4);
      caseCard(t, lead);
      nameText(word("scenes.f06.scene.13"), L(740, 1220) + CASE_DX, 512, {
        align: word("scenes.f06.scene.14"),
        alpha: g * arrive(t, result),
      });
      topRow(t, g * arrive(t, researcher), g * arrive(t, cannotSay), 0, head);
    }
    g = shot(t, held, head);
    if (g > 0) {
      personMark(CASE_LEFT, 282, { alpha: g });
      nameText(word("scenes.f06.scene.01"), CASE_LEFT, 342, { alpha: g });
      const back = g * arrive(t, held),
        named = g * arrive(t, report);
      link(980 + CASE_DX, 596, 980 + CASE_DX, 694, {
        width: WEIGHT,
        alpha: back,
        draw: { t, at: held },
      });
      stopMark(980 + CASE_DX, 645, 18, { alpha: back });
      nameText(word("scenes.f06.scene.15"), 1010 + CASE_DX, 645, {
        align: "left",
        color: P.muted,
        alpha: back,
        size: NOTE,
      });
      documentMark(930 + CASE_DX, 702, 100, 124, { alpha: named, rows: 4 });
      nameText(
        word("scenes.f06.scene.16"),
        1050 + CASE_DX,
        764,
        {
          align: "left",
          alpha: named,
        },
      );
    }
    g = shot(t, head, edge(2));
    if (g > 0) {
      topRow(t, g, 0, g * arrive(t, head), head);
    }
  }

  // S2 — only the affected step stops; other authorized work may continue.
  {
    const g = shot(t, edge(2), null);
    if (g > 0) {
      const [others, carry] = ats(s, [
          "others",
          "continue",
        ]),
        lead = g,
        named = g * arrive(t, others),
        going = g * arrive(t, carry);
      stroke(
        () => {
          ctx.moveTo(400, 520);
          ctx.lineTo(600, 520);
          ctx.moveTo(680, 520);
          ctx.lineTo(1600, 520);
        },
        { color: P.line, width: WEIGHT, alpha: lead },
      );
      gearMark(STEP_X[0], 520, 30, { alpha: lead * 0.62 });
      stopMark(STEP_X[0], 466, 22, { alpha: lead });
      gearMark(0, 520, 30, {
        alpha: lead,
        xs: STEP_X.slice(1),
        turn: clamp((voiceTime(t) - voiceTime(carry)) / 2.5) * (Math.PI / 4),
      });
      nameText(word("scenes.f06.scene.17"), STEP_X[0], 594, {
        alpha: lead,
      });
      nameText(word("scenes.f06.scene.18"), 1120, 404, {
        alpha: named,
      });
      nameText(word("scenes.f06.scene.19"), 1120, 446, {
        color: P.muted,
        alpha: going,
        size: NOTE,
      });
    }
  }
};
