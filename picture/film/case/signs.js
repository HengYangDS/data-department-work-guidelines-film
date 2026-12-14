/* The case's marks: the drawn things every chapter meets — the backtest, the people and the Agent, the marks of fact
 * and judgment, the icons, the pile and the film itself — at the case world's stroke weight. */

import { ctx } from "../canvas.js";
import { box, dot, fill, line, measure, path, stroke, text } from "../drawing/strokes.js";
import { nameText } from "../naming/names.js";
import { NOTE } from "../naming/terms.js";
import { P } from "../palette.js";
import { L } from "../timeline.js";
import { WEIGHT } from "./weight.js";

/* The backtest: a card that holds a rising result curve, so a result that looks strong is seen before it is questioned;
 * `on` turns the curve to the colour of the series it ran on. */
export function backtestCard(
  x,
  y,
  w,
  h,
  { alpha = 1, draw = null, name = 1, on = 0, dashed = 0, rise = h - 130 } = {},
) {
  // `dashed` turns the outline from solid to dashed, the film's own beat, crossfading so its gaps open.
  box(x, y, w, h, { fill: P.row, alpha, radius: 10 });
  box(x, y, w, h, {
    stroke: P.line,
    width: WEIGHT,
    alpha: alpha * (1 - dashed),
    radius: 10,
  });
  if (dashed > 0)
    box(x, y, w, h, {
      stroke: P.line,
      width: WEIGHT,
      alpha: alpha * dashed,
      radius: 10,
      dash: [10, 8],
    });
  if (name > 0) nameText(L("回测", "Backtest"), x + w / 2, y + 40, { alpha: alpha * name });
  const curve = [];
  for (let i = 0; i <= 40; i++) {
    const q = i / 40;
    curve.push([
      x + 30 + q * (w - 60),
      y + h - 34 - rise * (q ** 1.3 + 0.05 * Math.sin(q * 15) * (1 - q)),
    ]);
  }
  path(curve, { draw, color: P.ink, alpha: alpha * (1 - on), width: WEIGHT });
  if (on > 0) path(curve, { color: P.unknown, alpha: alpha * on, width: WEIGHT });
}

/* An Agent: the full film's diamond and hub, at the case world's stroke weight. */
export function agentMark(x, y, { alpha = 1, size = 1 } = {}) {
  stroke(
    () => {
      const r = 22 * size;
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.closePath();
    },
    { color: P.evidence, width: WEIGHT, alpha },
  );
  dot(x, y, 5 * size, { color: P.evidence, alpha });
}
/* A judgment: a balance, its beam over a post on a foot. With `tilt` (radians, positive down on the right) the beam
 * turns about the post's head and the pans hang from its ends: a position that new evidence moves. `size` scales its
 * drawing about (x, y), never its stroke. */
export function balanceMark(x, y, { alpha = 1, color = P.ink, tilt = 0, size = 1 } = {}) {
  const k = (v) => v * size;
  if (tilt) {
    const dx = k(34) * Math.cos(tilt),
      dy = k(34) * Math.sin(tilt),
      ends = [
        [x - dx, y - k(18) - dy],
        [x + dx, y - k(18) + dy],
      ];
    stroke(
      () => {
        ctx.moveTo(...ends[0]);
        ctx.lineTo(...ends[1]);
        ctx.moveTo(x, y - k(30));
        ctx.lineTo(x, y + k(24));
        ctx.moveTo(x - k(18), y + k(24));
        ctx.lineTo(x + k(18), y + k(24));
        for (const [ex, ey] of ends) {
          ctx.moveTo(ex - k(12), ey + k(20));
          ctx.lineTo(ex, ey);
          ctx.lineTo(ex + k(12), ey + k(20));
          ctx.closePath();
        }
      },
      { color, width: WEIGHT, alpha },
    );
    return;
  }
  stroke(
    () => {
      ctx.moveTo(x - k(34), y - k(18));
      ctx.lineTo(x + k(34), y - k(18));
      ctx.moveTo(x, y - k(30));
      ctx.lineTo(x, y + k(24));
      ctx.moveTo(x - k(18), y + k(24));
      ctx.lineTo(x + k(18), y + k(24));
      ctx.moveTo(x - k(46), y + k(2));
      ctx.lineTo(x - k(34), y - k(18));
      ctx.lineTo(x - k(22), y + k(2));
      ctx.closePath();
      ctx.moveTo(x + k(22), y + k(2));
      ctx.lineTo(x + k(34), y - k(18));
      ctx.lineTo(x + k(46), y + k(2));
      ctx.closePath();
    },
    { color, width: WEIGHT, alpha },
  );
}
/* An observed fact: a ring with its point. `size` scales it, never its stroke. */
export function factMark(x, y, { alpha = 1, size = 1 } = {}) {
  stroke(() => ctx.ellipse(x, y, 32 * size, 32 * size, 0, 0, Math.PI * 2), {
    color: P.evidence,
    width: WEIGHT,
    alpha,
  });
  dot(x, y, 10 * size, { color: P.evidence, alpha });
}

/* The mark of a beat the film adds to the guidelines' own case: one small dashed tag, the same word and place on every
 * object it qualifies, so an extension is told from the guidelines' text at a glance. A marker of the visual system,
 * like the Illustrative chip, set as a squared tag rather than a pill. The tag stands TAG_LIFT px above the place a
 * scene gives it, so that it keeps 10 px clear of the object it sits on (the English reading of chapters 6 to 11,
 * finding 3; the films session's option 1, 26 November). */
const TAG_LIFT = 12;
export function extensionTag(x, y, alpha, align = "right") {
  if (alpha < 0.015) return;
  y -= TAG_LIFT;
  const v = L("延伸", "Extension"),
    w = measure(v, NOTE) + 32,
    h = 44,
    left = align === "right" ? x - w : x;
  box(left, y - h / 2, w, h, { fill: P.ground, alpha, radius: 4 });
  box(left, y - h / 2, w, h, {
    stroke: P.line,
    width: WEIGHT,
    alpha,
    radius: 4,
    dash: [6, 5],
  });
  text(v, left + w / 2, y + 1, NOTE, {
    color: P.muted,
    alpha,
    align: "center",
    role: "marker",
  });
}

/* A record: a ruled page, its outline the work's ink and its rows what it observed. */
export function recordMark(x, y, w, h, { alpha = 1, rows = 3 } = {}) {
  box(x, y, w, h, {
    fill: P.row,
    stroke: P.ink,
    width: WEIGHT,
    alpha,
    radius: 6,
  });
  for (let i = 0; i < rows; i++) {
    const ry = y + h * (0.3 + (i * 0.5) / Math.max(1, rows));
    line(x + w * 0.18, ry, x + w * (i % 2 ? 0.6 : 0.82), ry, {
      color: P.evidence,
      width: WEIGHT,
      alpha,
    });
  }
}

/* The full film's icons, redrawn at the case world's stroke weight so that every line of a case mark is 4 px: a person,
 * a document (a folded page: a text, a file or a report), a table, a gear (an action) and a seal (an authorization). */
export function personMark(x, y, { color = P.ink, alpha = 1, size = 1, outline = false } = {}) {
  const r = 15 * size;
  // An acceptor is drawn in outline (design.md §2, row 3): its head a ring, not a disc.
  if (outline)
    stroke(() => ctx.ellipse(x, y - r * 1.15, r - WEIGHT / 2, r - WEIGHT / 2, 0, 0, Math.PI * 2), {
      color,
      alpha,
      width: WEIGHT,
    });
  else dot(x, y - r * 1.15, r, { color, alpha });
  stroke(() => ctx.arc(x, y + r * 1.9, r * 1.55, Math.PI * 1.08, Math.PI * 1.92), {
    color,
    alpha,
    width: Math.max(WEIGHT, 3 * size),
  });
}
export function documentMark(x, y, w, h, { alpha = 1, color = P.ink, rows = 3 } = {}) {
  const c = Math.min(22, w * 0.2),
    outline = () => {
      ctx.moveTo(x, y);
      ctx.lineTo(x + w - c, y);
      ctx.lineTo(x + w, y + c);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
    };
  fill(outline, { color: P.row, alpha });
  // A document at the engine's frame size (120 x 100, `seat-marks.mjs` FRAME) is a frame, and the seat check names a
  // frame only when it holds a mark inside it: drawn in the outline's path, the scene's one frame held nothing and
  // waited 1.97 s for its own name to be accepted (2026-12-14). Its written lines are their own shapes. A smaller
  // document is drawn as one stroke, since a separate line shape there would stand as a mark of its own before its name.
  const frame = w >= 120 && h >= 100,
    lines = () => {
      for (let i = 0; i < rows; i++) {
        const ry = y + h * (0.32 + (i * 0.5) / Math.max(1, rows));
        ctx.moveTo(x + w * 0.18, ry);
        ctx.lineTo(x + w * (i % 2 ? 0.6 : 0.8), ry);
      }
    };
  stroke(
    () => {
      outline();
      ctx.moveTo(x + w - c, y);
      ctx.lineTo(x + w - c, y + c);
      ctx.lineTo(x + w, y + c);
      if (!frame) lines();
    },
    { color, width: WEIGHT, alpha },
  );
  if (frame) stroke(lines, { color, width: WEIGHT, alpha });
}
export function tableMark(x, y, w, h, { alpha = 1, rows = 3, cols = 3 } = {}) {
  box(x, y, w, h, { fill: P.row, alpha, radius: 6 });
  stroke(
    () => {
      ctx.roundRect(x, y, w, h, 6);
      for (let r = 1; r < rows; r++) {
        ctx.moveTo(x, y + (h * r) / rows);
        ctx.lineTo(x + w, y + (h * r) / rows);
      }
      for (let k = 1; k < cols; k++) {
        ctx.moveTo(x + (w * k) / cols, y);
        ctx.lineTo(x + (w * k) / cols, y + h);
      }
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
}
/* A gear (an action), or with `xs` several gears in one row drawn as one stroke: steps that move together are one
 * mark, named once, not a set of members each waiting for its own name. */
export function gearMark(x, y, r, { alpha = 1, color = P.ink, turn = 0, xs = [x] } = {}) {
  stroke(
    () => {
      for (const cx of xs) {
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4 + Math.PI / 8 + turn;
          ctx.moveTo(cx + Math.cos(a) * r, y + Math.sin(a) * r);
          ctx.lineTo(cx + Math.cos(a) * r * 1.32, y + Math.sin(a) * r * 1.32);
        }
        ctx.moveTo(cx + r, y);
        ctx.ellipse(cx, y, r, r, 0, 0, Math.PI * 2);
        ctx.moveTo(cx + r * 0.34, y);
        ctx.ellipse(cx, y, r * 0.34, r * 0.34, 0, 0, Math.PI * 2);
      }
    },
    { color, width: WEIGHT, alpha, cap: "butt" },
  );
}
export function sealMark(x, y, r, { alpha = 1 } = {}) {
  stroke(
    () => {
      ctx.moveTo(x + r, y);
      ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
      ctx.moveTo(x + r * 0.6, y);
      ctx.ellipse(x, y, r * 0.6, r * 0.6, 0, 0, Math.PI * 2);
    },
    { color: P.authority, width: WEIGHT, alpha },
  );
}
/* An action stopped: the full film's stop sign, an octagon and its bar, in rust at the case world's 4 px. */
export function stopMark(x, y, r, { alpha = 1 } = {}) {
  stroke(
    () => {
      for (let i = 0; i < 8; i++) {
        const a = Math.PI / 8 + (i * Math.PI) / 4;
        const px = x + r * Math.cos(a),
          py = y + r * Math.sin(a);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.moveTo(x - r * 0.45, y);
      ctx.lineTo(x + r * 0.45, y);
    },
    { color: P.unknown, width: WEIGHT, alpha },
  );
}
/* Several things of one kind seen as one mark: a pile of pages, its outlines offset, drawn as one stroke, so the pile is
 * named once and no page waits for a name of its own (a vendor's past deliveries). */
export function pileMark(x, y, w, h, n, { alpha = 1, color = P.ink, step = 12 } = {}) {
  for (let k = n - 1; k >= 0; k--)
    box(x + k * step, y - k * step, w, h, { fill: P.row, alpha, radius: 4 });
  stroke(
    () => {
      for (let k = n - 1; k >= 0; k--) ctx.roundRect(x + k * step, y - k * step, w, h, 4);
    },
    { color, width: WEIGHT, alpha },
  );
}
/* An archive: a box with its lid, ink, one stroke. */
export function archiveMark(x, y, w, h, { alpha = 1 } = {}) {
  box(x, y, w, h, { fill: P.row, alpha, radius: 6 });
  stroke(
    () => {
      ctx.roundRect(x, y, w, h, 6);
      ctx.moveTo(x - 10, y + 26);
      ctx.lineTo(x + w + 10, y + 26);
      ctx.moveTo(x + w / 2 - 22, y + 56);
      ctx.lineTo(x + w / 2 + 22, y + 56);
    },
    { color: P.ink, width: WEIGHT, alpha },
  );
}
/* A chain of rings joined in one stroke: links that are one chain, named once. */
export function chainMark(xs, y, r, { alpha = 1, color = P.ink } = {}) {
  stroke(
    () => {
      xs.forEach((x, i) => {
        ctx.moveTo(x + r, y);
        ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
        if (i + 1 < xs.length) {
          ctx.moveTo(x + r, y);
          ctx.lineTo(xs[i + 1] - r, y);
        }
      });
    },
    { color, width: WEIGHT, alpha },
  );
}

/* The film itself: a small screen with its play mark, ink. */
export function filmMark(x, y, { alpha = 1 } = {}) {
  box(x - 32, y - 22, 64, 44, {
    fill: P.row,
    stroke: P.ink,
    width: WEIGHT,
    alpha,
    radius: 6,
  });
  fill(
    () => {
      ctx.moveTo(x - 8, y - 11);
      ctx.lineTo(x + 12, y);
      ctx.lineTo(x - 8, y + 11);
      ctx.closePath();
    },
    { color: P.ink, alpha },
  );
}
