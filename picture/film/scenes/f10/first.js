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
import { BOARD, CELL, KINDS, NAME_DY, OTHERS, alpha, ats, board, cellFrame, kind, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 — six kinds of statement, each named in its cell as it is said; then the rule that writing keeps them apart.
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
    let g = shot(t, null, kinds[0]);
    if (g > 0) top(g);
    kinds.forEach((when, i) => {
      g = shot(t, when, i < 5 ? kinds[i + 1] : distinct);
      if (g <= 0) return;
      top(g);
      kind(t, g, i, P.muted, alpha(t, when));
    });
    g = shot(t, distinct, edge(1));
    if (g > 0) {
      top(g);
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

  // S3 — inference, judgment, decision and action: each cell first shows its kind with the case's statement, then, at
  // the picture's pace, its kind with what is stated alongside it.
  {
    const kinds2 = ats(s, ["inference-2", "judgment-2", "decision-2", "action-2"]),
      listed = cue(s, "各要带上什么", "what to state"),
      B = Math.max(listed, kinds2[3] + 0.55),
      pace = (edge(4) - B) / 4,
      heading = L("要带上什么", "What to state"),
      headAt = en ? Math.max(edge(3), listed - 1.3) : listed;
    const cell = (k, g, a) => {
      cellFrame(g);
      nameText(KINDS[k + 2], 960, CELL.top + NAME_DY, { color: P.muted, alpha: g * a });
      return [960, CELL.top + 100];
    };
    kinds2.forEach((when, k) => {
      const g = shot(t, k === 0 ? edge(3) : when, k < 3 ? kinds2[k + 1] : B);
      if (g <= 0) return;
      // The kind's name and its statement arrive on the cut twice over: the first ramp is the cut's 0.2 share, the
      // second holds the frame under the firm floor where the follower no longer reads the cut (round-6 gate).
      const [x, y] = cell(k, g, alpha(t, when) * alpha(t, when)),
        // A two-line statement with the heading and the running head would be five names: the heading leaves as
        // the lines arrive, which come a fifth of a second after the kind so the heading's run stays whole.
        late = en && Array.isArray(OTHERS[k].statement);
      nameText(heading, 960, CELL.top - 100, {
        alpha: g * alpha(t, headAt) * (late ? 1 - ramp(t, when + 0.1, 0.12) : 1),
        size: NOTE,
      });
      nameText(OTHERS[k].statement, x, y, {
        align: "center",
        color: P.ink,
        alpha: g * alpha(t, when + (late ? 0.2 : 0)) * alpha(t, when),
        size: NOTE,
      });
    });
    for (let k = 0; k < 4; k++) {
      const g = shot(t, B + k * pace, k < 3 ? B + (k + 1) * pace : edge(4));
      if (g <= 0) continue;
      const [x, y] = cell(k, g, alpha(t, B + k * pace) * alpha(t, B + k * pace));
      nameText(heading, 960, CELL.top - 100, {
        alpha: g * alpha(t, headAt),
        size: NOTE,
      });
      nameText(OTHERS[k].withIt, x, y, {
        align: "center",
        color: P.muted,
        alpha: g * alpha(t, listed + 0.3 * k) * alpha(t, B + k * pace),
        size: NOTE,
      });
    }
  }
}
