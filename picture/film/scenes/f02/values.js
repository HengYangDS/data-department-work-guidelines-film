/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  documentMark,
  listArrive,
  refusedName,
  tableMark,
} from "../../case/objects.js";
import { dot, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* Four things the value of data work is not, each with its own mark and its refusal, under a rail that drops to each
 * of their places, so the row has its width and its marks from its heading. */
/* Fourth pass (rule 3 judged over the whole build-up): the four stand two by two at the tips of an H, the heading on
 * its crossbar at the centre, so the rail stands centred from the heading's words with the extent of the four places,
 * and the four, said one after another, never leave the stage leaning for long: the first stands alone about 1 s, the
 * second balances it. Names above the top marks and below the bottom ones. The rail first ran across the top with a
 * drop to each of four places in a row, and the first two leaned the stage 150 px left for over 2 s. */
const H = { left: 700, right: 1220, cx: 960, cy: 540, top: 386, bottom: 694 },
  PLACE = [
    [H.left, -1],
    [H.right, -1],
    [H.left, 1],
    [H.right, 1],
  ];

export function valueStage(s, t, q) {
  if (q <= 0) return;
  const lead = q * arrive(t, at(s, "value"));
  // The heading in the narration's words in both editions (the echo-cuts sheet, row 1, approved 29 November 2026,
  // D-90); the crossbar keeps 24 px either side of it, so 134 px of bar stand each side in Chinese, 88 in English.
  const heading = L("数据工作的价值", "The value of data work"),
    half = measure(heading) / 2 + 24;
  nameText(heading, H.cx, H.cy, { alpha: lead });
  // The H: the crossbar either side of the heading, and the two uprights to the four places, each its own line, as the
  // rail and its drops were.
  const rail = { color: P.line, width: WEIGHT, alpha: lead };
  line(H.left, H.cy, H.cx - half, H.cy, rail);
  line(H.cx + half, H.cy, H.right, H.cy, rail);
  for (const x of [H.left, H.right]) line(x, H.top, x, H.bottom, rail);
  const items = ids(s, ["file", "table", "report", "process"]);
  [
    L("一个文件", "A file"),
    L("一张表", "A table"),
    L("一份报告", "A report"),
    L("启动一个流程", "A process started"),
  ].forEach((name, i) => {
    const a = q * listArrive(t, items, i),
      [x, side] = PLACE[i],
      // Each mark's centre stands 48 px beyond its upright's end; its name beyond the mark.
      my = side < 0 ? H.top - 48 : H.bottom + 48;
    if (i === 0) documentMark(x - 34, my - 44, 68, 88, { alpha: a, rows: 2 });
    if (i === 1) tableMark(x - 50, my - 35, 100, 70, { alpha: a });
    if (i === 2) documentMark(x - 40, my - 44, 80, 88, { alpha: a, rows: 4 });
    if (i === 3) {
      line(x - 60, my, x + 60, my, {
        color: P.line,
        width: WEIGHT,
        alpha: a,
      });
      for (const dx of [-60, 0, 60]) dot(x + dx, my, 12, { color: P.ink, alpha: a });
    }
    refusedName(name, x, my + side * 72, { alpha: a, set: "not-value" });
  });
}
