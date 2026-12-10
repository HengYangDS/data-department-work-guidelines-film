/* Scene 13's first stage, the eight conditions, moved out of scene.js on 10 December 2026 when the declared formatter
 * took that file past the 500-line ceiling; the stage, its constants and its comment move here unchanged. */

import {
  PAGES,
  WEIGHT,
  arrive,
  arriveAt,
  documentMark,
  force,
  later,
  rails,
  tableMark,
  tile,
} from "../../case/objects.js";
import { SECOND } from "../../drawing/levels.js";
import { link } from "../../drawing/links.js";
import {
  box,
  line,
  measure,
  stroke,
  text,
} from "../../drawing/strokes.js";
import { check } from "../../drawing/symbols.js";
import {
  nameText,
  wholeOf,
} from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import {
  LABEL,
  P,
} from "../../palette.js";
import {
  L,
  en,
} from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import {
  mix,
  ramp,
} from "../../timing/easing.js";
import { thoughtEnd } from "../../timing/pauses.js";
import {
  ids,
  widest,
} from "./stage.js";

/* The eight conditions (13.1, data.md:82-93), a pointed list: the heading on its words, the must bar as "must hold"
 * is said, the eight in the guidelines' order, one every 0.35 s from the count; under them the data's way into a
 * lasting work system, through them. If any is unmet (13.2) the way steps back and the data takes its label, each of
 * the four words joining on its own. The two rails bracket the eight conditions alone: the narration states them
 * together as one set of rules (「原文列出的八项条件必须全部成立」), the one meaning two rails keep under D-69; they enter
 * with the set's name, 「八项条件」 / "all eight conditions", so they never stand unnamed (the second pass; they entered
 * with the stage before). The data, a tall table, stands from the thought's first word, its way and the lasting work
 * system joining on their own words in the same clause, as before (the second pass made the table taller and set the
 * stage lower, so its opening stands centred and covered, the engine's gates). */
const CONDITIONS = L(
  [
    "含义可解释",
    "来源可追溯",
    "时间可识别",
    "过程可复现",
    "质量可核验",
    "运行可观测",
    "负责人明确",
    "用途有边界",
  ],
  [
    "Meaning explainable",
    "Source traceable",
    "Time identifiable",
    "Process reproducible",
    "Quality verifiable",
    "Operation observable",
    "Owner identifiable",
    "Use bounded",
  ],
);
// One vertical budget: the data row alone (the opening) and the conditions over it (before the label) both stand within
// 50 px of y 510 (D-69 rule 3).
// The two rows of conditions stand 78 px apart, so their names keep the 48 px a rail's names keep (the detail audit).
const COND_X = [435, 785, 1135, 1485],
  COND_HEAD_Y = 252,
  COND_Y = [308, 386],
  COND_H = 52,
  RAILS = { top: 278, bottom: 416 },
  // The English data 60 px further right, so the lit picture does not lean left 2 s after the conditions are said (the
  // readers' measure, which decides: the films session, 26 November, 17:50).
  DATA = { left: L(520, 580), top: 428, w: 116, h: 218 },
  WAY_Y = 537,
  SYSTEM_X = 1260;
const LABELS = L(
  ["探索性的", "临时的", "限定用途的", "有待核验"],
  ["Exploratory", "Temporary", "Limited-use", "Awaiting verification"],
);
export function conditionsStage(s, t, q) {
  if (q <= 0) return;
  const [data, system, eight, hold, any] = ids(s, ["data", "system", "eight", "hold", "any"]),
    lead = q * arrive(t, data);
  const heading = L("八项条件", "All eight conditions"),
    head = q * arrive(t, eight);
  // The heading and its bar yield as 13.2 begins, with the page mark: the stage turns from "all eight hold" to the label
  // the data carries, and the twelve names 13.2 keeps (the eight tiles, the data, the lasting system, the tag, and its
  // own name on the tail's words) then stand under the engine's twelve without the heading (the geometry check of
  // 9 December read thirteen at 627 s).
  const yieldHead = 1 - ramp(t, arriveAt(any), 0.4);
  rails(240, 1680, RAILS.top, RAILS.bottom, head);
  force("must", 960 - widest(heading) / 2 - 24, COND_HEAD_Y, 32, q * arrive(t, hold) * yieldHead);
  nameText(heading, 960, COND_HEAD_Y, { alpha: head * yieldHead });
  // English, since the round-1 sheet, names no page aloud here: the data page, as 23.2 and 24.9 point to a page, a small
  // page and its name, in the heading's row after it. It points to where 13.1's eight conditions are listed and yields
  // as 13.2 begins, so the stage keeps to twelve names when the data's label joins it (thirteen with the page, the
  // engine's name load, 9 December).
  if (en) {
    const px = 960 + widest(heading) / 2 + 40,
      page = head * (1 - ramp(t, arriveAt(any), 0.4));
    documentMark(px, COND_HEAD_Y - 16, 24, 32, { alpha: page, rows: 2 });
    nameText(PAGES[2][1], px + 40, COND_HEAD_Y, { align: "left", alpha: page, size: NOTE });
  }
  // All eight stand before 「必须全部成立」 / "must hold" ends: they follow the heading at even steps (0.35 s at most),
  // each whole before the voice's clock starts to slow, 0.4 s before the thought's last word ends. At 0.35 s the sixth
  // to eighth waited through the pause into 13.2 in English, and the fifth to eighth in Chinese (the English reading of
  // the 85ea26e9 preview, finding 1). A condition the pause would still hold part-way waits whole through it (`later`).
  const step = Math.min(0.35, (thoughtEnd(eight) - 0.8 - arriveAt(eight)) / CONDITIONS.length);
  CONDITIONS.forEach((name, i) =>
    tile(
      name,
      COND_X[i % 4],
      COND_Y[Math.floor(i / 4)],
      330,
      q * later(t, eight, step * (i + 1), 0.4, { whole: true }),
      {
        set: "conditions",
        size: NOTE,
        h: COND_H,
      },
    ),
  );
  // The data's way into a lasting work system, through the conditions; it steps back as an unmet one is named.
  const held = mix(1, SECOND, ramp(t, arriveAt(any), 0.4)),
    dx = DATA.left + DATA.w / 2;
  // Narrower than a frame (120 by 100), so the table is a mark named under it, not an empty frame.
  tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: lead });
  nameText(L("数据", "Data"), dx, DATA.top + DATA.h + 28, { alpha: lead });
  link(DATA.left + DATA.w + 8, WAY_Y, SYSTEM_X - 198, WAY_Y, {
    width: WEIGHT,
    alpha: q * arrive(t, system) * held,
    draw: { t, at: system },
  });
  link(960, RAILS.bottom, 960, WAY_Y - 10, {
    width: WEIGHT,
    alpha: head,
    draw: { t, at: eight },
    end: false,
  });
  tile(
    L("长期使用的工作体系", "A lasting work system"),
    SYSTEM_X,
    WAY_Y,
    380,
    q * arrive(t, system) * held,
    { edge: P.ink, size: LABEL },
  );
  // The label the data then carries: one tag of four words, a label set whole in its parts, each joining as it is
  // said (as `builtLabel` sets a long phrase), with no mark between them.
  const [labelled, ...words] = ids(s, [
      "labelled",
      "exploratory",
      "temporary",
      "limited",
      "awaiting",
    ]),
    tag = q * arrive(t, labelled),
    gap = 30,
    whole = wholeOf(LABELS),
    width = LABELS.reduce((w, v) => w + measure(v, NOTE), 0) + gap * (LABELS.length - 1),
    left = DATA.left,
    tagTop = DATA.top + DATA.h + 68;
  link(dx, DATA.top + DATA.h + 56, dx, tagTop - 4, {
    width: WEIGHT,
    alpha: tag,
    draw: { t, at: labelled },
    end: false,
  });
  box(left - 20, tagTop, width + 40, 52, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: tag,
    radius: 6,
  });
  let x = left;
  LABELS.forEach((v, i) => {
    text(v, x, tagTop + 26, NOTE, {
      align: "left",
      alpha: q * arrive(t, words[i]),
      whole,
      set: "labels",
    });
    x += measure(v, NOTE) + gap;
  });
  // A limited use needs its own evidence and permission, said after the tag's four words (the English audit of
  // 9 December: the stage held still 3.9 s): one muted name under the tag, on its words.
  nameText(L("自己的证据和权限", "Its own evidence and permission"), DATA.left + 24, tagTop + 92, {
    align: "left",
    alpha: q * arrive(t, cue(s, "自己的证据", "its own evidence")),
    size: NOTE,
    color: P.muted,
  });
}

/* Permission before the use (13.3, its first sentence): a time line, the use's start a tick; production evidence
 * ready, a ruled record with its check, over the line just before the start; the permission for this use, a seal
 * standing on the line before the start with the must bar; deployment and feedback after the start, and the way from
 * them to another use refused. The record stands near the middle, so the line and the record balance while they
 * stand alone (D-69 rule 3). */
