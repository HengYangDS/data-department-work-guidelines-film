/* The case's forms: force bars, counts, rails, boards, tiles and the map of the pages, each an open or solid form
 * that names what it holds. */

import { ctx, layout } from "../canvas.js";
import {
  box,
  dot,
  labelSize,
  line,
  measure,
  stroke,
} from "filmkit/drawing/strokes.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { LEADING, nameText, wrapName } from "../naming/names.js";
import { LABEL, P } from "../palette.js";
import { L } from "filmkit/timeline.js";
import { clamp } from "filmkit/timing/easing.js";
import { WEIGHT } from "./weight.js";
import { factMark, personMark } from "./signs.js";
import { refusedName } from "./text.js";

/* A count shown as pips beside a list's heading: the viewer sees how many items the list holds before they are said,
 * and each pip fills as its item arrives. */
export function pips(
  x,
  y,
  count,
  filled,
  { alpha = 1, color = P.ink, pitch = 34, r = 9 } = {},
) {
  const left = x - ((count - 1) * pitch) / 2;
  for (let i = 0; i < count; i++) {
    const q = clamp(filled[i] ?? 0);
    dot(left + i * pitch, y, r, { color, alpha, hollow: true, width: WEIGHT });
    if (q > 0) dot(left + i * pitch, y, r * q, { color, alpha });
  }
}
/* The force of a rule, in the guidelines' three words: a solid bar for must, a hollow one for should, none for may. */
export function force(kind, x, y, h, alpha) {
  if (kind === "must")
    box(x, y - h / 2, 8, h, { fill: P.authority, alpha, radius: 2 });
  if (kind === "should")
    box(x, y - h / 2, 10, h, {
      stroke: P.authority,
      width: WEIGHT,
      alpha,
      radius: 2,
    });
}
/* The height of a force bar beside a rule set as one row of a list: an em, 0.3 em more for each line after the first
 * (`further`, which grows by fractions while a built rule's lines join) and 8 px, so the rules of one list share one
 * bar form whatever their lines. `ruleRow`, 03's rules and `builtRule` with `bar: "row"` read it. */
export const rowBar = (size, further) =>
  labelSize(size) * (1 + 0.3 * further) + 8;
/* The map of the eight pages, in the guidelines' order. The English names are the pages' own titles; the Chinese names
 * of the charter, data and growth pages are the film's proposal (picture-words-ch1.md): the approved narration does
 * not name them. */
export const PAGES = [
  ["总纲", "Charter"],
  ["分析与决定", "Analysis and Decisions"],
  ["数据质量与采用", "Data Quality and Adoption"],
  ["执行与交付", "Execution and Delivery"],
  ["沟通", "Communication"],
  ["人与人工智能的协作", "Human–AI Collaboration"],
  ["实践与演进", "Practice and Evolution"],
  ["职级、评定等级与成长", "Grades, Tiers, and Growth"],
];
/* Tiles wide enough that every English page name stands on one line at the note size. */
const TILE = { w: 384, h: 96, gapX: 20, gapY: 22 };
export const tileAt = (i, cy) => ({
  x: 960 + ((i % 4) - 2) * (TILE.w + TILE.gapX) + TILE.gapX / 2,
  y: cy - TILE.h - TILE.gapY / 2 + Math.floor(i / 4) * (TILE.h + TILE.gapY),
  ...TILE,
});
/* Each tile holds its page's name, so no tile stands unnamed; `lit` picks out the page a chapter opens, and `inked`
 * raises each tile's outline to ink, one tile after another. `shown` names the tiles drawn in this frame (all when
 * null), so a scene that holds at most three page names a frame shows the map a wave at a time. */
export function pageMap(
  cy,
  { alpha = 1, lit = -1, lift = 0, inked = [], shown = null } = {},
) {
  PAGES.forEach(([zh, english], i) => {
    const tile = tileAt(i, cy),
      ink = clamp(inked[i] ?? 0);
    if (alpha <= 0 || (shown && !shown.includes(i))) return;
    box(tile.x, tile.y, tile.w, tile.h, { fill: P.row, alpha, radius: 10 });
    const edge = (color, a) =>
      box(tile.x, tile.y, tile.w, tile.h, {
        stroke: color,
        width: WEIGHT,
        alpha: a,
        radius: 10,
      });
    if (i === lit) {
      edge(P.line, alpha * (1 - lift));
      edge(P.authority, alpha * lift);
    } else {
      edge(P.line, alpha * (1 - ink));
      edge(P.ink, alpha * ink);
    }
    nameText(L(zh, english), tile.x + tile.w / 2, tile.y + tile.h / 2, {
      alpha,
      size: NOTE,
    });
  });
}
/* A set of ranks or rules the guidelines state together: two open rails, one stroke, standing from the set's first
 * member so that the set has its full extent before its members arrive. Its box holds the members' names. `inner`
 * adds the dividers of a set stated as columns, in the same stroke.
 *
 * `role: "frame"` declares the stroke a frame drawn only to frame a stage (design.md §14, rule 3 as corrected at about
 * 20:35): it paints exactly as before, and the frame publishes it in the layout's draws as { kind: "frame", scene,
 * lines } (each line's two end points in canvas coordinates, before the camera, which holds still for the fused film),
 * so a balance measure takes the box without it and the mass with it. No scene passes the role yet (rule 2 retires
 * the stage frames when the chapters are recomposed); the engine's readers of draws read only entries with a share. */
export function rails(
  left,
  right,
  top,
  bottom,
  alpha,
  inner = [],
  { role = null } = {},
) {
  const xs = [left, ...inner, right];
  stroke(
    () => {
      for (const x of xs) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  if (role === "frame" && alpha >= 0.01)
    layout.draws?.push({
      kind: "frame",
      scene: layout.scene,
      alpha,
      lines: xs.map((x) => [
        [x, top],
        [x, bottom],
      ]),
    });
}
/* The rules between the rows of a table between rails: one stroke of the line colour touching the rails at both
 * ends, at full ink from the table's opening word, as the hand-written 07.3 drew them: one mark, named with the
 * rails by the table's heading, and a lit span that keeps the frame's weight balanced while its first row builds at
 * the left. */
export function rules(left, right, ys, alpha) {
  stroke(
    () => {
      for (const y of ys) {
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha },
  );
}
/* A value or answer the work needs and does not hold: a dashed open blue ring (design.md §1, dashes). */
export function neededRing(x, y, { alpha = 1, r = 20 } = {}) {
  stroke(() => ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2), {
    color: P.evidence,
    width: WEIGHT,
    alpha,
    dash: [8, 7],
  });
}
/* A risk level's tile: the size every level's tile takes where a level is shown as one object. */
export const TIER = { w: 320, h: 64 };
/* The two kinds of authority as two columns that never merge: authority to act (gold: who may decide) and authority
 * about facts (blue: what can establish a fact), a divider between them. Each column stacks its kind's name on the
 * names' row (cy - 64), the question that name answers on the next line, and that question's mark one name gap under
 * the question, so the name heads its question and never labels the mark: with the person's mark straight under it,
 * authority to act read as a person, which its contract rules out (EN-13, round 0, 8 December). `o` holds each part's
 * ink; `o.dividerTop` ends the divider at the top (cy - 80 by default), and the divider ends at the bottom with the
 * columns' lowest ink; `o.xs` the two columns' x (COLUMN_X by default). Returns the person's mark's place. */
export const COLUMN_X = [620, 1300];
/* A person's mark of size s reaches 2.15 x 15s above its point (its head, `personMark`); the fact's mark is a ring of
 * radius 32 drawn WEIGHT wide. */
const PERSON = 1.2,
  PERSON_RISE = 2.15 * 15 * PERSON,
  PERSON_DROP = 15 * PERSON * (1.9 - 1.55 * Math.sin(0.08 * Math.PI)),
  FACT_R = 32 + WEIGHT / 2;
export function authorityColumns(cy, o) {
  const [act, facts] = o.xs ?? COLUMN_X,
    head = cy - 64,
    asked = head + labelSize(LABEL) * LEADING;
  nameText(L("行动依据", "Authority to act"), act, head, {
    color: P.authority,
    alpha: o.act ?? 0,
  });
  const who = nameText(L("谁可以决定", "Who may decide"), act, asked, {
    alpha: o.who ?? 0,
  });
  nameText(L("事实依据", "Authority about facts"), facts, head, {
    color: P.evidence,
    alpha: o.facts ?? 0,
  });
  // 「什么能够确立事实。」 is a whole Chinese caption cue, so the label keeps the question without its first word.
  const what = nameText(
    L("能够确立事实", "What can establish a fact"),
    facts,
    asked,
    {
      alpha: o.what ?? 0,
    },
  );
  const person = { x: act, y: who.bottom + NAME_GAP + PERSON_RISE },
    factY = what.bottom + NAME_GAP + FACT_R;
  personMark(person.x, person.y, {
    color: P.authority,
    alpha: o.who ?? 0,
    size: PERSON,
  });
  factMark(facts, factY, { alpha: o.what ?? 0 });
  line(
    960,
    o.dividerTop ?? cy - 80,
    960,
    Math.max(person.y + PERSON_DROP, factY + FACT_R),
    {
      color: P.line,
      width: WEIGHT,
      alpha: o.divider ?? 0,
    },
  );
  return person;
}
/* One row of a rule set: its force bar or its refusal, and its words, centred on x, or starting on it (`align` left),
 * so the rows of one set can share one guide for their bars. `width` wraps a phrase that is not set in authored
 * lines, so the bar stands at the block's left edge. */
export function ruleRow(
  v,
  x,
  y,
  alpha,
  { kind = "must", size = NOTE, align = "center", width = Infinity } = {},
) {
  if (kind === "refused") return refusedName(v, x, y, { alpha, size });
  const lines =
      Array.isArray(v) || width === Infinity
        ? Array.isArray(v)
          ? v
          : [v]
        : wrapName(v, width, size),
    w = Math.max(...lines.map((line) => measure(line, size))),
    left = align === "left" ? x : x - w / 2;
  if (kind === "must" || kind === "should")
    force(
      kind,
      left - 24,
      y,
      rowBar(size, lines.length - 1),
      Array.isArray(alpha) ? alpha[0] : alpha,
    );
  return nameText(lines, x, y, { alpha, size, align });
}

/* A named tile: a small card (under 60,000 px², so it is not read as a form to fill) holding one name at its centre,
 * its outline in the line colour or in the colour its meaning takes (gold for a decision, ink for the work's own
 * object); `dashed` turns the outline to the film's own beat (an extension), crossfading as `backtestCard` does. */
export function tile(
  v,
  cx,
  cy,
  w,
  alpha,
  {
    edge = P.line,
    h = 64,
    size = NOTE,
    dashed = 0,
    color = P.ink,
    set = null,
  } = {},
) {
  if (alpha <= 0) return;
  const x = cx - w / 2,
    y = cy - h / 2;
  box(x, y, w, h, { fill: P.row, alpha, radius: 8 });
  box(x, y, w, h, {
    stroke: edge,
    width: WEIGHT,
    alpha: alpha * (1 - dashed),
    radius: 8,
  });
  if (dashed > 0)
    box(x, y, w, h, {
      stroke: edge,
      width: WEIGHT,
      alpha: alpha * dashed,
      radius: 8,
      dash: [10, 8],
    });
  nameText(v, cx, cy, { alpha, size, color, set });
}
/* The delegation card (design.md §2, row 6): the four parts a delegation of standard or high-risk work states, in the
 * guidelines' order (purpose and scope, deliverable, constraints and permissions, verification and handoff), as one
 * open board: two rails and the three dividers between its parts, one stroke, so it is not read as a form to fill
 * while its parts are written in (design-ch5: a closed frame this size is a container the frame audit wants filled).
 * The fourth part holds the stop conditions behind a rust strip. Returns each part's top and bottom. */
export function delegationCard(
  left,
  right,
  top,
  bottom,
  alpha,
  { strip = alpha } = {},
) {
  const h = (bottom - top) / 4,
    parts = openBoard(
      left,
      right,
      top,
      bottom,
      alpha,
      [1, 2, 3].map((k) => top + k * h),
    );
  const [s0, s1] = parts[3];
  box(left + 18, s0 + 16, 8, s1 - s0 - 32, {
    fill: P.unknown,
    alpha: strip,
    radius: 2,
  });
  return parts;
}
/* A text whose parts the guidelines state together, as one open board: two rails and the dividers between its parts
 * (at `cuts`, top to bottom), one stroke, so it is not read as a form to fill while its parts are written in. The
 * delegation card is one (four equal parts); the escalation and the important update are others. Returns each part's
 * top and bottom. */
export function openBoard(left, right, top, bottom, alpha, cuts) {
  const edges = [top, ...cuts, bottom],
    parts = edges.slice(0, -1).map((y, k) => [y, edges[k + 1]]);
  stroke(
    () => {
      for (const x of [left, right]) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
      for (const y of cuts) {
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  return parts;
}
