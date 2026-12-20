/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  filmMark,
  pageMap,
  personMark,
  sealMark,
  tileAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The map: from the work question at hand, only the page the next decision needs. The film is an entry to it; all the
 * rules' items and conditions are the pages' own, each tile inked as that is said; the guidelines' text governs. */
// The map stands 12 px lower than first composed, so the state of the question and the pages alone keeps its box within
// 50 px of y 510 (D-70).
const MAP_Y = 542,
  ASK_DY = 12;

export function mapStage(s, t, q) {
  if (q <= 0) return;
  const [use, ask, open, entry, own, governs] = ids(s, [
      "use",
      "question",
      "next-page",
      "entry",
      "own-text",
      "governs",
    ]),
    pages = q * arrive(t, use),
    lead = q * arrive(t, ask);
  const question = L("手头的工作问题", "The work question at hand"),
    width = 50 + measure(question);
  personMark(960 - width / 2 + 14, 294 + ASK_DY, { alpha: lead });
  nameText(question, 960 - width / 2 + 50, 306 + ASK_DY, { align: "left", alpha: lead });
  const spoken = s.anchors["own-text"],
    inked = [...Array(8)].map((_, i) => ramp(t, own + ((spoken.end - own) * i) / 8, 0.3));
  // The guidelines' pages arrive as their use is named, the question at hand on its own words.
  pageMap(MAP_Y, {
    alpha: pages,
    lit: 0,
    lift: ramp(t, arriveAt(open), 0.45),
    inked,
  });
  const tile = tileAt(0, MAP_Y);
  link(960 - width / 2 + 14, 330 + ASK_DY, tile.x + tile.w / 2, tile.y, {
    route: "vhv",
    mid: 376 + ASK_DY,
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, open),
    draw: { t, at: open },
  });
  // The film is an entry: the film, named on its words, and its way into the map, named as the entry. (The whole
  // phrase is a caption cue, so it is set as the two things it names.)
  const film = q * arrive(t, at(s, "film-is")),
    door = q * arrive(t, entry);
  filmMark(560, MAP_Y + 210, { alpha: film });
  nameText(L("本片", "The film"), 604, MAP_Y + 210, {
    align: "left",
    alpha: film,
  });
  link(560, MAP_Y + 186, 560, MAP_Y + 111, {
    width: WEIGHT,
    alpha: door,
    draw: { t, at: entry },
  });
  nameText(L("入口", "An entry point"), 580, MAP_Y + 148, {
    align: "left",
    alpha: door,
    size: NOTE,
  });
  const rule = q * arrive(t, governs),
    text = L("以指南原文为准", "The guidelines’ text governs");
  sealMark(1120, MAP_Y + 210, 22, { alpha: rule });
  nameText(text, 1160, MAP_Y + 210, {
    align: "left",
    color: P.authority,
    alpha: rule,
  });
}
