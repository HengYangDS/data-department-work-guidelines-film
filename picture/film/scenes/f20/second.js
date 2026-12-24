/* Scene 20, sentence 3: checked output enters the work's authoritative system with its source and limits before it
 * becomes a durable team fact. One sentence, one shot; sub-shots cut on a word of the sentence, and names stay in a
 * window of three rows with one role colour (evidence blue: the fact's ring, the record's rows and the tick). */

import {
  WEIGHT,
  arrive,
  documentMark,
  factMark,
  later,
  neededRing,
  recordMark,
  tableMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { L, en } from "filmkit/timeline.js";
import { cue } from "../../timing/cues.js";
import { shot } from "../../timing/shots.js";
import { ats } from "./parts.js";

export function secondShots(s, t, edge) {
  // S2 — the checked output, its source and limits as a record, the authoritative system, and the team's fact, an open
  // ring that stands solid once the source and limits are entered. The editions order the words differently, so each
  // mark arrives on its own words and each way when both its ends are there.
  {
    const [output, source, entered] = ats(s, ["output", "source", "entered"]),
      [srcAt, sysAt] = en
        ? [source, entered]
        : [cue(s, "也要", "its source"), cue(s, "来源和限度", "that work's authoritative system")],
      factAt = cue(s, "长期作为团队的事实", "a durable team fact"),
      X = L(930, 925),
      DY = 20,
      RIGHT = X + 72,
      LEFT = X - 72,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, output),
          way = (y1, y2, a, b) => {
            const w = Math.max(a, b);
            link(X, y1 + DY, X, y2 + DY, { width: WEIGHT, alpha: g * arrive(t, w), draw: { t, at: w } });
          };
        if (has("output")) {
          documentMark(X - 35, 305 + DY, 70, 90, { alpha: lead, rows: 3 });
          check(X - 57, 300 + DY, 26, { alpha: lead, draw: { t, at: output }, width: WEIGHT });
          nameText(L("检查过的输出", "Checked output"), RIGHT, 350 + DY, { align: "left", alpha: lead });
        }
        if (has("source")) {
          const src = g * arrive(t, srcAt);
          recordMark(X - 40, 430 + DY, 80, 100, { alpha: src, rows: 3 });
          nameText(L("来源和限度", "Its source and limits"), LEFT, 480 + DY, { align: "right", alpha: src });
        }
        if (has("system")) {
          const sys = g * arrive(t, sysAt);
          tableMark(X - 50, 570 + DY, 100, 80, { alpha: sys, rows: 3, cols: 3 });
          nameText(L("这项工作的权威系统", "That work’s authoritative system"), RIGHT, 610 + DY, {
            align: "left",
            alpha: sys,
          });
        }
        if (has("fact")) {
          const ring = g * arrive(t, factAt),
            solid = later(t, Math.max(source, entered), 0.25);
          neededRing(X, 730 + DY, { alpha: ring * (1 - solid), r: 30 });
          factMark(X, 730 + DY, { alpha: ring * solid });
          nameText(L("长期作为团队的事实", "A durable team fact"), LEFT, 730 + DY, {
            align: "right",
            alpha: ring,
          });
        }
        if (has("output") && has("source")) way(399, 426, output, srcAt);
        if (has("source") && has("system")) way(534, 566, srcAt, sysAt);
        if (has("system") && has("fact")) way(654, 696, sysAt, factAt);
      },
      shots = en
        ? [
            [edge(2), factAt, ["output"]],
            [factAt, srcAt, ["output", "fact"]],
            [srcAt, sysAt, ["output", "source", "fact"]],
            [sysAt, null, ["source", "system", "fact"]],
          ]
        : [
            [edge(2), srcAt, ["output"]],
            [srcAt, factAt, ["output", "source", "system"]],
            [factAt, null, ["source", "system", "fact"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
