/* Scene 29, sentence 2: reasoning should start from evidence with the least structure a sound decision needs, revised
 * when the evidence changes; old approaches, tools and sunk costs do not outrank new facts. Sub-shots cut on a word of
 * the sentence, and names hold to three rows beside the running head. */

import { WEIGHT, arrive, balanceMark, force, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { dot, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, word, wordLines } from "../../wording.js";
import { shot } from "../../timing/shots.js";
import { ats, inkFact } from "./parts.js";

export function secondShots(s, t, edge) {
  // S2 — reasoning from evidence with the least structure, revised when the evidence changes; old ways do not outrank new facts.
  {
    const [reason, minimum, revise, old, tools, sunk, outrank, newFacts] = ats(s, [
        "reason",
        "minimum",
        "revise",
        "old",
        "tools",
        "sunk",
        "outrank",
        "new-facts",
      ]),
      Y = 570,
      why = word("scenes.f29.second.01"),
      need = wordLines("scenes.f29.second.02"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, reason),
          st = g * arrive(t, minimum),
          rv = g * arrive(t, revise),
          kept = 1 - 0.38 * arrive(t, revise),
          o = g * arrive(t, outrank),
          f = g * arrive(t, newFacts);
        if (has("reason")) {
          inkFact(560, Y, lead);
          link(598, Y, 1300, Y, { width: WEIGHT, alpha: lead });
          balanceMark(1360, Y, { alpha: lead });
          const ww = measure(why);
          force("should", 960 - ww / 2 - 24, Y - 40, 30, lead);
          nameText(why, 960, Y - 40, { alpha: lead });
        }
        if (has("need")) {
          for (const [x, y] of [
            [960, 350],
            [910, 420],
            [1010, 420],
          ])
            dot(x, y, 10, { color: P.ink, alpha: st });
          line(960, 360, 912, 410, { color: P.ink, width: WEIGHT, alpha: st });
          line(960, 360, 1008, 410, { color: P.ink, width: WEIGHT, alpha: st * kept });
          const nw = Math.max(...need.map((v) => measure(v, NOTE)));
          force("must", 870 - nw - 22, 386, 52, st);
          nameText(need, 870, 386, { align: "right", alpha: st, size: NOTE });
        }
        const fx = L(1110, 1100);
        if (has("changed")) {
          inkFact(fx, 360, rv);
          line(fx - 34, 372, 1020, 414, { color: P.ink, width: WEIGHT, alpha: rv });
          nameText(word("scenes.f29.second.03"), fx + 50, 360, {
            align: "left",
            alpha: rv,
            size: NOTE,
          });
          nameText(word("scenes.f29.second.04"), 1050, 450, { align: "left", alpha: rv, size: NOTE, color: P.muted });
        }
        [
          [word("scenes.f29.second.05"), old, "old"],
          [word("scenes.f29.second.06"), tools, "tools"],
          [word("scenes.f29.second.07"), sunk, "sunk"],
        ].forEach(([v, when, key], i) => {
          if (!has(key)) return;
          tile(v, L(660, 640) + i * L(210, 230), 695, L(190, 200), g * arrive(t, when), {
            h: 50,
            size: NOTE,
            color: P.muted,
          });
        });
        if (has("new-facts")) {
          link(L(1189, 1204), 695, L(1330, 1350), 695, {
            width: WEIGHT,
            alpha: o,
            draw: { t, at: outrank },
          });
          cross(L(1258, 1282), 695, 26, { alpha: o, width: WEIGHT });
          inkFact(L(1370, 1390), 695, f);
          nameText(word("scenes.f29.second.08"), L(1258, 1282), 755, { alpha: f, size: NOTE });
        }
      },
      shots = [
        [edge(2), minimum, ["reason"]],
        [minimum, revise, ["reason", "need"]],
        [revise, old, ["changed"]],
        [old, tools, ["old"]],
        [tools, sunk, ["old", "tools"]],
        [sunk, outrank, ["old", "tools", "sunk"]],
        [outrank, newFacts, ["old", "tools", "sunk"]],
        [newFacts, edge(3), ["new-facts"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
