/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Every change stands on an anchor of the script. */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive, backtestCard, balanceMark, force, listArrive } from "../../case/objects.js";
import { dot, line, measure, stroke } from "../../drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The work's six moves: six open arcs round the piece of work, one between each pair of moves, so the loop is a way
 * through them and never a frame to be filled. They guide the work and are not stages; when evidence or risk
 * changes, the affected judgment is reviewed (deliver.md:89-90), drawn as a gold ring round the work itself, from no
 * one move, since the guidelines name no return path. */
const MOVES = [
  ["frame", L("界定", "Framing")],
  ["analyse", L("分析", "Analysis")],
  ["decide", L("决定", "Decision")],
  ["execute", L("执行", "Execution")],
  ["verify", L("核验", "Verification")],
  ["learn", L("学习", "Learning")],
];

const RING = { x: 960, y: 500, r: 240 };

const angle = (i) => -Math.PI / 2 + (i * Math.PI) / 3;

export function loopStage(s, t, q) {
  if (q <= 0) return;
  const whens = ids(
      s,
      MOVES.map(([id]) => id),
    ),
    work = q * arrive(t, at(s, "work"));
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
    { color: P.line, width: WEIGHT, alpha: work },
  );
  // The piece of work at the loop's centre, the case's backtest under its name (reading 3, finding 1; the owner's
  // answer of 12:57). Its judgment, a balance, comes in beside it as "evidence or risk changes" is said and turns gold
  // as the affected judgment is to be reviewed.
  backtestCard(RING.x - 100, RING.y - 90, 180, 120, {
    alpha: work,
    name: 0,
    on: 1,
    rise: 50,
  });
  illustrative(work);
  nameText(L("一项工作", "One piece of work"), RING.x - 10, RING.y + 58, {
    alpha: work,
  });
  const judged = q * arrive(t, at(s, "changes")),
    reviewed = q * arrive(t, at(s, "review"));
  balanceMark(RING.x + 140, RING.y - 26, {
    alpha: Math.max(0, judged - reviewed),
  });
  balanceMark(RING.x + 140, RING.y - 26, {
    alpha: reviewed,
    color: P.authority,
  });
  MOVES.forEach(([, name], i) => {
    const a = q * listArrive(t, whens, i),
      x = RING.x + RING.r * Math.cos(angle(i)),
      y = RING.y + RING.r * Math.sin(angle(i));
    dot(x, y, 14, { color: P.ink, alpha: a });
    // "These actions guide the work": every move beats at once, the loop said as a whole.
    beats(t, x, y, 24, [at(s, "guide")], { alpha: a });
    // Each move is named inside the loop, toward its centre, so the loop's extent is the ring's from its first move and
    // the build stays balanced whichever side its moves are named on.
    const c = Math.cos(angle(i)),
      side = c > 0.3 ? "right" : c < -0.3 ? "left" : "center";
    nameText(
      name,
      side === "right" ? x - 40 : side === "left" ? x + 40 : x,
      side === "center" ? y - Math.sign(y - RING.y) * 44 : y,
      {
        alpha: a,
        size: NOTE,
        align: side,
        valign: side === "center" ? (y < RING.y ? "top" : "bottom") : "middle",
        set: "moves",
      },
    );
  });
  // Two texts side by side on one line, as 17's advice stands: since the v10.1.3 retake "the affected judgment must be
  // reviewed." is a whole English caption cue (and the Chinese clause, after its comma, likely one), which one label
  // may not repeat whole (the engine's sync audit). Taken out on 27 November for saying the caption's sentence and back on
  // the owner's word of 29 November 07:02 (a caption and the picture saying the same words is no duplicate), as it stood.
  const shown = reviewed,
    pieces = L(["受影响的判断", "必须重新审视"], ["The affected judgment ", "must be reviewed"]),
    whole = measure(pieces.join("")),
    left = RING.x + 12 - whole / 2;
  pieces.reduce((x, piece) => {
    nameText(piece.trim(), x, 852, { align: "left", color: P.authority, alpha: shown });
    return x + measure(piece);
  }, left);
  // The bar 18 px from its words, as every other must bar of the film stands; it stood 34 px away, 18 px more than
  // the rest (the Chinese reading of the 85ea26e9 preview, finding 4).
  force("must", left - 24, 852, 36, shown);
}
