/* Scene stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import { PLACE, WEIGHT, arrive } from "../../case/objects.js";
import { flowDot, loopPhase } from "../../drawing/flows.js";
import { along, dot, lengthOf } from "filmkit/drawing/strokes.js";
import { path } from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { flowingSince } from "./marks.js";
import { ids } from "./stage.js";

export function reachStage(s, t, q) {
  if (q <= 0) return;
  const [reach] = ids(s, ["reach"]),
    lead = q * arrive(t, reach);
  // The point the reach widens from stands at PLACE: it is named by no words of its own.
  dot(REACH.x, REACH.base, 7, { color: P.ink, alpha: lead * PLACE });
  nameText(
    L("能够依靠其工作的范围", "The reach of work others can rely on"),
    REACH.x,
    REACH.whole,
    {
      alpha: lead,
      size: NOTE,
      color: P.muted,
    },
  );
  [
    ["delivery", L("交付：可以依靠的结果", "Delivery")],
    ["methods", L("方法和机制：本人不在也能依靠", "Methods")],
    ["growing", L("培养别人：更多可依靠的人", "More people")],
  ].forEach(([id, name], i) => {
    const said = at(s, id),
      named = q * arrive(t, said),
      outer = i === REACH.rx.length - 1,
      draw = { t, at: reach + 0.3 * i };
    [1, -1].forEach((side) =>
      path(reachRun(i, side), {
        color: P.ink,
        width: WEIGHT,
        alpha: Math.max(q * (outer ? 1 : PLACE), named),
        draw,
      }),
    );
    // The middle arc's name, fourteen characters since the round-1 sheet's label sweep, stands 12 px lower: at the
    // common drop its ends reached the arc's stroke and the dot running on it (the Chinese stretch's audit on the new
    // narration, 9 December). The other two keep the common drop.
    const drop = REACH.drop + (i === 1 && !en ? 12 : 0);
    nameText(name, REACH.x, REACH.base - REACH.ry[i] + drop, { alpha: named, size: NOTE });
    const way = reachWay(i),
      length = lengthOf(way),
      qf = loopPhase(flowingSince(t, said), length);
    if (qf !== null) {
      const [x, y] = along(way, qf).point;
      flowDot(x, y, 6, qf, { color: P.evidence, alpha: named }, length);
    }
  });
}

/* 26.5: the three add up to one question — who can now rely on what this member did. The question stands over the
 * middle on the words that ask it, with the member and the work under it, and a way between them whose dots run on the
 * voice's clock. */

const REACH = { x: 960, base: 670, rx: [250, 440, 630], ry: [120, 230, 340], drop: 34, whole: 290 };
const reachRun = (i, side) =>
  Array.from({ length: ARC_STEPS + 1 }, (_, k) => {
    const a = Math.PI / 2 + (side * Math.PI * k) / (2 * ARC_STEPS);
    return [REACH.x + REACH.rx[i] * Math.cos(a), REACH.base - REACH.ry[i] * Math.sin(a)];
  });
const reachWay = (i) => [...reachRun(i, 1).reverse(), ...reachRun(i, -1).slice(1)];

const ARC_STEPS = 48;
