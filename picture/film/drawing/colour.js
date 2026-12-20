/* Colour arithmetic: the library holds contrast against the ground and the blend; the film keeps the level at which a
 * colour reads a ratio, its luma and its tone as a share of the focus's ink. */

import { contrastOf } from "filmkit/drawing/colour.js";
import { P } from "../palette.js";

const rgbOf = (v) =>
  /^#[0-9a-f]{6}$/i.test(v ?? "") ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)) : null;
/* The level at which a colour reads `ratio` against the ground, rounded up to the hundredth so it never falls short. */
export function legibleAt(color, ratio) {
  let lo = 0,
    hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (contrastOf(color, m) >= ratio) hi = m;
    else lo = m;
  }
  return Math.ceil(hi * 100 - 1e-9) / 100;
}
/* A colour's luma: Rec. 709's weights on its encoded channels, the measure of the engine's lit rule and of the picture
 * standard's tones (filmkit 0.45.0, `picture/rules/ink.mjs`). */
export function luma(color) {
  const [r, g, b] = rgbOf(color);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/* A colour's tone as a share of the focus's: how far its luma rises over the ground's, against ink's. Ink drawn at this
 * level reads at the colour's own tone. */
export const toneShare = (color) => (luma(color) - luma(P.ground)) / (luma(P.ink) - luma(P.ground));
