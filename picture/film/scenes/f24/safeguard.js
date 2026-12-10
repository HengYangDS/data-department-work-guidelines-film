/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  builtNote,
  force,
  gearMark,
  later,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import {
  box,
  line,
  measure,
} from "../../drawing/strokes.js";
import {
  check,
  cross,
} from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { clamp } from "../../timing/easing.js";
import { voiceTime } from "../../timing/pauses.js";
import { ids } from "./stage.js";

export function safeguardStage(s, t, q) {
  if (q <= 0) return;
  const [safeguards, wait, trial, implementation, notDecide] = ids(s, [
      "safeguards",
      "wait",
      "trial-use",
      "implementation",
      "not-decide",
    ]),
    lead = q * arrive(t, safeguards);
  const name = L("必要的防护", "Necessary safeguards");
  force("must", 770, GUARD.y, 64, lead);
  tile(name, 960, GUARD.y, 320, lead, { edge: P.ink });
  const w = q * arrive(t, wait),
    incident = 1180,
    admission = 1340;
  line(520, GUARD.line, 1400, GUARD.line, { color: P.line, width: WEIGHT, alpha: w });
  line(incident, GUARD.line - 16, incident, GUARD.line + 16, {
    color: P.unknown,
    width: WEIGHT,
    alpha: w,
  });
  line(admission, GUARD.line - 16, admission, GUARD.line + 16, {
    color: P.authority,
    width: WEIGHT,
    alpha: w,
  });
  // From the safeguard's right end across and down to the incident's tick, the cross on the way down.
  link(1120, GUARD.y, incident, GUARD.line - 20, {
    route: "hv",
    width: WEIGHT,
    alpha: w,
    draw: { t, at: wait },
  });
  cross(incident, (GUARD.y + GUARD.line - 20) / 2 + 10, 22, {
    alpha: q * later(t, wait, 0.4),
    width: WEIGHT,
  });
  // What the cross refuses, beside it: the words name the waiting and hold no negation.
  nameText(
    L("等出了事或做法准入之后才加", "Wait for an incident or for practice admission"),
    incident - 34,
    L(476, 482),
    {
      align: "right",
      alpha: w,
      size: NOTE,
      color: P.muted,
    },
  );
  // Within existing authority, said after the refusal (the whole check of 9 December: the stage held still 3.7 s in
  // English and 3.8 s in Chinese while it was said): one muted name under the line, on its words.
  nameText(L("在现有权限内落实", "Within existing authority"), 960, GUARD.line + 34, {
    alpha: q * arrive(t, cue(s, "现有权限", "existing authority")),
    size: NOTE,
    color: P.muted,
  });
  // The trial: it chooses and verifies the implementation, not whether the obligation applies.
  const tr = q * arrive(t, trial),
    im = q * arrive(t, implementation),
    gx = L(640, 540);
  gearMark(gx, GUARD.row, 28, {
    alpha: tr,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(trial))) / 3) * (Math.PI / 2),
  });
  nameText(L("试行", "The trial"), gx, GUARD.row + 70, { alpha: tr });
  const nd = q * arrive(t, notDecide);
  if (L(true, false)) {
    link(gx + 46, GUARD.row, 840, GUARD.row, {
      width: WEIGHT,
      alpha: im,
      draw: { t, at: implementation },
    });
    tile("相称的实现方式", 1040, GUARD.row, 380, im, { edge: P.ink });
    nameText("不用来决定义务是否适用", 1040, GUARD.row + 72, {
      alpha: nd,
      size: NOTE,
      color: P.muted,
    });
  } else {
    // "not whether the obligation applies." is a whole English caption cue, so the English is one name over it and the
    // cue before, broken so that no line is a cue: "Chooses and verifies a proportionate implementation, not / whether
    // the obligation applies", each part joining on its own words, so the noun phrase stays whole on line 1 (the English
    // reading of 26 November, finding 7; reading-ch9.md finding 8). No cross is within reach.
    const parts = [
        "Chooses and verifies a proportionate implementation, ",
        "not ",
        "whether the obligation applies",
      ],
      wide = measure(parts[0] + parts[1], NOTE) + 2,
      left = gx + 150;
    link(gx + 46, GUARD.row, left - 8, GUARD.row, {
      width: WEIGHT,
      alpha: im,
      draw: { t, at: implementation },
    });
    box(left, GUARD.row - 48, wide + 48, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: tr,
      radius: 8,
    });
    builtNote(
      t,
      s,
      [
        ["trial-use", parts.slice(0, 1)],
        ["not-decide", parts.slice(1)],
      ],
      left + 24,
      GUARD.row,
      { valign: "middle", width: wide, alpha: q },
    );
  }
}

/* 24.11: a rule that has lost its subject, has no user, duplicates a source of truth or costs more than it returns
 * should be retired (evolve.md:44-45): the rule, a page; the four, each on its words, one row; on "should be retired"
 * the page steps back to the line colour, with the should bar. No cross: one of the four holds a negation. */
/* D-69: the rule stands over the middle and the four reasons under it as two rows of two, in the order said, either
 * side of one spine down from the rule, so the stage is balanced while they arrive; 「就应当废止」 under them. */
// In English the tiles are 360 px wide and their columns 380 px apart (second pass of 27 November), so "Duplicates a
// source of truth" stands on one line (304 px; no two-line break of it keeps the wrapping rule).

const GUARD = { y: 400, line: 540, row: 650 };
