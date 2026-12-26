/* Scene 29, sentences 0 and 1: back to the backtest as it stands, accepted; a task should resolve the problem, test
 * the judgment and its limits, and let the system catch the next occurrence. Each sentence is one shot; sub-shots cut
 * on a word of the sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  balanceMark,
  extensionTag,
  force,
  gearMark,
} from "../../case/objects.js";
import { opens } from "../../case/arrival.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { check } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { turning } from "../f26/marks.js";
import { acceptedInk, ats } from "./parts.js";

const CARD = { x: 760, y: 340, w: 400, h: 280 };

export function firstShots(s, t, edge) {
  // S0 — back to the backtest as it now stands, accepted.
  {
    const [back] = ats(s, ["back"]),
      g = shot(t, null, edge(1)),
      lead = g * Math.max(opens(t, s), arrive(t, back));
    if (g > 0) {
      illustrative(lead);
      acceptedInk(CARD.x, CARD.y, CARD.w, CARD.h, lead);
      extensionTag(CARD.x + CARD.w, CARD.y - 46, lead);
      nameText(L("这份回测", "The backtest"), 960, 690, { alpha: lead });
    }
  }

  // S1 — a task should resolve the problem, test the judgment and its limits, and let the system catch the next occurrence.
  {
    const [should, resolve, test, system] = ats(s, ["should", "resolve", "test", "system"]),
      // In English the system's name is one line, so the three outcomes stand closer, 953..1746 free of the
      // balance's name (the round-5 judge: the last sub-shot dropped the first outcome to stay within four names).
      RES = L(330, 310),
      JUD = L(960, 760),
      SYS = L(1540, 1350),
      resolveName = L("解决问题", "Resolve the problem"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          sh = g * Math.max(arrive(t, should), arrive(t, edge(1))),
          r = g * Math.max(arrive(t, resolve), arrive(t, edge(1))),
          j = g * arrive(t, test),
          m = g * arrive(t, system);
        if (has("resolve")) {
          force("should", RES - measure(resolveName, NOTE) / 2 - 24, 500, 30, sh);
          check(RES, 440, 44, { color: P.authority, alpha: r, draw: { t, at: resolve }, width: WEIGHT });
          nameText(resolveName, RES, 528, { alpha: r, size: NOTE, valign: "top" });
        }
        if (has("judge")) {
          balanceMark(JUD, 430, { alpha: j });
          line(JUD - 50, 470, JUD - 15, 470, { color: P.ink, width: WEIGHT, alpha: j });
          line(JUD - 11, 470, JUD + 11, 470, { color: P.muted, width: WEIGHT, alpha: j });
          line(JUD + 15, 470, JUD + 50, 470, { color: P.ink, width: WEIGHT, alpha: j });
          nameText(L("检验判断及其限度", "The judgment and its limits"), JUD, 528, {
            alpha: j,
            size: NOTE,
            valign: "top",
          });
        }
        if (has("system")) {
          line(SYS - 70, 465, SYS + 10, 465, { color: P.line, width: WEIGHT, alpha: m });
          gearMark(SYS - 20, 440, 20, { alpha: m, turn: turning(t, system) });
          line(SYS + 18, 416, SYS + 18, 462, { color: P.ink, width: WEIGHT, alpha: m });
          box(SYS + 18, 416, 26, 18, { fill: P.ink, alpha: m, radius: 2 });
          nameText(
            L(
              "让工作体系下次更能发现或应对同类情况",
              "Leave the system better able to recognize or handle the next occurrence",
            ),
            SYS,
            L(528, 584),
            { alpha: m, size: NOTE, valign: "top" },
          );
        }
      },
      shots = [
        [edge(1), test, ["resolve"]],
        [test, system, ["resolve", "judge"]],
        [system, edge(2), ["resolve", "judge", "system"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
