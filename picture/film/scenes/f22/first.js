/* Scene 22, sentences 1 and 2: every completion claim answers the same questions, each on its words, on one way from
 * the document; and where the evidence is missing, the claim is narrowed on the earlier snapshot's series, the wording
 * inflated refused in ink. Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a
 * window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  chartOf,
  documentMark,
  extensionTag,
  force,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { CROSS_S, ats, bracket, widest } from "./parts.js";

/* The claim document and the questions it answers, in two rows, four then three. */
const DOC = { x: 960, y: 380, w: 120, h: 125 },
  BAR_Y = [600, 680],
  ITEM_X = L(
    [
      [570, 830, 1090, 1350],
      [700, 960, 1220],
    ],
    [
      [420, 780, 1140, 1500],
      [600, 960, 1320],
    ],
  ),
  WAY_X = (ITEM_X[0][2] + ITEM_X[0][3]) / 2,
  at7 = (k) => (k < 4 ? [ITEM_X[0][k], BAR_Y[0]] : [ITEM_X[1][k - 4], BAR_Y[1]]),
  /* The earlier snapshot's series without the stretch that has no delivery; that stretch a band under the axis. */
  D = chartOf({ x0: 340, x1: 1580, axis: 440, cy: 320, sy: 0.45 }),
  GAP = [(D.window[0] + D.window[1]) / 2, D.window[1]],
  MIDX = (GAP[0] + GAP[1]) / 2;

export function firstShots(s, t, edge) {
  // S0 — every completion claim answers seven questions, the last in rust's ink for what is left unproved.
  {
    const [claim, ...asked] = ats(s, [
        "claim",
        "claimed",
        "subject",
        "when",
        "whom",
        "method",
        "covered",
        "unproved",
      ]),
      answer = cue(s, "都必须回答", "must answer"),
      title = L("每个完成的说法", "Every completion claim"),
      names = L(
        ["说的是什么", "对象和版本", "何时", "由谁", "用什么方法", "覆盖了什么", "什么没有证明"],
        [
          "What is claimed",
          "Subject and version",
          "Verified when",
          "By whom",
          "By what method",
          "Covering what",
          "Leaving what unproved",
        ],
      ),
      keys0 = ["i0", "i1", "i2", "i3", "i4", "i5", "i6"],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, claim),
          spine = g * arrive(t, answer),
          side = DOC.x + DOC.w / 2 + 4;
        if (has("title")) {
          documentMark(DOC.x - DOC.w / 2, DOC.y, DOC.w, DOC.h, { alpha: lead, rows: 4 });
          force("must", DOC.x - widest(title) / 2 - 24, DOC.y + DOC.h + 40, 32, lead);
          nameText(title, DOC.x, DOC.y + DOC.h + 40, { alpha: lead });
          link(side, DOC.y + DOC.h / 2, WAY_X, BAR_Y[0], {
            route: "hv",
            width: WEIGHT,
            alpha: spine,
            draw: { t, at: answer },
            end: false,
          });
        }
        const top = ["i0", "i1", "i2", "i3"].some(has),
          low = ["i4", "i5", "i6"].some(has);
        // Each bar arrives on the cut twice over (its own word's ramp squared), so it rises from the cut without a pop.
        if (top)
          line(ITEM_X[0][0], BAR_Y[0], ITEM_X[0][3], BAR_Y[0], {
            color: P.line,
            width: WEIGHT,
            alpha: spine * arrive(t, asked[0]),
          });
        if (top && low)
          line(ITEM_X[1][1], BAR_Y[0], ITEM_X[1][1], BAR_Y[1], {
            color: P.line,
            width: WEIGHT,
            alpha: spine * arrive(t, asked[4]),
          });
        if (low)
          line(ITEM_X[1][0], BAR_Y[1], ITEM_X[1][2], BAR_Y[1], {
            color: P.line,
            width: WEIGHT,
            alpha: spine * arrive(t, asked[4]),
          });
        names.forEach((name, k) => {
          if (!has("i" + k)) return;
          const a = g * arrive(t, asked[k]),
            [x, y] = at7(k);
          link(x, y, x, y + 10, { width: WEIGHT, alpha: a, end: false });
          nameText(name, x, y + 40, {
            alpha: a,
            color: k === 6 ? P.unknown : P.ink,
            size: L(LABEL, NOTE),
          });
        });
      },
      shots = [
        [edge(0), asked[0], ["title"]],
        [asked[0], asked[1], ["title", "i0"]],
        [asked[1], asked[2], ["title", "i0", "i1"]],
        [asked[2], asked[3], ["i0", "i1", "i2"]],
        [asked[3], asked[4], ["i1", "i2", "i3"]],
        [asked[4], asked[5], ["i2", "i3", "i4"]],
        [asked[5], asked[6], ["i3", "i4", "i5"]],
        [asked[6], edge(1), ["i4", "i5", "i6"]],
      ];
    void keys0;
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — evidence missing: the band under the gap of the series; the claim must be narrowed on the two stretches the
  // evidence reaches, with the must bar; the wording inflated, a bracket refused in ink.
  {
    const [short, narrow, inflate] = ats(s, ["short", "narrow", "inflate"]),
      rule = L("必须收窄说法", "The claim must be narrowed"),
      inflated = L("抬高措辞", "The wording inflated"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, short),
          n = g * arrive(t, narrow),
          w = g * arrive(t, inflate);
        illustrative(lead);
        line(D.x0, D.axis, D.x1, D.axis, { color: P.line, width: WEIGHT, alpha: lead });
        trace(D.published(D.x0, GAP[0]), { alpha: lead });
        trace(D.published(GAP[1], D.x1), { alpha: lead });
        extensionTag(D.x1, 286, lead);
        if (has("short")) {
          line(GAP[0], 484, GAP[1], 484, { color: P.ink, width: WEIGHT, alpha: lead });
          nameText(L("证据不够", "Evidence is missing"), MIDX, 526, { color: P.unknown, alpha: lead });
        }
        if (has("narrow")) {
          bracket(D.x0, GAP[0] - 12, 720, { color: P.ink, width: WEIGHT, alpha: n });
          bracket(GAP[1] + 12, D.x1, 720, { color: P.ink, width: WEIGHT, alpha: n });
          force("must", MIDX - widest(rule) / 2 - 24, 774, 32, n);
          nameText(rule, MIDX, 774, { alpha: n });
        }
        if (has("inflate")) {
          bracket(D.x0, D.x1, 596, { color: P.muted, width: WEIGHT, alpha: w });
          nameText(inflated, MIDX, 640, { alpha: w });
          cross(MIDX + measure(inflated, LABEL) / 2 + 8 + CROSS_S / 2, 640, CROSS_S, {
            color: P.ink,
            alpha: w,
            width: WEIGHT,
          });
        }
      },
      shots = [
        [edge(1), narrow, ["short"]],
        [narrow, inflate, ["short", "narrow"]],
        [inflate, edge(2), ["short", "narrow", "inflate"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
