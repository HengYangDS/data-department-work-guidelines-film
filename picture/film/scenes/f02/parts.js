/* Scene 02's drawn parts: the failure card, the nine-function grid, the loop of six moves and the map of the pages.
 * Shared by the scene's shots, which cut them in and out on the narration's words. */

import { ctx } from "../../canvas.js";
import {
  PAGES,
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  tileAt,
} from "../../case/objects.js";
import { box, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";

/* A failure card: the failing thing named on its word, what goes wrong under it on the next. Under 60,000 px², the
 * frame audit's size for a container whose contents must fill it; the card holds a name and its note. The note takes
 * one arrival time for its whole, or one per line, so a line spoken later joins on its own words. The card arrives
 * with its name, so its box never stands before the words it holds; `x` and `y` place it, `color` sets its name's ink,
 * and `set` names the list its name belongs to (the note is the card's second line, not a list item: a set holding both
 * would mix cases and stand a two-baseline rail under the review's 48 px). */
const CARD = { w: 520, h: 115, cx: 960, cy: 500 };
export function card(
  t,
  alpha,
  name,
  nameAt,
  note,
  noteAt,
  { x = CARD.cx, y = CARD.cy, color = P.ink, set = null } = {},
) {
  const { w, h } = CARD,
    lines = Array.isArray(note) ? note : [note],
    ats = Array.isArray(noteAt) ? noteAt : lines.map(() => noteAt),
    named = alpha * arrive(t, nameAt);
  box(x - w / 2, y - h / 2, w, h, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: named,
  });
  nameText(name, x, y - 34, {
    alpha: named,
    size: LABEL,
    color,
    set,
  });
  nameText(lines, x, y - 8, {
    alpha: lines.map((_, k) => alpha * arrive(t, ats[k])),
    width: w - 40,
    size: NOTE,
    color: P.muted,
    valign: "top",
  });
}

/* The nine functions: six columns along the value chain, three bands across them. */
export const SIX = [
  L("信息采集", "Information acquisition"),
  L("开发生产", "Development and production"),
  L("分析建模", "Analysis and modeling"),
  L("数据科学", "Data science"),
  L("平台工程", "Platform engineering"),
  L("基础设施", "Infrastructure"),
];
export const THREE = [
  L("范式研究", "Paradigm research"),
  L("产品治理", "Product governance"),
  L("运营交付", "Operations and delivery"),
];
export const GRID = {
    left: L(240, 100),
    right: L(1680, 1820),
    top: 360,
    names: 414,
    base: 470,
    bandTop: 484,
    band: 50,
    pitch: 60,
    bottom: 650,
  },
  PITCH = (GRID.right - GRID.left) / 6,
  // English's two long names stand at 18 px so each stays inside its own 300 px column.
  SIX_SIZE = en ? 18 : NOTE;
// The six columns are named in two waves of three; all six stand together to the sentence's cut.
const COLUMN_MID = L(80.3, 74.0);
export const colAt = (k, six) =>
  arriveAt(k < 3 ? six : COLUMN_MID) + 0.15 + 0.25 * (k % 3);

export function columns(alpha, from = 0, to = 6) {
  // One stroke per column: as one stroke the wave-two grid shifted 720 px from the wave-one grid at the cut
  // (round-7 engine: a stroke jump as one mark).
  for (let k = from; k <= to; k++)
    stroke(
      () => {
        ctx.moveTo(GRID.left + k * PITCH, GRID.top);
        ctx.lineTo(GRID.left + k * PITCH, k % 6 ? GRID.base - 10 : GRID.bottom);
      },
      { color: P.line, width: WEIGHT, alpha },
    );
}
export function bands(alpha, wide, named, t, three, { set = null, nameColor = () => P.muted } = {}) {
  THREE.forEach((name, k) => {
    const y = GRID.bandTop + k * GRID.pitch,
      a = named
        ? alpha * ramp(t, arriveAt(three) + 0.15 + 0.25 * k, 0.4)
        : alpha;
    // The band arrives with its name, so its box never stands before the words it holds.
    box(GRID.left, y, GRID.right - GRID.left, GRID.band, {
      fill: P.row,
      alpha: a,
      radius: 6,
    });
    for (const [color, share] of [
      [P.line, 1 - wide],
      [P.ink, wide],
    ])
      if (share > 0)
        box(GRID.left, y, GRID.right - GRID.left, GRID.band, {
          stroke: color,
          width: WEIGHT,
          alpha: a * share,
          radius: 6,
        });
    if (named)
      nameText(name, 960, y + GRID.band / 2, {
        alpha: a,
        size: NOTE,
        color: nameColor(k),
        set,
      });
  });
}

/* The work's six moves: six open arcs, the backtest at the loop's centre. */
export const MOVES = [
  ["frame", L("界定", "Framing")],
  ["analyse", L("分析", "Analysis")],
  ["decide", L("决定", "Decision")],
  ["execute", L("执行", "Execution")],
  ["verify", L("核验", "Verification")],
  ["learn", L("学习", "Learning")],
];
export const RING = { x: 960, y: 500, r: 240 },
  angle = (i) => -Math.PI / 2 + (i * Math.PI) / 3;
export function ring(alpha) {
  stroke(
    () => {
      for (let i = 0; i < 6; i++) {
        const gap = 0.16;
        ctx.moveTo(
          RING.x + RING.r * Math.cos(angle(i) + gap),
          RING.y + RING.r * Math.sin(angle(i) + gap),
        );
        ctx.ellipse(
          RING.x,
          RING.y,
          RING.r,
          RING.r,
          0,
          angle(i) + gap,
          angle(i + 1) - gap,
        );
      }
    },
    { color: P.line, width: WEIGHT, alpha },
  );
  backtestCard(RING.x - 100, RING.y - 90, 180, 120, {
    alpha,
    name: 0,
    on: 0,
    rise: 50,
  });
}
export function moveName(i, alpha, color = P.muted, set = null) {
  const x = RING.x + RING.r * Math.cos(angle(i)),
    y = RING.y + RING.r * Math.sin(angle(i)),
    c = Math.cos(angle(i)),
    side = c > 0.3 ? "right" : c < -0.3 ? "left" : "center";
  nameText(
    MOVES[i][1],
    side === "right" ? x - 40 : side === "left" ? x + 40 : x,
    side === "center" ? y - Math.sign(y - RING.y) * 44 : y,
    {
      alpha,
      size: NOTE,
      align: side,
      valign: side === "center" ? (y < RING.y ? "top" : "bottom") : "middle",
      color,
      set,
    },
  );
}

/* The map of the pages: the work question at hand above eight tiles; the pages are named in three waves. */
export const MAP_Y = 542,
  WAVES = L([108.7, 109.55, 110.4], [102.7, 103.55, 104.4]);
export function tiles(boxA, nameA, lit, litAt) {
  PAGES.forEach(([zh, english], i) => {
    const tile = tileAt(i, MAP_Y),
      b = boxA(i),
      a = nameA(i);
    if (b > 0) {
      box(tile.x, tile.y, tile.w, tile.h, {
        fill: P.row,
        alpha: b,
        radius: 10,
      });
      const k = i === lit ? litAt : 0;
      if (k < 1)
        box(tile.x, tile.y, tile.w, tile.h, {
          stroke: P.line,
          width: WEIGHT,
          alpha: b * (1 - k),
          radius: 10,
        });
      if (k > 0)
        box(tile.x, tile.y, tile.w, tile.h, {
          stroke: P.authority,
          width: WEIGHT,
          alpha: b * k,
          radius: 10,
        });
    }
    if (a > 0)
      nameText(L(zh, english), tile.x + tile.w / 2, tile.y + tile.h / 2, {
        alpha: a,
        size: NOTE,
      });
  });
}
