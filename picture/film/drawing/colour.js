/* Colour arithmetic: contrast against the ground, tones as shares of the focus's ink, and blends. */

import { P } from "../palette.js";
import { clamp, mix } from "../timing/easing.js";

const groundLuminance = (() => {
  const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
})();
const rgbOf = (v) =>
  /^#[0-9a-f]{6}$/i.test(v ?? "") ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)) : null;
const GROUND = rgbOf(P.ground);
export function contrastOf(color, alpha) {
  const rgb = rgbOf(color);
  if (!rgb) return 1;
  const mixed = rgb.map((v, i) => alpha * v + (1 - alpha) * GROUND[i]);
  return (groundLuminance(mixed) + 0.05) / (groundLuminance(GROUND) + 0.05);
}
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
/* Blend two #rrggbb colours. */
export function blend(a, b, q) {
  const rgb = (v) => [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return (
    "#" +
    x
      .map((c, i) =>
        Math.round(mix(c, y[i], clamp(q)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
