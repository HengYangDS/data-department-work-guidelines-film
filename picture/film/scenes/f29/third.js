/* Scene 29, sentence 3: rules serve judgment; reading the guidelines and watching the film prove no adoption; adoption
 * is shown only through real work, and the film ends on the backtest and the member. Sub-shots cut on a word of the
 * sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  balanceMark,
  documentMark,
  filmMark,
  later,
  personMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { box } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, word } from "../../wording.js";
import { shot } from "../../timing/shots.js";
import { acceptedInk, ats } from "./parts.js";

export function thirdShots(s, t, edge) {
  // S3 — rules serve judgment; guidelines and film prove no adoption; real work shows adoption.
  {
    const [rules, reading, watching, proves, adoption, realWork] = ats(s, [
        "rules",
        "reading",
        "watching",
        "proves",
        "adoption",
        "real-work",
      ]),
      mapX = L(523, 515),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, rules),
          r = g * arrive(t, reading),
          w = g * arrive(t, watching),
          p = g * arrive(t, proves),
          ad = g * arrive(t, adoption),
          rw = g * arrive(t, realWork);
        if (has("rules")) {
          documentMark(700, 290, 72, 92, { alpha: lead, rows: 3 });
          link(790, 336, 1150, 336, { width: WEIGHT, alpha: lead });
          balanceMark(1210, 340, { alpha: lead });
          nameText(word("scenes.f29.third.01"), 736, 412, { alpha: lead });
          nameText(word("scenes.f10.parts.04"), 1210, 412, { alpha: lead });
        }
        if (has("reading") || has("watching") || has("proves")) {
          for (let i = 0; i < 8; i++) {
            const x = mapX + (i % 4) * 62,
              y = 520 + Math.floor(i / 4) * 44;
            box(x, y, 52, 34, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: r, radius: 4 });
          }
          if (has("reading")) nameText(word("scenes.f29.third.02"), mapX + 122, 640, { alpha: r, size: NOTE });
          filmMark(1360, 560, { alpha: w });
          if (has("watching"))
            nameText(word("scenes.f29.third.03"), 1360, 640, { alpha: w, size: NOTE });
          link(mapX + 225, 560, 940, 700, { width: WEIGHT, alpha: p, route: "hv" });
          link(1320, 560, 980, 700, { width: WEIGHT, alpha: p, route: "hv" });
          cross(960, 720, 26, { alpha: g * later(t, proves, 0.3), width: WEIGHT });
          if (has("proves")) nameText(word("scenes.f29.third.04"), 960, 770, { alpha: p });
        }
        if (has("adoption") || has("real-work")) {
          illustrative(ad);
          personMark(680, 500, { alpha: ad });
          acceptedInk(800, 380, 400, 230, ad, { band: false });
          link(980, 380, 980, 324, { width: WEIGHT, alpha: ad, draw: { t, at: adoption } });
          nameText(word("scenes.f13.first.10"), 980, 290, { alpha: ad });
          if (has("real-work")) {
            nameText(word("scenes.f29.third.05"), 980, 690, { alpha: rw });
            beats(t, 1000, 495, 150, [realWork], { alpha: rw });
          }
        }
      },
      shots = [
        [edge(3), reading, ["rules"]],
        [reading, watching, ["rules", "reading"]],
        [watching, proves, ["reading", "watching"]],
        [proves, adoption, ["reading", "watching", "proves"]],
        [adoption, realWork, ["adoption"]],
        [realWork, edge(4), ["adoption", "real-work"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
