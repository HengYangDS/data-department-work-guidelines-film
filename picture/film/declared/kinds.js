/* The film's marks for the declared chapter boundaries. Each kind states its intrinsic box given the text measurer
 * and the widest line it may take, and paints itself into the box the layout gave it through the film's own drawing
 * helpers, so the layout records and the picture are those of a hand-written scene. A frame (rails), the illustrative
 * chip and the vertical axis centre take no room: they stand in the flow with a zero box and draw from the placed
 * marks they name. */

import { defineKind } from "filmkit/layout/kinds.js";
import {
  along,
  box as drawBox,
  dot as drawDot,
  labelSize,
  line as drawLine,
  measure,
} from "filmkit/drawing/strokes.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../palette.js";
import { nameText, wholeOf, wrapName } from "../naming/names.js";
import { blockHeight, growTexts } from "../naming/parts.js";
import { builtNote, builtRule, refusedName } from "../case/text.js";
import { WEIGHT } from "../case/weight.js";
import {
  agentMark,
  balanceMark,
  backtestCard,
  documentMark,
  extensionTag,
  gearMark,
  personBox,
  personMark,
  recordMark,
  sealMark,
  stopMark,
} from "../case/signs.js";
import {
  force as drawForce,
  neededRing,
  rails as drawRails,
  rules as drawRules,
} from "../case/forms.js";
import { link as drawLink } from "../drawing/links.js";
import { check, cross } from "../drawing/symbols.js";
import { illustrative } from "../framing/chapters.js";

const alphaOf = (props, env) => (props.alpha ?? 1) * env.q;
const roomOf = (env) => env.frame.w - env.frame.margins.left - env.frame.margins.right;

/* A name or a note, one line or wrapped: the film's own names.js sets it, with its hanging closing mark, its wrapping
 * rule and its whole text. `align` places the block's edge or centre in the box it was given. */
defineKind("words", {
  measure(props, { measure, width }) {
    const size = props.size ?? LABEL,
      lines = wrapName(props.text ?? "", props.width ?? width, size);
    return {
      w: props.cell ?? Math.max(...lines.map((line) => measure(line, size))),
      h: blockHeight(lines.length, size),
    };
  },
  draw(props, box, env) {
    const align = props.align ?? "center",
      size = props.size ?? LABEL,
      x = box.x + (align === "right" ? box.w : align === "center" ? box.w / 2 : 0);
    nameText(props.text ?? "", x, box.y + box.h / 2, {
      width: props.width ?? roomOf(env),
      size,
      align,
      color: props.color ?? P.muted,
      alpha: alphaOf(props, env),
      set: props.set,
    });
  },
});

/* A phrase of the narration built in parts on its words: `builtNote`, or with `kind` ("must" or "should") the film's
 * `builtRule` with its force bar. `align` and `valign` say which edge or centre of the block the box's point holds;
 * a `centred` phrase centres each of its lines on the box's centre unless `align` says otherwise. */
export const partsOf = (spans) =>
  (typeof spans[0] === "string" ? [spans] : spans).flatMap(([, own]) => own);

defineKind("phrase", {
  measure(props, { measure, width }) {
    const size = props.size ?? NOTE,
      lines = growTexts(partsOf(props.spans), props.width ?? width, size),
      widest = Math.max(...lines.map((line) => measure(line.map(([, v]) => v).join(""), size)));
    return { w: props.cell ?? widest, h: blockHeight(lines.length, size) };
  },
  draw(props, box, env) {
    const size = props.size ?? NOTE,
      align = props.align ?? (props.rule || props.centred ? "center" : "left"),
      valign = props.valign ?? "top",
      x = box.x + (align === "center" ? box.w / 2 : align === "right" ? box.w : 0),
      y = box.y + (valign === "middle" ? box.h / 2 : valign === "bottom" ? box.h : 0),
      o = { width: props.width ?? Infinity, size, align, valign, alpha: alphaOf(props, env) };
    if (props.centred !== undefined) o.centred = props.centred;
    if (props.wholeLines !== undefined) o.wholeLines = props.wholeLines;
    if (props.color !== undefined) o.color = props.color;
    if (props.rule)
      builtRule(env.t, env.s, props.spans, x, y, { ...o, kind: props.rule, bar: props.bar });
    else builtNote(env.t, env.s, props.spans, x, y, o);
  },
});

/* A person: the film's person mark, anchored where it is drawn, its box the box of personBox. */
defineKind("person", {
  measure: (props) => {
    const b = personBox(props.size ?? 1);
    return { w: b.w, h: b.h };
  },
  draw(props, box, env) {
    const b = personBox(props.size ?? 1);
    personMark(box.x + b.ax, box.y + b.ay, {
      size: props.size ?? 1,
      color: props.color ?? P.ink,
      alpha: alphaOf(props, env),
    });
  },
});

defineKind("agent", {
  measure: (props) => {
    const r = 22 * (props.size ?? 1) + WEIGHT / 2;
    return { w: 2 * r, h: 2 * r };
  },
  draw: (props, box, env) =>
    agentMark(box.x + box.w / 2, box.y + box.h / 2, {
      size: props.size ?? 1,
      alpha: alphaOf(props, env),
    }),
});

/* A stop sign and a gear: round marks whose boxes hold their stroke and, for a gear, the teeth beyond its circle. */
defineKind("stop", {
  measure: (props) => {
    const r = (props.r ?? 22) + WEIGHT / 2;
    return { w: 2 * r, h: 2 * r };
  },
  draw: (props, box, env) =>
    stopMark(box.x + box.w / 2, box.y + box.h / 2, props.r ?? 22, { alpha: alphaOf(props, env) }),
});

/* A gear, or `n` gears one pitch apart (a stretch of steps that move together): `turn` turns them. */
defineKind("gears", {
  measure: (props) => {
    const r = props.r ?? 30,
      n = props.n ?? 1,
      half = r * 1.32 + WEIGHT / 2;
    return { w: (n - 1) * (props.pitch ?? 0) + 2 * half, h: 2 * half };
  },
  draw(props, box, env) {
    const r = props.r ?? 30,
      n = props.n ?? 1,
      pitch = props.pitch ?? 0,
      xs = [...Array(n)].map((_, i) => box.x + box.w / 2 + (i - (n - 1) / 2) * pitch);
    gearMark(0, box.y + box.h / 2, r, { xs, turn: props.turn ?? 0, alpha: alphaOf(props, env) });
  },
});

defineKind("ring", {
  measure: (props) => {
    const r = (props.r ?? 20) + WEIGHT / 2;
    return { w: 2 * r, h: 2 * r };
  },
  draw: (props, box, env) =>
    neededRing(box.x + box.w / 2, box.y + box.h / 2, {
      r: props.r ?? 20,
      alpha: alphaOf(props, env),
    }),
});

/* A document or a record: the page's size plus its outline's stroke; `rows` rules its lines. */
defineKind("document", {
  measure: (props) => ({ w: (props.w ?? 0) + WEIGHT, h: (props.h ?? 0) + WEIGHT }),
  draw: (props, box, env) =>
    documentMark(box.x + WEIGHT / 2, box.y + WEIGHT / 2, props.w ?? 0, props.h ?? 0, {
      rows: props.rows ?? 3,
      color: props.color ?? P.ink,
      alpha: alphaOf(props, env),
    }),
});

defineKind("record", {
  measure: (props) => ({ w: (props.w ?? 0) + WEIGHT, h: (props.h ?? 0) + WEIGHT }),
  draw: (props, box, env) =>
    recordMark(box.x + WEIGHT / 2, box.y + WEIGHT / 2, props.w ?? 0, props.h ?? 0, {
      rows: props.rows ?? 3,
      color: props.color ?? P.ink,
      alpha: alphaOf(props, env),
    }),
});

defineKind("seal", {
  measure: (props) => {
    const r = (props.r ?? 20) + WEIGHT / 2;
    return { w: 2 * r, h: 2 * r };
  },
  draw: (props, box, env) =>
    sealMark(box.x + box.w / 2, box.y + box.h / 2, props.r ?? 20, { alpha: alphaOf(props, env) }),
});

/* A judgment: the balance mark, its beam 92 px wide and its post from 30 px above the anchor to 24 below. */
defineKind("balance", {
  measure: () => ({ w: 92 + WEIGHT, h: 54 + WEIGHT }),
  draw: (props, box, env) =>
    balanceMark(box.x + box.w / 2, box.y + WEIGHT / 2 + 30, {
      alpha: alphaOf(props, env),
      color: props.color ?? P.ink,
    }),
});

/* The case's backtest card: a card `w` by `h` with its curve; `name`, `on`, `dashed` and `rise` as the film's card. */
defineKind("card", {
  measure: (props) => ({ w: props.w ?? 0, h: props.h ?? 0 }),
  draw: (props, box, env) => {
    const a = alphaOf(props, env);
    backtestCard(box.x, box.y, box.w, box.h, {
      alpha: a,
      name: props.name ?? 1,
      on: props.on ?? 0,
      dashed: props.dashed ?? 0,
      rise: props.rise,
    });
    if (props.illustrative) illustrative(a);
  },
});

/* The Extension tag: its box the tag, `align` its edge in the box. */
defineKind("tag", {
  measure: () => ({ w: measure("Extension", NOTE) + 32, h: 44 }),
  draw(props, box, env) {
    const align = props.align ?? "right",
      x = align === "right" ? box.x + box.w : box.x;
    // extensionTag lifts its anchor by 12 px and centres its 44 px tag on it.
    extensionTag(x, box.y + 34, alphaOf(props, env), align);
  },
});

/* The Illustrative chip: chrome at the frame's head band, taking no room in the layout. */
defineKind("chip", {
  measure: () => ({ w: 0, h: 0 }),
  draw: (props, box, env) => illustrative(alphaOf(props, env)),
});

/* A force bar: solid 8 px for must, hollow 10 px for should (`rule`), `h` tall; a `cell` gives it one width. */
defineKind("force", {
  measure: (props) => ({ w: props.cell ?? (props.rule === "should" ? 10 : 8), h: props.h ?? 44 }),
  draw: (props, box, env) =>
    drawForce(props.rule ?? "must", box.x, box.y + box.h / 2, box.h, alphaOf(props, env)),
});

/* A tick and a cross: their own square. */
defineKind("check", {
  measure: (props) => ({ w: props.s ?? 30, h: props.s ?? 30 }),
  draw: (props, box, env) =>
    check(box.x + box.w / 2, box.y + box.h / 2, props.s ?? 30, {
      color: props.color ?? P.evidence,
      alpha: alphaOf(props, env),
      width: WEIGHT,
    }),
});

defineKind("cross", {
  measure: (props) => ({ w: props.s ?? 24, h: props.s ?? 24 }),
  draw: (props, box, env) =>
    cross(box.x + box.w / 2, box.y + box.h / 2, props.s ?? 24, {
      alpha: alphaOf(props, env),
      width: WEIGHT,
    }),
});

/* Where a case meets a boundary: the small closed frame with its point, on the frame's right edge (ink) or past it
 * (rust, `past`). */
defineKind("casePoint", {
  measure: () => ({ w: 80, h: 60 }),
  draw(props, box, env) {
    const x = box.x + 40,
      y = box.y + 30,
      a = alphaOf(props, env);
    drawBox(box.x, box.y, 80, 60, { stroke: P.ink, width: WEIGHT, alpha: a });
    drawDot(x + (props.past ? 18 : 0), y, 9, { color: props.past ? P.unknown : P.ink, alpha: a });
  },
});

/* A level's tile (07): the outline in line, gold where the case is set, ink as the next thought names it again; `beat`
 * swells the gold outline once as the level is named again. `shell` arrives the box alone before the name does (the
 * standard level's tile stands with its reasons from the stage's opening, its name and gold on the word). */
defineKind("tile", {
  measure: () => ({ w: 320, h: 64 }),
  draw(props, box, env) {
    const a = alphaOf(props, env),
      shell = (props.shell ?? props.alpha ?? 1) * env.q,
      gold = props.gold ?? 0,
      ink = props.ink ?? 0;
    const edge = (stroke, width, alpha) =>
      drawBox(box.x, box.y, box.w, box.h, { stroke, width, alpha, radius: 8 });
    drawBox(box.x, box.y, box.w, box.h, { fill: P.row, alpha: shell, radius: 8 });
    // The grey outline stays under the ink and gold strokes: fading it as they rise dropped it under the ink audit's
    // firm line in one frame while the gold stroke it was trading with was already firm.
    edge(P.line, WEIGHT, shell);
    if (ink > 0) edge(P.ink, WEIGHT, a * ink);
    if (gold > 0) edge(P.authority, WEIGHT + 2.5 * (props.beat ?? 0), a * gold);
    nameText(props.text, box.x + box.w / 2, box.y + box.h / 2, {
      alpha: a,
      size: NOTE,
      set: "tiers",
    });
  },
});

/* A filled or outlined plate of a declared size (the refused call's tile): `w`, `h`, `fill`, `stroke`, `radius`. */
defineKind("plate", {
  measure: (props) => ({ w: props.w ?? 0, h: props.h ?? 0 }),
  draw: (props, box, env) =>
    drawBox(box.x, box.y, box.w, box.h, {
      fill: props.fill ?? null,
      stroke: props.stroke ?? null,
      width: props.width ?? WEIGHT,
      alpha: alphaOf(props, env),
      radius: props.radius ?? 8,
    }),
});

/* A space the layout holds and nothing paints: a stage's column stands lower on the frame when its opening part must
 * sit near the content centre while the full column stays centred (06.1's board, the frame audit's off_centre_vertical). */
defineKind("space", {
  measure: (props) => ({ w: 0, h: props.h ?? 0 }),
  draw() {},
});

/* The stage's frame: rails between the marks it names (`around`), standing `pad` beyond their bounding box, a tick on
 * the left rail at each of `ticks`, a divider at each of `inner` and `cross` a horizontal rule at its middle. */
defineKind("rails", {
  measure: () => ({ w: 0, h: 0 }),
  draw(props, box, env) {
    const boxes = props.around.map((id) => env.boxes[id]),
      pad = props.pad ?? {},
      left =
        props.w === undefined
          ? Math.min(...boxes.map((b) => b.x)) - (pad.x ?? 0)
          : env.frame.axis - props.w / 2,
      right =
        props.w === undefined
          ? Math.max(...boxes.map((b) => b.x + b.w)) + (pad.x ?? 0)
          : env.frame.axis + props.w / 2,
      top = Math.min(...boxes.map((b) => b.y)) - (pad.top ?? 0),
      bottom = Math.max(...boxes.map((b) => b.y + b.h)) + (pad.bottom ?? 0),
      a = alphaOf(props, env);
    drawRails(left, right, top, bottom, a, props.inner ?? [], { role: props.role ?? null });
    const line = { color: P.line, width: WEIGHT, alpha: a };
    if (props.rules?.length) {
      const ys = props.rules.map((id) => env.boxes[id].y);
      drawRules(left, right, ys, a);
    }
    for (const id of props.ticks ?? []) {
      const b = env.boxes[id];
      drawLine(left, b.y + b.h / 2, left + 12, b.y + b.h / 2, line);
    }
    if (props.cross) drawLine(left, (top + bottom) / 2, right, (top + bottom) / 2, line);
    for (const share of props.bars ?? []) {
      const y = top + (bottom - top) * share;
      drawLine(left + 20, y, right - 20, y, line);
    }
  },
});

/* A rule across the frame's axis at the height the layout gave it, `w` wide (the table rules that touch the rails). */
defineKind("divider", {
  measure: () => ({ w: 0, h: 0 }),
  draw: (props, box, env) =>
    drawLine(env.frame.axis - props.w / 2, box.y, env.frame.axis + props.w / 2, box.y, {
      color: P.line,
      width: WEIGHT,
      alpha: alphaOf(props, env),
    }),
});

/* The refused call on its plate: the film's refused name, its cross at its right end, centred in the plate. */
defineKind("refusedPlate", {
  measure: (props) => ({ w: props.w ?? 320, h: props.h ?? 64 }),
  draw(props, box, env) {
    const a = alphaOf(props, env);
    drawBox(box.x, box.y, box.w, box.h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8,
    });
    refusedName(props.text, box.x + box.w / 2, box.y + box.h / 2, { alpha: a, size: NOTE });
  },
});

/* A refused name on its own: the film's refused name, its cross beside the words, centred in the box. */
defineKind("refused", {
  measure(props, { measure, width }) {
    const size = props.size ?? NOTE,
      lines = wrapName(props.text, props.width ?? width, size);
    return {
      w:
        Math.max(...lines.map((line) => measure(line, size))) +
        16 +
        Math.min(26, labelSize(size) * 0.9),
      h: blockHeight(lines.length, size),
    };
  },
  draw: (props, box, env) =>
    refusedName(props.text, box.x + box.w / 2, box.y + box.h / 2, {
      alpha: alphaOf(props, env),
      size: props.size ?? NOTE,
    }),
});

/* A boxed name: a plate `w` by `h` with its name centred in it (the six boundaries' grid). */
defineKind("boxWord", {
  measure: (props) => ({ w: props.w ?? 260, h: props.h ?? 60 }),
  draw(props, box, env) {
    const a = alphaOf(props, env);
    drawBox(box.x, box.y, box.w, box.h, {
      fill: props.fill ?? P.row,
      stroke: props.stroke ?? P.line,
      width: WEIGHT,
      alpha: a,
      radius: props.radius ?? 8,
    });
    nameText(props.text, box.x + box.w / 2, box.y + box.h / 2, {
      alpha: a,
      size: props.size ?? NOTE,
      color: props.color ?? P.muted,
      set: props.set,
    });
  },
});

/* A note set in authored lines, each a list of parts: every line is built on its words as a phrase is, one line step
 * under the last, and all lines carry the note's whole text so the frame audit reads them as one label. */
defineKind("linedPhrase", {
  measure(props) {
    const size = props.size ?? NOTE,
      lines = props.lines.map((parts) => growTexts(parts, Infinity, size)),
      count = lines.reduce((n, line) => n + line.length, 0);
    return {
      w: props.cell ?? Math.max(...lines.map((line) => measure(line.join(""), size))),
      h: blockHeight(count, size),
    };
  },
  draw(props, box, env) {
    const size = props.size ?? NOTE,
      whole = wholeOf(props.lines.flat()),
      a = alphaOf(props, env),
      h1 = blockHeight(1, size),
      step = blockHeight(2, size) - h1;
    let y = box.y;
    for (const parts of props.lines) {
      const lines = growTexts(parts, Infinity, size);
      builtNote(
        env.t,
        env.s,
        [props.thought ?? props.id ?? "lined", parts],
        box.x + box.w / 2,
        y + (props.centred === false ? 0 : h1 / 2),
        {
          size,
          align: "center",
          valign: "middle",
          width: Infinity,
          centred: true,
          wholeLines: false,
          whole,
          alpha: a,
        },
      );
      y += step * lines.length;
    }
  },
});

/* A horizontal line across the marks it names (`around`), `pad` beyond their ends, broken for `gap` in the space
 * between the boxes of `break.left` and `break.right` (the stopped step set apart from the work that goes on). */
defineKind("track", {
  measure: () => ({ w: 0, h: 0 }),
  draw(props, box, env) {
    const boxes = props.around.map((id) => env.boxes[id]),
      pad = props.pad ?? 0,
      y = boxes[0].y + boxes[0].h / 2,
      x0 = Math.min(...boxes.map((b) => b.x)) - pad,
      x1 = Math.max(...boxes.map((b) => b.x + b.w)) + pad,
      a = alphaOf(props, env);
    if (props.break) {
      const left = env.boxes[props.break.left],
        right = env.boxes[props.break.right],
        g = props.break.gap ?? 0;
      drawLine(x0, y, left.x + left.w + g, y, { color: P.line, width: WEIGHT, alpha: a });
      drawLine(right.x - g, y, x1, y, { color: P.line, width: WEIGHT, alpha: a });
    } else drawLine(x0, y, x1, y, { color: P.line, width: WEIGHT, alpha: a });
    if (props.force) {
      const fw = props.force === "should" ? 10 : 8;
      drawForce(props.force, x0 - 8 - fw, y, props.forceH ?? 44, a);
    }
  },
});

/* A relation drawn by the film's link between two placed marks: its ends are points of the marks' boxes (their centres,
 * or the side named by `fromSide`/`toSide`, moved `fromGap`/`toGap` beyond it), and its route, flow and draw come from
 * the film's own link. */
const sideOf = (box, side) => {
  const cx = box.x + box.w / 2,
    cy = box.y + box.h / 2;
  if (side === "top") return { x: cx, y: box.y };
  if (side === "bottom") return { x: cx, y: box.y + box.h };
  if (side === "left") return { x: box.x, y: cy };
  if (side === "right") return { x: box.x + box.w, y: cy };
  return { x: cx, y: cy };
};
const outOf = (box, side, gap = 0) => {
  const point = sideOf(box, side);
  if (!gap) return point;
  if (side === "top") return { x: point.x, y: point.y - gap };
  if (side === "bottom") return { x: point.x, y: point.y + gap };
  if (side === "left") return { x: point.x - gap, y: point.y };
  if (side === "right") return { x: point.x + gap, y: point.y };
  return point;
};

defineKind("way", {
  measure: () => ({ w: 0, h: 0 }),
  draw(props, box, env) {
    const a = outOf(env.boxes[props.from], props.fromSide, props.fromGap),
      b = outOf(env.boxes[props.to], props.toSide, props.toGap);
    drawLink(a.x, a.y, b.x, b.y, {
      route: props.route ?? null,
      mid: props.mid ?? null,
      width: props.width ?? WEIGHT,
      alpha: alphaOf(props, env),
      draw: props.draw ?? null,
      flowing: props.flowing ?? null,
      flow: props.flow ?? null,
      end: props.end ?? true,
      color: props.color ?? P.line,
      lag: props.lag ?? 0,
      span: props.span ?? null,
    });
    if (props.cross) {
      // The cross on the way at `share` of its length, from the route's own corners.
      const kind =
          props.route ??
          (Math.abs(a.x - b.x) < 0.5 || Math.abs(a.y - b.y) < 0.5 ? "straight" : "vhv"),
        m = props.mid ?? (kind === "vhv" ? (a.y + b.y) / 2 : (a.x + b.x) / 2),
        p = [a.x, a.y],
        q = [b.x, b.y],
        corners = {
          straight: [p, q],
          vhv: [p, [a.x, m], [b.x, m], q],
          hvh: [p, [m, a.y], [m, b.y], q],
          vh: [p, [a.x, b.y], q],
          hv: [p, [b.x, a.y], q],
        }[kind],
        [px, py] = along(corners, props.cross.share).point;
      cross(px, py, props.cross.size ?? 24, { alpha: alphaOf(props, env), width: WEIGHT });
    }
  },
});
