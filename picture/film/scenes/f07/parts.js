/* Scene 07's drawn parts: the weights' rows, the three levels' table, the tier tiles, the case card, the six
 * boundaries' grid and the checkpoints' rail. Shared by the scene's shots. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  backtestCard,
  extensionTag,
  force,
  rails,
} from "../../case/objects.js";
import { box, fill, stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word } from "../../wording.js";
import { at, partTimes } from "../../timing/anchors.js";

export const ats = (s, names) => names.map((v) => at(s, v));
export const alpha = (t, a) => arrive(t, a, 0.4);

/* S0: the three weights, one row per sub-shot. */
export const WEIGHT_Y = [400, 520, 640],
  WEIGHT_X = L(650, 530),
  NOTE_X = L(960, 885);
export function weightBack(t, g) {
  rails(440, 1480, 340, 700, g);
  stroke(
    () => {
      for (const y of [460, 580]) {
        ctx.moveTo(460, y);
        ctx.lineTo(1460, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: g },
  );
}

/* S2–S4: the three levels' table. */
export const LEVEL_TOP = [290, 476, 662],
  LEVEL_H = 176,
  LAST_H = 196,
  LEVEL_RAILS = L([300, 1620], [270, 1650]),
  NAME_X = LEVEL_RAILS[0] + 40,
  WHAT_X = L(600, 465),
  MUST_X = 1120,
  NOTE_W = 440,
  noteW = (kind) =>
    en
      ? { what: MUST_X - 50 - WHAT_X, must: LEVEL_RAILS[1] - 10 - MUST_X }[kind]
      : NOTE_W,
  mid = (i) => LEVEL_TOP[i] + (i === 2 ? LAST_H : LEVEL_H) / 2;
export function levels(t, g) {
  rails(LEVEL_RAILS[0], LEVEL_RAILS[1], 270, 860, g);
  stroke(
    () => {
      for (const y of [LEVEL_TOP[1] - 10, LEVEL_TOP[2] - 10]) {
        ctx.moveTo(LEVEL_RAILS[0], y);
        ctx.lineTo(LEVEL_RAILS[1], y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: g },
  );
}
export function levelName(t, g, i, name, when, color = P.muted, set = null) {
  nameText(name, NAME_X, mid(i), {
    align: "left",
    alpha: g * alpha(t, when),
    color,
    set,
  });
}
export function levelNote(t, s, g, kind, i, text, id, width = noteW(kind)) {
  const lines = Array.isArray(text) ? text : wrapName(text, width, NOTE),
    a = partTimes(s, id, lines).map((v) => g * arrive(t, v));
  if (kind === "must") force("must", MUST_X - 24, mid(i), 44, a[0]);
  nameText(text, kind === "must" ? MUST_X : WHAT_X, mid(i), {
    align: "left",
    width,
    color: P.muted,
    size: NOTE,
    alpha: a,
  });
}

/* S9–S10: the case's levels, the six boundaries and the four checkpoints. */
export const TIER = { w: 300, h: 84 },
  STD = { x: L(1150, 1140), y: 336 },
  HIGH = { x: L(1150, 1140), y: 772 },
  CASE_X = L(600, 625),
  CASE_W = L(300, 220),
  WAY_MID = L(960, 847),
  NOT_HIGH = L({ x: 976, align: "left" }, { x: 877, align: "left" });
export function tierTile(name, c, a, gold, ink) {
  const x = c.x - TIER.w / 2,
    y = c.y - TIER.h / 2;
  box(x, y, TIER.w, TIER.h, { fill: P.row, alpha: a, radius: 8 });
  for (const [color, share] of [
    [P.line, 1 - gold - ink],
    [P.ink, ink],
    [P.authority, gold],
  ])
    if (share > 0)
      box(x, y, TIER.w, TIER.h, {
        stroke: color,
        width: WEIGHT,
        alpha: a * Math.max(0, share),
        radius: 8,
      });
  nameText(name, c.x, c.y, { alpha: a, size: NOTE });
}
export function caseCard(t, g) {
  backtestCard(CASE_X, 440, CASE_W, 140, {
    alpha: g,
    name: 0,
    on: 0,
    dashed: 1,
    rise: 70,
  });
  extensionTag(CASE_X + CASE_W, 414, g);
  illustrative(g);
}
export const SIX_AT = [...Array(6)].map((_, i) => [
    660 + (i % 3) * 300,
    410 + Math.floor(i / 3) * 76,
  ]),
  SIX_NAMES = [
    word("scenes.f04.scene.04"),
    word("scenes.f04.scene.05"),
    word("scenes.f04.scene.03"),
    word("scenes.f01.scene.20"),
    word("scenes.f01.scene.22"),
    word("scenes.f01.scene.21"),
  ],
  POINT_X = L([580, 860, 1140, 1420], [408, 838, 1268, 1698]);
export function sixGrid(t, g, names = {}) {
  SIX_NAMES.forEach((name, i) => {
    if (names[i] == null) return;
    const [x, y] = SIX_AT[i],
      a = g * alpha(t, names[i]);
    box(x - 130, y - 30, 260, 60, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8,
    });
    nameText(name, x, y, { alpha: a, size: NOTE, set: "six" });
  });
}
/* `dot` is the newest checkpoint's own arrival: a sub-shot cut that keeps the stage must not bring it in at full ink. */
export function railPoints(t, a, reach, dot = a) {
  stroke(
    () => {
      ctx.moveTo(POINT_X[0] - 60, 620);
      ctx.lineTo(POINT_X[3] + 60, 620);
    },
    { color: P.line, width: WEIGHT, alpha: a },
  );
  force("must", POINT_X[0] - 76, 620, 44, a);
  fill(() => ctx.arc(POINT_X[reach - 1], 620, 13, 0, Math.PI * 2), { color: P.ink, alpha: dot });
}
