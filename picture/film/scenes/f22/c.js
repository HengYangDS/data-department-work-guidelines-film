/* 22.4 and 22.5. 22.4 (human-agent.md:182-198; deliver.md:95-113, 123-132; data.md:315-330): the delivery page, its tile as the map draws it, and under it four pages, each named with what the narration says of it, on its words, holding as many rows as its list has items in the guidelines (nine states, eight observations, three things to identify before handover, the three parts of a completion report); the narration gives no count for the last two. 22.5 (data.md:329-330): passing checks, and the way from them to the decisions of acceptance, admission or release, refused. Every change stands on an anchor of the script. */

import { WEIGHT, arrive, arriveAt, documentMark, later, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { labelSize, line, text } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { beats } from "../../naming/lists.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";

const ids = (s, names) => names.map((v) => at(s, v));
// Two rows of two, in the narration's pairs (the nine states and the eight observations; the three things and the
// report), on one trunk from the page's tile, so each pair stands centred as it is said (D-69, design.md §14 rule 3).
// Pass 035q (the echo-cuts sheet, row 16, approved 29 November, D-90): in English the columns stand 400 px apart,
// not 340, so the upper right name, now "What each of eight observations / does not establish", clears the trunk that
// runs down between the pages to the lower row, and the lower two names stand clear of each other. Pass 035r: the
// right column 25 px further out and the left 5 px, so that name stands 47 px from the trunk, not 22, and the left
// one 106 px (the English reading of 035q, finding 1). The right name is 155 px wider than the left and each stands
// centred under its page, so the two cannot keep equal gaps within rule 3: at 101 px each the stage stands 54 px
// right of the centre at rest, and at 760 and 1215 the two upper pages stand 66 px right for 1.8 s; further left, the
// left page, which opens the stage alone for 1.7 s, holds the mass more than 85 px left (at 740 and 1190, 88 px).
// Pass 035s: the two columns at one distance from the trunk, 225 px each side (205 and 225 before), so the rail's arms
// and the lower row's branches are even and the tree stands symmetric under the centred box (the English reading of
// 035r, finding 3); the right name keeps its 47 px from the trunk, and the left now stands 126 px from it. The opening,
// the left page alone, stands as in 035q (box -50, mass -86; 035r -40, -78), within rule 3; the upper pair and the rest
// stand nearer the centre (box +38 and +14, 035r +48 and +24).
const COL_X = L([790, 1130], [735, 1185]),
  ROW_TOP = [380, 616],
  PAGE = { w: 90, h: 128 },
  TRUNK = { x: 960, bar: 356, low: ROW_TOP[1] + PAGE.h / 2 },
  at4 = (i) => [COL_X[i % 2], ROW_TOP[Math.floor(i / 2)]],
  ROWS = [9, 8, 3, 3];
// The last Chinese name in two lines, broken between the reports and what they must hold, as the names beside it and
// above it stand in two (the 035h reader, 28 November: one line of 294 px under a page of 90). The English names say
// what each list holds, as the narration does (row 16): the first of them keeps its second line at 57 % of its first,
// the wrapping exception the owner approved with the row (content/film.toml).
const PAGE_NAMES = L(
  [
    ["九种状态"],
    ["八种观察", "各自的限度"],
    ["交付前必须", "讲明的三件事"],
    ["完成报告和交接", "要写的内容"],
  ],
  [
    ["What each of nine", "states permits"],
    ["What each of eight observations", "does not establish"],
    ["The three things to identify", "before handover"],
    ["What a completion report", "and a handoff must contain"],
  ],
);
export function pagesStage(s, t, q) {
  if (q <= 0) return;
  const [page, ...lists] = ids(s, ["page", "nine", "eight", "three", "report"]),
    [guidelines] = ids(s, ["in-guidelines"]),
    p = q * arrive(t, page);
  tile(L("执行与交付", "Execution and Delivery"), 960, 300, 384, p, {
    edge: P.authority,
    h: 72,
    set: "pages",
  });
  link(TRUNK.x, 338, TRUNK.x, TRUNK.bar, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: page },
    end: false,
  });
  line(COL_X[0], TRUNK.bar, COL_X[1], TRUNK.bar, { color: P.line, width: WEIGHT, alpha: p });
  line(TRUNK.x, TRUNK.bar, TRUNK.x, TRUNK.low, { color: P.line, width: WEIGHT, alpha: p });
  PAGE_NAMES.forEach((name, i) => {
    const a = q * arrive(t, lists[i]),
      [cx, y] = at4(i),
      x = cx - PAGE.w / 2;
    // The first row hangs from the bar, the second branches from the trunk to each page's inner side.
    if (i < 2)
      line(cx, TRUNK.bar, cx, y - 4, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
    else
      line(TRUNK.x, TRUNK.low, i % 2 ? x - 4 : x + PAGE.w + 4, TRUNK.low, {
        color: P.line,
        width: WEIGHT,
        alpha: Math.min(a, p),
      });
    documentMark(x, y, PAGE.w, PAGE.h, { alpha: a, rows: 0 });
    for (let k = 0; k < ROWS[i]; k++) {
      const ry = y + 26 + (k * 82) / ROWS[i];
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    // Its lines are the shared setter's (the wrapping rule, 27 November).
    const lines = wrapName(name, Infinity, NOTE),
      whole = lines.join(L("", " ")),
      step = labelSize(NOTE) * 1.3;
    lines.forEach((v, k) =>
      text(v, cx, y + PAGE.h + 36 + k * step, NOTE, {
        align: "center",
        alpha: a,
        whole,
        set: "lists",
      }),
    );
  });
  // The last two lists are in the guidelines: a beat on each page, on the words that say so, or, where those words come
  // first, as in English since the round-0 sheet, once the page has arrived (reader 3 of that sheet, n10).
  for (const i of [2, 3])
    beats(
      t,
      at4(i)[0],
      at4(i)[1] + PAGE.h / 2,
      70,
      [Math.max(guidelines, arriveAt(lists[i]) + 0.4)],
      { alpha: q * arrive(t, lists[i]) },
    );
}

export function grantsStage(s, t, q) {
  if (q <= 0) return;
  const [grants, decisions] = ids(s, ["grants", "decisions"]),
    lead = q * arrive(t, grants),
    d = q * arrive(t, decisions);
  // The check above, the decisions below, the refused way down between them: each state stands centred (D-69,
  // design.md §14 rule 3). The way leaves the check with it, joined to it, so the stage opens with more than a mark and
  // its name (the engine's thin-speech gate); the decisions arrive at its end on their words, and the way is refused.
  check(960, 410, 44, { alpha: lead, draw: { t, at: grants }, width: WEIGHT });
  nameText(L("通过检查", "Passing checks"), 960, 336, { alpha: lead });
  link(960, 436, 960, 650, { width: WEIGHT, alpha: lead, draw: { t, at: grants } });
  cross(960, 549, 26, { alpha: q * later(t, decisions, 0.45), width: WEIGHT });
  tile(L("验收、准入或发布的决定", "Acceptance, admission or release"), 960, 690, 520, d, {
    edge: P.authority,
  });
}
