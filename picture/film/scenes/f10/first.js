/* Scene 10, sentences 1 to 4: the six kinds of statement named one cell at a time; the vendor's date a fact, stated
 * with its source, subject, time and scope; the hindsight result a hypothesis, stated with the observation that could
 * refute it; inference, judgment, decision and action, each first with its case statement and then with what is stated
 * alongside it. Each sentence is one shot; sub-shots cut on a word of the sentence. */

import { WEIGHT, force } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { cue } from "../../timing/cues.js";
import { at } from "../../timing/anchors.js";
import { blend } from "filmkit/drawing/colour.js";
import { rails } from "../../case/objects.js";
import { line } from "filmkit/drawing/strokes.js";
import {
  BOARD,
  CELL,
  KINDS,
  NAME_DY,
  OTHERS,
  alpha,
  ats,
  board,
  cellFrame,
  kind,
  widest,
} from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 — six kinds of statement, each named in its cell as it is said and kept there to the sentence's cut, the one
  // being spoken in ink; then the rule that writing keeps them apart.
  {
    const kinds = ats(s, ["fact", "hypothesis", "inference", "judgment", "decision", "action"]),
      distinct = at(s, "distinct"),
      heading = L("六种说法", "Six kinds of statement"),
      top = (g) => {
        board(t, g);
        nameText(heading, 960, BOARD.top - 40, {
          alpha: g * ramp(t, s.words[0].start - 0.45, 0.4),
        });
      };
    const g = shot(t, null, edge(1));
    if (g > 0) {
      top(g);
      const cur = (i) => t >= kinds[i] && t < (i < 5 ? kinds[i + 1] : distinct);
      kinds.forEach((when, i) => kind(t, g, i, cur(i) ? P.ink : P.muted, alpha(t, when)));
      const apart = L("应当把它们分开", "Should keep them distinct"),
        a = g * alpha(t, distinct);
      force("should", 960 - widest(apart, NOTE) / 2 - 24, BOARD.bottom + 33, 32, a);
      nameText(apart, 960, BOARD.bottom + 33, { color: P.muted, alpha: a, size: NOTE });
    }
  }

  // S1 — the vendor's date is a fact, stated with its source, subject, time and scope: the cell of the fact alone.
  {
    const g = shot(t, edge(1), edge(2));
    if (g > 0) {
      const [vendor, isFact, factWith] = ats(s, ["vendor-date", "is-fact", "fact-with"]),
        x = 960,
        top = CELL.top;
      // The lower rule stands only once the qualifier beneath it is said, the first name within its reach.
      cellFrame(g, g * alpha(t, factWith));
      nameText(KINDS[0], x, top + NAME_DY, {
        color: blend(P.ink, P.evidence, alpha(t, isFact)),
        alpha: g * alpha(t, isFact),
      });
      nameText(
        L("供应商在哪一天重新发布了价格", "The date on which the vendor republished its prices"),
        x,
        top + 100,
        { align: "center", color: P.ink, alpha: g * alpha(t, vendor), size: NOTE },
      );
      const rule = top + 190;
      link(x - 80, rule, x + 80, rule, {
        width: WEIGHT,
        alpha: g * alpha(t, factWith),
        draw: { t, at: factWith },
        end: false,
      });
      nameText(L("来源、对象、时间和范围", "Source, subject, time and scope"), x, rule + 58, {
        align: "center",
        color: P.muted,
        alpha: g * alpha(t, factWith),
        size: NOTE,
      });
    }
  }

  // S2 — the hindsight result is a hypothesis, stated with the observation that would refute it: its cell alone.
  {
    const g = shot(t, edge(2), edge(3));
    if (g > 0) {
      const [hindsight, isHypothesis, refute] = ats(s, [
          "hindsight",
          "is-hypothesis",
          "refute",
        ]),
        x = 960,
        top = CELL.top;
      cellFrame(g, g * alpha(t, refute));
      nameText(KINDS[1], x, top + NAME_DY, {
        color: blend(P.ink, P.unknown, alpha(t, isHypothesis)),
        alpha: g * alpha(t, isHypothesis),
      });
      nameText(
        L(
          "好结果来自事后才知道的数值",
          "The strong result comes from values known only in hindsight",
        ),
        x,
        top + 100,
        { align: "center", color: P.ink, alpha: g * alpha(t, hindsight), size: NOTE },
      );
      const rule = top + 190;
      link(x - 80, rule, x + 80, rule, {
        width: WEIGHT,
        alpha: g * alpha(t, refute),
        draw: { t, at: refute },
        end: false,
      });
      nameText(L("什么观察能推翻它", "The observation that could refute it"), x, rule + 58, {
        align: "center",
        color: P.muted,
        alpha: g * alpha(t, refute),
        size: NOTE,
      });
    }
  }

  // S3 — inference, judgment, decision and action: the four kinds stand together on one board of two rows, each
  // named on its word with the case's statement under it, then with what is stated alongside it; all stay to the
  // sentence's cut, the kind being spoken in ink and the others in muted ink.
  {
    const kinds2 = ats(s, ["inference-2", "judgment-2", "decision-2", "action-2"]),
      listed = cue(s, "各要带上什么", "what to state"),
      B = Math.max(listed, kinds2[3] + 0.55),
      pace = (edge(4) - B) / 4,
      heading = L("要带上什么", "What to state"),
      headAt = en ? Math.max(edge(3), listed - 1.3) : listed,
      g = shot(t, edge(3), edge(4));
    if (g > 0) {
      // The rule between the two rows arrives with the first name of the row under it, so it never waits for its name.
      rails(200, 1720, 200, 790, g, [960]);
      for (const y of [200, 495, 790])
        line(200, y, 1720, y, {
          color: P.line,
          width: WEIGHT,
          alpha: y === 495 ? g * alpha(t, kinds2[2]) : g,
        });
      nameText(heading, 960, 160, { alpha: g * alpha(t, headAt), size: NOTE });
      kinds2.forEach((when, k) => {
        const x = 580 + (k % 2) * 760,
          top = 200 + Math.floor(k / 2) * 295,
          statement = OTHERS[k].statement,
          withIt = OTHERS[k].withIt,
          whole = [KINDS[k + 2], [statement].flat().join(" "), [withIt].flat().join(" ")].join(" · "),
          cur = t >= when && (k < 3 ? t < kinds2[k + 1] : true),
          a = g * alpha(t, when);
        nameText(KINDS[k + 2], x, top + NAME_DY, { color: cur ? P.ink : P.muted, alpha: a, set: "others", whole });
        nameText(statement, x, top + 100, { align: "center", color: P.ink, alpha: a, size: NOTE, set: "others", whole });
        nameText(withIt, x, top + 180, {
          align: "center",
          color: P.muted,
          alpha: g * alpha(t, listed + 0.3 * k) * alpha(t, B + k * pace),
          size: NOTE,
          set: "others",
          whole,
        });
      });
    }
  
}}
