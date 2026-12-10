/* Chapter 11's last stage, split out of scene.js on 10 December 2026 when the declared formatter took that file past
 * the 500-line ceiling; the stage, its constants and the word-centre helper move here unchanged. */

import {
  WEIGHT,
  arrive,
  builtNote,
  force,
  listArrive,
  recordMark,
  saidAt,
  sealMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line, measure } from "../../drawing/strokes.js";
import { hangOf, nameText } from "../../naming/names.js";
import { growTexts } from "../../naming/parts.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L } from "../../timeline.js";
import { ids, widest } from "./stage.js";

/* Projections and the source of truth (11.7): the four projections in two rows of two, gathered by a line over them,
 * each on its words; the way up from them through an explicit, authorized designation (a seal) to the source of truth
 * (a ruled record) beside it; the history of revisions, backfills and derivations on a time line under them, with the
 * should bar. The projections stand in the middle of the stage, two by two, so no one of them stands alone off centre
 * and they stand centred with the seal over them (D-69 rule 3 and the engine's frame audit). */
// The tiles 80 px tall, so the history's ticks stand 14 px clear of the second row (the English reading of 26 November,
// finding 2).
const GRID_X = [800, 1120],
  GRID_Y = [512, 608],
  GRID_GATHER_Y = 460,
  GRID_TILE = { w: 300, h: 80 },
  GRID_LEFT = 560,
  GRID_RIGHT = 1360,
  // The seal and the record 8 px higher, the English should bar under the one-line history note as the Chinese is, so
  // the settled stage stands within 50 px of y 510 (the engine's box y, 26 November).
  GRID_SEAL_Y = 372;
/* The centre of `word` in a note of `parts` centred on x, as builtNote sets it (growName): a mark that enters on a word
 * of the note stands over it. */
function wordCentre(parts, word, x, width, size = NOTE) {
  for (const line of growTexts(parts, width, size)) {
    const pieces = line.map(([, v]) => v),
      text = pieces.join(""),
      k = text.indexOf(word);
    if (k < 0) continue;
    const span = pieces.reduce((w, v) => w + measure(v, size), 0),
      left = x - span / 2 + hangOf(text, "center", size);
    return left + measure(text.slice(0, k), size) + measure(word, size) / 2;
  }
  throw Error(`No ${word} in ${parts.join("")}`);
}
export function projectionStage(s, t, q) {
  if (q <= 0) return;
  const kinds = ids(s, ["reports", "catalogs", "caches", "summaries"]),
    [projections, designation, truth, history, preserved] = ids(s, [
      "projections",
      "designation",
      "source-of-truth",
      "history",
      "preserved",
    ]),
    // The English names at the right are longer, so its stage stands a little further left.
    dx = L(0, -40),
    mid = (GRID_X[0] + GRID_X[1]) / 2 + dx;
  // The mark the cut's word names — the first projection, 「报告」 — stands whole from the cut, and the line that
  // gathers the four stands from the same frame, so the stage opens on legible ink instead of growing out of bare ground
  // (design decision 4; the thin runs 581.57-583.57 s, 0.0 %). The other three arrive on their own words, and every card
  // carries its own name as it arrives, so no mark waits for one.
  line(GRID_LEFT + dx, GRID_GATHER_Y, GRID_RIGHT + dx, GRID_GATHER_Y, {
    color: P.line,
    width: WEIGHT,
    alpha: q,
  });
  [
    L("报告", "Reports"),
    L("目录", "Catalogs"),
    L("缓存", "Caches"),
    L("智能体的摘要", "Agent summaries"),
  ].forEach((name, i) =>
    tile(
      name,
      GRID_X[i % 2] + dx,
      GRID_Y[Math.floor(i / 2)],
      GRID_TILE.w,
      i ? q * listArrive(t, kinds, i) : q,
      {
        set: "projections",
        h: GRID_TILE.h,
      },
    ),
  );
  const named = q * arrive(t, projections);
  // The gather line above is the stage's one structure mark and is drawn once, from the cut (design decision 4); a
  // second stroke of the same geometry added nothing, since the stage's weight is 0 or 1.
  nameText(L("投影", "Projections"), GRID_RIGHT + 24 + dx, GRID_GATHER_Y, {
    align: "left",
    alpha: named,
  });
  const sealed = q * arrive(t, designation),
    sourced = q * arrive(t, truth);
  // The seal and the record stand as one row centred over the projections, the seal's name at its left and the
  // record's at its right.
  const sx = mid - 120;
  link(sx, GRID_GATHER_Y, sx, GRID_SEAL_Y + 44, {
    width: WEIGHT,
    alpha: sealed,
    draw: { t, at: designation },
  });
  sealMark(sx, GRID_SEAL_Y, 36, { alpha: sealed });
  nameText(
    L(["经过授权的", "明确指定"], "An explicit, authorized designation"),
    sx - 48,
    GRID_SEAL_Y,
    { align: "right", alpha: sealed, size: NOTE },
  );
  link(sx + 44, GRID_SEAL_Y, sx + 176, GRID_SEAL_Y, {
    width: WEIGHT,
    alpha: sourced,
    draw: { t, at: truth },
  });
  recordMark(sx + 182, GRID_SEAL_Y - 60, 96, 120, { alpha: sourced });
  nameText(L("权威来源", "The source of truth"), sx + 298, GRID_SEAL_Y, {
    align: "left",
    alpha: sourced,
  });
  // Its history, kept: three ticks, each entering on the kind the narration names and standing over that word of the
  // note under it (035t; 035s set them 150 px apart on the line, so 回填's stood over 和 and 派生's 16 px past 史).
  const kept = q * arrive(t, history),
    kindWords = L(["修订", "回填", "派生"], ["revisions", "backfills", "derivations"]),
    note = L(
      ["修订、", "回填和", "派生的历史"],
      ["The history of revisions,", " backfills and derivations"],
    ),
    noteWidth = L(620, 720);
  line(GRID_X[0] - 130 + dx, 680, GRID_X[1] + 130 + dx, 680, {
    color: P.line,
    width: WEIGHT,
    alpha: kept,
  });
  kindWords.forEach((word) => {
    const x = wordCentre(note, word, mid, noteWidth);
    line(x, 662, x, 698, {
      color: P.evidence,
      width: WEIGHT,
      alpha: q * arrive(t, saidAt(s, "history", word)),
    });
  });
  // Each part in its place on its own words (035s; the whole line stood 0.9 s, in Chinese 1.3 s, before its second part);
  // in Chinese each kind its own part, so each tick has a name of its own as it enters (035t: with 「修订、回填和」 one
  // part, which names the tick nearest it, 回填's tick waited 1.8 s for a name, a seat of the engine's sync audit).
  builtNote(t, s, ["history", note], mid, 724, {
    centred: true,
    wholeLines: false,
    width: noteWidth,
    alpha: q,
  });
  const keep = q * arrive(t, preserved),
    keepName = L("应当保留", "Should be preserved");
  force("should", mid - widest(keepName, NOTE) / 2 - 24, 786, 32, keep);
  nameText(keepName, mid, 786, { alpha: keep, size: NOTE, color: P.muted });
}
