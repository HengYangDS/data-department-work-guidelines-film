/* The camera: each scene's one slow move, and where a point of the previous scene stands in the next. */

import { ctx } from "../canvas.js";
import { scenes } from "../scenes/registry.js";
import { film } from "../timeline.js";
import { clamp, ease, mix } from "../timing/easing.js";
import { voiceTime } from "../timing/pauses.js";

/* Film-level framing: a flat ground with no radial darkening or glow. The fused film's picture holds still (design.md
 * §14, D-69, the owner, 25 November 2026 19:41: 「照建议改」): no segment of it has a camera move, so a stage is composed
 * on the fixed canvas and nothing moves it after its cut. The full film's moves are kept as they were, by name, for a
 * composition that is not the fused film's; every fused segment, 01 to 29, is in FUSED_STILL and takes none of them. */
const CAMERA = {
  push: ["01", "03", "05", "07", "13", "17", "21", "24", "27", "29"],
  reveal: ["02", "04", "09", "12", "14", "18", "22", "26", "28"],
  drift: ["10", "11", "15", "16", "19", "20", "23", "25", "30"],
};
const FUSED_STILL = new Set(Array.from({ length: 29 }, (_, i) => String(i + 1).padStart(2, "0")));
const STILL = Object.freeze({ k: 1, ox: 960, oy: 500, ax: 960, ay: 500 });
/* A scene's camera at time t, as screen = origin + k × (point − anchor): k = 1 and no offset for every fused segment. */
export function cameraOf(s, t, amount = scenes[s.id]?.push ?? 0.02) {
  if (FUSED_STILL.has(s.id)) return { ...STILL };
  const cx = film.segments.indexOf(s) % 2 ? 840 : 1080,
    cy = 500;
  const from = voiceTime(s.start),
    q = ease(clamp((voiceTime(t) - from) / Math.max(1, voiceTime(s.end) - from)));
  if (CAMERA.drift.includes(s.id))
    return { k: 1 + amount * 0.5, ox: 960 + mix(-12, 12, q), oy: cy, ax: 960, ay: cy };
  const k = CAMERA.reveal.includes(s.id)
    ? 1 + amount * (1 - q)
    : CAMERA.push.includes(s.id)
      ? 1 + amount * q
      : 1;
  return { k, ox: cx, oy: cy, ax: cx, ay: cy };
}
export function push(s, t) {
  const c = cameraOf(s, t);
  ctx.translate(c.ox, c.oy);
  ctx.scale(c.k, c.k);
  ctx.translate(-c.ax, -c.ay);
}
/* Where a point drawn by the previous scene appears in this scene's coordinates, and the scale between them, so an
 * object that continues across a cut starts exactly where it was shown. */
export function across(s, t, x, y) {
  const a = cameraOf(film.segments[film.segments.indexOf(s) - 1], t),
    b = cameraOf(s, t);
  const sx = a.ox + a.k * (x - a.ax),
    sy = a.oy + a.k * (y - a.ay);
  return [b.ax + (sx - b.ox) / b.k, b.ay + (sy - b.oy) / b.k, a.k / b.k];
}
