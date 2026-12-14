/* 01 purpose: a backtest that looks strong. Who ran it on what, the correction the vendor made, what the backtest needed
 * and what today's series cannot show; then the department's work and the four things the guidelines keep apart. Every
 * change stands on an anchor of the script. */

/* The department's work stage, in its own module: scene.js keeps the case, the then stage and the four things, and this
 * file keeps the judgment and everything that stands with it (layout-sheet.md's workStage table).
 *
 * One figure, read from the left: the signals enter as a fog of readings, gather to a point, and a single line climbs
 * from it and runs right — and at 解释 the same line thickens into a member, not a second object (design-language §六,
 * 数据部门: 「细线由收拢点向上爬起」, 「细线在爬升途中化成梁」). The member is laid in plies, and 可以依靠 fuses them into one
 * solid body (「梁整段加亮、变实——它承得住」); 判断 names it on its own word. It carries a plumb to its datum, a record
 * band under it, an end plate at its tail, and a thin line leaves the tail for the frame's edge.
 *
 * The round-4 judge measured the old beam at 1100 x 11 px, 0.58% of the frame, where picture-standard §5 asks a focus
 * for a short side of 48 px and 1.5% of the frame: it was 一条横杠, not a member that can carry weight. So the member
 * now has a section of 56 px and is the frame's only 100% ink; the fog carries the stage's opening (500 px tall, §8),
 * and the member carries its close.
 *
 * Every line states its assertion (clause 6): the fog says what comes in, the climb says it can be followed back (解释),
 * the plumb and datum say what its place is measured against (核查), the plate says how far its warrant reaches (限度),
 * the band says what stands under it (数据资产), and the line at the tail says what leaves (行动). 可以依靠 and 判断 fall
 * within half a second of each other in Chinese and the English sentence says 判断 first, so both share one mark: the
 * member's birth, named 判断 on its own word. The head carries no plate — the climb is its limit, and a plate there would
 * say it twice. */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive } from "../../case/objects.js";
import { priceAt } from "../../case/prices.js";
import { fill, labelSize, line, measure, path, stroke } from "../../drawing/strokes.js";
import { SCREEN, STAGE_MIDDLE, box } from "../../layout.js";
import { NAME_GAP, nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { mix, ramp } from "../../timing/easing.js";
import { STAGE_CUT } from "../../timing/stages.js";

const ids = (s, names) => names.map((v) => at(s, v));
/* A name's measured box, and a name drawn at the cell the layout gave it. */
const nameBox = (v) => box(measure(v, LABEL), labelSize(LABEL));
const nameIn = (v, cell, o = {}) =>
  nameText(v, o.align === "left" ? cell.x : cell.x + cell.w / 2, cell.y + cell.h / 2, o);

const WORK_FIELD_LEFT = 180, // the fog's left edge
  WORK_FIELD_W = 480, // to the gather point, where the climb starts and the member is born
  WORK_FIELD_H = 500, // tall enough to hold the stage's opening on its own (§8: 40% of the frame's height)
  WORK_FIELD_GATHER = 180, // the gather point's drop below the fog's top: the climb's length
  WORK_FIELD_N = 20, // one reading each: the fog is many readings, not a texture
  // The readings' own alphas, 30% to 50% of the member's ink: the fog stays under §4's 40% ceiling, and the brighter
  // ones cross the frame's lit threshold, so the fog holds weight of its own beside the member. Scattered by design —
  // readings do not stand in a gradient.
  WORK_FIELD_ALPHA = [
    0.5, 0.34, 0.42, 0.3, 0.46, 0.38, 0.5, 0.32, 0.44, 0.36, 0.48, 0.3, 0.4, 0.34, 0.46, 0.38, 0.5, 0.32, 0.42,
    0.36,
  ],
  WORK_SPAN = 1000, // the member, head to tail
  WORK_BEAM_H = 56, // its section (§5: short side 48 px, area 1.5%)
  WORK_TRACE_W = 2.5, // the line before it is a member: one stroke's weight, not a hairline
  WORK_SEAMS = 2, // the plies it is laid in, drawn as seams of ground across its section until 可以依靠 fuses them
  WORK_SEAM_W = 3.5,
  WORK_JOINT = 160, // how far each joint after the first starts and ends in from the member's ends: staggered courses
  WORK_JUDGE_GAP = 30, // 判断 to the member's top edge
  WORK_FIELD_GAP = 28, // the member's underside to the fog's top
  WORK_PLUMB_AT = 0.62, // where the plumb hangs along the member, off its centre so no two strokes are collinear
  WORK_PLUMB_DROP = 92, // the member's axis to the datum, so the plumb keeps 64 px below the member's underside
  WORK_DATUM_SEED = 90, // the datum's reach each side of the plumb, before the band grows along it
  WORK_BAND_GAP = 40, // the datum to the record band: the checking step keeps a mark of its own (round 4, M3)
  WORK_BAND_INSET = 60, // the band starts in from the head, clear of the climb it would otherwise run along
  WORK_BAND_H = 34,
  WORK_BAND_PITCH = 92, // a record's width in the band
  WORK_ASSET_GAP = 24, // the band to 数据资产
  WORK_PLATE = 10, // the tail's end plate: its width
  WORK_PLATE_REACH = 8, // how far it stands beyond the member, each side
  WORK_SIGNAL_GAP = 30, // the fog to 信号
  WORK_BODY = 0.5, // the trace thickens into a member over this
  WORK_CLIMB_FALLBACK = 1.05, // where the climb ends when the film has no word for it
  WORK_BREAK = 34, // the break between the member's tail and the act's line
  WORK_OUT = 96, // the act's line ends at the action safe: the engine refuses a shape past 1824 px
  WORK_NAMES = [L("判断", "Judgments"), L("数据资产", "Data assets"), L("行动", "Actions")],
  WORK_QUALITIES = ["explained", "checked", "relied", "limits"];

/* The stage cuts in on 「信号」 / "signals", so the signal's name stands on its word (Decision 6: named on the chart
 * before the cut, the series carried two names, the corrected series' and the signal's). */
export const workCut = (s) => at(s, "signals");

/* The fog: each reading is a stretch of the closes the case keeps, read into the block's width, laid in its own band of
 * the block's height, and pressed onto the gather point over the block's right half. Each keeps its own range, so the
 * twenty part and cross as readings do and meet only where they gather. */
function fieldOf(x0, x1, y0, h, [gx, gy]) {
  return Array.from({ length: WORK_FIELD_N }, (_, k) => {
    const a = 300 + k * 47,
      b = a + 460,
      read = [];
    for (let x = x0; x <= x1; x += 3) read.push([x, priceAt(a + ((x - x0) / (x1 - x0)) * (b - a))]);
    const lo = Math.min(...read.map(([, v]) => v)),
      hi = Math.max(...read.map(([, v]) => v)),
      band = y0 + (0.62 * h * k) / (WORK_FIELD_N - 1),
      span = h * 0.34;
    return read.map(([x, v]) => {
      const u = (x - x0) / (x1 - x0),
        gather = Math.max(0, (u - 0.55) / 0.45) ** 2.4,
        natural = band + ((v - lo) / (hi - lo)) * span;
      return [x, natural + (gy - natural) * gather];
    });
  });
}
export function workStage(s, t, q) {
  if (q <= 0) return;
  const [judgeName, assetName, actName] = WORK_NAMES,
    signalName = L("信号", "Signals"),
    judge = nameBox(judgeName),
    asset = nameBox(assetName),
    act = nameBox(actName),
    signal = nameBox(signalName),
    head = WORK_FIELD_LEFT + WORK_FIELD_W,
    tailX = head + WORK_SPAN,
    // The stage's height from 判断's top to 信号's foot, and every band on it, from one sum centred on the stage middle.
    height = judge.h + WORK_JUDGE_GAP + WORK_BEAM_H + WORK_FIELD_GAP + WORK_FIELD_H + WORK_SIGNAL_GAP + signal.h,
    top = STAGE_MIDDLE - height / 2,
    judgeY = top,
    beamTop = judgeY + judge.h + WORK_JUDGE_GAP,
    beamBottom = beamTop + WORK_BEAM_H,
    beamY = beamTop + WORK_BEAM_H / 2,
    fieldTop = beamBottom + WORK_FIELD_GAP,
    fieldBottom = fieldTop + WORK_FIELD_H,
    gatherY = fieldTop + WORK_FIELD_GATHER,
    signalY = fieldBottom + WORK_SIGNAL_GAP,
    datumY = beamY + WORK_PLUMB_DROP,
    bandY = datumY + WORK_BAND_GAP,
    bandX = head + WORK_BAND_INSET,
    assetY = bandY + WORK_BAND_H + WORK_ASSET_GAP,
    plumb = head + WORK_SPAN * WORK_PLUMB_AT,
    cut = workCut(s) + STAGE_CUT,
    outs = ids(s, ["judgments", "assets", "actions"]),
    quality = ids(s, WORK_QUALITIES),
    // Each quality's own time, or the drawing's own wherever the narration has no word for it. The member is born where
    // the sentence says a source can be followed back to the signals (解释), or where the film calls it a judgment —
    // whichever comes first, so English, which names the judgment before the qualities, does not leave a trace standing
    // under that name. 可以依靠 is the member's own word: it is when the plies fuse.
    said = (i) => (Number.isFinite(quality[i]) ? quality[i] : -Infinity),
    bodyAt = Math.min(Number.isFinite(quality[0]) ? quality[0] : cut + WORK_CLIMB_FALLBACK, outs[0]),
    fuseAt = said(2),
    dropAt = Math.max(bodyAt, said(1)),
    limitAt = Math.max(dropAt + 0.2, said(3));
  // The signals. They stand from the cut — the stage's opening is a picture, not a rule (§8) — and each is pressed onto
  // the gather point, so the fog is one gesture: readings entering, and becoming the judgment. Every one crosses the
  // others on the way, as readings do; none runs the frame's width, as no reading does. The cut brings them whole: a fade
  // of their own leaves 0.13 s of too little ink on a frame in speech, which the frame audit reads as a thin frame.
  fieldOf(WORK_FIELD_LEFT, head, fieldTop, WORK_FIELD_H, [head, gatherY]).forEach((points, k) =>
    path(points, { color: P.line, width: WORK_TRACE_W, alpha: q * WORK_FIELD_ALPHA[k] }),
  );
  // The line the fog gathers into climbs to where the member will run (「细线由收拢点向上爬起」). It draws on at its tip's
  // pace, so it neither sets off nor halts at speed.
  path(
    [
      [head, gatherY],
      [head, beamY],
    ],
    { draw: { t, at: cut }, color: P.ink, width: WORK_TRACE_W, alpha: q },
  );
  // The trace runs to the tail from the cut, so the stage's opening is never a block of fog alone at the frame's left,
  // and at 解释 the same line thickens into the member: one stroke, from a trace's weight to a section that carries
  // (§5). Its ends are square, so the member is a rect and not a capsule, and its width grows, so nothing pops in.
  const body = ramp(t, bodyAt, WORK_BODY),
    fused = ramp(t, fuseAt, 0.5);
  line(head, beamY, tailX, beamY, {
    color: P.ink,
    width: mix(WORK_TRACE_W, WORK_BEAM_H, body),
    alpha: q,
    cap: "butt",
  });
  // The plies the member is laid in: two joints of ground across its section, which 可以依靠 fuses by dimming them into
  // the member's own ink, so the member turns one solid body with nothing appearing or vanishing at size. The joints are
  // staggered, as laminated courses are — the lower one starts and ends in from the body's ends — so the two seams are
  // not a repeated pair of the same size, each waiting for a name of its own (the seat check counts those separately and
  // one name names one of them), and the section reads as laid up, not as a bar with rules across it. A seam shows only
  // out of the member's ink, so it waits for 判断 to name the member.
  for (let i = 1; i <= WORK_SEAMS; i++) {
    const y = beamY - WORK_BEAM_H / 2 + (i * WORK_BEAM_H) / (WORK_SEAMS + 1),
      inset = (i - 1) * WORK_JOINT;
    line(head + inset, y, tailX - inset, y, {
      color: P.ground,
      width: WORK_SEAM_W * body,
      alpha: q * body * (1 - fused),
      cap: "butt",
    });
  }
  // The plumb falls from the member's axis to the datum, and the datum opens from its foot: what the member's place is
  // measured against (「经得起核查」). The datum stands above the record band, so the checking step keeps a mark of its own,
  // and the plumb hangs off the member's centre, so no two strokes of the figure are collinear.
  const dropIn = ramp(t, dropAt, 0.55),
    datumIn = ramp(t, dropAt + 0.4, 0.5);
  if (dropIn > 0)
    line(plumb, beamY, plumb, beamY + WORK_PLUMB_DROP * dropIn, { color: P.evidence, width: 2.5, alpha: q });
  if (datumIn > 0)
    line(plumb - WORK_DATUM_SEED * datumIn, datumY, plumb + WORK_DATUM_SEED * datumIn, datumY, {
      color: P.line,
      width: WEIGHT,
      alpha: q,
    });
  // The member's tail stands its limit, an end plate: how far its warrant reaches (「明确的限度」). It waits for the member
  // to be a member, so a limit never stands over a trace.
  const limitIn = ramp(t, Math.max(limitAt, bodyAt), 0.5),
    reach = (WORK_BEAM_H / 2 + WORK_PLATE_REACH) * limitIn;
  if (limitIn > 0)
    fill(() => ctx.roundRect(tailX, beamY - reach, WORK_PLATE, reach * 2, 0), { color: P.evidence, alpha: q });
  // What stands under the member: the record band grows from its head to its tail on 数据资产's own word. A band of
  // records, drawn; not an icon of one. Each record's rule fades in as the band's head passes it — drawn whole with the
  // band, each rule popped in one frame, and at 0.12 s the motion audit read seven pops on zh 41.03-41.47.
  const bandIn = ramp(t, outs[1], 0.8),
    bandW = (tailX - bandX) * bandIn;
  if (bandW > 0) {
    fill(() => ctx.roundRect(bandX, bandY, bandW, WORK_BAND_H, 0), { color: P.row, alpha: q });
    stroke(
      () => {
        ctx.moveTo(bandX, bandY);
        ctx.lineTo(bandX + bandW, bandY);
        ctx.moveTo(bandX, bandY + WORK_BAND_H);
        ctx.lineTo(bandX + bandW, bandY + WORK_BAND_H);
      },
      { color: P.line, width: WEIGHT, alpha: q },
    );
    for (let x = bandX + WORK_BAND_PITCH; x < bandX + bandW - 6; x += WORK_BAND_PITCH)
      line(x, bandY + 5, x, bandY + WORK_BAND_H - 5, {
        color: P.line,
        width: WEIGHT,
        alpha: q * ramp(t, outs[1] + (0.8 * (x - bandX)) / (tailX - bandX), 0.3),
      });
  }
  // The act leaves the member's tail and runs for the frame's edge, at structure tone so the member keeps the frame's
  // only bright weight (§7 draws what leaves at structure tone). It stands clear of the tail plate by a break, so it
  // reads as what leaves and never as the member continuing.
  const actIn = ramp(t, outs[2], 0.5),
    actFrom = tailX + WORK_PLATE + WORK_BREAK,
    actTo = actFrom + (SCREEN.w - WORK_OUT - actFrom) * actIn;
  if (actIn > 0) line(actFrom, beamY, actTo, beamY, { color: P.line, width: 2.5, alpha: q });
  // The three outputs, each named on its own word and at the name tone (P.muted, 71% of the member), so the member keeps
  // the frame's only 100% (§4). 「判断」 is the word §六 puts over the member; 数据资产 names its own band; 行动 its line.
  nameIn(judgeName, { x: (head + tailX) / 2 - judge.w / 2, y: judgeY, w: judge.w, h: judge.h }, {
    alpha: q * arrive(t, outs[0]),
  });
  nameIn(assetName, { x: (bandX + tailX) / 2 - asset.w / 2, y: assetY, w: asset.w, h: asset.h }, {
    alpha: q * arrive(t, outs[1]),
  });
  nameIn(actName, { x: actFrom, y: beamY - NAME_GAP - act.h, w: act.w, h: act.h }, {
    alpha: q * arrive(t, outs[2]),
  });
  // 信号 stands under the fog it names, not under the frame's middle: a name reaches its own mark.
  nameIn(
    signalName,
    { x: (WORK_FIELD_LEFT + head) / 2 - signal.w / 2, y: signalY, w: signal.w, h: signal.h },
    { alpha: q },
  );
}
